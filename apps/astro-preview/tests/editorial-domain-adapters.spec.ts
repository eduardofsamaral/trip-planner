import { expect, test } from "@playwright/test";
import { resolveAreaName, resolveDomainRecord, resolveFoodExperience, resolveRelatedDomainRecord, type EditorialDomainRecord } from "../src/lib/editorial-domain-adapters.js";
import type { FoodEditorial, RestaurantEditorial } from "../../../../packages/domain/src/editorial-records.js";

const food: EditorialDomainRecord = { scope: "trip", type: "FoodExperience", id: "food-1", name: "Cuscuz", category: "dish" };
const restaurant: EditorialDomainRecord = { scope: "trip", type: "Restaurant", id: "restaurant-1", name: "Mercado", place: { scope: "trip", type: "Place", id: "area-1" }, area: { scope: "trip", type: "Place", id: "area-1" } };
const area: EditorialDomainRecord = { scope: "trip", type: "Place", id: "area-1", name: "Centro", place_type: "district" };
const foodEditorial: FoodEditorial = { scope: "trip", type: "FoodEditorial", id: "editorial-food-1", title: "Cuscuz", subject_refs: [{ scope: "trip", type: "FoodExperience", id: "food-1" }] };
const restaurantEditorial: RestaurantEditorial = { scope: "trip", type: "RestaurantEditorial", id: "editorial-restaurant-1", title: "Mercado", subject_refs: [{ scope: "trip", type: "Restaurant", id: "restaurant-1" }] };

test("resolves domain records by complete scope, type and id references", () => {
  expect(resolveDomainRecord(foodEditorial.subject_refs[0], "FoodExperience", [food, restaurant, area])).toMatchObject({ status: "resolved", record: { id: "food-1" } });
  expect(resolveFoodExperience(foodEditorial, [food, restaurant, area])).toMatchObject({ status: "resolved", record: { category: "dish" } });
  expect(resolveRelatedDomainRecord(restaurantEditorial, "Restaurant", [food, restaurant, area])).toMatchObject({ status: "resolved", record: { id: "restaurant-1" } });
  expect(resolveAreaName(restaurantEditorial, [food, restaurant, area])).toBe("Centro");
});

test("reports missing, ambiguous and type-mismatched references explicitly", () => {
  const missing = { scope: "trip", type: "FoodExperience", id: "absent" } as const;
  expect(resolveDomainRecord(missing, "FoodExperience", [food]).status).toBe("missing");
  expect(resolveDomainRecord({ scope: "trip", type: "FoodExperience", id: "food-1" }, "FoodExperience", [food, food]).status).toBe("ambiguous");
  expect(resolveDomainRecord({ scope: "trip", type: "FoodExperience", id: "food-1" }, "FoodExperience", [{ ...food, type: "Place", place_type: "city" } as EditorialDomainRecord]).status).toBe("type-mismatch");
});

test("does not use editorial titles as a fallback for missing typed references", () => {
  const item: FoodEditorial = { scope: "trip", type: "FoodEditorial", id: "editorial-food-2", title: "Cuscuz", subject_refs: [{ scope: "trip", type: "FoodExperience", id: "not-the-existing-id" }] };
  expect(resolveFoodExperience(item, [food]).status).toBe("missing");
});
