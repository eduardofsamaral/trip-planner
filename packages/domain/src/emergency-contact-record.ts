import type { IndexedRecord, ReferenceScope, TypedReference } from "./references.js";

export type EmergencyServiceType =
  | "police"
  | "ambulance"
  | "fire"
  | "consulate"
  | "assistance"
  | "insurer"
  | "other";
export type EmergencyContactKind = "official" | "informational";
export type EmergencyChannelType = "phone" | "sms" | "app" | "email" | "form" | "other";
export type EmergencyAvailabilityStatus = "24h" | "scheduled" | "unknown" | "requires_verification";

export interface EmergencyContactChannel {
  type: EmergencyChannelType;
  value?: string;
  purpose?: string;
}

export interface EmergencyAvailability {
  status?: EmergencyAvailabilityStatus;
  hours_note?: string;
  timezone?: string;
}

interface EmergencyContactBase extends IndexedRecord {
  scope: ReferenceScope;
  type: "EmergencyContact";
  service_type: EmergencyServiceType;
  name: string;
  channels: [EmergencyContactChannel, ...EmergencyContactChannel[]];
  jurisdiction: string;
  phone?: string;
  locality_refs?: TypedReference[];
  availability?: EmergencyAvailability;
  languages?: string[];
  notes?: string;
}

export type EmergencyContactRecord =
  | (EmergencyContactBase & {
      contact_kind: "official";
      source_refs: [TypedReference & { type: "Evidence" }, ...(TypedReference & { type: "Evidence" })[]];
      verification_date: string;
    })
  | (EmergencyContactBase & {
      contact_kind: "informational";
      source_refs?: Array<TypedReference & { type: "Evidence" }>;
      verification_date?: string;
    });

export const emergencyServiceTypes: readonly EmergencyServiceType[] = [
  "police", "ambulance", "fire", "consulate", "assistance", "insurer", "other",
];
export const emergencyContactKinds: readonly EmergencyContactKind[] = ["official", "informational"];
export const emergencyChannelTypes: readonly EmergencyChannelType[] = [
  "phone", "sms", "app", "email", "form", "other",
];
export const emergencyAvailabilityStatuses: readonly EmergencyAvailabilityStatus[] = [
  "24h", "scheduled", "unknown", "requires_verification",
];

/** Narrows a record already accepted by its family JSON Schema. */
export function isEmergencyContactRecord(
  record: IndexedRecord,
): record is EmergencyContactRecord {
  return record.type === "EmergencyContact";
}
