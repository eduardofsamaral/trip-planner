import { parse } from "yaml";
import type { ValidateFunction } from "ajv";
import { createDomainSchemaValidators } from "./schema-validation.js";
import { isEditorialRecordType, type EditorialRecord } from "./editorial-records.js";
import { validateDomain, type DomainDataset, type DomainIssue, type DomainRecord, type TripManifest } from "./semantic-validation.js";

export interface TripDatasetInput {
  manifestYaml: string;
  sharedAggregateYamls?: readonly string[];
  aggregateYamls: readonly string[];
  editorialMarkdowns?: readonly string[];
}
export interface DatasetLoadResult { dataset?: DomainDataset; issues: DomainIssue[]; }
type JsonObject = Record<string, unknown>;
function isObject(value: unknown): value is JsonObject {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}
function issue(code: string, severity: DomainIssue["severity"], path: string, message: string): DomainIssue {
  return { code, severity, path, message };
}
function parseYamlDocument(source: string, path: string, issues: DomainIssue[]): unknown {
  try { return parse(source, { uniqueKeys: true, prettyErrors: true }); }
  catch (error) {
    issues.push(issue("yaml-parse-error", "blocking", path, error instanceof Error ? error.message : "Documento YAML inválido."));
    return undefined;
  }
}
function validateWithSchema(value: unknown, validator: ValidateFunction | undefined, path: string, issues: DomainIssue[]): boolean {
  if (!validator) {
    issues.push(issue("schema-validator-missing", "blocking", path, "Schema obrigatório não foi registrado."));
    return false;
  }
  if (validator(value)) return true;
  for (const error of validator.errors ?? []) {
    issues.push(issue("schema-validation-error", "blocking", path + (error.instancePath || ""), (error.keyword || "schema") + ": " + (error.message ?? "valor inválido")));
  }
  return false;
}
const editorialSchemaByType: Readonly<Record<EditorialRecord["type"], string>> = {
  AttractionEditorial: "https://trip-planner.local/schemas/domain/editorial-attraction.schema.json",
  CityEditorial: "https://trip-planner.local/schemas/domain/editorial-city.schema.json",
  FoodEditorial: "https://trip-planner.local/schemas/domain/editorial-food.schema.json",
  LocalTransportEditorial: "https://trip-planner.local/schemas/domain/editorial-local-transport.schema.json",
  RegionEditorial: "https://trip-planner.local/schemas/domain/editorial-region.schema.json",
  RestaurantEditorial: "https://trip-planner.local/schemas/domain/editorial-restaurant.schema.json",
  StayEditorial: "https://trip-planner.local/schemas/domain/editorial-stay.schema.json",
  NarrativeBlock: "https://trip-planner.local/schemas/domain/narrative-block.schema.json",
};

/**
 * The only serialized-editorial -> domain-type assertion.
 * The discriminator selects an exhaustive schema mapping; Ajv validates the
 * complete payload before the normalized trip-scoped value enters the union.
 */
function parseEditorialRecord(
  record: JsonObject,
  path: string,
  validators: Map<string, ValidateFunction>,
  issues: DomainIssue[],
): EditorialRecord | undefined {
  if (typeof record.type !== "string" || !isEditorialRecordType(record.type)) return undefined;
  const schemaId = editorialSchemaByType[record.type];
  if (!validateWithSchema(record, validators.get(schemaId), path, issues)) return undefined;
  return { ...record, scope: "trip" } as unknown as EditorialRecord;
}

