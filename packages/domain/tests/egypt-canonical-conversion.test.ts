import { spawnSync } from "node:child_process";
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

    expect(artifacts.sourceSha).toBe("421079cbed7ce19f75d26b74592c49ef1fd4c3d82dd90998a10207203a98943e");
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
    expect(loaded.dataset?.records.filter((record) => record.type === "DayPlan")).toHaveLength(16);
    expect(loaded.dataset?.records.filter((record) => record.type === "TransportLeg")).toHaveLength(2);
    expect(loaded.dataset?.records.filter((record) => record.type === "BudgetItem")).toHaveLength(1);

    const report = JSON.parse(artifacts.traceabilityJson);
    expect(report.source_sha256).toBe(artifacts.sourceSha);
    expect(report.editorial_body.output_file).toBe("editorial-source.md");
    expect(report.summary.publication_markers).toBeGreaterThan(0);
    expect(report.field_provenance.length).toBeGreaterThan(0);
    expect(report.field_provenance.some((item: { source_pointer: string }) => item.source_pointer.startsWith("/days/"))).toBe(true);
    expect(report.field_provenance.some((item: { source_pointer: string }) => item.source_pointer.startsWith("/facts/"))).toBe(true);
  });
});
