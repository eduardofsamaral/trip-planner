import type { EditorialRecord } from "../../../../packages/domain/src/editorial-records.js";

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

export interface ComposedEditorialGroup {
  id: string;
  type: string;
  title: string;
  entries: EditorialRecord[];
}

/**
 * Resolves Publication Plan sections into ordered, deduplicated editorial groups.
 * The Publication Plan remains the authority for section order and membership.
 */
export function composeEditorialGroups(
  sections: readonly EditorialPublicationSection[],
  records: readonly EditorialRecord[],
): ComposedEditorialGroup[] {
  const recordsByIdentity = new Map(
    records.map((record) => [`trip:${record.type}:${record.id}`, record] as const),
  );

  return [...sections]
    .sort((left, right) => left.sequence - right.sequence)
    .map((section) => {
      const seen = new Set<string>();
      const entries: EditorialRecord[] = [];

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
