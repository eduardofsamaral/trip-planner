import type { DomainDataset, DomainRecord } from "./semantic-validation.js";
import type { PublicationStage, SelectedEditorialBlock, SiteVisibility } from "./publication-staging.js";

export interface PublicationPlace {
  id: string;
  name: string;
  placeType?: string;
  countryCode?: string;
}

export interface PublicationVisitGroup {
  id: string;
  groupType: string;
  title: string;
  places: PublicationPlace[];
  overnightCount?: number;
  parentGroupId?: string;
  notes?: string;
}

export interface PublicationRouteStage {
  id: string;
  sequence: number;
  from: PublicationPlace;
  to: PublicationPlace;
  overnights?: number;
  notes?: string;
}

interface PublicationDayEntryBase {
  id: string;
  sequence: number;
  title: string;
  certainty?: string;
  notes?: string;
}

export interface PublicationActivityEntry extends PublicationDayEntryBase {
  kind: "activity";
  activityType?: string;
}

export interface PublicationTransportEntry extends PublicationDayEntryBase {
  kind: "transport";
  mode?: string;
  from: PublicationPlace;
  to: PublicationPlace;
}

export interface PublicationExcursionEntry extends PublicationDayEntryBase {
  kind: "excursion";
  departureBase: PublicationPlace;
  destinations: PublicationPlace[];
  transportMode?: string;
  overnightCount?: number;
  exceptionCode?: string;
  exceptionJustification?: string;
}

export type PublicationDayEntry =
  | PublicationActivityEntry
  | PublicationTransportEntry
  | PublicationExcursionEntry;

export interface PublicationDayPlan {
  id: string;
  dayNumber: number;
  localDate?: string;
  title: string;
  summary?: string;
  kind: string;
  base?: PublicationPlace;
  overnightPlace?: PublicationPlace;
  entries: PublicationDayEntry[];
  notes?: string;
}

export interface PublicationMedia {
  id: string;
  role: string;
  position?: number;
  uri: string;
  alt: string;
  caption?: string;
  credit?: string;
  license?: string;
}

export interface UncomposedEditorialBlock {
  index: number;
  sourceRange: SelectedEditorialBlock["sourceRange"];
}

export interface PublicationCompositionIssue {
  code: string;
  message: string;
  path?: string;
}

export interface PublicationDocument {
  status: "ready" | "partial" | "withheld" | "blocked";
  trip: {
    id: string;
    title: string;
    planningStatus?: string;
    siteVisibility: SiteVisibility;
    travelWindow?: { start?: string; end?: string; flexible?: boolean };
  };
  places: PublicationPlace[];
  visitGroups: PublicationVisitGroup[];
  routeStages: PublicationRouteStage[];
  dayPlans: PublicationDayPlan[];
  budgetItems: DomainRecord[];
  editorialItems: DomainRecord[];
  media: PublicationMedia[];
  coverage: {
    selectedEditorialBlockCount: number;
    uncomposedEditorialBlocks: UncomposedEditorialBlock[];
    editorialRecordCount: number;
  };
  issues: PublicationCompositionIssue[];
}

const isObject = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value);

const asString = (value: unknown): string | undefined =>
  typeof value === "string" && value.length > 0 ? value : undefined;

const asNumber = (value: unknown): number | undefined =>
  typeof value === "number" && Number.isFinite(value) ? value : undefined;

type Reference = { scope: "shared" | "trip"; type: string; id: string };

const asReference = (value: unknown): Reference | undefined => {
  if (!isObject(value) || (value.scope !== "shared" && value.scope !== "trip") ||
      typeof value.type !== "string" || typeof value.id !== "string") return undefined;
  return value as Reference;
};

const referenceKey = (reference: Reference): string =>
  `${reference.scope}:${reference.type}:${reference.id}`;

const recordKey = (record: DomainRecord): string =>
  `${String(record.scope)}:${String(record.type)}:${String(record.id)}`;

