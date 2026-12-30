import { expect, test } from "@playwright/test";
import { composeFoodEditorialViewModel } from "../src/lib/food-editorial-view-model.js";
import type { EditorialLookupRecord } from "../src/lib/editorial-domain-adapters.js";

test("food view model composes canonical food facts and related restaurant names", () => {
  const records: EditorialLookupRecord[] = [
    {
      scope: "trip",
      type: "FoodExperience",
      id: "food-1",
      name: "Cuscuz",
      category: "dish",
      meal_period: "breakfast",
      ingredients: ["milho", "sal"],
      allergens: ["pode conter glúten"],
      where_to_find: [{ scope: "trip", type: "Restaurant", id: "restaurant-1" }],
    },
    {
      scope: "trip",
      type: "Restaurant",
      id: "restaurant-1",
      name: "Mercado Central",
    },
  ];
  const item: EditorialLookupRecord = {
    scope: "trip",
    type: "FoodEditorial",
    id: "food-editorial-1",
    title: "Cuscuz",
    subject_refs: [{ scope: "trip", type: "FoodExperience", id: "food-1" }],
    sections: {
      context: "Contexto não deve ser repetido no detalhe.",
      consumption: "Consumido tradicionalmente no café da manhã.",
    },
  };

  const view = composeFoodEditorialViewModel(item, records);

  expect(view.category).toBe("dish");
  expect(view.profile).toBe("Prato");
  expect(view.mealPeriod).toBe("Café da manhã");
  expect(view.details).toEqual([
    ["consumption", "Consumido tradicionalmente no café da manhã."],
    ["ingredients", ["milho", "sal"]],
    ["allergens", ["pode conter glúten"]],
    ["meal_period", "Café da manhã"],
    ["where_to_find", ["Mercado Central"]],
  ]);
});

test("food view model preserves editorial category when no canonical food record resolves", () => {
  const item: EditorialLookupRecord = {
    scope: "trip",
    type: "FoodEditorial",
    id: "food-editorial-2",
    title: "Chá",
    category: "drink",
    sections: {},
  };

  const view = composeFoodEditorialViewModel(item, []);

  expect(view.category).toBe("drink");
  expect(view.profile).toBe("Bebida");
  expect(view.mealPeriod).toBeUndefined();
  expect(view.details).toEqual([]);
});
