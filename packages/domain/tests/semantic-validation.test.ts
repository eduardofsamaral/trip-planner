import { describe, expect, it } from "vitest";
import { validateDomain, type DomainDataset, type DomainRecord } from "../src/semantic-validation.js";
import type { DomainRecordType } from "../src/references.js";

const rec = { scope: "shared" as const, type: "Place" as const, id: "place:airport:rec" };
const cairo = { scope: "shared" as const, type: "Place" as const, id: "place:city:cairo" };
const base = (id: string, group_type: string, places: unknown[] = [cairo]): DomainRecord =>
  ({ scope: "trip" as const, type: "VisitGroup", id, group_type, places } as DomainRecord);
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
  it("requires Restaurant and Stay area references to resolve to a geographic Place", () => {
    const restaurant = { scope:"trip" as const, type:"Restaurant", id:"egypt:restaurant:area", name:"Restaurante", place:cairo,
      area:{scope:"shared" as const,type:"Place",id:"place:city:cairo"} };
    const editorial = { scope:"trip" as const, type:"RestaurantEditorial", id:"egypt:editorial:area", title:"Restaurante",
      subject_refs:[{scope:"trip" as const,type:"Restaurant",id:restaurant.id}] };
    const data=valid([restaurant,editorial]);
    data.sharedRecords=[...(data.sharedRecords??[]),{scope:"shared",type:"Place",id:"place:city:cairo",place_type:"city"}];
    expect(validateDomain(data).map(issue=>issue.code)).toContain("entity-area-place-type");
  });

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

  it("requires exactly one explicit Excursion reference for every day trip", () => {
    const parent = base("egypt:visit-group:aswan", "base");
    const group = {
      ...base("egypt:visit-group:abu-simbel", "day_trip"),
      parent_group: { scope: "trip" as const, type: "VisitGroup", id: parent.id },
    };
    const data = valid([parent, group]);
    expect(validateDomain(data).map(x => x.code)).toContain("day-trip-excursion-reference-cardinality");
  });

  it("accepts one typed Excursion reference for a day trip", () => {
    const parent = base("egypt:visit-group:aswan", "base");
    const excursion = {
      scope: "trip" as const, type: "Excursion", id: "egypt:excursion:explicit-day-trip",
      departure_base: cairo, destinations: [cairo], transport_mode: "other",
    } as DomainRecord;
    const group = {
      ...base("egypt:visit-group:abu-simbel", "day_trip"),
      parent_group: { scope: "trip" as const, type: "VisitGroup", id: parent.id },
      excursion_refs: [{ scope: "trip" as const, type: "Excursion", id: excursion.id }],
    };
    expect(validateDomain(valid([parent, group, excursion]))).toEqual([]);
  });

  it("blocks a day-trip Excursion whose departure differs from the parent base Place", () => {
    const parent = base("egypt:visit-group:aswan", "base");
    const excursion = { scope: "trip" as const, type: "Excursion", id: "egypt:excursion:wrong-origin", departure_base: rec, destinations: [cairo], transport_mode: "other" } as DomainRecord;
    const group = { ...base("egypt:visit-group:remote", "day_trip"), parent_group: { scope: "trip" as const, type: "VisitGroup", id: parent.id }, excursion_refs: [{ scope: "trip" as const, type: "Excursion", id: excursion.id }] };
    expect(validateDomain(valid([parent, group, excursion])).map(x => x.code)).toContain("day-trip-excursion-origin-mismatch");
  });

  it("blocks a day-trip Place omitted from the referenced Excursion destinations", () => {
    const parent = base("egypt:visit-group:aswan", "base");
    const excursion = { scope: "trip" as const, type: "Excursion", id: "egypt:excursion:wrong-destination", departure_base: cairo, destinations: [cairo], transport_mode: "other" } as DomainRecord;
    const group = { ...base("egypt:visit-group:remote", "day_trip", [rec]), parent_group: { scope: "trip" as const, type: "VisitGroup", id: parent.id }, excursion_refs: [{ scope: "trip" as const, type: "Excursion", id: excursion.id }] };
    expect(validateDomain(valid([parent, group, excursion])).map(x => x.code)).toContain("day-trip-excursion-destination-mismatch");
  });

  it("blocks a day trip reference whose declared type is not Excursion", () => {
    const parent = base("egypt:visit-group:aswan", "base");
    const group = {
      ...base("egypt:visit-group:remote", "day_trip"),
      parent_group: { scope: "trip" as const, type: "VisitGroup", id: parent.id },
      excursion_refs: [{ scope: "trip" as const, type: "Activity", id: "egypt:activity:wrong-type" }],
    };
    expect(validateDomain(valid([parent, group])).map(x => x.code)).toContain("day-trip-excursion-reference-type");
  });

  it("blocks more than one explicit Excursion reference on a day trip", () => {
    const parent = base("egypt:visit-group:aswan", "base");
    const group = {
      ...base("egypt:visit-group:abu-simbel", "day_trip"),
      parent_group: { scope: "trip" as const, type: "VisitGroup", id: parent.id },
      excursion_refs: [
        { scope: "trip" as const, type: "Excursion", id: "egypt:excursion:one" },
        { scope: "trip" as const, type: "Excursion", id: "egypt:excursion:two" },
      ],
    };
    expect(validateDomain(valid([parent, group])).map(x => x.code)).toContain("day-trip-excursion-reference-cardinality");
  });

  it("blocks day trips beyond three hours each way without F04", () => {
    const parent = base("egypt:visit-group:base", "base");
    const excursionRecord = { scope: "trip" as const, type: "Excursion", id: "egypt:excursion:long-without-f04", departure_base: cairo, destinations: [cairo], transport_mode: "other" } as DomainRecord;
    const group = { ...base("egypt:visit-group:remote", "day_trip"), parent_group: { scope: "trip" as const, type: "VisitGroup", id: parent.id }, excursion_refs: [{ scope: "trip" as const, type: "Excursion", id: excursionRecord.id }], travel_hours_each_way: 4 };
    const data = valid([parent, group, excursionRecord]);
    expect(validateDomain(data).map(x => x.code)).toContain("day-trip-duration-exceeded");
  });

  it("accepts F04 only with four effective visit hours", () => {
    const parent = base("egypt:visit-group:base", "base");
    const excursionRecord = { scope: "trip" as const, type: "Excursion", id: "egypt:excursion:remote", departure_base: cairo, destinations: [cairo], transport_mode: "bus" } as DomainRecord;
    const excursion = { ...base("egypt:visit-group:remote", "day_trip"), parent_group: { scope: "trip" as const, type: "VisitGroup", id: parent.id }, excursion_refs: [{ scope: "trip" as const, type: "Excursion", id: excursionRecord.id }], travel_hours_each_way: 3.5, exception_justification: "F04", effective_visit_hours: 4, access_difficulty: "Acesso remoto e logística singular" };
    expect(validateDomain(valid([parent, excursion, excursionRecord]))).toEqual([]);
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
      { scope: "trip" as const, type: "DayPlan", id: "egypt:day:a", day_number: 1 },
      { scope: "trip" as const, type: "DayPlan", id: "egypt:day:b", day_number: 1 },
      { scope: "trip" as const, type: "RouteStage", id: "egypt:route-stage:a", sequence: 1 },
      { scope: "trip" as const, type: "RouteStage", id: "egypt:route-stage:b", sequence: 1 },
    ]);
    expect(validateDomain(data).map(x => x.code)).toEqual(expect.arrayContaining(["duplicate-day-number", "duplicate-stage-sequence"]));
  });

  it("blocks an unresolved typed reference", () => {
    const data = valid([{
      scope: "trip" as const, type: "Activity", id: "egypt:activity:pyramids",
      place: { scope: "shared", type: "Place", id: "place:city:giza" },
    }]);
    expect(validateDomain(data).map(x => x.code)).toContain("missing-reference");
  });

  it("blocks F04 without the minimum effective visit", () => {
    const parent = base("egypt:visit-group:base", "base");
    const excursionRecord = { scope: "trip" as const, type: "Excursion", id: "egypt:excursion:f04-short-visit", departure_base: cairo, destinations: [cairo], transport_mode: "other" } as DomainRecord;
    const excursion = { ...base("egypt:visit-group:remote", "day_trip"), parent_group: { scope: "trip" as const, type: "VisitGroup", id: parent.id }, excursion_refs: [{ scope: "trip" as const, type: "Excursion", id: excursionRecord.id }], travel_hours_each_way: 3.5, exception_justification: "F04", effective_visit_hours: 2 };
    expect(validateDomain(valid([parent, excursion, excursionRecord])).map(x => x.code)).toContain("day-trip-f04-insufficient-visit");
  });
});

