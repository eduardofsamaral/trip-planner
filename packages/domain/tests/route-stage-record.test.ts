import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import {
  isRouteStageRecord,
  type RouteStageRecord,
} from "../src/route-stage-record.js";

const routeStage: RouteStageRecord = {
  scope: "trip",
  type: "RouteStage",
  id: "trip:route-stage:atlas-01",
  sequence: 1,
  from: { scope: "shared", type: "Place", id: "place:city:marrakech" },
  to: { scope: "shared", type: "Place", id: "place:city:ait-ben-haddou" },
  transport: { scope: "trip", type: "TransportLeg", id: "trip:transport-leg:atlas-01" },
  overnights: 0,
  group: { scope: "trip", type: "VisitGroup", id: "trip:visit-group:atlas" },
  overnight_allocations: [{ date: "2027-10-12" }],
};

describe("RouteStage discriminated domain contract", () => {
  it("keeps required and optional properties aligned with the family JSON Schema", () => {
    const schema = JSON.parse(
      readFileSync(new URL("../schemas/domain/route-stage.schema.json", import.meta.url), "utf8"),
    ) as { required: string[]; properties: Record<string, unknown> };
    expect(["id", "type", "sequence", "from", "to"].sort()).toEqual([...schema.required].sort());
    expect([
      "id", "type", "sequence", "from", "to", "transport",
      "overnights", "notes", "group", "overnight_allocations",
    ].sort()).toEqual(Object.keys(schema.properties).sort());
  });

  it("accepts a schema-shaped route stage with explicit circuit references and overnight allocations", () => {
    expect(routeStage.type).toBe("RouteStage");
    expect(routeStage.sequence).toBe(1);
    expect(routeStage.from.type).toBe("Place");
    expect(routeStage.to.type).toBe("Place");
    expect(routeStage.overnight_allocations?.[0]?.date).toBe("2027-10-12");
  });

  it("rejects undeclared properties at compile time", () => {
    // @ts-expect-error RouteStage is closed to properties outside its JSON Schema.
    const unexpectedField: RouteStageRecord = { ...routeStage, unexpected_field: true };
    expect(unexpectedField.type).toBe("RouteStage");
  });

  it("narrows only RouteStage records", () => {
    expect(isRouteStageRecord(routeStage)).toBe(true);
    expect(isRouteStageRecord({
      scope: "trip",
      type: "VisitGroup",
      id: "trip:visit-group:not-a-stage",
    })).toBe(false);
  });
});
