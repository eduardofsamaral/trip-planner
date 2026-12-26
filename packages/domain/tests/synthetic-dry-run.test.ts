import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { createStableId, runSyntheticDryRun, type SyntheticDryRunInput } from "../src/synthetic-dry-run.js";
const fixture = JSON.parse(readFileSync(new URL("../fixtures/migration/synthetic-global-catalog-dry-run.json", import.meta.url), "utf8")) as SyntheticDryRunInput;
describe("synthetic global-catalog dry-run", () => {
 it("covers provenance, resolves references and round-trips independent envelopes", () => {
  expect(runSyntheticDryRun(fixture)).toMatchObject({source_units:3,covered_units:3,coverage_percent:100,records_by_scope:{shared:1,trip:4},trip_count:2,shared_catalog_loaded_once:true,unresolved_references:[],duplicate_ids:[],scope_violations:[],round_trip_equal:true,blocking:false});
 });
 it("assigns IDs from explicit stable keys, not labels or paths", () => {
  expect(createStableId("synthetic-trip-a","activity","sample-visit")).toBe("synthetic-trip-a:activity:sample-visit");
  expect(() => createStableId("trip","activity","2nd-item")).toThrow();
 });
 it("blocks missing source pointers and target references", () => {
  const broken = structuredClone(fixture); broken.source_units[0]!.source_pointer="/source_snapshot/missing"; broken.source_units[1]!.target_refs[0]!.id="synthetic-trip-a:activity:missing";
  const result=runSyntheticDryRun(broken); expect(result.blocking).toBe(true); expect(result.covered_units).toBe(1); expect(result.unresolved_references).toHaveLength(2);
 });
 it("blocks duplicate IDs in the same scope, even across types", () => {
  const broken=structuredClone(fixture); broken.trips[1]!.aggregates[0]!.records[0]!.id="synthetic-trip-a:visit-group:base";
  expect(runSyntheticDryRun(broken).duplicate_ids).toContain("trip:synthetic-trip-a:visit-group:base");
 });
 it("blocks wrong scopes and trip envelope ownership", () => {
  const broken=structuredClone(fixture); broken.trips[0]!.aggregates[0]!.records[0]!.scope="shared"; broken.trips[1]!.aggregates[0]!.trip_id="synthetic-trip-a";
  expect(runSyntheticDryRun(broken).blocking).toBe(true); expect(runSyntheticDryRun(broken).scope_violations.length).toBeGreaterThan(0);
 });
 it("rejects shared-record duplication inside trip aggregates", () => {
  const broken=structuredClone(fixture); broken.trips[0]!.aggregates[0]!.records.push({...broken.shared_records[0]!});
  expect(runSyntheticDryRun(broken).shared_catalog_loaded_once).toBe(false);
 });
});
