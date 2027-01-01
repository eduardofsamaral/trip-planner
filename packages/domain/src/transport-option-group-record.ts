import type { IndexedRecord, ReferenceScope, TypedReference } from "./references.js";

export type TransportOptionGroupKind = "intercity" | "international_flight";
export type TransportDirection = "outbound" | "return";
export type TransportMode =
  | "flight"
  | "train"
  | "bus"
  | "car"
  | "ferry"
  | "boat"
  | "walk"
  | "transfer"
  | "cruise"
  | "other";
export type TransportOptionStatus =
  | "preferred"
  | "reference"
  | "alternative"
  | "conditional"
  | "unconfirmed"
  | "low_priority"
  | "not_recommended"
  | "not_approved";
export type TransportCertainty = "fact" | "estimate" | "suggestion" | "confirmed";
export type TransportBookingStatus =
  | "not_booked"
  | "quote_requested"
  | "quote_received"
  | "booked"
  | "ticketed"
  | "cancelled";

export interface TransportEndpoint {
  label: string;
  code?: string;
  airport?: string;
}

export interface TransportDuration {
  min_minutes?: number;
  max_minutes?: number;
}

export interface TransportCost {
  amount: number;
  currency: string;
  scope: "per_person" | "per_group" | "per_vehicle";
  note?: string;
}

export interface TransportOption {
  id: string;
  mode: TransportMode;
  status: TransportOptionStatus;
  label: string;
  certainty: TransportCertainty;
  booking_status: TransportBookingStatus;
  operator?: string;
  route?: string[];
  connections?: string[];
  segment_duration?: TransportDuration;
  door_to_door_duration?: TransportDuration;
  journey_duration?: TransportDuration;
  cost?: TransportCost;
  comfort?: string;
  frequency?: string;
  connection_risk?: string;
  description?: string;
  when_to_use?: string;
  limitations?: string;
  evidence_refs: TypedReference[];
}

export interface TransportSupportingSectionItem {
  id: string;
  title?: string;
  code?: string;
  description: string;
  badge?: string;
}

export interface TransportSupportingSection {
  id: string;
  title: string;
  presentation: "cards" | "bullets";
  items: TransportSupportingSectionItem[];
}

interface TransportOptionGroupCommon extends IndexedRecord {
  [key: string]: unknown;
  scope: ReferenceScope;
  type: "TransportOptionGroup";
  origin: TransportEndpoint;
  destination: TransportEndpoint;
  comparison_date: string;
  notes?: string;
  evidence_refs: TypedReference[];
  options: TransportOption[];
  supporting_sections?: TransportSupportingSection[];
}

export type TransportOptionGroupRecord =
  | (TransportOptionGroupCommon & {
      kind: "intercity";
      route_stage_ref: TypedReference & { scope: "trip"; type: "RouteStage" };
      direction?: never;
    })
  | (TransportOptionGroupCommon & {
      kind: "international_flight";
      direction: TransportDirection;
      route_stage_ref?: never;
    });

export const transportOptionGroupKinds: readonly TransportOptionGroupKind[] = [
  "intercity",
  "international_flight",
];

/**
 * Narrows a record already accepted by its family JSON Schema.
 * The schema remains responsible for nested values and conditional requirements.
 */
export function isTransportOptionGroupRecord(
  record: IndexedRecord & { kind?: unknown },
): record is TransportOptionGroupRecord {
  return record.type === "TransportOptionGroup" &&
    (record.kind === "intercity" || record.kind === "international_flight");
}
