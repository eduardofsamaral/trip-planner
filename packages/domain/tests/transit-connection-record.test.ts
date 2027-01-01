import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import {
  isTransitConnectionRecord,
  type TransitConnectionRecord,
} from "../src/transit-connection-record.js";

const connection: TransitConnectionRecord = {
  scope: "trip",
  type: "TransitConnection",
  id: "trip:transit-connection:airport-change",
  place: { scope: "shared", type: "Place", id: "place:airport:doha" },
  arrival_leg: { scope: "trip", type: "TransportLeg", id: "trip:transport-leg:arrival" },
  departure_leg: { scope: "trip", type: "TransportLeg", id: "trip:transport-leg:departure" },
  overnight: false,
  connection_minutes: 165,
  notes: "Conexão com troca de terminal a confirmar.",
};

describe("TransitConnection typed domain contract", () => {
  it("keeps required fields and properties aligned with the family JSON Schema", () => {
    const schema = JSON.parse(
      readFileSync(new URL("../schemas/domain/transit-connection.schema.json", import.meta.url), "utf8"),
    ) as { required: string[]; properties: Record<string, unknown> };

    expect(["id", "type", "place", "arrival_leg", "departure_leg"].sort())
      .toEqual([...schema.required].sort());
    expect([
      "id", "type", "place", "arrival_leg", "departure_leg",
      "overnight", "connection_minutes", "notes",
    ].sort()).toEqual(Object.keys(schema.properties).sort());
  });

  it("preserves generic typed references and optional connection details", () => {
    expect(connection.place.type).toBe("Place");
    expect(connection.arrival_leg.type).toBe("TransportLeg");
    expect(connection.departure_leg.type).toBe("TransportLeg");
    expect(connection.connection_minutes).toBe(165);
    expect(connection.overnight).toBe(false);
  });

  it("narrows only TransitConnection records", () => {
    expect(isTransitConnectionRecord(connection)).toBe(true);
    expect(isTransitConnectionRecord({
      scope: "trip",
      type: "TransportLeg",
      id: "trip:transport-leg:not-a-connection",
    })).toBe(false);
  });
});