function toPlace(record: DomainRecord): PublicationPlace {
  return {
    id: record.id,
    name: asString(record.name) ?? record.id,
    ...(asString(record.place_type) ? { placeType: asString(record.place_type) } : {}),
    ...(asString(record.country_code) ? { countryCode: asString(record.country_code) } : {}),
  };
}

function resolvePlace(
  value: unknown,
  index: Map<string, DomainRecord>,
  path: string,
  issues: PublicationCompositionIssue[],
): PublicationPlace | undefined {
  const reference = asReference(value);
  if (!reference || reference.type !== "Place") {
    issues.push({ code: "publication-place-reference-invalid", message: "A composição exige uma referência tipada a Place.", path });
    return undefined;
  }
  const record = index.get(referenceKey(reference));
  if (!record) {
    issues.push({ code: "publication-place-reference-unresolved", message: "A referência de lugar não foi encontrada no dataset.", path });
    return undefined;
  }
  return toPlace(record);
}

function resolveDayEntry(
  value: unknown,
  index: Map<string, DomainRecord>,
  path: string,
  issues: PublicationCompositionIssue[],
): PublicationDayEntry | undefined {
  if (!isObject(value)) {
    issues.push({ code: "publication-day-entry-invalid", message: "A entrada do dia precisa conter uma referência tipada.", path });
    return undefined;
  }
  const reference = asReference(value.item_ref);
  if (!reference || !["Activity", "TransportLeg", "Excursion"].includes(reference.type)) {
    issues.push({ code: "publication-day-entry-reference-invalid", message: "A entrada do dia exige uma referência tipada a Activity, TransportLeg ou Excursion.", path });
    return undefined;
  }
  const record = index.get(referenceKey(reference));
  if (!record || record.type !== reference.type) {
    issues.push({ code: "publication-day-entry-reference-unresolved", message: "O registro referenciado pela entrada do dia não foi encontrado no dataset.", path });
    return undefined;
  }
  const sequence = asNumber(value.sequence) ?? 0;
  const title = asString(record.title) ?? record.id;
  const certainty = asString(record.certainty);
  const notes = asString(record.notes);

  if (reference.type === "Activity") {
    return {
      kind: "activity",
      id: record.id,
      sequence,
      title,
      ...(asString(record.activity_type) ? { activityType: asString(record.activity_type) } : {}),
      ...(certainty ? { certainty } : {}),
      ...(notes ? { notes } : {}),
    };
  }

  if (reference.type === "TransportLeg") {
    const from = resolvePlace(record.from, index, path + ".from", issues);
    const to = resolvePlace(record.to, index, path + ".to", issues);
    if (!from || !to) return undefined;
    return {
      kind: "transport",
      id: record.id,
      sequence,
      title: asString(record.title) ?? (from.name + " → " + to.name),
      mode: asString(record.mode),
      from,
      to,
      ...(certainty ? { certainty } : {}),
      ...(notes ? { notes } : {}),
    };
  }

  const departureBase = resolvePlace(record.departure_base, index, path + ".departure_base", issues);
  const destinations = (Array.isArray(record.destinations) ? record.destinations : [])
    .map((destination, position) => resolvePlace(destination, index, path + ".destinations[" + position + "]", issues))
    .filter((place): place is PublicationPlace => place !== undefined);
  if (!departureBase) return undefined;
  return {
    kind: "excursion",
    id: record.id,
    sequence,
    title,
    departureBase,
    destinations,
    ...(asString(record.transport_mode) ? { transportMode: asString(record.transport_mode) } : {}),
    ...(asNumber(record.overnight_count) !== undefined ? { overnightCount: asNumber(record.overnight_count) } : {}),
    ...(certainty ? { certainty } : {}),
    ...(notes ? { notes } : {}),
    ...(asString(record.exception_code) ? { exceptionCode: asString(record.exception_code) } : {}),
    ...(asString(record.exception_justification) ? { exceptionJustification: asString(record.exception_justification) } : {}),
  };
}

