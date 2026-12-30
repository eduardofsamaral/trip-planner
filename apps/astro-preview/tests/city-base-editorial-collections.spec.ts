import { expect, test } from "@playwright/test";
import type { CityEditorial, NarrativeBlock } from "../../../packages/domain/src/editorial-records.js";
import { composeCityBaseEditorialCollections } from "../src/lib/city-base-editorial-collections.js";

const city = (id: string): CityEditorial => ({
  scope: "trip",
  type: "CityEditorial",
  id,
  title: id,
  subject_refs: [{ scope: "trip", type: "VisitGroup", id: "base-a" }],
  about: "Contexto da cidade.",
});

const narrative = (id: string): NarrativeBlock => ({
  scope: "trip",
  type: "NarrativeBlock",
  id,
  kind: "culture",
  title: id,
  guidance: ["Orientação contextual."],
  sources: [],
  verification_date: "2026-12-30",
  source_status: "current",
  reconfirmation: "Reconfirmar antes da viagem.",
});

test("city base editorial collections group typed records and preserve source order", () => {
  const first = city("city-first");
  const second = city("city-second");
  const result = composeCityBaseEditorialCollections([
    first,
    narrative("narrative"),
    second,
  ]);

  expect(result.city).toEqual([first, second]);
  expect(result.attractions).toEqual([]);
  expect(result.gastronomy).toEqual([]);
  expect(result.restaurants).toEqual([]);
  expect(result.accommodation).toEqual([]);
  expect(result.localTransport).toEqual([]);
});

test("narrative blocks are not coerced into an editorial family", () => {
  const result = composeCityBaseEditorialCollections([narrative("culture")]);

  expect(Object.values(result).every((items) => items.length === 0)).toBe(true);
});
