import { expect, test } from "@playwright/test";
import { composeStayEditorialViewModel } from "../src/lib/stay-editorial-view-model.js";
import type { EditorialDomainRecord } from "../src/lib/editorial-domain-adapters.js";
import type { StayEditorial } from "../../../../packages/domain/src/editorial-records.js";

test("stay view model resolves canonical area and preserves structured details", () => {
  const records: EditorialDomainRecord[] = [
    { scope: "trip", type: "Stay", id: "stay-1", name: "Hotel", place: { scope: "trip", type: "Place", id: "city" }, stay_type: "hotel", area: { scope: "trip", type: "Place", id: "district-1" } },
    { scope: "trip", type: "Place", id: "district-1", name: "Centro Histórico", place_type: "district" },
  ];
  const item: StayEditorial = { scope: "trip", type: "StayEditorial", id: "stay-editorial-1", title: "Hospedagem de referência", subject_refs: [{ scope: "trip", type: "Stay", id: "stay-1" }], sections: { area_label: "Rótulo editorial antigo", profile: "Hotel confortável para estadias curtas.", rooms_and_services: ["Quarto privativo", "Banheiro privativo"], limitations: ["Poucas opções de transporte à noite."] } };
  expect(composeStayEditorialViewModel(item, records)).toEqual({ areaName: "Centro Histórico", resolution: "resolved", details: [["profile", "Hotel confortável para estadias curtas."], ["rooms_and_services", ["Quarto privativo", "Banheiro privativo"]], ["limitations", ["Poucas opções de transporte à noite."]]] });
});

test("stay view model uses a typed Place subject when no Stay record is linked", () => {
  const item: StayEditorial = { scope: "trip", type: "StayEditorial", id: "stay-editorial-2", title: "Hospedagem em Aswan", subject_refs: [{ scope: "trip", type: "Place", id: "aswan" }], sections: { area_label: "Aswan", suitability: "Base prática para o roteiro." } };
  const records: EditorialDomainRecord[] = [{ scope: "trip", type: "Place", id: "aswan", name: "Aswan", place_type: "city" }];
  expect(composeStayEditorialViewModel(item, records)).toEqual({ areaName: "Aswan", resolution: "missing", details: [["suitability", "Base prática para o roteiro."]] });
});

test("stay view model retains the explicit editorial area label when no canonical area exists", () => {
  const item: StayEditorial = { scope: "trip", type: "StayEditorial", id: "stay-editorial-3", title: "Hospedagem", subject_refs: [{ scope: "trip", type: "Stay", id: "missing" }], sections: { area_label: "Luxor East Bank", limitations: ["Sem elevador."] } };
  expect(composeStayEditorialViewModel(item, [])).toEqual({ areaName: "Luxor East Bank", resolution: "missing", details: [["limitations", ["Sem elevador."]]] });
});
