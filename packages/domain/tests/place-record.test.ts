import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import {
  isPlaceRecord,
  placeTypes,
  type PlaceRecord,
} from "../src/place-record.js";

const place: PlaceRecord = {
  scope: "shared",
  type: "Place",
  id: "place:city:recife",
  name: "Recife",
  place_type: "city",
  parent: { scope: "shared", type: "Place", id: "place:country:brazil" },
  country_code: "BR",
  timezone: "America/Recife",
  coordinates: { latitude: -8.0476, longitude: -34.877 },
  address: "Recife, Pernambuco, Brasil",
  postal_code: "50000-000",
};

describe("Place typed domain contract", () => {
  it("keeps required fields and properties aligned with the family JSON Schema", () => {
    const schema = JSON.parse(
      readFileSync(new URL("../schemas/domain/place.schema.json", import.meta.url), "utf8"),
    ) as { required: string[]; properties: Record<string, unknown> };

    expect(["id", "type", "name", "place_type"].sort()).toEqual([...schema.required].sort());
    expect([
      "id", "type", "name", "place_type", "parent", "country_code", "timezone",
      "coordinates", "address", "postal_code",
    ].sort()).toEqual(Object.keys(schema.properties).sort());
  });

  it("keeps place_type vocabulary aligned with the schema", () => {
    const schema = JSON.parse(
      readFileSync(new URL("../schemas/domain/place.schema.json", import.meta.url), "utf8"),
    ) as { properties: { place_type: { enum: string[] } } };
    expect(placeTypes).toEqual(schema.properties.place_type.enum);
  });

  it("models coordinates as a latitude/longitude pair and keeps parent generic", () => {
    expect(place.coordinates).toEqual({ latitude: -8.0476, longitude: -34.877 });
    expect(place.parent?.type).toBe("Place");
    expect(place.country_code).toBe("BR");
  });

  it("narrows only Place records", () => {
    expect(isPlaceRecord(place)).toBe(true);
    expect(isPlaceRecord({
      scope: "shared",
      type: "Activity",
      id: "trip:activity:not-a-place",
    })).toBe(false);
  });
});
