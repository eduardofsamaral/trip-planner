import type {
  EditorialRecord,
  RegionEditorial,
} from "../../../../packages/domain/src/editorial-records.js";

export interface CityBaseEditorialCollections {
  city: readonly Extract<EditorialRecord, { type: "CityEditorial" }>[];
  attractions: readonly Extract<EditorialRecord, { type: "AttractionEditorial" }>[];
  gastronomy: readonly Extract<EditorialRecord, { type: "FoodEditorial" }>[];
  regions: readonly RegionEditorial[];
  restaurants: readonly Extract<EditorialRecord, { type: "RestaurantEditorial" }>[];
  accommodation: readonly Extract<EditorialRecord, { type: "StayEditorial" }>[];
  localTransport: readonly Extract<EditorialRecord, { type: "LocalTransportEditorial" }>[];
}

/**
 * Groups already-associated, publication-authorized editorial records into the
 * fixed semantic slots rendered by CityBase. It never selects records by
 * title, changes their order, or invents missing content.
 */
export function composeCityBaseEditorialCollections(
  items: readonly (EditorialRecord | RegionEditorial)[],
): CityBaseEditorialCollections {
  return {
    city: items.filter(
      (item): item is Extract<EditorialRecord, { type: "CityEditorial" }> =>
        item.type === "CityEditorial",
    ),
    attractions: items.filter(
      (item): item is Extract<EditorialRecord, { type: "AttractionEditorial" }> =>
        item.type === "AttractionEditorial",
    ),
    regions: items.filter((item): item is RegionEditorial => item.type === "RegionEditorial"),
    gastronomy: items.filter(
      (item): item is Extract<EditorialRecord, { type: "FoodEditorial" }> =>
        item.type === "FoodEditorial",
    ),
    restaurants: items.filter(
      (item): item is Extract<EditorialRecord, { type: "RestaurantEditorial" }> =>
        item.type === "RestaurantEditorial",
    ),
    accommodation: items.filter(
      (item): item is Extract<EditorialRecord, { type: "StayEditorial" }> =>
        item.type === "StayEditorial",
    ),
    localTransport: items.filter(
      (item): item is Extract<EditorialRecord, { type: "LocalTransportEditorial" }> =>
        item.type === "LocalTransportEditorial",
    ),
  };
}
