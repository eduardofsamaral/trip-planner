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
function isIanaTimezone(value: unknown): value is string {
  if (typeof value !== "string" || !value) return false;
  try { new Intl.DateTimeFormat("en", { timeZone: value }); return true; } catch { return false; }
}
function isOffsetDateTime(value: unknown): value is string {
  return typeof value === "string" && /(?:Z|[+-](?:0\d|1\d|2[0-3]):[0-5]\d)$/.test(value) && Number.isFinite(Date.parse(value));
}
function asReference(value: unknown): TypedReference | undefined {
  return refLike(value) ? value : undefined;
}
function asArray(value: unknown): unknown[] {
  return Array.isArray(value) ? value : [];
}
function idOf(value: unknown): string | undefined {
  return asReference(value)?.id;
}

export function validateDomain(dataset: DomainDataset, asOf = new Date().toISOString().slice(0, 10)): DomainIssue[] {
  const issues: DomainIssue[] = [];
  const { manifest, records } = dataset;
  const sharedRecords = [...(dataset.sharedRecords ?? [])];
  const allRecords = [...sharedRecords, ...records];
  const add = (code: string, severity: ValidationSeverity, path: string, message: string) =>
    issues.push({ code, severity, path, message });

  // Identity and typed references.
  const seen = new Map<string, number>();
  for (const record of sharedRecords) {
    if (record.scope !== "shared") add("shared-record-scope", "blocking", `records[${record.id}].scope`, "Catálogo compartilhado só pode conter registros de escopo shared.");
  }
  for (const record of records) {
    if (record.scope !== "trip") add("trip-record-scope", "blocking", `records[${record.id}].scope`, "Agregado de viagem só pode conter registros de escopo trip.");
  }
  for (const record of allRecords) {
    const key = `${record.scope}:${record.id}`;
    const count = (seen.get(key) ?? 0) + 1;
    seen.set(key, count);
    if (count > 1) add("duplicate-id", "blocking", `records[${record.id}]`, `ID duplicado no escopo ${record.scope}.`);
    if (record.scope === "shared" && !/^[a-z][a-z0-9-]*:[a-z][a-z0-9-]*:[a-z0-9-]+(?:-[a-z0-9-]+)*$/.test(record.id))
      add("shared-id-namespace", "blocking", `records[${record.id}].id`, "ID compartilhado deve usar namespace global tipado.");
  }
  const referencesInRecords = (items: readonly DomainRecord[], collection: string) =>
    items.flatMap((record, index) =>
      Object.entries(record).filter(([key]) => !["scope", "type", "id"].includes(key))
        .flatMap(([key, value]) => collectReferences(value, `${collection}[${index}].${key}`)),
    );
  const recordReferences = [
    ...referencesInRecords(sharedRecords, "sharedRecords"),
    ...referencesInRecords(records, "records"),
  ];
  const references = [...collectReferences(manifest, "manifest"), ...recordReferences];
  for (const item of references) {
    const [issue] = validateReferences([item.reference], allRecords);
    if (issue) add(issue.code, "blocking", item.path, issue.message);
  }

  // Visit groups, circuit continuity and typed grouping rules.
  const groups = records.filter((record) => record.type === "VisitGroup");
  const groupById = new Map(groups.map((group) => [group.id, group]));
  for (const group of groups) {
    const path = `records[${group.id}]`;
    const groupType = group.group_type;
    const places = asArray(group.places);
    if (groupType === "base" && places.length !== 1)
      add("base-place-cardinality", "blocking", `${path}.places`, "Uma cidade-base deve apontar para exatamente um Place.");
    if (groupType === "day_trip") {
      if (places.length !== 1) add("day-trip-destination-cardinality", "blocking", `${path}.places`, "Bate-volta deve identificar exatamente um destino, separado da cidade-base de origem.");
      const parent = asReference(group.parent_group);
      if (!parent) add("day-trip-parent-required", "blocking", `${path}.parent_group`, "Bate-volta precisa identificar sua cidade-base.");
      else if (groupById.get(parent.id)?.group_type !== "base")
        add("day-trip-parent-not-base", "blocking", `${path}.parent_group`, "O agrupamento-pai de um bate-volta deve ser uma cidade-base.");
    }
    if (groupType === "itinerary_circuit" && places.length < 2)
      add("circuit-needs-multiple-places", "blocking", `${path}.places`, "Circuito itinerante precisa abranger ao menos dois lugares.");
    if (groupType === "regional_group" && places.length < 1)
      add("group-place-required", "blocking", `${path}.places`, "Agrupamento regional precisa identificar ao menos um lugar.");
    if (["independent_overnight", "passage_stop", "transit_connection"].includes(String(groupType)) && places.length !== 1)
      add("single-place-group-cardinality", "blocking", `${path}.places`, "Pernoite independente, parada de passagem e conexão devem identificar exatamente um lugar.");
    if (groupType === "passage_stop" && group.overnight_count !== undefined && group.overnight_count !== 0)
      add("passage-stop-overnight", "blocking", `${path}.overnight_count`, "Parada de passagem não deve criar pernoite implícito.");
    if (groupType === "transit_connection" && group.parent_group)
      add("transit-connection-not-base", "warning", `${path}.parent_group`, "Conexão de trânsito não deve ser tratada como cidade-base.");
    if (typeof group.start_date === "string" && typeof group.end_date === "string" && group.end_date < group.start_date)
      add("visit-group-date-order", "blocking", path, "A data final do agrupamento antecede a inicial.");
  }

  const stages = records.filter((record) => record.type === "RouteStage");
  const sequences = new Set<string>();
  const stagesByGroup = new Map<string, DomainRecord[]>();
  for (const stage of stages) {
    const groupId = idOf(stage.group);
    if (groupId) stagesByGroup.set(groupId, [...(stagesByGroup.get(groupId) ?? []), stage]);
    const key = `${groupId ?? "unassigned"}:${String(stage.sequence)}`;
    if (sequences.has(key)) add("duplicate-stage-sequence", "blocking", `records[${stage.id}].sequence`, "Número de sequência de etapa duplicado no mesmo agrupamento.");
    sequences.add(key);
  }
  for (const circuit of groups.filter((group) => group.group_type === "itinerary_circuit" && !stagesByGroup.has(group.id))) {
    add("circuit-without-stages", "blocking", `records[${circuit.id}].stage_refs`, "Circuito itinerante deve possuir etapas explícitas.");
  }
  for (const [groupId, groupStages] of stagesByGroup) {
    const group = groupById.get(groupId);
    if (group?.group_type !== "itinerary_circuit") continue;
    if (groupStages.length === 0) {
      add("circuit-without-stages", "blocking", `records[${group.id}].stage_refs`, "Circuito itinerante deve possuir etapas explícitas.");
      continue;
    }
    const ordered = [...groupStages].sort((a, b) => Number(a.sequence) - Number(b.sequence));
    for (let i = 0; i < ordered.length; i++) {
      if (Number(ordered[i]!.sequence) !== i + 1)
        add("circuit-stage-sequence-gap", "blocking", `records[${ordered[i]!.id}].sequence`, "As etapas do circuito devem ter sequência contínua iniciada em 1.");
      if (i > 0 && idOf(ordered[i - 1]!.to) !== idOf(ordered[i]!.from))
        add("circuit-stage-discontinuity", "blocking", `records[${ordered[i]!.id}]`, "A etapa não parte do destino da etapa anterior do circuito.");
    }
    const expected = asArray(group.stage_refs).map(idOf).filter(Boolean);
    if (expected.length === 0)
      add("circuit-stage-refs-required", "blocking", `records[${group.id}].stage_refs`, "Circuito deve declarar explicitamente suas etapas por referência.");
    else if (expected.length !== ordered.length || expected.some((id, i) => id !== ordered[i]?.id))
      add("circuit-stage-membership", "blocking", `records[${group.id}].stage_refs`, "A lista de etapas do circuito não corresponde às etapas ordenadas associadas.");
    const placeIds = new Set(asArray(group.places).map(idOf).filter(Boolean));
    for (const stage of ordered) {
      if (!placeIds.has(idOf(stage.from)) || !placeIds.has(idOf(stage.to)))
        add("circuit-stage-place-membership", "blocking", `records[${stage.id}]`, "Origem e destino de cada etapa devem pertencer aos lugares declarados no circuito.");
    }
    if (group.overnight_count !== undefined) {
      const allocated = ordered.reduce((sum, stage) => sum + (typeof stage.overnights === "number" ? stage.overnights : 0), 0);
      if (allocated !== group.overnight_count)
        add("circuit-overnight-total", "blocking", `records[${group.id}].overnight_count`, "A soma de pernoites das etapas deve corresponder ao total do circuito.");
    }
  }

  // Each physical overnight allocation must have one owner across the trip.
  const overnightOwners = new Map<string, string>();
  for (const record of records) {
    for (const allocation of asArray(record.overnight_allocations)) {
      if (typeof allocation !== "object" || allocation === null || !("date" in allocation)) continue;
      const date = String(allocation.date);
      const previous = overnightOwners.get(date);
      if (previous) add("duplicate-overnight-allocation", "blocking", `records[${record.id}].overnight_allocations`, `A noite de ${date} já está atribuída a ${previous}.`);
      else overnightOwners.set(date, record.id);
    }
  }

  // Day plans, local times and IANA time zones.
  const days = records.filter((record) => record.type === "DayPlan");
  const dayNumbers = new Set<number>();
  const dayDates = new Set<string>();
  for (const day of days) {
    if (typeof day.day_number === "number") {
      if (dayNumbers.has(day.day_number)) add("duplicate-day-number", "blocking", `records[${day.id}].day_number`, "Número de dia duplicado.");
      dayNumbers.add(day.day_number);
    }
    if (typeof day.local_date === "string") {
      if (dayDates.has(day.local_date)) add("duplicate-local-day", "blocking", `records[${day.id}].local_date`, "Data local duplicada em mais de um DayPlan.");
      dayDates.add(day.local_date);
      if (manifest.travel_window?.start && day.local_date < manifest.travel_window.start)
        add("day-before-trip-window", "blocking", `records[${day.id}].local_date`, "Dia planejado antecede o início da viagem.");
      if (manifest.travel_window?.end && day.local_date > manifest.travel_window.end)
        add("day-after-trip-window", "blocking", `records[${day.id}].local_date`, "Dia planejado ultrapassa o retorno da viagem.");
    }
    if (day.timezone !== undefined && !isIanaTimezone(day.timezone))
      add("invalid-timezone", "blocking", `records[${day.id}].timezone`, "Fuso deve ser um identificador IANA válido.");
  }
  for (const activity of records.filter((record) => record.type === "Activity")) {
    if (activity.timezone !== undefined && !isIanaTimezone(activity.timezone))
      add("invalid-timezone", "blocking", `records[${activity.id}].timezone`, "Fuso da atividade deve ser um identificador IANA válido.");
    if (typeof activity.start_local === "string" && typeof activity.end_local === "string" && activity.end_local < activity.start_local && activity.crosses_midnight !== true)
      add("activity-time-order", "blocking", `records[${activity.id}]`, "Horário final anterior ao inicial exige indicação explícita de travessia de meia-noite.");
  }

  // Transport chronology and shared-leg identity.
  const transportLegs = records.filter((record) => record.type === "TransportLeg");
  for (const leg of transportLegs) {
    if (leg.departure_local !== undefined && !isOffsetDateTime(leg.departure_local))
      add("transport-departure-offset-required", "blocking", `records[${leg.id}].departure_local`, "Partida deve incluir offset ou Z para preservar o instante.");
    if (leg.arrival_local !== undefined && !isOffsetDateTime(leg.arrival_local))
      add("transport-arrival-offset-required", "blocking", `records[${leg.id}].arrival_local`, "Chegada deve incluir offset ou Z para preservar o instante.");
    if (isOffsetDateTime(leg.departure_local) && isOffsetDateTime(leg.arrival_local)) {
      if (Date.parse(leg.arrival_local) < Date.parse(leg.departure_local))
        add("transport-time-order", "blocking", `records[${leg.id}]`, "Chegada ocorre antes da partida no tempo absoluto.");
      if (leg.departure_local.slice(0, 10) !== leg.arrival_local.slice(0, 10) && leg.overnight !== true)
        add("transport-crosses-date", "warning", `records[${leg.id}].overnight`, "Trecho atravessa datas locais; confirme se deve ser identificado como deslocamento noturno.");
    }
    if (Array.isArray(leg.shared_by) && leg.shared_by.length < 2)
      add("shared-transport-minimum-users", "warning", `records[${leg.id}].shared_by`, "Trecho compartilhado deve identificar ao menos dois consumidores.");
  }
  const legById = new Map(transportLegs.map((leg) => [leg.id, leg]));
  for (const connection of records.filter((record) => record.type === "TransitConnection")) {
    if (idOf(connection.arrival_leg) === idOf(connection.departure_leg))
      add("transit-connection-distinct-legs", "blocking", `records[${connection.id}]`, "Conexão deve relacionar trechos de chegada e saída distintos.");
    const arrival = legById.get(idOf(connection.arrival_leg) ?? "");
    const departure = legById.get(idOf(connection.departure_leg) ?? "");
    const placeId = idOf(connection.place);
    if (arrival && idOf(arrival.to) !== placeId)
      add("transit-arrival-place-mismatch", "blocking", `records[${connection.id}].arrival_leg`, "O trecho de chegada deve terminar no local da conexão.");
    if (departure && idOf(departure.from) !== placeId)
      add("transit-departure-place-mismatch", "blocking", `records[${connection.id}].departure_leg`, "O trecho de saída deve partir do local da conexão.");
  }

  // Global trip rules: REC and 30 calendar days door-to-door.
  const start = manifest.travel_window?.start;
  const end = manifest.travel_window?.end;
  if (start && end) {
    if (end < start) add("trip-date-order", "blocking", "manifest.travel_window", "O retorno antecede a partida.");
    else if (dayCount(start, end) > 30) add("trip-duration-exceeded", "blocking", "manifest.travel_window", "A viagem excede o limite de 30 dias corridos, incluindo ida e retorno.");
  } else add("trip-window-incomplete", "warning", "manifest.travel_window", "Janela incompleta; duração porta a porta ainda não pode ser verificada.");
  if (manifest.origin?.id !== "place:airport:rec" || manifest.return?.id !== "place:airport:rec")
    add("rec-origin-return-required", "blocking", "manifest", "A viagem deve começar e terminar no aeroporto de Recife (REC).");

  // Evidence validity and decision history.
  const evidenceRecords = records.filter((item) => item.type === "Evidence");
  for (const evidence of evidenceRecords) {
    if (evidence.status === "expired" || evidence.status === "superseded" || evidence.status === "unavailable")
      add("evidence-not-current", "warning", `records[${evidence.id}].status`, "Evidência não atual não pode sustentar informação apresentada como vigente.");
    if (evidence.status === "needs_reconfirmation")
      add("evidence-reconfirmation-required", "warning", `records[${evidence.id}].status`, "Evidência exige reconfirmação antes de uso como informação atual.");
    if (evidence.status === "current" && typeof evidence.valid_until === "string" && evidence.valid_until < asOf)
      add("evidence-validity-expired", "blocking", `records[${evidence.id}].valid_until`, "Evidência marcada atual já ultrapassou sua validade.");
    if (evidence.status === "current" && typeof evidence.reconfirm_before === "string" && evidence.reconfirm_before < asOf)
      add("evidence-reconfirmation-overdue", "blocking", `records[${evidence.id}].reconfirm_before`, "Prazo de reconfirmação já venceu; a evidência não pode ser apresentada como atual.");
  }
  const decisions = records.filter((item) => item.type === "Decision");
  const decisionById = new Map(decisions.map((decision) => [decision.id, decision]));
  const supersededTargets = new Set<string>();
  for (const decision of decisions) {
    const previous = asReference(decision.supersedes_decision);
    if (previous) {
      supersededTargets.add(previous.id);
      const target = decisionById.get(previous.id);
      if (!target) add("decision-history-missing", "blocking", `records[${decision.id}].supersedes_decision`, "A decisão anterior deve permanecer no histórico.");
      else if (target.status !== "superseded")
        add("decision-history-status", "blocking", `records[${target.id}].status`, "A decisão substituída deve permanecer registrada com estado superseded.");
      if (previous.id === decision.id)
        add("decision-self-supersession", "blocking", `records[${decision.id}].supersedes_decision`, "Uma decisão não pode substituir a si própria.");
    }
  }
  for (const decision of decisions) {
    if (decision.status === "superseded" && !supersededTargets.has(decision.id))
      add("decision-superseded-unlinked", "warning", `records[${decision.id}]`, "Decisão marcada superseded deve ser referenciada pela decisão que a substituiu.");
  }
  for (const decision of decisions) {
    const visited = new Set<string>([decision.id]);
    let cursor = asReference(decision.supersedes_decision)?.id;
    while (cursor) {
      if (visited.has(cursor)) {
        add("decision-supersession-cycle", "blocking", `records[${decision.id}].supersedes_decision`, "Histórico de decisões contém ciclo de supersessão.");
        break;
      }
      visited.add(cursor);
      cursor = asReference(decisionById.get(cursor)?.supersedes_decision)?.id;
    }
  }

  // Budget consistency and certainty semantics.
  for (const item of records.filter((record) => record.type === "BudgetItem")) {
    if (typeof item.amount === "number" && item.amount < 0)
      add("negative-budget-amount", "blocking", `records[${item.id}].amount`, "Valor orçamentário não pode ser negativo.");
    if (typeof item.currency === "string" && !/^[A-Z]{3}$/.test(item.currency))
      add("invalid-currency", "blocking", `records[${item.id}].currency`, "Moeda deve usar código ISO 4217 de três letras maiúsculas.");
    if (item.quantity !== undefined && (typeof item.quantity !== "number" || item.quantity <= 0))
      add("invalid-budget-quantity", "blocking", `records[${item.id}].quantity`, "Quantidade deve ser positiva.");
  }

  // F04: the exception is narrow, evidence-backed and contextually justified.
  for (const item of groups.filter((record) => record.group_type === "day_trip")) {
    const hours = item.travel_hours_each_way;
    if (typeof hours === "number" && hours > 3 && item.exception_justification !== "F04")
      add("day-trip-duration-exceeded", "blocking", `records[${item.id}].travel_hours_each_way`, "Bate-volta acima de 3h por direção exige justificativa excepcional F04.");
    if (item.exception_justification === "F04") {
      if (typeof hours !== "number" || hours <= 3)
        add("day-trip-f04-invalid-duration", "blocking", `records[${item.id}].travel_hours_each_way`, "F04 só se aplica quando o deslocamento excede o limite regular de 3h por direção.");
      if (item.exception_review_required === true)
        add("day-trip-f04-contextual-review", "warning", `records[${item.id}]`, "Caso limítrofe F04 requer revisão contextual humana antes de ser recomendado.");
      if (typeof item.effective_visit_hours !== "number" || item.effective_visit_hours < 4)
        add("day-trip-f04-insufficient-visit", "blocking", `records[${item.id}]`, "F04 exige ao menos quatro horas efetivas de visita.");
      if (typeof item.access_difficulty !== "string" || !item.access_difficulty.trim())
        add("day-trip-f04-access-justification", "blocking", `records[${item.id}].access_difficulty`, "F04 exige justificativa concreta de singularidade ou dificuldade de acesso.");
    }
  }

  return issues;
}
