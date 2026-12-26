import { describe, expect, it } from "vitest";
import { loadTripDataset } from "../src/dataset-loader.js";

const manifest = `
schema_version: 0.1.0
trip_id: egypt
title: Egito
planning_status: research
site_visibility: withheld
origin: { scope: shared, type: Place, id: place:airport:rec }
destination: { scope: shared, type: Place, id: place:country:egypt }
return: { scope: shared, type: Place, id: place:airport:rec }
travel_window: { start: "2027-10-01", end: "2027-10-16", flexible: false }
`;

const shared = `
schema_version: 0.1.0
records:
  - id: place:airport:rec
    type: Place
    name: Recife
    place_type: airport
    country_code: BR
    timezone: America/Recife
  - id: place:country:egypt
    type: Place
    name: Egito
    place_type: country
    country_code: EG
`;

const aggregate = `
schema_version: 0.1.0
trip_id: egypt
records:
  - id: egypt:activity:free-day
    type: Activity
    title: Dia livre
    activity_type: free_time
`;

describe("loadTripDataset — global shared and trip-scoped YAML envelopes", () => {
  it("loads a global catalog without trip_id and validates the trip dataset", () => {
    const result = loadTripDataset({
      manifestYaml: manifest,
      sharedAggregateYamls: [shared],
      aggregateYamls: [aggregate],
    }, undefined, "2026-12-26");

    expect(result.issues).toEqual([]);
    expect(result.dataset?.sharedRecords?.map((record) => record.scope)).toEqual(["shared", "shared"]);
    expect(result.dataset?.records.map((record) => record.scope)).toEqual(["trip"]);
  });

  it("allows the same global catalog to be used with a different trip manifest", () => {
    const moroccoManifest = manifest
      .replace("trip_id: egypt", "trip_id: morocco")
      .replace("title: Egito", "title: Marrocos")
      .replace("place:country:egypt", "place:country:morocco");
    const moroccoShared = shared.replace("name: Egito", "name: Marrocos").replace("place:country:egypt", "place:country:morocco").replace("country_code: EG", "country_code: MA");
    const moroccoAggregate = aggregate.replaceAll("egypt:", "morocco:").replace("trip_id: egypt", "trip_id: morocco");
    const result = loadTripDataset({
      manifestYaml: moroccoManifest,
      sharedAggregateYamls: [moroccoShared],
      aggregateYamls: [moroccoAggregate],
    }, undefined, "2026-12-26");
    expect(result.issues).toEqual([]);
    expect(result.dataset?.manifest.trip_id).toBe("morocco");
  });

  it("reports malformed YAML with a stable code and source path", () => {
    const result = loadTripDataset({
      manifestYaml: "schema_version: [unterminated",
      aggregateYamls: [],
    });
    expect(result.dataset).toBeUndefined();
    expect(result.issues[0]).toMatchObject({ code: "yaml-parse-error", path: "manifest", severity: "blocking" });
  });

  it("blocks a trip aggregate whose trip_id differs from the manifest", () => {
    const wrongTrip = aggregate.replace("trip_id: egypt", "trip_id: morocco");
    const result = loadTripDataset({
      manifestYaml: manifest,
      sharedAggregateYamls: [shared],
      aggregateYamls: [wrongTrip],
    }, undefined, "2026-12-26");
    expect(result.dataset).toBeUndefined();
    expect(result.issues).toContainEqual(expect.objectContaining({
      code: "aggregate-trip-id-mismatch",
      path: "aggregates[0].trip_id",
      severity: "blocking",
    }));
  });

  it("blocks a shared envelope that still declares trip_id", () => {
    const legacyShared = shared.replace("schema_version: 0.1.0", "schema_version: 0.1.0\ntrip_id: egypt");
    const result = loadTripDataset({
      manifestYaml: manifest,
      sharedAggregateYamls: [legacyShared],
      aggregateYamls: [aggregate],
    }, undefined, "2026-12-26");
    expect(result.dataset).toBeUndefined();
    expect(result.issues.some((item) => item.code === "schema-validation-error" && item.path.startsWith("sharedAggregates[0]"))).toBe(true);
  });

  it("blocks structural errors in trip aggregate records before semantic validation", () => {
    const invalid = `
schema_version: 0.1.0
trip_id: egypt
records:
  - id: malformed
`;
    const result = loadTripDataset({
      manifestYaml: manifest,
      sharedAggregateYamls: [shared],
      aggregateYamls: [invalid],
    }, undefined, "2026-12-26");
    expect(result.dataset).toBeUndefined();
    expect(result.issues.some((item) => item.code === "schema-validation-error")).toBe(true);
  });

  it("blocks records whose declared scope conflicts with their envelope", () => {
    const wrongScope = aggregate.replace("    title: Dia livre", "    scope: shared\n    title: Dia livre");
    const result = loadTripDataset({
      manifestYaml: manifest,
      sharedAggregateYamls: [shared],
      aggregateYamls: [wrongScope],
    }, undefined, "2026-12-26");
    expect(result.dataset).toBeUndefined();
    expect(result.issues).toContainEqual(expect.objectContaining({
      code: "aggregate-record-scope-mismatch",
      severity: "blocking",
    }));
  });
});