const editorialTypes = new Set([
  "AttractionEditorial",
  "FoodEditorial",
  "RestaurantEditorial",
  "StayEditorial",
  "CityEditorial",
]);

/**
 * Builds a renderer-neutral publication document from validated domain data
 * and explicitly staged public source blocks.
 *
 * This adapter never evaluates Liquid, renders HTML, parses presentation
 * classes, or copies legacy source into the publication model. Until a
 * selected source block has an explicit typed editorial representation, the
 * document remains partial and cannot be treated as publishable.
 */
export function composePublicationDocument(
  dataset: DomainDataset,
  stage: PublicationStage,
): PublicationDocument {
  const issues: PublicationCompositionIssue[] = [];
  const manifest = dataset.manifest;
  const siteVisibility = manifest.site_visibility === "withheld" ? "withheld" : "public";
  const empty: Omit<PublicationDocument, "status" | "issues"> = {
    trip: {
      id: manifest.trip_id,
      title: asString(manifest.title) ?? manifest.trip_id,
      ...(asString(manifest.planning_status) ? { planningStatus: asString(manifest.planning_status) } : {}),
      siteVisibility,
      ...(isObject(manifest.travel_window) ? { travelWindow: manifest.travel_window as { start?: string; end?: string; flexible?: boolean } } : {}),
    },
    places: [] as PublicationPlace[],
    visitGroups: [] as PublicationVisitGroup[],
    routeStages: [] as PublicationRouteStage[],
    dayPlans: [] as PublicationDayPlan[],
    budgetItems: [] as DomainRecord[],
    editorialItems: [] as DomainRecord[],
    media: [] as PublicationMedia[],
    coverage: {
      selectedEditorialBlockCount: stage.selectedBlocks.length,
      uncomposedEditorialBlocks: stage.selectedBlocks.map(({ index, sourceRange }) => ({ index, sourceRange })),
      editorialRecordCount: 0,
    },
  };

  if (stage.status === "blocked") {
    return { ...empty, status: "blocked", issues: stage.issues.map((item) => ({ code: item.code, message: item.message, ...(item.sourceLine ? { path: `line:${item.sourceLine}` } : {}) })) };
  }
  if (stage.status === "withheld" || siteVisibility === "withheld") {
    return { ...empty, status: "withheld", issues: [] };
  }
  if (manifest.site_visibility !== "public") {
    issues.push({ code: "publication-visibility-mismatch", message: "O manifesto precisa declarar site_visibility: public para compor uma página pública.", path: "manifest.site_visibility" });
  }

  const allRecords = [...(dataset.sharedRecords ?? []), ...dataset.records];
  const index = new Map(allRecords.map((record) => [recordKey(record), record]));
  const recordsOf = (type: string) => dataset.records.filter((record) => record.type === type);

  const places = allRecords.filter((record) => record.type === "Place").map(toPlace);
  const visitGroups = recordsOf("VisitGroup").map((record): PublicationVisitGroup => {
    const references = Array.isArray(record.places) ? record.places : [];
    const resolved = references.map((reference, position) =>
      resolvePlace(reference, index, `VisitGroup[${record.id}].places[${position}]`, issues),
    ).filter((place): place is PublicationPlace => place !== undefined);
    const parent = asReference(record.parent_group);
    return {
      id: record.id,
      groupType: asString(record.group_type) ?? "unclassified",
      title: asString(record.title) ?? record.id,
      places: resolved,
      ...(asNumber(record.overnight_count) !== undefined ? { overnightCount: asNumber(record.overnight_count) } : {}),
      ...(parent ? { parentGroupId: parent.id } : {}),
      ...(asString(record.notes) ? { notes: asString(record.notes) } : {}),
    };
  });

  const routeStages = recordsOf("RouteStage").map((record): PublicationRouteStage | undefined => {
    const from = resolvePlace(record.from, index, `RouteStage[${record.id}].from`, issues);
    const to = resolvePlace(record.to, index, `RouteStage[${record.id}].to`, issues);
    if (!from || !to) return undefined;
    return {
      id: record.id,
      sequence: asNumber(record.sequence) ?? 0,
      from,
      to,
      ...(asNumber(record.overnights) !== undefined ? { overnights: asNumber(record.overnights) } : {}),
      ...(asString(record.notes) ? { notes: asString(record.notes) } : {}),
    };
  }).filter((item): item is PublicationRouteStage => item !== undefined)
    .sort((a, b) => a.sequence - b.sequence);

  const dayPlans = recordsOf("DayPlan").map((record): PublicationDayPlan => {
    const base = record.base_ref
      ? resolvePlace(record.base_ref, index, `DayPlan[${record.id}].base_ref`, issues)
      : undefined;
    const overnightPlace = record.overnight_place
      ? resolvePlace(record.overnight_place, index, `DayPlan[${record.id}].overnight_place`, issues)
      : undefined;
    return {
      id: record.id,
      dayNumber: asNumber(record.day_number) ?? 0,
      title: asString(record.title) ?? record.id,
      kind: asString(record.kind) ?? "unclassified",
      ...(asString(record.local_date) ? { localDate: asString(record.local_date) } : {}),
      ...(asString(record.summary) ? { summary: asString(record.summary) } : {}),
      ...(base ? { base } : {}),
      ...(overnightPlace ? { overnightPlace } : {}),
      entries: (Array.isArray(record.entries) ? record.entries : [])
        .map((entry, position) => resolveDayEntry(entry, index, `DayPlan[${record.id}].entries[${position}]`, issues))
        .filter((entry): entry is PublicationDayEntry => entry !== undefined)
        .sort((a, b) => a.sequence - b.sequence),
      ...(asString(record.notes) ? { notes: asString(record.notes) } : {}),
    };
  }).sort((a, b) => a.dayNumber - b.dayNumber);

  const budgetItems = recordsOf("BudgetItem");
  const editorialItems = dataset.records.filter((record) => editorialTypes.has(String(record.type)));
  const mediaAssets = new Map(allRecords.filter((record) => record.type === "MediaAsset").map((record) => [recordKey(record), record]));
  const media: PublicationMedia[] = recordsOf("MediaUsage")
    .filter((usage) => usage.visibility === "public")
    .flatMap((usage) => {
      const assetReference = asReference(usage.asset);
      const asset = assetReference ? mediaAssets.get(referenceKey(assetReference)) : undefined;
      if (!asset || typeof asset.uri !== "string") {
        issues.push({ code: "publication-media-asset-unresolved", message: "Uso público de mídia sem ativo resolvido.", path: `MediaUsage[${usage.id}].asset` });
        return [];
      }
      return [{
        id: usage.id,
        role: asString(usage.role) ?? "other",
        ...(asNumber(usage.position) !== undefined ? { position: asNumber(usage.position) } : {}),
        uri: asset.uri,
        alt: asString(usage.alt) ?? asString(asset.alt_default) ?? "",
        ...(asString(usage.caption) ? { caption: asString(usage.caption) } : {}),
        ...(asString(asset.credit) ? { credit: asString(asset.credit) } : {}),
        ...(asString(asset.license) ? { license: asString(asset.license) } : {}),
      }];
    }).sort((a, b) => (a.position ?? Number.MAX_SAFE_INTEGER) - (b.position ?? Number.MAX_SAFE_INTEGER));

  const uncomposedEditorialBlocks = stage.selectedBlocks.map(({ index, sourceRange }) => ({ index, sourceRange }));
  const hasUncomposedSource = uncomposedEditorialBlocks.length > 0;
  const status = issues.length > 0 ? "blocked" : hasUncomposedSource ? "partial" : "ready";

  return {
    ...empty,
    status,
    places,
    visitGroups,
    routeStages,
    dayPlans,
    budgetItems,
    editorialItems,
    media,
    coverage: {
      selectedEditorialBlockCount: stage.selectedBlocks.length,
      uncomposedEditorialBlocks,
      editorialRecordCount: editorialItems.length,
    },
    issues,
  };
}
