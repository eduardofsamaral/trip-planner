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

    expect(generated.sourceSha).toBe("77304417bac62c6eab48fdb57730a89c61fd69d20cb91177155a4e28e16b0619");
    expect(readFileSync(canonicalPath("manifest.yaml"), "utf8")).toBe(generated.manifestYaml);
    expect(readFileSync(canonicalPath("shared.yaml"), "utf8")).toBe(generated.sharedYaml);
    expect(readFileSync(canonicalPath("trip.yaml"), "utf8")).toBe(generated.tripYaml);
    expect(readFileSync(canonicalPath("editorial-source.md"), "utf8")).toBe(generated.editorialMarkdown);
    expect(readFileSync(canonicalPath("traceability.json"), "utf8")).toBe(generated.traceabilityJson);

    const loaded = loadTripDataset({
      manifestYaml: readFileSync(canonicalPath("manifest.yaml"), "utf8"),
      sharedAggregateYamls: [
        readFileSync(canonicalPath("shared.yaml"), "utf8"),
        readFileSync(canonicalPath("shared-editorial.yaml"), "utf8"),
      ],
      aggregateYamls: [readFileSync(canonicalPath("trip.yaml"), "utf8"), readFileSync(canonicalPath("domain.yaml"), "utf8")],
    });
    const blocking = loaded.issues.filter((issue) => issue.severity === "blocking");
    expect(blocking, JSON.stringify(blocking, null, 2)).toEqual([]);
    expect(loaded.dataset?.manifest.trip_id).toBe("egypt-2027");
    expect(loaded.dataset?.records.filter((record) => record.type === "DayPlan")).toHaveLength(16);
    expect(loaded.dataset?.records.filter((record) => record.type === "TransportLeg")).toHaveLength(2);
    const budgetItems = loaded.dataset?.records.filter((record) => record.type === "BudgetItem") ?? [];
    expect(budgetItems.filter((record) => record.id === "egypt-2027:budget:trip-total")).toHaveLength(1);
    const publishedBudgetIds = [
      "egypt-2027:budget:trip-total",
      "egypt-2027:budget:giza-plateau-admission",
      "egypt-2027:budget:khufu-pyramid-admission",
      "egypt-2027:budget:saqqara-combined-admission",
      "egypt-2027:budget:valley-of-kings-admission",
    ];
    expect(budgetItems.filter((record) => publishedBudgetIds.includes(record.id))).toHaveLength(5);
    expect(budgetItems.filter((record) => publishedBudgetIds.includes(record.id)).map((record) => record.id).sort()).toEqual([...publishedBudgetIds].sort());
    for (const item of budgetItems.filter((record) => publishedBudgetIds.includes(record.id) && record.category !== "trip_total")) {
      expect(item.currency).toBe("EGP");
      expect(item.cost_scope).toBe("per_person");
      expect(item.evidence_refs).toEqual(expect.arrayContaining([expect.objectContaining({ scope: "trip", type: "Evidence" })]));
    }
  });
});
