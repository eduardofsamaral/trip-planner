import { expect, test } from "@playwright/test";
import { composeEditorialGroups } from "../src/lib/editorial-groups.js";

test("editorial groups follow Publication Plan sequence and deduplicate exact references", () => {
  const records = [
    { scope: "trip", type: "AttractionEditorial", id: "attraction-a", title: "Atração A" },
    { scope: "trip", type: "AttractionEditorial", id: "attraction-b", title: "Atração B" },
    { scope: "trip", type: "FoodEditorial", id: "food-a", title: "Comida A" },
    { scope: "trip", type: "RestaurantEditorial", id: "restaurant-a", title: "Restaurante A" },
  ];
  const groups = composeEditorialGroups(
    [
      {
        id: "food",
        title: "Gastronomia",
        sequence: 2,
        content_type: "FoodEditorial",
        units: [
          { reference: { scope: "trip", type: "FoodEditorial", id: "food-a" } },
          { reference: { scope: "trip", type: "RestaurantEditorial", id: "restaurant-a" } },
          { reference: { scope: "trip", type: "FoodEditorial", id: "food-a" } },
        ],
      },
      {
        id: "attractions",
        title: "Atrações e experiências",
        sequence: 1,
        content_type: "AttractionEditorial",
        units: [
          { reference: { scope: "trip", type: "AttractionEditorial", id: "attraction-a" } },
          { reference: { scope: "trip", type: "AttractionEditorial", id: "attraction-a" } },
          { reference: { scope: "trip", type: "AttractionEditorial", id: "attraction-b" } },
        ],
      },
    ],
    records,
  );

  expect(groups.map((group) => group.id)).toEqual(["attractions", "food"]);
  expect(groups.map((group) => group.entries.map((entry) => entry.id))).toEqual([
    ["attraction-a", "attraction-b"],
    ["food-a"],
  ]);
  expect(groups.every((group) => group.entries.every((entry) => entry.type === group.type))).toBe(true);
});