function normalizeRecords(value: unknown, scope: "shared" | "trip", path: string, validators: Map<string, ValidateFunction>, editorialRecords: EditorialRecord[], issues: DomainIssue[]): DomainRecord[] {
  if (!isObject(value) || !Array.isArray(value.records)) {
    issues.push(issue("aggregate-records-required", "blocking", path, "Envelope deve conter uma lista records."));
    return [];
  }
  return value.records.flatMap((record, index) => {
    if (!isObject(record) || typeof record.id !== "string" || typeof record.type !== "string") {
      issues.push(issue("aggregate-record-invalid", "blocking", path + ".records[" + index + "]", "Registro precisa declarar id e type."));
      return [];
    }
    if (record.scope !== undefined && record.scope !== scope) {
      issues.push(issue("aggregate-record-scope-mismatch", "blocking", path + ".records[" + index + "].scope", "Registro do envelope deveria usar escopo " + scope + "."));
      return [];
    }
    const normalized = { ...record, scope };
    if (scope === "trip" && typeof record.type === "string" && isEditorialRecordType(record.type)) {
      const editorial = parseEditorialRecord(record, path + ".records[" + index + "]", validators, issues);
      if (!editorial) return [];
      editorialRecords.push(editorial);
    }
    return [normalized as DomainRecord];
  });
}
function normalizeEditorialMarkdown(source: string, tripId: unknown, path: string, validators: Map<string, ValidateFunction>, editorialRecords: EditorialRecord[], issues: DomainIssue[]): DomainRecord[] {
  const match = source.match(/^---\s*\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/);
  if (!match) {
    issues.push(issue("editorial-frontmatter-required", "blocking", path, "Documento editorial precisa declarar frontmatter YAML."));
    return [];
  }
  const document = parseYamlDocument(match[1], path + ".frontmatter", issues);
  if (!isObject(document)) return [];
  if (document.schema_version !== "0.1.0") issues.push(issue("editorial-schema-version-invalid", "blocking", path + ".schema_version", "Documento editorial precisa declarar schema_version 0.1.0."));
  if (document.trip_id !== tripId) issues.push(issue("editorial-trip-id-mismatch", "blocking", path + ".trip_id", "Documento editorial declara trip_id diferente do manifesto."));
  if (!Array.isArray(document.records)) {
    issues.push(issue("editorial-records-required", "blocking", path + ".records", "Frontmatter editorial deve conter uma lista records."));
    return [];
  }
  return document.records.flatMap((record, index) => {
    if (!isObject(record) || typeof record.id !== "string" || typeof record.type !== "string") {
      issues.push(issue("editorial-record-invalid", "blocking", path + ".records[" + index + "]", "Ficha editorial precisa declarar id e type."));
      return [];
    }
    if (record.scope !== undefined && record.scope !== "trip") {
      issues.push(issue("editorial-record-scope-mismatch", "blocking", path + ".records[" + index + "].scope", "Ficha editorial deve pertencer ao escopo trip."));
      return [];
    }
    const normalized = { ...record, scope: "trip" };
    if (typeof record.type === "string" && isEditorialRecordType(record.type)) {
      const editorial = parseEditorialRecord(record, path + ".records[" + index + "]", validators, issues);
      if (!editorial) return [];
      editorialRecords.push(editorial);
    }
    return [normalized as DomainRecord];
  });
}
/** Framework-independent loader for global catalogs, split trip YAML and editorial Markdown frontmatter. */
export function loadTripDataset(input: TripDatasetInput, validators: Map<string, ValidateFunction> = createDomainSchemaValidators(), asOf?: string): DatasetLoadResult {
  const issues: DomainIssue[] = [];
  const manifest = parseYamlDocument(input.manifestYaml, "manifest", issues);
  const manifestValidator = validators.get("https://trip-planner.local/schemas/trip-manifest.schema.json");
  if (!validateWithSchema(manifest, manifestValidator, "manifest", issues) || !isObject(manifest)) return { issues };
  const sharedValidator = validators.get("https://trip-planner.local/schemas/common/shared-aggregate-envelope.schema.json");
  const tripValidator = validators.get("https://trip-planner.local/schemas/common/trip-aggregate-envelope.schema.json");
  const sharedRecords: DomainRecord[] = [];
  const records: DomainRecord[] = [];
  const editorialRecords: EditorialRecord[] = [];
  const tripId = manifest.trip_id;
  for (const [index, source] of (input.sharedAggregateYamls ?? []).entries()) {
    const path = "sharedAggregates[" + index + "]";
    const envelope = parseYamlDocument(source, path, issues);
    if (!validateWithSchema(envelope, sharedValidator, path, issues) || !isObject(envelope)) continue;
    sharedRecords.push(...normalizeRecords(envelope, "shared", path, validators, editorialRecords, issues));
  }
  for (const [index, source] of input.aggregateYamls.entries()) {
    const path = "aggregates[" + index + "]";
    const envelope = parseYamlDocument(source, path, issues);
    if (!validateWithSchema(envelope, tripValidator, path, issues) || !isObject(envelope)) continue;
    if (envelope.trip_id !== tripId) {
      issues.push(issue("aggregate-trip-id-mismatch", "blocking", path + ".trip_id", "Envelope declara trip_id diferente do manifesto."));
      continue;
    }
    records.push(...normalizeRecords(envelope, "trip", path, validators, editorialRecords, issues));
  }
  for (const [index, source] of (input.editorialMarkdowns ?? []).entries()) {
    records.push(...normalizeEditorialMarkdown(source, tripId, "editorialMarkdowns[" + index + "]", validators, editorialRecords, issues));
  }
  if (issues.some((item) => item.severity === "blocking")) return { issues };
  const dataset: DomainDataset = { manifest: manifest as unknown as TripManifest, sharedRecords, records, editorialRecords };
  issues.push(...validateDomain(dataset, asOf));
  return { dataset, issues };
}
