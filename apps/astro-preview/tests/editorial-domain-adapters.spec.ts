import { expect, test } from "@playwright/test";
import {
  resolveAreaName,
  resolveDomainRecord,
  resolveFoodExperience,
  resolveRelatedDomainRecord,
  subjectReferencesFor,
  type EditorialLookupRecord,
} from "../src/lib/editorial-domain-adapters.js";

test("editorial adapters resolve domain relationships by typed references", () => {
  const records: EditorialLookupRecord[] = [
    { scope: "trip", type: "FoodExperience", id: "food-1", name: "Cuscuz", category: "dish" },
    { scope: "trip", type: "Restaurant", id: "restaurant-1", name: "Mercado", area: { scope: "trip", type: "Place", id: "area-1" } },
    { scope: "trip", type: "Place", id: "area-1", name: "Centro" },
  ];
  const item: EditorialLookupRecord = {
    scope: "trip",
    type: "FoodEditorial",
    id: "editorial-food-1",
    title: "Cuscuz",
    subject_refs: [{ scope: "trip", type: "FoodExperience", id: "food-1" }],
  };

  expect(subjectReferencesFor(item)).toEqual(item.subject_refs);
  expect(resolveDomainRecord(item.subject_refs?.[0], records)?.id).toBe("food-1");
  expect(resolveFoodExperience(item, records)?.category).toBe("dish");
  expect(resolveRelatedDomainRecord(
    { scope: "trip", type: "RestaurantEditorial", id: "restaurant-editorial-1", title: "Mercado", subject_refs: [{ scope: "trip", type: "Restaurant", id: "restaurant-1" }] },
    "Restaurant",
    records,
  )?.id).toBe("restaurant-1");
  expect(resolveAreaName(
    { scope: "trip", type: "RestaurantEditorial", id: "restaurant-editorial-1", title: "Mercado", subject_refs: [{ scope: "trip", type: "Restaurant", id: "restaurant-1" }] },
    records,
  )).toBe("Centro");
});

test("editorial adapter does not resolve ambiguous name-only fallback", () => {
  const records: EditorialLookupRecord[] = [
    { scope: "trip", type: "FoodExperience", id: "food-1", name: "Cuscuz" },
    { scope: "trip", type: "FoodExperience", id: "food-2", name: "Cuscuz" },
  ];
  const item: EditorialLookupRecord = {
    scope: "trip",
    type: "FoodEditorial",
    id: "editorial-food-1",
    title: "Cuscuz",
  };

  expect(resolveFoodExperience(item, records)).toBeUndefined();
});

test("editorial adapter rejects explicit type or scope mismatches", () => {
  const records: EditorialLookupRecord[] = [
    { scope: "trip-a", type: "Restaurant", id: "shared-id", name: "Mercado" },
  ];

  expect(resolveDomainRecord(
    { scope: "trip-a", type: "FoodExperience", id: "shared-id" },
    records,
  )).toBeUndefined();
  expect(resolveDomainRecord(
    { scope: "trip-b", type: "Restaurant", id: "shared-id" },
    records,
  )).toBeUndefined();
});
