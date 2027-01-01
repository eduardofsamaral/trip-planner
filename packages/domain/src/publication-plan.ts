import { parse as parseYaml } from "yaml";
import type { ValidateFunction } from "ajv";
import type { DomainDataset, DomainRecord } from "./semantic-validation.js";
import type { DomainRecordType } from "./references.js";
import type { EditorialRecord } from "./editorial-records.js";

export type PublicationUnitStatus = "migrated" | "pending" | "excluded";
export type PublicationVisibility = "public" | "internal";
export type EditorialRecordType =
  | "CityEditorial"
  | "AttractionEditorial"
  | "FoodEditorial"
  | "RestaurantEditorial"
  | "StayEditorial"
  | "RegionEditorial"
  | "LocalTransportEditorial"
  | "NarrativeBlock";

export interface PublicationReference {
  scope: "shared" | "trip";
  type: DomainRecordType;
  id: string;
}

export interface PublicationSourceLocator {
  path: string;
  heading: string;
  sha256?: string;
}

export interface PublicationUnit {
  id: string;
  kind: "editorial_record";
  visibility: PublicationVisibility;
  status: PublicationUnitStatus;
  reference?: PublicationReference;
  source?: PublicationSourceLocator;
  exclusion_reason?: string;
}

export interface PublicationSection {
  id: string;
  title: string;
  sequence: number;
  content_type: EditorialRecordType;
  units: PublicationUnit[];
}

export interface PublicationPlan {
  schema_version: string;
  trip_id: string;
  scope: "editorial";
  inventory_status: "complete" | "incomplete";
  inventory_note?: string;
  sections: PublicationSection[];
}

export interface PublicationPlanIssue {
  code: string;
  message: string;
  path: string;
}

export interface PublicationPlanValidation {
  issues: PublicationPlanIssue[];
  editorialItems: EditorialRecord[];
  previewItems: EditorialRecord[];
  coverage: {
    inventoryStatus: PublicationPlan["inventory_status"];
    publicEditorialUnitCount: number;
    migratedEditorialUnitCount: number;
    pendingEditorialUnitCount: number;
    excludedEditorialUnitCount: number;
    internalEditorialUnitCount: number;
  };
  sections: PublicationSection[];
}

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value);

const keyOf = (reference: PublicationReference) =>
  `${reference.scope}:${reference.type}:${reference.id}`;

const keyOfRecord = (record: { scope: string; type: string; id: string }) =>
  `${String(record.scope)}:${String(record.type)}:${String(record.id)}`;

/**
 * Resolves a publication plan against the canonical dataset. Markdown
 * provenance is retained as a locator only; no source text is read here.
 */
