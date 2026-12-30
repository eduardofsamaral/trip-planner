import { expect, test } from "@playwright/test";
import type {
  AttractionEditorial,
  CityEditorial,
  RegionEditorial,
} from "../../../packages/domain/src/editorial-records.js";
import type {
  PublicationDayPlan,
  PublicationPlace,
} from "../../../packages/domain/src/publication-composition.js";
import {
  editorialReferencesVisitGroup,
  editorialSubjectReferences,
  isExcursionAttraction,
  placeBelongsToBase,
} from "../src/lib/city-base-editorial-association.js";

const city: CityEditorial = {
  scope: "trip",
  type: "CityEditorial",
  id: "city-1",
  title: "Cairo",
  subject_refs: [
    { scope: "trip", type: "VisitGroup", id: "base-cairo" },
    { scope: "shared", type: "Place", id: "cairo" },
  ],
  about: "City overview.",
};

const attraction: AttractionEditorial = {
  scope: "trip",
  type: "AttractionEditorial",
  id: "attraction-1",
  title: "Saqqara",
  subject_refs: [
    { scope: "shared", type: "Place", id: "saqqara" },
    { scope: "trip", type: "Activity", id: "activity-saqqara" },
  ],
};

const places: PublicationPlace[] = [
  { id: "cairo", name: "Cairo" },
  { id: "giza", name: "Giza", parentId: "cairo" },
  { id: "saqqara", name: "Saqqara", parentId: "giza" },
  { id: "aswan", name: "Aswan" },
];

test("editorial references match VisitGroup by typed reference, not title", () => {
  expect(editorialReferencesVisitGroup(city, "base-cairo")).toBe(true);
  expect(editorialReferencesVisitGroup(city, "base-giza")).toBe(false);
  expect(editorialSubjectReferences(city).map((reference) => reference.type)).toEqual([
    "VisitGroup",
    "Place",
  ]);
});

test("place-to-base association supports the base and its direct children only", () => {
  expect(placeBelongsToBase("cairo", "cairo", places)).toBe(true);
  expect(placeBelongsToBase("giza", "cairo", places)).toBe(true);
  expect(placeBelongsToBase("saqqara", "cairo", places)).toBe(false);
  expect(placeBelongsToBase("aswan", "cairo", places)).toBe(false);
  expect(placeBelongsToBase("cairo", "", places)).toBe(false);
});

test("excursion attraction detection is scoped to the base and its excursion activity", () => {
  const days: PublicationDayPlan[] = [
    {
      id: "day-cairo",
      dayNumber: 1,
      title: "Saqqara excursion",
      kind: "excursion",
      base: { id: "cairo", name: "Cairo" },
      entries: [
        {
          kind: "activity",
          id: "activity-saqqara",
          sequence: 1,
          title: "Saqqara",
          activityType: "excursion",
        },
      ],
    },
    {
      id: "day-aswan",
      dayNumber: 2,
      title: "Other activity",
      kind: "excursion",
      base: { id: "aswan", name: "Aswan" },
      entries: [
        {
          kind: "activity",
          id: "activity-saqqara",
          sequence: 1,
          title: "Saqqara",
          activityType: "excursion",
        },
      ],
    },
  ];

  expect(isExcursionAttraction(attraction, "cairo", days)).toBe(true);
  expect(isExcursionAttraction(attraction, "aswan", days)).toBe(true);
  expect(isExcursionAttraction(attraction, "giza", days)).toBe(false);
});
