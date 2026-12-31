import type {
  FoodEditorial,
  RestaurantEditorial,
  StayEditorial,
} from "../../../../packages/domain/src/editorial-records.js";
import type { ReferenceScope, TypedReference } from "../../../../packages/domain/src/references.js";

export type FoodCategory =
  | "dish"
  | "drink"
  | "dessert"
  | "snack"
  | "street_food"
  | "bread"
  | "sauce"
  | "ingredient"
  | "meal"
  | "culinary_experience"
  | "other";
export type MealPeriod = "breakfast" | "lunch" | "dinner" | "snack" | "any";
export type StayType = "hotel" | "hostel" | "guesthouse" | "apartment" | "camp" | "other";
export type Certainty = "fact" | "estimate" | "suggestion" | "confirmed";

export interface FoodExperienceRecord {
  scope: ReferenceScope;
  id: string;
  type: "FoodExperience";
  name: string;
  category: FoodCategory;
  description?: string;
  ingredients?: string[];
  allergens?: string[];
  where_to_find?: TypedReference[];
  meal_period?: MealPeriod;
}
export interface RestaurantRecord {
  scope: ReferenceScope;
  id: string;
  type: "Restaurant";
  name: string;
  place: TypedReference;
  area?: TypedReference;
  price_level?: "budget" | "moderate" | "expensive" | "luxury" | "unknown";
  specialties?: string[];
  opening_hours_note?: string;
  payment_methods?: string[];
  certainty?: Certainty;
  phone?: string;
}
export interface StayRecord {
  scope: ReferenceScope;
  id: string;
  type: "Stay";
  name: string;
  place: TypedReference;
  stay_type: StayType;
  area?: TypedReference;
  check_in?: string;
  check_out?: string;
  price?: number;
  currency?: string;
  certainty?: Certainty;
  priority?: "recommended" | "alternative" | "lower_fit" | "excluded";
}
export interface PlaceRecord {
  scope: ReferenceScope;
  id: string;
  type: "Place";
  name: string;
  place_type:
    | "country"
    | "region"
    | "city"
    | "airport"
    | "station"
    | "terminal"
    | "attraction"
    | "other"
    | "district"
    | "neighborhood"
    | "locality";
  parent?: TypedReference;
  country_code?: string;
  timezone?: string;
  coordinates?: { latitude: number; longitude: number };
  address?: string;
  postal_code?: string;
}
export interface BudgetItemRecord {
  scope: ReferenceScope;
  id: string;
  type: "BudgetItem";
  label: string;
  amount_min: number;
  amount_max: number;
  currency: string;
  cost_scope: "per_person" | "per_group" | "per_night" | "per_day" | "per_item";
  quantity?: number;
  certainty: Certainty;
  category?: string;
  related_entity?: TypedReference;
  booking_status?: "not_booked" | "reserved" | "confirmed" | "paid" | "cancelled";
  evidence_refs?: TypedReference[];
}
export type EditorialDomainRecord =
  FoodExperienceRecord | RestaurantRecord | StayRecord | PlaceRecord | BudgetItemRecord;
export type EditorialDomainRecordType = EditorialDomainRecord["type"];
export type EditorialResolution<T> =
  | { status: "resolved"; record: T }
  | { status: "missing"; reference?: TypedReference }
  | { status: "ambiguous"; reference: TypedReference; matches: number }
  | { status: "type-mismatch"; reference: TypedReference; actualType: string };

const isObject = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value);
const isString = (value: unknown): value is string => typeof value === "string";
const isNumber = (value: unknown): value is number =>
  typeof value === "number" && Number.isFinite(value);
const isStringArray = (value: unknown): value is string[] =>
  Array.isArray(value) && value.every(isString);
const oneOf = <T extends string>(value: unknown, values: readonly T[]): value is T =>
  typeof value === "string" && (values as readonly string[]).includes(value);
const isTypedReference = (value: unknown): value is TypedReference =>
  isObject(value) &&
  (value.scope === "shared" || value.scope === "trip") &&
  isString(value.type) &&
  isString(value.id);
const isReferenceArray = (value: unknown): value is TypedReference[] =>
  Array.isArray(value) && value.every(isTypedReference);
const foodCategories = [
  "dish",
  "drink",
  "dessert",
  "snack",
  "street_food",
  "bread",
  "sauce",
  "ingredient",
  "meal",
  "culinary_experience",
  "other",
] as const;
const mealPeriods = ["breakfast", "lunch", "dinner", "snack", "any"] as const;
const certainties = ["fact", "estimate", "suggestion", "confirmed"] as const;