describe("validateDomain — fixtures F01–F16", () => {
  it("F01 accepts an independent regional group", () => {
    const group = { ...base("egypt:regional-group:nile", "regional_group", [cairo, { scope: "shared", type: "Place", id: "place:city:aswan" }]) };
    expect(validateDomain(valid([group])).map(x => x.code)).not.toContain("group-place-required");
  });

  it("F02 accepts an independent overnight grouping without an implicit base", () => {
    const group = { ...base("egypt:overnight:desert", "independent_overnight"), overnight_count: 1 };
    expect(validateDomain(valid([group]))).toEqual([]);
  });

  it("F03 accepts a regular day trip up to three hours each way", () => {
    const parent = base("egypt:visit-group:base", "base");
    const excursion = { scope: "trip" as const, type: "Excursion", id: "egypt:excursion:nearby", departure_base: cairo, destinations: [cairo], transport_mode: "other" } as DomainRecord;
    const trip = { ...base("egypt:visit-group:nearby", "day_trip"), parent_group: { scope: "trip" as const, type: "VisitGroup", id: parent.id }, excursion_refs: [{ scope: "trip" as const, type: "Excursion", id: excursion.id }], travel_hours_each_way: 3 };
    expect(validateDomain(valid([parent, trip, excursion]))).toEqual([]);
  });

  it("F04 requires small excess, concrete access rationale and four effective visit hours", () => {
    const parent = base("egypt:visit-group:base", "base");
    const excursion = { scope: "trip" as const, type: "Excursion", id: "egypt:excursion:remote-f04", departure_base: cairo, destinations: [cairo], transport_mode: "other" } as DomainRecord;
    const trip = { ...base("egypt:visit-group:remote", "day_trip"), parent_group: { scope: "trip" as const, type: "VisitGroup", id: parent.id }, excursion_refs: [{ scope: "trip" as const, type: "Excursion", id: excursion.id }], travel_hours_each_way: 3.5, exception_justification: "F04", effective_visit_hours: 4, access_difficulty: "Acesso singular por estrada remota" };
    expect(validateDomain(valid([parent, trip, excursion]))).toEqual([]);
  });

  it("F05 accepts a passage stop without overnight allocation", () => {
    const stop = { ...base("egypt:passage-stop:station", "passage_stop"), overnight_count: 0 };
    expect(validateDomain(valid([stop]))).toEqual([]);
  });

  it("F06 requires distinct arrival and departure legs at a transit connection", () => {
    const place = { scope: "shared", type: "Place", id: "place:airport:rec" };
    const incoming = { scope: "trip" as const, type: "TransportLeg", id: "egypt:transport-leg:in" };
    const outgoing = { scope: "trip" as const, type: "TransportLeg", id: "egypt:transport-leg:out" };
    const records = [
      { ...incoming, mode: "flight", from: place, to: place },
      { ...outgoing, mode: "flight", from: place, to: place },
      { scope: "trip" as const, type: "TransitConnection", id: "egypt:transit:rec", place, arrival_leg: incoming, departure_leg: outgoing },
    ] as DomainRecord[];
    expect(validateDomain(valid(records))).toEqual([]);
  });

  it("F07 represents shared transport once and links multiple consumers", () => {
    const leg = { scope: "trip" as const, type: "TransportLeg", id: "egypt:transport-leg:shared", mode: "train", from: rec, to: cairo, shared_by: [
      { scope: "trip" as const, type: "VisitGroup", id: "egypt:visit-group:a" },
      { scope: "trip" as const, type: "VisitGroup", id: "egypt:visit-group:b" },
    ] };
    const a = base("egypt:visit-group:a", "base");
    const b = base("egypt:visit-group:b", "base");
    expect(validateDomain(valid([a, b, leg] as DomainRecord[]))).toEqual([]);
  });

  it("F08 blocks a discontinuous itinerary circuit", () => {
    const circuit = { ...base("egypt:visit-group:circuit", "itinerary_circuit", [cairo, rec]), stage_refs: [
      { scope: "trip" as const, type: "RouteStage", id: "egypt:route-stage:a" },
      { scope: "trip" as const, type: "RouteStage", id: "egypt:route-stage:b" },
    ] };
    const a = { scope: "trip" as const, type: "RouteStage", id: "egypt:route-stage:a", sequence: 1, group: { scope: "trip" as const, type: "VisitGroup", id: circuit.id }, from: cairo, to: rec };
    const b = { scope: "trip" as const, type: "RouteStage", id: "egypt:route-stage:b", sequence: 2, group: { scope: "trip" as const, type: "VisitGroup", id: circuit.id }, from: cairo, to: rec };
    expect(validateDomain(valid([circuit, a, b] as DomainRecord[])).map(x => x.code)).toContain("circuit-stage-discontinuity");
  });

  it("F09 keeps an empty rest day valid", () => {
    const day = { scope: "trip" as const, type: "DayPlan", id: "egypt:day:rest", day_number: 1, activity_refs: [], is_rest_day: true };
    expect(validateDomain(valid([day]))).toEqual([]);
  });

  it("F10 keeps an activity without a scheduled time valid", () => {
    const activity = { scope: "trip" as const, type: "Activity", id: "egypt:activity:flexible", activity_type: "attraction" };
    expect(validateDomain(valid([activity]))).toEqual([]);
  });

  it("F11 accepts an overnight transport leg with explicit offsets", () => {
    const leg = { scope: "trip" as const, type: "TransportLeg", id: "egypt:transport-leg:night", mode: "train", from: rec, to: cairo, departure_local: "2027-10-02T22:00:00+02:00", arrival_local: "2027-10-03T06:00:00+02:00", overnight: true };
    expect(validateDomain(valid([leg]))).toEqual([]);
  });

  it("F12 accepts a valid IANA timezone change across places", () => {
    const dayA = { scope: "trip" as const, type: "DayPlan", id: "egypt:day:cairo", day_number: 1, local_date: "2027-10-01", timezone: "Africa/Cairo" };
    const dayB = { scope: "trip" as const, type: "DayPlan", id: "egypt:day:recife", day_number: 2, local_date: "2027-10-02", timezone: "America/Recife" };
    expect(validateDomain(valid([dayA, dayB]))).toEqual([]);
  });

  it("F13 reuses shared place identity while keeping trip records scoped locally", () => {
    const stayA = { scope: "trip" as const, type: "Stay", id: "egypt:stay:a", place: cairo, name: "Stay A" };
    const stayB = { scope: "trip" as const, type: "Stay", id: "egypt:stay:b", place: cairo, name: "Stay B" };
    expect(validateDomain(valid([stayA, stayB]))).toEqual([]);
  });

  it("F14 blocks an expired evidence item marked current", () => {
    const evidence = { scope: "trip" as const, type: "Evidence", id: "egypt:evidence:expired", status: "current", valid_until: "2020-01-01" };
    expect(validateDomain(valid([evidence]), "2026-12-26").map(x => x.code)).toContain("evidence-validity-expired");
  });

  it("F15 preserves the previous decision when a decision is superseded", () => {
    const previous = { scope: "trip" as const, type: "Decision", id: "egypt:decision:new", subject: { scope: "trip" as const, type: "VisitGroup", id: "egypt:visit-group:cairo" }, decision: "Base atual", decided_at: "2026-01-01T10:00:00Z", status: "active", supersedes_decision: { scope: "trip" as const, type: "Decision", id: "egypt:decision:old" } };
    const older = { scope: "trip" as const, type: "Decision", id: "egypt:decision:old", subject: { scope: "trip" as const, type: "VisitGroup", id: "egypt:visit-group:cairo" }, decision: "Decisão original", decided_at: "2025-01-01T10:00:00Z", status: "superseded" };
    const subjectGroup = base("egypt:visit-group:cairo", "base");
    expect(validateDomain(valid([subjectGroup, previous, older] as DomainRecord[]))).toEqual([]);
  });

  it("F16 treats incomplete research as legitimate when uncertainty is explicit", () => {
    const dataset = valid();
    dataset.manifest.travel_window = { flexible: true };
    expect(validateDomain(dataset).map(x => x.code)).toEqual(["trip-window-incomplete"]);
  });
});

