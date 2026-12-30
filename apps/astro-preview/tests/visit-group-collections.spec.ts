import { expect, test } from "@playwright/test";
import type { PublicationVisitGroup } from "../../../../packages/domain/src/publication-composition.js";
import { composeVisitGroupCollections } from "../src/lib/visit-group-collections.js";

const group = (id: string, groupType: string): PublicationVisitGroup => ({
  id,
  groupType,
  title: id,
  places: [],
});

test("visit group collections preserve source order and keep semantic group types separate", () => {
  const groups = [
    group("base-b", "base"),
    group("circuit", "itinerary_circuit"),
    group("day-trip-a", "day_trip"),
    group("base-a", "base"),
    group("transit", "transit_connection"),
    group("day-trip-b", "day_trip"),
  ];

  const result = composeVisitGroupCollections(groups);

  expect(result.bases.map((item) => item.id)).toEqual(["base-b", "base-a"]);
  expect(result.itineraryCircuits.map((item) => item.id)).toEqual(["circuit"]);
  expect(result.dayTrips.map((item) => item.id)).toEqual(["day-trip-a", "day-trip-b"]);
  expect(result.transitConnections.map((item) => item.id)).toEqual(["transit"]);
});

test("visit group collections do not invent or merge absent group types", () => {
  const result = composeVisitGroupCollections([
    group("base", "base"),
    group("stop", "passage_stop"),
  ]);

  expect(result.bases.map((item) => item.id)).toEqual(["base"]);
  expect(result.itineraryCircuits).toEqual([]);
  expect(result.dayTrips).toEqual([]);
  expect(result.transitConnections).toEqual([]);
});
