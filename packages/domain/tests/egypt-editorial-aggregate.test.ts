import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { loadTripDataset } from "../src/dataset-loader.js";
import { parseHybridSource } from "../src/hybrid-source-parser.js";
import { stageMarkedPublication } from "../src/publication-staging.js";
import { composePublicationDocument } from "../src/publication-composition.js";

const root = new URL("../../../", import.meta.url);
const read = (path: string) => readFileSync(fileURLToPath(new URL(path, root)), "utf8");

describe("Egypt typed editorial aggregate", () => {
  it("loads the three city fiches with resolved Place and VisitGroup relations", () => {
    const loaded = loadTripDataset({
      manifestYaml: read("data/trips/egito/manifest.yaml"),
      sharedAggregateYamls: [read("data/trips/egito/shared.yaml")],
      aggregateYamls: [
        read("data/trips/egito/trip.yaml"),
        read("data/trips/egito/domain.yaml"),
        read("data/trips/egito/editorial.yaml"),
      ],
    });
    const blocking = loaded.issues.filter((issue) => issue.severity === "blocking");
    expect(blocking, JSON.stringify(blocking, null, 2)).toEqual([]);
    const attractionPlaces = (loaded.dataset!.sharedRecords ?? []).filter((record) => record.type === "Place" && ["place:attraction:pyramids-giza", "place:attraction:giza-plateau", "place:attraction:great-sphinx"].includes(record.id));
    expect(attractionPlaces.map((record) => record.id)).toEqual([
      "place:attraction:pyramids-giza",
      "place:attraction:giza-plateau",
      "place:attraction:great-sphinx",
    ]);
    expect(attractionPlaces.every((record) => (record.parent as { id?: string } | undefined)?.id === "place:city:cairo-giza")).toBe(true);
    const cityEditorial = loaded.dataset!.records.filter((record) => record.type === "CityEditorial");
    expect(cityEditorial.map((record) => record.id)).toEqual([
      "egypt-2027:editorial:cairo-gize",
      "egypt-2027:editorial:aswan",
      "egypt-2027:editorial:luxor",
    ]);
    for (const record of cityEditorial) {
      expect(record.subject_refs).toHaveLength(2);
      expect(record.sections).toBeTruthy();
    }
  });

  it("keeps the trip partial until every selected public block is composed", () => {
    const loaded = loadTripDataset({
      manifestYaml: read("data/trips/egito/manifest.yaml"),
      sharedAggregateYamls: [read("data/trips/egito/shared.yaml")],
      aggregateYamls: [
        read("data/trips/egito/trip.yaml"),
        read("data/trips/egito/domain.yaml"),
        read("data/trips/egito/editorial.yaml"),
      ],
    });
    expect(loaded.dataset).toBeTruthy();
    const source = read("trips/egito.md");
    const parsed = parseHybridSource(source, {
      sourceId: "trip:egypt-2027",
      logicalPath: "trips/egito.md",
    });
    const stage = stageMarkedPublication(parsed, loaded.dataset!.manifest.site_visibility ?? "withheld");
    const publication = composePublicationDocument(loaded.dataset!, stage);
    expect(stage.selectedBlocks).toHaveLength(5);
    expect(publication.status).toBe("partial");
    expect(publication.coverage.uncomposedEditorialBlocks).toHaveLength(5);
    expect(publication.coverage.editorialRecordCount).toBe(8);
  }, 20000);
  it("reports PUBLIC-01 as partially structured, not fully structured", () => {
    const traceability = JSON.parse(read("data/trips/egito/editorial-traceability.json")) as {
      source: { sha256: string };
      records: Array<{ source_block: number; publication: { eligible: boolean } }>;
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
    };
    const source = read("trips/egito.md");
    expect(traceability.source.sha256).toBe(createHash("sha256").update(source, "utf8").digest("hex"));
    expect(traceability.coverage).toMatchObject({
      selected_public_blocks: 5,
      fully_structured_public_blocks: [],
      partially_structured_public_blocks: [1],
      unstructured_public_blocks: [2, 3, 4, 5],
      structured_editorial_record_count: 8,
      internal_content_included: false,
      publication_status: "partial",
      publication_eligible: false,
    });
    expect(traceability.records).toHaveLength(8);
    expect(traceability.records.every((record) => record.source_block === 1 && record.publication.eligible === false)).toBe(true);
  });

  
  it("loads the first migrated PUBLIC-01 food, restaurant and stay records with canonical links", () => {
    const loaded = loadTripDataset({
      manifestYaml: read("data/trips/egito/manifest.yaml"),
      sharedAggregateYamls: [read("data/trips/egito/shared.yaml")],
      aggregateYamls: [
        read("data/trips/egito/trip.yaml"),
        read("data/trips/egito/domain.yaml"),
        read("data/trips/egito/editorial.yaml"),
      ],
    });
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
      ingredients: ["Arroz", "Lentilhas", "Massa", "Grão-de-bico", "Molho de tomate", "Cebola frita", "Alho", "Vinagre"],
      allergens: ["Trigo/glúten (massa)"],
      meal_period: "any",
    });
    expect(food?.where_to_find).toContainEqual({
      scope: "trip", type: "Restaurant", id: "egypt-2027:restaurant:koshary-abou-tarek",
    });
    expect(foodEditorial).toMatchObject({
      type: "FoodEditorial",
      subject_refs: [{ scope: "trip", type: "FoodExperience", id: "egypt-2027:food-experience:koshari" }],
    });
    expect(restaurant).toMatchObject({
      type: "Restaurant",
      name: "Koshary Abou Tarek",
      price_level: "unknown",
      certainty: "fact",
      place: { scope: "shared", type: "Place", id: "place:city:cairo-giza" },
    });
    expect(restaurantEditorial).toMatchObject({
      type: "RestaurantEditorial",
      classification: "recommended",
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

  it("loads the Giza and Sphinx attraction as one editorial fiche over distinct Places and the planned Activity", () => {
    const loaded = loadTripDataset({
      manifestYaml: read("data/trips/egito/manifest.yaml"),
      sharedAggregateYamls: [read("data/trips/egito/shared.yaml")],
      aggregateYamls: [
        read("data/trips/egito/trip.yaml"),
        read("data/trips/egito/domain.yaml"),
        read("data/trips/egito/editorial.yaml"),
      ],
    });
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
      sections: {
        estimated_duration: "3–5 h, sem contar trânsito e transfer.",
        when_to_visit: expect.stringContaining("Na abertura"),
      },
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
    const loaded = loadTripDataset({
      manifestYaml: read("data/trips/egito/manifest.yaml"),
      sharedAggregateYamls: [read("data/trips/egito/shared.yaml")],
      aggregateYamls: [
        read("data/trips/egito/trip.yaml"),
        read("data/trips/egito/domain.yaml"),
        read("data/trips/egito/editorial.yaml"),
      ],
    });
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
      sections: {
        estimated_duration: expect.stringContaining("3–4 h"),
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

});
