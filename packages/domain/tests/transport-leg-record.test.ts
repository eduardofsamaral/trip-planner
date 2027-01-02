import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import {
  isTransportLegRecord,
  type TransportLegRecord,
} from "../src/transport-leg-record.js";

const from = { scope: "shared" as const, type: "Place" as const, id: "place:city:aswan" };
const to = { scope: "shared" as const, type: "Place" as const, id: "place:city:luxor" };
const evidence = { scope: "trip" as const, type: "Evidence" as const, id: "trip:evidence:transport" };

const minimalLeg: TransportLegRecord = {
  scope: "trip",
  type: "TransportLeg",
  id: "trip:transport-leg:minimal",
  mode: "train",
  from,
  to,
};

const detailedLeg: TransportLegRecord = {
  scope: "trip",
  type: "TransportLeg",
  id: "trip:transport-leg:aswan-luxor",
  mode: "transfer",
  from,
  to,
  operator: "Operador de referência",
  segment_duration_minutes: 210,
  door_to_door_duration_minutes: 255,
  distance_km: 225,
  distance_basis: "road",
  duration_with_stops_min_minutes: 300,
  duration_with_stops_max_minutes: 360,
  intermediate_stops: [
    { name: "Kom Ombo", purpose: "Visita durante o trajeto", sequence: 1 },
    { name: "Edfu", purpose: "Visita durante o trajeto", sequence: 2 },
  ],
  certainty: "suggestion",
  evidence_refs: [evidence],
  booking_status: "not_booked",
  pickup: "Hospedagem em Aswan",
  dropoff: "Hospedagem em Luxor",
  luggage_policy: "A confirmar com o operador",
  confirmation_checklist: ["Confirmar veículo", "Confirmar duração das paradas"],
};

describe("TransportLeg typed domain contract", () => {
  it("keeps required and optional properties aligned with the family JSON Schema", () => {
    const schema = JSON.parse(
      readFileSync(new URL("../schemas/domain/transport-leg.schema.json", import.meta.url), "utf8"),
    ) as { required: string[]; properties: Record<string, unknown> };

    expect(["id", "type", "mode", "from", "to"].sort()).toEqual([...schema.required].sort());
    expect([
      "id",
      "type",
      "mode",
      "from",
      "to",
      "departure_local",
      "arrival_local",
      "duration_minutes",
      "duration_scope",
      "distance_km",
      "operator",
      "cost",
      "certainty",
      "notes",
      "overnight",
      "shared_by",
      "segment_duration_minutes",
      "door_to_door_duration_minutes",
      "operational_alert",
      "evidence_refs",
      "distance_basis",
      "intermediate_stops",
      "duration_with_stops_min_minutes",
      "duration_with_stops_max_minutes",
      "booking_status",
      "pickup",
      "dropoff",
      "luggage_policy",
      "confirmation_checklist",
    ].sort()).toEqual(Object.keys(schema.properties).sort());
  });

  it("supports minimal route links and fully evidenced operational legs", () => {
    expect(minimalLeg.mode).toBe("train");
    expect(detailedLeg.mode).toBe("transfer");
    expect(detailedLeg.evidence_refs).toHaveLength(1);
    expect(detailedLeg.intermediate_stops).toHaveLength(2);
  });

  it("rejects properties outside the closed JSON Schema contract at compile time", () => {
    // @ts-expect-error TransportLeg does not declare arbitrary additional properties.
    const unexpectedField: TransportLegRecord = { ...minimalLeg, unexpected_field: true };
    expect(unexpectedField.type).toBe("TransportLeg");
  });

  it("narrows only TransportLeg records", () => {
    expect(isTransportLegRecord(minimalLeg)).toBe(true);
    expect(isTransportLegRecord(detailedLeg)).toBe(true);
    expect(isTransportLegRecord({
      scope: "trip",
      type: "RouteStage",
      id: "trip:route-stage:not-a-leg",
    })).toBe(false);
  });

  it("requires paired legacy duration, distance basis and stop-duration bounds at compile time", () => {
    const validLegacy: TransportLegRecord = {
      scope: "trip",
      type: "TransportLeg",
      id: "trip:transport-leg:legacy-duration",
      mode: "train",
      from,
      to,
      duration_scope: "segment",
      duration_minutes: 180,
      certainty: "estimate",
      evidence_refs: [evidence],
    };
    expect(validLegacy.duration_minutes).toBe(180);

    // @ts-expect-error duration_scope requires duration_minutes.
    const invalidLegacy: TransportLegRecord = { scope: "trip", type: "TransportLeg", id: "bad:legacy", mode: "train", from, to, duration_scope: "segment" };
    // @ts-expect-error distance_km and distance_basis must be supplied together.
    const invalidDistance: TransportLegRecord = { scope: "trip", type: "TransportLeg", id: "bad:distance", mode: "car", from, to, distance_km: 10 };
    // @ts-expect-error stop duration bounds must be supplied together.
    const invalidStops: TransportLegRecord = { scope: "trip", type: "TransportLeg", id: "bad:stops", mode: "car", from, to, duration_with_stops_min_minutes: 20 };
    expect([invalidLegacy, invalidDistance, invalidStops]).toHaveLength(3);
  });
});
