import { validateReferences, type IndexedRecord, type TypedReference } from "./references.js";

export type ValidationSeverity = "blocking" | "warning" | "informational";
export interface DomainIssue {
  code: string;
  severity: ValidationSeverity;
  path: string;
  message: string;
}

export interface DomainRecord extends IndexedRecord {
  [key: string]: unknown;
}

export interface TripManifest {
  trip_id: string;
  origin?: TypedReference;
  return?: TypedReference;
  travel_window?: { start?: string; end?: string; flexible?: boolean };
}

export interface DomainDataset {
  manifest: TripManifest;
  sharedRecords?: readonly DomainRecord[];
  records: readonly DomainRecord[];
}

const refLike = (value: unknown): value is TypedReference =>
  typeof value === "object" && value !== null &&
  "scope" in value && "type" in value && "id" in value;

function collectReferences(value: unknown, path: string): { reference: TypedReference; path: string }[] {
  if (Array.isArray(value)) return value.flatMap((item, index) => collectReferences(item, `${path}[${index}]`));
  if (typeof value !== "object" || value === null) return [];
  if (refLike(value)) return [{ reference: value, path }];
  return Object.entries(value).flatMap(([key, child]) => collectReferences(child, `${path}.${key}`));
}

function dayCount(start: string, end: string): number {
  const a = Date.parse(`${start}T00:00:00Z`);
  const b = Date.parse(`${end}T00:00:00Z`);
  return Math.floor((b - a) / 86_400_000) + 1;
}

export function validateDomain(dataset: DomainDataset, asOf = new Date().toISOString().slice(0, 10)): DomainIssue[] {
  const issues: DomainIssue[] = [];
  const { manifest, records } = dataset;
  const allRecords = [...(dataset.sharedRecords ?? []), ...records];

  const add = (code: string, severity: ValidationSeverity, path: string, message: string) =>
    issues.push({ code, severity, path, message });

  const seen = new Map<string, number>();
  for (const record of allRecords) {
    const key = `${record.scope}:${record.id}`;
    const count = (seen.get(key) ?? 0) + 1;
    seen.set(key, count);
    if (count > 1) add("duplicate-id", "blocking", `records[${record.id}]`, `ID duplicado no escopo ${record.scope}.`);
  }

  const recordReferences = records.flatMap((record, index) =>
    Object.entries(record)
      .filter(([key]) => !["scope", "type", "id"].includes(key))
      .flatMap(([key, value]) => collectReferences(value, `records[${index}].${key}`)),
  );
  const references = [
    ...collectReferences(manifest, "manifest"),
    ...recordReferences,
  ];
  for (const item of references) {
    const [issue] = validateReferences([item.reference], allRecords);
    if (issue) add(issue.code, "blocking", item.path, issue.message);
  }

  const groups = records.filter((record) => record.type === "VisitGroup");
  for (const group of groups) {
    const groupType = group.group_type;
    const places = Array.isArray(group.places) ? group.places.length : 0;
    if (groupType === "base" && places !== 1)
      add("base-place-cardinality", "blocking", `records[${group.id}].places`, "Uma cidade-base deve apontar para exatamente um Place.");
    if (groupType === "day_trip" && !group.parent_group)
      add("day-trip-parent-required", "blocking", `records[${group.id}].parent_group`, "Bate-volta precisa identificar sua cidade-base.");
    if (groupType === "itinerary_circuit" && places < 2)
      add("circuit-needs-multiple-places", "blocking", `records[${group.id}].places`, "Circuito itinerante precisa abranger ao menos dois lugares.");
    if (typeof group.start_date === "string" && typeof group.end_date === "string" && group.end_date < group.start_date)
      add("visit-group-date-order", "blocking", `records[${group.id}]`, "A data final do agrupamento antecede a inicial.");
  }

  const stages = records.filter((record) => record.type === "RouteStage");
  const stageSequences = new Set<number>();
  for (const stage of stages) {
    if (typeof stage.sequence === "number") {
      if (stageSequences.has(stage.sequence))
        add("duplicate-stage-sequence", "blocking", `records[${stage.id}].sequence`, "Número de sequência de etapa duplicado.");
      stageSequences.add(stage.sequence);
    }
  }

  const days = records.filter((record) => record.type === "DayPlan");
  const dayNumbers = new Set<number>();
  for (const day of days) {
    if (typeof day.day_number === "number") {
      if (dayNumbers.has(day.day_number))
        add("duplicate-day-number", "blocking", `records[${day.id}].day_number`, "Número de dia duplicado.");
      dayNumbers.add(day.day_number);
    }
  }

  const activities = records.filter((record) => record.type === "Activity");
  for (const activity of activities) {
    if (typeof activity.start_local === "string" && typeof activity.end_local === "string" && activity.end_local < activity.start_local)
      add("activity-time-order", "warning", `records[${activity.id}]`, "O horário final é anterior ao inicial; verificar mudança de dia/fuso ou corrigir.");
  }

  const start = manifest.travel_window?.start;
  const end = manifest.travel_window?.end;
  if (start && end) {
    if (end < start) add("trip-date-order", "blocking", "manifest.travel_window", "O retorno antecede a partida.");
    else if (dayCount(start, end) > 30) add("trip-duration-exceeded", "blocking", "manifest.travel_window", "A viagem excede o limite de 30 dias corridos, incluindo ida e retorno.");
  } else {
    add("trip-window-incomplete", "warning", "manifest.travel_window", "Janela da viagem incompleta; duração porta a porta ainda não pode ser verificada.");
  }

  const origin = manifest.origin;
  const returnRef = manifest.return;
  if (!origin || origin.id !== "place:airport:rec" || !returnRef || returnRef.id !== "place:airport:rec")
    add("rec-origin-return-required", "blocking", "manifest", "A viagem deve começar e terminar no aeroporto de Recife (REC).");

  for (const record of records.filter((item) => item.type === "Evidence")) {
    if (record.status === "expired" || record.status === "superseded")
      add("evidence-not-current", "warning", `records[${record.id}].status`, "Evidência expirada ou substituída não deve sustentar informação apresentada como atual.");
    if (record.status === "current" && typeof record.valid_until === "string" && record.valid_until < asOf)
      add("evidence-validity-expired", "blocking", `records[${record.id}].valid_until`, "Evidência marcada atual já ultrapassou sua validade.");
  }

  const decisions = records.filter((item) => item.type === "Decision");
  for (const decision of decisions) {
    if (decision.status === "superseded" && !decision.supersedes_decision)
      add("decision-supersession-missing", "warning", `records[${decision.id}]`, "Decisão substituída deve apontar para a decisão que substitui.");
  }

  for (const item of records.filter((record) => record.type === "VisitGroup" && record.group_type === "day_trip")) {
    const hours = item.travel_hours_each_way;
    if (typeof hours === "number" && hours > 3 && item.exception_justification !== "F04")
      add("day-trip-duration-exceeded", "blocking", `records[${item.id}].travel_hours_each_way`, "Bate-volta acima de 3h por direção exige justificativa excepcional F04.");
    if (item.exception_justification === "F04" && (typeof item.effective_visit_hours !== "number" || item.effective_visit_hours < 4))
      add("day-trip-f04-insufficient-visit", "blocking", `records[${item.id}]`, "Exceção F04 exige pelo menos quatro horas efetivas de visita.");
  }

  return issues;
}
