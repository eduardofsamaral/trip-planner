import type { LocalTransportEditorial } from "../../../../packages/domain/src/editorial-records.js";

const transportStatusRank: Record<LocalTransportEditorial["options"][number]["status"], number> = {
  preferred: 0,
  reference: 1,
  alternative: 2,
  conditional: 3,
  unconfirmed: 4,
  not_recommended: 5,
  not_approved: 6,
};

/**
 * Projects the canonical local-transport editorial records for one VisitGroup
 * into the presentation contract consumed by TransportComparison.
 * Source order is retained within each status; no option is discarded.
 */
export function composeCityBaseLocalTransport(
  records: readonly LocalTransportEditorial[],
  visitGroupId: string,
) {
  return records
    .filter((record) =>
      record.subject_refs.some(
        (reference) => reference.type === "VisitGroup" && reference.id === visitGroupId,
      ),
    )
    .flatMap((record) => record.options)
    .map((option, index) => ({ option, index }))
    .sort(
      (a, b) =>
        transportStatusRank[a.option.status] - transportStatusRank[b.option.status] ||
        a.index - b.index,
    )
    .map(({ option }) => ({
      id: option.id,
      mode: option.mode,
      status: option.status,
      label: option.label,
      whenToUse: option.when_to_use,
      description: option.description,
      ...(typeof option.duration === "string" ? { duration: option.duration } : {}),
      ...(typeof option.cost === "string" ? { cost: option.cost } : {}),
      ...(typeof option.currency === "string" ? { currency: option.currency } : {}),
      ...(typeof option.cost_scope === "string" ? { costScope: option.cost_scope } : {}),
      ...(typeof option.comfort === "string" ? { comfort: option.comfort } : {}),
      ...(typeof option.frequency === "string" ? { frequency: option.frequency } : {}),
      ...(typeof option.connection_risk === "string"
        ? { connectionRisk: option.connection_risk }
        : {}),
      ...(typeof option.limitations === "string" ? { limitations: option.limitations } : {}),
    }));
}