export function validatePublicationPlan(
  plan: PublicationPlan,
  dataset: DomainDataset,
): PublicationPlanValidation {
  const issues: PublicationPlanIssue[] = [];
  const allRecords = [...(dataset.sharedRecords ?? []), ...dataset.records];
  const recordIndex = new Map(allRecords.map((record) => [keyOfRecord(record), record]));
  const sectionIds = new Set<string>();
  const sectionSequences = new Set<number>();
  const unitIds = new Set<string>();
  const usedReferences = new Set<string>();
  const editorialItems: EditorialRecord[] = [];
  const previewItems: EditorialRecord[] = [];
  const editorialIndex = new Map((dataset.editorialRecords ?? []).map((record) => [keyOfRecord(record), record]));
  const coverage = {
    inventoryStatus: plan.inventory_status,
    publicEditorialUnitCount: 0,
    migratedEditorialUnitCount: 0,
    pendingEditorialUnitCount: 0,
    excludedEditorialUnitCount: 0,
    internalEditorialUnitCount: 0,
  };

  if (plan.trip_id !== dataset.manifest.trip_id) {
    issues.push({ code: "publication-plan-trip-mismatch", message: "O plano de publicação pertence a outra viagem.", path: "trip_id" });
  }

  const orderedSections = [...plan.sections].sort((a, b) => a.sequence - b.sequence);
  for (let index = 0; index < orderedSections.length; index += 1) {
    const section = orderedSections[index]!;
    const sectionPath = `sections[${section.id}]`;
    if (sectionIds.has(section.id)) {
      issues.push({ code: "publication-section-id-duplicate", message: "ID de seção duplicado.", path: sectionPath });
    }
    sectionIds.add(section.id);
    if (sectionSequences.has(section.sequence)) {
      issues.push({ code: "publication-section-sequence-duplicate", message: "Sequência de seção duplicada.", path: sectionPath });
    }
    sectionSequences.add(section.sequence);

    for (const unit of section.units) {
      const unitPath = `${sectionPath}.units[${unit.id}]`;
      if (unitIds.has(unit.id)) {
        issues.push({ code: "publication-unit-id-duplicate", message: "ID de unidade duplicado no plano.", path: unitPath });
      }
      unitIds.add(unit.id);

      let resolvedRecord: DomainRecord | undefined;
      if (unit.reference) {
        const referenceKey = keyOf(unit.reference);
        if (usedReferences.has(referenceKey)) {
          issues.push({ code: "publication-reference-duplicate", message: "Um mesmo registro não pode ser declarado por mais de uma unidade.", path: unitPath });
        } else {
          usedReferences.add(referenceKey);
        }
        resolvedRecord = recordIndex.get(referenceKey);
        if (!resolvedRecord) {
          issues.push({ code: "publication-reference-unresolved", message: "A referência tipada não foi encontrada no dataset.", path: unitPath });
        } else if (resolvedRecord.type !== section.content_type || unit.reference.type !== section.content_type) {
          issues.push({ code: "publication-section-type-mismatch", message: "O tipo da referência não corresponde à família editorial da seção.", path: unitPath });
          resolvedRecord = undefined;
        }
      }

      if (unit.visibility === "internal") {
        coverage.internalEditorialUnitCount += 1;
        if (unit.status === "migrated" && !unit.reference) {
          issues.push({ code: "publication-reference-required", message: "Unidade interna migrada precisa de referência tipada.", path: unitPath });
        }
        continue;
      }

      coverage.publicEditorialUnitCount += 1;
      if (unit.status === "excluded") {
        coverage.excludedEditorialUnitCount += 1;
        if (!unit.exclusion_reason?.trim()) {
          issues.push({ code: "publication-exclusion-reason-required", message: "Unidade excluída precisa de justificativa.", path: unitPath });
        }
        continue;
      }
      if (unit.status === "pending") coverage.pendingEditorialUnitCount += 1;
      if (unit.status === "migrated") coverage.migratedEditorialUnitCount += 1;

      if (unit.status === "migrated" && !unit.reference) {
        issues.push({ code: "publication-reference-required", message: "Unidade migrada precisa de referência tipada.", path: unitPath });
        continue;
      }
      if (!resolvedRecord) continue;
      const typedEditorialRecord = editorialIndex.get(keyOfRecord(resolvedRecord));
      if (!typedEditorialRecord) {
        issues.push({ code: "publication-editorial-record-unvalidated", message: "Registro editorial resolvido não possui validação de schema tipada na fronteira do dataset.", path: unitPath });
        continue;
      }
      if (unit.status === "migrated") editorialItems.push(typedEditorialRecord);
      if (unit.status === "pending") previewItems.push(typedEditorialRecord);
    }
  }

  if (coverage.inventoryStatus === "complete" && coverage.pendingEditorialUnitCount > 0) {
    issues.push({ code: "publication-inventory-incomplete", message: "O inventário não pode ser completo enquanto houver unidades públicas pendentes.", path: "inventory_status" });
  }

  if (coverage.inventoryStatus === "complete") {
    const editorialRecords = dataset.records.filter((record) =>
      ["CityEditorial", "AttractionEditorial", "FoodEditorial", "RestaurantEditorial", "StayEditorial", "RegionEditorial", "LocalTransportEditorial", "NarrativeBlock"].includes(String(record.type)),
    );
    for (const record of editorialRecords) {
      const referenceKey = keyOfRecord(record as unknown as PublicationReference);
      if (!usedReferences.has(referenceKey)) {
        issues.push({
          code: "publication-record-unlisted",
          message: "O inventário declarado como completo não inclui este registro editorial.",
          path: `records[${record.id}]`,
        });
      }
    }
  }

  return { issues, editorialItems, previewItems, coverage, sections: orderedSections };
}

export interface ParsedPublicationPlan {
  plan?: PublicationPlan;
  issues: PublicationPlanIssue[];
}

/** Parses YAML and applies the registered JSON Schema before semantic checks. */
export function parsePublicationPlan(
  source: string,
  validator: ValidateFunction | undefined,
): ParsedPublicationPlan {
  let value: unknown;
  try {
    value = parseYaml(source, { uniqueKeys: true, prettyErrors: true });
  } catch (error) {
    return {
      issues: [{
        code: "publication-plan-yaml-invalid",
        message: error instanceof Error ? error.message : "YAML do plano de publicação inválido.",
        path: "publication-plan",
      }],
    };
  }
  if (!validator) {
    return {
      issues: [{
        code: "publication-plan-schema-missing",
        message: "Schema obrigatório do Publication Plan não foi registrado.",
        path: "publication-plan",
      }],
    };
  }
  if (!validator(value)) {
    return {
      issues: (validator.errors ?? []).map((error) => ({
        code: "publication-plan-schema-invalid",
        message: `${error.keyword}: ${error.message ?? "valor inválido"}`,
        path: `publication-plan${error.instancePath || ""}`,
      })),
    };
  }
  return { plan: value as PublicationPlan, issues: [] };
}
