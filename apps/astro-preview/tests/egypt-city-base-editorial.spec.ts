import { expect, test } from "@playwright/test";
import type {
  CityEditorial,
  FoodEditorial,
  LocalTransportEditorial,
  RegionEditorial,
  RestaurantEditorial,
} from "../../../packages/domain/src/editorial-records.js";
import type { PublicationVisitGroup } from "../../../packages/domain/src/publication-composition.js";
import {
  type FoodExperienceRecord,
  type RestaurantRecord,
} from "../src/lib/editorial-domain-adapters.js";
import { composeEgyptCityBasePanel } from "../src/lib/egypt-city-base-editorial.js";

const base: PublicationVisitGroup = {
  id: "trip:VisitGroup:cairo",
  groupType: "base",
  title: "Cairo",
  places: [{ id: "place:cairo", name: "Cairo" }],
};

const city: CityEditorial = {
  scope: "trip",
  type: "CityEditorial",
  id: "city-cairo",
  title: "Cairo",
  subject_refs: [{ scope: "trip", type: "VisitGroup", id: base.id }],
  about: "Contexto da cidade.",
};

const region: RegionEditorial = {
  scope: "trip",
  type: "RegionEditorial",
  id: "region-giza",
  title: "Gizé",
  subject_refs: [{ scope: "trip", type: "VisitGroup", id: base.id }],
  area: "Planalto",
  profile: "Histórico",
  summary: "Região histórica.",
  role: "primary",
  access: "Transfer",
  convenience: "Boa",
  tradeoff: "Distância",
  evidence_refs: [],
};

const transport: LocalTransportEditorial = {
  scope: "trip",
  type: "LocalTransportEditorial",
  id: "transport-cairo",
  title: "Transporte local",
  subject_refs: [{ scope: "trip", type: "VisitGroup", id: base.id }],
  options: [
    { id: "alternative", mode: "Táxi", status: "alternative", label: "Táxi", when_to_use: "Quando necessário", description: "Táxi", limitations: "Disponibilidade variável", evidence_refs: [] },
    { id: "preferred", mode: "Aplicativo", status: "preferred", label: "Aplicativo", when_to_use: "Uso geral", description: "Aplicativo", duration: "15–30 min", comfort: "Médio", frequency: "Alta", connection_risk: "Baixo", cost: "R$ 20–40", currency: "EGP", cost_scope: "por trajeto", limitations: "Cobertura depende da região", evidence_refs: [] },
  ],
  evidence_refs: [],
};

test("associates Egypt city by canonical VisitGroup/Place references and rejects title-only matches", () => {
  const canonicalAswan: CityEditorial = {
    ...city,
    id: "city-aswan",
    title: "Aswan",
    subject_refs: [{ scope: "shared", type: "Place", id: "place:aswan" }],
  };
  const unrelatedSameTitle: CityEditorial = {
    ...canonicalAswan,
    id: "city-aswan-unrelated",
    subject_refs: [{ scope: "shared", type: "Place", id: "place:other-aswan" }],
  };
  const aswan: PublicationVisitGroup = {
    ...base,
    id: "trip:VisitGroup:aswan",
    title: "Aswan",
    places: [{ id: "place:aswan", name: "Aswan" }],
  };
  const result = composeEgyptCityBasePanel(
    aswan,
    [city, unrelatedSameTitle, canonicalAswan, region],
    [],
    [],
    aswan.places,
    [],
  );
  expect(result.cityEditorial?.id).toBe("city-aswan");
  expect(result.regions).toEqual([]);
  const noReferenceMatch = composeEgyptCityBasePanel(
    aswan,
    [city, unrelatedSameTitle],
    [],
    [],
    aswan.places,
    [],
  );
  expect(noReferenceMatch.cityEditorial).toBeUndefined();
});

test("keeps local transport ordered by status and filters unrelated records", () => {
  const unrelatedTransport: LocalTransportEditorial = {
    ...transport,
    id: "transport-aswan",
    subject_refs: [{ scope: "trip", type: "VisitGroup", id: "trip:VisitGroup:aswan" }],
  };
  const result = composeEgyptCityBasePanel(
    base,
    [city, region, transport, unrelatedTransport],
    [],
    [],
    base.places,
    [],
  );
  expect(result.cityEditorial?.id).toBe("city-cairo");
  expect(result.regions.map((item) => item.id)).toEqual(["region-giza"]);
  expect(result.localTransport.map((item) => item.id)).toEqual(["preferred", "alternative"]);
  expect(result.editorial.city.map((item) => item.id)).toEqual(["city-cairo"]);
  expect(result.editorial.regions.map((item) => item.id)).toEqual(["region-giza"]);
  expect(result.editorial.localTransport.map((item) => item.id)).toEqual(["transport-cairo"]);
  expect(result.localTransport[0]).toMatchObject({
    duration: "15–30 min",
    comfort: "Médio",
    frequency: "Alta",
    connectionRisk: "Baixo",
    cost: "R$ 20–40",
    currency: "EGP",
    costScope: "por trajeto",
    limitations: "Cobertura depende da região",
  });
  expect(result.editorialItems.map((item) => item.id)).toEqual(["city-cairo"]);
});

