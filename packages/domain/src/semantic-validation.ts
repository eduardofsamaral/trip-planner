import { validateReferences, type IndexedRecord, type TypedReference } from "./references.js";
import type { EditorialRecord } from "./editorial-records.js";
import { isVisitGroupRecord } from "./visit-group-record.js";
import { isRouteStageRecord, type RouteStageRecord } from "./route-stage-record.js";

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
  schema_version?: string;
  trip_id: string;
  title?: string;
  summary?: string;
  subtitle?: string;
  planning_status?: "wishlist" | "research" | "planned" | "confirmed" | "completed" | "cancelled";
  destination?: TypedReference;
  origin?: TypedReference;
  return?: TypedReference;
  travel_window?: { start?: string; end?: string; flexible?: boolean };
  site_visibility?: "public" | "withheld";
  media_refs?: readonly TypedReference[];
}
export interface DomainDataset {
  manifest: TripManifest;
  sharedRecords?: readonly DomainRecord[];
  records: readonly DomainRecord[];
  /** Editorial records validated against their family JSON Schema by loadTripDataset. */
  editorialRecords?: readonly EditorialRecord[];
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
  const groups = records.filter(isVisitGroupRecord);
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
      const excursionReferences = asArray(group.excursion_refs)
        .map(asReference)
        .filter((reference): reference is TypedReference => reference !== undefined);
      if (excursionReferences.length !== 1) {
        add("day-trip-excursion-reference-cardinality", "blocking", `${path}.excursion_refs`, "Bate-volta deve declarar exatamente uma referência explícita a Excursion.");
      } else if (excursionReferences[0]?.type !== "Excursion") {
        add("day-trip-excursion-reference-type", "blocking", `${path}.excursion_refs`, "A referência do bate-volta deve apontar para Excursion.");
      }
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

  const referenceKey = (reference: TypedReference) =>
    `${reference.scope}:${reference.type}:${reference.id}`;
  const resolveUniqueReference = (reference: TypedReference | undefined) => {
    if (!reference) return undefined;
    const matches = allRecords.filter(
      (record) =>
        record.scope === reference.scope &&
        record.type === reference.type &&
        record.id === reference.id,
    );
    return matches.length === 1 ? matches[0] : undefined;
  };
  for (const group of groups.filter((record) => record.group_type === "day_trip")) {
    const excursionReference = asReference(asArray(group.excursion_refs)[0]);
    const parentReference = asReference(group.parent_group);
    const parent = resolveUniqueReference(parentReference);
    const excursion = resolveUniqueReference(excursionReference);
    if (!parent || parent.type !== "VisitGroup" || !excursion || excursion.type !== "Excursion") continue;
    const basePlaces = asArray(parent.places)
      .map(asReference)
      .filter((reference): reference is TypedReference => Boolean(reference));
    const departure = asReference(excursion.departure_base);
    if (
      basePlaces.length === 1 &&
      departure &&
      referenceKey(basePlaces[0]!) !== referenceKey(departure)
    ) {
      add(
        "day-trip-excursion-origin-mismatch",
        "blocking",
        `records[${group.id}].excursion_refs`,
        "A origem da Excursion deve corresponder ao Place único da cidade-base pai.",
      );
    }
    const visitDestinations = asArray(group.places)
      .map(asReference)
      .filter((reference): reference is TypedReference => Boolean(reference));
    const excursionDestinations = asArray(excursion.destinations)
      .map(asReference)
      .filter((reference): reference is TypedReference => Boolean(reference));
    if (
      visitDestinations.some((destination) =>
        !excursionDestinations.some((candidate) => referenceKey(candidate) === referenceKey(destination)),
      )
    ) {
      add(
        "day-trip-excursion-destination-mismatch",
        "blocking",
        `records[${group.id}].excursion_refs`,
        "Todos os Places do VisitGroup devem estar incluídos nos destinos canônicos da Excursion.",
      );
    }
  }

