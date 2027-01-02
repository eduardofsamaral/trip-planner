import type { IndexedRecord, ReferenceScope, TypedReference } from "./references.js";

export type EvidenceStatus =
  | "current"
  | "needs_reconfirmation"
  | "expired"
  | "superseded"
  | "unavailable";

export type EvidenceCertainty = "fact" | "estimate" | "suggestion" | "confirmed";

export interface EvidenceRecord extends IndexedRecord {
  scope: ReferenceScope;
  type: "Evidence";
  claim: string;
  subject?: TypedReference;
  status: EvidenceStatus;
  certainty?: EvidenceCertainty;
  observed_at?: string;
  valid_until?: string;
  reconfirm_before?: string;
  sources: [string, ...string[]];
  notes?: string;
}

export const evidenceStatuses: readonly EvidenceStatus[] = [
  "current",
  "needs_reconfirmation",
  "expired",
  "superseded",
  "unavailable",
];

export const evidenceCertainties: readonly EvidenceCertainty[] = [
  "fact",
  "estimate",
  "suggestion",
  "confirmed",
];

/** Narrows a record already accepted by its family JSON Schema. */
export function isEvidenceRecord(record: IndexedRecord): record is EvidenceRecord {
  return record.type === "Evidence";
}
