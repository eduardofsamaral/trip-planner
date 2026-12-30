import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import {
  editorialRecordTypes,
  isEditorialRecordType,
  type EditorialRecord,
} from "../src/editorial-records.js";
import { schemaDirectoryPath } from "../src/schema-validation.js";

describe("discriminated editorial record contracts", () => {
  it("declares the eight editorial schema discriminators exactly once", () => {
    expect([...editorialRecordTypes].sort()).toEqual([
      "AttractionEditorial",
      "CityEditorial",
      "FoodEditorial",
      "LocalTransportEditorial",
      "NarrativeBlock",
      "RegionEditorial",
      "RestaurantEditorial",
      "StayEditorial",
    ].sort());
  });

  it("matches the discriminator set declared by the editorial JSON Schemas", () => {
    const directory = join(schemaDirectoryPath(), "schemas", "domain");
    const schemaTypes = readdirSync(directory)
      .filter((name) => (name.startsWith("editorial-") || name === "narrative-block.schema.json") && name.endsWith(".schema.json"))
      .map((name) => JSON.parse(readFileSync(join(directory, name), "utf8")) as { properties?: { type?: { const?: string } } })
      .map((schema) => schema.properties?.type?.const)
      .filter((value): value is string => typeof value === "string")
      .sort();

    expect(schemaTypes).toEqual([...editorialRecordTypes].sort());
  });

  it("narrows only known editorial discriminators", () => {
    expect(isEditorialRecordType("CityEditorial")).toBe(true);
    expect(isEditorialRecordType("LocalTransportEditorial")).toBe(true);
    expect(isEditorialRecordType("TransportLeg")).toBe(false);
    expect(isEditorialRecordType("UnknownEditorial")).toBe(false);
  });

  it("keeps the union discriminated at compile time", () => {
    const city = {
      scope: "trip",
      id: "trip:city-editorial:sample",
      type: "CityEditorial",
      title: "Sample city",
      about: "Editorial context",
      subject_refs: [{ scope: "trip", type: "VisitGroup", id: "trip:visit-group:sample" }],
    } satisfies EditorialRecord;

    const narrative = {
      scope: "trip",
      id: "trip:narrative-block:sample",
      type: "NarrativeBlock",
      kind: "culture",
      title: "Cultural context",
      guidance: ["Respect local customs."],
      sources: [{ label: "Official source", url: "https://example.org/source" }],
      verification_date: "2026-01-01",
      source_status: "current",
      reconfirmation: "Check before travel.",
    } satisfies EditorialRecord;

    expect(city.type).toBe("CityEditorial");
    expect(narrative.type).toBe("NarrativeBlock");
  });
});
