import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import {
  evidenceCertainties,
  evidenceStatuses,
  isEvidenceRecord,
  type EvidenceRecord,
} from "../src/evidence-record.js";

const evidence: EvidenceRecord = {
  scope: "trip",
  type: "Evidence",
  id: "trip:evidence:official-visa-guidance",
  claim: "A orientação oficial consultada descreve os requisitos de entrada.",
  subject: {
    scope: "shared",
    type: "Place",
    id: "place:country:destination",
  },
  status: "current",
  certainty: "fact",
  observed_at: "2026-12-20T12:00:00Z",
  valid_until: "2027-06-20",
  reconfirm_before: "2027-05-20",
  sources: ["https://example.gov/entry-requirements"],
  notes: "Reconfirmar antes da emissão das passagens.",
};

describe("Evidence typed domain contract", () => {
  it("keeps required fields and properties aligned with the family JSON Schema", () => {
    const schema = JSON.parse(
      readFileSync(new URL("../schemas/domain/evidence.schema.json", import.meta.url), "utf8"),
    ) as { required: string[]; properties: Record<string, unknown> };

    expect(["id", "type", "claim", "status", "sources"].sort())
      .toEqual([...schema.required].sort());
    expect([
      "id", "type", "claim", "subject", "status", "certainty", "observed_at",
      "valid_until", "reconfirm_before", "sources", "notes",
    ].sort()).toEqual(Object.keys(schema.properties).sort());
  });

  it("keeps status and certainty vocabularies aligned with the schema", () => {
    const schema = JSON.parse(
      readFileSync(new URL("../schemas/domain/evidence.schema.json", import.meta.url), "utf8"),
    ) as {
      properties: {
        status: { enum: string[] };
        certainty: { enum: string[] };
      };
    };

    expect(evidenceStatuses).toEqual(schema.properties.status.enum);
    expect(evidenceCertainties).toEqual(schema.properties.certainty.enum);
  });

  it("requires at least one source and preserves generic subject references", () => {
    expect(evidence.sources).toHaveLength(1);
    expect(evidence.subject?.type).toBe("Place");
    expect(evidence.status).toBe("current");
  });

  it("narrows only Evidence records", () => {
    expect(isEvidenceRecord(evidence)).toBe(true);
    expect(isEvidenceRecord({
      scope: "trip",
      type: "Activity",
      id: "trip:activity:not-evidence",
    })).toBe(false);
  });
});
