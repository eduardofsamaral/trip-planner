type RecordLike = Record<string, any>;

const referencesFor = (item: RecordLike): RecordLike[] =>
  Array.isArray(item.subject_refs)
    ? item.subject_refs
    : Array.isArray(item.subjectRefs)
      ? item.subjectRefs
      : [];

export function enrichFoodEditorialCategories<T>(document: T, domainRecords: RecordLike[]): T {
  const source = document as RecordLike;
  const categoryFor = (item: RecordLike) => {
    const reference = referencesFor(item).find((entry) => entry.type === "FoodExperience");
    const byReference = reference
      ? domainRecords.find(
          (record) => record.type === "FoodExperience" && record.id === reference.id,
        )
      : undefined;
    const byName = domainRecords.filter(
      (record) => record.type === "FoodExperience" && record.name === item.title,
    );
    const food = byReference ?? (byName.length === 1 ? byName[0] : undefined);
    return food?.category;
  };

  const enrich = (items: unknown, collection: string) => {
    if (!Array.isArray(items)) return items;
    const enriched = items.map((item) =>
      item && typeof item === "object" && (item as RecordLike).type === "FoodEditorial"
        ? { ...(item as RecordLike), category: categoryFor(item as RecordLike) }
        : item,
    );
    const unresolved = enriched.filter(
      (item) =>
        item &&
        typeof item === "object" &&
        (item as RecordLike).type === "FoodEditorial" &&
        typeof (item as RecordLike).category !== "string",
    ) as RecordLike[];
    if (unresolved.length > 0) {
      throw new Error(
        `FoodEditorial category could not be resolved from FoodExperience in ${collection}: ${unresolved.map((item) => item.id ?? item.title).join(", ")}`,
      );
    }
    return enriched;
  };

  return {
    ...source,
    editorialItems: enrich(source.editorialItems, "editorialItems"),
    editorialPreviewItems: enrich(source.editorialPreviewItems, "editorialPreviewItems"),
  } as T;
}
