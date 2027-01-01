import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import {
  excursionCertainties,
  excursionTransportModes,
  isExcursionRecord,
  type ExcursionRecord,
} from "../src/excursion-record.js";

const base = { scope: "shared" as const, type: "Place" as const, id: "place:city:marrakech" };
const destination = { scope: "shared" as const, type: "Place" as const, id: "place:city:ait-ben-haddou" };

const excursion: ExcursionRecord = {
  scope: "trip",
  type: "Excursion",
  id: "trip:excursion:ait-ben-haddou",
  title: "Ait Ben Haddou",
  departure_base: base,
  destinations: [destination],
  transport_mode: "car",
  travel_hours_each_way: 3.5,
  effective_visit_hours: 2,
  exception_code: "F04",
  exception_justification: "Visita cultural prioritária, com pernoite considerado na alternativa de percurso.",
  overnight_count: 0,
  certainty: "suggestion",
};

describe("Excursion typed domain contract", () => {
  it("keeps required fields and properties aligned with the family JSON Schema", () => {
    const schema = JSON.parse(
      readFileSync(new URL("../schemas/domain/excursion.schema.json", import.meta.url), "utf8"),
    ) as { required: string[]; properties: Record<string, unknown> };

    expect(["id", "type", "title", "departure_base", "destinations", "transport_mode"].sort())
      .toEqual([...schema.required].sort());
    expect([
      "id", "type", "title", "departure_base", "destinations", "transport_mode",
      "travel_hours_each_way", "effective_visit_hours", "exception_code",
      "exception_justification", "overnight_count", "certainty",
    ].sort()).toEqual(Object.keys(schema.properties).sort());
  });

  it("keeps transport and certainty vocabularies aligned with the schema", () => {
    const schema = JSON.parse(
      readFileSync(new URL("../schemas/domain/excursion.schema.json", import.meta.url), "utf8"),
    ) as {
      properties: {
        transport_mode: { enum: string[] };
        certainty: { enum: string[] };
      };
    };
    expect(excursionTransportModes).toEqual(schema.properties.transport_mode.enum);
    expect(excursionCertainties).toEqual(schema.properties.certainty.enum);
  });

  it("uses Place references for the departure base and ordered destinations", () => {
    expect(excursion.departure_base.type).toBe("Place");
    expect(excursion.destinations.map((item) => item.type)).toEqual(["Place"]);
    expect(excursion.travel_hours_each_way).toBeGreaterThan(3);
    expect(excursion.exception_code).toBe("F04");
    expect(isExcursionRecord(excursion)).toBe(true);
  });

  it("narrows only Excursion records", () => {
    expect(isExcursionRecord({
      scope: "trip",
      type: "Activity",
      id: "trip:activity:not-an-excursion",
    })).toBe(false);
  });
});
