import { expect, test } from "@playwright/test";
import type { AttractionEditorial } from "../../../packages/domain/src/editorial-records.js";
import type { PublicationDayPlan, PublicationVisitGroup } from "../../../packages/domain/src/publication-composition.js";
import type { DomainRecord } from "../../../packages/domain/src/semantic-validation.js";
import { composeExcursionCards } from "../src/lib/excursion-card-composer.js";

const ref = <T extends string>(scope: "shared" | "trip", type: T, id: string) => ({ scope, type, id });
const basePlace = ref("shared", "Place", "place:city:fez");
const meknesPlace = ref("shared", "Place", "place:city:meknes");
const volubilisPlace = ref("shared", "Place", "place:other:volubilis");
const baseId = "morocco-2027:visit-group:fez";
const groupId = "morocco-2027:visit-group:meknes";
const excursionId = "morocco-2027:excursion:meknes";

const records = (): DomainRecord[] => [
  { scope: "shared", type: "Place", id: basePlace.id, name: "Fez", place_type: "city" },
  { scope: "shared", type: "Place", id: meknesPlace.id, name: "Meknes", place_type: "city" },
  { scope: "shared", type: "Place", id: volubilisPlace.id, name: "Volubilis", place_type: "attraction" },
  { scope: "trip", type: "VisitGroup", id: baseId, group_type: "base", places: [basePlace] },
  {
    scope: "trip", type: "VisitGroup", id: groupId, group_type: "day_trip",
    parent_group: ref("trip", "VisitGroup", baseId), places: [meknesPlace],
    excursion_refs: [ref("trip", "Excursion", excursionId)],
  },
  {
    scope: "trip", type: "Excursion", id: excursionId, title: "Meknes desde Fez",
    departure_base: basePlace, destinations: [meknesPlace], transport_mode: "train",
  },
  {
    scope: "trip", type: "Activity", id: "morocco-2027:activity:day-12",
    activity_type: "excursion", place: meknesPlace,
  },
];

const attraction: AttractionEditorial = {
  scope: "trip",
  type: "AttractionEditorial",
  id: "morocco-2027:editorial:attraction-meknes",
  title: "Meknes — cidade imperial",
  subject_refs: [
    { ...meknesPlace, type: "Place" },
    ref("trip", "Activity", "morocco-2027:activity:day-12"),
  ],
};

const dayTrip: PublicationVisitGroup = {
  id: groupId,
  groupType: "day_trip",
  title: "Meknes",
  places: [{ id: meknesPlace.id, name: "Meknes" }],
  parentGroupId: baseId,
  durationLabel: "Dia inteiro",
  statusState: "primary",
};

const dayPlan: PublicationDayPlan = {
  id: "morocco-2027:day:12",
  dayNumber: 12,
  title: "Meknes",
  kind: "excursion",
  base: { id: basePlace.id, name: "Fez" },
  entries: [{
    id: excursionId,
    kind: "excursion",
    sequence: 1,
    title: "Meknes desde Fez",
    departureBase: { id: basePlace.id, name: "Fez" },
    destinations: [{ id: meknesPlace.id, name: "Meknes" }],
    transportMode: "train",
  }],
};

test("associates a Morocco day trip through canonical parent, departure and destination Place references", () => {
  const result = composeExcursionCards([dayTrip], records(), [attraction], [dayPlan]);
  expect(result.issues).toEqual([]);
  expect(result.items).toHaveLength(1);
  expect(result.items[0]).toMatchObject({
    visitGroupReference: ref("trip", "VisitGroup", groupId),
    excursionReference: ref("trip", "Excursion", excursionId),
    originReference: basePlace,
    origin: "Fez",
    transportLabel: "Trem",
  });
  expect(result.items[0]?.destinations[0]?.attractions.map((item) => item.id)).toEqual([
    attraction.id,
  ]);
});

test("uses explicit Egypt VisitGroup.excursion_refs and preserves all Excursion destinations", () => {
  const egyptBase = ref("shared", "Place", "place:city:cairo-giza");
  const saqqara = ref("shared", "Place", "place:attraction:saqqara-necropolis");
  const memphis = ref("shared", "Place", "place:attraction:memphis-mit-rahina");
  const egyptBaseId = "egypt-2027:visit-group:cairo-gize";
  const egyptGroupId = "egypt-2027:visit-group:day-trip-1";
  const egyptExcursionId = "egypt-2027:excursion:saqqara-memphis";
  const egyptRecords: DomainRecord[] = [
    { scope: "shared", type: "Place", id: egyptBase.id, name: "Cairo/Gizé" },
    { scope: "shared", type: "Place", id: saqqara.id, name: "Saqqara" },
    { scope: "shared", type: "Place", id: memphis.id, name: "Mênfis" },
    { scope: "trip", type: "VisitGroup", id: egyptBaseId, places: [egyptBase] },
    {
      scope: "trip", type: "VisitGroup", id: egyptGroupId,
      parent_group: ref("trip", "VisitGroup", egyptBaseId),
      places: [saqqara],
      excursion_refs: [ref("trip", "Excursion", egyptExcursionId)],
    },
    {
      scope: "trip", type: "Excursion", id: egyptExcursionId,
      departure_base: egyptBase, destinations: [saqqara, memphis],
    },
  ];
  const egyptGroup: PublicationVisitGroup = {
    id: egyptGroupId,
    groupType: "day_trip",
    title: "Saqqara e Mênfis",
    places: [{ id: saqqara.id, name: "Saqqara" }],
  };
  const result = composeExcursionCards([egyptGroup], egyptRecords, [], []);
  expect(result.issues).toEqual([]);
  expect(result.items[0]?.destinations.map((item) => item.id)).toEqual([
    saqqara.id,
    memphis.id,
  ]);
});

