import { describe, expect, it } from "vitest";
import { createDomainSchemaValidators } from "../src/schema-validation.js";

const validators = createDomainSchemaValidators();

describe("JSON Schema validation with Ajv 2020-12", () => {
  it("accepts a namespaced identifier and rejects an invalid one", () => {
    expect(validators.id("place:city:cairo")).toBe(true);
    expect(validators.id("Cairo")).toBe(false);
  });

  it("validates typed references and rejects missing fields", () => {
    expect(
      validators.reference({
        scope: "shared",
        type: "Place",
        id: "place:city:cairo",
      }),
    ).toBe(true);
    expect(validators.reference({ scope: "shared", id: "place:city:cairo" })).toBe(
      false,
    );
  });

  it("validates aggregate envelopes and rejects malformed records", () => {
    expect(
      validators["aggregate-envelope"]({
        schema_version: "0.1.0",
        trip_id: "egypt",
        records: [{ id: "egypt:visit-group:cairo-base", type: "VisitGroup" }],
      }),
    ).toBe(true);
    expect(
      validators["aggregate-envelope"]({
        schema_version: "0.1.0",
        trip_id: "egypt",
        records: [{ id: "not-an-id" }],
      }),
    ).toBe(false);
  });

  it("validates the trip manifest, including date formats and nested references", () => {
    expect(
      validators["trip-manifest"]({
        schema_version: "0.1.0",
        trip_id: "egypt",
        title: "Egito",
        planning_status: "research",
        site_visibility: "public",
        origin: { scope: "shared", type: "Place", id: "place:airport:rec" },
        destination: {
          scope: "shared",
          type: "Place",
          id: "place:country:egypt",
        },
        travel_window: {
          start: "2027-10-01",
          end: "2027-10-16",
          flexible: false,
        },
      }),
    ).toBe(true);

    expect(
      validators["trip-manifest"]({
        schema_version: "0.1.0",
        trip_id: "egypt",
        title: "Egito",
        planning_status: "research",
        site_visibility: "public",
        origin: { scope: "shared", type: "Place", id: "place:airport:rec" },
        destination: {
          scope: "shared",
          type: "Place",
          id: "place:country:egypt",
        },
        travel_window: { start: "01-10-2027" },
      }),
    ).toBe(false);
  });
});
