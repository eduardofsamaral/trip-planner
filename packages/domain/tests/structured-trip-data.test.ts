import { existsSync, readFileSync, readdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { loadTripDataset } from "../src/dataset-loader.js";
import { composePublicationDocument } from "../src/publication-composition.js";
import { createDomainSchemaValidators } from "../src/schema-validation.js";
import { parsePublicationPlan, validatePublicationPlan } from "../src/publication-plan.js";
import { isEditorialRecordType } from "../src/editorial-records.js";

const root = new URL("../../../", import.meta.url);
const read = (path: string) => readFileSync(fileURLToPath(new URL(path, root)), "utf8");
function readMarkdownTree(directory: string): string[] {
  const absolute = fileURLToPath(new URL(directory, root));
  return readdirSync(absolute, { withFileTypes: true }).flatMap((entry) => {
    const path = absolute + "/" + entry.name;
    if (entry.isDirectory()) return readMarkdownTree(directory + "/" + entry.name);
    return entry.isFile() && entry.name.endsWith(".md") ? [readFileSync(path, "utf8")] : [];
  });
}
const shared = [
  read("data/shared/countries.yaml"),
  read("data/shared/places.yaml"),
  read("data/shared/experiences.yaml"),
];
const files = [
  "trip.yaml", "itinerary.yaml", "experiences.yaml", "transport.yaml",
  "stays-and-food.yaml", "budget.yaml", "preparation.yaml",
  "evidence.yaml", "decisions.yaml", "media.yaml",
] as const;
function load(folder: string, tripId: string) {
  return loadTripDataset({
    manifestYaml: read("data/trips/" + folder + "/manifest.yaml"),
    sharedAggregateYamls: shared,
    aggregateYamls: [...files, ...(existsSync(fileURLToPath(new URL("data/trips/" + folder + "/seasonality.yaml", root))) ? ["seasonality.yaml"] : []), ...(existsSync(fileURLToPath(new URL("data/trips/" + folder + "/regions.yaml", root))) ? ["regions.yaml"] : []), ...(existsSync(fileURLToPath(new URL("data/trips/" + folder + "/local-transport.yaml", root))) ? ["local-transport.yaml"] : [])].map((name) => read("data/trips/" + folder + "/" + name)),
    editorialMarkdowns: readMarkdownTree("editorial/trips/" + tripId),
  });
}
describe("Responsibility-split trip datasets and editorial Markdown", () => {
  it("loads Egypt without losing editorial, itinerary or shared references", () => {
    const result = load("egito", "egypt-2027");
    const blocking = result.issues.filter((item) => item.severity === "blocking");
    expect(blocking, JSON.stringify(blocking, null, 2)).toEqual([]);
    expect(result.issues.filter((item) => ["missing-reference", "ambiguous-reference", "type-mismatch"].includes(item.code))).toEqual([]);
    expect(result.dataset?.manifest.trip_id).toBe("egypt-2027");
    const records = result.dataset?.records ?? [];
    const sharedRecords = result.dataset?.sharedRecords ?? [];
    expect(records.filter((record) => String(record.type).endsWith("Editorial"))).toHaveLength(51);
    expect(records.filter((record) => record.type === "DayPlan")).toHaveLength(16);
    expect(records.filter((record) => record.type === "Activity")).toHaveLength(12);
    expect(records.filter((record) => record.type === "TransportLeg")).toHaveLength(3);
    expect(records.filter((record) => record.type === "SeasonalComparison")).toHaveLength(1);
    const comparison = records.find((record) => record.type === "SeasonalComparison")!;
    const periods = comparison.periods as Array<{ criteria: Array<{ id: string }> }>;
    expect(periods).toHaveLength(2);
    expect(periods[0]!.criteria.map((criterion) => criterion.id)).toEqual(
      periods[1]!.criteria.map((criterion) => criterion.id),
    );
    expect(records.find((record) => record.id === "egypt-2027:transport-leg:aswan-luxor")?.mode).toBe("transfer");
    expect(records.filter((record) => record.type === "Excursion")).toHaveLength(3);
    expect(records.filter((record) => record.type === "CityEditorial")).toHaveLength(3);
    expect(sharedRecords.filter((record) => record.type === "Place").length).toBeGreaterThan(50);
    const keys = [...sharedRecords, ...records].map((record) => String(record.scope) + ":" + record.type + ":" + record.id);
    expect(new Set(keys).size).toBe(keys.length);
  });
  it("loads Morocco without losing editorial, itinerary or shared references", () => {
    const result = load("marrocos", "morocco-2027");
    const blocking = result.issues.filter((item) => item.severity === "blocking");
    expect(blocking, JSON.stringify(blocking, null, 2)).toEqual([]);
    expect(result.issues.filter((item) => ["missing-reference", "ambiguous-reference", "type-mismatch"].includes(item.code))).toEqual([]);
    expect(result.dataset?.manifest.trip_id).toBe("morocco-2027");
    const records = result.dataset?.records ?? [];
    const sharedRecords = result.dataset?.sharedRecords ?? [];
    expect(records.filter((record) => String(record.type).endsWith("Editorial"))).toHaveLength(40);
    expect(records.filter((record) => record.type === "LocalTransportEditorial")).toHaveLength(4);
    expect(records.filter((record) => record.type === "DayPlan")).toHaveLength(20);
    expect(records.filter((record) => record.type === "Activity")).toHaveLength(20);
    expect(records.filter((record) => record.type === "RouteStage")).toHaveLength(6);
    expect(records.filter((record) => record.type === "SeasonalComparison")).toHaveLength(0);
    expect(records.filter((record) => record.type === "CityEditorial")).toHaveLength(4);
    expect(sharedRecords.filter((record) => record.type === "Place").length).toBeGreaterThan(50);
    const keys = [...sharedRecords, ...records].map((record) => String(record.scope) + ":" + record.type + ":" + record.id);
    expect(new Set(keys).size).toBe(keys.length);
  });

  it("recognizes every published editorial record from both real pilot datasets", () => {
    for (const [folder, tripId] of [["egito", "egypt-2027"], ["marrocos", "morocco-2027"]] as const) {
      const result = load(folder, tripId);
      expect(result.dataset).toBeTruthy();
      const editorial = result.dataset!.records.filter((record) =>
        typeof record.type === "string" && isEditorialRecordType(record.type),
      );
      expect(editorial.length).toBeGreaterThan(0);
      for (const record of editorial) {
        expect(isEditorialRecordType(record.type)).toBe(true);
        expect(record.scope).toBe("trip");
      }
    }
  });
  it("exposes schema-validated editorial records in source order for both pilots", () => {
    for (const [folder, tripId] of [["egito", "egypt-2027"], ["marrocos", "morocco-2027"]] as const) {
      const result = load(folder, tripId);
      expect(result.dataset).toBeTruthy();
      const expected = (result.dataset?.records ?? []).filter(
        (record) => typeof record.type === "string" && isEditorialRecordType(record.type),
      );
      const typed = result.dataset?.editorialRecords ?? [];
      expect(typed.map(({ scope, type, id }) => ({ scope, type, id }))).toEqual(
        expected.map(({ scope, type, id }) => ({ scope, type, id })),
      );
      expect(typed.every((record) => record.scope === "trip")).toBe(true);
    }
  });
  it("composes Egypt with its expanded publication plan", () => {
    const result = load("egito", "egypt-2027");
    expect(result.dataset).toBeTruthy();
    const validators = createDomainSchemaValidators();
    const parsed = parsePublicationPlan(read("data/trips/egito/publication.yaml"), validators.get("https://trip-planner.local/schemas/publication-plan.schema.json"));
    expect(parsed.issues).toEqual([]);
    const validation = validatePublicationPlan(parsed.plan!, result.dataset!);
    expect(validation.issues, JSON.stringify(validation.issues, null, 2)).toEqual([]);
    expect(validation.coverage).toMatchObject({ publicEditorialUnitCount: 54, migratedEditorialUnitCount: 54, pendingEditorialUnitCount: 0, excludedEditorialUnitCount: 0, internalEditorialUnitCount: 0 });
    const publication = composePublicationDocument(result.dataset!, parsed.plan!);
    expect(publication.status).toBe("ready");
    expect(publication.editorialItems).toHaveLength(54);
    expect(publication.editorialItems.filter((item) => item.type === "NarrativeBlock")).toHaveLength(3);
  });
  it("composes Morocco with its preparation blocks", () => {
    const result = load("marrocos", "morocco-2027");
    expect(result.dataset).toBeTruthy();
    const validators = createDomainSchemaValidators();
    const parsed = parsePublicationPlan(read("data/trips/marrocos/publication.yaml"), validators.get("https://trip-planner.local/schemas/publication-plan.schema.json"));
    expect(parsed.issues).toEqual([]);
    const validation = validatePublicationPlan(parsed.plan!, result.dataset!);
    expect(validation.issues, JSON.stringify(validation.issues, null, 2)).toEqual([]);
    expect(validation.coverage).toMatchObject({ publicEditorialUnitCount: 43, migratedEditorialUnitCount: 43, pendingEditorialUnitCount: 0, excludedEditorialUnitCount: 0, internalEditorialUnitCount: 0 });
    const publication = composePublicationDocument(result.dataset!, parsed.plan!);
    expect(publication.status).toBe("ready");
    expect(publication.editorialItems).toHaveLength(43);
    expect(publication.editorialItems.filter((item) => item.type === "NarrativeBlock")).toHaveLength(3);
  });
  it("keeps ten responsibility files per trip and global catalogs separate", () => {
    for (const folder of ["egito", "marrocos"]) {
      for (const name of files) expect(() => read("data/trips/" + folder + "/" + name)).not.toThrow();
      for (const legacy of ["domain.yaml", "editorial.yaml", "shared.yaml", "shared-editorial.yaml"]) {
        expect(existsSync(fileURLToPath(new URL("data/trips/" + folder + "/" + legacy, root)))).toBe(false);
      }
    }
    expect(existsSync(fileURLToPath(new URL("data/trips/egito/local-transport.yaml", root)))).toBe(true);
    expect(existsSync(fileURLToPath(new URL("data/trips/marrocos/local-transport.yaml", root)))).toBe(false);
    for (const name of ["countries.yaml", "places.yaml", "experiences.yaml"]) {
      expect(() => read("data/shared/" + name)).not.toThrow();
    }
  });
});
