import { expect, test } from "@playwright/test";
import type {
  CityEditorial,
  LocalTransportEditorial,
  RegionEditorial,
} from "../../../packages/domain/src/editorial-records.js";
import type { PublicationVisitGroup } from "../../../packages/domain/src/publication-composition.js";
import { composeEgyptCityBasePanel } from "../src/lib/egypt-city-base-editorial.js";

const base: PublicationVisitGroup = {
  id: "trip:VisitGroup:cairo",
  groupType: "base",
  title: "Cairo",
  places: [{ id: "place:cairo", name: "Cairo" }],
};

const city: CityEditorial = {
  scope: "trip",
  type: "CityEditorial",
  id: "city-cairo",
  title: "Cairo",
  subject_refs: [{ scope: "trip", type: "VisitGroup", id: base.id }],
  about: "Contexto da cidade.",
};

const region: RegionEditorial = {
  scope: "trip",
  type: "RegionEditorial",
  id: "region-giza",
  title: "Gizé",
  subject_refs: [{ scope: "trip", type: "VisitGroup", id: base.id }],
  area: "Planalto",
  profile: "Histórico",
  summary: "Região histórica.",
  role: "primary",
  access: "Transfer",
  convenience: "Boa",
  tradeoff: "Distância",
  evidence_refs: [],
};

const transport: LocalTransportEditorial = {
  scope: "trip",
  type: "LocalTransportEditorial",
  id: "transport-cairo",
  title: "Transporte local",
  subject_refs: [{ scope: "trip", type: "VisitGroup", id: base.id }],
  options: [
    { id: "alternative", mode: "Táxi", status: "alternative", label: "Táxi", when_to_use: "Quando necessário", description: "Táxi", limitations: "Disponibilidade variável", evidence_refs: [] },
    { id: "preferred", mode: "Aplicativo", status: "preferred", label: "Aplicativo", when_to_use: "Uso geral", description: "Aplicativo", duration: "15–30 min", comfort: "Médio", frequency: "Alta", connection_risk: "Baixo", cost: "R$ 20–40", currency: "EGP", cost_scope: "por trajeto", limitations: "Cobertura depende da região", evidence_refs: [] },
  ],
  evidence_refs: [],
};

test("associates Egypt city and region by VisitGroup and keeps title fallback", () => {
  const fallback: CityEditorial = {
    ...city,
    id: "city-aswan",
    title: "Aswan",
    subject_refs: [{ scope: "shared", type: "Place", id: "place:aswan" }],
  };
  const aswan: PublicationVisitGroup = {
    ...base,
    id: "trip:VisitGroup:aswan",
    title: "Aswan",
    places: [{ id: "place:aswan", name: "Aswan" }],
  };
  const result = composeEgyptCityBasePanel(aswan, [city, fallback, region], [], [], aswan.places, []);
  expect(result.cityEditorial?.id).toBe("city-aswan");
  expect(result.regions).toEqual([]);
});

test("keeps local transport ordered by status and filters unrelated records", () => {
  const unrelatedTransport: LocalTransportEditorial = {
    ...transport,
    id: "transport-aswan",
    subject_refs: [{ scope: "trip", type: "VisitGroup", id: "trip:VisitGroup:aswan" }],
  };
  const result = composeEgyptCityBasePanel(
    base,
    [city, region, transport, unrelatedTransport],
    [],
    [],
    base.places,
    [],
  );
  expect(result.cityEditorial?.id).toBe("city-cairo");
  expect(result.regions.map((item) => item.id)).toEqual(["region-giza"]);
  expect(result.localTransport.map((item) => item.id)).toEqual(["preferred", "alternative"]);
  expect(result.editorial.city.map((item) => item.id)).toEqual(["city-cairo"]);
  expect(result.editorial.regions.map((item) => item.id)).toEqual(["region-giza"]);
  expect(result.editorial.localTransport.map((item) => item.id)).toEqual(["transport-cairo"]);
  expect(result.localTransport[0]).toMatchObject({
    duration: "15–30 min",
    comfort: "Médio",
    frequency: "Alta",
    connectionRisk: "Baixo",
    cost: "R$ 20–40",
    currency: "EGP",
    costScope: "por trajeto",
    limitations: "Cobertura depende da região",
  });
  expect(result.editorialItems.map((item) => item.id)).toEqual(["city-cairo"]);
});

test("does not associate another base's editorial records", () => {
  const other: PublicationVisitGroup = {
    ...base,
    id: "trip:VisitGroup:aswan",
    title: "Aswan",
    places: [{ id: "place:aswan", name: "Aswan" }],
  };
  const result = composeEgyptCityBasePanel(other, [city, region, transport], [], [], other.places, []);
  expect(result.cityEditorial).toBeUndefined();
  expect(result.regions).toEqual([]);
  expect(result.editorialItems).toEqual([]);
});
