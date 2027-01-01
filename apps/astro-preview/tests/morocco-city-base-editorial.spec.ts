import { expect, test } from "@playwright/test";
import type {
  AttractionEditorial,
  CityEditorial,
  FoodEditorial,
  LocalTransportEditorial,
  RegionEditorial,
  RestaurantEditorial,
} from "../../../packages/domain/src/editorial-records.js";
import type {
  PublicationDayPlan,
  PublicationPlace,
  PublicationVisitGroup,
} from "../../../packages/domain/src/publication-composition.js";
import { composeMoroccoCityBasePanelEditorial } from "../src/lib/morocco-city-base-editorial.js";

const base: Pick<PublicationVisitGroup, "id" | "title" | "places"> = {
  id: "trip:VisitGroup:marrakech",
  title: "Marrakech",
  places: [{ id: "place:marrakech", name: "Marrakech" }],
};

const city: CityEditorial = {
  scope: "trip",
  type: "CityEditorial",
  id: "city-marrakech",
  title: "Marrakech",
  subject_refs: [{ scope: "trip", type: "VisitGroup", id: base.id }],
  about: "Contexto da cidade.",
};

const titleFallbackCity: CityEditorial = {
  ...city,
  id: "city-fez",
  title: "Fez",
  subject_refs: [{ scope: "shared", type: "Place", id: "place:fez" }],
};

const region: RegionEditorial = {
  scope: "trip",
  type: "RegionEditorial",
  id: "region-medina",
  title: "Medina",
  subject_refs: [{ scope: "trip", type: "VisitGroup", id: base.id }],
  area: "Centro histórico",
  profile: "Área histórica",
  summary: "Resumo da região.",
  role: "primary",
  access: "A pé",
  convenience: "Boa",
  tradeoff: "Movimento intenso",
  evidence_refs: [],
};

const attraction = (id: string, activityId: string): AttractionEditorial => ({
  scope: "trip",
  type: "AttractionEditorial",
  id,
  title: id,
  subject_refs: [
    { scope: "shared", type: "Place", id: "place:marrakech-child" },
    { scope: "trip", type: "Activity", id: activityId },
  ],
});

const restaurant: RestaurantEditorial = {
  scope: "trip",
  type: "RestaurantEditorial",
  id: "restaurant-local",
  title: "Restaurante local",
  subject_refs: [{ scope: "shared", type: "Place", id: "place:marrakech-child" }],
};

const food: FoodEditorial = {
  scope: "trip",
  type: "FoodEditorial",
  id: "food-tagine",
  title: "Tagine",
  subject_refs: [{ scope: "shared", type: "Place", id: "place:marrakech" }],
};

const transport: LocalTransportEditorial = {
  scope: "trip",
  type: "LocalTransportEditorial",
  id: "transport-marrakech",
  title: "Transporte em Marrakech",
  subject_refs: [{ scope: "trip", type: "VisitGroup", id: base.id }],
  options: [{
    id: "walk",
    mode: "A pé",
    status: "preferred",
    label: "Caminhada",
    when_to_use: "Centro",
    description: "A pé",
    limitations: "Calor",
    evidence_refs: [],
  }],
  evidence_refs: [],
};

const places: PublicationPlace[] = [
  { id: "place:marrakech", name: "Marrakech" },
  { id: "place:marrakech-child", name: "Medina", parentId: "place:marrakech" },
  { id: "place:fez", name: "Fez" },
];

const days: PublicationDayPlan[] = [{
  id: "day-excursion",
  dayNumber: 1,
  title: "Excursão",
  kind: "excursion",
  base: { id: "place:marrakech", name: "Marrakech" },
  entries: [{
    kind: "activity",
    id: "activity-excursion",
    sequence: 1,
    title: "Excursão",
    activityType: "excursion",
  }],
}];

test("associates Morocco city by canonical VisitGroup/Place references and rejects title-only matches", () => {
  const result = composeMoroccoCityBasePanelEditorial(
    base,
    [titleFallbackCity, city, region],
    places,
    [],
  );

  expect(result.editorial.city.map((item) => item.id)).toEqual(["city-marrakech"]);
  expect(result.editorial.regions.map((item) => item.id)).toEqual(["region-medina"]);

  const canonicalFez: CityEditorial = {
    ...titleFallbackCity,
    subject_refs: [{ scope: "shared", type: "Place", id: "place:fez" }],
  };
  const fezBase = {
    ...base,
    id: "trip:VisitGroup:fez",
    title: "Fez",
    places: [{ id: "place:fez", name: "Fez" }],
  };
  const byPlaceReference = composeMoroccoCityBasePanelEditorial(
    fezBase,
    [canonicalFez],
    places,
    [],
  );
  expect(byPlaceReference.editorial.city.map((item) => item.id)).toEqual(["city-fez"]);

  const titleOnly = composeMoroccoCityBasePanelEditorial(
    fezBase,
    [{ ...titleFallbackCity, subject_refs: [{ scope: "shared", type: "Place", id: "place:unrelated" }] }],
    places,
    [],
  );
  expect(titleOnly.editorial.city).toEqual([]);
});

test("keeps local attraction, restaurant and VisitGroup transport while excluding food and excursion attraction", () => {
  const localAttraction = attraction("attraction-local", "activity-local");
  const excursionAttraction = attraction("attraction-excursion", "activity-excursion");
  const result = composeMoroccoCityBasePanelEditorial(
    base,
    [localAttraction, excursionAttraction, restaurant, food, transport, region],
    places,
    days,
  );

  expect([...result.editorial.attractions, ...result.editorial.restaurants, ...result.editorial.localTransport].map((item) => item.id)).toEqual([
    "attraction-local",
    "restaurant-local",
    "transport-marrakech",
  ]);
});

test("does not associate records from another base by unrelated place or VisitGroup", () => {
  const otherBase = { ...base, id: "trip:VisitGroup:fez", title: "Fez", places: [{ id: "place:fez", name: "Fez" }] };
  const result = composeMoroccoCityBasePanelEditorial(
    otherBase,
    [city, region, restaurant, transport],
    places,
    [],
  );

  expect(result.editorial.city).toEqual([]);
  expect(result.editorial.regions).toEqual([]);
  expect(result.editorial.attractions).toEqual([]);
  expect(result.editorial.restaurants).toEqual([]);
  expect(result.editorial.localTransport).toEqual([]);
});
