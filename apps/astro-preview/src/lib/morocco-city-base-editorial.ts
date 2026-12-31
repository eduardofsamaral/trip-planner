import type {
  EditorialRecord,
  RegionEditorial,
} from "../../../../packages/domain/src/editorial-records.js";
import type {
  PublicationDayPlan,
  PublicationPlace,
  PublicationVisitGroup,
} from "../../../../packages/domain/src/publication-composition.js";
import { composeCityBaseEditorialCollections } from "./city-base-editorial-collections.js";
import {
  editorialReferencesVisitGroup,
  editorialSubjectReferences,
  isExcursionAttraction,
  placeBelongsToBase,
} from "./city-base-editorial-association.js";

export interface CityBasePanelEditorial {
  editorial: ReturnType<typeof composeCityBaseEditorialCollections>;
}

/**
 * Applies Morocco's existing city-base editorial association policy before
 * handing typed collections to the shared CityBase presentation component.
 *
 * The title fallback is deliberately retained as a legacy compatibility rule;
 * it is not generalized to other trips and must be removed only after the
 * source records have canonical VisitGroup/Place references.
 */
export function composeMoroccoCityBasePanelEditorial(
  base: Pick<PublicationVisitGroup, "id" | "title" | "places">,
  editorialItems: readonly EditorialRecord[],
  places: readonly PublicationPlace[],
  dayPlans: readonly PublicationDayPlan[],
): CityBasePanelEditorial {
  const basePlaceId = base.places[0]?.id ?? "";
  const city =
    editorialItems.find(
      (item): item is Extract<EditorialRecord, { type: "CityEditorial" }> =>
        item.type === "CityEditorial" &&
        (editorialReferencesVisitGroup(item, base.id) ||
          editorialSubjectReferences(item).some(
            (reference) => reference.type === "Place" && reference.id === basePlaceId,
          )),
    ) ??
    editorialItems.find(
      (item): item is Extract<EditorialRecord, { type: "CityEditorial" }> =>
        item.type === "CityEditorial" && item.title === base.title,
    );

  const regions = editorialItems.filter(
    (item): item is RegionEditorial =>
      item.type === "RegionEditorial" && editorialReferencesVisitGroup(item, base.id),
  );

  const localItems = editorialItems.filter((item) => {
    if (
      item === city ||
      item.type === "CityEditorial" ||
      item.type === "FoodEditorial" ||
      item.type === "RegionEditorial"
    ) {
      return false;
    }

    const references = editorialSubjectReferences(item);
    if (item.type === "LocalTransportEditorial") {
      return editorialReferencesVisitGroup(item, base.id);
    }

    const placeReferences = references.filter((reference) => reference.type === "Place");
    if (
      !placeReferences.some((reference) => placeBelongsToBase(reference.id, basePlaceId, places))
    ) {
      return false;
    }

    if (item.type === "AttractionEditorial" && isExcursionAttraction(item, basePlaceId, dayPlans)) {
      return false;
    }

    return true;
  });

  return {
    editorial: composeCityBaseEditorialCollections([
      ...(city ? [city] : []),
      ...regions,
      ...localItems,
    ]),
  };
}
