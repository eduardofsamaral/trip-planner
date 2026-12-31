import type {
  EditorialRecord,
  RegionEditorial,
} from "../../../../packages/domain/src/editorial-records.js";
import type {
  PublicationDayPlan,
  PublicationPlace,
  PublicationVisitGroup,
} from "../../../../packages/domain/src/publication-composition.js";
import type { DomainRecord } from "../../../../packages/domain/src/semantic-validation.js";
import {
  editorialSubjectReferences,
  isExcursionAttraction,
  placeBelongsToBase,
} from "./city-base-editorial-association.js";

export interface EgyptCityBasePanel {
  cityEditorial?: Extract<EditorialRecord, { type: "CityEditorial" }>;
  regions: RegionEditorial[];
  localTransport: Array<{
    id: string;
    mode: string;
    status:
      | "preferred"
      | "reference"
      | "alternative"
      | "conditional"
      | "unconfirmed"
      | "not_recommended"
      | "not_approved";
    label: string;
    whenToUse: string;
    description: string;
    duration?: string;
    comfort?: string;
    frequency?: string;
    connectionRisk?: string;
    limitations?: string;
    cost?: string;
    currency?: string;
    costScope?: string;
  }>;
  editorialItems: EditorialRecord[];
  dayTrips: PublicationVisitGroup[];
}

/**
 * Preserves Egypt's current city-base association policy, including its
 * restaurant-linked FoodEditorial rule and excursion exclusions.
 */
export function composeEgyptCityBasePanel(
  base: PublicationVisitGroup,
  editorialItems: readonly EditorialRecord[],
  dayTrips: readonly PublicationVisitGroup[],
  dayPlans: readonly PublicationDayPlan[],
  places: readonly PublicationPlace[],
  domainRecords: readonly DomainRecord[],
): EgyptCityBasePanel {
  const basePlaceId = base.places[0]?.id;
  const cityEditorialItems = editorialItems.filter(
    (item): item is Extract<EditorialRecord, { type: "CityEditorial" }> =>
      item.type === "CityEditorial",
  );
  const city =
    cityEditorialItems.find((item) =>
      editorialSubjectReferences(item).some(
        (reference) => reference.type === "VisitGroup" && reference.id === base.id,
      ),
    ) ??
    cityEditorialItems.find((item) =>
      editorialSubjectReferences(item).some(
        (reference) => reference.type === "Place" && reference.id === basePlaceId,
      ),
    ) ??
    cityEditorialItems.find((item) => item.title === base.title);

  const regions = editorialItems.filter(
    (item): item is RegionEditorial =>
      item.type === "RegionEditorial" &&
      editorialSubjectReferences(item).some(
        (reference) => reference.type === "VisitGroup" && reference.id === base.id,
      ),
  );

  const localTransportRecord = editorialItems.find(
    (item): item is Extract<EditorialRecord, { type: "LocalTransportEditorial" }> =>
      item.type === "LocalTransportEditorial" &&
      editorialSubjectReferences(item).some(
        (reference) => reference.type === "VisitGroup" && reference.id === base.id,
      ),
  );
  const transportStatusRank: Record<string, number> = {
    preferred: 0,
    reference: 1,
    alternative: 2,
    conditional: 3,
    unconfirmed: 4,
    not_recommended: 5,
    not_approved: 6,
  };
  const localTransport = [...(localTransportRecord?.options ?? [])]
    .map((option, index) => ({ option, index }))
    .sort(
      (a, b) =>
        (transportStatusRank[a.option.status] ?? 99) -
          (transportStatusRank[b.option.status] ?? 99) || a.index - b.index,
    )
    .map(({ option }) => ({
      id: option.id,
      mode: option.mode,
      status: option.status,
      label: option.label,
      whenToUse: option.when_to_use,
      description: option.description,
      ...(typeof option.duration === "string" ? { duration: option.duration } : {}),
      ...(typeof option.comfort === "string" ? { comfort: option.comfort } : {}),
      ...(typeof option.frequency === "string" ? { frequency: option.frequency } : {}),
      ...(typeof option.connection_risk === "string"
        ? { connectionRisk: option.connection_risk }
        : {}),
      ...(typeof option.limitations === "string" ? { limitations: option.limitations } : {}),
      ...(typeof option.cost === "string" &&
      typeof option.currency === "string" &&
      typeof option.cost_scope === "string"
        ? { cost: option.cost, currency: option.currency, costScope: option.cost_scope }
        : {}),
    }));

  const attractionItems = editorialItems.filter(
    (item): item is Extract<EditorialRecord, { type: "AttractionEditorial" }> =>
      item.type === "AttractionEditorial",
  );
  const attractions = attractionItems.filter((item) => {
    const refs = editorialSubjectReferences(item);
    const activityIds = refs
      .filter((reference) => reference.type === "Activity")
      .map((reference) => reference.id);
    const placeIds = refs
      .filter((reference) => reference.type === "Place")
      .map((reference) => reference.id);
    const dayBaseMatch = dayPlans.some(
      (day) =>
        day.base?.id === basePlaceId && day.entries.some((entry) => activityIds.includes(entry.id)),
    );
    const parentMatch = refs.some(
      (reference) =>
        reference.type === "Place" && placeBelongsToBase(reference.id, basePlaceId ?? "", places),
    );
    const excursionMatch = dayTrips.some(
      (group) =>
        group.parentGroupId === base.id &&
        group.places.some((place) => placeIds.includes(place.id)),
    );
    const excursionActivity = isExcursionAttraction(item, basePlaceId ?? "", dayPlans);
    return (dayBaseMatch || parentMatch || excursionMatch) && !excursionMatch && !excursionActivity;
  });

  const transversalItems = editorialItems.filter(
    (item) =>
      item.type === "FoodEditorial" ||
      item.type === "RestaurantEditorial" ||
      item.type === "StayEditorial",
  );
  const localDomainItems = transversalItems.filter((item) => {
    const refs = editorialSubjectReferences(item);
    if (refs.some((reference) => reference.type === "Place" && reference.id === basePlaceId)) {
      return true;
    }
    if (item.type !== "FoodEditorial") return false;

    const foodRef = refs.find((reference) => reference.type === "FoodExperience");
    const byReference = foodRef
      ? domainRecords.find((record) => record.type === "FoodExperience" && record.id === foodRef.id)
      : undefined;
    const foodByName = domainRecords.filter(
      (record) => record.type === "FoodExperience" && record.name === item.title,
    );
    const food = byReference ?? (foodByName.length === 1 ? foodByName[0] : undefined);
    const whereToFind = Array.isArray(food?.where_to_find) ? food.where_to_find : [];
    const restaurantIds = whereToFind
      .filter(
        (reference) =>
          typeof reference === "object" &&
          reference !== null &&
          "type" in reference &&
          reference.type === "Restaurant" &&
          "id" in reference,
      )
      .map((reference) => String((reference as { id: unknown }).id));
    return editorialItems.some((candidate) => {
      if (candidate.type !== "RestaurantEditorial") return false;
      const candidateRefs = editorialSubjectReferences(candidate);
      return (
        candidateRefs.some((reference) => restaurantIds.includes(reference.id)) &&
        candidateRefs.some(
          (reference) => reference.type === "Place" && reference.id === basePlaceId,
        )
      );
    });
  });

  return {
    ...(city ? { cityEditorial: city } : {}),
    regions,
    localTransport,
    editorialItems: [...(city ? [city] : []), ...attractions, ...localDomainItems],
    dayTrips: dayTrips.filter((group) => group.parentGroupId === base.id),
  };
}