describe("validateDomain — negative semantic cases", () => {
  it("blocks duplicate overnight allocation", () => {
    const a = { scope: "trip" as const, type: "VisitGroup", id: "egypt:visit-group:a", group_type: "base", places: [cairo], overnight_allocations: [{ date: "2027-10-01" }] };
    const b = { scope: "trip" as const, type: "VisitGroup", id: "egypt:visit-group:b", group_type: "base", places: [cairo], overnight_allocations: [{ date: "2027-10-01" }] };
    expect(validateDomain(valid([a, b] as DomainRecord[])).map(x => x.code)).toContain("duplicate-overnight-allocation");
  });

  it("blocks invalid timezone identifiers", () => {
    const day = { scope: "trip" as const, type: "DayPlan", id: "egypt:day:bad-zone", day_number: 1, timezone: "Mars/Olympus" };
    expect(validateDomain(valid([day])).map(x => x.code)).toContain("invalid-timezone");
  });

  it("blocks a transport leg arriving before it departs", () => {
    const leg = { scope: "trip" as const, type: "TransportLeg", id: "egypt:transport-leg:invalid", mode: "train", from: rec, to: cairo, departure_local: "2027-10-02T22:00:00+02:00", arrival_local: "2027-10-02T20:00:00+02:00" };
    expect(validateDomain(valid([leg])).map(x => x.code)).toContain("transport-time-order");
  });

  it("blocks a superseded decision whose history was removed", () => {
    const subjectGroup = base("egypt:visit-group:cairo", "base");
    const decision = { scope: "trip" as const, type: "Decision", id: "egypt:decision:new", subject: { scope: "trip" as const, type: "VisitGroup", id: subjectGroup.id }, decision: "Nova", decided_at: "2026-01-01T10:00:00Z", status: "active", supersedes_decision: { scope: "trip" as const, type: "Decision", id: "egypt:decision:missing" } };
    expect(validateDomain(valid([subjectGroup, decision])).map(x => x.code)).toContain("decision-history-missing");
  });

  it("keeps cost certainty independent from reservation state", () => {
    const item = { scope: "trip" as const, type: "BudgetItem", id: "egypt:budget-item:hotel", label: "Hotel", amount: 100, currency: "EGP", cost_scope: "per_night", certainty: "confirmed" };
    expect(validateDomain(valid([item]))).toEqual([]);
  });


  it("marks borderline F04 cases for contextual human review without a numeric cap", () => {
    const parent = base("egypt:visit-group:base", "base");
    const excursionRecord = { scope: "trip" as const, type: "Excursion", id: "egypt:excursion:borderline-f04", departure_base: cairo, destinations: [cairo], transport_mode: "other" } as DomainRecord;
    const trip = { ...base("egypt:visit-group:remote", "day_trip"), parent_group: { scope: "trip" as const, type: "VisitGroup", id: parent.id }, excursion_refs: [{ scope: "trip" as const, type: "Excursion", id: excursionRecord.id }], travel_hours_each_way: 4.5, exception_justification: "F04", effective_visit_hours: 4, access_difficulty: "Acesso singular e difícil", exception_review_required: true };
    expect(validateDomain(valid([parent, trip, excursionRecord])).map(x => x.code)).toContain("day-trip-f04-contextual-review");
  });


  it("blocks references whose target exists with an incompatible type", () => {
    const activity = { scope: "trip" as const, type: "Activity", id: "egypt:activity:wrong-type", place: { scope: "shared" as const, type: "City", id: "place:city:cairo" } };
    expect(validateDomain(valid([activity])).map(x => x.code)).toContain("type-mismatch");
  });

  it("blocks ambiguous duplicate shared references", () => {
    const duplicate = { ...cairo, scope: "shared" as const };
    const data = valid();
    data.sharedRecords = [...(data.sharedRecords ?? []), duplicate];
    const activity = { scope: "trip" as const, type: "Activity", id: "egypt:activity:ambiguous", place: cairo };
    data.records = [activity];
    expect(validateDomain(data).map(x => x.code)).toContain("ambiguous-reference");
  });


  it("blocks a circuit whose stage overnights do not equal its declared total", () => {
    const circuit = { ...base("egypt:visit-group:circuit", "itinerary_circuit", [cairo, rec]), overnight_count: 2, stage_refs: [{ scope: "trip" as const, type: "RouteStage", id: "egypt:route-stage:a" }] };
    const stage = { scope: "trip" as const, type: "RouteStage", id: "egypt:route-stage:a", sequence: 1, group: { scope: "trip" as const, type: "VisitGroup", id: circuit.id }, from: cairo, to: rec, overnights: 1 };
    expect(validateDomain(valid([circuit, stage])).map(x => x.code)).toContain("circuit-overnight-total");
  });

  it("blocks a transit connection whose arrival leg ends elsewhere", () => {
    const incoming = { scope: "trip" as const, type: "TransportLeg", id: "egypt:transport-leg:in", mode: "flight", from: rec, to: cairo };
    const outgoing = { scope: "trip" as const, type: "TransportLeg", id: "egypt:transport-leg:out", mode: "flight", from: rec, to: cairo };
    const connection = { scope: "trip" as const, type: "TransitConnection", id: "egypt:transit:bad", place: rec, arrival_leg: { scope: "trip" as const, type: "TransportLeg", id: incoming.id }, departure_leg: { scope: "trip" as const, type: "TransportLeg", id: outgoing.id } };
    expect(validateDomain(valid([incoming, outgoing, connection])).map(x => x.code)).toContain("transit-arrival-place-mismatch");
  });

  it("blocks an itinerary circuit without explicit stages", () => {
    const circuit = base("egypt:visit-group:empty-circuit", "itinerary_circuit", [cairo, rec]);
    expect(validateDomain(valid([circuit])).map(x => x.code)).toContain("circuit-without-stages");
  });


  it("blocks planned days outside the trip window", () => {
    const day = { scope: "trip" as const, type: "DayPlan", id: "egypt:day:outside", day_number: 17, local_date: "2027-10-17" };
    expect(validateDomain(valid([day])).map(x => x.code)).toContain("day-after-trip-window");
  });

  it("blocks current evidence whose reconfirmation deadline has passed", () => {
    const evidence = { scope: "trip" as const, type: "Evidence", id: "egypt:evidence:reconfirm", status: "current", reconfirm_before: "2026-01-01" };
    expect(validateDomain(valid([evidence]), "2026-12-26").map(x => x.code)).toContain("evidence-reconfirmation-overdue");
  });

  it("blocks cycles in decision supersession history", () => {
    const subject = base("egypt:visit-group:cairo", "base");
    const a = { scope: "trip" as const, type: "Decision", id: "egypt:decision:a", subject: { scope: "trip" as const, type: "VisitGroup", id: subject.id }, decision: "A", decided_at: "2026-01-01T00:00:00Z", status: "active", supersedes_decision: { scope: "trip" as const, type: "Decision", id: "egypt:decision:b" } };
    const b = { scope: "trip" as const, type: "Decision", id: "egypt:decision:b", subject: { scope: "trip" as const, type: "VisitGroup", id: subject.id }, decision: "B", decided_at: "2025-01-01T00:00:00Z", status: "superseded", supersedes_decision: { scope: "trip" as const, type: "Decision", id: "egypt:decision:a" } };
    expect(validateDomain(valid([subject, a, b])).map(x => x.code)).toContain("decision-supersession-cycle");
  });

  it("warns when a transport crosses local dates without overnight classification", () => {
    const leg = { scope: "trip" as const, type: "TransportLeg", id: "egypt:transport-leg:cross-date", mode: "train", from: rec, to: cairo, departure_local: "2027-10-02T22:00:00+02:00", arrival_local: "2027-10-03T06:00:00+02:00" };
    expect(validateDomain(valid([leg])).map(x => x.code)).toContain("transport-crosses-date");
  });

  it("blocks F04 without access rationale", () => {
    const parent = base("egypt:visit-group:base", "base");
    const excursionRecord = { scope: "trip" as const, type: "Excursion", id: "egypt:excursion:f04-no-access-rationale", departure_base: cairo, destinations: [cairo], transport_mode: "other" } as DomainRecord;
    const trip = { ...base("egypt:visit-group:remote", "day_trip"), parent_group: { scope: "trip" as const, type: "VisitGroup", id: parent.id }, excursion_refs: [{ scope: "trip" as const, type: "Excursion", id: excursionRecord.id }], travel_hours_each_way: 3.5, exception_justification: "F04", effective_visit_hours: 4 };
    expect(validateDomain(valid([parent, trip, excursionRecord])).map(x => x.code)).toContain("day-trip-f04-access-justification");
  });
  it("blocks unresolved references declared by shared records", () => {
    const data = valid();
    data.sharedRecords = [
      ...(data.sharedRecords ?? []),
      {
        scope: "shared" as const,
        type: "Place",
        id: "place:city:giza",
        parent: { scope: "shared" as const, type: "Place", id: "place:city:missing" },
      },
    ];
    expect(validateDomain(data).map(x => x.code)).toContain("missing-reference");
  });

  it("blocks type-incompatible references declared by shared records", () => {
    const data = valid();
    data.sharedRecords = [
      ...(data.sharedRecords ?? []),
      {
        scope: "shared" as const,
        type: "Place",
        id: "place:region:giza",
        parent: { scope: "shared" as const, type: "Region", id: "place:city:cairo" },
      },
    ];
    expect(validateDomain(data).map(x => x.code)).toContain("type-mismatch");
  });

});


