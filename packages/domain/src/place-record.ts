import type { IndexedRecord, ReferenceScope, TypedReference } from "./references.js";

export type PlaceType =
  | "country"
  | "region"
  | "city"
  | "airport"
  | "station"
  | "terminal"
  | "attraction"
  | "other"
  | "district"
  | "neighborhood"
  | "locality";

export interface PlaceCoordinates {
  latitude: number;
  longitude: number;
}

export interface PlaceRecord extends IndexedRecord {
  scope: ReferenceScope;
  type: "Place";
  name: string;
  place_type: PlaceType;
  parent?: TypedReference;
  country_code?: string;
  timezone?: string;
  coordinates?: PlaceCoordinates;
  address?: string;
  postal_code?: string;
}

export const placeTypes: readonly PlaceType[] = [
  "country",
  "region",
  "city",
  "airport",
  "station",
  "terminal",
  "attraction",
  "other",
  "district",
  "neighborhood",
  "locality",
];

/** Narrows a record already accepted by its family JSON Schema. */
export function isPlaceRecord(record: IndexedRecord): record is PlaceRecord {
  return record.type === "Place";
}
