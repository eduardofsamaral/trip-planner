import { parseDocument } from "yaml";
import {
  createDomainSchemaValidators,
} from "./schema-validation.js";
import {
  validateDomain,
  type DomainDataset,
  type DomainIssue,
  type DomainRecord,
  type TripManifest,
} from "./semantic-validation.js";
import { validateReferences, type TypedReference } from "./references.js";
import type {
  ParsedHybridSource,
  SourceLocation,
  SourceNode,
} from "./hybrid-source-parser.js";

export type SourceClassification =
  | "structured-data"
  | "editorial-narrative"
  | "editorial-structure"
  | "editorial-metadata"
  | "derived-data"
  | "evidence-source"
  | "historical-decision"
  | "internal-content"
  | "presentation-markup"
  | "publication-control"
  | "media-reference"
  | "code-example"
  | "pending";

export type ReviewState =
  | "automatic"
  | "needs-review"
  | "approved-manually"
  | "preserved-editorial"
  | "non-migrable";

export type SourceVisibility = "public" | "internal" | "unclassified" | "not-applicable";

export type SourceSelector =
  | { kind: "frontmatter"; value: string }
  | { kind: "node"; value: string };

export interface SemanticSourceUnit {
  id: string;
  selector: SourceSelector;
  source_kind: string;
  raw: string;
  value?: unknown;
  text: string;
  location: SourceLocation;
  heading_ancestors: string[];
  visibility: SourceVisibility;
  classification: SourceClassification;
  review_state: ReviewState;
  target_refs: TypedReference[];
  attributes?: Array<{ name: string; value: string | true }>;
  depth?: number;
  level?: number;
  language?: string;
  table_rows?: string[][];
  rule_id?: string;
}

export type SourceValueExtractor =
  | { kind: "value" }
  | { kind: "text" }
  | { kind: "raw" }
  | { kind: "attribute"; name: string };

export type SemanticFieldTarget =
  | { kind: "manifest"; path: string }
  | { kind: "record"; reference: TypedReference; path: string };

export interface SemanticFieldMapping {
  target: SemanticFieldTarget;
  extract: SourceValueExtractor;
}

export interface SemanticMappingRule {
  id: string;
  version: string;
  selector: SourceSelector;
  classification: SourceClassification;
  review_state: ReviewState;
  target_refs?: TypedReference[];
  field_mappings?: SemanticFieldMapping[];
}

export interface SemanticAdapterPlan {
  manifest: Record<string, unknown>;
  shared_records: DomainRecord[];
  trip_records: DomainRecord[];
  rules: SemanticMappingRule[];
}

export interface SemanticAdapterIssue {
  code: string;
  severity: "blocking" | "warning";
  path: string;
  message: string;
}

export interface DomainEnvelopeSet {
  shared: {
    schema_version: string;
    records: Array<Record<string, unknown>>;
  };
  trip: {
    schema_version: string;
    trip_id: string;
    records: Array<Record<string, unknown>>;
  };
}

export interface SemanticFieldProvenance {
  target: SemanticFieldTarget;
  source_unit_id: string;
  source_selector: SourceSelector;
  source_kind: string;
  source_sha256: string;
  source_location: SourceLocation;
  rule_id: string;
  rule_version: string;
  extractor: SourceValueExtractor;
}

export interface SemanticAdapterResult {
  source: {
    source_id: string;
    logical_path: string;
    sha256: string;
  };
  units: SemanticSourceUnit[];
  field_provenance: SemanticFieldProvenance[];
  dataset: DomainDataset;
  envelopes?: DomainEnvelopeSet;
  coverage: {
    total_units: number;
    classified_units: number;
    reviewed_units: number;
    mapped_units: number;
    mapped_fields: number;
    field_mappings_total: number;
    field_mappings_with_provenance: number;
    classification_percent: number;
    review_percent: number;
    provenance_percent: number;
  };
  issues: SemanticAdapterIssue[];
  blocking: boolean;
}

