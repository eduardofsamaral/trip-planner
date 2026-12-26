import { parse, stringify } from "yaml";
export type SyntheticScope = "shared" | "trip";
export interface SyntheticReference { scope: SyntheticScope; type: string; id: string }
export interface SyntheticRecord extends SyntheticReference { [key: string]: unknown }
export interface SyntheticSourceUnit { source_pointer: string; classification: string; target_refs: SyntheticReference[]; rule: string }
export interface SyntheticTrip { manifest: { trip_id: string; [key: string]: unknown }; aggregates: Array<{ trip_id: string; records: SyntheticRecord[] }> }
export interface SyntheticDryRunInput { source_kind: "synthetic-surrogate"; source_snapshot: Record<string, unknown>; source_units: SyntheticSourceUnit[]; shared_records: SyntheticRecord[]; trips: SyntheticTrip[] }
export interface SyntheticDryRunReport {
  source_units: number; covered_units: number; coverage_percent: number;
  records_by_scope: { shared: number; trip: number }; trip_count: number;
  shared_catalog_loaded_once: boolean; unresolved_references: string[];
  duplicate_ids: string[]; scope_violations: string[]; round_trip_equal: boolean; blocking: boolean;
}
function canonical(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(canonical);
  if (value && typeof value === "object") return Object.fromEntries(Object.entries(value as Record<string, unknown>).sort(([a],[b]) => a.localeCompare(b)).map(([k,v]) => [k,canonical(v)]));
  return value;
}
function pointerValue(root: unknown, pointer: string): unknown {
  if (!pointer.startsWith("/")) return undefined;
  return pointer.slice(1).split("/").map(p => p.replace(/~1/g,"/").replace(/~0/g,"~")).reduce<unknown>((v,k) => v && typeof v === "object" ? (v as Record<string,unknown>)[k] : undefined, root);
}
function collectReferences(value: unknown): SyntheticReference[] {
  if (Array.isArray(value)) return value.flatMap(collectReferences);
  if (!value || typeof value !== "object") return [];
  const o = value as Record<string,unknown>;
  if ((o.scope === "shared" || o.scope === "trip") && typeof o.type === "string" && typeof o.id === "string") return [{scope:o.scope,type:o.type,id:o.id}];
  return Object.values(o).flatMap(collectReferences);
}
/** Stable IDs use an explicit reviewed key, never display text or position. */
export function createStableId(namespace: string, type: string, stableKey: string): string {
  if (!/^[a-z][a-z0-9-]*$/.test(namespace) || !/^[a-z][a-z0-9-]*$/.test(type) || !/^[a-z0-9][a-z0-9-]*$/.test(stableKey)) throw new Error("ID requires lowercase namespace, type and explicit stable key.");
  return namespace + ":" + type + ":" + stableKey;
}
export function runSyntheticDryRun(input: SyntheticDryRunInput): SyntheticDryRunReport {
  if (input.source_kind !== "synthetic-surrogate") throw new Error("Only synthetic-surrogate input is accepted.");
  const shared = input.shared_records;
  const tripRecords = input.trips.flatMap(t => t.aggregates.flatMap(a => a.records));
  const allRecords = [...shared,...tripRecords];
  const seen = new Set<string>(), duplicateIds: string[] = [], scopeViolations: string[] = [];
  for (const r of allRecords) { const key = r.scope + ":" + r.id; if (seen.has(key)) duplicateIds.push(key); seen.add(key); }
  for (const r of shared) if (r.scope !== "shared") scopeViolations.push("shared:" + r.id);
  for (const t of input.trips) for (const a of t.aggregates) {
    if (a.trip_id !== t.manifest.trip_id) scopeViolations.push("trip-id:" + a.trip_id);
    for (const r of a.records) if (r.scope !== "trip") scopeViolations.push("trip:" + r.id);
  }
  const index = new Map(allRecords.map(r => [r.scope + ":" + r.type + ":" + r.id,r]));
  const unresolved: string[] = [];
  for (const u of input.source_units) {
    if (pointerValue({source_snapshot:input.source_snapshot},u.source_pointer) === undefined) unresolved.push("source:" + u.source_pointer);
    for (const ref of u.target_refs) if (!index.has(ref.scope + ":" + ref.type + ":" + ref.id)) unresolved.push("target:" + ref.scope + ":" + ref.type + ":" + ref.id);
  }
  for (const r of tripRecords) for (const ref of collectReferences(r)) if (!index.has(ref.scope + ":" + ref.type + ":" + ref.id)) unresolved.push("record:" + r.id + "->" + ref.scope + ":" + ref.type + ":" + ref.id);
  const sharedEnvelope = {schema_version:"0.1.0",records:shared};
  const tripEnvelopes = input.trips.flatMap(t => t.aggregates.map(a => ({schema_version:"0.1.0",trip_id:a.trip_id,records:a.records})));
  const envelopes = [sharedEnvelope,...tripEnvelopes];
  const roundTrip = envelopes.map(e => parse(stringify(e)));
  const roundTripEqual = JSON.stringify(canonical(roundTrip)) === JSON.stringify(canonical(envelopes));
  const covered = input.source_units.filter(u => u.classification.length > 0 && u.rule.trim().length > 0 &&
    pointerValue({source_snapshot:input.source_snapshot},u.source_pointer) !== undefined &&
    u.target_refs.every(ref => index.has(ref.scope + ":" + ref.type + ":" + ref.id))).length;
  const sharedCatalogLoadedOnce = new Set(shared.map(r => r.id)).size === shared.length &&
    input.trips.every(t => t.aggregates.every(a => a.records.every(r => r.scope === "trip")));
  const report = {
    source_units:input.source_units.length, covered_units:covered,
    coverage_percent:input.source_units.length ? Math.round(covered/input.source_units.length*10000)/100 : 100,
    records_by_scope:{shared:shared.length,trip:tripRecords.length}, trip_count:input.trips.length,
    shared_catalog_loaded_once:sharedCatalogLoadedOnce, unresolved_references:[...new Set(unresolved)].sort(),
    duplicate_ids:[...new Set(duplicateIds)].sort(), scope_violations:[...new Set(scopeViolations)].sort(),
    round_trip_equal:roundTripEqual
  };
  return {...report,blocking:covered !== input.source_units.length || unresolved.length > 0 || duplicateIds.length > 0 || scopeViolations.length > 0 || !roundTripEqual || !sharedCatalogLoadedOnce};
}
