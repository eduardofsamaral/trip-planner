import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { validateDomain, type DomainDataset } from "../src/semantic-validation.js";
import { createDomainSchemaValidators, schemaFilePath } from "../src/schema-validation.js";

interface MigrationFixture {
  source_kind: string;
  source_snapshot: Record<string, unknown>;
  mapping: Array<{
    source_pointer: string;
    target_refs: Array<{ scope: "shared" | "trip"; type: string; id: string }>;
    rule: string;
  }>;
  expected_domain: {
    manifest: Record<string, unknown>;
    sharedRecords: Array<Record<string, unknown>>;
    records: Array<Record<string, unknown>>;
  };
}

const fixture = JSON.parse(
  readFileSync(schemaFilePath("../fixtures/migration/egypt-synthetic.json"), "utf8"),
) as MigrationFixture;
const validators = createDomainSchemaValidators();

function resolvePointer(root: unknown, pointer: string): unknown {
  if (!pointer.startsWith("/")) return undefined;
  return pointer.slice(1).split("/").map((part) => part.replace(/~1/g, "/").replace(/~0/g, "~"))
    .reduce<unknown>((value, key) => {
      if (value === null || typeof value !== "object") return undefined;
      return (value as Record<string, unknown>)[key];
    }, root);
}

const schemaByType: Record<string, string> = {
  Place: "domain/place",
  VisitGroup: "domain/visit-group",
  Activity: "domain/activity",
  Excursion: "domain/excursion",
  DayPlan: "domain/day-plan",
  AttractionEditorial: "domain/editorial-content",
  BudgetItem: "domain/budget-item",
  Evidence: "domain/evidence",
  EmergencyContact: "domain/emergency-contact",
  MediaAsset: "domain/media-asset",
  MediaUsage: "domain/media-usage",
};

describe("synthetic migration fixture — isolated source-to-contract traceability", () => {
  it("is explicitly synthetic and does not identify a production source file", () => {
    expect(fixture.source_kind).toBe("synthetic-surrogate");
    expect(fixture).not.toHaveProperty("production_source");
    expect(fixture).not.toHaveProperty("source_file");
  });

  it("keeps every mapping source pointer resolvable and every target reference present", () => {
    const source = { source_snapshot: fixture.source_snapshot };
    const targets = [...fixture.expected_domain.sharedRecords, ...fixture.expected_domain.records];
    const targetKeys = new Set(targets.map((record) => `${record.scope}:${record.type}:${record.id}`));

    for (const mapping of fixture.mapping) {
      expect(resolvePointer(source, mapping.source_pointer), mapping.source_pointer).not.toBeUndefined();
      expect(mapping.rule.length).toBeGreaterThan(0);
      for (const target of mapping.target_refs) {
        expect(targetKeys.has(`${target.scope}:${target.type}:${target.id}`), target.id).toBe(true);
      }
    }
  });

  it("validates every expected record against its canonical JSON Schema", () => {
    const records = [...fixture.expected_domain.sharedRecords, ...fixture.expected_domain.records];
    for (const record of records) {
      const schemaName = schemaByType[String(record.type)];
      expect(schemaName, String(record.type)).toBeDefined();
      const validator = validators.get(`https://trip-planner.local/schemas/${schemaName}.schema.json`);
      expect(validator, schemaName).toBeDefined();
      const { scope: _scope, ...schemaPayload } = record;
      expect(validator?.(schemaPayload), JSON.stringify(validator?.errors)).toBe(true);
    }

    const manifestValidator = validators.get("https://trip-planner.local/schemas/trip-manifest.schema.json");
    expect(manifestValidator?.(fixture.expected_domain.manifest), JSON.stringify(manifestValidator?.errors)).toBe(true);
  });

  it("passes cross-record domain validation without blocking issues", () => {
    const dataset = fixture.expected_domain as unknown as DomainDataset;
    const issues = validateDomain(dataset, "2026-12-26");
    expect(issues.filter((issue) => issue.severity === "blocking")).toEqual([]);
  });

  it("preserves ordered day entries, exact budget semantics and trip-level media ownership", () => {
    const records = fixture.expected_domain.records;
    const day = records.find((record) => record.type === "DayPlan");
    const budget = records.find((record) => record.type === "BudgetItem");
    const media = records.find((record) => record.type === "MediaUsage");

    expect((day?.entries as Array<{ sequence: number }>).map((entry) => entry.sequence)).toEqual([1, 2]);
    expect(budget).toMatchObject({ amount_min: 12, amount_max: 12, currency: "EGP", cost_scope: "per_person" });
    expect(media).not.toHaveProperty("subject");
    expect(fixture.expected_domain.manifest.media_refs).toEqual([
      { scope: "trip", type: "MediaUsage", id: "egypt-synthetic:media-usage:hero" },
    ]);
  });
});