export function isEditorialDomainRecord(value: unknown): value is EditorialDomainRecord {
  if (
    !isObject(value) ||
    (value.scope !== "shared" && value.scope !== "trip") ||
    !isString(value.id)
  )
    return false;
  switch (value.type) {
    case "FoodExperience":
      return (
        isString(value.name) &&
        oneOf(value.category, foodCategories) &&
        (value.description === undefined || isString(value.description)) &&
        (value.ingredients === undefined || isStringArray(value.ingredients)) &&
        (value.allergens === undefined || isStringArray(value.allergens)) &&
        (value.where_to_find === undefined || isReferenceArray(value.where_to_find)) &&
        (value.meal_period === undefined || oneOf(value.meal_period, mealPeriods))
      );
    case "Restaurant":
      return (
        isString(value.name) &&
        isTypedReference(value.place) &&
        (value.area === undefined || isTypedReference(value.area)) &&
        (value.price_level === undefined ||
          oneOf(value.price_level, [
            "budget",
            "moderate",
            "expensive",
            "luxury",
            "unknown",
          ] as const)) &&
        (value.specialties === undefined || isStringArray(value.specialties)) &&
        (value.opening_hours_note === undefined || isString(value.opening_hours_note)) &&
        (value.payment_methods === undefined || isStringArray(value.payment_methods)) &&
        (value.certainty === undefined || oneOf(value.certainty, certainties)) &&
        (value.phone === undefined || isString(value.phone))
      );
    case "Stay":
      return (
        isString(value.name) &&
        isTypedReference(value.place) &&
        oneOf(value.stay_type, [
          "hotel",
          "hostel",
          "guesthouse",
          "apartment",
          "camp",
          "other",
        ] as const) &&
        (value.area === undefined || isTypedReference(value.area)) &&
        (value.check_in === undefined || isString(value.check_in)) &&
        (value.check_out === undefined || isString(value.check_out)) &&
        (value.price === undefined || isNumber(value.price)) &&
        (value.currency === undefined || isString(value.currency)) &&
        (value.certainty === undefined || oneOf(value.certainty, certainties))
      );
    case "Place":
      return (
        isString(value.name) &&
        oneOf(value.place_type, [
          "country",
          "region",
          "city",
          "airport",
          "station",
          "terminal",
          "attraction",
          "other",
          "district",
          "neighborhood",
          "locality",
        ] as const) &&
        (value.parent === undefined || isTypedReference(value.parent)) &&
        (value.country_code === undefined || isString(value.country_code)) &&
        (value.timezone === undefined || isString(value.timezone)) &&
        (value.coordinates === undefined ||
          (isObject(value.coordinates) &&
            isNumber(value.coordinates.latitude) &&
            value.coordinates.latitude >= -90 &&
            value.coordinates.latitude <= 90 &&
            isNumber(value.coordinates.longitude) &&
            value.coordinates.longitude >= -180 &&
            value.coordinates.longitude <= 180)) &&
        (value.address === undefined || isString(value.address)) &&
        (value.postal_code === undefined || isString(value.postal_code))
      );
    case "BudgetItem":
      return (
        isString(value.label) &&
        isNumber(value.amount_min) &&
        isNumber(value.amount_max) &&
        isString(value.currency) &&
        oneOf(value.cost_scope, [
          "per_person",
          "per_group",
          "per_night",
          "per_day",
          "per_item",
        ] as const) &&
        oneOf(value.certainty, certainties) &&
        (value.quantity === undefined || isNumber(value.quantity)) &&
        (value.category === undefined || isString(value.category)) &&
        (value.related_entity === undefined || isTypedReference(value.related_entity)) &&
        (value.evidence_refs === undefined || isReferenceArray(value.evidence_refs))
      );
    default:
      return false;
  }
}
export function editorialDomainRecords(records: readonly unknown[]): EditorialDomainRecord[] {
  return records.filter(isEditorialDomainRecord);
}
export function subjectReferencesFor(
  item: FoodEditorial | RestaurantEditorial | StayEditorial,
): readonly TypedReference[] {
  return item.subject_refs;
}
export function resolveDomainRecord<T extends EditorialDomainRecordType>(
  reference: TypedReference | undefined,
  type: T,
  records: readonly EditorialDomainRecord[],
): EditorialResolution<Extract<EditorialDomainRecord, { type: T }>> {
  if (!reference) return { status: "missing" };
  if (reference.type !== type)
    return { status: "type-mismatch", reference, actualType: reference.type };
  const identityMatches = records.filter(
    (record) => record.scope === reference.scope && record.id === reference.id,
  );
  if (identityMatches.length === 0) return { status: "missing", reference };
  if (identityMatches.length > 1)
    return { status: "ambiguous", reference, matches: identityMatches.length };
  const record = identityMatches[0]!;
  if (record.type !== type || reference.type !== type)
    return { status: "type-mismatch", reference, actualType: record.type };
  return { status: "resolved", record: record as Extract<EditorialDomainRecord, { type: T }> };
}
export function resolveRelatedDomainRecord<T extends EditorialDomainRecordType>(
  item: FoodEditorial | RestaurantEditorial | StayEditorial,
  type: T,
  records: readonly EditorialDomainRecord[],
): EditorialResolution<Extract<EditorialDomainRecord, { type: T }>> {
  const references = item.subject_refs.filter((candidate) => candidate.type === type);
  if (references.length > 1)
    return { status: "ambiguous", reference: references[0]!, matches: references.length };
  return resolveDomainRecord(references[0], type, records);
}
export function resolveFoodExperience(
  item: FoodEditorial,
  records: readonly EditorialDomainRecord[],
) {
  return resolveRelatedDomainRecord(item, "FoodExperience", records);
}
export function resolveAreaName(
  item: RestaurantEditorial,
  records: readonly EditorialDomainRecord[],
): string | undefined {
  const restaurant = resolveRelatedDomainRecord(item, "Restaurant", records);
  if (restaurant.status !== "resolved" || !restaurant.record.area) return undefined;
  const area = resolveDomainRecord(restaurant.record.area, "Place", records);
  return area.status === "resolved" ? area.record.name : undefined;
}
export function resolveRestaurantSpecialties(
  item: RestaurantEditorial,
  records: readonly EditorialDomainRecord[],
): string[] {
  const restaurant = resolveRelatedDomainRecord(item, "Restaurant", records);
  return restaurant.status === "resolved" ? (restaurant.record.specialties ?? []) : [];
}
