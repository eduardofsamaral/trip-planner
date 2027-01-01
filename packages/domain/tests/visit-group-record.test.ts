import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import {
  isVisitGroupRecord,
  visitGroupTypes,
  type VisitGroupRecord,
} from "../src/visit-group-record.js";

const baseGroup: VisitGroupRecord = {
  scope: "trip",
  type: "VisitGroup",
  id: "trip:visit-group:cairo",
  group_type: "base",
  title: "Cairo",
  places: [{ scope: "shared", type: "Place", id: "place:city:cairo" }],
};

const dayTrip: VisitGroupRecord = {
  scope: "trip",
  type: "VisitGroup",
  id: "trip:visit-group:giza-day-trip",
  group_type: "day_trip",
  title: "Gizé",
  places: [{ scope: "shared", type: "Place", id: "place:site:giza" }],
  parent_group: { scope: "trip", type: "VisitGroup", id: baseGroup.id },
  excursion_refs: [{ scope: "trip", type: "Excursion", id: "trip:excursion:giza" }],
};

describe("VisitGroup discriminated domain contract", () => {
  it("keeps the TypeScript group vocabulary identical to the JSON Schema enum", () => {
    const schema = JSON.parse(
      readFileSync(new URL("../schemas/domain/visit-group.schema.json", import.meta.url), "utf8"),
    ) as { properties: { group_type: { enum: string[] } } };
    expect([...visitGroupTypes].sort()).toEqual([...schema.properties.group_type.enum].sort());
  });

  it("represents base and day-trip variants with their required discriminants", () => {
    expect(baseGroup.group_type).toBe("base");
    expect(dayTrip.group_type).toBe("day_trip");
    if (dayTrip.group_type === "day_trip") {
      expect(dayTrip.excursion_refs).toHaveLength(1);
      expect(dayTrip.excursion_refs[0].type).toBe("Excursion");
    }
  });

  it("narrows only records with a recognized VisitGroup discriminant", () => {
    expect(isVisitGroupRecord(baseGroup)).toBe(true);
    expect(isVisitGroupRecord(dayTrip)).toBe(true);
    expect(isVisitGroupRecord({
      scope: "trip",
      type: "VisitGroup",
      id: "trip:visit-group:unknown",
      group_type: "unknown",
    })).toBe(false);
    expect(isVisitGroupRecord({
      scope: "trip",
      type: "Place",
      id: "trip:place:not-a-group",
    })).toBe(false);
  });
});
