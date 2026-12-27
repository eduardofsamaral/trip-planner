import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { loadTripDataset } from "../src/dataset-loader.js";

const root = new URL("../../../", import.meta.url);
const canonicalPath = (name: string) =>
  fileURLToPath(new URL(`data/trips/egito/${name}`, root));
const converterPath = fileURLToPath(new URL("../scripts/migrate-egypt.mjs", import.meta.url));

describe("Egypt committed canonical artifacts", () => {
  it("keeps all persisted artifacts byte-identical to the deterministic converter output", () => {
    const converted = spawnSync(process.execPath, [converterPath, "--check"], {
      cwd: fileURLToPath(new URL("..", import.meta.url)),
      encoding: "utf8",
      maxBuffer: 10 * 1024 * 1024,
    });
    expect(converted.status, converted.stderr).toBe(0);

    const generated = JSON.parse(converted.stdout) as {
      manifestYaml: string;
      sharedYaml: string;
      tripYaml: string;
      editorialMarkdown: string;
      traceabilityJson: string;
      sourceSha: string;
    };

    expect(generated.sourceSha).toBe("ea57eac0b0019be029f10a1e5dbc07f75751b6873fc1fca8bd345412e8e1f90c");
    expect(readFileSync(canonicalPath("manifest.yaml"), "utf8")).toBe(generated.manifestYaml);
    expect(readFileSync(canonicalPath("shared.yaml"), "utf8")).toBe(generated.sharedYaml);
    expect(readFileSync(canonicalPath("trip.yaml"), "utf8")).toBe(generated.tripYaml);
    expect(readFileSync(canonicalPath("editorial-source.md"), "utf8")).toBe(generated.editorialMarkdown);
    expect(readFileSync(canonicalPath("traceability.json"), "utf8")).toBe(generated.traceabilityJson);

    const loaded = loadTripDataset({
      manifestYaml: readFileSync(canonicalPath("manifest.yaml"), "utf8"),
      sharedAggregateYamls: [readFileSync(canonicalPath("shared.yaml"), "utf8")],
      aggregateYamls: [readFileSync(canonicalPath("trip.yaml"), "utf8")],
    });
    const blocking = loaded.issues.filter((issue) => issue.severity === "blocking");
    expect(blocking, JSON.stringify(blocking, null, 2)).toEqual([]);
    expect(loaded.dataset?.manifest.trip_id).toBe("egypt-2027");
    expect(loaded.dataset?.records.filter((record) => record.type === "DayPlan")).toHaveLength(16);
    expect(loaded.dataset?.records.filter((record) => record.type === "TransportLeg")).toHaveLength(2);
    expect(loaded.dataset?.records.filter((record) => record.type === "BudgetItem")).toHaveLength(1);
  });
});