test("associates Egypt food through scoped typed FoodExperience and Restaurant references", () => {
  const foodEditorial: FoodEditorial = {
    scope: "trip",
    type: "FoodEditorial",
    id: "food-editorial-koshari",
    title: "Koshari",
    subject_refs: [{ scope: "trip", type: "FoodExperience", id: "food-koshari" }],
  };
  const restaurantEditorial: RestaurantEditorial = {
    scope: "trip",
    type: "RestaurantEditorial",
    id: "restaurant-editorial-koshari",
    title: "Restaurante local",
    subject_refs: [
      { scope: "trip", type: "Restaurant", id: "restaurant-koshari" },
      { scope: "shared", type: "Place", id: "place:cairo" },
    ],
  };
  const sharedFood: FoodExperienceRecord = {
    scope: "shared",
    type: "FoodExperience",
    id: "food-koshari",
    name: "Registro de catálogo distinto",
    category: "dish",
  };
  const food: FoodExperienceRecord = {
    scope: "trip",
    type: "FoodExperience",
    id: "food-koshari",
    name: "Koshari",
    category: "dish",
    where_to_find: [
      { scope: "trip", type: "Restaurant", id: "restaurant-koshari" },
    ],
  };
  const restaurant: RestaurantRecord = {
    scope: "trip",
    type: "Restaurant",
    id: "restaurant-koshari",
    name: "Restaurante local",
    place: { scope: "trip", type: "Place", id: "place:cairo" },
  };

  const result = composeEgyptCityBasePanel(
    base,
    [city, foodEditorial, restaurantEditorial],
    [],
    [],
    base.places,
    [sharedFood, food, restaurant],
  );

  expect(result.editorial.gastronomy.map((item) => item.id)).toEqual([
    "food-editorial-koshari",
  ]);
  expect(result.editorial.restaurants.map((item) => item.id)).toEqual([
    "restaurant-editorial-koshari",
  ]);
});

test("associates Egypt food only through one unambiguous typed FoodExperience reference", () => {
  const restaurantEditorial: RestaurantEditorial = {
    scope: "trip",
    type: "RestaurantEditorial",
    id: "restaurant-editorial-koshari",
    title: "Restaurante local",
    subject_refs: [
      { scope: "trip", type: "Restaurant", id: "restaurant-koshari" },
      { scope: "shared", type: "Place", id: "place:cairo" },
    ],
  };
  const restaurant: RestaurantRecord = {
    scope: "trip",
    type: "Restaurant",
    id: "restaurant-koshari",
    name: "Restaurante local",
    place: { scope: "shared", type: "Place", id: "place:cairo" },
  };
  const matchingFood: FoodExperienceRecord = {
    scope: "trip",
    type: "FoodExperience",
    id: "food-koshari",
    name: "Koshari",
    category: "dish",
    where_to_find: [{ scope: "trip", type: "Restaurant", id: "restaurant-koshari" }],
  };
  const titleOnlyEditorial: FoodEditorial = {
    scope: "trip",
    type: "FoodEditorial",
    id: "food-editorial-title-only",
    title: "Koshari",
    subject_refs: [],
  };
  const titleOnlyResult = composeEgyptCityBasePanel(
    base,
    [city, titleOnlyEditorial, restaurantEditorial],
    [],
    [],
    base.places,
    [matchingFood, restaurant],
  );
  expect(titleOnlyResult.editorial.gastronomy).toEqual([]);

  const ambiguousEditorial: FoodEditorial = {
    ...titleOnlyEditorial,
    id: "food-editorial-ambiguous",
    subject_refs: [
      { scope: "trip", type: "FoodExperience", id: "food-koshari" },
      { scope: "trip", type: "FoodExperience", id: "food-koshari-alternative" },
    ],
  };
  const alternativeFood: FoodExperienceRecord = {
    ...matchingFood,
    id: "food-koshari-alternative",
  };
  const ambiguousResult = composeEgyptCityBasePanel(
    base,
    [city, ambiguousEditorial, restaurantEditorial],
    [],
    [],
    base.places,
    [matchingFood, alternativeFood, restaurant],
  );
  expect(ambiguousResult.editorial.gastronomy).toEqual([]);

  const duplicateIdentityResult = composeEgyptCityBasePanel(
    base,
    [city, { ...titleOnlyEditorial, subject_refs: [{ scope: "trip", type: "FoodExperience", id: "food-koshari" }] }, restaurantEditorial],
    [],
    [],
    base.places,
    [matchingFood, { ...matchingFood, name: "Duplicado" }, restaurant],
  );
  expect(duplicateIdentityResult.editorial.gastronomy).toEqual([]);
});

test("does not associate another base's editorial records", () => {
  const other: PublicationVisitGroup = {
    ...base,
    id: "trip:VisitGroup:aswan",
    title: "Aswan",
    places: [{ id: "place:aswan", name: "Aswan" }],
  };
  const result = composeEgyptCityBasePanel(other, [city, region, transport], [], [], other.places, []);
  expect(result.cityEditorial).toBeUndefined();
  expect(result.regions).toEqual([]);
  expect(result.editorialItems).toEqual([]);
});
