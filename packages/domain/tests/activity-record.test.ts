import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import {
  activityMobilityModes,
  activityTypes,
  isActivityRecord,
  type ActivityRecord,
} from "../src/activity-record.js";

const activity: ActivityRecord = {
  scope: "trip",
  type: "Activity",
  id: "trip:activity:giza-plateau",
  title: "Visita ao Planalto de Gizé",
  activity_type: "attraction",
  mobility_modes: ["walk", "transfer"],
  place: { scope: "shared", type: "Place", id: "place:attraction:giza-plateau" },
  start_local: "08:00",
  end_local: "12:00",
  timezone: "Africa/Cairo",
  duration_minutes: 240,
  certainty: "suggestion",
  notes: "Percurso a confirmar conforme clima e operação local.",
  crosses_midnight: false,
};

describe("Activity typed domain contract", () => {
  it("keeps required fields and properties aligned with the family JSON Schema", () => {
    const schema = JSON.parse(
      readFileSync(new URL("../schemas/domain/activity.schema.json", import.meta.url), "utf8"),
    ) as { required: string[]; properties: Record<string, unknown> };

    expect(["id", "type", "title", "activity_type"].sort()).toEqual([...schema.required].sort());
    expect([
      "id",
      "type",
      "title",
      "activity_type",
      "mobility_modes",
      "place",
      "start_local",
      "end_local",
      "timezone",
      "duration_minutes",
      "certainty",
      "notes",
      "crosses_midnight",
    ].sort()).toEqual(Object.keys(schema.properties).sort());
  });

  it("keeps activity and mobility vocabularies aligned with the schema", () => {
    const schema = JSON.parse(
      readFileSync(new URL("../schemas/domain/activity.schema.json", import.meta.url), "utf8"),
    ) as { properties: Record<string, { enum?: string[]; items?: { enum?: string[] } }> };
    expect(activityTypes).toEqual(schema.properties.activity_type.enum);
    expect(activityMobilityModes).toEqual(schema.properties.mobility_modes.items?.enum);
  });

  it("narrows only Activity records and preserves optional schedule details", () => {
    expect(isActivityRecord(activity)).toBe(true);
    expect(activity.duration_minutes).toBe(240);
    expect(isActivityRecord({
      scope: "trip",
      type: "DayPlan",
      id: "trip:day-plan:one",
    })).toBe(false);
  });
});