  const stages = records.filter((record): record is RouteStageRecord => isRouteStageRecord(record));
  const sequences = new Set<string>();
  const stagesByGroup = new Map<string, RouteStageRecord[]>();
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
      if (i > 0 && Number(ordered[i]!.sequence) !== Number(ordered[i - 1]!.sequence) + 1)
        add("circuit-stage-sequence-gap", "blocking", `records[${ordered[i]!.id}].sequence`, "As etapas do circuito devem manter sequência contínua e crescente.");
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
      if (previous) add("duplicate-overnight-allocation", "blocking", `records[${record.id}].overnight_allocations`, `A noite de ${date} já está atribuída a ${previous}.`);      else overnightOwners.set(date, record.id);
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
  const activityById = new Map(records.filter((record) => record.type === "Activity").map((activity) => [activity.id, activity]));
  for (const day of days) {
    const summary = typeof day.summary === "string" ? day.summary.replace(/\s+/g, " ").trim() : "";
    if (!summary) continue;
    for (const entry of asArray(day.entries)) {
      if (typeof entry !== "object" || entry === null || !("item_ref" in entry)) continue;
      const reference = asReference(entry.item_ref);
      if (reference?.type !== "Activity") continue;
      const activity = activityById.get(reference.id);
      const notes = typeof activity?.notes === "string" ? activity.notes.replace(/\s+/g, " ").trim() : "";
      if (notes && notes.startsWith(summary)) {
        add("activity-notes-repeat-day-summary", "warning", "records[" + reference.id + "].notes", "A observação da atividade repete o resumo do dia; mantenha em Activity.notes apenas informação específica da atividade.");
      }
    }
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
  const budgetRecords = records.filter((record) => record.type === "BudgetItem");
  for (const item of budgetRecords) {
    const path = `records[${item.id}]`;
    if (typeof item.amount === "number" && item.amount < 0)
      add("negative-budget-amount", "blocking", `${path}.amount`, "Valor orçamentário não pode ser negativo.");
    if (typeof item.amount_min === "number" && item.amount_min < 0 || typeof item.amount_max === "number" && item.amount_max < 0)
      add("negative-budget-amount", "blocking", path, "Faixa orçamentária não pode conter valores negativos.");
    if (typeof item.amount_min === "number" && typeof item.amount_max === "number" && item.amount_min > item.amount_max)
      add("budget-range-order", "blocking", path, "O valor mínimo do orçamento não pode superar o máximo.");
    if (typeof item.currency === "string" && !/^[A-Z]{3}$/.test(item.currency))
      add("invalid-currency", "blocking", `${path}.currency`, "Moeda deve usar código ISO 4217 de três letras maiúsculas.");
    if (item.quantity !== undefined && (typeof item.quantity !== "number" || item.quantity <= 0))
      add("invalid-budget-quantity", "blocking", `${path}.quantity`, "Quantidade deve ser positiva.");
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


  // Approved Egypt PoC cross-record contracts.
  const recordByKey = new Map(allRecords.map((record) => [`${record.scope}:${record.id}`, record]));
  const resolveRecord = (value: unknown): DomainRecord | undefined => {
    const reference = asReference(value);
    return reference ? recordByKey.get(`${reference.scope}:${reference.id}`) : undefined;
  };
  const sameText = (left: unknown, right: unknown): boolean =>
    typeof left === "string" && typeof right === "string" &&
    left.trim().toLocaleLowerCase() === right.trim().toLocaleLowerCase();
  const sameStringList = (left: unknown, right: unknown): boolean => {
    if (!Array.isArray(left) || !Array.isArray(right)) return false;
    const normalize = (items: unknown[]) => items
      .filter((item): item is string => typeof item === "string")
      .map((item) => item.trim().toLocaleLowerCase()).sort();
    const a = normalize(left);
    const b = normalize(right);
    return a.length === left.length && b.length === right.length &&
      a.length === b.length && a.every((item, index) => item === b[index]);
  };

  // Editorial subjects and duplicated canonical facts.
  const editorialSubjects: Record<string, readonly string[]> = {
    AttractionEditorial: ["Place", "Activity"],
    FoodEditorial: ["FoodExperience", "Place"],
    RestaurantEditorial: ["Restaurant", "Place"],
    StayEditorial: ["Stay", "Place"],
    CityEditorial: ["Place", "VisitGroup"],
  };
  const editorialClassifications: Record<string, readonly string[]> = {
    AttractionEditorial: ["must_see", "recommended", "complementary"],
    RestaurantEditorial: ["recommended", "alternative", "less_suitable"],
    StayEditorial: ["recommended", "alternative", "less_suitable", "reference", "excluded"],
  };
  for (const editorial of records.filter((record) => Object.hasOwn(editorialSubjects, record.type))) {
    const path = `records[${editorial.id}]`;
    const subjects = asArray(editorial.subject_refs);
    if (subjects.length === 0) {
      add("editorial-subject-required", "blocking", `${path}.subject_refs`, "Ficha editorial deve apontar para ao menos um sujeito canônico.");
    }
    if (editorial.type === "FoodEditorial" && !subjects.some((rawReference) => asReference(rawReference)?.type === "FoodExperience")) {
      add("editorial-food-experience-required", "blocking", `${path}.subject_refs`, "FoodEditorial deve referenciar ao menos um FoodExperience canônico.");
    }
    for (const [index, rawReference] of subjects.entries()) {
      const reference = asReference(rawReference);
      if (!reference || !editorialSubjects[editorial.type]?.includes(reference.type)) {
        add("editorial-subject-type", "blocking", `${path}.subject_refs[${index}]`, "Tipo de sujeito incompatível com a família editorial.");
      }
    }
    const allowedClassifications = editorialClassifications[editorial.type];
    if (editorial.classification !== undefined &&
        (!allowedClassifications || typeof editorial.classification !== "string" || !allowedClassifications.includes(editorial.classification))) {
      add("editorial-classification-valid", "blocking", `${path}.classification`, "Classificação não pertence ao vocabulário da família editorial.");
    }

    // Area is a domain relationship, not a free-text editorial label.
    if (editorial.type === "RestaurantEditorial" || editorial.type === "StayEditorial") {
      const subjectType = editorial.type === "RestaurantEditorial" ? "Restaurant" : "Stay";
      for (const subjectReference of subjects) {
        const reference = asReference(subjectReference);
        const subject = resolveRecord(subjectReference);
        if (!reference || reference.type !== subjectType || !subject?.area) continue;
        const areaReference = asReference(subject.area);
        const area = resolveRecord(subject.area);
        if (!areaReference || areaReference.type !== "Place" || !area ||
            !["district", "neighborhood", "locality"].includes(String(area.place_type))) {
          add("entity-area-place-type", "blocking", `records[${subject.id}].area`,
            "A área de restaurante/hospedagem deve referenciar um Place do tipo district, neighborhood ou locality.");
        }
      }
    }
  }

  // Budget range and ISO 4217 currency validation. Totals are intentionally not
  // calculated here: no aggregate-total contract exists in this schema version.
  const intlWithCurrencyList = Intl as unknown as { supportedValuesOf?: (key: "currency") => string[] };
  const isoCurrencies = new Set(intlWithCurrencyList.supportedValuesOf?.("currency") ?? [
    "AED", "ARS", "AUD", "BRL", "CAD", "CHF", "CNY", "CZK", "DKK", "EGP", "EUR",
    "GBP", "HKD", "HUF", "IDR", "ILS", "INR", "ISK", "JPY", "KRW", "MAD", "MXN",
    "MYR", "NOK", "NZD", "PHP", "PLN", "SEK", "SGD", "THB", "TRY", "TWD", "USD",
    "VND", "ZAR",
  ]);
  for (const item of records.filter((record) => record.type === "BudgetItem")) {
    const path = `records[${item.id}]`;
    if (typeof item.amount_min === "number" && typeof item.amount_max === "number" && item.amount_min > item.amount_max) {
      add("budget-range-order", "blocking", `${path}.amount_min`, "amount_min não pode ser maior que amount_max.");
    }
    if (typeof item.currency !== "string" || !isoCurrencies.has(item.currency)) {      add("budget-currency-valid", "blocking", `${path}.currency`, "Moeda deve ser um código ISO 4217 reconhecido.");
    }
    if (item.quantity !== undefined && !["per_person", "per_group", "per_night", "per_day", "per_item"].includes(String(item.cost_scope))) {
      add("budget-quantity-scope", "blocking", `${path}.cost_scope`, "Quantidade só pode multiplicar uma unidade de custo explicitamente reconhecida.");
    }
  }

  // TripBudgetSummary defines the scope of aggregation; BudgetItem values remain unit-level.
  const budgetSummaries = records.filter((record) => record.type === "TripBudgetSummary");
  if (budgetSummaries.length > 1) {
    add("budget-summary-cardinality", "blocking", "records", "A viagem pode declarar no máximo um TripBudgetSummary.");
  }
  for (const summary of budgetSummaries) {
    const path = `records[${summary.id}]`;
    const included = asArray(summary.included_item_refs);
    const optional = asArray(summary.optional_item_refs);
    const includedIds = included.map(asReference).filter((ref): ref is TypedReference => Boolean(ref));
    const optionalIds = optional.map(asReference).filter((ref): ref is TypedReference => Boolean(ref));
    if (includedIds.some((ref) => ref.type !== "BudgetItem") || optionalIds.some((ref) => ref.type !== "BudgetItem")) {
      add("budget-summary-reference-type", "blocking", path, "TripBudgetSummary só pode referenciar BudgetItem.");
    }
    const includedKeys = includedIds.map((ref) => `${ref.scope}:${ref.id}`);
    const optionalKeys = optionalIds.map((ref) => `${ref.scope}:${ref.id}`);
    if (new Set(includedKeys).size !== includedKeys.length || new Set(optionalKeys).size !== optionalKeys.length) {
      add("budget-summary-duplicate-reference", "blocking", path, "Uma referência de custo não pode aparecer repetida no mesmo conjunto.");
    }
    if (includedKeys.some((key) => optionalKeys.includes(key))) {
      add("budget-summary-overlapping-reference", "blocking", path, "Um custo não pode ser simultaneamente incluído e opcional.");
    }
    for (const reference of includedIds) {
      const item = resolveRecord(reference);
      if (!item || item.type !== "BudgetItem") continue;
      if (item.quantity === undefined) {
        add("budget-summary-quantity-required", "blocking", `${path}.included_item_refs`, "Todo custo incluído no resumo precisa declarar quantity explicitamente.");
      }
      if (item.cost_scope === "per_person" && item.quantity !== summary.party_size) {
        add("budget-summary-party-size-mismatch", "blocking", `${path}.included_item_refs`, "Custos por pessoa devem usar quantity igual a party_size.");
      }
    }
    for (const reference of optionalIds) {
      const item = resolveRecord(reference);
      if (!item || item.type !== "BudgetItem") continue;
      if (item.quantity === undefined) {
        add("budget-summary-optional-quantity-required", "blocking", `${path}.optional_item_refs`, "Todo custo opcional precisa declarar quantity explicitamente.");
      }
      if (item.cost_scope === "per_person" && item.quantity !== summary.party_size) {
        add("budget-summary-optional-party-size-mismatch", "blocking", `${path}.optional_item_refs`, "Custos opcionais por pessoa devem usar quantity igual a party_size.");
      }
    }
    if (summary.status === "complete" && asArray(summary.missing_categories).length > 0) {
      add("budget-summary-incomplete-categories", "blocking", `${path}.missing_categories`, "Resumo completo não pode declarar categorias pendentes.");
    }
    if (summary.status === "incomplete" && (summary.amount_min !== undefined || summary.amount_max !== undefined)) {
      add("budget-summary-premature-total", "blocking", path, "Resumo incompleto não pode publicar um total consolidado.");
    }
    const exchangeRates = asArray(summary.exchange_rates).filter((rate): rate is Record<string, unknown> => typeof rate === "object" && rate !== null);
    for (const rate of exchangeRates) {
      const evidenceRef = asReference(rate.evidence_ref);
      if (!evidenceRef || evidenceRef.type !== "Evidence") {
        add("budget-summary-fx-evidence", "blocking", path, "Cada taxa cambial precisa referenciar Evidence.");
      } else {
        const evidence = resolveRecord(evidenceRef);
        if (!evidence || evidence.type !== "Evidence" || evidence.status !== "current") {
          add("budget-summary-fx-evidence-current", "blocking", path, "A taxa cambial precisa de Evidence vigente.");
        }
      }
      if (rate.from_currency === rate.to_currency) {
        add("budget-summary-fx-currency-pair", "blocking", path, "A origem e o destino da taxa cambial devem ser moedas diferentes.");
      }
    }
    if (summary.status === "complete") {
      const currencies = new Set(includedIds.map((ref) => resolveRecord(ref)?.currency).filter((value): value is string => typeof value === "string"));
      for (const currency of currencies) {
        if (currency !== summary.base_currency && !exchangeRates.some((rate) => rate.from_currency === currency && rate.to_currency === summary.base_currency)) {
          add("budget-summary-fx-rate-missing", "blocking", path, `Falta taxa cambial sustentada para ${currency} → ${String(summary.base_currency)}.`);
        }
      }
    }
    if (typeof summary.amount_min === "number" && typeof summary.amount_max === "number" && summary.amount_min > summary.amount_max) {
      add("budget-summary-range-order", "blocking", `${path}.amount_min`, "amount_min não pode ser maior que amount_max.");
    }
  }

  // Visa requirements must resolve a destination and evidence before publication.
  for (const visa of records.filter((record) => record.type === "VisaRequirement")) {
    const path = `records[${visa.id}]`;
    const evidenceRefs = asArray(visa.evidence_refs).map(asReference).filter((value): value is TypedReference => Boolean(value));
    if (!["required", "exempt", "conditional", "unconfirmed"].includes(String(visa.requirement_state))) {
      add("visa-requirement-state-invalid", "blocking", `${path}.requirement_state`, "Estado do requisito de visto deve usar um valor canônico.");
    }
    if (visa.requirement_state === "exempt" && (visa.visa_type !== "visa_free" || visa.entry_count !== "not_applicable")) {
      add("visa-exemption-inconsistent", "blocking", path, "Dispensa de visto exige visa_free e entry_count not_applicable.");
    }
    if (!asReference(visa.destination) || asReference(visa.destination)?.type !== "Place") {
      add("visa-destination-required", "blocking", `${path}.destination`, "Requisito de visto deve apontar para um destino tipado.");
    }
    if (evidenceRefs.length === 0 || typeof visa.verification_date !== "string") {
      add("visa-evidence-required", "blocking", path, "Requisito de visto deve declarar Evidence e data de verificação.");
      continue;
    }
    if (visa.verification_date > asOf) {
      add("visa-verification-date-future", "blocking", `${path}.verification_date`, "A data de verificação do visto não pode estar no futuro.");
    }
    const resolvedSources = evidenceRefs
      .map(resolveRecord)
      .filter((record): record is DomainRecord => Boolean(record && record.type === "Evidence"));
    if (resolvedSources.length !== evidenceRefs.length) {
      add("visa-evidence-unresolved", "blocking", `${path}.evidence_refs`, "Todas as fontes do requisito devem resolver para Evidence.");
    }
    if (resolvedSources.some((source) => source.status !== "current")) {
      add("visa-evidence-reconfirmation", "warning", `${path}.evidence_refs`, "Ao menos uma evidência do requisito exige reconfirmação; o card deve sinalizar a necessidade.");
    }
  }

  // Official emergency contacts must be supported by currently valid evidence.
  for (const contact of records.filter((record) => record.type === "EmergencyContact" && record.contact_kind === "official")) {
    const path = `records[${contact.id}]`;
    const sourceRefs = asArray(contact.source_refs).map(asReference).filter((value): value is TypedReference => Boolean(value));
    if (sourceRefs.length === 0 || typeof contact.verification_date !== "string") {
      add("emergency-source-required", "blocking", path, "Contato oficial exige Evidence e data de verificação.");
      continue;
    }
    if (contact.verification_date > asOf) {
      add("emergency-verification-date-future", "blocking", `${path}.verification_date`, "A data de verificação não pode estar no futuro.");
    }
    const resolvedSources = sourceRefs
      .map(resolveRecord)
      .filter((evidence): evidence is DomainRecord => Boolean(evidence && evidence.type === "Evidence"));
    const hasCurrentSource = resolvedSources.some((evidence) =>
      evidence.status === "current" &&
      !(typeof evidence.valid_until === "string" && evidence.valid_until < asOf) &&
      !(typeof evidence.reconfirm_before === "string" && evidence.reconfirm_before < asOf),
    );
    if (!hasCurrentSource) {
      const code = resolvedSources.length > 0 ? "emergency-expired-source" : "emergency-source-required";
      add(code, "blocking", `${path}.source_refs`, "Contato oficial exige ao menos uma Evidence resolvida e vigente.");
    }
  }

  // Excursion base membership, ordered unique destinations and approved F04 case.
  const basePlaceIds = new Set<string>();
  for (const group of groups.filter((record) => record.group_type === "base")) {
    for (const place of asArray(group.places)) {
      const reference = asReference(place);
      if (reference?.type === "Place") basePlaceIds.add(reference.id);
    }
  }
  for (const excursion of records.filter((record) => record.type === "Excursion")) {
    const path = `records[${excursion.id}]`;
    const departure = asReference(excursion.departure_base);
    if (departure && !basePlaceIds.has(departure.id)) {
      add("excursion-base-membership", "blocking", `${path}.departure_base`, "A base de partida da excursão deve pertencer a uma cidade-base declarada na viagem.");
    }
    const destinations = asArray(excursion.destinations).map(asReference).filter((value): value is TypedReference => Boolean(value));
    const destinationIds = new Set<string>();
    for (const destination of destinations) {
      if (destinationIds.has(destination.id)) add("excursion-destination-duplicate", "blocking", `${path}.destinations`, "A lista de destinos contém Place duplicado.");
      destinationIds.add(destination.id);
    }
    if (typeof excursion.travel_hours_each_way === "number" && excursion.travel_hours_each_way > 3) {
      if (excursion.exception_code !== "F04" || typeof excursion.exception_justification !== "string" || !excursion.exception_justification.trim()) {
        add("excursion-long-duration-exception", "blocking", path, "Excursão acima de três horas por sentido exige F04 e justificativa.");
      }
      if (excursion.exception_code === "F04" &&
          (typeof excursion.effective_visit_hours !== "number" || excursion.effective_visit_hours < 4)) {
        add("excursion-f04-insufficient-visit", "blocking", `${path}.effective_visit_hours`, "F04 exige ao menos quatro horas efetivas de visita.");
      }
    }
    const abuSimbel = /abu[-_ ]?simbel/i.test(String(excursion.id) + " " + String(excursion.title)) ||
      destinations.some((destination) => /abu[-_ ]?simbel/i.test(destination.id));
    if (abuSimbel && (departure?.id.toLowerCase().includes("aswan") !== true ||
        excursion.overnight_count !== 0 || excursion.exception_code !== "F04")) {
      add("excursion-abu-simbel-preservation", "blocking", path, "A excursão aprovada a Abu Simbel deve partir de Aswan, manter zero pernoites e preservar F04.");
    }
  }

  // DayPlan's entries array is the single ordered timeline.
  for (const day of days) {
    const path = `records[${day.id}]`;
    const entries = asArray(day.entries);
    let previousSequence = 0;
    const seenSequences = new Set<number>();
    for (const [index, rawEntry] of entries.entries()) {
      if (typeof rawEntry !== "object" || rawEntry === null) continue;
      const entry = rawEntry as Record<string, unknown>;
      const sequence = entry.sequence;
      if (typeof sequence !== "number" || !Number.isInteger(sequence) || sequence <= 0) continue;
      if (seenSequences.has(sequence)) {
        add("day-entry-order", "blocking", `${path}.entries[${index}].sequence`, "A sequência do dia não pode conter números duplicados.");
      } else if (sequence <= previousSequence) {
        add("day-entry-order", "blocking", `${path}.entries[${index}].sequence`, "As entradas devem estar em ordem crescente estrita.");
      }
      seenSequences.add(sequence);
      previousSequence = sequence;
    }
    if ((day.activity_refs !== undefined || day.transport_refs !== undefined) && entries.length > 0) {
      add("day-plan-no-duplicate-details", "warning", path, "DayPlan contém listas legadas além de entries; não mantenha duas fontes para a cronologia.");
    }
    const overnightPlace = asReference(day.overnight_place);
    if (typeof day.local_date === "string" && overnightPlace) {
      for (const owner of records) {
        for (const allocation of asArray(owner.overnight_allocations)) {
          if (typeof allocation !== "object" || allocation === null || !("date" in allocation)) continue;
          const item = allocation as Record<string, unknown>;
          if (item.date !== day.local_date) continue;
          const allocatedPlace = asReference(item.place ?? item.place_ref ?? item.overnight_place);
          if (allocatedPlace && allocatedPlace.id !== overnightPlace.id) {
            add("day-plan-overnight-consistency", "blocking", `${path}.overnight_place`, "O Place do pernoite diverge da alocação explícita para a mesma data.");
          }
        }
      }
    }
  }

  // Trip-level media is identified by an absent subject and must be listed by
  // the manifest. Public use requires explicit provenance, credit and license.
  const manifestMedia = asArray(manifest.media_refs).map(asReference).filter((value): value is TypedReference => Boolean(value));
  const manifestMediaKeys = new Set(manifestMedia.map((reference) => `${reference.scope}:${reference.id}`));
  const hasConcreteValue = (value: unknown): value is string =>
    typeof value === "string" && value.trim().length > 0 && !/^\s*\[.*\]\s*$/.test(value);
  for (const usage of records.filter((record) => record.type === "MediaUsage")) {
    const path = `records[${usage.id}]`;
    const key = `${usage.scope}:${usage.id}`;
    const subject = asReference(usage.subject);
    if (!subject && !manifestMediaKeys.has(key)) {
      add("trip-media-subject", "blocking", path, "MediaUsage sem subject deve ser referenciado pelo TripManifest como mídia da viagem.");
    }
    if (subject && manifestMediaKeys.has(key)) {
      add("trip-media-subject", "blocking", path, "MediaUsage com subject é específico de entidade e não deve integrar media_refs da viagem.");
    }
    if (manifest.site_visibility === "public" && usage.visibility === "public") {
      const asset = resolveRecord(usage.asset);
      if (!asset || !hasConcreteValue(asset.license) ||
          !hasConcreteValue(asset.credit) ||
          !hasConcreteValue(asset.source_uri)) {
        add("media-license-publication", "blocking", `${path}.asset`, "Mídia pública exige licença, crédito e origem explicitamente verificados.");
      }
    }
  }

  return issues;
}