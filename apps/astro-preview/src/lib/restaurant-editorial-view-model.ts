import type { RestaurantEditorial } from "../../../../packages/domain/src/editorial-records.js";
import type { BudgetItemRecord, EditorialDomainRecord } from "./editorial-domain-adapters.js";
import {
  resolveAreaName,
  resolveRelatedDomainRecord,
  resolveRestaurantSpecialties,
} from "./editorial-domain-adapters.js";

export interface RestaurantEditorialViewModel {
  areaName?: string;
  specialties: string[];
  resolution: "resolved" | "missing" | "ambiguous" | "type-mismatch";
  details: [string, unknown][];
}
function plainLines(value: unknown): string[] {
  if (typeof value === "string" && value.trim()) return [value];
  if (Array.isArray(value))
    return value.filter(
      (entry): entry is string => typeof entry === "string" && Boolean(entry.trim()),
    );
  return [];
}
function observedPrices(
  item: RestaurantEditorial,
  budgetItems: readonly BudgetItemRecord[],
): string[] {
  return (item.price_refs ?? []).flatMap((reference) => {
    if (reference.type !== "BudgetItem") return [];
    const matches = budgetItems.filter(
      (candidate) => candidate.scope === reference.scope && candidate.id === reference.id,
    );
    if (matches.length !== 1) return [];
    const budget = matches[0]!;
    const amount =
      budget.amount_min === budget.amount_max
        ? String(budget.amount_min)
        : `${budget.amount_min}–${budget.amount_max}`;
    return [
      `${budget.label}: ${amount} ${budget.currency}${budget.certainty === "estimate" ? " (estimativa)" : ""}`,
    ];
  });
}
export function composeRestaurantEditorialViewModel(
  item: RestaurantEditorial,
  records: readonly EditorialDomainRecord[],
  budgetItems: readonly BudgetItemRecord[] = [],
): RestaurantEditorialViewModel {
  const resolution = resolveRelatedDomainRecord(item, "Restaurant", records);
  const restaurant = resolution.status === "resolved" ? resolution.record : undefined;
  const details: [string, unknown][] = Object.entries(item.sections ?? {}).filter(
    ([, value]) => plainLines(value).length > 0,
  );
  const canonical: [string, unknown][] = [
    ["opening_hours_note", restaurant?.opening_hours_note],
    ["payment_methods", restaurant?.payment_methods],
  ];
  details.push(...canonical.filter(([, value]) => plainLines(value).length > 0));
  const prices = observedPrices(item, budgetItems);
  if (prices.length) details.push(["observed_prices", prices]);
  return {
    areaName: resolveAreaName(item, records),
    specialties: resolveRestaurantSpecialties(item, records),
    resolution: resolution.status,
    details,
  };
}
