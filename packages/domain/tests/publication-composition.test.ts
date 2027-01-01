import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { composePublicationDocument } from "../src/publication-composition.js";
import { loadTripDataset } from "../src/dataset-loader.js";
import { createDomainSchemaValidators } from "../src/schema-validation.js";
import { parsePublicationPlan, type PublicationPlan } from "../src/publication-plan.js";
import type { DomainDataset } from "../src/semantic-validation.js";

const cityReference = { scope: "trip" as const, type: "CityEditorial" as const, id: "editorial:city" };

function plan(overrides: Partial<PublicationPlan> = {}): PublicationPlan {
  return {
    schema_version: "1.0.0",
    trip_id: "trip-test",
    scope: "editorial",
    inventory_status: "complete",
    sections: [{
      id: "city-context",
      title: "Contexto das cidades",
      sequence: 1,
      content_type: "CityEditorial",
      units: [{
        id: "city",
        kind: "editorial_record",
        visibility: "public",
        status: "migrated",
        reference: cityReference,
      }],
    }],
    ...overrides,
  };
}

function fixtureDataset(): DomainDataset {
  return {
    manifest: { trip_id: "trip-test", title: "Teste", site_visibility: "public" },
    sharedRecords: [
      { scope: "shared", id: "place:country:test", type: "Place", name: "País" },
      { scope: "shared", id: "place:city:origin", type: "Place", name: "Origem", place_type: "city" },
      { scope: "shared", id: "place:city:destination", type: "Place", name: "Destino", place_type: "city" },
    ],
    records: [
      { scope: "trip", id: "group:base", type: "VisitGroup", group_type: "base", title: "Destino", subtitle: "Contexto editorial da cidade-base.", places: [{ scope: "shared", type: "Place", id: "place:city:destination" }], overnight_count: 2 },
      { scope: "trip", id: "route:01", type: "RouteStage", sequence: 1, from: { scope: "shared", type: "Place", id: "place:city:origin" }, to: { scope: "shared", type: "Place", id: "place:city:destination" }, overnights: 2 },
      { scope: "trip", id: "activity:01", type: "Activity", title: "Atividade de chegada", activity_type: "transfer", certainty: "suggestion", notes: "Detalhe de transporte." },
      { scope: "trip", id: "transport:01", type: "TransportLeg", mode: "flight", from: { scope: "shared", type: "Place", id: "place:city:origin" }, to: { scope: "shared", type: "Place", id: "place:city:destination" }, certainty: "suggestion", notes: "Voo previsto." },
      { scope: "trip", id: "excursion:01", type: "Excursion", title: "Passeio compartilhado", departure_base: { scope: "shared", type: "Place", id: "place:city:origin" }, destinations: [{ scope: "shared", type: "Place", id: "place:city:destination" }], transport_mode: "bus", overnight_count: 0, certainty: "estimate", exception_code: "F04", exception_justification: "Retorno à mesma base." },
      { scope: "trip", id: "day:02", type: "DayPlan", day_number: 2, kind: "base", title: "Segundo dia", entries: [
        { sequence: 1, item_ref: { scope: "trip", type: "TransportLeg", id: "transport:01" } },
        { sequence: 2, item_ref: { scope: "trip", type: "Excursion", id: "excursion:01" } },
      ] },
      { scope: "trip", id: "day:01", type: "DayPlan", day_number: 1, kind: "transit", title: "Primeiro dia", entries: [{ sequence: 1, item_ref: { scope: "trip", type: "Activity", id: "activity:01" } }] },
      { scope: "trip", id: "budget:total", type: "BudgetItem", label: "Passagens", amount_min: 100, amount_max: 200, currency: "BRL", cost_scope: "per_group", quantity: 1, category: "international_airfare" },
      { scope: "trip", id: "budget:transport", type: "BudgetItem", label: "Transporte entre cidades", amount_min: 50, amount_max: 50, currency: "BRL", cost_scope: "per_group", quantity: 1, category: "intercity_transport" },
      { scope: "trip", id: "budget:local", type: "BudgetItem", label: "Transporte local", amount_min: 20, amount_max: 20, currency: "BRL", cost_scope: "per_group", quantity: 1, category: "local_transport" },
      { scope: "trip", id: "budget:visa", type: "BudgetItem", label: "Visto", amount_min: 30, amount_max: 30, currency: "USD", cost_scope: "per_person", quantity: 2, category: "visa" },
      { scope: "trip", id: "budget:optional-ticket", type: "BudgetItem", label: "Ingresso opcional", amount_min: 100, amount_max: 100, currency: "EGP", cost_scope: "per_person", quantity: 2, category: "optional_attraction_admission" },
      { scope: "trip", id: "budget:summary", type: "TripBudgetSummary", party_size: 2, duration_days: 16, duration_nights: 13, base_currency: "BRL", status: "incomplete", contingency_percent: 10, included_item_refs: [
        { scope: "trip", type: "BudgetItem", id: "budget:total" },
        { scope: "trip", type: "BudgetItem", id: "budget:transport" },
        { scope: "trip", type: "BudgetItem", id: "budget:local" },
        { scope: "trip", type: "BudgetItem", id: "budget:visa" },
      ], optional_item_refs: [{ scope: "trip", type: "BudgetItem", id: "budget:optional-ticket" }], missing_categories: ["international_airfare"], exchange_rates: [{ from_currency: "USD", to_currency: "BRL", rate: 5.65, observed_at: "2026-12-27T00:00:00Z", evidence_ref: { scope: "trip", type: "Evidence", id: "fx:usd-brl" } }] },
      { scope: "trip", id: "editorial:city", type: "CityEditorial", title: "Destino", about: "Contexto editorial da cidade.", subject_refs: [{ scope: "shared", type: "Place", id: "place:city:destination" }] },
    ],
    editorialRecords: [{ scope: "trip", id: "editorial:city", type: "CityEditorial", title: "Destino", about: "Contexto editorial da cidade.", subject_refs: [{ scope: "shared", type: "Place", id: "place:city:destination" }] }],
  };
}

