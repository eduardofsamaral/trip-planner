import type {
  EditorialRecord,
  EditorialReference,
} from "../../../../packages/domain/src/editorial-records.js";
import type {
  PublicationDayPlan,
  PublicationPlace,
} from "../../../../packages/domain/src/publication-composition.js";

/** Returns canonical typed subject references; narrative blocks have none. */
export function editorialSubjectReferences(item: EditorialRecord): readonly EditorialReference[] {
  return "subject_refs" in item ? item.subject_refs : [];
}

/** Matches a base's VisitGroup reference without relying on titles or IDs alone. */
export function editorialReferencesVisitGroup(
  item: EditorialRecord,
  visitGroupId: string,
): boolean {
  return editorialSubjectReferences(item).some(
    (reference) => reference.type === "VisitGroup" && reference.id === visitGroupId,
  );
}

/** A place belongs to a base when it is the base itself or its direct child. */
export function placeBelongsToBase(
  placeId: string,
  basePlaceId: string,
  places: readonly PublicationPlace[],
): boolean {
  if (!basePlaceId) return false;
  if (placeId === basePlaceId) return true;
  return places.some((place) => place.id === placeId && place.parentId === basePlaceId);
}

/** Identifies excursion activities scheduled from the given base. */
export function isExcursionAttraction(
  item: EditorialRecord,
  basePlaceId: string,
  dayPlans: readonly PublicationDayPlan[],
): boolean {
  if (item.type !== "AttractionEditorial" || !basePlaceId) return false;
  const activityIds = editorialSubjectReferences(item)
    .filter((reference) => reference.type === "Activity")
    .map((reference) => reference.id);
  if (activityIds.length === 0) return false;

  return dayPlans.some(
    (day) =>
      day.base?.id === basePlaceId &&
      day.entries.some(
        (entry) =>
          entry.kind === "activity" &&
          entry.activityType === "excursion" &&
          activityIds.includes(entry.id),
      ),
  );
}
