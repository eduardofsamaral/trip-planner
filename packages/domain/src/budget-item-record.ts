import type { IndexedRecord, ReferenceScope, TypedReference } from "./references.js";

export type BudgetCostScope =
  | "per_person"
  | "per_group"
  | "per_night"
  | "per_day"
  | "per_item";

export type BudgetCertainty = "fact" | "estimate" | "suggestion" | "confirmed";

export type BudgetBookingStatus =
  | "not_booked"
  | "reserved"
  | "confirmed"
  | "paid"
  | "cancelled";

export interface BudgetItemRecord extends IndexedRecord {
  scope: ReferenceScope;
  type: "BudgetItem";
  label: string;
  amount_min: number;
  amount_max: number;
  currency: string;
  cost_scope: BudgetCostScope;
  quantity?: number;
  certainty: BudgetCertainty;
  category?: string;
  related_entity?: TypedReference;
  booking_status?: BudgetBookingStatus;
  evidence_refs?: TypedReference[];
}

export const budgetCostScopes: readonly BudgetCostScope[] = [
  "per_person",
  "per_group",
  "per_night",
  "per_day",
  "per_item",
];

export const budgetCertainties: readonly BudgetCertainty[] = [
  "fact",
  "estimate",
  "suggestion",
  "confirmed",
];

export const budgetBookingStatuses: readonly BudgetBookingStatus[] = [
  "not_booked",
  "reserved",
  "confirmed",
  "paid",
  "cancelled",
];

/** Narrows a record already accepted by its family JSON Schema. */
export function isBudgetItemRecord(record: IndexedRecord): record is BudgetItemRecord {
  return record.type === "BudgetItem";
}