describe("validateDomain — approved Egypt cross-record contracts", () => {
  const typed = (type: DomainRecordType, id: string, scope: "shared" | "trip" = "trip") => ({ scope, type, id });

  it("blocks editorial content whose subject type is incompatible with its family", () => {
    const editorial = { scope: "trip" as const, type: "FoodEditorial", id: "egypt:editorial:food", subject_refs: [typed("Restaurant", "egypt:restaurant:koshari")] };
    expect(validateDomain(valid([editorial])).map(x => x.code)).toContain("editorial-subject-type");
  });

  it("allows FoodEditorial to reference a city Place but still requires FoodExperience", () => {
    const food = typed("FoodExperience", "egypt:food:koshari");
    const city = { scope: "shared" as const, type: "Place", id: "place:city:cairo" };
    const editorial = { scope: "trip" as const, type: "FoodEditorial", id: "egypt:editorial:koshari", subject_refs: [food, city] };
    expect(validateDomain(valid([editorial])).map(x => x.code)).not.toContain("editorial-subject-type");
    expect(validateDomain(valid([{ ...editorial, subject_refs: [city] }])).map(x => x.code)).toContain("editorial-food-experience-required");
  });

  it("leaves canonical-field duplication to the editorial JSON Schema contract", () => {
    const food = { scope: "trip" as const, type: "FoodExperience", id: "egypt:food:koshari", name: "Koshari", category: "dish", ingredients: ["arroz", "lentilha"], allergens: ["glúten"], meal_period: "lunch" };
    const editorial = { scope: "trip" as const, type: "FoodEditorial", id: "egypt:editorial:koshari", subject_refs: [typed("FoodExperience", food.id)], sections: { context: "Contexto cultural do prato." } };
    expect(validateDomain(valid([food, editorial])).map(x => x.code)).not.toContain("editorial-duplicate-facts");
  });

  it("blocks editorial classifications outside the family vocabulary", () => {
    const editorial = { scope: "trip" as const, type: "StayEditorial", id: "egypt:editorial:stay", subject_refs: [typed("Stay", "egypt:stay:cairo")], classification: "must_see" };
    const stay = { scope: "trip" as const, type: "Stay", id: "egypt:stay:cairo", name: "Hotel", place: cairo, stay_type: "hotel" };
    expect(validateDomain(valid([stay, editorial])).map(x => x.code)).toContain("editorial-classification-valid");
  });

  it("blocks inverted budget ranges and non-ISO currency codes", () => {
    const item = { scope: "trip" as const, type: "BudgetItem", id: "egypt:budget:invalid", label: "Ingresso", amount_min: 30, amount_max: 20, currency: "XXX", cost_scope: "per_person", certainty: "estimate" };
    const codes = validateDomain(valid([item])).map(x => x.code);
    expect(codes).toEqual(expect.arrayContaining(["budget-range-order", "budget-currency-valid"]));
  });

  it("accepts a valid ISO currency and exact amount range", () => {
    const item = { scope: "trip" as const, type: "BudgetItem", id: "egypt:budget:valid", label: "Ingresso", amount_min: 20, amount_max: 20, currency: "EGP", cost_scope: "per_person", certainty: "estimate" };
    expect(validateDomain(valid([item]))).toEqual([]);
  });


  it("blocks a quantity without a recognized cost scope", () => {
    const item = { scope: "trip" as const, type: "BudgetItem", id: "egypt:budget:scope", label: "Ingresso", amount_min: 20, amount_max: 20, currency: "EGP", cost_scope: "unknown", quantity: 2, certainty: "estimate" };
    expect(validateDomain(valid([item])).map(x => x.code)).toContain("budget-quantity-scope");
  });

  it("blocks official emergency contacts supported by expired evidence", () => {
    const evidence = { scope: "trip" as const, type: "Evidence", id: "egypt:evidence:ambulance", claim: "Contato oficial", status: "expired", sources: ["https://example.org"] };
    const contact = { scope: "trip" as const, type: "EmergencyContact", id: "egypt:emergency:ambulance", contact_kind: "official", source_refs: [typed("Evidence", evidence.id)], verification_date: "2026-12-20" };
    expect(validateDomain(valid([evidence, contact]), "2026-12-26").map(x => x.code)).toContain("emergency-expired-source");
  });

  it("requires an excursion departure Place to belong to a declared base", () => {
    const excursion = { scope: "trip" as const, type: "Excursion", id: "egypt:excursion:giza", departure_base: cairo, destinations: [cairo], transport_mode: "bus" };
    expect(validateDomain(valid([excursion])).map(x => x.code)).toContain("excursion-base-membership");
  });

  it("blocks duplicate destinations in an excursion", () => {
    const baseGroup = base("egypt:visit-group:cairo-base", "base");
    const excursion = { scope: "trip" as const, type: "Excursion", id: "egypt:excursion:repeat", departure_base: cairo, destinations: [cairo, cairo], transport_mode: "bus" };
    expect(validateDomain(valid([baseGroup, excursion])).map(x => x.code)).toContain("excursion-destination-duplicate");
  });

  it("preserves the approved Abu Simbel excursion from Aswan with F04 and no overnight", () => {
    const aswan = { scope: "shared" as const, type: "Place", id: "place:city:aswan" };
    const abuSimbel = { scope: "shared" as const, type: "Place", id: "place:site:abu-simbel" };
    const data = valid([base("egypt:visit-group:aswan-base", "base", [aswan]), {
      scope: "trip", type: "Excursion", id: "egypt:excursion:abu-simbel", title: "Abu Simbel",
      departure_base: aswan, destinations: [abuSimbel], transport_mode: "bus",
      travel_hours_each_way: 3.5, effective_visit_hours: 4, exception_code: "F04",
      exception_justification: "Exceção previamente aprovada.", overnight_count: 0,
    } as DomainRecord]);
    data.sharedRecords = [...(data.sharedRecords ?? []), aswan, abuSimbel];
    expect(validateDomain(data)).toEqual([]);
  });

  it("blocks duplicate or descending DayPlan entry sequences", () => {
    const activity = { scope: "trip" as const, type: "Activity", id: "egypt:activity:one" };
    const transport = { scope: "trip" as const, type: "TransportLeg", id: "egypt:transport:one" };
    const day = { scope: "trip" as const, type: "DayPlan", id: "egypt:day:ordered", day_number: 1, entries: [
      { sequence: 2, item_ref: typed("Activity", activity.id) },
      { sequence: 1, item_ref: typed("TransportLeg", transport.id) },
    ] };
    const codes = validateDomain(valid([activity, transport, day])).map(x => x.code);
    expect(codes).toContain("day-entry-order");
  });

  it("warns when Activity.notes repeats its DayPlan summary", () => {
    const activity = { scope: "trip" as const, type: "Activity", id: "egypt:activity:summary-copy", notes: "Resumo do dia. Informação repetida." };
    const day = { scope: "trip" as const, type: "DayPlan", id: "egypt:day:summary-copy", day_number: 1, summary: "Resumo do dia.", entries: [
      { sequence: 1, item_ref: typed("Activity", activity.id) },
    ] };
    expect(validateDomain(valid([activity, day])).map(issue => issue.code)).toContain("activity-notes-repeat-day-summary");
  });

  it("allows Activity.notes to contain only information specific to the activity", () => {
    const activity = { scope: "trip" as const, type: "Activity", id: "egypt:activity:specific-note", notes: "Modalidade indicada: voo internacional." };
    const day = { scope: "trip" as const, type: "DayPlan", id: "egypt:day:specific-note", day_number: 1, summary: "Saída de Recife (REC).", entries: [
      { sequence: 1, item_ref: typed("Activity", activity.id) },
    ] };
    expect(validateDomain(valid([activity, day])).map(issue => issue.code)).not.toContain("activity-notes-repeat-day-summary");
  });

  it("blocks a DayPlan overnight Place that conflicts with an explicit allocation", () => {
    const owner = { ...base("egypt:visit-group:overnight", "base"), overnight_allocations: [{ date: "2027-10-04", place: cairo }] };
    const day = { scope: "trip" as const, type: "DayPlan", id: "egypt:day:overnight", day_number: 1, local_date: "2027-10-04", overnight_place: rec };
    expect(validateDomain(valid([owner, day])).map(x => x.code)).toContain("day-plan-overnight-consistency");
  });

  it("requires trip-level MediaUsage without subject to be referenced by the manifest", () => {
    const asset = { scope: "trip" as const, type: "MediaAsset", id: "egypt:media-asset:hero", uri: "/hero.webp", media_type: "image" };
    const usage = { scope: "trip" as const, type: "MediaUsage", id: "egypt:media-usage:hero", asset: typed("MediaAsset", asset.id), role: "hero" };
    expect(validateDomain(valid([asset, usage])).map(x => x.code)).toContain("trip-media-subject");
  });

  it("blocks public media without verified license, credit and source", () => {
    const asset = { scope: "trip" as const, type: "MediaAsset", id: "egypt:media-asset:public", uri: "/public.webp", media_type: "image" };
    const usage = { scope: "trip" as const, type: "MediaUsage", id: "egypt:media-usage:public", asset: typed("MediaAsset", asset.id), role: "hero", visibility: "public" };
    const data = valid([asset, usage]);
    data.manifest.site_visibility = "public";
    data.manifest.media_refs = [typed("MediaUsage", usage.id)];
    expect(validateDomain(data).map(x => x.code)).toContain("media-license-publication");
  });

  it("accepts public trip media when manifest, license, credit and source are explicit", () => {
    const asset = { scope: "trip" as const, type: "MediaAsset", id: "egypt:media-asset:public", uri: "/public.webp", media_type: "image", license: "CC BY 4.0", credit: "Fotógrafo", source_uri: "https://example.org/photo" };
    const usage = { scope: "trip" as const, type: "MediaUsage", id: "egypt:media-usage:public", asset: typed("MediaAsset", asset.id), role: "hero", visibility: "public" };
    const data = valid([asset, usage]);
    data.manifest.site_visibility = "public";
    data.manifest.media_refs = [typed("MediaUsage", usage.id)];
    expect(validateDomain(data)).toEqual([]);
  });
  it("validates TripBudgetSummary scope and explicit quantities without inventing an aggregate", () => {
    const item = { scope:"trip" as const, type:"BudgetItem", id:"egypt:budget:ticket", label:"Ingresso", amount_min:100, amount_max:120, currency:"EGP", cost_scope:"per_person", quantity:2, certainty:"estimate" };
    const summary = { scope:"trip" as const, type:"TripBudgetSummary", id:"egypt:budget-summary:main", party_size:2, duration_days:16, duration_nights:13, base_currency:"BRL", status:"incomplete", contingency_percent:10, included_item_refs:[typed("BudgetItem",item.id)], optional_item_refs:[], missing_categories:["international_airfare"] };
    expect(validateDomain(valid([item,summary]))).toEqual([]);
    const invalid = {...summary, optional_item_refs:[typed("BudgetItem",item.id)]};
    expect(validateDomain(valid([item,invalid])).map(issue=>issue.code)).toContain("budget-summary-overlapping-reference");
    const missingQuantity = {...item,quantity:undefined};
    expect(validateDomain(valid([missingQuantity,summary])).map(issue=>issue.code)).toContain("budget-summary-quantity-required");
    const optionalMissingQuantity = {...summary, included_item_refs:[], optional_item_refs:[typed("BudgetItem",item.id)]};
    expect(validateDomain(valid([missingQuantity,optionalMissingQuantity])).map(issue=>issue.code)).toContain("budget-summary-optional-quantity-required");
  });

  it("blocks a long excursion without F04 and an F04 excursion with insufficient visit time", () => {
    const baseGroup = base("egypt:visit-group:cairo-base", "base");
    const withoutF04 = { scope: "trip" as const, type: "Excursion", id: "egypt:excursion:long", departure_base: cairo, destinations: [cairo], transport_mode: "bus", travel_hours_each_way: 3.5, exception_justification: "Justificativa", effective_visit_hours: 4 };
    const shortVisit = { scope: "trip" as const, type: "Excursion", id: "egypt:excursion:short-visit", departure_base: cairo, destinations: [cairo], transport_mode: "bus", travel_hours_each_way: 3.5, exception_code: "F04", exception_justification: "Justificativa", effective_visit_hours: 2 };
    const codes = validateDomain(valid([baseGroup, withoutF04, shortVisit])).map(x => x.code);
    expect(codes).toContain("excursion-long-duration-exception");
    expect(codes).toContain("excursion-f04-insufficient-visit");
  });

  it("rejects entity-specific MediaUsage from the trip-level manifest", () => {
    const asset = { scope: "trip" as const, type: "MediaAsset", id: "egypt:media-asset:subject", uri: "/subject.webp", media_type: "image" };
    const usage = { scope: "trip" as const, type: "MediaUsage", id: "egypt:media-usage:subject", asset: typed("MediaAsset", asset.id), subject: cairo, role: "gallery" };
    const data = valid([asset, usage]);
    data.manifest.media_refs = [typed("MediaUsage", usage.id)];
    expect(validateDomain(data).map(x => x.code)).toContain("trip-media-subject");
  });

  it("does not treat bracketed media placeholders as verified publication metadata", () => {
    const asset = { scope: "trip" as const, type: "MediaAsset", id: "egypt:media-asset:placeholder", uri: "/placeholder.webp", media_type: "image", license: "[licença verificada]", credit: "[crédito]", source_uri: "[origem]" };
    const usage = { scope: "trip" as const, type: "MediaUsage", id: "egypt:media-usage:placeholder", asset: typed("MediaAsset", asset.id), role: "hero", visibility: "public" };
    const data = valid([asset, usage]);
    data.manifest.site_visibility = "public";
    data.manifest.media_refs = [typed("MediaUsage", usage.id)];
    expect(validateDomain(data).map(x => x.code)).toContain("media-license-publication");
  });

});
