import type { DomainDataset, DomainRecord } from "./semantic-validation.js";
import type { TypedReference } from "./references.js";
import type { EditorialRecord } from "./editorial-records.js";
import { validatePublicationPlan, type PublicationPlan } from "./publication-plan.js";

export interface PublicationPlace {
  id: string;
  name: string;
  placeType?: string;
  countryCode?: string;
  parentId?: string;
  coordinates?: { latitude: number; longitude: number };
}

export interface PublicationVisitGroup {
  id: string;
  groupType: string;
  title: string;
  places: PublicationPlace[];
  overnightCount?: number;
  parentGroupId?: string;
  parentGroupTitle?: string;
  statusState?: "primary" | "optional" | "suggestion";
  durationLabel?: string;
  description?: string;
  routeLabel?: string;
  subtitle?: string;
  notes?: string;
}

export interface PublicationRouteStage {
  id: string;
  sequence: number;
  groupId?: string;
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
  mobilityModes?: string[];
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
  source_uri?: string;
}

export interface PublicationBudgetCategoryTotal {
  category: string;
  currency: string;
  amountMin: number;
  amountMax: number;
  itemCount: number;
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
    summary?: string;
    subtitle?: string;
    planningStatus?: string;
    siteVisibility: "public" | "withheld";
    travelWindow?: { start?: string; end?: string; flexible?: boolean };
  };
  places: PublicationPlace[];
  visitGroups: PublicationVisitGroup[];
  routeStages: PublicationRouteStage[];
  dayPlans: PublicationDayPlan[];
  budgetItems: DomainRecord[];
  budgetSummary?: DomainRecord;
  includedBudgetItems: DomainRecord[];
  optionalBudgetItems: DomainRecord[];
  budgetSubtotals: { currency: string; amountMin: number; amountMax: number; itemCount: number }[];
  budgetCategoryTotals: PublicationBudgetCategoryTotal[];
  editorialItems: EditorialRecord[];
  editorialPreviewItems: EditorialRecord[];
  media: PublicationMedia[];
  coverage: {
    inventoryStatus: "complete" | "incomplete";
    publicEditorialUnitCount: number;
    migratedEditorialUnitCount: number;
    pendingEditorialUnitCount: number;
    excludedEditorialUnitCount: number;
    internalEditorialUnitCount: number;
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
    ...(asReference(record.parent)?.id ? { parentId: asReference(record.parent)?.id } : {}),
    ...(isObject(record.coordinates) && asNumber(record.coordinates.latitude) !== undefined && asNumber(record.coordinates.longitude) !== undefined
      ? { coordinates: { latitude: asNumber(record.coordinates.latitude)!, longitude: asNumber(record.coordinates.longitude)! } }
      : {}),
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
      ...(Array.isArray(record.mobility_modes) ? { mobilityModes: record.mobility_modes.filter((mode): mode is string => typeof mode === "string") } : {}),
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

/**
 * Builds a renderer-neutral publication document from canonical domain data
 * and a validated, source-independent Publication Plan. Source locators are
 * retained for traceability only; no Markdown is read or interpreted here.
 */
export function composePublicationDocument(
  dataset: DomainDataset,
  plan: PublicationPlan,
): PublicationDocument {
  const issues: PublicationCompositionIssue[] = [];
  const manifest = dataset.manifest;
  const siteVisibility = manifest.site_visibility === "withheld" ? "withheld" : "public";
  const planResult = validatePublicationPlan(plan, dataset);
  issues.push(...planResult.issues.map((item) => ({ code: item.code, message: item.message, path: item.path })));
  const empty: Omit<PublicationDocument, "status" | "issues"> = {
    trip: {
      id: manifest.trip_id,
      title: asString(manifest.title) ?? manifest.trip_id,
      ...(asString(manifest.summary) ? { summary: asString(manifest.summary) } : {}),
      ...(asString(manifest.subtitle) ? { subtitle: asString(manifest.subtitle) } : {}),
      ...(asString(manifest.planning_status) ? { planningStatus: asString(manifest.planning_status) } : {}),
      siteVisibility,
      ...(isObject(manifest.travel_window) ? { travelWindow: manifest.travel_window as { start?: string; end?: string; flexible?: boolean } } : {}),
    },
    places: [] as PublicationPlace[],
    visitGroups: [] as PublicationVisitGroup[],
    routeStages: [] as PublicationRouteStage[],
    dayPlans: [] as PublicationDayPlan[],
    budgetItems: [] as DomainRecord[],
    budgetSummary: undefined,
    includedBudgetItems: [] as DomainRecord[],
    optionalBudgetItems: [] as DomainRecord[],
    budgetSubtotals: [] as { currency: string; amountMin: number; amountMax: number; itemCount: number }[],
    budgetCategoryTotals: [] as PublicationBudgetCategoryTotal[],
    editorialItems: [] as EditorialRecord[],
    editorialPreviewItems: [] as EditorialRecord[],
    media: [] as PublicationMedia[],
    coverage: {
      ...planResult.coverage,
      editorialRecordCount: planResult.editorialItems.length,
    },
  };

  if (siteVisibility === "withheld") {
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
    const groupType = asString(record.group_type) ?? "unclassified";
    const subtitle = asString(record.subtitle);
    if (groupType === "base" && !subtitle) {
      issues.push({
        code: "publication-visit-group-subtitle-required",
        message: "Toda cidade-base publicada precisa de um subtítulo editorial.",
        path: `VisitGroup[${record.id}].subtitle`,
      });
    }
    return {
      id: record.id,
      groupType,
      title: asString(record.title) ?? record.id,
      places: resolved,
      ...(asNumber(record.overnight_count) !== undefined ? { overnightCount: asNumber(record.overnight_count) } : {}),
      ...(parent ? { parentGroupId: parent.id } : {}),
      ...(parent && asString(index.get(referenceKey(parent))?.title) ? { parentGroupTitle: asString(index.get(referenceKey(parent))?.title) } : {}),
      ...(asString(record.status_state) && ["primary", "optional", "suggestion"].includes(String(record.status_state)) ? { statusState: record.status_state as "primary" | "optional" | "suggestion" } : {}),
      ...(asString(record.duration_label) ? { durationLabel: asString(record.duration_label) } : {}),
      ...(asString(record.description) ? { description: asString(record.description) } : {}),
      ...(asString(record.route_label) ? { routeLabel: asString(record.route_label) } : {}),
      ...(subtitle ? { subtitle } : {}),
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
      ...(asReference(record.group)?.type === "VisitGroup" ? { groupId: asReference(record.group)!.id } : {}),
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
  const budgetSummary = recordsOf("TripBudgetSummary")[0];
  const budgetItemById = new Map(budgetItems.map((item) => [item.id, item]));
  const budgetReferences = (value: unknown) => Array.isArray(value)
    ? value.map(asReference).filter((reference): reference is TypedReference => Boolean(reference && reference.type === "BudgetItem"))
    : [];
  const includedBudgetItems = budgetReferences(budgetSummary?.included_item_refs)
    .map((reference) => budgetItemById.get(reference.id)).filter((item): item is DomainRecord => Boolean(item));
  const optionalBudgetItems = budgetReferences(budgetSummary?.optional_item_refs)
    .map((reference) => budgetItemById.get(reference.id)).filter((item): item is DomainRecord => Boolean(item));
  const subtotalMap = new Map<string, { amountMin: number; amountMax: number; itemCount: number }>();
  for (const item of includedBudgetItems) {
    const currency = asString(item.currency);
    const quantity = asNumber(item.quantity);
    const amountMin = asNumber(item.amount_min);
    const amountMax = asNumber(item.amount_max);
    if (!currency || quantity === undefined || amountMin === undefined || amountMax === undefined) continue;
    const current = subtotalMap.get(currency) ?? { amountMin: 0, amountMax: 0, itemCount: 0 };
    current.amountMin += amountMin * quantity;
    current.amountMax += amountMax * quantity;
    current.itemCount += 1;
    subtotalMap.set(currency, current);
  }
  const budgetSubtotals = [...subtotalMap.entries()]
    .map(([currency, values]) => ({ currency, ...values }))
    .sort((left, right) => left.currency.localeCompare(right.currency));

  // The summary groups included costs into the nine editorial categories.
  // Category values are converted to the declared base currency only when the
  // summary supplies a dated exchange rate backed by current Evidence.
  const baseCurrency = asString(budgetSummary?.base_currency);
  const exchangeRates = new Map<string, number>();
  for (const rawRate of Array.isArray(budgetSummary?.exchange_rates) ? budgetSummary.exchange_rates : []) {
    if (!isObject(rawRate)) continue;
    const from = asString(rawRate.from_currency);
    const to = asString(rawRate.to_currency);
    const rate = asNumber(rawRate.rate);
    if (from && to && rate !== undefined && rate > 0) exchangeRates.set(from + ":" + to, rate);
  }
  const summaryCategoryBySource: Record<string, string> = {
    international_airfare: "international_airfare",
    accommodation: "accommodation",
    meals: "meals",
    domestic_transport: "internal_transport",
    intercity_transport: "internal_transport",
    local_transport: "internal_transport",
    internal_transport: "internal_transport",
    excursions: "excursions",
    attraction_admission: "attractions",
    optional_attraction_admission: "attractions",
    attractions: "attractions",
    visa: "visas",
    visas: "visas",
    travel_insurance: "travel_insurance",
    connectivity: "other_expenses",
    currency_conversion: "other_expenses",
    miscellaneous: "other_expenses",
    other_expenses: "other_expenses",
  };
  const categorySubtotalMap = new Map<string, { category: string; currency: string; amountMin: number; amountMax: number; itemCount: number }>();
  for (const item of includedBudgetItems) {
    const category = typeof item.category === "string" ? summaryCategoryBySource[item.category] : undefined;
    const currency = asString(item.currency);
    const quantity = asNumber(item.quantity);
    const amountMin = asNumber(item.amount_min);
    const amountMax = asNumber(item.amount_max);
    if (!category || !currency || quantity === undefined || amountMin === undefined || amountMax === undefined) continue;
    const conversionRate = currency === baseCurrency ? 1 : (baseCurrency ? exchangeRates.get(currency + ":" + baseCurrency) : undefined);
    if (conversionRate === undefined) continue;
    const key = category + ":" + (baseCurrency ?? currency);
    const current = categorySubtotalMap.get(key) ?? { category, currency: baseCurrency ?? currency, amountMin: 0, amountMax: 0, itemCount: 0 };
    current.amountMin += amountMin * quantity * conversionRate;
    current.amountMax += amountMax * quantity * conversionRate;
    current.itemCount += 1;
    categorySubtotalMap.set(key, current);
  }
  const categoryOrder = [
    "international_airfare", "accommodation", "meals", "internal_transport",
    "excursions", "attractions", "visas", "travel_insurance", "other_expenses",
  ];
  const budgetCategoryTotals = [...categorySubtotalMap.values()].sort((left, right) =>
    categoryOrder.indexOf(left.category) - categoryOrder.indexOf(right.category) ||
    left.currency.localeCompare(right.currency),
  );
  const editorialItems = planResult.editorialItems;
  const editorialPreviewItems = planResult.previewItems;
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
        ...(asString(asset.source_uri) ? { source_uri: asString(asset.source_uri) } : {}),
      }];
    }).sort((a, b) => (a.position ?? Number.MAX_SAFE_INTEGER) - (b.position ?? Number.MAX_SAFE_INTEGER));

  const hasPendingPublication = planResult.coverage.pendingEditorialUnitCount > 0 ||
    planResult.coverage.inventoryStatus === "incomplete";
  const status = issues.length > 0 ? "blocked" : hasPendingPublication ? "partial" : "ready";

  return {
    ...empty,
    status,
    places,
    visitGroups,
    routeStages,
    dayPlans,
    budgetItems,
    ...(budgetSummary ? { budgetSummary } : {}),
    includedBudgetItems,
    optionalBudgetItems,
    budgetSubtotals,
    budgetCategoryTotals,
    editorialItems,
    editorialPreviewItems,
    media,
    coverage: {
      ...planResult.coverage,
      editorialRecordCount: editorialItems.length,
    },
    issues,
  };
}
