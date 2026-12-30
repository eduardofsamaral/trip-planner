import {
  resolveDomainRecord,
  resolveFoodExperience,
  type EditorialLookupRecord,
} from "./editorial-domain-adapters.js";

export interface FoodEditorialViewModel {
  category?: string;
  profile?: string;
  mealPeriod?: string;
  details: [string, unknown][];
}

const categoryLabels: Record<string, string> = {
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

const mealPeriodLabels: Record<string, string> = {
  breakfast: "Café da manhã",
  lunch: "Almoço",
  dinner: "Jantar",
  snack: "Lanche",
  any: "Ao longo do dia",
};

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
      .map(([key, entry]) => `${key.replaceAll("_", " ")}: ${entry}`);
  }
  return [];
}

export function composeFoodEditorialViewModel(
  item: EditorialLookupRecord,
  records: readonly EditorialLookupRecord[],
): FoodEditorialViewModel {
  const food = resolveFoodExperience(item, records);
  const category =
    typeof food?.category === "string"
      ? food.category
      : typeof item.category === "string"
        ? item.category
        : undefined;
  const mealPeriod =
    typeof food?.meal_period === "string"
      ? (mealPeriodLabels[food.meal_period] ?? food.meal_period)
      : undefined;

  const restaurantNames = Array.isArray(food?.where_to_find)
    ? food.where_to_find
        .map((reference) => resolveDomainRecord(reference, records))
        .map((record) => record?.name)
        .filter((name): name is string => typeof name === "string" && name.trim().length > 0)
    : [];

  const sections = asRecord(item.sections);
  const details: [string, unknown][] = Object.entries(sections).filter(
    ([key, value]) => key !== "context" && plainLines(value).length > 0,
  );

  const canonicalDetails: [string, unknown][] = [
    ["ingredients", food?.ingredients],
    ["allergens", food?.allergens],
    ["meal_period", mealPeriod],
    ["where_to_find", restaurantNames],
  ];

  details.push(...canonicalDetails.filter(([, value]) => plainLines(value).length > 0));

  return {
    category,
    profile: category ? categoryLabels[category] : undefined,
    mealPeriod,
    details,
  };
}
