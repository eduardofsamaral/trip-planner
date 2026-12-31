import { expect, test } from "@playwright/test";
import { composeRestaurantEditorialViewModel } from "../src/lib/restaurant-editorial-view-model.js";
import type { EditorialDomainRecord, BudgetItemRecord } from "../src/lib/editorial-domain-adapters.js";
import type { RestaurantEditorial } from "../../../../packages/domain/src/editorial-records.js";

test("restaurant view model composes typed area, specialties, practical details and observed prices", () => {
  const records: EditorialDomainRecord[] = [
    { scope: "trip", type: "Restaurant", id: "restaurant-1", name: "Casa do Mercado", place: { scope: "trip", type: "Place", id: "area-1" }, area: { scope: "trip", type: "Place", id: "area-1" }, specialties: ["Cuscuz", "Peixe assado"], opening_hours_note: "Aberto diariamente, das 8h às 18h.", payment_methods: ["Dinheiro", "Cartão"] },
    { scope: "trip", type: "Place", id: "area-1", name: "Centro Histórico", place_type: "district" },
  ];
  const item: RestaurantEditorial = { scope: "trip", type: "RestaurantEditorial", id: "restaurant-editorial-1", title: "Casa do Mercado", subject_refs: [{ scope: "trip", type: "Restaurant", id: "restaurant-1" }], price_refs: [{ scope: "trip", type: "BudgetItem", id: "price-1" }], sections: { suitability: "Boa opção para almoço.", location_access: "Confirmar funcionamento em feriados." } };
  const budget: BudgetItemRecord = { scope: "trip", type: "BudgetItem", id: "price-1", label: "Prato principal", amount_min: 45, amount_max: 60, currency: "BRL", cost_scope: "per_person", certainty: "estimate" };
  const view = composeRestaurantEditorialViewModel(item, records, [budget]);
  expect(view).toEqual({ areaName: "Centro Histórico", specialties: ["Cuscuz", "Peixe assado"], resolution: "resolved", details: [["suitability", "Boa opção para almoço."], ["location_access", "Confirmar funcionamento em feriados."], ["opening_hours_note", "Aberto diariamente, das 8h às 18h."], ["payment_methods", ["Dinheiro", "Cartão"]], ["observed_prices", ["Prato principal: 45–60 BRL (estimativa)"]] ] });
});

test("restaurant view model preserves editorial details when canonical restaurant is missing", () => {
  const item: RestaurantEditorial = { scope: "trip", type: "RestaurantEditorial", id: "restaurant-editorial-2", title: "Restaurante", subject_refs: [{ scope: "trip", type: "Restaurant", id: "missing" }], sections: { suitability: "Alternativa de apoio." } };
  expect(composeRestaurantEditorialViewModel(item, [])).toMatchObject({ areaName: undefined, specialties: [], resolution: "missing", details: [["suitability", "Alternativa de apoio."]] });
});

test("restaurant view model omits unresolved price references", () => {
  const item: RestaurantEditorial = { scope: "trip", type: "RestaurantEditorial", id: "restaurant-editorial-3", title: "Restaurante", subject_refs: [{ scope: "trip", type: "Restaurant", id: "missing" }], price_refs: [{ scope: "trip", type: "BudgetItem", id: "missing" }] };
  expect(composeRestaurantEditorialViewModel(item, [])).toMatchObject({ details: [], resolution: "missing" });
});
