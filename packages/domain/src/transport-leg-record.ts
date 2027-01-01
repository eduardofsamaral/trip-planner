import type { IndexedRecord, ReferenceScope, TypedReference } from "./references.js";

export type TransportLegMode =
  | "flight"
  | "train"
  | "bus"
  | "car"
  | "ferry"
  | "boat"
  | "walk"
  | "transfer"
  | "other";

export type TransportLegCertainty = "fact" | "estimate" | "suggestion" | "confirmed";
export type TransportLegBookingStatus =
  | "not_booked"
  | "quote_requested"
  | "quote_received"
  | "contracted"
  | "ticketed"
  | "cancelled";
export type TransportLegDistanceBasis =
  | "road"
  | "rail"
  | "air"
  | "water"
  | "route"
  | "straight_line"
  | "other";

export interface TransportLegCost {
  amount: number;
  currency: string;
  scope?: "per_person" | "per_group" | "per_vehicle";
}

export interface TransportLegIntermediateStop {
  name: string;
  purpose: string;
  sequence?: number;
  visit_group_ref?: TypedReference;
}

interface TransportLegBase extends IndexedRecord {
  [key: string]: unknown;
  scope: ReferenceScope;
  type: "TransportLeg";
  mode: TransportLegMode;
  from: TypedReference;
  to: TypedReference;
  departure_local?: string;
  arrival_local?: string;
  duration_minutes?: number;
  cost?: TransportLegCost;
  notes?: string;
  overnight?: boolean;
  shared_by?: TypedReference[];
}

interface TransportLegOperationalFields {
  operator?: string;
  segment_duration_minutes?: number;
  door_to_door_duration_minutes?: number;
  operational_alert?: string;
  intermediate_stops?: TransportLegIntermediateStop[];
  booking_status?: TransportLegBookingStatus;
  pickup?: string;
  dropoff?: string;
  luggage_policy?: string;
  confirmation_checklist?: string[];
}

type LegacyDurationConstraint =
  | { duration_scope: "segment" | "door_to_door"; duration_minutes: number }
  | { duration_scope?: never; duration_minutes?: number };

type DistanceConstraint =
  | { distance_km: number; distance_basis: TransportLegDistanceBasis }
  | { distance_km?: never; distance_basis?: never };

type StopsDurationConstraint =
  | {
      duration_with_stops_min_minutes: number;
      duration_with_stops_max_minutes: number;
    }
  | {
      duration_with_stops_min_minutes?: never;
      duration_with_stops_max_minutes?: never;
    };

type NoOperationalDetails = {
  operator?: never;
  segment_duration_minutes?: never;
  door_to_door_duration_minutes?: never;
  operational_alert?: never;
  intermediate_stops?: never;
  booking_status?: never;
  pickup?: never;
  dropoff?: never;
  luggage_policy?: never;
  confirmation_checklist?: never;
  distance_km?: never;
  distance_basis?: never;
  duration_with_stops_min_minutes?: never;
  duration_with_stops_max_minutes?: never;
  duration_scope?: never;
  certainty?: TransportLegCertainty;
  evidence_refs?: TypedReference[];
};

type WithOperationalDetails = TransportLegOperationalFields &
  LegacyDurationConstraint &
  DistanceConstraint &
  StopsDurationConstraint & {
    certainty: TransportLegCertainty;
    evidence_refs: TypedReference[];
  };

/**
 * A TransportLeg may be a minimal route link or carry operational details.
 * Once operational details are supplied, certainty and evidence are mandatory.
 * JSON Schema/Ajv remains authoritative for runtime formats and numeric bounds.
 */
export type TransportLegRecord = TransportLegBase &
  (NoOperationalDetails | WithOperationalDetails);

/** Narrows a record already accepted by its family JSON Schema. */
export function isTransportLegRecord(
  record: IndexedRecord,
): record is TransportLegRecord {
  return record.type === "TransportLeg";
}
