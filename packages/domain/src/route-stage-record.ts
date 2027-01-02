import type { IndexedRecord, ReferenceScope, TypedReference } from "./references.js";

/** RouteStage is a domain record describing one ordered leg of an itinerary circuit. */
export interface RouteStageRecord extends IndexedRecord {
  scope: ReferenceScope;
  type: "RouteStage";
  sequence: number;
  from: TypedReference;
  to: TypedReference;
  transport?: TypedReference;
  overnights?: number;
  notes?: string;
  group?: TypedReference;
  overnight_allocations?: Array<{ date: string }>;
}

/**
 * Narrows a record already accepted by its family JSON Schema.
 * The family schema remains responsible for validating required fields and values.
 */
export function isRouteStageRecord(
  record: IndexedRecord,
): record is RouteStageRecord & { [key: string]: unknown } {
  return record.type === "RouteStage";
}
