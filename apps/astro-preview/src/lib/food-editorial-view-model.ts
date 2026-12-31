import type { FoodEditorial } from "../../../../packages/domain/src/editorial-records.js";
import {
  resolveDomainRecord,
  resolveFoodExperience,
  type EditorialDomainRecord,
  type FoodCategory,
  type MealPeriod,
} from "./editorial-domain-adapters.js";

export interface FoodEditorialViewModel {
  category?: FoodCategory;
  profile?: string;
  mealPeriod?: string;
  resolution: "resolved" | "missing" | "ambiguous" | "type-mismatch";
  details: [string, unknown][];
}
const categoryLabels: Record<FoodCategory, string> = {
  dish: "Prato",
  drink: "Bebida",
  dessert: "Sobremesa",
  snack: "Lanche",
  street_food: "Comida de rua",
  bread: "Pão",
  sauce: "Molho",
  ingredient: "Ingrediente",
  meal: "Refeição",
  culinary_experience: "Experiência culinária",
  other: "Gastronomia",
};
const mealPeriodLabels: Record<MealPeriod, string> = {
  breakfast: "Café da manhã",
  lunch: "Almoço",
  dinner: "Jantar",
  snack: "Lanche",
  any: "Ao longo do dia",
};
function plainLines(value: unknown): string[] {
  if (typeof value === "string" && value.trim()) return [value];
  if (Array.isArray(value))
    return value.filter(
      (entry): entry is string => typeof entry === "string" && Boolean(entry.trim()),
    );
  return [];
}
export function composeFoodEditorialViewModel(
  item: FoodEditorial,
  records: readonly EditorialDomainRecord[],
): FoodEditorialViewModel {
  const resolution = resolveFoodExperience(item, records);
  const food = resolution.status === "resolved" ? resolution.record : undefined;
  const mealPeriod = food?.meal_period ? mealPeriodLabels[food.meal_period] : undefined;
  const restaurantNames =
    food?.where_to_find?.flatMap((reference) => {
      if (reference.type !== "Restaurant") return [];
      const result = resolveDomainRecord(reference, "Restaurant", records);
      return result.status === "resolved" ? [result.record.name] : [];
    }) ?? [];
  const details: [string, unknown][] = Object.entries(item.sections ?? {}).filter(
    ([key, value]) => key !== "context" && plainLines(value).length > 0,
  );
  const canonical: [string, unknown][] = [
    ["ingredients", food?.ingredients],
    ["allergens", food?.allergens],
    ["meal_period", mealPeriod],
    ["where_to_find", restaurantNames],
  ];
  details.push(...canonical.filter(([, value]) => plainLines(value).length > 0));
  return {
    category: food?.category,
    profile: food ? categoryLabels[food.category] : undefined,
    mealPeriod,
    resolution: resolution.status,
    details,
  };
}
