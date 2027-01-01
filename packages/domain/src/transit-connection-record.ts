import type { IndexedRecord, ReferenceScope, TypedReference } from "./references.js";

/**
 * TransitConnection links an arrival leg and a departure leg at one place.
 * The referenced record families remain generic because the JSON Schema
 * deliberately delegates all three references to the shared reference schema.
 */
export interface TransitConnectionRecord extends IndexedRecord {
  scope: ReferenceScope;
  type: "TransitConnection";
  place: TypedReference;
  arrival_leg: TypedReference;
  departure_leg: TypedReference;
  overnight?: boolean;
  connection_minutes?: number;
  notes?: string;
}

/** Narrows a record already accepted by its family JSON Schema. */
export function isTransitConnectionRecord(
  record: IndexedRecord,
): record is TransitConnectionRecord {
  return record.type === "TransitConnection";
}
