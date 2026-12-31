import { expect, test } from "@playwright/test";
import { composeFoodEditorialViewModel } from "../src/lib/food-editorial-view-model.js";
import type { EditorialDomainRecord } from "../src/lib/editorial-domain-adapters.js";
import type { FoodEditorial } from "../../../../packages/domain/src/editorial-records.js";

test("food view model composes canonical food facts and related restaurant names", () => {
  const records: EditorialDomainRecord[] = [
    { scope: "trip", type: "FoodExperience", id: "food-1", name: "Cuscuz", category: "dish", meal_period: "breakfast", ingredients: ["milho", "sal"], allergens: ["pode conter glúten"], where_to_find: [{ scope: "trip", type: "Restaurant", id: "restaurant-1" }] },
    { scope: "trip", type: "Restaurant", id: "restaurant-1", name: "Mercado Central", place: { scope: "trip", type: "Place", id: "market" } },
  ];
  const item: FoodEditorial = { scope: "trip", type: "FoodEditorial", id: "food-editorial-1", title: "Cuscuz", subject_refs: [{ scope: "trip", type: "FoodExperience", id: "food-1" }], sections: { context: "Contexto não deve ser repetido.", consumption: "Consumido tradicionalmente no café da manhã." } };
  const view = composeFoodEditorialViewModel(item, records);
  expect(view).toMatchObject({ category: "dish", profile: "Prato", mealPeriod: "Café da manhã", resolution: "resolved" });
  expect(view.details).toEqual([["consumption", "Consumido tradicionalmente no café da manhã."], ["ingredients", ["milho", "sal"]], ["allergens", ["pode conter glúten"]], ["meal_period", "Café da manhã"], ["where_to_find", ["Mercado Central"]]]);
});

test("food view model exposes a missing canonical relationship instead of inferring by title", () => {
  const item: FoodEditorial = { scope: "trip", type: "FoodEditorial", id: "food-editorial-2", title: "Chá", subject_refs: [{ scope: "trip", type: "FoodExperience", id: "missing" }], sections: { consumption: "Consumido quente." } };
  expect(composeFoodEditorialViewModel(item, [{ scope: "trip", type: "FoodExperience", id: "other", name: "Chá", category: "drink" }])).toMatchObject({ category: undefined, profile: undefined, resolution: "missing", details: [["consumption", "Consumido quente."]] });
});
