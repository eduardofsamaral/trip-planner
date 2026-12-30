export interface EditorialPublicationUnitReference {
  scope: string;
  type: string;
  id: string;
}

export interface EditorialPublicationUnit {
  reference?: EditorialPublicationUnitReference;
}

export interface EditorialPublicationSection {
  id: string;
  title: string;
  sequence: number;
  content_type: string;
  units: EditorialPublicationUnit[];
}

export interface ComposedEditorialGroup<T> {
  id: string;
  type: string;
  title: string;
  entries: T[];
}

/**
 * Resolves Publication Plan sections into ordered, deduplicated editorial groups.
 * The Publication Plan remains the authority for section order and membership.
 */
export function composeEditorialGroups<T extends Record<string, any>>(
  sections: readonly EditorialPublicationSection[],
  records: readonly T[],
): ComposedEditorialGroup<T>[] {
  const recordsByIdentity = new Map<string, T>();
  for (const record of records) {
    if (
      typeof record.scope === "string" &&
      typeof record.type === "string" &&
      typeof record.id === "string"
    ) {
      recordsByIdentity.set(`${record.scope}:${record.type}:${record.id}`, record);
    }
  }

  return [...sections]
    .sort((left, right) => left.sequence - right.sequence)
    .map((section) => {
      const seen = new Set<string>();
      const entries: T[] = [];

      for (const unit of section.units) {
        const reference = unit.reference;
        if (!reference) continue;

        const identity = `${reference.scope}:${reference.type}:${reference.id}`;
        if (seen.has(identity)) continue;
        seen.add(identity);

        const record = recordsByIdentity.get(identity);
        if (record) entries.push(record);
      }

      return {
        id: section.id,
        type: section.content_type,
        title: section.title,
        entries,
      };
    })
    .filter((group) => group.entries.length > 0);
}
