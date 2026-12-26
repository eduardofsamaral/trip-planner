import { parse } from "yaml";
import type { ValidateFunction } from "ajv";
import { createDomainSchemaValidators } from "./schema-validation.js";
import { validateDomain, type DomainDataset, type DomainIssue, type DomainRecord, type TripManifest } from "./semantic-validation.js";

export interface TripDatasetInput {
  manifestYaml: string;
  /** Global catalog envelopes. They are independent of any trip_id. */
  sharedAggregateYamls?: readonly string[];
  /** Aggregates owned by the trip declared in manifestYaml. */
  aggregateYamls: readonly string[];
}

export interface DatasetLoadResult {
  dataset?: DomainDataset;
  issues: DomainIssue[];
}

type JsonObject = Record<string, unknown>;

function isObject(value: unknown): value is JsonObject {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function issue(code: string, severity: DomainIssue["severity"], path: string, message: string): DomainIssue {
  return { code, severity, path, message };
}

function parseYamlDocument(source: string, path: string, issues: DomainIssue[]): unknown {
  try {
    return parse(source, { uniqueKeys: true, prettyErrors: true });
  } catch (error) {
    issues.push(issue("yaml-parse-error", "blocking", path, error instanceof Error ? error.message : "Documento YAML inválido."));
    return undefined;
  }
}

function validateWithSchema(
  value: unknown,
  validator: ValidateFunction | undefined,
  path: string,
  issues: DomainIssue[],
): boolean {
  if (!validator) {
    issues.push(issue("schema-validator-missing", "blocking", path, "Schema obrigatório não foi registrado."));
    return false;
  }
  if (validator(value)) return true;
  for (const error of validator.errors ?? []) {
    issues.push(issue(
      "schema-validation-error",
      "blocking",
      `${path}${error.instancePath || ""}`,
      `${error.keyword}: ${error.message ?? "valor inválido"}`,
    ));
  }
  return false;
}

function normalizeRecords(value: unknown, scope: "shared" | "trip", path: string, issues: DomainIssue[]): DomainRecord[] {
  if (!isObject(value) || !Array.isArray(value.records)) {
    issues.push(issue("aggregate-records-required", "blocking", path, "Envelope deve conter uma lista records."));
    return [];
  }
  return value.records.flatMap((record, index) => {
    if (!isObject(record) || typeof record.id !== "string" || typeof record.type !== "string") {
      issues.push(issue("aggregate-record-invalid", "blocking", `${path}.records[${index}]`, "Registro precisa declarar id e type."));
      return [];
    }
    if (record.scope !== undefined && record.scope !== scope) {
      issues.push(issue("aggregate-record-scope-mismatch", "blocking", `${path}.records[${index}].scope`, `Registro do envelope deveria usar escopo ${scope}.`));
      return [];
    }
    return [{ ...record, scope } as DomainRecord];
  });
}

/**
 * Loads one trip against global shared catalogs. Shared envelopes have no
 * trip_id; trip envelopes must match the manifest. The caller supplies catalog
 * documents independently of the trip, so the same catalog can be reused by
 * separate trip loads without rewriting its ownership metadata.
 *
 * This loader is framework-independent and performs no file or network I/O.
 */
export function loadTripDataset(
  input: TripDatasetInput,
  validators: Map<string, ValidateFunction> = createDomainSchemaValidators(),
  asOf?: string,
): DatasetLoadResult {
  const issues: DomainIssue[] = [];
  const manifest = parseYamlDocument(input.manifestYaml, "manifest", issues);
  const manifestValidator = validators.get("https://trip-planner.local/schemas/trip-manifest.schema.json");
  if (!validateWithSchema(manifest, manifestValidator, "manifest", issues) || !isObject(manifest)) {
    return { issues };
  }

  const sharedValidator = validators.get("https://trip-planner.local/schemas/common/shared-aggregate-envelope.schema.json");
  const tripValidator = validators.get("https://trip-planner.local/schemas/common/trip-aggregate-envelope.schema.json");
  const sharedRecords: DomainRecord[] = [];
  const records: DomainRecord[] = [];
  const tripId = manifest.trip_id;

  for (const [index, source] of (input.sharedAggregateYamls ?? []).entries()) {
    const path = `sharedAggregates[${index}]`;
    const envelope = parseYamlDocument(source, path, issues);
    if (!validateWithSchema(envelope, sharedValidator, path, issues) || !isObject(envelope)) continue;
    sharedRecords.push(...normalizeRecords(envelope, "shared", path, issues));
  }

  for (const [index, source] of input.aggregateYamls.entries()) {
    const path = `aggregates[${index}]`;
    const envelope = parseYamlDocument(source, path, issues);
    if (!validateWithSchema(envelope, tripValidator, path, issues) || !isObject(envelope)) continue;
    if (envelope.trip_id !== tripId) {
      issues.push(issue("aggregate-trip-id-mismatch", "blocking", `${path}.trip_id`, "Envelope declara trip_id diferente do manifesto."));
      continue;
    }
    records.push(...normalizeRecords(envelope, "trip", path, issues));
  }

  if (issues.some((item) => item.severity === "blocking")) return { issues };

  const dataset: DomainDataset = {
    manifest: manifest as unknown as TripManifest,
    sharedRecords,
    records,
  };
  issues.push(...validateDomain(dataset, asOf));
  return { dataset, issues };
}
