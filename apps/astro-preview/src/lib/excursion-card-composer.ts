import type { TypedReference } from "../../../../packages/domain/src/references.js";
import type {
  PublicationDayPlan,
  PublicationVisitGroup,
} from "../../../../packages/domain/src/publication-composition.js";
import type { DomainRecord } from "../../../../packages/domain/src/semantic-validation.js";
import type { EditorialRecord } from "../../../../packages/domain/src/editorial-records.js";
import type { ExcursionCardItem } from "./excursion-card-contract.js";

export interface ExcursionAssociationIssue {
  code:
    | "visit-group-missing"
    | "parent-group-missing"
    | "excursion-missing"
    | "excursion-ambiguous"
    | "place-reference-invalid"
    | "place-reference-unresolved"
    | "excursion-destination-mismatch";
  visitGroupId: string;
  message: string;
}

export interface ExcursionCardComposition {
  items: readonly ExcursionCardItem[];
  issues: readonly ExcursionAssociationIssue[];
}

const isObject = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value);

const isReference = (value: unknown): value is TypedReference =>
  isObject(value) &&
  (value.scope === "shared" || value.scope === "trip") &&
  typeof value.type === "string" &&
  typeof value.id === "string";

const references = (value: unknown): readonly TypedReference[] =>
  Array.isArray(value) ? value.filter(isReference) : [];

const referenceKey = (reference: TypedReference): string =>
  `${reference.scope}:${reference.type}:${reference.id}`;

function resolveRecord(
  reference: TypedReference,
  records: readonly DomainRecord[],
): DomainRecord | undefined {
  const matches = records.filter(
    (record) =>
      record.scope === reference.scope &&
      record.type === reference.type &&
      record.id === reference.id,
  );
  return matches.length === 1 ? matches[0] : undefined;
}

function resolvePlace(
  reference: TypedReference,
  records: readonly DomainRecord[],
): DomainRecord | undefined {
  return reference.type === "Place" ? resolveRecord(reference, records) : undefined;
}

function sameReference(left: TypedReference, right: TypedReference): boolean {
  return referenceKey(left) === referenceKey(right);
}

function placeName(record: DomainRecord): string {
  return typeof record.name === "string" && record.name.length > 0 ? record.name : record.id;
}

function transportLabel(value: unknown): string | undefined {
  if (typeof value !== "string") return undefined;
  const labels: Record<string, string> = {
    flight: "Aéreo",
    bus: "Ônibus",
    train: "Trem",
    car: "Carro",
    ferry: "Balsa",
    boat: "Barco",
    walk: "A pé",
    transfer: "Transfer",
    other: "Outro transporte",
  };
  return labels[value] ?? value;
}

/**
 * Composes excursion cards from canonical VisitGroup, Excursion, Place and
 * AttractionEditorial references. Every day trip must declare exactly one
 * excursion_refs relationship; no relationship is inferred from other fields.
 */
