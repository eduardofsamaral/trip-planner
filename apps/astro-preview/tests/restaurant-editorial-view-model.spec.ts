import { expect, test } from "@playwright/test";
import { composeRestaurantEditorialViewModel } from "../src/lib/restaurant-editorial-view-model.js";
import type { EditorialLookupRecord } from "../src/lib/editorial-domain-adapters.js";

test("restaurant view model composes related area, specialties, practical details and observed prices", () => {
  const records: EditorialLookupRecord[] = [
    {
      scope: "trip",
      type: "Restaurant",
      id: "restaurant-1",
      name: "Casa do Mercado",
      area: { scope: "trip", type: "Place", id: "area-1" },
      specialties: ["Cuscuz", "Peixe assado"],
      opening_hours_note: "Aberto diariamente, das 8h às 18h.",
      payment_methods: ["Dinheiro", "Cartão"],
    },
    { scope: "trip", type: "Place", id: "area-1", name: "Centro Histórico" },
  ];
  const item: EditorialLookupRecord = {
    scope: "trip",
    type: "RestaurantEditorial",
    id: "restaurant-editorial-1",
    title: "Casa do Mercado",
    subject_refs: [{ scope: "trip", type: "Restaurant", id: "restaurant-1" }],
    price_refs: [{ scope: "trip", type: "BudgetItem", id: "price-1" }],
    sections: {
      suitability: "Boa opção para almoço.",
      caveats: "Confirmar funcionamento em feriados.",
    },
  };

  const view = composeRestaurantEditorialViewModel(item, records, [
    {
      id: "price-1",
      label: "Prato principal",
      amount_min: 45,
      amount_max: 60,
      currency: "BRL",
      certainty: "estimate",
    },
  ]);

  expect(view).toEqual({
    areaName: "Centro Histórico",
    specialties: ["Cuscuz", "Peixe assado"],
    details: [
      ["suitability", "Boa opção para almoço."],
      ["caveats", "Confirmar funcionamento em feriados."],
      ["opening_hours_note", "Aberto diariamente, das 8h às 18h."],
      ["payment_methods", ["Dinheiro", "Cartão"]],
      ["observed_prices", ["Prato principal: 45–60 BRL (estimativa)"]],
    ],
  });
});

test("restaurant view model preserves editorial details when canonical restaurant data is absent", () => {
  const item: EditorialLookupRecord = {
    scope: "trip",
    type: "RestaurantEditorial",
    id: "restaurant-editorial-2",
    title: "Restaurante sem registro canônico",
    sections: { suitability: "Alternativa de apoio." },
  };

  expect(composeRestaurantEditorialViewModel(item, [])).toEqual({
    areaName: undefined,
    specialties: [],
    details: [["suitability", "Alternativa de apoio."]],
  });
});

test("restaurant view model omits unresolved price references instead of inventing values", () => {
  const item: EditorialLookupRecord = {
    scope: "trip",
    type: "RestaurantEditorial",
    id: "restaurant-editorial-3",
    title: "Restaurante",
    price_refs: [{ scope: "trip", type: "BudgetItem", id: "missing" }],
    sections: {},
  };

  expect(composeRestaurantEditorialViewModel(item, [], [])).toEqual({
    areaName: undefined,
    specialties: [],
    details: [],
  });
});
