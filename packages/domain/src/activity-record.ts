import type { IndexedRecord, ReferenceScope, TypedReference } from "./references.js";

export type ActivityType = "attraction" | "meal" | "transfer" | "free_time" | "excursion" | "other";
export type ActivityMobilityMode =
  | "flight"
  | "train"
  | "tram"
  | "bus"
  | "car"
  | "ferry"
  | "boat"
  | "walk"
  | "transfer"
  | "other";
export type ActivityCertainty = "fact" | "estimate" | "suggestion" | "confirmed";

export interface ActivityRecord extends IndexedRecord {
  scope: ReferenceScope;
  type: "Activity";
  title: string;
  activity_type: ActivityType;
  mobility_modes?: ActivityMobilityMode[];
  place?: TypedReference;
  start_local?: string;
  end_local?: string;
  timezone?: string;
  duration_minutes?: number;
  certainty?: ActivityCertainty;
  notes?: string;
  crosses_midnight?: boolean;
}

export const activityTypes: readonly ActivityType[] = [
  "attraction",
  "meal",
  "transfer",
  "free_time",
  "excursion",
  "other",
];

export const activityMobilityModes: readonly ActivityMobilityMode[] = [
  "flight",
  "train",
  "tram",
  "bus",
  "car",
  "ferry",
  "boat",
  "walk",
  "transfer",
  "other",
];

/** Narrows a record already accepted by its family JSON Schema. */
export function isActivityRecord(record: IndexedRecord): record is ActivityRecord {
  return record.type === "Activity";
}
