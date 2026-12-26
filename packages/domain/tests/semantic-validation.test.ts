import { describe, expect, it } from "vitest";
import { validateDomain, type DomainDataset, type DomainRecord } from "../src/semantic-validation.js";

const rec = { scope: "shared" as const, type: "Place", id: "place:airport:rec" };
const cairo = { scope: "shared" as const, type: "Place", id: "place:city:cairo" };
const base = (id: string, group_type: string, places: unknown[] = [cairo]): DomainRecord =>
  ({ scope: "trip", type: "VisitGroup", id, group_type, places } as DomainRecord);
const valid = (records: DomainRecord[] = []): DomainDataset => ({
  manifest: {
    trip_id: "egypt",
    origin: rec,
    return: rec,
    travel_window: { start: "2027-10-01", end: "2027-10-16" },
  },
  sharedRecords: [
    { ...rec, scope: "shared" },
    { ...cairo, scope: "shared" },
  ],
  records,
});

describe("validateDomain — universal invariants", () => {
  it("accepts a valid baseline with Recife origin/return and 16 days", () => {
    expect(validateDomain(valid())).toEqual([]);
  });

  it("blocks missing Recife origin or return", () => {
    expect(validateDomain({ ...valid(), manifest: { ...valid().manifest, return: undefined } }).map(x => x.code))
      .toContain("rec-origin-return-required");
  });

  it("blocks trips longer than 30 calendar days (F global)", () => {
    const data = valid();
    data.manifest.travel_window = { start: "2027-01-01", end: "2027-01-31" };
    expect(validateDomain(data).map(x => x.code)).toContain("trip-duration-exceeded");
  });

  it("blocks duplicate IDs in the same scope", () => {
    const data = valid([base("egypt:visit-group:cairo", "base")]);
    data.records = [...data.records, base("egypt:visit-group:cairo", "base")];
    expect(validateDomain(data).map(x => x.code)).toContain("duplicate-id");
  });

  it("blocks a base with more than one place", () => {
    const data = valid([base("egypt:visit-group:cairo", "base", [cairo, rec])]);
    expect(validateDomain(data).map(x => x.code)).toContain("base-place-cardinality");
  });

  it("requires a parent base for a day trip", () => {
    const data = valid([base("egypt:visit-group:abu-simbel", "day_trip")]);
    expect(validateDomain(data).map(x => x.code)).toContain("day-trip-parent-required");
  });

  it("blocks day trips beyond three hours each way without F04", () => {
    const group = { ...base("egypt:visit-group:remote", "day_trip"), parent_group: { scope: "trip", type: "VisitGroup", id: "egypt:visit-group:base" }, travel_hours_each_way: 4 };
    const data = valid([base("egypt:visit-group:base", "base"), group]);
    expect(validateDomain(data).map(x => x.code)).toContain("day-trip-duration-exceeded");
  });

  it("accepts F04 only with four effective visit hours", () => {
    const parent = base("egypt:visit-group:base", "base");
    const excursion = { ...base("egypt:visit-group:remote", "day_trip"), parent_group: { scope: "trip", type: "VisitGroup", id: parent.id }, travel_hours_each_way: 3.5, exception_justification: "F04", effective_visit_hours: 4 };
    expect(validateDomain(valid([parent, excursion]))).toEqual([]);
  });

  it("warns when evidence is expired or superseded", () => {
    const evidence = { scope: "trip" as const, type: "Evidence", id: "egypt:evidence:visa", status: "expired" };
    expect(validateDomain(valid([evidence])).map(x => x.code)).toContain("evidence-not-current");
  });

  it("warns when an activity has no clock time, but keeps the record valid", () => {
    const activity = { scope: "trip" as const, type: "Activity", id: "egypt:activity:free-time", activity_type: "free_time" };
    expect(validateDomain(valid([activity]))).toEqual([]);
  });

  it("keeps a day without activities valid", () => {
    const day = { scope: "trip" as const, type: "DayPlan", id: "egypt:day:rest", day_number: 1, activity_refs: [] };
    expect(validateDomain(valid([day]))).toEqual([]);
  });

  it("blocks duplicate day numbers and stage sequence numbers", () => {
    const data = valid([
      { scope: "trip", type: "DayPlan", id: "egypt:day:a", day_number: 1 },
      { scope: "trip", type: "DayPlan", id: "egypt:day:b", day_number: 1 },
      { scope: "trip", type: "RouteStage", id: "egypt:route-stage:a", sequence: 1 },
      { scope: "trip", type: "RouteStage", id: "egypt:route-stage:b", sequence: 1 },
    ]);
    expect(validateDomain(data).map(x => x.code)).toEqual(expect.arrayContaining(["duplicate-day-number", "duplicate-stage-sequence"]));
  });

  it("blocks an unresolved typed reference", () => {
    const data = valid([{
      scope: "trip", type: "Activity", id: "egypt:activity:pyramids",
      place: { scope: "shared", type: "Place", id: "place:city:giza" },
    }]);
    expect(validateDomain(data).map(x => x.code)).toContain("missing-reference");
  });

  it("blocks F04 without the minimum effective visit", () => {
    const parent = base("egypt:visit-group:base", "base");
    const excursion = { ...base("egypt:visit-group:remote", "day_trip"), parent_group: { scope: "trip", type: "VisitGroup", id: parent.id }, travel_hours_each_way: 3.5, exception_justification: "F04", effective_visit_hours: 2 };
    expect(validateDomain(valid([parent, excursion])).map(x => x.code)).toContain("day-trip-f04-insufficient-visit");
  });
});
