import { readFileSync, readdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { loadTripDataset } from "../src/dataset-loader.js";
import { composePublicationDocument } from "../src/publication-composition.js";
import { createDomainSchemaValidators } from "../src/schema-validation.js";
import { parsePublicationPlan } from "../src/publication-plan.js";

const root = new URL("../../../", import.meta.url);
const read = (path: string) => readFileSync(fileURLToPath(new URL(path, root)), "utf8");

describe("Morocco structured publication aggregate", () => {
  function readEditorialTree(directory: string): string[] {
    const absolute = fileURLToPath(new URL(directory, root));
    return readdirSync(absolute, { withFileTypes: true }).flatMap((entry) => {
      const path = absolute + "/" + entry.name;
      if (entry.isDirectory()) return readEditorialTree(directory + "/" + entry.name);
      return entry.isFile() && entry.name.endsWith(".md") ? [readFileSync(path, "utf8")] : [];
    });
  }
  const load = () => loadTripDataset({
    manifestYaml: read("data/trips/marrocos/manifest.yaml"),
    sharedAggregateYamls: [
      read("data/shared/countries.yaml"),
      read("data/shared/places.yaml"),
      read("data/shared/experiences.yaml"),
    ],
    aggregateYamls: [
      "trip.yaml", "itinerary.yaml", "experiences.yaml", "transport.yaml",
      "stays-and-food.yaml", "budget.yaml", "preparation.yaml",
      "evidence.yaml", "decisions.yaml", "media.yaml",
    ].map((name) => read("data/trips/marrocos/" + name)),
    editorialMarkdowns: readEditorialTree("editorial/trips/morocco-2027"),
  });

  it("loads the canonical route, circuit, bases, day trips and editorial records without blocking issues", () => {
    const loaded = load();
    const blocking = loaded.issues.filter((issue) => issue.severity === "blocking");
    expect(blocking, JSON.stringify(blocking, null, 2)).toEqual([]);
    expect(loaded.dataset).toBeTruthy();

    const records = loaded.dataset!.records;
    expect(records.filter((record) => record.type === "CityEditorial")).toHaveLength(4);
    const cityEditorial = records.filter((record) => record.type === "CityEditorial");
    expect(cityEditorial.every((record) => typeof record.about === "string" && record.about.length > 0)).toBe(true);
    expect(cityEditorial.every((record) => typeof (record.sections as Record<string, unknown>)?.profile === "string")).toBe(true);
    expect(cityEditorial.every((record) => typeof (record.sections as Record<string, unknown>)?.arrival_and_mobility === "string")).toBe(true);
    // Local transport is a dedicated editorial record, not a required CityEditorial section.
    const localTransportEditorials = records.filter((record) => record.type === "LocalTransportEditorial");
    expect(localTransportEditorials).toHaveLength(4);
    expect(localTransportEditorials.every((record) =>
      Array.isArray(record.subject_refs) &&
      (record.subject_refs as Array<{ type?: string }>).length === 1 &&
      (record.subject_refs as Array<{ type?: string }>)[0]?.type === "VisitGroup",
    )).toBe(true);
    expect(records.filter((record) => record.type === "Evidence")).toHaveLength(29);
    expect(records.filter((record) => record.type === "AttractionEditorial")).toHaveLength(25);
    const meknesEditorial = records.find((record) => record.id === "morocco-2027:editorial:attraction-meknes");
    expect(meknesEditorial).toMatchObject({
      title: "Meknes — cidade imperial",
      classification: "recommended",
      typical_visit_duration: { minimum: 1, maximum: 1, unit: "days", scope: "full_experience" },
    });
    expect(meknesEditorial?.subject_refs).toEqual([
      { scope: "shared", type: "Place", id: "place:city:meknes" },
      { scope: "trip", type: "Activity", id: "morocco-2027:activity:day-12" },
    ]);
    const volubilisEditorial = records.find((record) => record.id === "morocco-2027:editorial:attraction-volubilis");
    expect(volubilisEditorial).toMatchObject({
      title: "Volubilis — sítio arqueológico romano",
      classification: "complementary",
      typical_visit_duration: { minimum: 1, maximum: 2, unit: "hours", scope: "on_site" },
    });
    expect(volubilisEditorial?.subject_refs).toEqual([
      { scope: "shared", type: "Place", id: "place:other:volubilis" },
      { scope: "trip", type: "Activity", id: "morocco-2027:activity:day-12" },
    ]);
    expect(records.filter((record) => record.type === "Excursion")).toHaveLength(2);
    const attractionEditorials = records.filter((record) => record.type === "AttractionEditorial");
    expect(attractionEditorials.every((record) => typeof record.typical_visit_duration === "object")).toBe(true);
    expect(attractionEditorials.every((record) => !(record.sections as Record<string, unknown>)?.estimated_duration && !(record.sections as Record<string, unknown>)?.when_to_visit)).toBe(true);
    expect(records.filter((record) => record.type === "FoodEditorial")).toHaveLength(2);
    expect(records.filter((record) => record.type === "RestaurantEditorial")).toHaveLength(1);
    expect(records.filter((record) => record.type === "RegionEditorial")).toHaveLength(4);
    const regionEditorials = records.filter((record) => record.type === "RegionEditorial");
    expect(regionEditorials.map((record) => record.title)).toEqual([
      "Medina · acesso prático por portão",
      "Fez el-Bali · proximidade de portão e táxi",
      "Centro de Rabat · estação e patrimônio",
      "Área central · Casa Voyageurs e Mesquita Hassan II",
    ]);
    const foodRecords = records.filter((record) => record.type === "FoodEditorial");
    const foodExperiences = records.filter((record) => record.type === "FoodExperience");
    expect(foodExperiences.find((record) => record.id.endsWith(":tajine"))?.category).toBe("dish");
    expect(foodExperiences.find((record) => record.id.endsWith(":cha-marroquino-de-hortela"))?.category).toBe("drink");
    expect(foodRecords.every((record) => !("category_label" in (record.sections as Record<string, unknown>)))).toBe(true);
    const restaurantEditorial = records.find((record) => record.type === "RestaurantEditorial");
    const restaurant = records.find((record) => record.type === "Restaurant");
    expect(restaurant).toMatchObject({
      area: { scope: "shared", type: "Place", id: "place:neighborhood:jemaa-el-fna" },
      place: { scope: "shared", type: "Place", id: "place:locality:restaurant-argana" },
      specialties: ["Tajines", "Tanjia marrakchia"],
      opening_hours_note: "Horário publicado: diariamente, 8h–23h. Reconfirmar antes da visita.",
    });
    expect(restaurantEditorial?.sections).not.toHaveProperty("area_label");
    expect(restaurantEditorial?.sections).not.toHaveProperty("specialties");
    expect(restaurantEditorial?.sections).not.toHaveProperty("price_range");
    expect(restaurantEditorial?.sections).not.toHaveProperty("opening_hours");
    expect(records.find((record) => record.id === "morocco-2027:budget:restaurant-argana-tajine")).toMatchObject({
      amount_min: 70, amount_max: 110, currency: "MAD", cost_scope: "per_item",
    });
    expect(records.find((record) => record.id === "morocco-2027:budget:restaurant-argana-tanjia")).toMatchObject({
      amount_min: 150, amount_max: 150, currency: "MAD", cost_scope: "per_item",
    });
    expect(restaurantEditorial?.price_refs).toEqual([
      { scope: "trip", type: "BudgetItem", id: "morocco-2027:budget:restaurant-argana-tajine" },
      { scope: "trip", type: "BudgetItem", id: "morocco-2027:budget:restaurant-argana-tanjia" },
    ]);
    expect(records.filter((record) => record.type === "Activity")).toHaveLength(20);
    expect(records.some((record) => record.id === "morocco-2027:budget:trip-total-reference")).toBe(false);
    const budgetSummary = records.find((record) => record.type === "TripBudgetSummary");
    expect(budgetSummary).toMatchObject({
      id: "morocco-2027:budget-summary:main",
      party_size: 2, duration_days: 18, duration_nights: 16,
      base_currency: "BRL", status: "complete", amount_min: 31623, amount_max: 43611,
      contingency_percent: 10, missing_categories: [],
    });
    const includedRefs = budgetSummary?.included_item_refs as Array<{ id: string }>;
    expect(includedRefs).toHaveLength(18);
    expect(includedRefs.map((reference) => reference.id)).toContain("morocco-2027:budget:sahara-shared-tour-estimate");
    expect(includedRefs.map((reference) => reference.id)).toContain("morocco-2027:budget:visa-exemption");
    expect(includedRefs.every((reference) =>
      records.find((record) => record.id === reference.id && record.type === "BudgetItem" && typeof record.quantity === "number"),
    )).toBe(true);


    const groups = records.filter((record) => record.type === "VisitGroup");
    expect(groups.filter((record) => record.group_type === "base")).toHaveLength(4);
    expect(groups.filter((record) => record.group_type === "itinerary_circuit")).toHaveLength(1);
    expect(groups.filter((record) => record.group_type === "day_trip")).toHaveLength(2);
    const dayTrips = groups.filter((record) => record.group_type === "day_trip");
    expect(dayTrips.every((group) => Array.isArray(group.excursion_refs) && group.excursion_refs.length === 1 && (group.excursion_refs[0] as { type?: string }).type === "Excursion")).toBe(true);
    expect(groups.filter((record) => ["base", "itinerary_circuit"].includes(String(record.group_type)))
      .reduce((sum, record) => sum + Number(record.overnight_count ?? 0), 0)).toBe(16);

    const plan = JSON.parse(read("data/trips/marrocos/publication.yaml")) as {
      sections: Array<{ units: Array<{ source?: { path?: string; sha256?: string } }> }>;
    };
    const provenance = plan.sections.flatMap((section) => section.units).map((unit) => unit.source);
    expect(provenance.length).toBeGreaterThan(0);
    expect(provenance.every((source) =>
      (source?.path === "trips/marrocos.md" ||
        source?.path === "data/trips/marrocos/experiences.yaml" ||
        (typeof source?.path === "string" && /^editorial\/trips\/morocco-2027\/destinations\/place-city-[a-z-]+\.md$/.test(source.path))) &&
      (source.sha256 === undefined ||
        (typeof source.sha256 === "string" && /^[0-9a-f]{64}$/.test(source.sha256))),
    )).toBe(true);
    const markdownHashes = provenance
      .filter((source) => source?.path === "trips/marrocos.md")
      .map((source) => source?.sha256);
    expect(markdownHashes.every((sha) =>
      typeof sha === "string" && /^[0-9a-f]{64}$/.test(sha),
    )).toBe(true);
    expect(new Set(markdownHashes).size).toBe(1);
  });

  it("publishes all 43 planned editorial units, composing all 20 days and media", () => {
    const loaded = load();
    expect(loaded.dataset).toBeTruthy();
    const validators = createDomainSchemaValidators();
    const parsed = parsePublicationPlan(
      read("data/trips/marrocos/publication.yaml"),
      validators.get("https://trip-planner.local/schemas/publication-plan.schema.json"),
    );
    expect(parsed.issues).toEqual([]);
    expect(parsed.plan).toBeTruthy();

    const publication = composePublicationDocument(loaded.dataset!, parsed.plan!);
    expect(publication.status).toBe("ready");
    expect(publication.coverage).toMatchObject({
      inventoryStatus: "complete",
      publicEditorialUnitCount: 43,
      migratedEditorialUnitCount: 43,
      pendingEditorialUnitCount: 0,
      excludedEditorialUnitCount: 0,
      internalEditorialUnitCount: 0,
      editorialRecordCount: 43,
    });
    expect(publication.editorialItems).toHaveLength(43);
    expect(publication.editorialPreviewItems).toHaveLength(0);
    expect(publication.dayPlans).toHaveLength(20);
    expect(publication.dayPlans.map((day) => day.dayNumber)).toEqual(Array.from({ length: 20 }, (_, index) => index + 1));
    expect(publication.dayPlans.filter((day) => day.dayNumber > 18).every((day) => !day.overnightPlace)).toBe(true);
    expect(publication.routeStages.map((stage) => stage.sequence)).toEqual([1, 2, 3, 4, 5, 6]);
    const groups = loaded.dataset!.records.filter((record) => record.type === "VisitGroup");
    const circuit = groups.find((record) => record.group_type === "itinerary_circuit");
    expect(circuit?.stage_refs).toHaveLength(4);
    const circuitView = publication.visitGroups.find((group) => group.id === "morocco-2027:visit-group:atlas-sahara");
    expect(circuitView).toMatchObject({
      title: "Atlas–Saara",
      overnightCount: 4,
      durationLabel: "5 dias · 4 noites",
      description: "Uma jornada por paisagens em transformação: passagens do Alto Atlas, kasbahs de terra, vales e gargantas do sul, oásis e dunas do Saara, seguindo pelo Médio Atlas até Fez.",
      routeLabel: "Marrakech → Alto Atlas → Dades/Todra → Merzouga → Fez",
    });
    expect(publication.media).toHaveLength(37);
    expect(publication.budgetSummary).toMatchObject({
      type: "TripBudgetSummary",
      status: "complete",
      amount_min: 31623,
      amount_max: 43611,
    });
    expect(publication.budgetCategoryTotals).toHaveLength(9);
    expect(publication.budgetCategoryTotals).toMatchObject([
      { category: "international_airfare", currency: "BRL", amountMin: 13000, amountMax: 18000, itemCount: 1 },
      { category: "accommodation", currency: "BRL", amountMin: 4899.372921, amountMax: 8137.941462, itemCount: 1 },
      { category: "meals", currency: "BRL", amountMin: 3266.248614, amountMax: 4362.3795048, itemCount: 1 },
      { category: "internal_transport", currency: "BRL", amountMin: 802.722117, amountMax: 1328.643504, itemCount: 1 },
      { category: "excursions", currency: "BRL", amountMin: 4723.992, amountMax: 4723.992, itemCount: 1 },
      { category: "attractions", currency: "BRL", amountMin: 963.2665403999998, amountMax: 963.2665403999998, itemCount: 10 },
      { category: "visas", currency: "BRL", amountMin: 0, amountMax: 0, itemCount: 1 },
      { category: "travel_insurance", currency: "BRL", amountMin: 650, amountMax: 1300, itemCount: 1 },
      { category: "other_expenses", currency: "BRL", amountMin: 442.881168, amountMax: 830.40219, itemCount: 1 },
    ]);
    expect(publication.budgetSubtotals.map((item) => item.currency)).toEqual(["BRL", "EUR", "MAD"]);
    expect(publication.budgetItems.some((item) => item.id.endsWith(":trip-total-reference"))).toBe(false);
  });

  it("keeps the legacy Jekyll public budget aligned while preserving internal history", () => {
    const markdown = read("trips/marrocos.md");
    const publicContent = markdown.split("<!-- INTERNAL:START -->")[0];
    expect(publicContent).toContain("R$ 31.623–43.611");
    expect(publicContent).not.toContain("R$ 31.600–41.500");
    expect(publicContent).toContain('label="Excursões" value="R$ 4.724"');
    expect(publicContent).toContain('label="Vistos" value="R$ 0"');
    expect(markdown.slice(markdown.indexOf("<!-- INTERNAL:START -->"))).toContain("R$ 31.600–41.500");
  });

  it("keeps the Astro loader independent from Markdown and legacy Liquid markers", () => {
    const loader = read("apps/astro-preview/src/lib/morocco.ts");
    expect(loader).not.toContain("trips/marrocos.md");
    expect(loader).not.toContain("parseHybridSource");
    expect(loader).not.toContain("stageMarkedPublication");
    expect(loader).toContain('dataDirectory: "data/trips/marrocos"');
    const sharedLoader = read("apps/astro-preview/src/lib/trip-preview-loader.ts");
    expect(sharedLoader).toContain('readRepositoryFile(dataPath("publication.yaml"))');
  });
});