describe("composePublicationDocument", () => {
  it("composes typed route, itinerary and migrated editorial data from a structured plan", () => {
    const document = composePublicationDocument(fixtureDataset(), plan());

    expect(document.status).toBe("ready");
    expect(document.trip.title).toBe("Teste");
    expect(document.routeStages.map((item) => item.sequence)).toEqual([1]);
    expect(document.visitGroups[0]?.places[0]?.name).toBe("Destino");
    expect(document.dayPlans.map((item) => item.dayNumber)).toEqual([1, 2]);
    expect(document.dayPlans[0]?.entries).toMatchObject([{ kind: "activity", title: "Atividade de chegada", activityType: "transfer", certainty: "suggestion", notes: "Detalhe de transporte." }]);
    expect(document.dayPlans[1]?.entries.map((entry) => entry.kind)).toEqual(["transport", "excursion"]);
    expect(document.dayPlans[1]?.entries[0]).toMatchObject({ title: "Origem → Destino", from: { name: "Origem" }, to: { name: "Destino" }, mode: "flight" });
    expect(document.dayPlans[1]?.entries[1]).toMatchObject({ departureBase: { name: "Origem" }, destinations: [{ name: "Destino" }], transportMode: "bus", exceptionCode: "F04" });
    expect(document.budgetItems).toHaveLength(5);
    expect(document.budgetSummary).toMatchObject({ id: "budget:summary", status: "incomplete", party_size: 2 });
    expect(document.includedBudgetItems.map((item) => item.id)).toEqual(["budget:total", "budget:transport", "budget:local", "budget:visa"]);
    expect(document.optionalBudgetItems.map((item) => item.id)).toEqual(["budget:optional-ticket"]);
    expect(document.budgetSubtotals).toEqual([
      { currency: "BRL", amountMin: 170, amountMax: 270, itemCount: 3 },
      { currency: "USD", amountMin: 60, amountMax: 60, itemCount: 1 },
    ]);
    expect(document.budgetCategoryTotals).toEqual([
      { category: "international_airfare", currency: "BRL", amountMin: 100, amountMax: 200, itemCount: 1 },
      { category: "internal_transport", currency: "BRL", amountMin: 70, amountMax: 70, itemCount: 2 },
      { category: "visas", currency: "BRL", amountMin: 339, amountMax: 339, itemCount: 1 },
    ]);
    expect(document.editorialItems.map((item) => item.id)).toEqual(["editorial:city"]);
    expect(document.editorialPreviewItems).toEqual([]);
    expect(document.coverage).toMatchObject({ inventoryStatus: "complete", publicEditorialUnitCount: 1, migratedEditorialUnitCount: 1, pendingEditorialUnitCount: 0 });
  });

  it("keeps pending public units out of publishable records and preserves them for technical preview", () => {
    const pendingPlan = plan({
      inventory_status: "incomplete",
      inventory_note: "Ainda há narrativa não inventariada.",
      sections: [{
        id: "city-context",
        title: "Contexto das cidades",
        sequence: 1,
        content_type: "CityEditorial",
        units: [{ id: "city", kind: "editorial_record", visibility: "public", status: "pending", reference: cityReference }],
      }],
    });
    const document = composePublicationDocument(fixtureDataset(), pendingPlan);

    expect(document.status).toBe("partial");
    expect(document.editorialItems).toEqual([]);
    expect(document.editorialPreviewItems.map((item) => item.id)).toEqual(["editorial:city"]);
    expect(document.coverage).toMatchObject({ inventoryStatus: "incomplete", publicEditorialUnitCount: 1, migratedEditorialUnitCount: 0, pendingEditorialUnitCount: 1 });
  });

  it("does not expose internal or explicitly excluded units", () => {
    const internalRecord = { scope: "trip" as const, type: "CityEditorial" as const, id: "editorial:internal" };
    const baseDataset = fixtureDataset();
    const dataset: DomainDataset = {
      ...baseDataset,
      records: [...baseDataset.records, { ...internalRecord, title: "Interno" }],
    };
    const value = plan({
      sections: [{
        id: "city-context",
        title: "Contexto das cidades",
        sequence: 1,
        content_type: "CityEditorial",
        units: [
          { id: "city", kind: "editorial_record", visibility: "public", status: "migrated", reference: cityReference },
          { id: "internal", kind: "editorial_record", visibility: "internal", status: "migrated", reference: internalRecord },
          { id: "excluded", kind: "editorial_record", visibility: "public", status: "excluded", exclusion_reason: "Duplicação consolidada em outra ficha." },
        ],
      }],
    });
    const document = composePublicationDocument(dataset, value);

    expect(document.status).toBe("ready");
    expect(document.editorialItems.map((item) => item.id)).toEqual(["editorial:city"]);
    expect(document.editorialPreviewItems).toEqual([]);
    expect(document.coverage).toMatchObject({ publicEditorialUnitCount: 2, migratedEditorialUnitCount: 1, excludedEditorialUnitCount: 1, internalEditorialUnitCount: 1 });
    expect(JSON.stringify(document)).not.toContain("Interno");
  });

  it("blocks unresolved or family-mismatched references", () => {
    const unresolved = plan({
      sections: [{
        id: "city-context",
        title: "Contexto das cidades",
        sequence: 1,
        content_type: "CityEditorial",
        units: [{ id: "missing", kind: "editorial_record", visibility: "public", status: "migrated", reference: { scope: "trip", type: "CityEditorial", id: "missing" } }],
      }],
    });
    const invalid = composePublicationDocument(fixtureDataset(), unresolved);
    expect(invalid.status).toBe("blocked");
    expect(invalid.issues.map((item) => item.code)).toContain("publication-reference-unresolved");

    const wrongFamily = plan({
      sections: [{
        id: "city-context",
        title: "Contexto das cidades",
        sequence: 1,
        content_type: "CityEditorial",
        units: [{ id: "wrong", kind: "editorial_record", visibility: "public", status: "migrated", reference: { scope: "trip", type: "FoodEditorial", id: "editorial:food" } }],
      }],
    });
    const baseMismatchDataset = fixtureDataset();
    const mismatchDataset: DomainDataset = {
      ...baseMismatchDataset,
      records: [...baseMismatchDataset.records, { scope: "trip", id: "editorial:food", type: "FoodEditorial", title: "Prato" }],
    };
    const mismatched = composePublicationDocument(mismatchDataset, wrongFamily);
    expect(mismatched.status).toBe("blocked");
    expect(mismatched.issues.map((item) => item.code)).toContain("publication-section-type-mismatch");
  });

  it("preserves media source URI in the public publication document", () => {
    const dataset = fixtureDataset();
    const withMedia: DomainDataset = {
      ...dataset,
      records: [
        ...dataset.records,
        {
          scope: "trip",
          id: "media:asset:koshari",
          type: "MediaAsset",
          uri: "https://commons.wikimedia.org/wiki/Special:FilePath/Egyptian_Koshari.jpg",
          media_type: "image",
          credit: "Basma",
          license: "CC BY-SA 4.0",
          source_uri: "https://commons.wikimedia.org/wiki/File:Egyptian_Koshari.jpg",
        },
        {
          scope: "trip",
          id: "media:usage:koshari",
          type: "MediaUsage",
          asset: { scope: "trip", type: "MediaAsset", id: "media:asset:koshari" },
          subject: { scope: "trip", type: "FoodExperience", id: "food:koshari" },
          role: "hero",
          visibility: "public",
        },
      ],
    };

    const document = composePublicationDocument(withMedia, plan({ sections: [] }));

    expect(document.media).toContainEqual(expect.objectContaining({
      uri: "https://commons.wikimedia.org/wiki/Special:FilePath/Egyptian_Koshari.jpg",
      credit: "Basma",
      license: "CC BY-SA 4.0",
      source_uri: "https://commons.wikimedia.org/wiki/File:Egyptian_Koshari.jpg",
    }));
  });

  it("withholds a non-public trip and blocks invalid canonical references", () => {
    const withheld = composePublicationDocument(
      { manifest: { trip_id: "trip-test", site_visibility: "withheld" }, records: [] },
      plan({ sections: [] }),
    );
    expect(withheld.status).toBe("withheld");
    expect(withheld.visitGroups).toEqual([]);

    const invalid = composePublicationDocument(
      {
        manifest: { trip_id: "trip-test", site_visibility: "public" },
        sharedRecords: [],
        records: [{ scope: "trip", id: "group:bad", type: "VisitGroup", group_type: "base", title: "Sem lugar", places: [{ scope: "shared", type: "Place", id: "missing" }] }],
      },
      plan({ sections: [] }),
    );
    expect(invalid.status).toBe("blocked");
    expect(invalid.issues.map((item) => item.code)).toContain("publication-place-reference-unresolved");
  });

  it("parses and validates the persisted Egypt plan against its schema", () => {
    const root = new URL("../../../", import.meta.url);
    const source = readFileSync(fileURLToPath(new URL("data/trips/egito/publication.yaml", root)), "utf8");
    const validators = createDomainSchemaValidators();
    const parsed = parsePublicationPlan(source, validators.get("https://trip-planner.local/schemas/publication-plan.schema.json"));
    expect(parsed.issues).toEqual([]);
    expect(parsed.plan?.sections.map((section) => section.content_type)).toEqual([
      "CityEditorial", "AttractionEditorial", "FoodEditorial", "RestaurantEditorial", "RegionEditorial", "StayEditorial", "LocalTransportEditorial", "NarrativeBlock",
    ]);
  });

  it("publishes NarrativeBlock records selected by the publication plan", () => {
    const baseDataset = fixtureDataset();
    const narrative = {
      scope: "trip" as const,
      id: "egypt:narrative-block:culture",
      type: "NarrativeBlock",
      kind: "culture",
      title: "Cultura e convivência religiosa",
      summary: "Contexto cultural.",
      guidance: ["Respeitar costumes locais."],
      sources: [{ label: "Fonte oficial", url: "https://example.org/culture" }],
      verification_date: "2026-12-28",
      source_status: "current",
      reconfirmation: "Reconfirmar antes da visita.",
    } satisfies import("../src/editorial-records.js").NarrativeBlock;
    const dataset: DomainDataset = {
      ...baseDataset,
      records: [...baseDataset.records, narrative],
      editorialRecords: [...(baseDataset.editorialRecords ?? []), narrative],
    };
    const basePlan = plan();
    const publicationPlan = plan({
      sections: [
        ...basePlan.sections,
        {
          id: "culture-safety",
          title: "Cultura, etiqueta e segurança",
          sequence: 2,
          content_type: "NarrativeBlock",
          units: [{
            id: "culture",
            kind: "editorial_record",
            visibility: "public",
            status: "migrated",
            reference: { scope: "trip", type: "NarrativeBlock", id: narrative.id },
          }],
        },
      ],
    });
    const document = composePublicationDocument(dataset, publicationPlan);
    expect(document.status).toBe("ready");
    expect(document.editorialItems).toContainEqual(narrative);
  });

  it("rejects malformed plans and reports duplicate or incomplete declarations", () => {
    const validators = createDomainSchemaValidators();
    const invalidSchema = parsePublicationPlan("schema_version: 1.0.0\ntrip_id: trip-test\nsections: []", validators.get("https://trip-planner.local/schemas/publication-plan.schema.json"));
    expect(invalidSchema.plan).toBeUndefined();
    expect(invalidSchema.issues.length).toBeGreaterThan(0);

    const invalid = plan({
      inventory_status: "complete",
      sections: [{
        id: "city-context",
        title: "Contexto das cidades",
        sequence: 1,
        content_type: "CityEditorial",
        units: [
          { id: "city", kind: "editorial_record", visibility: "public", status: "pending", reference: cityReference },
          { id: "city", kind: "editorial_record", visibility: "public", status: "pending", reference: cityReference },
        ],
      }],
    });
    const document = composePublicationDocument(fixtureDataset(), invalid);
    expect(document.status).toBe("blocked");
    expect(document.issues.map((item) => item.code)).toContain("publication-unit-id-duplicate");
    expect(document.issues.map((item) => item.code)).toContain("publication-inventory-incomplete");
  });
});
