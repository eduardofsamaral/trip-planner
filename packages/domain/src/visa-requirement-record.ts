import type { IndexedRecord, ReferenceScope, TypedReference } from "./references.js";

export type VisaRequirementState = "required" | "exempt" | "conditional" | "unconfirmed";
export type VisaType = "visa" | "e_visa" | "visa_on_arrival" | "visa_free" | "transit_visa" | "other";
export type VisaEntryCount = "single" | "multiple" | "not_applicable" | "unconfirmed";
export type VisaApplicationModality = "online" | "consulate" | "visa_centre" | "on_arrival" | "not_applicable" | "unconfirmed";
export type VisaProcessingStatus = "confirmed" | "estimate" | "unconfirmed";

export interface VisaNationality {
  country_code: string;
  label: string;
}

export interface VisaApplication {
  modality?: VisaApplicationModality;
  url?: string;
  label?: string;
}

export interface VisaCost {
  amount: number;
  currency: string;
  unit: string;
  basis?: string;
}

export interface VisaProcessingTime {
  minimum_days?: number;
  maximum_days?: number;
  note?: string;
  status?: VisaProcessingStatus;
}

export interface VisaValidity {
  valid_for?: string;
  maximum_stay?: string;
  passport_validity?: string;
  stay?: string;
}

export interface VisaConnectionRule {
  country: string;
  requirement_state: VisaRequirementState;
  note?: string;
  evidence_refs?: TypedReference[];
}

interface VisaRequirementBase extends IndexedRecord {
  scope: ReferenceScope;
  type: "VisaRequirement";
  destination: TypedReference;
  nationality: VisaNationality;
  purpose: string;
  eligibility?: string;
  application: VisaApplication;
  cost?: VisaCost;
  processing_time?: VisaProcessingTime;
  validity?: VisaValidity;
  documents?: string[];
  evidence_refs: [TypedReference & { type: "Evidence" }, ...(TypedReference & { type: "Evidence" })[]];
  verification_date: string;
  reconfirmation: string;
  connection_rules?: VisaConnectionRule[];
}

export type VisaRequirementRecord =
  | (VisaRequirementBase & {
      requirement_state: "exempt";
      visa_type: "visa_free";
      entry_count: "not_applicable";
    })
  | (VisaRequirementBase & {
      requirement_state: Exclude<VisaRequirementState, "exempt">;
      visa_type: VisaType;
      entry_count: VisaEntryCount;
    });

export const visaRequirementStates: readonly VisaRequirementState[] = [
  "required", "exempt", "conditional", "unconfirmed",
];
export const visaTypes: readonly VisaType[] = [
  "visa", "e_visa", "visa_on_arrival", "visa_free", "transit_visa", "other",
];
export const visaEntryCounts: readonly VisaEntryCount[] = [
  "single", "multiple", "not_applicable", "unconfirmed",
];
export const visaApplicationModalities: readonly VisaApplicationModality[] = [
  "online", "consulate", "visa_centre", "on_arrival", "not_applicable", "unconfirmed",
];

/** Narrows a record already accepted by its family JSON Schema. */
export function isVisaRequirementRecord(
  record: IndexedRecord,
): record is VisaRequirementRecord {
  return record.type === "VisaRequirement";
}
