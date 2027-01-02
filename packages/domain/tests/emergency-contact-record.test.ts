import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import {
  emergencyAvailabilityStatuses,
  emergencyChannelTypes,
  emergencyContactKinds,
  emergencyServiceTypes,
  isEmergencyContactRecord,
  type EmergencyContactRecord,
} from "../src/emergency-contact-record.js";

const evidenceRef = {
  scope: "trip" as const,
  type: "Evidence" as const,
  id: "trip:evidence:official-emergency-number",
};

const officialContact: EmergencyContactRecord = {
  scope: "trip",
  type: "EmergencyContact",
  id: "trip:emergency-contact:ambulance",
  service_type: "ambulance",
  name: "Serviço de emergência médica",
  contact_kind: "official",
  phone: "000",
  channels: [{ type: "phone", value: "000", purpose: "emergency" }],
  jurisdiction: "Destino",
  locality_refs: [{ scope: "shared", type: "Place", id: "place:city:capital" }],
  availability: { status: "24h", timezone: "Etc/UTC" },
  languages: ["Idioma local"],
  source_refs: [evidenceRef],
  verification_date: "2026-12-20",
  notes: "Confirmar o número antes da viagem.",
};

const informationalContact: EmergencyContactRecord = {
  scope: "trip",
  type: "EmergencyContact",
  id: "trip:emergency-contact:tourism-info",
  service_type: "other",
  name: "Informações turísticas",
  contact_kind: "informational",
  channels: [{ type: "email", value: "info@example.test" }],
  jurisdiction: "Destino",
};

describe("EmergencyContact typed domain contract", () => {
  it("keeps top-level required fields and properties aligned with the family schema", () => {
    const schema = JSON.parse(
      readFileSync(new URL("../schemas/domain/emergency-contact.schema.json", import.meta.url), "utf8"),
    ) as { required: string[]; properties: Record<string, unknown> };

    expect(["id", "type", "service_type", "name", "contact_kind", "channels", "jurisdiction"].sort())
      .toEqual([...schema.required].sort());
    expect([
      "id", "type", "service_type", "name", "contact_kind", "phone", "channels",
      "jurisdiction", "locality_refs", "availability", "languages", "source_refs",
      "verification_date", "notes",
    ].sort()).toEqual(Object.keys(schema.properties).sort());
  });

  it("keeps closed vocabularies aligned with the schema", () => {
    const schema = JSON.parse(
      readFileSync(new URL("../schemas/domain/emergency-contact.schema.json", import.meta.url), "utf8"),
    ) as {
      properties: {
        service_type: { enum: string[] };
        contact_kind: { enum: string[] };
        channels: { items: { properties: { type: { enum: string[] } } } };
        availability: { properties: { status: { enum: string[] } } };
      };
    };

    expect(emergencyServiceTypes).toEqual(schema.properties.service_type.enum);
    expect(emergencyContactKinds).toEqual(schema.properties.contact_kind.enum);
    expect(emergencyChannelTypes).toEqual(schema.properties.channels.items.properties.type.enum);
    expect(emergencyAvailabilityStatuses).toEqual(schema.properties.availability.properties.status.enum);
  });

  it("requires Evidence and verification date for official contacts", () => {
    expect(officialContact.source_refs).toHaveLength(1);
    expect(officialContact.verification_date).toBe("2026-12-20");
    // @ts-expect-error Official contacts require at least one Evidence reference.
    const missingEvidence: EmergencyContactRecord = {
      ...officialContact,
      source_refs: undefined,
    };
    // @ts-expect-error Official contacts require a verification date.
    const missingDate: EmergencyContactRecord = {
      ...officialContact,
      verification_date: undefined,
    };
    expect([missingEvidence, missingDate]).toHaveLength(2);
  });

  it("allows informational contacts without official verification metadata", () => {
    expect(informationalContact.contact_kind).toBe("informational");
    expect(informationalContact.source_refs).toBeUndefined();
    expect(informationalContact.verification_date).toBeUndefined();
  });

  it("requires at least one channel and narrows only EmergencyContact records", () => {
    expect(officialContact.channels).toHaveLength(1);
    expect(isEmergencyContactRecord(officialContact)).toBe(true);
    expect(isEmergencyContactRecord(informationalContact)).toBe(true);
    expect(isEmergencyContactRecord({
      scope: "trip",
      type: "Evidence",
      id: "trip:evidence:not-a-contact",
    })).toBe(false);
  });
});
