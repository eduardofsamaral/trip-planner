import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { parseHybridSource } from "../src/hybrid-source-parser.js";
import { adaptHybridSourceToDomain, type SemanticAdapterPlan } from "../src/semantic-adapter.js";

const source = readFileSync(new URL("../fixtures/migration/semantic-adapter-synthetic.md", import.meta.url), "utf8");
const plan = JSON.parse(
  readFileSync(new URL("../fixtures/migration/semantic-adapter-synthetic.json", import.meta.url), "utf8"),
) as SemanticAdapterPlan;
const origin = {
  sourceId: "fixture:semantic-adapter-synthetic",
  logicalPath: "fixtures/migration/semantic-adapter-synthetic.md",
};

function run(input = source, mapping = structuredClone(plan)) {
  const parsed = parseHybridSource(input, origin);
  return adaptHybridSourceToDomain(parsed, mapping);
}

describe("semantic adapter — explicit synthetic mappings", () => {
  it("maps reviewed source fields to typed domain records and builds envelopes in memory", () => {
    const result = run();

    expect(result.blocking, JSON.stringify({ issues: result.issues, units: result.units.map((unit) => [unit.selector.value, unit.source_kind, unit.text]) })).toBe(false);
    expect(result.envelopes?.shared.records).toHaveLength(4);
    expect(result.envelopes?.trip.trip_id).toBe("synthetic-adapter");
    expect(result.envelopes?.trip.records).toHaveLength(2);
    expect(result.dataset.manifest).toMatchObject({
      title: "Roteiro sintético — Cidade Alfa",
      planning_status: "research",
      site_visibility: "public",
    });
    expect(result.dataset.sharedRecords?.find((item) => item.id === "place:site:sample-beta")?.name).toBe("Sítio Beta");
    expect(result.dataset.records.find((item) => item.type === "Activity")?.title).toBe("Sítio Beta");
    expect(result.dataset.records.find((item) => item.type === "AttractionEditorial")?.sections).toEqual({
      observation: "Observação sintética da experiência.",
    });
    expect(result.coverage.classification_percent).toBe(100);
    expect(result.coverage.review_percent).toBe(100);
    expect(result.coverage.mapped_units).toBe(5);
  });

  it("keeps PUBLIC and INTERNAL visibility distinct and does not expose internal prose in the envelope", () => {
    const result = run();
    const internal = result.units.find((unit) => unit.text.includes("Nota interna sintética"));
    const publicHeading = result.units.find((unit) => unit.text === "Cidade Alfa" && unit.source_kind === "heading");

    expect(internal?.visibility).toBe("internal");
    expect(publicHeading?.visibility).toBe("public");
    expect(result.envelopes?.trip.records.some((record) => JSON.stringify(record).includes("Nota interna sintética"))).toBe(false);
  });

  it("blocks a source without an explicit marked-publication policy", () => {
    const result = run(source.replace("publication: marked\n", ""));
    expect(result.blocking).toBe(true);
    expect(result.envelopes).toBeUndefined();
    expect(result.issues.some((issue) => issue.code === "publication-mode-unmarked")).toBe(true);
  });

  it("blocks mapping selectors that do not resolve to exactly one source unit", () => {
    const mapping = structuredClone(plan);
    mapping.rules[4]!.selector.value = "body[999]";
    const result = run(source, mapping);
    expect(result.blocking).toBe(true);
    expect(result.issues.some((issue) => issue.code === "mapping-source-not-found")).toBe(true);
  });

  it("blocks unresolved target references and does not emit envelopes", () => {
    const mapping = structuredClone(plan);
    mapping.rules.find((rule) => rule.id === "attraction-title")!.target_refs![0]!.id = "place:site:missing";
    const result = run(source, mapping);
    expect(result.blocking).toBe(true);
    expect(result.issues.some((issue) => issue.code === "missing-reference")).toBe(true);
    expect(result.envelopes).toBeUndefined();
  });

  it("blocks unmatched publication markers", () => {
    const result = run(source.replace("<!-- INTERNAL:END -->", "<!-- PUBLIC:END -->"));
    expect(result.blocking).toBe(true);
    expect(result.issues.some((issue) => issue.code === "publication-marker-mismatch")).toBe(true);
  });

  it("blocks conflicting assignments to the same target field", () => {
    const mapping = structuredClone(plan);
    const statusRule = mapping.rules.find((rule) => rule.id === "fm-status")!;
    statusRule.target_refs = [{
      scope: "trip",
      type: "Activity",
      id: "synthetic-adapter:activity:sample-beta",
    }];
    statusRule.field_mappings!.push({
      target: {
        kind: "record",
        reference: { scope: "trip", type: "Activity", id: "synthetic-adapter:activity:sample-beta" },
        path: "/title",
      },
      extract: { kind: "value" },
    });
    const result = run(source, mapping);
    expect(result.blocking).toBe(true);
    expect(result.issues.some((issue) => issue.code === "mapping-field-conflict"), JSON.stringify(result.issues)).toBe(true);
  });
});
