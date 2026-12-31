import type { EditorialRecord, FoodEditorial, RestaurantEditorial, StayEditorial } from "../../../../packages/domain/src/editorial-records.js";
import type { ReferenceScope, TypedReference } from "../../../../packages/domain/src/references.js";

export type FoodCategory = "dish" | "drink" | "dessert" | "snack" | "street_food" | "bread" | "sauce" | "ingredient" | "meal" | "culinary_experience" | "other";
export type MealPeriod = "breakfast" | "lunch" | "dinner" | "snack" | "any";
export type StayType = "hotel" | "hostel" | "guesthouse" | "apartment" | "camp" | "other";
export type Certainty = "fact" | "estimate" | "suggestion" | "confirmed";

export interface FoodExperienceRecord {
  scope: ReferenceScope; id: string; type: "FoodExperience"; name: string;
  category: FoodCategory; description?: string; ingredients?: string[]; allergens?: string[];
  where_to_find?: TypedReference[]; meal_period?: MealPeriod;
}
export interface RestaurantRecord {
  scope: ReferenceScope; id: string; type: "Restaurant"; name: string;
  place: TypedReference; area?: TypedReference; price_level?: "budget" | "moderate" | "expensive" | "luxury" | "unknown";
  specialties?: string[]; opening_hours_note?: string; payment_methods?: string[];
  certainty?: Certainty; phone?: string;
}
export interface StayRecord {
  scope: ReferenceScope; id: string; type: "Stay"; name: string; place: TypedReference;
  stay_type: StayType; area?: TypedReference; check_in?: string; check_out?: string;
  price?: number; currency?: string; certainty?: Certainty;
  priority?: "recommended" | "alternative" | "lower_fit" | "excluded";
}
export interface PlaceRecord {
  scope: ReferenceScope; id: string; type: "Place"; name: string;
  place_type: "country" | "region" | "city" | "airport" | "station" | "terminal" | "attraction" | "other" | "district" | "neighborhood" | "locality";
  parent?: TypedReference; country_code?: string; timezone?: string;
  coordinates?: { latitude: number; longitude: number }; address?: string; postal_code?: string;
}
export interface BudgetItemRecord {
  scope: ReferenceScope; id: string; type: "BudgetItem"; label: string;
  amount_min: number; amount_max: number; currency: string;
  cost_scope: "per_person" | "per_group" | "per_night" | "per_day" | "per_item";
  quantity?: number; certainty: Certainty; category?: string; related_entity?: TypedReference;
  booking_status?: "not_booked" | "reserved" | "confirmed" | "paid" | "cancelled";
  evidence_refs?: TypedReference[];
}
export type EditorialDomainRecord = FoodExperienceRecord | RestaurantRecord | StayRecord | PlaceRecord | BudgetItemRecord;
export type EditorialDomainRecordType = EditorialDomainRecord["type"];
export type EditorialResolution<T> =
  | { status: "resolved"; record: T }
  | { status: "missing"; reference: TypedReference }
  | { status: "ambiguous"; reference: TypedReference; matches: number }
  | { status: "type-mismatch"; reference: TypedReference; actualType: string };

export function isEditorialDomainRecord(value: unknown): value is EditorialDomainRecord {
  if (!value || typeof value !== "object" || Array.isArray(value)) return false;
  const record = value as Record<string, unknown>;
  if ((record.scope !== "shared" && record.scope !== "trip") || typeof record.id !== "string") return false;
  switch (record.type) {
    case "FoodExperience": return typeof record.name === "string" && typeof record.category === "string";
    case "Restaurant": return typeof record.name === "string" && isTypedReference(record.place);
    case "Stay": return typeof record.name === "string" && isTypedReference(record.place) && typeof record.stay_type === "string";
    case "Place": return typeof record.name === "string" && typeof record.place_type === "string";
    case "BudgetItem": return typeof record.label === "string" && typeof record.amount_min === "number" && typeof record.amount_max === "number" && typeof record.currency === "string" && typeof record.cost_scope === "string" && typeof record.certainty === "string";
    default: return false;
  }
}
function isTypedReference(value: unknown): value is TypedReference {
  if (!value || typeof value !== "object" || Array.isArray(value)) return false;
  const ref = value as Record<string, unknown>;
  return (ref.scope === "shared" || ref.scope === "trip") && typeof ref.type === "string" && typeof ref.id === "string";
}
export function editorialDomainRecords(records: readonly unknown[]): EditorialDomainRecord[] {
  return records.filter(isEditorialDomainRecord);
}
export function subjectReferencesFor(item: FoodEditorial | RestaurantEditorial | StayEditorial): readonly TypedReference[] {
  return item.subject_refs;
}
export function resolveDomainRecord<T extends EditorialDomainRecordType>(
  reference: TypedReference | undefined,
  type: T,
  records: readonly EditorialDomainRecord[],
): EditorialResolution<Extract<EditorialDomainRecord, { type: T }>> {
  if (!reference) return { status: "missing", reference: { scope: "trip", type, id: "" } };
  const identityMatches = records.filter(record => record.scope === reference.scope && record.id === reference.id);
  if (identityMatches.length === 0) return { status: "missing", reference };
  if (identityMatches.length > 1) return { status: "ambiguous", reference, matches: identityMatches.length };
  const record = identityMatches[0]!;
  if (record.type !== type || reference.type !== type) return { status: "type-mismatch", reference, actualType: record.type };
  return { status: "resolved", record: record as Extract<EditorialDomainRecord, { type: T }> };
}
export function resolveRelatedDomainRecord<T extends EditorialDomainRecordType>(
  item: FoodEditorial | RestaurantEditorial | StayEditorial,
  type: T,
  records: readonly EditorialDomainRecord[],
): EditorialResolution<Extract<EditorialDomainRecord, { type: T }>> {
  const reference = item.subject_refs.find(candidate => candidate.type === type);
  return resolveDomainRecord(reference, type, records);
}
export function resolveFoodExperience(item: FoodEditorial, records: readonly EditorialDomainRecord[]) {
  return resolveRelatedDomainRecord(item, "FoodExperience", records);
}
export function resolveAreaName(item: RestaurantEditorial, records: readonly EditorialDomainRecord[]): string | undefined {
  const restaurant = resolveRelatedDomainRecord(item, "Restaurant", records);
  if (restaurant.status !== "resolved" || !restaurant.record.area) return undefined;
  const area = resolveDomainRecord(restaurant.record.area, "Place", records);
  return area.status === "resolved" ? area.record.name : undefined;
}
export function resolveRestaurantSpecialties(item: RestaurantEditorial, records: readonly EditorialDomainRecord[]): string[] {
  const restaurant = resolveRelatedDomainRecord(item, "Restaurant", records);
  return restaurant.status === "resolved" ? restaurant.record.specialties ?? [] : [];
}
export function resolutionStatus<T>(resolution: EditorialResolution<T>): EditorialResolution<T>["status"] {
  return resolution.status;
}
export type { EditorialRecord };
