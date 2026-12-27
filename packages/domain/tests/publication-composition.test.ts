import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { parse as parseYaml } from "yaml";
import { describe, expect, it } from "vitest";
import { parseHybridSource } from "../src/hybrid-source-parser.js";
import { composePublicationDocument } from "../src/publication-composition.js";
import { stageMarkedPublication } from "../src/publication-staging.js";
import { loadTripDataset } from "../src/dataset-loader.js";
import type { DomainDataset } from "../src/semantic-validation.js";

const origin = { sourceId: "fixture:publication-composition", logicalPath: "fixture.md" };

function readyStage(blocks: number[] = []) {
  return {
    status: "ready" as const,
    sourceSha256: "fixture-sha",
    selectedBlocks: blocks.map((index) => ({
      index,
      content: "This source is intentionally not copied into the composition model.",
      sourceRange: { startByteOffset: index, endByteOffset: index + 1, startLine: index, endLine: index },
    })),
    internalBlockCount: 0,
    unclassifiedRanges: [],
    issues: [],
  };
}

describe("composePublicationDocument", () => {
  it("composes typed route and itinerary data without executing or copying editorial source", () => {
    const dataset: DomainDataset = {
      manifest: { trip_id: "trip-test", title: "Teste", site_visibility: "public" as const },
      sharedRecords: [
        { scope: "shared", id: "place:country:test", type: "Place", name: "País", place_type: "country" },
        { scope: "shared", id: "place:city:origin", type: "Place", name: "Origem", place_type: "city" },
        { scope: "shared", id: "place:city:destination", type: "Place", name: "Destino", place_type: "city" },
      ],
      records: [
        { scope: "trip", id: "group:base", type: "VisitGroup", group_type: "base", title: "Destino", places: [{ scope: "shared", type: "Place", id: "place:city:destination" }], overnight_count: 2 },
        { scope: "trip", id: "route:01", type: "RouteStage", sequence: 1, from: { scope: "shared", type: "Place", id: "place:city:origin" }, to: { scope: "shared", type: "Place", id: "place:city:destination" }, overnights: 2 },
        { scope: "trip", id: "activity:01", type: "Activity", title: "Atividade de chegada", activity_type: "transfer", certainty: "suggestion", notes: "Detalhe de transporte." },
        { scope: "trip", id: "transport:01", type: "TransportLeg", mode: "flight", from: { scope: "shared", type: "Place", id: "place:city:origin" }, to: { scope: "shared", type: "Place", id: "place:city:destination" }, certainty: "suggestion", notes: "Voo previsto." },
        { scope: "trip", id: "excursion:01", type: "Excursion", title: "Passeio compartilhado", departure_base: { scope: "shared", type: "Place", id: "place:city:origin" }, destinations: [{ scope: "shared", type: "Place", id: "place:city:destination" }], transport_mode: "bus", overnight_count: 0, certainty: "estimate", exception_code: "F04", exception_justification: "Retorno à mesma base." },
        { scope: "trip", id: "day:02", type: "DayPlan", day_number: 2, kind: "base", title: "Segundo dia", entries: [
          { sequence: 1, item_ref: { scope: "trip", type: "TransportLeg", id: "transport:01" } },
          { sequence: 2, item_ref: { scope: "trip", type: "Excursion", id: "excursion:01" } },
        ] },
        { scope: "trip", id: "day:01", type: "DayPlan", day_number: 1, kind: "transit", title: "Primeiro dia", entries: [{ sequence: 1, item_ref: { scope: "trip", type: "Activity", id: "activity:01" } }] },
        { scope: "trip", id: "budget:total", type: "BudgetItem", label: "Total", amount_min: 100, amount_max: 200, currency: "BRL" },
        { scope: "trip", id: "editorial:city", type: "CityEditorial", title: "Destino", subject_refs: [{ scope: "shared", type: "Place", id: "place:city:destination" }] },
      ],
    };
    const document = composePublicationDocument(dataset, readyStage([1, 2]) as never);

    expect(document.status).toBe("partial");
    expect(document.trip.title).toBe("Teste");
    expect(document.routeStages.map((item) => item.sequence)).toEqual([1]);
    expect(document.visitGroups[0]?.places[0]?.name).toBe("Destino");
    expect(document.dayPlans.map((item) => item.dayNumber)).toEqual([1, 2]);
    expect(document.dayPlans[0]?.entries).toMatchObject([{ kind: "activity", title: "Atividade de chegada", activityType: "transfer", certainty: "suggestion", notes: "Detalhe de transporte." }]);
    expect(document.dayPlans[1]?.entries.map((entry) => entry.kind)).toEqual(["transport", "excursion"]);
    expect(document.dayPlans[1]?.entries[0]).toMatchObject({ title: "Origem → Destino", from: { name: "Origem" }, to: { name: "Destino" }, mode: "flight" });
    expect(document.dayPlans[1]?.entries[1]).toMatchObject({ departureBase: { name: "Origem" }, destinations: [{ name: "Destino" }], transportMode: "bus", exceptionCode: "F04" });
    expect(document.budgetItems).toHaveLength(1);
    expect(document.editorialItems).toHaveLength(1);
    expect(document.coverage.uncomposedEditorialBlocks.map((item) => item.index)).toEqual([1, 2]);
    expect(JSON.stringify(document)).not.toContain("This source is intentionally");
  });

  it("is ready only when every selected source block has been represented outside the legacy source", () => {
    const dataset: DomainDataset = {
      manifest: { trip_id: "trip-test", title: "Teste", site_visibility: "public" as const },
      sharedRecords: [],
      records: [],
    };
    const document = composePublicationDocument(dataset, readyStage() as never);
    expect(document.status).toBe("ready");
    expect(document.coverage.selectedEditorialBlockCount).toBe(0);
  });

  it("withholds a non-public trip and blocks invalid place references", () => {
    const withheld = composePublicationDocument(
      { manifest: { trip_id: "trip-test", site_visibility: "withheld" }, records: [] },
      { ...readyStage([1]), status: "withheld", selectedBlocks: [] } as never,
    );
    expect(withheld.status).toBe("withheld");
    expect(withheld.visitGroups).toEqual([]);

    const invalid = composePublicationDocument(
      {
        manifest: { trip_id: "trip-test", site_visibility: "public" },
        sharedRecords: [],
        records: [{ scope: "trip", id: "group:bad", type: "VisitGroup", group_type: "base", title: "Sem lugar", places: [{ scope: "shared", type: "Place", id: "missing" }] }],
      },
      readyStage() as never,
    );
    expect(invalid.status).toBe("blocked");
    expect(invalid.issues.map((item) => item.code)).toContain("publication-place-reference-unresolved");

    const invalidActivity = composePublicationDocument(
      {
        manifest: { trip_id: "trip-test", site_visibility: "public" },
        sharedRecords: [],
        records: [{
          scope: "trip",
          id: "day:bad",
          type: "DayPlan",
          day_number: 1,
          kind: "base",
          title: "Dia com atividade ausente",
          entries: [{ sequence: 1, item_ref: { scope: "trip", type: "Activity", id: "missing-activity" } }],
        }],
      },
      readyStage() as never,
    );
    expect(invalidActivity.status).toBe("blocked");
    expect(invalidActivity.issues.map((item) => item.code)).toContain("publication-day-entry-reference-unresolved");
  });

  it("composes the persisted Egypt dataset while explicitly reporting legacy editorial blocks as unmigrated", () => {
    const root = new URL("../../../", import.meta.url);
    const read = (name: string) => readFileSync(fileURLToPath(new URL(`data/trips/egito/${name}`, root)), "utf8");
    const loaded = loadTripDataset({
      manifestYaml: read("manifest.yaml"),
      sharedAggregateYamls: [read("shared.yaml"), read("shared-editorial.yaml")],
      aggregateYamls: [read("trip.yaml")],
    });
    expect(loaded.issues.filter((issue) => issue.severity === "blocking")).toEqual([]);
    expect(loaded.dataset).toBeDefined();

    const source = readFileSync(fileURLToPath(new URL("trips/egito.md", root)), "utf8");
    const parsed = parseHybridSource(source, { sourceId: "trip:egypt-2027", logicalPath: "trips/egito.md" });
    const stage = stageMarkedPublication(parsed, loaded.dataset!.manifest.site_visibility ?? "withheld");
    const document = composePublicationDocument(loaded.dataset!, stage);

    expect(stage.status).toBe("ready");
    expect(document.status).toBe("partial");
    expect(document.trip.id).toBe("egypt-2027");
    expect(document.trip.title).toBe("Egito");
    expect(document.visitGroups.filter((item) => item.groupType === "base")).toHaveLength(3);
    expect(document.visitGroups.filter((item) => item.groupType === "transit_connection")).toHaveLength(1);
    expect(document.visitGroups.filter((item) => item.groupType === "day_trip")).toHaveLength(3);
    expect(document.routeStages.map((item) => item.sequence)).toEqual([1, 2, 3]);
    expect(document.dayPlans).toHaveLength(16);
    expect(document.dayPlans.map((item) => item.dayNumber)).toEqual(Array.from({ length: 16 }, (_, index) => index + 1));
    expect(document.dayPlans.every((item) => item.entries.length === 1)).toBe(true);
    expect(document.dayPlans[2]?.entries[0]?.title).toBe("Planalto de Gizé e Esfinge");
    expect(document.dayPlans.flatMap((item) => item.entries).map((entry) => entry.kind).sort()).toEqual([
      "activity", "activity", "activity", "activity", "activity", "activity", "activity", "activity", "activity", "activity", "activity", "activity", "activity", "excursion", "transport", "transport",
    ].sort());
    expect(document.budgetItems).toHaveLength(1);
    expect(document.editorialItems).toHaveLength(0);
    expect(document.coverage.selectedEditorialBlockCount).toBe(5);
    expect(document.coverage.uncomposedEditorialBlocks.map((item) => item.index)).toEqual([1, 2, 3, 4, 5]);
  }, 30_000);
});
