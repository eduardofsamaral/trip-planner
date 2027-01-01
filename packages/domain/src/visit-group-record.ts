import type { IndexedRecord, ReferenceScope, TypedReference } from "./references.js";

export type VisitGroupType =
  | "base"
  | "itinerary_circuit"
  | "regional_group"
  | "independent_overnight"
  | "day_trip"
  | "passage_stop"
  | "transit_connection";

export type ExcursionReference = TypedReference & { type: "Excursion" };

interface VisitGroupCommon extends IndexedRecord {
  type: "VisitGroup";
  scope: ReferenceScope;
  group_type: VisitGroupType;
  title: string;
  places: TypedReference[];
  start_date?: string;
  end_date?: string;
  overnight_count?: number;
  parent_group?: TypedReference;
  notes?: string;
  stage_refs?: TypedReference[];
  travel_hours_each_way?: number;
  effective_visit_hours?: number;
  exception_justification?: "F04";
  access_difficulty?: string;
  overnight_allocations?: Array<{ date: string }>;
  exception_review_required?: boolean;
  status_state?: "primary" | "optional" | "suggestion";
  duration_label?: string;
  description?: string;
  route_label?: string;
}

type VisitGroupVariant<T extends VisitGroupType> = Omit<VisitGroupCommon, "group_type"> &
  (T extends "day_trip"
    ? { group_type: T; excursion_refs: [ExcursionReference] }
    : { group_type: T; excursion_refs?: [ExcursionReference] });

export type VisitGroupRecord = {
  [T in VisitGroupType]: VisitGroupVariant<T>;
}[VisitGroupType];

export const visitGroupTypes: readonly VisitGroupType[] = [
  "base",
  "itinerary_circuit",
  "regional_group",
  "independent_overnight",
  "day_trip",
  "passage_stop",
  "transit_connection",
];

/**
 * Narrows a record already accepted by its family JSON Schema.
 * This guard verifies the discriminants; it does not replace schema parsing.
 */
export function isVisitGroupRecord(record: IndexedRecord & { group_type?: unknown }): record is VisitGroupRecord {
  if (record.type !== "VisitGroup" || typeof record !== "object" || record === null) return false;
  const groupType = (record as IndexedRecord & { group_type?: unknown }).group_type;
  return typeof groupType === "string" && visitGroupTypes.includes(groupType as VisitGroupType);
}
