import {
  resolveDomainRecord,
  resolveRelatedDomainRecord,
  subjectReferencesFor,
  type EditorialLookupRecord,
} from "./editorial-domain-adapters.js";

export interface StayEditorialViewModel {
  areaName?: string;
  details: [string, unknown][];
}

function asRecord(value: unknown): Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : {};
}

function hasEditorialValue(value: unknown): boolean {
  if (typeof value === "string") return Boolean(value.trim());
  if (Array.isArray(value)) {
    return value.some((entry) => typeof entry === "string" && Boolean(entry.trim()));
  }
  if (value && typeof value === "object") {
    return Object.entries(value as Record<string, unknown>).some(
      ([key, entry]) =>
        !key.endsWith("_refs") && typeof entry === "string" && Boolean(entry.trim()),
    );
  }
  return false;
}

function resolveStayAreaName(
  item: EditorialLookupRecord,
  records: readonly EditorialLookupRecord[],
): string | undefined {
  const stay = resolveRelatedDomainRecord(item, "Stay", records);
  const stayArea = stay?.area ? resolveDomainRecord(stay.area, records) : undefined;
  if (typeof stayArea?.name === "string" && stayArea.name.trim()) return stayArea.name;

  const stayPlace = stay?.place ? resolveDomainRecord(stay.place, records) : undefined;
  if (typeof stayPlace?.name === "string" && stayPlace.name.trim()) return stayPlace.name;

  const placeReference = subjectReferencesFor(item).find((reference) => reference.type === "Place");
  const editorialPlace = placeReference ? resolveDomainRecord(placeReference, records) : undefined;
  return typeof editorialPlace?.name === "string" && editorialPlace.name.trim()
    ? editorialPlace.name
    : undefined;
}

export function composeStayEditorialViewModel(
  item: EditorialLookupRecord,
  records: readonly EditorialLookupRecord[],
): StayEditorialViewModel {
  const sections = asRecord(item.sections);
  const details = Object.entries(sections).filter(
    ([key, value]) => key !== "area_label" && hasEditorialValue(value),
  );

  const canonicalArea = resolveStayAreaName(item, records);
  const editorialArea = sections.area_label;
  return {
    areaName:
      canonicalArea ??
      (typeof editorialArea === "string" && editorialArea.trim()
        ? editorialArea.trim()
        : undefined),
    details,
  };
}
