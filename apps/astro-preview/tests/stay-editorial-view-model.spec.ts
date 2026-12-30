import { expect, test } from "@playwright/test";
import { composeStayEditorialViewModel } from "../src/lib/stay-editorial-view-model.js";
import type { EditorialLookupRecord } from "../src/lib/editorial-domain-adapters.js";

test("stay view model resolves canonical area and preserves structured editorial details", () => {
  const records: EditorialLookupRecord[] = [
    {
      scope: "trip",
      type: "Stay",
      id: "stay-1",
      area: { scope: "trip", type: "Place", id: "district-1" },
    },
    { scope: "trip", type: "Place", id: "district-1", name: "Centro Histórico" },
  ];
  const item: EditorialLookupRecord = {
    scope: "trip",
    type: "StayEditorial",
    id: "stay-editorial-1",
    title: "Hospedagem de referência",
    subject_refs: [{ scope: "trip", type: "Stay", id: "stay-1" }],
    sections: {
      area_label: "Rótulo editorial antigo",
      profile: "Hotel confortável para estadias curtas.",
      rooms_and_services: ["Quarto privativo", "Banheiro privativo"],
      limitations: ["Poucas opções de transporte à noite."],
    },
  };

  expect(composeStayEditorialViewModel(item, records)).toEqual({
    areaName: "Centro Histórico",
    details: [
      ["profile", "Hotel confortável para estadias curtas."],
      ["rooms_and_services", ["Quarto privativo", "Banheiro privativo"]],
      ["limitations", ["Poucas opções de transporte à noite."]],
    ],
  });
});

test("stay view model resolves a canonical Place subject when no Stay record is linked", () => {
  const item: EditorialLookupRecord = {
    scope: "trip",
    type: "StayEditorial",
    id: "stay-editorial-2",
    title: "Hospedagem em Aswan",
    subject_refs: [{ scope: "trip", type: "Place", id: "aswan" }],
    sections: { area_label: "Aswan", suitability: "Base prática para o roteiro." },
  };
  const records: EditorialLookupRecord[] = [
    { scope: "trip", type: "Place", id: "aswan", name: "Aswan" },
  ];

  expect(composeStayEditorialViewModel(item, records)).toEqual({
    areaName: "Aswan",
    details: [["suitability", "Base prática para o roteiro."]],
  });
});

test("stay view model falls back to editorial area label and omits empty details", () => {
  const item: EditorialLookupRecord = {
    scope: "trip",
    type: "StayEditorial",
    id: "stay-editorial-3",
    title: "Hospedagem sem relação canônica",
    sections: {
      area_label: "Luxor East Bank",
      profile: "  ",
      rooms_and_services: [],
      limitations: ["Sem elevador."],
    },
  };

  expect(composeStayEditorialViewModel(item, [])).toEqual({
    areaName: "Luxor East Bank",
    details: [["limitations", ["Sem elevador."]]],
  });
});

test("stay view model preserves a specific editorial neighborhood over a city-level Place", () => {
  const item: EditorialLookupRecord = {
    scope: "trip",
    type: "StayEditorial",
    id: "stay-editorial-tahrir",
    title: "Tahrir Plaza Suites",
    subject_refs: [{ scope: "shared", type: "Stay", id: "tahrir-stay" }],
    sections: {
      area_label: "Tahrir / Downtown",
      profile: "Hospedagem no setor central do Cairo.",
    },
  };
  const records: EditorialLookupRecord[] = [
    {
      scope: "shared",
      type: "Stay",
      id: "tahrir-stay",
      place: { scope: "shared", type: "Place", id: "cairo" },
    },
    { scope: "shared", type: "Place", id: "cairo", name: "Cairo / Gizé" },
  ];

  expect(composeStayEditorialViewModel(item, records)).toEqual({
    areaName: "Tahrir / Downtown",
    details: [["profile", "Hospedagem no setor central do Cairo."]],
  });
});
