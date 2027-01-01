import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import {
  dayPlanKinds,
  isDayPlanRecord,
  type DayPlanRecord,
} from "../src/day-plan-record.js";

const dayPlan: DayPlanRecord = {
  scope: "trip",
  type: "DayPlan",
  id: "trip:day-plan:cairo-01",
  day_number: 1,
  local_date: "2027-10-12",
  timezone: "Africa/Cairo",
  base_ref: { scope: "shared", type: "Place", id: "place:city:cairo" },
  kind: "base",
  title: "Chegada ao Cairo",
  summary: "Chegada e adaptação ao fuso local.",
  entries: [
    {
      sequence: 1,
      item_ref: { scope: "trip", type: "Activity", id: "trip:activity:arrival" },
      window_start_local: "14:00:00",
      window_end_local: "15:00:00",
    },
    {
      sequence: 2,
      item_ref: { scope: "trip", type: "TransportLeg", id: "trip:transport-leg:hotel" },
    },
    {
      sequence: 3,
      item_ref: { scope: "trip", type: "Excursion", id: "trip:excursion:old-cairo" },
    },
  ],
  overnight_place: { scope: "shared", type: "Place", id: "place:city:cairo" },
  is_rest_day: false,
  crosses_midnight: false,
};

describe("DayPlan typed domain contract", () => {
  it("keeps required fields and properties aligned with the family JSON Schema", () => {
    const schema = JSON.parse(
      readFileSync(new URL("../schemas/domain/day-plan.schema.json", import.meta.url), "utf8"),
    ) as { required: string[]; properties: Record<string, unknown> };

    expect(["id", "type", "day_number", "entries"].sort()).toEqual([...schema.required].sort());
    expect([
      "id", "type", "day_number", "local_date", "timezone", "base_ref", "kind",
      "title", "summary", "entries", "overnight_place", "is_rest_day", "notes",
      "crosses_midnight",
    ].sort()).toEqual(Object.keys(schema.properties).sort());
  });

  it("keeps DayPlan kinds and timeline reference families aligned with the schema", () => {
    const schema = JSON.parse(
      readFileSync(new URL("../schemas/domain/day-plan.schema.json", import.meta.url), "utf8"),
    ) as {
      properties: {
        kind: { enum: string[] };
        entries: { items: { properties: { item_ref: { oneOf: Array<{ properties: { type: { const: string } } }> } } } };
      };
    };
    expect(dayPlanKinds).toEqual(schema.properties.kind.enum);
    expect(dayPlan.entries.map((entry) => entry.item_ref.type)).toEqual([
      "Activity", "TransportLeg", "Excursion",
    ]);
    expect(schema.properties.entries.items.properties.item_ref.oneOf.map((item) => item.properties.type.const)).toEqual([
      "Activity", "TransportLeg", "Excursion",
    ]);
  });

  it("narrows only DayPlan records and preserves the single ordered entries collection", () => {
    expect(isDayPlanRecord(dayPlan)).toBe(true);
    expect(dayPlan.entries.map((entry) => entry.sequence)).toEqual([1, 2, 3]);
    expect(isDayPlanRecord({
      scope: "trip",
      type: "Activity",
      id: "trip:activity:not-a-day",
    })).toBe(false);
  });
});