type YamlPairLike = {
  key?: YamlNodeLike;
  value?: YamlNodeLike;
  range?: number[];
};

type YamlNodeLike = {
  value?: unknown;
  range?: number[];
  items?: Array<YamlNodeLike | YamlPairLike>;
};

const schemaByType: Record<string, string> = {
  Place: "place",
  VisitGroup: "visit-group",
  Activity: "activity",
  Excursion: "excursion",
  DayPlan: "day-plan",
  Decision: "decision",
  AttractionEditorial: "editorial-content",
  FoodEditorial: "editorial-content",
  RestaurantEditorial: "editorial-content",
  StayEditorial: "editorial-content",
  CityEditorial: "editorial-content",
  FoodExperience: "food-experience",
  BudgetItem: "budget-item",
  EmergencyContact: "emergency-contact",
  Evidence: "evidence",
  MediaAsset: "media-asset",
  MediaUsage: "media-usage",
  Restaurant: "restaurant",
  Stay: "stay",
  RouteStage: "route-stage",
  TransitConnection: "transit-connection",
  TransportLeg: "transport-leg",
  TransportOptionGroup: "transport-option-group",
  VisaRequirement: "visa-requirement",
  NarrativeBlock: "narrative-block",
  SeasonalComparison: "seasonal-comparison",
};

function selectorKey(selector: SourceSelector): string {
  return selector.kind + ":" + selector.value;
}

