import { expect, test } from "@playwright/test";
import type { LocalTransportEditorial } from "../../../packages/domain/src/editorial-records.js";
import { composeCityBaseLocalTransport } from "../src/lib/city-base-local-transport.js";

const record = (
  id: string,
  visitGroupId: string,
  options: LocalTransportEditorial["options"],
): LocalTransportEditorial => ({
  scope: "trip",
  type: "LocalTransportEditorial",
  id,
  title: id,
  subject_refs: [{ scope: "trip", type: "VisitGroup", id: visitGroupId }],
  options,
  evidence_refs: [],
});

const option = (
  id: string,
  status: LocalTransportEditorial["options"][number]["status"],
): LocalTransportEditorial["options"][number] => ({
  id,
  mode: "A pé",
  status,
  label: id,
  when_to_use: "Quando conveniente",
  description: "Descrição",
  limitations: "Limitações",
  evidence_refs: [],
});

test("city base local transport filters by VisitGroup and sorts status stably", () => {
  const records = [
    record("other-base", "base-other", [option("unrelated", "preferred")]),
    record("base-a-1", "base-a", [
      option("alternative-first", "alternative"),
      option("preferred-first", "preferred"),
    ]),
    record("base-a-2", "base-a", [
      option("preferred-second", "preferred"),
      option("reference", "reference"),
    ]),
  ];

  const result = composeCityBaseLocalTransport(records, "base-a");

  expect(result.map((item) => item.id)).toEqual([
    "preferred-first",
    "preferred-second",
    "reference",
    "alternative-first",
  ]);
  expect(result.some((item) => item.id === "unrelated")).toBe(false);
});

test("city base local transport preserves optional comparison fields", () => {
  const source = option("metro", "preferred");
  source.duration = "25 min";
  source.cost = "12";
  source.currency = "MAD";
  source.cost_scope = "por pessoa";
  source.comfort = "Alto";
  source.frequency = "Frequente";
  source.connection_risk = "Baixo";

  const [result] = composeCityBaseLocalTransport(
    [record("transport", "base-a", [source])],
    "base-a",
  );

  expect(result).toMatchObject({
    id: "metro",
    duration: "25 min",
    cost: "12",
    currency: "MAD",
    costScope: "por pessoa",
    comfort: "Alto",
    frequency: "Frequente",
    connectionRisk: "Baixo",
    limitations: "Limitações",
  });
});

test("city base local transport returns an empty list when no record references the base", () => {
  expect(
    composeCityBaseLocalTransport(
      [record("transport", "base-other", [option("walk", "preferred")])],
      "base-a",
    ),
  ).toEqual([]);
});
