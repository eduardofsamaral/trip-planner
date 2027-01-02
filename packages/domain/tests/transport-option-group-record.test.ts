import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import {
  isTransportOptionGroupRecord,
  type TransportOptionGroupRecord,
} from "../src/transport-option-group-record.js";

const evidence = { scope: "trip" as const, type: "Evidence" as const, id: "trip:evidence:transport-search" };
const intercityGroup: TransportOptionGroupRecord = {
  scope: "trip",
  type: "TransportOptionGroup",
  id: "trip:transport-option-group:aswan-luxor",
  kind: "intercity",
  route_stage_ref: {
    scope: "trip",
    type: "RouteStage",
    id: "trip:route-stage:aswan-luxor",
  },
  origin: { label: "Aswan" },
  destination: { label: "Luxor" },
  comparison_date: "2026-12-01",
  evidence_refs: [evidence],
  options: [
    {
      id: "train",
      mode: "train",
      status: "reference",
      label: "Trem",
      certainty: "estimate",
      booking_status: "not_booked",
      evidence_refs: [evidence],
    },
    {
      id: "transfer",
      mode: "transfer",
      status: "alternative",
      label: "Transfer privado",
      certainty: "suggestion",
      booking_status: "not_booked",
      evidence_refs: [evidence],
    },
  ],
};

const internationalFlightGroup: TransportOptionGroupRecord = {
  scope: "trip",
  type: "TransportOptionGroup",
  id: "trip:transport-option-group:rec-cai",
  kind: "international_flight",
  direction: "outbound",
  origin: { label: "Recife", code: "REC" },
  destination: { label: "Cairo", code: "CAI" },
  comparison_date: "2026-12-01",
  evidence_refs: [evidence],
  options: [
    {
      id: "flight-a",
      mode: "flight",
      status: "reference",
      label: "Alternativa aérea A",
      certainty: "estimate",
      booking_status: "not_booked",
      evidence_refs: [evidence],
    },
    {
      id: "flight-b",
      mode: "flight",
      status: "alternative",
      label: "Alternativa aérea B",
      certainty: "estimate",
      booking_status: "not_booked",
      evidence_refs: [evidence],
    },
  ],
};

describe("TransportOptionGroup discriminated domain contract", () => {
  it("keeps required and optional properties aligned with the family JSON Schema", () => {
    const schema = JSON.parse(
      readFileSync(
        new URL("../schemas/domain/transport-option-group.schema.json", import.meta.url),
        "utf8",
      ),
    ) as { required: string[]; properties: Record<string, unknown> };
    expect([
      "id",
      "type",
      "kind",
      "origin",
      "destination",
      "comparison_date",
      "evidence_refs",
      "options",
    ].sort()).toEqual([...schema.required].sort());
    expect([
      "id",
      "type",
      "kind",
      "direction",
      "route_stage_ref",
      "origin",
      "destination",
      "comparison_date",
      "notes",
      "evidence_refs",
      "options",
      "supporting_sections",
    ].sort()).toEqual(Object.keys(schema.properties).sort());
  });

  it("rejects properties outside the closed JSON Schema contract at compile time", () => {
    // @ts-expect-error TransportOptionGroup does not declare arbitrary additional properties.
    const unexpectedField: TransportOptionGroupRecord = { ...intercityGroup, unexpected_field: true };
    expect(unexpectedField.type).toBe("TransportOptionGroup");
  });

  it("models intercity and international-flight variants with distinct requirements", () => {
    expect(intercityGroup.kind).toBe("intercity");
    if (intercityGroup.kind === "intercity") {
      expect(intercityGroup.route_stage_ref.type).toBe("RouteStage");
      expect(intercityGroup.route_stage_ref.scope).toBe("trip");
    }
    expect(internationalFlightGroup.kind).toBe("international_flight");
    if (internationalFlightGroup.kind === "international_flight") {
      expect(internationalFlightGroup.direction).toBe("outbound");
    }
  });

  it("narrows only recognized TransportOptionGroup discriminants", () => {
    expect(isTransportOptionGroupRecord(intercityGroup)).toBe(true);
    expect(isTransportOptionGroupRecord(internationalFlightGroup)).toBe(true);
    expect(isTransportOptionGroupRecord({
      scope: "trip",
      type: "TransportOptionGroup",
      id: "trip:transport-option-group:unknown",
      kind: "regional",
    })).toBe(false);
    expect(isTransportOptionGroupRecord({
      scope: "trip",
      type: "RouteStage",
      id: "trip:route-stage:not-a-transport-group",
      kind: "intercity",
    })).toBe(false);
  });
});