export function composeExcursionCards(
  dayTrips: readonly PublicationVisitGroup[],
  domainRecords: readonly DomainRecord[],
  editorialItems: readonly EditorialRecord[],
  dayPlans: readonly PublicationDayPlan[],
): ExcursionCardComposition {
  const items: ExcursionCardItem[] = [];
  const issues: ExcursionAssociationIssue[] = [];

  for (const group of dayTrips) {
    const groupReference: TypedReference = {
      scope: "trip",
      type: "VisitGroup",
      id: group.id,
    };
    const groupRecord = resolveRecord(groupReference, domainRecords);
    if (!groupRecord) {
      issues.push({
        code: "visit-group-missing",
        visitGroupId: group.id,
        message: "O VisitGroup canônico não foi resolvido por scope/type/id.",
      });
      continue;
    }

    const parentReference = isReference(groupRecord.parent_group)
      ? groupRecord.parent_group
      : undefined;
    const parentRecord =
      parentReference?.type === "VisitGroup"
        ? resolveRecord(parentReference, domainRecords)
        : undefined;
    if (!parentReference || !parentRecord) {
      issues.push({
        code: "parent-group-missing",
        visitGroupId: group.id,
        message: "A base de origem não possui uma referência VisitGroup resolvível.",
      });
      continue;
    }

    const basePlaceReferences = references(parentRecord.places).filter(
      (reference) => reference.type === "Place",
    );
    const originReference = basePlaceReferences.length === 1 ? basePlaceReferences[0] : undefined;
    const originRecord = originReference ? resolvePlace(originReference, domainRecords) : undefined;
    if (!originReference || !originRecord) {
      issues.push({
        code: "place-reference-unresolved",
        visitGroupId: group.id,
        message: "O Place da base de origem não foi resolvido por referência tipada.",
      });
      continue;
    }

    const destinationReferences = references(groupRecord.places).filter(
      (reference) => reference.type === "Place",
    );
    if (destinationReferences.length === 0) {
      issues.push({
        code: "place-reference-invalid",
        visitGroupId: group.id,
        message: "O VisitGroup não contém destinos com referências tipadas a Place.",
      });
      continue;
    }

    const explicitExcursionReferences = references(groupRecord.excursion_refs);
    const excursionReference = explicitExcursionReferences[0];
    if (
      explicitExcursionReferences.length !== 1 ||
      !excursionReference ||
      excursionReference.type !== "Excursion"
    ) {
      issues.push({
        code: explicitExcursionReferences.length > 1 ? "excursion-ambiguous" : "excursion-missing",
        visitGroupId: group.id,
        message:
          "O VisitGroup deve declarar exatamente uma referência explícita e tipada a Excursion.",
      });
      continue;
    }
    const excursionRecord = resolveRecord(excursionReference, domainRecords);
    if (!excursionRecord) {
      issues.push({
        code: "excursion-missing",
        visitGroupId: group.id,
        message: "A referência canônica de Excursion não foi resolvida de forma única.",
      });
      continue;
    }

    const departureReference = isReference(excursionRecord.departure_base)
      ? excursionRecord.departure_base
      : undefined;
    const excursionDestinations = references(excursionRecord.destinations).filter(
      (reference) => reference.type === "Place",
    );
    if (
      !departureReference ||
      !sameReference(departureReference, originReference) ||
      excursionDestinations.length === 0 ||
      !destinationReferences.every((destination) =>
        excursionDestinations.some((reference) => sameReference(reference, destination)),
      )
    ) {
      issues.push({
        code: "excursion-destination-mismatch",
        visitGroupId: group.id,
        message: "Origem/destinos da Excursion não correspondem integralmente ao VisitGroup.",
      });
      continue;
    }

    const destinations = excursionDestinations.flatMap((reference) => {
      const record = resolvePlace(reference, domainRecords);
      if (!record) return [];
      const attractions = editorialItems.filter(
        (item): item is Extract<EditorialRecord, { type: "AttractionEditorial" }> =>
          item.type === "AttractionEditorial" &&
          item.subject_refs.some(
            (subject) => subject.type === "Place" && sameReference(subject, reference),
          ),
      );
      return [
        {
          id: record.id,
          name: placeName(record),
          reference,
          attractions,
        },
      ];
    });

    if (destinations.length !== excursionDestinations.length) {
      issues.push({
        code: "place-reference-unresolved",
        visitGroupId: group.id,
        message: "Uma ou mais referências de destino da Excursion não resolvem para Place.",
      });
      continue;
    }

    const relatedDays = dayPlans.filter(
      (day) =>
        day.base?.id === originRecord.id &&
        day.entries.some((entry) => entry.kind === "excursion" && entry.id === excursionRecord?.id),
    );
    const dayTransport = relatedDays
      .flatMap((day) => day.entries)
      .filter((entry) => entry.kind === "excursion")
      .map((entry) => transportLabel(entry.transportMode))
      .filter((value): value is string => Boolean(value));
    const excursionTransport = transportLabel(excursionRecord.transport_mode);
    const transports = [...new Set([excursionTransport, ...dayTransport].filter(Boolean))];

    items.push({
      id: group.id,
      title: group.title,
      origin: placeName(originRecord),
      originId: originRecord.id,
      visitGroupReference: groupReference,
      excursionReference,
      originReference,
      destinations,
      durationLabel: group.durationLabel,
      transportLabel: transports.length ? transports.join(" · ") : undefined,
      summary: destinations.some((destination) => destination.attractions.length > 0)
        ? undefined
        : group.notes,
      statusState: group.statusState ?? "suggestion",
    });
  }

  return { items, issues };
}
