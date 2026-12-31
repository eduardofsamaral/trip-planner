import type { StayEditorial } from "../../../../packages/domain/src/editorial-records.js";
import {
  resolveDomainRecord,
  resolveRelatedDomainRecord,
  type EditorialDomainRecord,
} from "./editorial-domain-adapters.js";

export interface StayEditorialViewModel {
  areaName?: string;
  resolution: "resolved" | "missing" | "ambiguous" | "type-mismatch";
  details: [string, unknown][];
}
function hasEditorialValue(value: unknown): boolean {
  if (typeof value === "string") return Boolean(value.trim());
  if (Array.isArray(value))
    return value.some((entry) => typeof entry === "string" && Boolean(entry.trim()));
  return false;
}
export function composeStayEditorialViewModel(
  item: StayEditorial,
  records: readonly EditorialDomainRecord[],
): StayEditorialViewModel {
  const stayResolution = resolveRelatedDomainRecord(item, "Stay", records);
  const stay = stayResolution.status === "resolved" ? stayResolution.record : undefined;
  const sections = item.sections ?? {};
  const details = Object.entries(sections).filter(
    ([key, value]) => key !== "area_label" && hasEditorialValue(value),
  );
  const areaReference = stay?.area;
  const area = areaReference ? resolveDomainRecord(areaReference, "Place", records) : undefined;
  const placeReference =
    stay?.place ?? item.subject_refs.find((reference) => reference.type === "Place");
  const place = placeReference ? resolveDomainRecord(placeReference, "Place", records) : undefined;
  const canonicalArea = area?.status === "resolved" ? area.record.name : undefined;
  const placeName = place?.status === "resolved" ? place.record.name : undefined;
  return {
    areaName: canonicalArea ?? (sections.area_label?.trim() || placeName),
    resolution: stayResolution.status,
    details,
  };
}
