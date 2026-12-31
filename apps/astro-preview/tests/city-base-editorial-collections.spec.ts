import { expect, test } from "@playwright/test";
import type { CityEditorial, NarrativeBlock, RegionEditorial } from "../../../packages/domain/src/editorial-records.js";
import { composeCityBaseEditorialCollections } from "../src/lib/city-base-editorial-collections.js";

const city = (id: string): CityEditorial => ({
  scope: "trip",
  type: "CityEditorial",
  id,
  title: id,
  subject_refs: [{ scope: "trip", type: "VisitGroup", id: "base-a" }],
  about: "Contexto da cidade.",
});

const region: RegionEditorial = {
  scope: "trip",
  type: "RegionEditorial",
  id: "region-a",
  title: "Centro",
  subject_refs: [{ scope: "trip", type: "VisitGroup", id: "base-a" }],
  area: "Centro",
  profile: "Histórico",
  summary: "Área central.",
  role: "primary",
  access: "A pé",
  convenience: "Boa",
  tradeoff: "Movimento",
  evidence_refs: [],
};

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

function assertReadonlyCollectionContract(collections: ReturnType<typeof composeCityBaseEditorialCollections>) {
  // @ts-expect-error presentation collections are immutable after composition
  collections.city.push(city("mutated"));
  // @ts-expect-error presentation collections are immutable after composition
  collections.regions.push(region);
}

test("city base editorial collections group typed records and preserve source order", () => {
  const first = city("city-first");
  const second = city("city-second");
  const result = composeCityBaseEditorialCollections([
    first,
    narrative("narrative"),
    region,
    second,
  ]);

  // Compile-time contract assertion only; never execute the invalid mutations.
  if (false) {
    assertReadonlyCollectionContract(result);
  }

  expect(result.city).toEqual([first, second]);
  expect(result.regions).toEqual([region]);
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
