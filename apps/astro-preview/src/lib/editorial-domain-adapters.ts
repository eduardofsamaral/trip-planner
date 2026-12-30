export interface EditorialLookupReference {
  id: string;
  type?: string;
  scope?: string;
}

export interface EditorialLookupRecord {
  id: string;
  type: string;
  scope?: string;
  name?: string;
  title?: string;
  sections?: unknown;
  category?: string;
  meal_period?: string;
  ingredients?: unknown;
  allergens?: unknown;
  area?: EditorialLookupReference;
  place?: EditorialLookupReference;
  opening_hours_note?: unknown;
  payment_methods?: unknown;
  specialties?: unknown;
  where_to_find?: EditorialLookupReference[];
  price_refs?: EditorialLookupReference[];
  subject_refs?: EditorialLookupReference[];
  subjectRefs?: EditorialLookupReference[];
}

export function isLookupReference(value: unknown): value is EditorialLookupReference {
  if (!value || typeof value !== "object" || Array.isArray(value)) return false;
  const reference = value as Record<string, unknown>;
  return typeof reference.id === "string";
}

export function subjectReferencesFor(item: EditorialLookupRecord): EditorialLookupReference[] {
  const references = item.subject_refs ?? item.subjectRefs ?? [];
  return references.filter(isLookupReference);
}

export function resolveDomainRecord(
  reference: EditorialLookupReference | undefined,
  records: readonly EditorialLookupRecord[],
): EditorialLookupRecord | undefined {
  if (!reference) return undefined;
  const matches = records.filter(
    (record) =>
      record.id === reference.id &&
      (!reference.type || record.type === reference.type) &&
      (!reference.scope || !record.scope || record.scope === reference.scope),
  );
  if (matches.length === 1) return matches[0];
  if (reference.type || reference.scope) return undefined;
  const byId = records.filter((record) => record.id === reference.id);
  return byId.length === 1 ? byId[0] : undefined;
}

export function resolveUniqueDomainRecordByName(
  item: EditorialLookupRecord,
  type: string,
  records: readonly EditorialLookupRecord[],
): EditorialLookupRecord | undefined {
  const matches = records.filter(
    (record) =>
      record.type === type && typeof record.name === "string" && record.name === item.title,
  );
  return matches.length === 1 ? matches[0] : undefined;
}

export function resolveRelatedDomainRecord(
  item: EditorialLookupRecord,
  type: string,
  records: readonly EditorialLookupRecord[],
): EditorialLookupRecord | undefined {
  const reference = subjectReferencesFor(item).find((candidate) => candidate.type === type);
  return (
    resolveDomainRecord(reference, records) ?? resolveUniqueDomainRecordByName(item, type, records)
  );
}

export function resolveFoodExperience(
  item: EditorialLookupRecord,
  records: readonly EditorialLookupRecord[],
): EditorialLookupRecord | undefined {
  return resolveRelatedDomainRecord(item, "FoodExperience", records);
}

export function resolveAreaName(
  item: EditorialLookupRecord,
  records: readonly EditorialLookupRecord[],
): string | undefined {
  const restaurant = resolveRelatedDomainRecord(item, "Restaurant", records);
  return restaurant?.area ? resolveDomainRecord(restaurant.area, records)?.name : undefined;
}

export function resolveRestaurantSpecialties(
  item: EditorialLookupRecord,
  records: readonly EditorialLookupRecord[],
): string[] {
  const specialties = resolveRelatedDomainRecord(item, "Restaurant", records)?.specialties;
  return Array.isArray(specialties)
    ? specialties.filter((value): value is string => typeof value === "string")
    : [];
}
