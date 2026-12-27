import { spawnSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { loadTripDataset } from "../src/dataset-loader.js";

const scriptPath = fileURLToPath(new URL("../scripts/migrate-egypt.mjs", import.meta.url));

describe("Egypt canonical source conversion", () => {
  it("converts the approved read-only source into schema-valid canonical YAML and preserves editorial source", () => {
    const result = spawnSync(process.execPath, [scriptPath, "--check"], {
      cwd: fileURLToPath(new URL("..", import.meta.url)),
      encoding: "utf8",
      maxBuffer: 10 * 1024 * 1024,
    });
    expect(result.status, result.stderr).toBe(0);
    const artifacts = JSON.parse(result.stdout) as {
      manifestYaml: string;
      sharedYaml: string;
      tripYaml: string;
      editorialMarkdown: string;
      traceabilityJson: string;
      sourceSha: string;
    };

    expect(artifacts.sourceSha).toBe("be5fe739b11bea43da5835f6c39e348c241745233cb6b91d747500f7eb2b4750");
    expect(artifacts.editorialMarkdown).toContain("## Visão geral da viagem");
    expect(artifacts.editorialMarkdown).toContain("PUBLIC:START");
    expect(artifacts.editorialMarkdown).toContain("INTERNAL:START");

    const loaded = loadTripDataset({
      manifestYaml: artifacts.manifestYaml,
      sharedAggregateYamls: [artifacts.sharedYaml],
      aggregateYamls: [artifacts.tripYaml],
    });
    const blocking = loaded.issues.filter((issue) => issue.severity === "blocking");
    expect(blocking, JSON.stringify(blocking, null, 2)).toEqual([]);
    expect(loaded.dataset?.manifest.trip_id).toBe("egypt-2027");
    const sharedRecords = loaded.dataset?.sharedRecords ?? [];
    expect(sharedRecords.find((record) => record.id === "place:city:cairo-giza")?.coordinates)
      .toEqual({ latitude: 29.9792, longitude: 31.1342 });
    expect(sharedRecords.find((record) => record.id === "place:attraction:abu-simbel")?.coordinates)
      .toEqual({ latitude: 22.3372, longitude: 31.6258 });
    expect(loaded.dataset?.records.filter((record) => record.type === "DayPlan")).toHaveLength(16);
    expect(loaded.dataset?.records.filter((record) => record.type === "TransportLeg")).toHaveLength(2);
    expect(loaded.dataset?.records.filter((record) => record.type === "BudgetItem")).toHaveLength(1);

    const outputDir = mkdtempSync(join(tmpdir(), "egypt-canonical-"));
    try {
      const written = spawnSync(process.execPath, [scriptPath], {
        cwd: fileURLToPath(new URL("..", import.meta.url)),
        encoding: "utf8",
        env: { ...process.env, EGYPT_MIGRATION_OUTPUT_DIR: outputDir },
      });
      expect(written.status, written.stderr).toBe(0);
      expect(readFileSync(join(outputDir, "manifest.yaml"), "utf8")).toBe(artifacts.manifestYaml);
      expect(readFileSync(join(outputDir, "shared.yaml"), "utf8")).toBe(artifacts.sharedYaml);
      expect(readFileSync(join(outputDir, "trip.yaml"), "utf8")).toBe(artifacts.tripYaml);
      expect(readFileSync(join(outputDir, "editorial-source.md"), "utf8")).toBe(artifacts.editorialMarkdown);
      const writtenReport = JSON.parse(readFileSync(join(outputDir, "traceability.json"), "utf8"));
      expect(writtenReport.source_sha256).toBe(artifacts.sourceSha);
      expect(writtenReport.field_provenance.length).toBeGreaterThan(0);
    } finally {
      rmSync(outputDir, { recursive: true, force: true });
    }

    const report = JSON.parse(artifacts.traceabilityJson);
    expect(report.source_sha256).toBe(artifacts.sourceSha);
    expect(report.editorial_body.output_file).toBe("editorial-source.md");
    expect(report.summary.publication_markers).toBeGreaterThan(0);
    expect(report.field_provenance.length).toBeGreaterThan(0);
    expect(report.field_provenance.some((item: { source_pointer: string }) => item.source_pointer.startsWith("/days/"))).toBe(true);
    expect(report.field_provenance.some((item: { source_pointer: string }) => item.source_pointer.startsWith("/facts/"))).toBe(true);
  });
});
