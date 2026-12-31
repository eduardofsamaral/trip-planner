import type { EditorialRecord } from "../../../../packages/domain/src/editorial-records.js";
import type { ReferenceScope } from "../../../../packages/domain/src/references.js";
import type {
  PublicationReference,
  PublicationSection,
  PublicationUnit,
} from "../../../../packages/domain/src/publication-plan.js";

/** Compatibility names for the canonical Publication Plan contracts. */
export type EditorialPublicationUnitReference = PublicationReference;
export type EditorialPublicationUnit = PublicationUnit;
export type EditorialPublicationSection = PublicationSection;

export interface EditorialRecordIdentity {
  scope: ReferenceScope;
  type: EditorialRecord["type"];
  id: string;
}

export interface ComposedEditorialGroup<T extends EditorialRecordIdentity> {
  id: string;
  type: EditorialRecord["type"];
  title: string;
  entries: readonly T[];
}

/**
 * Resolves Publication Plan sections into ordered, deduplicated editorial groups.
 * The Publication Plan remains the authority for section order and membership.
 * Only records matching both the section type and the exact referenced identity
 * are included; unrelated records cannot leak into a group's presentation.
 */
export function composeEditorialGroups<T extends EditorialRecordIdentity>(
  sections: readonly EditorialPublicationSection[],
  records: readonly T[],
): ComposedEditorialGroup<T>[] {
  const recordsByIdentity = new Map<string, T>();
  for (const record of records) {
    recordsByIdentity.set(`${record.scope}:${record.type}:${record.id}`, record);
  }

  return [...sections]
    .sort((left, right) => left.sequence - right.sequence)
    .map((section) => {
      const seen = new Set<string>();
      const entries: T[] = [];

      for (const unit of section.units) {
        const reference = unit.reference;
        if (!reference || reference.type !== section.content_type) continue;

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
