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

type NonDayTripVisitGroup = Omit<VisitGroupCommon, "group_type"> & {
  group_type: Exclude<VisitGroupType, "day_trip">;
  excursion_refs?: ExcursionReference[];
};

export type VisitGroupRecord =
  | NonDayTripVisitGroup
  | (Omit<VisitGroupCommon, "group_type"> & {
      group_type: "day_trip";
      excursion_refs: [ExcursionReference];
    });

const visitGroupTypes: readonly VisitGroupType[] = [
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
export function isVisitGroupRecord(record: IndexedRecord): record is VisitGroupRecord {
  if (record.type !== "VisitGroup" || typeof record !== "object" || record === null) return false;
  const groupType = (record as IndexedRecord & { group_type?: unknown }).group_type;
  return typeof groupType === "string" && visitGroupTypes.includes(groupType as VisitGroupType);
}
