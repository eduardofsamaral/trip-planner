import type { IndexedRecord, ReferenceScope, TypedReference } from "./references.js";

export type TripBudgetStatus = "incomplete" | "complete";

export interface BudgetExchangeRate {
  from_currency: string;
  to_currency: string;
  rate: number;
  observed_at: string;
  evidence_ref: TypedReference;
}

interface TripBudgetSummaryBase extends IndexedRecord {
  scope: ReferenceScope;
  type: "TripBudgetSummary";
  party_size: number;
  duration_days: number;
  duration_nights: number;
  base_currency: string;
  contingency_percent: number;
  included_item_refs: [TypedReference, ...TypedReference[]];
  optional_item_refs: TypedReference[];
  exchange_rates?: BudgetExchangeRate[];
}

export type TripBudgetSummaryRecord =
  | (TripBudgetSummaryBase & {
      status: "incomplete";
      amount_min?: number;
      amount_max?: number;
      missing_categories: string[];
    })
  | (TripBudgetSummaryBase & {
      status: "complete";
      amount_min: number;
      amount_max: number;
      missing_categories: [];
    });

/** Narrows a record already accepted by its family JSON Schema. */
export function isTripBudgetSummaryRecord(
  record: IndexedRecord,
): record is TripBudgetSummaryRecord {
  return record.type === "TripBudgetSummary";
}