test("rejects day trips without an explicit Excursion reference even when candidates match", () => {
  const ambiguous = [
    ...records(),
    {
      scope: "trip", type: "Excursion", id: "morocco-2027:excursion:meknes-alt",
      departure_base: basePlace, destinations: [meknesPlace],
    },
  ] as DomainRecord[];
  const missingReference = records().map((record) =>
    record.type === "VisitGroup" && record.id === groupId
      ? { ...record, excursion_refs: undefined }
      : record,
  );
  const result = composeExcursionCards([dayTrip], [...missingReference, ...ambiguous.slice(records().length)], [attraction], []);
  expect(result.items).toEqual([]);
  expect(result.issues.map((issue) => issue.code)).toEqual(["excursion-destination-mismatch"]);
});

test("rejects multiple explicit Excursion references", () => {
  const multiple = records().map((record) =>
    record.type === "VisitGroup" && record.id === groupId
      ? { ...record, excursion_refs: [ref("trip", "Excursion", excursionId), ref("trip", "Excursion", "morocco-2027:excursion:meknes-alt")] }
      : record,
  );
  const result = composeExcursionCards([dayTrip], multiple, [attraction], []);
  expect(result.items).toEqual([]);
  expect(result.issues.map((issue) => issue.code)).toEqual(["excursion-ambiguous"]);
});

test("does not associate attractions through a Place ID collision in another scope", () => {
  const wrongScope: AttractionEditorial = {
    ...attraction,
    id: "morocco-2027:editorial:wrong-scope",
    subject_refs: [{ scope: "trip", type: "Place", id: meknesPlace.id }],
  };
  const result = composeExcursionCards([dayTrip], records(), [wrongScope], []);
  expect(result.items[0]?.destinations[0]?.attractions).toEqual([]);
});

test("rejects an Excursion whose departure Place does not match the VisitGroup parent base", () => {
  const wrongOrigin = records().map((record) =>
    record.type === "Excursion"
      ? { ...record, departure_base: ref("shared", "Place", "place:city:rabat") }
      : record,
  );
  const result = composeExcursionCards([dayTrip], wrongOrigin, [attraction], []);
  expect(result.items).toEqual([]);
  expect(result.issues.map((issue) => issue.code)).toEqual(["excursion-destination-mismatch"]);
});

test("rejects an excursion that omits one of the VisitGroup's canonical destinations", () => {
  const egyptBase = ref("shared", "Place", "place:city:cairo-giza");
  const saqqara = ref("shared", "Place", "place:attraction:saqqara-necropolis");
  const memphis = ref("shared", "Place", "place:attraction:memphis-mit-rahina");
  const egyptBaseId = "egypt-2027:visit-group:cairo-gize";
  const egyptGroupId = "egypt-2027:visit-group:day-trip-1";
  const egyptExcursionId = "egypt-2027:excursion:saqqara-memphis";
  const egyptRecords: DomainRecord[] = [
    { scope: "shared", type: "Place", id: egyptBase.id, name: "Cairo/Gizé" },
    { scope: "shared", type: "Place", id: saqqara.id, name: "Saqqara" },
    { scope: "shared", type: "Place", id: memphis.id, name: "Mênfis" },
    { scope: "trip", type: "VisitGroup", id: egyptBaseId, places: [egyptBase] },
    {
      scope: "trip", type: "VisitGroup", id: egyptGroupId,
      parent_group: ref("trip", "VisitGroup", egyptBaseId),
      places: [saqqara, memphis],
      excursion_refs: [ref("trip", "Excursion", egyptExcursionId)],
    },
    {
      scope: "trip", type: "Excursion", id: egyptExcursionId,
      departure_base: egyptBase, destinations: [saqqara],
    },
  ];
  const group: PublicationVisitGroup = {
    id: egyptGroupId,
    groupType: "day_trip",
    title: "Saqqara e Mênfis",
    places: [{ id: saqqara.id, name: "Saqqara" }, { id: memphis.id, name: "Mênfis" }],
  };
  const result = composeExcursionCards([group], egyptRecords, [], []);
  expect(result.items).toEqual([]);
  expect(result.issues.map((issue) => issue.code)).toEqual(["excursion-destination-mismatch"]);
});

test("rejects a base whose origin is represented by multiple Place references", () => {
  const duplicateOriginRecords = records().map((record) =>
    record.type === "VisitGroup" && record.id === baseId
      ? { ...record, places: [basePlace, ref("shared", "Place", "place:other:fez")] }
      : record,
  );
  const result = composeExcursionCards([dayTrip], duplicateOriginRecords, [attraction], []);
  expect(result.items).toEqual([]);
  expect(result.issues.map((issue) => issue.code)).toEqual(["place-reference-unresolved"]);
});
