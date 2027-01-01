import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import {
  budgetBookingStatuses,
  budgetCertainties,
  budgetCostScopes,
  isBudgetItemRecord,
  type BudgetItemRecord,
} from "../src/budget-item-record.js";
import {
  isTripBudgetSummaryRecord,
  type TripBudgetSummaryRecord,
} from "../src/trip-budget-summary-record.js";

const evidence = {
  scope: "trip" as const,
  type: "Evidence" as const,
  id: "trip:evidence:budget-quote",
};
const itemRef = {
  scope: "trip" as const,
  type: "BudgetItem" as const,
  id: "trip:budget-item:hotel",
};

const budgetItem: BudgetItemRecord = {
  scope: "trip",
  type: "BudgetItem",
  id: "trip:budget-item:hotel",
  label: "Hospedagem",
  amount_min: 1000,
  amount_max: 1400,
  currency: "BRL",
  cost_scope: "per_group",
  quantity: 1,
  certainty: "estimate",
  category: "Hospedagem",
  related_entity: {
    scope: "trip",
    type: "Stay",
    id: "trip:stay:cairo",
  },
  booking_status: "not_booked",
  evidence_refs: [evidence],
};

const incompleteSummary: TripBudgetSummaryRecord = {
  scope: "trip",
  type: "TripBudgetSummary",
  id: "trip:budget-summary:planning",
  party_size: 2,
  duration_days: 16,
  duration_nights: 13,
  base_currency: "BRL",
  status: "incomplete",
  contingency_percent: 10,
  included_item_refs: [itemRef],
  optional_item_refs: [],
  missing_categories: ["Seguro viagem"],
};

const completeSummary: TripBudgetSummaryRecord = {
  scope: "trip",
  type: "TripBudgetSummary",
  id: "trip:budget-summary:complete",
  party_size: 2,
  duration_days: 16,
  duration_nights: 13,
  base_currency: "BRL",
  status: "complete",
  contingency_percent: 10,
  amount_min: 12000,
  amount_max: 15000,
  included_item_refs: [itemRef],
  optional_item_refs: [],
  missing_categories: [],
  exchange_rates: [{
    from_currency: "EGP",
    to_currency: "BRL",
    rate: 0.07,
    observed_at: "2026-12-20T12:00:00Z",
    evidence_ref: evidence,
  }],
};

describe("BudgetItem and TripBudgetSummary typed contracts", () => {
  it("keeps BudgetItem properties and required fields aligned with its schema", () => {
    const schema = JSON.parse(
      readFileSync(new URL("../schemas/domain/budget-item.schema.json", import.meta.url), "utf8"),
    ) as { required: string[]; properties: Record<string, unknown> };

    expect([
      "id", "type", "label", "amount_min", "amount_max", "currency", "cost_scope", "certainty",
    ].sort()).toEqual([...schema.required].sort());
    expect([
      "id", "type", "label", "amount_min", "amount_max", "currency", "cost_scope", "quantity",
      "certainty", "category", "related_entity", "booking_status", "evidence_refs",
    ].sort()).toEqual(Object.keys(schema.properties).sort());
  });

  it("keeps BudgetItem vocabularies aligned with its schema", () => {
    const schema = JSON.parse(
      readFileSync(new URL("../schemas/domain/budget-item.schema.json", import.meta.url), "utf8"),
    ) as {
      properties: {
        cost_scope: { enum: string[] };
        certainty: { enum: string[] };
        booking_status: { enum: string[] };
      };
    };

    expect(budgetCostScopes).toEqual(schema.properties.cost_scope.enum);
    expect(budgetCertainties).toEqual(schema.properties.certainty.enum);
    expect(budgetBookingStatuses).toEqual(schema.properties.booking_status.enum);
  });

  it("keeps TripBudgetSummary properties and required fields aligned with its schema", () => {
    const schema = JSON.parse(
      readFileSync(new URL("../schemas/domain/trip-budget-summary.schema.json", import.meta.url), "utf8"),
    ) as { required: string[]; properties: Record<string, unknown> };

    expect([
      "id", "type", "party_size", "duration_days", "duration_nights", "base_currency", "status",
      "contingency_percent", "included_item_refs", "optional_item_refs", "missing_categories",
    ].sort()).toEqual([...schema.required].sort());
    expect([
      "id", "type", "party_size", "duration_days", "duration_nights", "base_currency", "status",
      "contingency_percent", "amount_min", "amount_max", "included_item_refs",
      "optional_item_refs", "missing_categories", "exchange_rates",
    ].sort()).toEqual(Object.keys(schema.properties).sort());
  });

  it("models complete and incomplete summaries without weakening the schema condition", () => {
    expect(incompleteSummary.status).toBe("incomplete");
    expect(incompleteSummary.missing_categories).toEqual(["Seguro viagem"]);
    expect(completeSummary.status).toBe("complete");
    expect(completeSummary.amount_min).toBeLessThanOrEqual(completeSummary.amount_max);
    expect(completeSummary.missing_categories).toEqual([]);
    expect(completeSummary.exchange_rates?.[0]?.evidence_ref.type).toBe("Evidence");

    // @ts-expect-error Complete summaries require both aggregate amounts.
    const missingAmounts: TripBudgetSummaryRecord = {
      ...completeSummary,
      amount_min: undefined,
      amount_max: undefined,
    };
    // @ts-expect-error Complete summaries cannot declare missing categories.
    const missingCategory: TripBudgetSummaryRecord = {
      ...completeSummary,
      missing_categories: ["Seguro viagem"],
    };
    expect([missingAmounts, missingCategory]).toHaveLength(2);
  });

  it("narrows BudgetItem and TripBudgetSummary records by their family discriminants", () => {
    expect(isBudgetItemRecord(budgetItem)).toBe(true);
    expect(isTripBudgetSummaryRecord(incompleteSummary)).toBe(true);
    expect(isTripBudgetSummaryRecord(completeSummary)).toBe(true);
    expect(isBudgetItemRecord({
      scope: "trip",
      type: "TripBudgetSummary",
      id: "trip:budget-summary:not-an-item",
    })).toBe(false);
  });
});
