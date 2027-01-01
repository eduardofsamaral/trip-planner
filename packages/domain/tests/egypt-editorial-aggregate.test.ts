import { createHash } from "node:crypto";
import { readFileSync, readdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { loadTripDataset } from "../src/dataset-loader.js";
import { composePublicationDocument } from "../src/publication-composition.js";
import { createDomainSchemaValidators } from "../src/schema-validation.js";
import { parsePublicationPlan } from "../src/publication-plan.js";

const root = new URL("../../../", import.meta.url);
const read = (path: string) => readFileSync(fileURLToPath(new URL(path, root)), "utf8");

function readEditorialTree(directory: string): string[] {
  const absolute = fileURLToPath(new URL(directory, root));
  return readdirSync(absolute, { withFileTypes: true }).flatMap((entry) => {
    const path = absolute + "/" + entry.name;
    if (entry.isDirectory()) return readEditorialTree(directory + "/" + entry.name);
    return entry.isFile() && entry.name.endsWith(".md") ? [readFileSync(path, "utf8")] : [];
  });
}
const loadEgypt = () => loadTripDataset({
  manifestYaml: read("data/trips/egito/manifest.yaml"),
  sharedAggregateYamls: [
    read("data/shared/countries.yaml"),
    read("data/shared/places.yaml"),
    read("data/shared/experiences.yaml"),
  ],
  aggregateYamls: [
    "trip.yaml", "itinerary.yaml", "experiences.yaml", "transport.yaml",
    "stays-and-food.yaml", "regions.yaml", "local-transport.yaml", "budget.yaml", "preparation.yaml",
    "evidence.yaml", "decisions.yaml", "media.yaml",
  ].map((name) => read("data/trips/egito/" + name)),
  editorialMarkdowns: readEditorialTree("editorial/trips/egypt-2027"),
});

describe("Egypt typed editorial aggregate", () => {
  it("loads the three city fiches with resolved Place and VisitGroup relations", () => {
    const loaded = loadEgypt();
    const blocking = loaded.issues.filter((issue) => issue.severity === "blocking");
    expect(blocking, JSON.stringify(blocking, null, 2)).toEqual([]);
    const attractionPlaces = (loaded.dataset!.sharedRecords ?? []).filter((record) => record.type === "Place" && ["place:attraction:pyramids-giza", "place:attraction:giza-plateau", "place:attraction:great-sphinx"].includes(record.id));
    expect(attractionPlaces.map((record) => record.id).sort()).toEqual([
      "place:attraction:pyramids-giza",
      "place:attraction:giza-plateau",
      "place:attraction:great-sphinx",
    ].sort());
    expect(attractionPlaces.every((record) => (record.parent as { id?: string } | undefined)?.id === "place:city:cairo-giza")).toBe(true);
    const dayTrips = loaded.dataset!.records.filter((record) => record.type === "VisitGroup" && record.group_type === "day_trip");
    expect(dayTrips).toHaveLength(3);
    expect(dayTrips.every((group) => Array.isArray(group.excursion_refs) && group.excursion_refs.length === 1 && (group.excursion_refs[0] as { type?: string }).type === "Excursion")).toBe(true);
    const cityEditorial = loaded.dataset!.records.filter((record) => record.type === "CityEditorial");
    expect(cityEditorial.map((record) => record.id).sort()).toEqual([
      "egypt-2027:editorial:cairo-gize",
      "egypt-2027:editorial:aswan",
      "egypt-2027:editorial:luxor",
    ].sort());
    for (const record of cityEditorial) {
      expect(record.subject_refs).toHaveLength(2);
      expect(typeof record.about).toBe("string");
    }
  });

  it("loads the 13 region records with city-base references, roles, media and evidence", () => {
    const loaded = loadEgypt();
    const blocking = loaded.issues.filter((issue) => issue.severity === "blocking");
    expect(blocking, JSON.stringify(blocking, null, 2)).toEqual([]);
    const regions = loaded.dataset!.records.filter((record) => record.type === "RegionEditorial");
    expect(regions).toHaveLength(13);
    const schema = createDomainSchemaValidators().get("https://trip-planner.local/schemas/domain/editorial-region.schema.json");
    expect(schema).toBeTruthy();
    for (const region of regions) {
      const { scope: _scope, ...schemaRecord } = region;
      expect(schema!(schemaRecord), JSON.stringify(schema!.errors, null, 2)).toBe(true);
      expect(region.subject_refs).toHaveLength(1);
      expect(region.evidence_refs).toHaveLength(1);
    }
    expect(Object.fromEntries(["cairo-gize", "aswan", "luxor"].map((base) => [
      base,
      regions.filter((region) => (region.subject_refs as Array<{ id: string }>)[0]?.id === `egypt-2027:visit-group:${base}`).length,
    ]))).toEqual({ "cairo-gize": 5, aswan: 4, luxor: 4 });
    const downtown = regions.find((region) => region.id.endsWith("region-cairo-downtown-tahrir"));
    expect(downtown).toMatchObject({ role: "primary", area: expect.any(String), profile: expect.any(String), summary: expect.any(String) });
    expect(downtown?.media_refs).toHaveLength(1);
    expect(downtown?.evidence_refs).toHaveLength(1);
  });

  it("loads the three city-base local transport comparisons with evidenced, scoped options", () => {
    const loaded = loadEgypt();
    const blocking = loaded.issues.filter((issue) => issue.severity === "blocking");
    expect(blocking, JSON.stringify(blocking, null, 2)).toEqual([]);
    const records = loaded.dataset!.records.filter((record) => record.type === "LocalTransportEditorial");
    expect(records).toHaveLength(3);
    const validator = createDomainSchemaValidators().get("https://trip-planner.local/schemas/domain/editorial-local-transport.schema.json");
    expect(validator).toBeTruthy();
    for (const record of records) {
      const { scope: _scope, ...schemaRecord } = record;
      expect(validator!(schemaRecord), JSON.stringify(validator!.errors, null, 2)).toBe(true);
      expect(record.subject_refs).toHaveLength(1);
      const options = record.options as Array<Record<string, unknown>>;
      expect(options.length).toBeGreaterThanOrEqual(4);
      for (const option of options) {
        expect(option.when_to_use).toBeTruthy();
        expect(option.limitations).toBeTruthy();
        expect(option.evidence_refs).toHaveLength(1);
        if (option.cost) {
          expect(option.currency).toBeTruthy();
          expect(option.cost_scope).toBeTruthy();
        }
      }
    }
    expect(records.map((record) => (record.options as unknown[]).length)).toEqual([5, 5, 4]);
    expect(records.map((record) => (record.subject_refs as Array<{ id: string }>)[0]?.id)).toEqual([
      "egypt-2027:visit-group:cairo-gize",
      "egypt-2027:visit-group:aswan",
      "egypt-2027:visit-group:luxor",
    ]);
  });

  it("publishes all 54 Egypt editorial records, including two circuit attraction fiches and three NarrativeBlock", () => {
    const loaded = loadEgypt();
    expect(loaded.dataset).toBeTruthy();
    const validators = createDomainSchemaValidators();
    const parsedPlan = parsePublicationPlan(
      read("data/trips/egito/publication.yaml"),
      validators.get("https://trip-planner.local/schemas/publication-plan.schema.json"),
    );
    expect(parsedPlan.issues).toEqual([]);
    expect(parsedPlan.plan).toBeTruthy();
    const publication = composePublicationDocument(loaded.dataset!, parsedPlan.plan!);

    expect(publication.status).toBe("ready");
    expect(publication.coverage).toMatchObject({
      inventoryStatus: "complete",
      publicEditorialUnitCount: 54,
      migratedEditorialUnitCount: 54,
      pendingEditorialUnitCount: 0,
      excludedEditorialUnitCount: 0,
      internalEditorialUnitCount: 0,
      editorialRecordCount: 54,
    });
    expect(publication.editorialItems).toHaveLength(54);
    expect(publication.editorialItems.every((record) => record.type.endsWith("Editorial") || record.type === "NarrativeBlock")).toBe(true);
    expect(Object.fromEntries(["CityEditorial", "AttractionEditorial", "FoodEditorial", "RestaurantEditorial", "StayEditorial", "RegionEditorial", "LocalTransportEditorial", "NarrativeBlock"].map((type) => [type, publication.editorialItems.filter((record) => record.type === type).length]))).toEqual({
      CityEditorial: 3,
      AttractionEditorial: 13,
      FoodEditorial: 6,
      RestaurantEditorial: 3,
      StayEditorial: 10,
      RegionEditorial: 13,
      LocalTransportEditorial: 3,
      NarrativeBlock: 3,
    });
    expect(publication.editorialPreviewItems).toHaveLength(0);
    expect(publication.trip.id).toBe("egypt-2027");
    expect(publication.visitGroups.filter((item) => item.groupType === "base")).toHaveLength(3);
    expect(publication.visitGroups.filter((item) => item.groupType === "base").map((item) => item.title)).toEqual(["Cairo/Gizé", "Aswan", "Luxor"]);
    expect(publication.visitGroups.filter((item) => item.groupType === "transit_connection")).toHaveLength(1);
    expect(publication.visitGroups.filter((item) => item.groupType === "day_trip")).toHaveLength(3);
    expect(publication.routeStages.map((item) => item.sequence)).toEqual([1, 2, 3]);
    expect(publication.dayPlans).toHaveLength(16);
    expect(publication.dayPlans.map((item) => item.dayNumber)).toEqual(Array.from({ length: 16 }, (_, index) => index + 1));
  }, 20000);
  it("publishes Dendera as an optional Luxor day trip without adding it to the base calendar", () => {
    const loaded = loadEgypt();
    const blocking = loaded.issues.filter((issue) => issue.severity === "blocking");
    expect(blocking, JSON.stringify(blocking, null, 2)).toEqual([]);
    const records = loaded.dataset!.records;
    const find = (id: string) => records.find((record) => record.id === id);
    const dendera = find("egypt-2027:editorial:dendera");
    expect(dendera).toMatchObject({
      type: "AttractionEditorial",
      title: "Templo de Hathor, em Dendera",
      classification: "recommended",
      subject_refs: [{ scope: "shared", type: "Place", id: "place:other:dendera" }],
      typical_visit_duration: { minimum: 1.5, maximum: 2, unit: "hours", scope: "on_site" },
      cost_refs: expect.arrayContaining([
        { scope: "trip", type: "BudgetItem", id: "egypt-2027:budget:dendera-admission" },
        { scope: "trip", type: "BudgetItem", id: "egypt-2027:budget:dendera-roof-panorama" },
        { scope: "trip", type: "BudgetItem", id: "egypt-2027:budget:dendera-catacombs-serdab" },
        { scope: "trip", type: "BudgetItem", id: "egypt-2027:budget:dendera-parking" },
      ]),
    });
    expect(dendera?.media_refs).toEqual(expect.arrayContaining([
      { scope: "trip", type: "MediaUsage", id: "egypt-2027:media-usage:dendera-exterior" },
      { scope: "trip", type: "MediaUsage", id: "egypt-2027:media-usage:dendera-hypostyle" },
      { scope: "trip", type: "MediaUsage", id: "egypt-2027:media-usage:dendera-ceiling" },
    ]));
    expect(find("egypt-2027:media-usage:dendera-exterior")).toMatchObject({
      type: "MediaUsage", role: "hero", position: 0, visibility: "public",
    });
    expect(find("egypt-2027:media-usage:dendera-hypostyle")).toMatchObject({
      type: "MediaUsage", role: "illustration", position: 1, visibility: "public",
    });
    expect(find("egypt-2027:media-usage:dendera-ceiling")).toMatchObject({
      type: "MediaUsage", role: "illustration", position: 2, visibility: "public",
    });
    expect(find("egypt-2027:evidence:dendera-admission")).toMatchObject({
      type: "Evidence", status: "needs_reconfirmation", certainty: "fact",
    });
    expect(find("egypt-2027:evidence:dendera-hours")).toMatchObject({
      type: "Evidence", status: "needs_reconfirmation", certainty: "fact",
    });
    expect(find("egypt-2027:evidence:dendera-context")).toMatchObject({
      type: "Evidence", status: "verified", certainty: "fact",
    });
    expect(find("egypt-2027:excursion:dendera")).toMatchObject({
      type: "Excursion",
      title: "Dendera desde Luxor",
      departure_base: { scope: "shared", type: "Place", id: "place:city:luxor" },
      destinations: [{ scope: "shared", type: "Place", id: "place:other:dendera" }],
      transport_mode: "car",
      travel_hours_each_way: 1.5,
      effective_visit_hours: 2,
      overnight_count: 0,
      certainty: "suggestion",
    });
    expect(find("egypt-2027:budget:dendera-roof-panorama")).toMatchObject({
      type: "BudgetItem", amount_min: 100, amount_max: 100, currency: "EGP",
      cost_scope: "per_person", quantity: 2, certainty: "fact",
      category: "optional_attraction_admission",
    });
    expect(find("egypt-2027:budget:dendera-catacombs-serdab")).toMatchObject({
      type: "BudgetItem", amount_min: 100, amount_max: 100, currency: "EGP",
      cost_scope: "per_person", quantity: 2, certainty: "fact",
      category: "optional_attraction_admission",
    });
    expect(find("egypt-2027:budget:dendera-parking")).toMatchObject({
      type: "BudgetItem", amount_min: 25, amount_max: 25, currency: "EGP",
      cost_scope: "per_group", quantity: 1, certainty: "fact",
      category: "other_expenses",
    });
    expect(find("egypt-2027:budget:dendera-admission")).toMatchObject({
      type: "BudgetItem", amount_min: 300, amount_max: 300, currency: "EGP",
      cost_scope: "per_person", quantity: 2, certainty: "fact",
      related_entity: { scope: "shared", type: "Place", id: "place:other:dendera" },
    });
    const publication = composePublicationDocument(
      loaded.dataset!,
      parsePublicationPlan(
        read("data/trips/egito/publication.yaml"),
        createDomainSchemaValidators().get("https://trip-planner.local/schemas/publication-plan.schema.json"),
      ).plan!,
    );
    const group = publication.visitGroups.find((item) => item.id === "egypt-2027:visit-group:day-trip-3");
    expect(group).toMatchObject({
      groupType: "day_trip",
      title: "Dendera — Templo de Hathor",
      durationLabel: "5–6 h porta a porta",
      statusState: "suggestion",
      parentGroupId: "egypt-2027:visit-group:luxor",
    });
    expect(find("egypt-2027:visit-group:day-trip-3")?.stage_refs).toContainEqual({
      scope: "trip", type: "Excursion", id: "egypt-2027:excursion:dendera",
    });
    expect(publication.dayPlans).toHaveLength(16);
    expect(publication.dayPlans.some((day) => JSON.stringify(day).toLowerCase().includes("dendera"))).toBe(false);
    expect(publication.editorialItems).toContainEqual(expect.objectContaining({
      id: "egypt-2027:editorial:dendera", type: "AttractionEditorial",
    }));
    const astroPage = read("apps/astro-preview/src/pages/egito/index.astro");
    expect(astroPage).toContain('import { composeExcursionCards } from "../../lib/excursion-card-composer.js";');
    expect(astroPage).toContain("const excursionCardItems = composeExcursionCards(");
    const excursionComposer = read("apps/astro-preview/src/lib/excursion-card-composer.ts");
    expect(excursionComposer).toContain("references(groupRecord.excursion_refs)");
    expect(excursionComposer).toContain("sameReference(subject, reference)");
    expect(excursionComposer).toContain("excursion-ambiguous");
    expect(excursionComposer).not.toContain("const candidates = domainRecords.filter");
    expect(excursionComposer).not.toContain("const candidates = domainRecords.filter");
  });

  it("keeps the Astro loader independent from Markdown parsing and legacy publication markers", () => {
    const loader = read("apps/astro-preview/src/lib/egypt.ts");
    expect(loader).not.toContain("trips/egito.md");
    expect(loader).not.toContain("parseHybridSource");
    expect(loader).not.toContain("stageMarkedPublication");
    expect(loader).toContain('dataDirectory: "data/trips/egito"');
    const sharedLoader = read("apps/astro-preview/src/lib/trip-preview-loader.ts");
    expect(sharedLoader).toContain('readRepositoryFile(dataPath("publication.yaml"))');
  });

  it("reports all five PUBLIC blocks as fully structured", () => {
    const traceability = JSON.parse(read("data/trips/egito/editorial-traceability.json")) as {
      source: { sha256: string };
      records: Array<{ id: string; type: string; source_block: number; publication: { eligible: boolean } }>;
      coverage: {
        selected_public_blocks: number;
        fully_structured_public_blocks: number[];
        partially_structured_public_blocks: number[];
        unstructured_public_blocks: number[];
        structured_editorial_record_count: number;
        internal_content_included: boolean;
        publication_status: string;
        publication_eligible: boolean;
      };
      documents: Array<{ id: string; path: string; status: string }>;
      publication_reconciliation: {
        publication_plan: string;
        publication_unit_count: number;
        traceability_record_count: number;
        legacy_traceability_record_count: number;
        publication_units_covered_by_legacy_traceability: number;
        publication_units_with_field_provenance_count: number;
        publication_units_covered_total: number;
        historical_traceability_record_count: number;
        publication_coverage_status: string;
        publication_units_without_field_provenance: Array<{ id: string; type: string; reason: string }>;
        publication_units_with_field_provenance: Array<{
          id: string;
          type: string;
          source_file: string;
          source_blob_sha: string;
          field_provenance: Record<string, {
            source_range: { start_line: number; end_line: number };
            method: string;
            review_state: string;
          }>;
        }>;
        field_provenance_mapping_status: string;
        historical_traceability_records_not_in_publication: Array<{ id: string; type: string; reason: string }>;
      };
    };
    const source = read("trips/egito.md");
    expect(traceability.source.sha256).toBe(createHash("sha256").update(source, "utf8").digest("hex"));
    expect(traceability.coverage).toMatchObject({
      selected_public_blocks: 5,
      fully_structured_public_blocks: [1, 2, 3, 4, 5],
      partially_structured_public_blocks: [],
      unstructured_public_blocks: [],
      structured_editorial_record_count: 31,
      internal_content_included: false,
      publication_status: "complete",
      publication_eligible: true,
    });
    expect(traceability.records).toHaveLength(31);
    expect(traceability.documents).toHaveLength(4);
    expect(traceability.records.every((record) => record.source_block === 1 && record.publication.eligible === true)).toBe(true);
    const publicationPlan = read("data/trips/egito/publication.yaml");
    const publicationRefs = [...publicationPlan.matchAll(/reference:\s*\{[^}]*type:\s*([^,}]+),\s*id:\s*([^}]+)\}/g)];
    expect(publicationRefs).toHaveLength(54);
    expect(traceability.publication_reconciliation).toMatchObject({
      publication_plan: "data/trips/egito/publication.yaml",
      publication_unit_count: 54,
      traceability_record_count: 31,
      publication_units_without_field_provenance: [],
      publication_units_with_field_provenance: expect.arrayContaining([
        expect.objectContaining({ id: "egypt-2027:editorial:saqqara-necropolis", type: "AttractionEditorial" }),
        expect.objectContaining({ id: "egypt-2027:editorial:memphis-mit-rahina", type: "AttractionEditorial" }),
        expect.objectContaining({ id: "egypt-2027:editorial:region-cairo-downtown-tahrir", type: "RegionEditorial" }),
        expect.objectContaining({ id: "egypt-2027:editorial:local-transport-cairo-gize", type: "LocalTransportEditorial" }),
        expect.objectContaining({ id: "egypt-2027:narrative-block:cultural-context", type: "NarrativeBlock" }),
      ]),
      field_provenance_mapping_status: "complete",
      historical_traceability_records_not_in_publication: [
        expect.objectContaining({ id: "egypt-2027:editorial:saqqara-and-memphis", type: "AttractionEditorial" }),
      ],
    });
    expect(traceability.publication_reconciliation.publication_units_without_field_provenance).toHaveLength(0);
    const mappedProvenance = traceability.publication_reconciliation.publication_units_with_field_provenance;
    expect(mappedProvenance).toHaveLength(24);
    expect(mappedProvenance.map((record) => record.id).sort()).toEqual([
      "egypt-2027:editorial:saqqara-necropolis",
      "egypt-2027:editorial:memphis-mit-rahina",
      "egypt-2027:editorial:kom-ombo-temple",
      "egypt-2027:editorial:edfu-temple",
      "egypt-2027:editorial:dendera",
      "egypt-2027:editorial:region-cairo-downtown-tahrir",
      "egypt-2027:editorial:region-cairo-zamalek",
      "egypt-2027:editorial:region-cairo-garden-city",
      "egypt-2027:editorial:region-cairo-giza-gem",
      "egypt-2027:editorial:region-cairo-heliopolis",
      "egypt-2027:editorial:region-aswan-center-corniche",
      "egypt-2027:editorial:region-aswan-elephantine",
      "egypt-2027:editorial:region-aswan-west-bank",
      "egypt-2027:editorial:region-aswan-south-center",
      "egypt-2027:editorial:region-luxor-east-bank-center",
      "egypt-2027:editorial:region-luxor-south-corniche",
      "egypt-2027:editorial:region-luxor-karnak",
      "egypt-2027:editorial:region-luxor-west-bank",
      "egypt-2027:editorial:local-transport-cairo-gize",
      "egypt-2027:editorial:local-transport-aswan",
      "egypt-2027:editorial:local-transport-luxor",
      "egypt-2027:narrative-block:cultural-context",
      "egypt-2027:narrative-block:etiquette-photography",
      "egypt-2027:narrative-block:personal-security",
    ].sort());
    const publicationReferenceRecords = publicationRefs.map((match) => ({
      type: match[1].trim().replace(/^["']|["']$/g, ""),
      id: match[2].trim().replace(/^["']|["']$/g, ""),
    }));
    const publicationReferenceIds = publicationReferenceRecords.map((record) => record.id);
    const legacyTraceabilityIds = traceability.records.map((record) => record.id);
    const mappedProvenanceIds = mappedProvenance.map((record) => record.id);
    const historicalIds = traceability.publication_reconciliation.historical_traceability_records_not_in_publication.map((record) => record.id);
    expect(traceability.publication_reconciliation).toMatchObject({
      legacy_traceability_record_count: 31,
      publication_units_covered_by_legacy_traceability: 30,
      publication_units_with_field_provenance_count: 24,
      publication_units_covered_total: 54,
      historical_traceability_record_count: 1,
      publication_coverage_status: "complete",
    });
    expect(new Set([...legacyTraceabilityIds, ...mappedProvenanceIds]).size).toBe(55);
    expect(publicationReferenceIds).toHaveLength(54);
    expect(publicationReferenceIds.every((id) => legacyTraceabilityIds.includes(id) || mappedProvenanceIds.includes(id))).toBe(true);
    expect(publicationReferenceIds.filter((id) => legacyTraceabilityIds.includes(id))).toHaveLength(30);
    expect(publicationReferenceIds.filter((id) => mappedProvenanceIds.includes(id))).toHaveLength(24);
    expect(mappedProvenanceIds.every((id) => publicationReferenceIds.includes(id))).toBe(true);
    expect(legacyTraceabilityIds.filter((id) => !publicationReferenceIds.includes(id))).toEqual(["egypt-2027:editorial:saqqara-and-memphis"]);
    expect(historicalIds).toEqual(["egypt-2027:editorial:saqqara-and-memphis"]);
    const publicationTypeById = new Map(publicationReferenceRecords.map((record) => [record.id, record.type]));
    for (const record of traceability.records) {
      if (publicationTypeById.has(record.id)) expect(publicationTypeById.get(record.id)).toBe(record.type);
    }
    for (const record of mappedProvenance) expect(publicationTypeById.get(record.id)).toBe(record.type);
    for (const record of mappedProvenance) {
      const sourceContent = read(record.source_file);
      const gitBlobSha = createHash("sha256").update(Buffer.concat([Buffer.from(`blob ${Buffer.byteLength(sourceContent)}\0`), Buffer.from(sourceContent, "utf8")])).digest("hex");
      expect(record.source_blob_sha).toBe(gitBlobSha);
      const sourceLineCount = sourceContent.split(/\r?\n/).length;
      expect(Object.keys(record.field_provenance).length).toBeGreaterThan(0);
      for (const [fieldPath, provenance] of Object.entries(record.field_provenance)) {
        expect(provenance.review_state).toBe("mapped");
        expect(provenance.source_range.start_line).toBeGreaterThan(0);
        expect(provenance.source_range.end_line).toBeGreaterThanOrEqual(provenance.source_range.start_line);
        expect(provenance.source_range.end_line).toBeLessThanOrEqual(sourceLineCount);
        if (provenance.method === "structured-yaml-field") {
          const fieldName = fieldPath.split(".").at(-1)?.replace(/\[\d+\]$/, "");
          const mappedLines = sourceContent.split(/\r?\n/).slice(
            provenance.source_range.start_line - 1,
            provenance.source_range.end_line,
          ).join("\n");
          expect(mappedLines, record.id + ":" + fieldPath).toMatch(
            new RegExp("^\\s*" + fieldName + ":", "m"),
          );
        }
      }
    }
    expect(traceability.publication_reconciliation.historical_traceability_records_not_in_publication).toHaveLength(1);
    const sourceTraceability = JSON.parse(read("data/trips/egito/traceability.json")) as { pending: string[]; summary: { pending_frontmatter_fields: number } };
    expect(sourceTraceability.pending).toEqual([]);
    expect(sourceTraceability.summary.pending_frontmatter_fields).toBe(0);
  });

  
  it("loads the first migrated PUBLIC-01 food, restaurant and stay records with canonical links", () => {
    const loaded = loadEgypt();
    const blocking = loaded.issues.filter((issue) => issue.severity === "blocking");
    expect(blocking, JSON.stringify(blocking, null, 2)).toEqual([]);
    const records = loaded.dataset!.records;
    const find = (id: string) => records.find((record) => record.id === id);

    const food = find("egypt-2027:food-experience:koshari");
    const foodEditorial = find("egypt-2027:editorial:koshari");
    const restaurant = find("egypt-2027:restaurant:koshary-abou-tarek");
    const restaurantEditorial = find("egypt-2027:editorial:koshary-abou-tarek");
    const stay = find("egypt-2027:stay:obelisk-nile-hotel");
    const stayEditorial = find("egypt-2027:editorial:obelisk-nile-hotel");

    expect(food).toMatchObject({
      type: "FoodExperience",
      category: "dish",
      ingredients: ["Arroz", "Lentilhas", "Massa", "Grão-de-bico", "Molho de tomate", "Cebola frita", "Alho", "Vinagre"],
      allergens: ["Contém trigo/glúten na massa. A composição dos molhos e o risco de contaminação cruzada devem ser confirmados diretamente com o estabelecimento."],
      meal_period: "any",
    });
    expect(food?.where_to_find).toContainEqual({
      scope: "trip", type: "Restaurant", id: "egypt-2027:restaurant:koshary-abou-tarek",
    });
    expect(foodEditorial).toMatchObject({
      type: "FoodEditorial",
      subject_refs: [{ scope: "trip", type: "FoodExperience", id: "egypt-2027:food-experience:koshari" }],
    });
    expect(foodEditorial?.sections).not.toHaveProperty("category_label");
    expect(foodEditorial?.sections).not.toHaveProperty("where_to_find");
    expect(restaurant).toMatchObject({
      type: "Restaurant",
      name: "Koshary Abou Tarek",
      price_level: "unknown",
      certainty: "fact",
      place: { scope: "shared", type: "Place", id: "place:locality:koshary-abou-tarek" },
      area: { scope: "shared", type: "Place", id: "place:district:downtown-cairo" },
      specialties: ["Koshari"],
      opening_hours_note: expect.stringContaining("Diretórios divergem"),
      phone: "16011 / +20 2 2577 5935",
    });
    expect(restaurantEditorial).toMatchObject({
      type: "RestaurantEditorial",
      classification: "recommended",
      price_refs: [{ scope: "trip", type: "BudgetItem", id: "egypt-2027:budget:koshary-abou-tarek" }],
    });
    expect(restaurantEditorial?.sections).not.toHaveProperty("area_label");
    expect(restaurantEditorial?.sections).not.toHaveProperty("specialties");
    expect(restaurantEditorial?.sections).not.toHaveProperty("price_range");
    expect(restaurantEditorial?.sections).not.toHaveProperty("opening_hours");
    expect(restaurantEditorial?.sections).not.toHaveProperty("payment_methods");
    expect(find("egypt-2027:budget:koshary-abou-tarek")).toMatchObject({
      type: "BudgetItem", amount_min: 55, amount_max: 110, currency: "EGP", cost_scope: "per_item", certainty: "estimate",
    });
    expect(stay).toMatchObject({
      type: "Stay",
      name: "Obelisk Nile Hotel",
      stay_type: "hotel",
      certainty: "suggestion",
      priority: "recommended",
      place: { scope: "shared", type: "Place", id: "place:city:aswan" },
    });
    expect(stayEditorial).toMatchObject({
      type: "StayEditorial",
      classification: "recommended",
    });

    for (const id of [
      "egypt-2027:evidence:koshary-aboutarek-official",
      "egypt-2027:evidence:koshary-aboutarek-prices",
      "egypt-2027:evidence:obelisk-official-category-prices",
      "egypt-2027:media-asset:koshari",
      "egypt-2027:media-usage:koshari",
      "egypt-2027:media-asset:koshary-abou-tarek",
      "egypt-2027:media-usage:koshary-abou-tarek",
    ]) {
      expect(find(id), id).toBeTruthy();
    }
  });

  it("migrates every remaining PUBLIC-01 food, restaurant and stay card", () => {
    const loaded = loadEgypt();
    const blocking = loaded.issues.filter((issue) => issue.severity === "blocking");
    expect(blocking, JSON.stringify(blocking, null, 2)).toEqual([]);
    const records = loaded.dataset!.records;
    const find = (id: string) => records.find((record) => record.id === id);
    const foodSlugs = ["koshari", "ful-medames-taameya", "nubian-culinary-experience", "karkadeh", "molokhia-fatta", "hamam-mahshi"];
    expect(records.filter((record) => record.type === "FoodExperience")).toHaveLength(6);
    expect(records.filter((record) => record.type === "FoodEditorial")).toHaveLength(6);
    for (const slug of foodSlugs) {
      expect(find("egypt-2027:food-experience:" + slug), slug).toBeTruthy();
      expect(find("egypt-2027:editorial:" + slug), slug).toBeTruthy();
      expect(find("egypt-2027:editorial:" + slug)?.media_refs).toHaveLength(1);
    }
    for (const slug of foodSlugs.slice(1)) {
      expect(find("egypt-2027:food-experience:" + slug)?.where_to_find ?? []).toEqual([]);
    }
    expect(records.filter((record) => record.type === "Restaurant")).toHaveLength(3);
    expect(records.filter((record) => record.type === "RestaurantEditorial")).toHaveLength(3);
    expect(find("egypt-2027:restaurant:nubian-dreams")).toMatchObject({
      phone: "+20 11 1554 3346", price_level: "unknown",
      place: { scope: "shared", type: "Place", id: "place:locality:nubian-dreams-restaurant-cafe" },
      area: { scope: "shared", type: "Place", id: "place:district:elephantine-island" },
    });
    expect(find("egypt-2027:restaurant:sofra-luxor")).toMatchObject({
      phone: "+20 95 235 9752", price_level: "unknown",
      place: { scope: "shared", type: "Place", id: "place:locality:sofra-restaurant-cafe" },
      area: { scope: "shared", type: "Place", id: "place:district:el-manshiya-luxor" },
    });
    expect(records.filter((record) => record.type === "Stay")).toHaveLength(10);
    expect(records.filter((record) => record.type === "StayEditorial")).toHaveLength(10);
    for (const slug of ["tahrir-plaza-suites", "grand-city-palace", "aswan-plaza-corniche"]) {
      expect(find("egypt-2027:stay:" + slug)).toBeTruthy();
      expect(find("egypt-2027:editorial:" + slug)).toBeTruthy();
    }
    expect(find("egypt-2027:stay:aswan-plaza-corniche")).not.toHaveProperty("price");
    expect(find("egypt-2027:evidence:aswan-plaza-partial-rate")?.claim).toContain("três noites");
  });

  it("loads seven official emergency contacts with sources and explicit reconfirmation requirements", () => {
    const loaded = loadEgypt();
    const contacts = loaded.dataset!.records.filter((record) => record.type === "EmergencyContact");
    expect(contacts).toHaveLength(7);
    const find = (id: string) => contacts.find((record) => record.id === id);
    expect(find("egypt-2027:emergency-contact:police")).toMatchObject({ phone: "122", contact_kind: "official", verification_date: "2026-12-16" });
    expect(find("egypt-2027:emergency-contact:ambulance")).toMatchObject({ phone: "123", contact_kind: "official" });
    expect(find("egypt-2027:emergency-contact:fire")).toMatchObject({ phone: "180", contact_kind: "official" });
    expect(find("egypt-2027:emergency-contact:tourist-police")).toMatchObject({ phone: "126", contact_kind: "official" });
    expect(find("egypt-2027:emergency-contact:tourism-hotline")).toMatchObject({ phone: "19654", contact_kind: "official" });
    expect(find("egypt-2027:emergency-contact:brazil-embassy-cairo")?.channels).toContainEqual(expect.objectContaining({ type: "form", value: "https://ec-cairo.itamaraty.gov.br/" }));
    expect(find("egypt-2027:emergency-contact:itamaraty-consular-duty")?.channels).toContainEqual(expect.objectContaining({ type: "phone", value: "+55 61 98260-0610" }));
    expect(contacts.every((record) => (record.availability as Record<string, unknown> | undefined)?.status === "requires_verification")).toBe(true);
  });

  it("loads the Giza and Sphinx attraction as one editorial fiche over distinct Places and the planned Activity", () => {
    const loaded = loadEgypt();
    const blocking = loaded.issues.filter((issue) => issue.severity === "blocking");
    expect(blocking, JSON.stringify(blocking, null, 2)).toEqual([]);
    const records = loaded.dataset!.records;
    const find = (id: string) => records.find((record) => record.id === id);
    const editorial = find("egypt-2027:editorial:giza-plateau-and-sphinx");

    expect(editorial).toMatchObject({
      type: "AttractionEditorial",
      title: "Planalto de Gizé e Esfinge",
      classification: "must_see",
      subject_refs: [
        { scope: "shared", type: "Place", id: "place:attraction:pyramids-giza" },
        { scope: "shared", type: "Place", id: "place:attraction:giza-plateau" },
        { scope: "shared", type: "Place", id: "place:attraction:great-sphinx" },
        { scope: "trip", type: "Activity", id: "egypt-2027:activity:day-03" },
      ],
      typical_visit_duration: { minimum: 3, maximum: 5, unit: "hours", scope: "on_site" },
      best_visit_window: expect.stringContaining("Na abertura"),
    });
    expect(find("egypt-2027:evidence:giza-plateau-admission")).toMatchObject({
      type: "Evidence",
      status: "needs_reconfirmation",
      certainty: "fact",
    });
    expect(find("egypt-2027:evidence:giza-plateau-hours")).toMatchObject({
      type: "Evidence",
      status: "needs_reconfirmation",
      certainty: "fact",
    });
    expect(find("egypt-2027:budget:giza-general-admission")).toMatchObject({
      type: "BudgetItem", amount_min: 700, amount_max: 700, currency: "EGP", cost_scope: "per_person",
      related_entity: { scope: "shared", type: "Place", id: "place:attraction:giza-plateau" },
    });
    expect(find("egypt-2027:budget:great-pyramid-khufu-interior")).toMatchObject({
      type: "BudgetItem", amount_min: 1000, amount_max: 1000, currency: "EGP", cost_scope: "per_person",
      related_entity: { scope: "shared", type: "Place", id: "place:attraction:pyramids-giza" },
    });
    expect(find("egypt-2027:media-asset:giza-plateau-experience")).toMatchObject({
      type: "MediaAsset",
      credit: "Abhishek Vijay · CC BY-SA 4.0",
      license: "CC BY-SA 4.0",
    });
    expect(find("egypt-2027:media-usage:giza-plateau-experience")).toMatchObject({
      type: "MediaUsage",
      role: "hero",
      visibility: "public",
      subject: { scope: "shared", type: "Place", id: "place:attraction:giza-plateau" },
    });
  });


  it("loads the Grand Egyptian Museum attraction with its existing Place, planned Activity, evidence and media", () => {
    const loaded = loadEgypt();
    const blocking = loaded.issues.filter((issue) => issue.severity === "blocking");
    expect(blocking, JSON.stringify(blocking, null, 2)).toEqual([]);
    const records = loaded.dataset!.records;
    const find = (id: string) => records.find((record) => record.id === id);
    const editorial = find("egypt-2027:editorial:grand-egyptian-museum");

    expect(editorial).toMatchObject({
      type: "AttractionEditorial",
      title: "Grande Museu Egípcio (GEM)",
      classification: "must_see",
      subject_refs: [
        { scope: "shared", type: "Place", id: "place:attraction:grand-egyptian-museum" },
        { scope: "trip", type: "Activity", id: "egypt-2027:activity:day-04" },
      ],
      typical_visit_duration: { minimum: 3, maximum: 4, unit: "hours", scope: "on_site" },
      sections: {
        opening_hours: expect.stringContaining("08h30–19h"),
        itinerary_integration: expect.stringContaining("visitas separadas"),
      },
    });
    expect(find("egypt-2027:evidence:gem-admission")).toMatchObject({
      type: "Evidence",
      status: "needs_reconfirmation",
      certainty: "estimate",
    });
    expect(find("egypt-2027:evidence:gem-hours")).toMatchObject({
      type: "Evidence",
      status: "needs_reconfirmation",
      certainty: "fact",
    });
    expect(find("egypt-2027:evidence:gem-hours")?.sources).toEqual([
      "https://tickets.gem.eg/",
      "https://gem.eg/faqs",
    ]);
    expect(find("egypt-2027:evidence:gem-admission")?.sources).toEqual([
      "https://tickets.gem.eg/",
      "https://english.ahram.org.eg/UI/Front/Inner.aspx?NewsContentID=581222",
    ]);
    expect(find("egypt-2027:budget:gem-admission")).toMatchObject({
      type: "BudgetItem",
      amount_min: 1830,
      amount_max: 1830,
      currency: "EGP",
      cost_scope: "per_person",
      certainty: "estimate",
      related_entity: { scope: "shared", type: "Place", id: "place:attraction:grand-egyptian-museum" },
    });
    expect(find("egypt-2027:media-asset:gem-interior")).toMatchObject({
      type: "MediaAsset",
      credit: "Mohamed abdelzaher · CC BY-SA 4.0",
      license: "CC BY-SA 4.0",
    });
    expect(find("egypt-2027:media-usage:gem-interior")).toMatchObject({
      type: "MediaUsage",
      role: "hero",
      visibility: "public",
      subject: { scope: "shared", type: "Place", id: "place:attraction:grand-egyptian-museum" },
    });
  });


  it("loads every remaining PUBLIC-01 attraction fiche with distinct canonical Places, existing Activities, evidence, budgets and licensed media", () => {
    const loaded = loadEgypt();
    const blocking = loaded.issues.filter((issue) => issue.severity === "blocking");
    expect(blocking, JSON.stringify(blocking, null, 2)).toEqual([]);
    const records = loaded.dataset!.records;
    const shared = loaded.dataset!.sharedRecords ?? [];
    const find = (id: string) => records.find((record) => record.id === id);
    const findShared = (id: string) => shared.find((record) => record.id === id);

    const expected = [
      ["egypt-2027:editorial:cairo-citadel-and-historic-cairo", "recommended"],
      ["egypt-2027:editorial:saqqara-necropolis", "recommended"],
      ["egypt-2027:editorial:memphis-mit-rahina", "recommended"],
      ["egypt-2027:editorial:philae-temple", "must_see"],
      ["egypt-2027:editorial:abu-simbel", "complementary"],
      ["egypt-2027:editorial:karnak", "must_see"],
      ["egypt-2027:editorial:luxor-temple", "must_see"],
      ["egypt-2027:editorial:valley-of-the-kings-and-hatshepsut", "must_see"],
      ["egypt-2027:editorial:kom-ombo-temple", "must_see"],
      ["egypt-2027:editorial:edfu-temple", "must_see"],
    ] as const;
    for (const [id, classification] of expected) {
      expect(find(id), id).toMatchObject({ type: "AttractionEditorial", classification });
    }
    expect(records.filter((record) => record.type === "AttractionEditorial")).toHaveLength(13);

    expect(find("egypt-2027:editorial:kom-ombo-temple")).toMatchObject({
      type: "AttractionEditorial",
      title: "Templo duplo de Sobek e Haroeris",
      classification: "must_see",
      subject_refs: [{ scope: "shared", type: "Place", id: "place:attraction:kom-ombo-temple" }],
      typical_visit_duration: { minimum: 45, maximum: 75, unit: "minutes", scope: "on_site" },
      cost_refs: [{ scope: "trip", type: "BudgetItem", id: "egypt-2027:budget:kom-ombo-admission" }],
    });
    expect(find("egypt-2027:media-usage:kom-ombo-temple")).toMatchObject({
      type: "MediaUsage", role: "hero", visibility: "public",
      subject: { scope: "shared", type: "Place", id: "place:attraction:kom-ombo-temple" },
    });
    expect(find("egypt-2027:media-asset:kom-ombo-temple")).toMatchObject({
      type: "MediaAsset", license: "CC BY-SA 2.0", credit: "Carole Raddato · CC BY-SA 2.0",
    });
    expect(find("egypt-2027:budget:kom-ombo-admission")).toMatchObject({
      type: "BudgetItem", amount_min: 450, amount_max: 450, currency: "EGP", quantity: 2,
      booking_status: "not_booked",
    });
    expect(find("egypt-2027:editorial:edfu-temple")).toMatchObject({
      type: "AttractionEditorial",
      title: "Templo de Hórus",
      classification: "must_see",
      subject_refs: [{ scope: "shared", type: "Place", id: "place:attraction:edfu-temple" }],
      typical_visit_duration: { minimum: 1, maximum: 1.5, unit: "hours", scope: "on_site" },
      cost_refs: [{ scope: "trip", type: "BudgetItem", id: "egypt-2027:budget:edfu-admission" }],
    });
    expect(find("egypt-2027:media-usage:edfu-temple")).toMatchObject({
      type: "MediaUsage", role: "hero", visibility: "public",
      subject: { scope: "shared", type: "Place", id: "place:attraction:edfu-temple" },
    });
    expect(find("egypt-2027:media-asset:edfu-temple")).toMatchObject({
      type: "MediaAsset", license: "CC BY 2.0", credit: "David Berkowitz · CC BY 2.0",
    });
    expect(find("egypt-2027:budget:edfu-admission")).toMatchObject({
      type: "BudgetItem", amount_min: 550, amount_max: 550, currency: "EGP", quantity: 2,
      booking_status: "not_booked",
    });

    for (const id of [
      "place:attraction:cairo-citadel",
      "place:attraction:muhammad-ali-mosque",
      "place:attraction:saqqara-necropolis",
      "place:attraction:memphis-mit-rahina",
      "place:attraction:luxor-temple",
      "place:attraction:valley-of-the-kings",
      "place:attraction:hatshepsut-temple",
      "place:attraction:kom-ombo-temple",
      "place:attraction:edfu-temple",
    ]) {
      expect(findShared(id), id).toMatchObject({ type: "Place", place_type: "attraction", country_code: "EG" });
    }

    expect(find("egypt-2027:editorial:cairo-citadel-and-historic-cairo")?.subject_refs).toEqual([
      { scope: "shared", type: "Place", id: "place:attraction:cairo-citadel" },
      { scope: "shared", type: "Place", id: "place:attraction:muhammad-ali-mosque" },
      { scope: "trip", type: "Activity", id: "egypt-2027:activity:day-06" },
    ]);
    expect(find("egypt-2027:editorial:saqqara-necropolis")?.subject_refs).toEqual([
      { scope: "shared", type: "Place", id: "place:attraction:saqqara-necropolis" },
    ]);
    expect(find("egypt-2027:editorial:memphis-mit-rahina")?.subject_refs).toEqual([
      { scope: "shared", type: "Place", id: "place:attraction:memphis-mit-rahina" },
    ]);
    expect(find("egypt-2027:editorial:saqqara-necropolis")?.cost_refs).toEqual(expect.arrayContaining([
      { scope: "trip", type: "BudgetItem", id: "egypt-2027:budget:saqqara-general-admission" },
      { scope: "trip", type: "BudgetItem", id: "egypt-2027:budget:saqqara-inclusive-admission" },
      { scope: "trip", type: "BudgetItem", id: "egypt-2027:budget:saqqara-parking" },
    ]));
    expect(find("egypt-2027:editorial:memphis-mit-rahina")?.cost_refs).toEqual(expect.arrayContaining([
      { scope: "trip", type: "BudgetItem", id: "egypt-2027:budget:memphis-admission" },
      { scope: "trip", type: "BudgetItem", id: "egypt-2027:budget:memphis-parking" },
    ]));
    expect(find("egypt-2027:media-usage:saqqara")).toMatchObject({
      type: "MediaUsage", role: "hero", visibility: "public",
      subject: { scope: "shared", type: "Place", id: "place:attraction:saqqara-necropolis" },
    });
    expect(find("egypt-2027:media-usage:memphis")).toMatchObject({
      type: "MediaUsage", role: "hero", visibility: "public",
      subject: { scope: "shared", type: "Place", id: "place:attraction:memphis-mit-rahina" },
    });
    const dayFive = find("egypt-2027:day:05");
    expect(dayFive?.entries).toEqual([{
      sequence: 1,
      item_ref: { scope: "trip", type: "Excursion", id: "egypt-2027:excursion:saqqara-memphis" },
    }]);
    expect(find("egypt-2027:activity:day-05")).toBeUndefined();
    expect(find("egypt-2027:excursion:saqqara-memphis")).toMatchObject({
      type: "Excursion",
      departure_base: { scope: "shared", type: "Place", id: "place:city:cairo-giza" },
      destinations: [
        { scope: "shared", type: "Place", id: "place:attraction:saqqara-necropolis" },
        { scope: "shared", type: "Place", id: "place:attraction:memphis-mit-rahina" },
      ],
      transport_mode: "car",
      overnight_count: 0,
      certainty: "suggestion",
    });
    expect(find("egypt-2027:visit-group:day-trip-1")?.stage_refs).toContainEqual({
      scope: "trip", type: "Excursion", id: "egypt-2027:excursion:saqqara-memphis",
    });
    expect(find("egypt-2027:visit-group:day-trip-1")?.places).toEqual([
      { scope: "shared", type: "Place", id: "place:attraction:saqqara-necropolis" },
    ]);
    expect(findShared("place:other:saqqara-e-menfis")).toBeUndefined();
    expect(find("egypt-2027:editorial:philae-temple")?.subject_refs).toContainEqual({
      scope: "trip", type: "Activity", id: "egypt-2027:activity:day-08",
    });
    expect(find("egypt-2027:editorial:karnak")?.subject_refs).toContainEqual({
      scope: "trip", type: "Activity", id: "egypt-2027:activity:day-12",
    });
    expect(find("egypt-2027:editorial:luxor-temple")?.subject_refs).toContainEqual({
      scope: "trip", type: "Activity", id: "egypt-2027:activity:day-12",
    });
    expect(find("egypt-2027:editorial:valley-of-the-kings-and-hatshepsut")?.subject_refs).toContainEqual({
      scope: "trip", type: "Activity", id: "egypt-2027:activity:day-13",
    });
    expect(find("egypt-2027:editorial:abu-simbel")?.subject_refs).toEqual([
      { scope: "shared", type: "Place", id: "place:attraction:abu-simbel" },
    ]);

    expect(find("egypt-2027:budget:saqqara-general-admission")).toMatchObject({ amount_min: 600, currency: "EGP", certainty: "fact" });
    expect(find("egypt-2027:budget:saqqara-inclusive-admission")).toMatchObject({ amount_min: 1400, currency: "EGP", certainty: "fact" });
    expect(find("egypt-2027:budget:memphis-admission")).toMatchObject({ amount_min: 200, currency: "EGP", certainty: "fact" });
    expect(find("egypt-2027:budget:saqqara-parking")).toMatchObject({
      type: "BudgetItem", amount_min: 25, amount_max: 25, currency: "EGP",
      cost_scope: "per_group", quantity: 1, certainty: "fact",
      related_entity: { scope: "shared", type: "Place", id: "place:attraction:saqqara-necropolis" },
    });
    expect(find("egypt-2027:budget:memphis-parking")).toMatchObject({
      type: "BudgetItem", amount_min: 25, amount_max: 25, currency: "EGP",
      cost_scope: "per_group", quantity: 1, certainty: "fact",
      related_entity: { scope: "shared", type: "Place", id: "place:attraction:memphis-mit-rahina" },
    });
    expect(find("egypt-2027:evidence:saqqara-historical-context")).toMatchObject({
      type: "Evidence", status: "current", certainty: "fact",
    });
    expect(find("egypt-2027:evidence:memphis-historical-context")).toMatchObject({
      type: "Evidence", status: "current", certainty: "fact",
    });
    expect(find("egypt-2027:budget:abu-simbel-admission")).toMatchObject({ amount_min: 822, currency: "EGP", certainty: "fact" });
    expect(find("egypt-2027:budget:hatshepsut-temple-admission")).toMatchObject({ amount_min: 440, currency: "EGP", certainty: "fact" });
    expect(find("egypt-2027:evidence:abu-simbel-admission")?.notes).toContain("EGP 750");
    expect(find("egypt-2027:evidence:hatshepsut-admission-hours")?.claim).toContain("EGP 360");

    for (const id of [
      "egypt-2027:media-asset:cairo-citadel",
      "egypt-2027:media-asset:saqqara",
      "egypt-2027:media-asset:memphis",
      "egypt-2027:media-asset:philae",
      "egypt-2027:media-asset:abu-simbel",
      "egypt-2027:media-asset:karnak",
      "egypt-2027:media-asset:luxor-temple",
      "egypt-2027:media-asset:valley-of-the-kings",
    ]) {
      expect(find(id), id).toMatchObject({ type: "MediaAsset", media_type: "image" });
    }
    for (const id of [
      "egypt-2027:media-usage:cairo-citadel",
      "egypt-2027:media-usage:saqqara",
      "egypt-2027:media-usage:memphis",
      "egypt-2027:media-usage:philae",
      "egypt-2027:media-usage:abu-simbel",
      "egypt-2027:media-usage:karnak",
      "egypt-2027:media-usage:luxor-temple",
      "egypt-2027:media-usage:valley-of-the-kings",
    ]) {
      expect(find(id), id).toMatchObject({ type: "MediaUsage", role: "hero", visibility: "public" });
    }
  });

});
