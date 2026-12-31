import { expect, test } from "@playwright/test";
import { composeAttractionIndicators } from "../src/lib/attraction-editorial-view-model.js";

test("attraction indicators compose duration, hours, visit window and explicit ticket cost", () => {
  const indicators = composeAttractionIndicators(
    {
      typical_visit_duration: { minimum: 2, maximum: 3, unit: "hours", scope: "on_site" },
      sections: { opening_hours: "Diariamente a partir das 8h até fechamento às 17h, última entrada às 16h." },
      best_visit_window: "Outubro–março",
      best_visit_window_note: "Preferencialmente no início da manhã; evite as tardes mais quentes.",
      cost_refs: [{ scope: "trip", type: "BudgetItem", id: "ticket-1" }],
    },
    [
      {
        scope: "trip",
        type: "BudgetItem",
        id: "ticket-1",
        amount_min: 25,
        amount_max: 25,
        currency: "EGP",
        cost_scope: "per_person",
        label: "Entrada geral",
      },
    ],
  );

  expect(indicators).toEqual([
    {
      id: "duration",
      label: "Duração estimada",
      value: "2h–3h",
      note: "No local",
      icon: "/trip-planner/assets/icons/timer.svg",
    },
    {
      id: "opening_hours",
      label: "Funcionamento",
      value: "Diariamente · 8h–17h",
      note: "Última entrada: 16h",
      icon: "/trip-planner/assets/icons/clock.svg",
    },
    {
      id: "best_time",
      label: "Quando visitar",
      value: "Outubro–março",
      note: "Preferencialmente no início da manhã; evite as tardes mais quentes.",
      icon: "/trip-planner/assets/icons/sunrise.svg",
    },
    {
      id: "admission",
      label: "Ingresso",
      value: "EGP 25 · geral",
      note: "Adulto estrangeiro · por pessoa",
      icon: "/trip-planner/assets/icons/ticket.svg",
    },
  ]);
});

test("attraction visit window omits the note when no complementary narrative exists", () => {
  const indicators = composeAttractionIndicators({
    best_visit_window: "Outubro–março",
  });

  expect(indicators).toEqual([
    {
      id: "best_time",
      label: "Quando visitar",
      value: "Outubro–março",
      icon: "/trip-planner/assets/icons/sunrise.svg",
    },
  ]);
});

test("attraction indicators fall back to related Place admission costs when explicit costs are absent", () => {
  const indicators = composeAttractionIndicators(
    {
      subject_refs: [{ scope: "trip", type: "Place", id: "giza" }],
    },
    [
      {
        scope: "trip",
        type: "BudgetItem",
        id: "giza-ticket",
        category: "attraction_admission",
        related_entity: { scope: "trip", type: "Place", id: "giza" },
        amount_min: 100,
        amount_max: 120,
        currency: "EGP",
        certainty: "estimate",
        label: "Ingresso geral",
      },
    ],
  );

  expect(indicators).toEqual([
    {
      id: "admission",
      label: "Ingresso",
      value: "EGP 100–120",
      note: "Estimativa",
      icon: "/trip-planner/assets/icons/ticket.svg",
    },
  ]);
});

test("attraction indicators omit incomplete values instead of inventing them", () => {
  expect(
    composeAttractionIndicators({
      typical_visit_duration: { minimum: 2, unit: "hours" },
      sections: {},
    }),
  ).toEqual([]);
});

test("attraction cost references do not resolve an item with the same id in another scope", () => {
  const indicators = composeAttractionIndicators(
    {
      cost_refs: [{ scope: "trip", type: "BudgetItem", id: "ticket-1" }],
    },
    [
      {
        scope: "shared",
        type: "BudgetItem",
        id: "ticket-1",
        amount_min: 25,
        amount_max: 25,
        currency: "EGP",
        cost_scope: "per_person",
        certainty: "fact",
        label: "Entrada geral",
      },
    ],
  );

  expect(indicators).toEqual([]);
});
