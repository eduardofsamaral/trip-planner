import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import {
  isVisaRequirementRecord,
  visaApplicationModalities,
  visaEntryCounts,
  visaRequirementStates,
  visaTypes,
  type VisaRequirementRecord,
} from "../src/visa-requirement-record.js";

const evidenceRef = {
  scope: "trip" as const,
  type: "Evidence" as const,
  id: "trip:evidence:official-entry-guidance",
};

const requiredVisa: VisaRequirementRecord = {
  scope: "trip",
  type: "VisaRequirement",
  id: "trip:visa-requirement:destination",
  destination: { scope: "shared", type: "Place", id: "place:country:destination" },
  nationality: { country_code: "BR", label: "Brasileira" },
  requirement_state: "required",
  visa_type: "e_visa",
  purpose: "Turismo",
  entry_count: "single",
  application: { modality: "online", url: "https://example.gov/visa", label: "Portal oficial" },
  cost: { amount: 40, currency: "USD", unit: "por pessoa", basis: "Taxa oficial" },
  processing_time: { minimum_days: 3, maximum_days: 7, status: "estimate" },
  validity: { valid_for: "90 dias", maximum_stay: "30 dias" },
  documents: ["Passaporte válido"],
  evidence_refs: [evidenceRef],
  verification_date: "2026-12-20",
  reconfirmation: "Reconfirmar antes da compra das passagens.",
  connection_rules: [{
    country: "País de conexão",
    requirement_state: "unconfirmed",
    evidence_refs: [evidenceRef],
  }],
};

const exemptVisa: VisaRequirementRecord = {
  scope: "trip",
  type: "VisaRequirement",
  id: "trip:visa-requirement:exempt",
  destination: { scope: "shared", type: "Place", id: "place:country:destination" },
  nationality: { country_code: "BR", label: "Brasileira" },
  requirement_state: "exempt",
  visa_type: "visa_free",
  purpose: "Turismo",
  entry_count: "not_applicable",
  application: {},
  evidence_refs: [evidenceRef],
  verification_date: "2026-12-20",
  reconfirmation: "Reconfirmar antes da viagem.",
};

describe("VisaRequirement typed domain contract", () => {
  it("keeps top-level required fields and properties aligned with the family schema", () => {
    const schema = JSON.parse(
      readFileSync(new URL("../schemas/domain/visa-requirement.schema.json", import.meta.url), "utf8"),
    ) as { required: string[]; properties: Record<string, unknown> };

    expect([
      "id", "type", "destination", "nationality", "requirement_state", "visa_type", "purpose",
      "entry_count", "application", "evidence_refs", "verification_date", "reconfirmation",
    ].sort()).toEqual([...schema.required].sort());
    expect([
      "id", "type", "destination", "nationality", "requirement_state", "visa_type", "purpose",
      "entry_count", "eligibility", "application", "cost", "processing_time", "validity",
      "documents", "evidence_refs", "verification_date", "reconfirmation", "connection_rules",
    ].sort()).toEqual(Object.keys(schema.properties).sort());
  });

  it("keeps closed vocabularies aligned with the schema", () => {
    const schema = JSON.parse(
      readFileSync(new URL("../schemas/domain/visa-requirement.schema.json", import.meta.url), "utf8"),
    ) as {
      properties: {
        requirement_state: { enum: string[] };
        visa_type: { enum: string[] };
        entry_count: { enum: string[] };
        application: { properties: { modality: { enum: string[] } } };
      };
    };

    expect(visaRequirementStates).toEqual(schema.properties.requirement_state.enum);
    expect(visaTypes).toEqual(schema.properties.visa_type.enum);
    expect(visaEntryCounts).toEqual(schema.properties.entry_count.enum);
    expect(visaApplicationModalities).toEqual(schema.properties.application.properties.modality.enum);
  });

  it("models the schema's exemption conditional as a discriminated variant", () => {
    expect(exemptVisa.requirement_state).toBe("exempt");
    expect(exemptVisa.visa_type).toBe("visa_free");
    expect(exemptVisa.entry_count).toBe("not_applicable");
    // @ts-expect-error Exempt requirements must use visa_free and not_applicable.
    const invalidExemption: VisaRequirementRecord = {
      ...exemptVisa,
      visa_type: "e_visa",
    };
    expect(invalidExemption.requirement_state).toBe("exempt");
  });

  it("preserves generic destination references and non-empty Evidence references", () => {
    expect(requiredVisa.destination.type).toBe("Place");
    expect(requiredVisa.evidence_refs).toHaveLength(1);
    expect(requiredVisa.connection_rules?.[0]?.evidence_refs?.[0]?.type).toBe("Evidence");
  });

  it("narrows only VisaRequirement records", () => {
    expect(isVisaRequirementRecord(requiredVisa)).toBe(true);
    expect(isVisaRequirementRecord({
      scope: "trip",
      type: "Evidence",
      id: "trip:evidence:not-a-visa",
    })).toBe(false);
  });
});