function escapePointerToken(value: string): string {
  return value.replace(/~/g, "~0").replace(/\//g, "~1");
}

function byteOffset(source: string, offset: number): number {
  return Buffer.byteLength(source.slice(0, offset), "utf8");
}

function positionAt(source: string, offset: number): { byteOffset: number; line: number; column: number } {
  const prefix = source.slice(0, offset);
  const lineBreak = prefix.lastIndexOf("\n");
  return {
    byteOffset: byteOffset(source, offset),
    line: prefix.split("\n").length,
    column: offset - lineBreak,
  };
}

function locationAt(source: string, start: number, end: number): SourceLocation {
  return { start: positionAt(source, start), end: positionAt(source, end) };
}

function nodeText(node: SourceNode): string {
  if (node.type === "text" || node.type === "html-comment") return node.value ?? "";
  if (node.type === "image") {
    const alt = node.attributes?.find((item) => item.name === "alt")?.value;
    return typeof alt === "string" ? alt : "";
  }
  return (node.children ?? []).map(nodeText).join("");
}

function defaultClassification(sourceKind: string, frontmatter: boolean, sourceTag?: string): {
  classification: SourceClassification;
  reviewState: ReviewState;
} {
  if (frontmatter) return { classification: "editorial-metadata", reviewState: "needs-review" };
  switch (sourceKind) {
    case "heading":
      return { classification: "editorial-structure", reviewState: "preserved-editorial" };
    case "paragraph":
    case "text":
    case "list":
    case "list-item":
    case "table":
    case "blockquote":
    case "thematic-break":
      return { classification: "editorial-narrative", reviewState: "preserved-editorial" };
    case "html-element":
      if (["thead", "tbody", "tr", "th", "td", "caption", "colgroup", "col"].includes(sourceTag ?? "")) {
        return { classification: "editorial-narrative", reviewState: "preserved-editorial" };
      }
      return { classification: "presentation-markup", reviewState: "needs-review" };
    case "link":
      return { classification: "evidence-source", reviewState: "needs-review" };
    case "image":
      return { classification: "media-reference", reviewState: "needs-review" };
    case "code-block":
      return { classification: "code-example", reviewState: "preserved-editorial" };
    case "html-comment":
      return { classification: "editorial-metadata", reviewState: "preserved-editorial" };
    default:
      return { classification: "pending", reviewState: "needs-review" };
  }
}

function pointerParts(pointer: string): string[] {
  if (!pointer.startsWith("/")) return [];
  return pointer.slice(1).split("/").map((part) => part.replace(/~1/g, "/").replace(/~0/g, "~"));
}

function getJsonPointerValue(root: unknown, pointer: string): unknown {
  let current = root;
  for (const part of pointerParts(pointer)) {
    if (Array.isArray(current)) {
      if (!/^(0|[1-9]\d*)$/.test(part)) return undefined;
      current = current[Number(part)];
    } else if (typeof current === "object" && current !== null) {
      current = (current as Record<string, unknown>)[part];
    } else {
      return undefined;
    }
  }
  return current;
}

function isYamlPair(item: YamlNodeLike | YamlPairLike): item is YamlPairLike {
  return Object.hasOwn(item, "key");
}

function isYamlAlias(node: YamlNodeLike): boolean {
  return Object.getPrototypeOf(node)?.constructor?.name === "Alias";
}

function frontmatterUnits(parsed: ParsedHybridSource, issues: SemanticAdapterIssue[]): SemanticSourceUnit[] {
  if (!parsed.frontMatter) return [];
  const rawFrontMatter = parsed.frontMatter.raw;
  const newline = String.fromCharCode(10);
  const carriageReturn = String.fromCharCode(13);
  const openingLineEnd = rawFrontMatter.indexOf(newline);
  const yamlStart = openingLineEnd + 1;
  const closingIndex = rawFrontMatter.lastIndexOf("---");
  if (!rawFrontMatter.startsWith("---") || openingLineEnd < 0 ||
      closingIndex <= yamlStart || rawFrontMatter[closingIndex - 1] !== newline) {
    issues.push({
      code: "semantic-frontmatter-delimiters",
      severity: "blocking",
      path: "frontmatter",
      message: "Não foi possível isolar o conteúdo YAML entre os delimitadores do front matter.",
    });
    return [];
  }
  const rawYaml = rawFrontMatter.slice(yamlStart, closingIndex);
  const yamlSource = rawYaml.endsWith(carriageReturn) ? rawYaml.slice(0, -1) : rawYaml;
  const document = parseDocument(yamlSource, { uniqueKeys: true, prettyErrors: true });
  if (document.errors.length > 0) {
    for (const error of document.errors) {
      issues.push({
        code: "semantic-frontmatter-parse",
        severity: "blocking",
        path: "frontmatter",
        message: error.message,
      });
    }
    return [];
  }

  const root = document.contents as unknown as YamlNodeLike | null;
  let values: Record<string, unknown> | null;
  try {
    values = document.toJS() as Record<string, unknown> | null;
  } catch (error) {
    issues.push({
      code: "semantic-frontmatter-materialization",
      severity: "blocking",
      path: "frontmatter",
      message: error instanceof Error ? error.message : "Não foi possível materializar os valores YAML.",
    });
    return [];
  }
  if (!root || !Array.isArray(root.items) || !values || typeof values !== "object") {
    issues.push({
      code: "semantic-frontmatter-root",
      severity: "blocking",
      path: "frontmatter",
      message: "O front matter precisa ter um mapeamento YAML raiz para permitir localizadores estáveis.",
    });
    return [];
  }

  const units: SemanticSourceUnit[] = [];
  const addUnit = (pointer: string, node: YamlNodeLike, start: number, end: number) => {
    const selector: SourceSelector = { kind: "frontmatter", value: pointer };
    const value = getJsonPointerValue(values, pointer);
    const defaults = defaultClassification("frontmatter-field", true);
    const safeText = typeof value === "string" ? value : JSON.stringify(value ?? null) ?? String(value);
    units.push({
      id: parsed.origin.sourceId + "@" + parsed.sha256.slice(0, 12) + ":" + selectorKey(selector),
      selector,
      source_kind: "frontmatter-field",
      raw: rawFrontMatter.slice(yamlStart + start, yamlStart + end),
      value,
      text: safeText,
      location: locationAt(parsed.raw, yamlStart + start, yamlStart + end),
      heading_ancestors: [],
      visibility: "not-applicable",
      classification: defaults.classification,
      review_state: defaults.reviewState,
      target_refs: [],
    });
  };

  const visit = (node: YamlNodeLike, pointer: string) => {
    if (!Array.isArray(node.items)) return;
    if (node.items.some(isYamlPair)) {
      for (const rawPair of node.items) {
        if (!isYamlPair(rawPair)) continue;
        const key = rawPair.key?.value;
        if (typeof key !== "string" || !rawPair.value) {
          issues.push({
            code: "semantic-frontmatter-key",
            severity: "blocking",
            path: pointer || "frontmatter",
            message: "A adaptação exige chaves YAML textuais e valores localizáveis.",
          });
          continue;
        }
        const childPointer = pointer + "/" + escapePointerToken(key);
        if (key === "<<") {
          issues.push({
            code: "semantic-frontmatter-merge-key",
            severity: "blocking",
            path: childPointer,
            message: "Chaves YAML de merge não são expandidas implicitamente; defina os campos explicitamente antes do mapeamento.",
          });
          continue;
        }
        if (isYamlAlias(rawPair.value)) {
          issues.push({
            code: "semantic-frontmatter-alias",
            severity: "blocking",
            path: childPointer,
            message: "Aliases YAML exigem resolução de proveniência até a âncora de origem e não podem ser mapeados nesta versão.",
          });
          continue;
        }
        const start = rawPair.range?.[0] ?? rawPair.key?.range?.[0] ?? 0;
        const end = rawPair.range?.[2] ?? rawPair.range?.[1] ?? rawPair.value.range?.[2] ?? rawPair.value.range?.[1] ?? start;
        addUnit(childPointer, rawPair.value, start, end);
        visit(rawPair.value, childPointer);
      }
      return;
    }

    for (const [index, child] of node.items.entries()) {
      const childPointer = pointer + "/" + index;
      if (isYamlAlias(child)) {
        issues.push({
          code: "semantic-frontmatter-alias",
          severity: "blocking",
          path: childPointer,
          message: "Aliases YAML exigem resolução de proveniência até a âncora de origem e não podem ser mapeados nesta versão.",
        });
        continue;
      }
      const start = child.range?.[0] ?? 0;
      const end = child.range?.[2] ?? child.range?.[1] ?? start;
      addUnit(childPointer, child, start, end);
      visit(child, childPointer);
    }
  };

  visit(root, "");
  return units;
}

function nodeUnits(
  parsed: ParsedHybridSource,
  issues: SemanticAdapterIssue[],
): SemanticSourceUnit[] {
  const units: SemanticSourceUnit[] = [];
  const publicationMarked = (parsed.frontMatter?.value as Record<string, unknown> | undefined)?.publication === "marked";
  const defaultVisibility: SourceVisibility = publicationMarked ? "internal" : "unclassified";
  let activeMarker: "PUBLIC" | "INTERNAL" | null = null;

  const markerOf = (node: SourceNode): { name: "PUBLIC" | "INTERNAL"; action: "START" | "END" } | undefined => {
    if (node.type !== "html-comment") return undefined;
    const match = (node.value ?? "").trim().match(/^(PUBLIC|INTERNAL):(START|END)$/);
    return match ? { name: match[1] as "PUBLIC" | "INTERNAL", action: match[2] as "START" | "END" } : undefined;
  };

  const addTree = (node: SourceNode, visibility: SourceVisibility) => {
    const selector: SourceSelector = { kind: "node", value: node.path };
    const defaults = defaultClassification(node.type, false, node.value);
    units.push({
      id: parsed.origin.sourceId + "@" + parsed.sha256.slice(0, 12) + ":" + selectorKey(selector),
      selector,
      source_kind: node.type,
      raw: node.raw,
      ...(node.value === undefined ? {} : { value: node.value }),
      text: nodeText(node),
      location: node.location,
      heading_ancestors: [...node.headingAncestors],
      visibility,
      classification: defaults.classification,
      review_state: defaults.reviewState,
      target_refs: [],
      ...(node.attributes ? { attributes: structuredClone(node.attributes) } : {}),
      ...(node.depth === undefined ? {} : { depth: node.depth }),
      ...(node.level === undefined ? {} : { level: node.level }),
      ...(node.language === undefined ? {} : { language: node.language }),
      ...(node.tableRows ? { table_rows: structuredClone(node.tableRows) } : {}),
    });
    for (const child of node.children ?? []) addTree(child, visibility);
  };

  for (const node of parsed.nodes) {
    const marker = markerOf(node);
    if (!marker) {
      addTree(node, activeMarker === "PUBLIC" ? "public" : activeMarker === "INTERNAL" ? "internal" : defaultVisibility);
      continue;
    }

    const selector: SourceSelector = { kind: "node", value: node.path };
    units.push({
      id: parsed.origin.sourceId + "@" + parsed.sha256.slice(0, 12) + ":" + selectorKey(selector),
      selector,
      source_kind: "publication-marker",
      raw: node.raw,
      value: node.value,
      text: nodeText(node),
      location: node.location,
      heading_ancestors: [...node.headingAncestors],
      visibility: "not-applicable",
      classification: "publication-control",
      review_state: "automatic",
      target_refs: [],
    });

    if (marker.action === "START") {
      if (activeMarker) {
        issues.push({
          code: "publication-marker-nested",
          severity: "blocking",
          path: node.path,
          message: "Blocos PUBLIC/INTERNAL não podem ser aninhados.",
        });
      } else {
        activeMarker = marker.name;
      }
    } else if (activeMarker !== marker.name) {
      issues.push({
        code: "publication-marker-mismatch",
        severity: "blocking",
        path: node.path,
        message: "Marcador de encerramento não corresponde ao bloco ativo.",
      });
    } else {
      activeMarker = null;
    }
  }

  if (activeMarker) {
    issues.push({
      code: "publication-marker-unclosed",
      severity: "blocking",
      path: "body",
      message: "Bloco de publicação iniciado, mas não encerrado.",
    });
  }

  if (!publicationMarked && parsed.nodes.length > 0) {
    issues.push({
      code: "publication-mode-unmarked",
      severity: "blocking",
      path: "frontmatter.publication",
      message: "Conteúdo do corpo não tem política explícita de visibilidade; declare publication: marked e delimite os blocos.",
    });
  }
  return units;
}

function readValue(unit: SemanticSourceUnit, extractor: SourceValueExtractor): unknown {
  switch (extractor.kind) {
    case "value": return unit.value;
    case "text": return unit.text;
    case "raw": return unit.raw;
    case "attribute": {
      const nodeAttribute = unit.source_kind === "image" || unit.source_kind === "link" || unit.source_kind === "html-element"
        ? unit.value
        : undefined;
      const match = unit.attributes?.find((item) => item.name === extractor.name);
      return match?.value ?? (nodeAttribute && typeof nodeAttribute === "object"
        ? (nodeAttribute as Record<string, unknown>)[extractor.name]
        : undefined);
    }
  }
}

function setJsonPointer(target: Record<string, unknown>, pointer: string, value: unknown): boolean {
  if (!pointer.startsWith("/") || pointer === "/") return false;
  const parts = pointerParts(pointer);
  if (parts.length === 0 || parts.some((part) => ["__proto__", "prototype", "constructor"].includes(part))) return false;

  let current: unknown = target;
  for (const part of parts.slice(0, -1)) {
    if (Array.isArray(current)) {
      if (!/^(0|[1-9]\d*)$/.test(part)) return false;
      const index = Number(part);
      if (index >= current.length) return false;
      current = current[index];
      continue;
    }
    if (typeof current !== "object" || current === null) return false;
    const object = current as Record<string, unknown>;
    if (object[part] === undefined || object[part] === null) object[part] = {};
    current = object[part];
  }

  const finalKey = parts.at(-1)!;
  if (["id", "type", "scope", "trip_id", "schema_version"].includes(finalKey)) return false;
  if (Array.isArray(current)) {
    if (!/^(0|[1-9]\d*)$/.test(finalKey)) return false;
    const index = Number(finalKey);
    if (index >= current.length) return false;
    const existing = current[index];
    if (existing !== undefined && existing !== null && existing !== "" &&
        JSON.stringify(existing) !== JSON.stringify(value)) return false;
    current[index] = value;
    return true;
  }
  if (typeof current !== "object" || current === null) return false;
  const object = current as Record<string, unknown>;
  const existing = object[finalKey];
  if (existing !== undefined && existing !== null && existing !== "" &&
      JSON.stringify(existing) !== JSON.stringify(value)) return false;
  object[finalKey] = value;
  return true;
}

function schemaNameFor(type: string): string | undefined {
  return schemaByType[type];
}

function addDomainSchemaIssues(
  manifest: Record<string, unknown>,
  sharedRecords: DomainRecord[],
  tripRecords: DomainRecord[],
  validators: ReturnType<typeof createDomainSchemaValidators>,
  issues: SemanticAdapterIssue[],
): void {
  const manifestValidator = validators.get("https://trip-planner.local/schemas/trip-manifest.schema.json");
  if (!manifestValidator || !manifestValidator(manifest)) {
    for (const error of manifestValidator?.errors ?? []) {
      issues.push({
        code: "manifest-schema-invalid",
        severity: "blocking",
        path: "manifest" + error.instancePath,
        message: error.message ?? "Manifesto inválido.",
      });
    }
    if (!manifestValidator) issues.push({ code: "manifest-schema-missing", severity: "blocking", path: "manifest", message: "Schema do manifesto não foi registrado." });
  }

  for (const record of [...sharedRecords, ...tripRecords]) {
    const schemaName = schemaNameFor(record.type);
    const validator = schemaName
      ? validators.get("https://trip-planner.local/schemas/domain/" + schemaName + ".schema.json")
      : undefined;
    if (!validator) {
      issues.push({
        code: "record-schema-missing",
        severity: "blocking",
        path: "records[" + record.id + "]",
        message: "Não há schema registrado para o tipo " + record.type + ".",
      });
      continue;
    }
    const { scope: _scope, ...payload } = record;
    if (!validator(payload)) {
      for (const error of validator.errors ?? []) {
        issues.push({
          code: "record-schema-invalid",
          severity: "blocking",
          path: "records[" + record.id + "]" + error.instancePath,
          message: error.message ?? "Registro inválido.",
        });
      }
    }
  }
}

function stripScope(record: DomainRecord): Record<string, unknown> {
  const { scope: _scope, ...payload } = record;
  return payload;
}

/**
 * Applies only exact, reviewed selectors and explicit field mappings.
 * It never infers entity identity or domain type from headings or visible text.
 * Envelopes are returned in memory only; this function performs no I/O.
 */
export function adaptHybridSourceToDomain(
  parsed: ParsedHybridSource,
  plan: SemanticAdapterPlan,
  asOf = "2026-12-26",
): SemanticAdapterResult {
  const issues: SemanticAdapterIssue[] = parsed.issues.map((item) => ({
    code: item.code,
    severity: item.severity,
    path: item.location ? "source:" + item.location.start.line : "source",
    message: item.message,
  }));

  const units = [
    ...frontmatterUnits(parsed, issues),
    ...nodeUnits(parsed, issues),
  ];
  const unitBySelector = new Map(units.map((unit) => [selectorKey(unit.selector), unit]));
  const manifest = structuredClone(plan.manifest);
  const sharedRecords = structuredClone(plan.shared_records);
  const tripRecords = structuredClone(plan.trip_records);
  const allRecords = [...sharedRecords, ...tripRecords];
  const appliedSelectors = new Set<string>();
  const assignedFields = new Map<string, string>();
  const fieldProvenance: SemanticFieldProvenance[] = [];
  let fieldMappingsTotal = 0;

  const seenRuleIds = new Set<string>();
  for (const rule of plan.rules) {
    if (!rule.id.trim() || seenRuleIds.has(rule.id)) {
      issues.push({
        code: "mapping-rule-id-duplicate",
        severity: "blocking",
        path: rule.id || "mapping-rules",
        message: "Cada regra precisa de um ID não vazio e único.",
      });
      continue;
    }
    seenRuleIds.add(rule.id);
    const key = selectorKey(rule.selector);
    const unit = unitBySelector.get(key);
    if (!unit) {
      issues.push({
        code: "mapping-source-not-found",
        severity: "blocking",
        path: rule.id,
        message: "A regra " + rule.id + " não encontrou o seletor " + key + ".",
      });
      continue;
    }
    if (appliedSelectors.has(key)) {
      issues.push({
        code: "mapping-source-ambiguous",
        severity: "blocking",
        path: rule.id,
        message: "Mais de uma regra foi associada ao mesmo seletor " + key + ".",
      });
      continue;
    }
    appliedSelectors.add(key);
    unit.classification = rule.classification;
    unit.review_state = rule.review_state;
    unit.target_refs = structuredClone(rule.target_refs ?? []);
    unit.rule_id = rule.id;

    for (const mapping of rule.field_mappings ?? []) {
      fieldMappingsTotal += 1;
      const value = readValue(unit, mapping.extract);
      if (value === undefined) {
        issues.push({
          code: "mapping-value-missing",
          severity: "blocking",
          path: rule.id + ":" + mapping.target.path,
          message: "A origem não fornece valor para o campo de destino.",
        });
        continue;
      }

      let target: Record<string, unknown> | undefined;
      let targetKey: string;
      if (mapping.target.kind === "manifest") {
        target = manifest;
        targetKey = "manifest:" + mapping.target.path;
      } else {
        const targetReference = mapping.target.reference;
        if (!unit.target_refs.some((reference) =>
          reference.scope === targetReference.scope &&
          reference.type === targetReference.type &&
          reference.id === targetReference.id
        )) {
          issues.push({
            code: "mapping-target-not-declared",
            severity: "blocking",
            path: rule.id,
            message: "O registro de destino do campo precisa constar em target_refs da unidade de origem.",
          });
          continue;
        }
        const record = allRecords.find((item) =>
          item.scope === targetReference.scope &&
          item.type === targetReference.type &&
          item.id === targetReference.id,
        );
        if (!record) {
          issues.push({
            code: "mapping-target-not-found",
            severity: "blocking",
            path: rule.id,
            message: "Registro de destino não encontrado: " + targetReference.scope + ":" + targetReference.type + ":" + targetReference.id,
          });
          continue;
        }
        if (["id", "type", "scope"].includes(mapping.target.path.split("/").filter(Boolean).at(-1) ?? "")) {
          issues.push({
            code: "mapping-identity-mutation",
            severity: "blocking",
            path: rule.id,
            message: "Regras de campo não podem alterar ID, type ou scope.",
          });
          continue;
        }
        target = record;
        targetKey = targetReference.scope + ":" + targetReference.id + ":" + mapping.target.path;
      }

      const serializedValue = JSON.stringify(value) ?? "undefined";
      const previous = assignedFields.get(targetKey);
      if (previous !== undefined && previous !== serializedValue) {
        issues.push({
          code: "mapping-field-conflict",
          severity: "blocking",
          path: targetKey,
          message: "Duas unidades de origem atribuem valores diferentes ao mesmo campo.",
        });
        continue;
      }
      if (!setJsonPointer(target, mapping.target.path, value)) {
        issues.push({
          code: "mapping-field-write",
          severity: "blocking",
          path: targetKey,
          message: "Campo de destino inválido ou já preenchido com outro valor.",
        });
        continue;
      }
      assignedFields.set(targetKey, serializedValue);
      fieldProvenance.push({
        target: structuredClone(mapping.target),
        source_unit_id: unit.id,
        source_selector: structuredClone(unit.selector),
        source_kind: unit.source_kind,
        source_sha256: parsed.sha256,
        source_location: structuredClone(unit.location),
        rule_id: rule.id,
        rule_version: rule.version,
        extractor: structuredClone(mapping.extract),
      });
    }
  }

  for (const unit of units) {
    if (unit.review_state === "needs-review" || unit.classification === "pending") {
      issues.push({
        code: "source-unit-pending",
        severity: "blocking",
        path: selectorKey(unit.selector),
        message: "Unidade de origem ainda não foi classificada/revisada para transformação.",
      });
    }
    if (unit.visibility === "unclassified") {
      issues.push({
        code: "source-visibility-unclassified",
        severity: "blocking",
        path: selectorKey(unit.selector),
        message: "Visibilidade da unidade não está explicitamente classificada.",
      });
    }
    for (const reference of unit.target_refs) {
      const [referenceIssue] = validateReferences([reference], allRecords);
      if (referenceIssue) {
        issues.push({
          code: referenceIssue.code,
          severity: "blocking",
          path: selectorKey(unit.selector),
          message: referenceIssue.message,
        });
      }
    }
  }

  const dataset: DomainDataset = {
    manifest: manifest as unknown as TripManifest,
    sharedRecords,
    records: tripRecords,
  };
  const validators = createDomainSchemaValidators();
  addDomainSchemaIssues(manifest, sharedRecords, tripRecords, validators, issues);
  for (const item of validateDomain(dataset, asOf)) {
    issues.push({
      code: item.code,
      severity: item.severity === "informational" ? "warning" : item.severity,
      path: item.path,
      message: item.message,
    });
  }

  const sharedEnvelope = {
    schema_version: String(manifest.schema_version ?? ""),
    records: sharedRecords.map(stripScope),
  };
  const tripEnvelope = {
    schema_version: String(manifest.schema_version ?? ""),
    trip_id: String(manifest.trip_id ?? ""),
    records: tripRecords.map(stripScope),
  };
  const sharedEnvelopeValidator = validators.get("https://trip-planner.local/schemas/common/shared-aggregate-envelope.schema.json");
  const tripEnvelopeValidator = validators.get("https://trip-planner.local/schemas/common/trip-aggregate-envelope.schema.json");
  if (!sharedEnvelopeValidator || !sharedEnvelopeValidator(sharedEnvelope)) {
    issues.push({ code: "shared-envelope-invalid", severity: "blocking", path: "sharedEnvelope", message: "Envelope compartilhado inválido." });
  }
  if (!tripEnvelopeValidator || !tripEnvelopeValidator(tripEnvelope)) {
    issues.push({ code: "trip-envelope-invalid", severity: "blocking", path: "tripEnvelope", message: "Envelope da viagem inválido." });
  }

  const classifiedUnits = units.filter((unit) => unit.classification !== "pending").length;
  const reviewedUnits = units.filter((unit) => unit.review_state !== "needs-review").length;
  const mappedUnitIds = new Set(fieldProvenance.map((item) => item.source_unit_id));
  const mappedUnits = units.filter((unit) => unit.target_refs.length > 0 || mappedUnitIds.has(unit.id)).length;
  const mappedFields = fieldProvenance.length;
  const blocking = issues.some((item) => item.severity === "blocking");
  return {
    source: {
      source_id: parsed.origin.sourceId,
      logical_path: parsed.origin.logicalPath,
      sha256: parsed.sha256,
    },
    units,
    field_provenance: fieldProvenance,
    dataset,
    ...(blocking ? {} : { envelopes: { shared: sharedEnvelope, trip: tripEnvelope } }),
    coverage: {
      total_units: units.length,
      classified_units: classifiedUnits,
      reviewed_units: reviewedUnits,
      mapped_units: mappedUnits,
      mapped_fields: mappedFields,
      field_mappings_total: fieldMappingsTotal,
      field_mappings_with_provenance: mappedFields,
      classification_percent: units.length ? Math.round(classifiedUnits / units.length * 10000) / 100 : 100,
      review_percent: units.length ? Math.round(reviewedUnits / units.length * 10000) / 100 : 100,
      provenance_percent: fieldMappingsTotal ? Math.round(mappedFields / fieldMappingsTotal * 10000) / 100 : 100,
    },
    issues,
    blocking,
  };
}
