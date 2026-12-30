import {
  isLookupReference,
  resolveAreaName,
  resolveRelatedDomainRecord,
  resolveRestaurantSpecialties,
  type EditorialLookupRecord,
} from "./editorial-domain-adapters.js";

export interface RestaurantEditorialViewModel {
  areaName?: string;
  specialties: string[];
  details: [string, unknown][];
}

type BudgetRecord = Record<string, any>;

function asRecord(value: unknown): Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : {};
}

function plainLines(value: unknown): string[] {
  if (typeof value === "string" && value.trim()) return [value];
  if (Array.isArray(value)) {
    return value.filter(
      (entry): entry is string => typeof entry === "string" && Boolean(entry.trim()),
    );
  }
  if (value && typeof value === "object") {
    return Object.entries(value as Record<string, unknown>)
      .filter(
        ([key, entry]) =>
          !key.endsWith("_refs") && typeof entry === "string" && Boolean(entry.trim()),
      )
      .map(([, entry]) => entry as string);
  }
  return [];
}

function editorialDetails(item: EditorialLookupRecord): [string, unknown][] {
  return Object.entries(asRecord(item.sections)).filter(
    ([, value]) => plainLines(value).length > 0,
  );
}

function observedPrices(
  item: EditorialLookupRecord,
  budgetItems: readonly BudgetRecord[],
): string[] {
  const references = Array.isArray(item.price_refs)
    ? item.price_refs.filter(isLookupReference)
    : [];
  return references
    .map((reference: Record<string, any>) => {
      const budget = budgetItems.find((candidate) => candidate.id === reference.id);
      if (!budget) return undefined;
      const currency = typeof budget.currency === "string" ? budget.currency : "";
      const amount =
        typeof budget.amount_min === "number" && typeof budget.amount_max === "number"
          ? budget.amount_min === budget.amount_max
            ? String(budget.amount_min)
            : `${budget.amount_min}–${budget.amount_max}`
          : "valor não informado";
      return `${budget.label}: ${amount} ${currency}${budget.certainty === "estimate" ? " (estimativa)" : ""}`;
    })
    .filter((entry: string | undefined): entry is string => Boolean(entry));
}

export function composeRestaurantEditorialViewModel(
  item: EditorialLookupRecord,
  records: readonly EditorialLookupRecord[],
  budgetItems: readonly BudgetRecord[] = [],
): RestaurantEditorialViewModel {
  const restaurant = resolveRelatedDomainRecord(item, "Restaurant", records);
  const details: [string, unknown][] = [
    ...editorialDetails(item),
    ...(
      [
        ["opening_hours_note", restaurant?.opening_hours_note],
        ["payment_methods", restaurant?.payment_methods],
      ] as [string, unknown][]
    ).filter(([, value]) => plainLines(value).length > 0),
  ];
  const prices = observedPrices(item, budgetItems);
  if (prices.length > 0) details.push(["observed_prices", prices]);

  return {
    areaName: resolveAreaName(item, records),
    specialties: resolveRestaurantSpecialties(item, records),
    details,
  };
}
