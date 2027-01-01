import type { IndexedRecord, ReferenceScope, TypedReference } from "./references.js";

export type DayPlanKind = "base" | "transit" | "excursion" | "rest" | "other";

export type DayPlanItemReference = TypedReference & {
  type: "Activity" | "TransportLeg" | "Excursion";
};

export interface DayPlanEntry {
  sequence: number;
  item_ref: DayPlanItemReference;
  window_start_local?: string;
  window_end_local?: string;
}

export interface DayPlanRecord extends IndexedRecord {
  scope: ReferenceScope;
  type: "DayPlan";
  day_number: number;
  local_date?: string;
  timezone?: string;
  base_ref?: TypedReference;
  kind?: DayPlanKind;
  title?: string;
  summary?: string;
  entries: DayPlanEntry[];
  overnight_place?: TypedReference;
  is_rest_day?: boolean;
  notes?: string;
  crosses_midnight?: boolean;
}

export const dayPlanKinds: readonly DayPlanKind[] = [
  "base",
  "transit",
  "excursion",
  "rest",
  "other",
];

/** Narrows a record already accepted by its family JSON Schema. */
export function isDayPlanRecord(record: IndexedRecord): record is DayPlanRecord {
  return record.type === "DayPlan";
}
