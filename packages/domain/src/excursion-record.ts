import type { IndexedRecord, ReferenceScope, TypedReference } from "./references.js";

export type ExcursionTransportMode =
  | "flight"
  | "train"
  | "bus"
  | "car"
  | "ferry"
  | "boat"
  | "walk"
  | "transfer"
  | "other";

export type ExcursionCertainty = "fact" | "estimate" | "suggestion" | "confirmed";
export type ExcursionExceptionCode = "F04";

export type PlaceReference = TypedReference & { type: "Place" };

export interface ExcursionRecord extends IndexedRecord {
  scope: ReferenceScope;
  type: "Excursion";
  title: string;
  departure_base: PlaceReference;
  destinations: [PlaceReference, ...PlaceReference[]];
  transport_mode: ExcursionTransportMode;
  travel_hours_each_way?: number;
  effective_visit_hours?: number;
  exception_code?: ExcursionExceptionCode;
  exception_justification?: string;
  overnight_count?: number;
  certainty?: ExcursionCertainty;
}

export const excursionTransportModes: readonly ExcursionTransportMode[] = [
  "flight",
  "train",
  "bus",
  "car",
  "ferry",
  "boat",
  "walk",
  "transfer",
  "other",
];

export const excursionCertainties: readonly ExcursionCertainty[] = [
  "fact",
  "estimate",
  "suggestion",
  "confirmed",
];

/** Narrows a record already accepted by its family JSON Schema. */
export function isExcursionRecord(record: IndexedRecord): record is ExcursionRecord {
  return record.type === "Excursion";
}
