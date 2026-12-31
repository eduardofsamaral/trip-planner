export interface AttractionIndicatorViewModel {
  id: string;
  label: string;
  value: string;
  note?: string;
  icon: string;
}

type DataRecord = Record<string, any>;

function formatDuration(value: DataRecord | undefined): string {
  if (!value || typeof value.minimum !== "number" || typeof value.maximum !== "number") return "";
  if (value.unit === "days") {
    return value.minimum === 1 && value.maximum === 1
      ? "Dia inteiro"
      : `${value.minimum}–${value.maximum} dias`;
  }
  const formatHours = (amount: number) => {
    const hours = Math.floor(amount);
    const minutes = Math.round((amount - hours) * 60);
    return hours === 0
      ? `${minutes} min`
      : `${hours}h${minutes ? String(minutes).padStart(2, "0") : ""}`;
  };
  if (value.unit === "minutes") return `${value.minimum}–${value.maximum} min`;
  const minimum = formatHours(value.minimum);
  const maximum = formatHours(value.maximum);
  return minimum === maximum ? minimum : `${minimum}–${maximum}`;
}

function summarizeOpeningHours(value: unknown): { value: string; note?: string } | undefined {
  if (typeof value !== "string" || !value.trim()) return undefined;
  const text = value.trim();
  const saqqara = text.match(/Saqqara:\s*(\d{1,2}h\d{0,2}\s*[–-]\s*\d{1,2}h\d{0,2})/i);
  if (saqqara) {
    return {
      value: `Saqqara · ${saqqara[1].replace(/\s+/g, "")}`,
      note: /Ramadan/i.test(text) ? "Ramadan: horário reduzido" : undefined,
    };
  }
  const daily = text.match(/Diariamente a partir das (\d{1,2}h\d{0,2})/i);
  const closing = text.match(/fechamento às (\d{1,2}h\d{0,2})/i);
  const lastEntry = text.match(/última entrada às (\d{1,2}h\d{0,2})/i);
  if (daily && closing) {
    return {
      value: `Diariamente · ${daily[1]}–${closing[1]}`,
      note: lastEntry ? `Última entrada: ${lastEntry[1]}` : undefined,
    };
  }
  if (closing) {
    return {
      value: `Fechamento às ${closing[1]}`,
      note: lastEntry ? `Última entrada: ${lastEntry[1]}` : undefined,
    };
  }
  const range = text.match(/(\d{1,2}h\d{0,2}\s*[–-]\s*\d{1,2}h\d{0,2})/i);
  return range
    ? {
        value: range[1].replace(/\s*[-–]\s*/, "–"),
        note: lastEntry ? `Última entrada: ${lastEntry[1]}` : undefined,
      }
    : undefined;
}

function formatPriceAmount(budget: DataRecord): string {
  if (
    typeof budget.amount_min !== "number" ||
    typeof budget.amount_max !== "number" ||
    typeof budget.currency !== "string"
  )
    return "";
  const amount =
    budget.amount_min === budget.amount_max
      ? String(budget.amount_min)
      : `${budget.amount_min}–${budget.amount_max}`;
  return `${budget.currency} ${amount}`;
}

function shortTicketType(label: unknown): string {
  if (typeof label !== "string") return "";
  if (/inclusiv/i.test(label)) return "inclusivo";
  if (/entrada geral/i.test(label)) return "geral";
  if (/mênfis/i.test(label)) return "Mênfis";
  if (/panorama/i.test(label)) return "Panorama do teto";
  if (/catacumbas|serdab/i.test(label)) return "Catacumbas/serdab";
  if (/parking|estacionamento/i.test(label)) return "Estacionamento";
  return "";
}

function referencedCosts(item: DataRecord, budgetItems: readonly DataRecord[]): DataRecord[] {
  const itemPlaceRefs = Array.isArray(item.subject_refs)
    ? item.subject_refs.filter((reference: DataRecord) => reference.type === "Place")
    : [];
  const explicitCosts = Array.isArray(item.cost_refs)
    ? item.cost_refs
        .map((reference: DataRecord) =>
          budgetItems.find(
            (budget) =>
              budget.scope === reference.scope &&
              budget.type === reference.type &&
              budget.id === reference.id,
          ),
        )
        .filter((budget): budget is DataRecord => Boolean(budget))
    : [];
  const relatedPlaceCosts = budgetItems.filter((budget) => {
    const relatedEntity = budget.related_entity;
    return (
      budget.category === "attraction_admission" &&
      relatedEntity?.type === "Place" &&
      itemPlaceRefs.some(
        (reference: DataRecord) =>
          reference.scope === relatedEntity.scope && reference.id === relatedEntity.id,
      )
    );
  });
  return explicitCosts.length > 0 ? explicitCosts : relatedPlaceCosts;
}

export function composeAttractionIndicators(
  item: DataRecord,
  budgetItems: readonly DataRecord[] = [],
): AttractionIndicatorViewModel[] {
  const sections = item.sections ?? {};
  const duration = item.typical_visit_duration;
  const durationNote =
    duration?.scope === "on_site"
      ? "No local"
      : duration?.scope === "full_experience"
        ? "Experiência completa"
        : duration?.scope === "door_to_door"
          ? "Porta a porta"
          : "";
  const hours = summarizeOpeningHours(sections.opening_hours);
  const bestVisitWindow =
    typeof item.best_visit_window === "string" && item.best_visit_window.trim()
      ? item.best_visit_window.trim()
      : undefined;
  const bestVisitWindowNote =
    typeof item.best_visit_window_note === "string" && item.best_visit_window_note.trim()
      ? item.best_visit_window_note.trim()
      : undefined;
  const costs = referencedCosts(item, budgetItems);
  const primaryCost = costs.find((budget) => formatPriceAmount(budget).length > 0);
  const additionalCosts = costs
    .filter((budget) => budget !== primaryCost)
    .map((budget) => {
      const amount = formatPriceAmount(budget);
      if (!amount) return "";
      const type = shortTicketType(budget.label);
      return `${type ? `${type}: ` : ""}${amount}`;
    })
    .filter(Boolean);
  const costNote = additionalCosts.length
    ? additionalCosts.join(" · ")
    : primaryCost?.cost_scope === "per_person"
      ? "Adulto estrangeiro · por pessoa"
      : primaryCost?.certainty === "estimate"
        ? "Estimativa"
        : "";
  const durationValue = formatDuration(duration);
  return [
    ...(durationValue
      ? [
          {
            id: "duration",
            label: "Duração estimada",
            value: durationValue,
            note: durationNote || undefined,
            icon: "/trip-planner/assets/icons/timer.svg",
          },
        ]
      : []),
    ...(hours?.value
      ? [
          {
            id: "opening_hours",
            label: "Funcionamento",
            value: hours.value,
            note: hours.note || undefined,
            icon: "/trip-planner/assets/icons/clock.svg",
          },
        ]
      : []),
    ...(bestVisitWindow
      ? [
          {
            id: "best_time",
            label: "Quando visitar",
            value: bestVisitWindow,
            note: bestVisitWindowNote,
            icon: "/trip-planner/assets/icons/sunrise.svg",
          },
        ]
      : []),
    ...(primaryCost
      ? [
          {
            id: "admission",
            label: "Ingresso",
            value: `${formatPriceAmount(primaryCost)}${shortTicketType(primaryCost.label) ? ` · ${shortTicketType(primaryCost.label)}` : ""}`,
            note: costNote || undefined,
            icon: "/trip-planner/assets/icons/ticket.svg",
          },
        ]
      : []),
  ];
}
