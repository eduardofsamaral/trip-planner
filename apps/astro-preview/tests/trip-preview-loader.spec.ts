import { expect, test } from "@playwright/test";
import { loadEgyptPreview } from "../src/lib/egypt.js";
import { loadMoroccoPreview } from "../src/lib/morocco.js";

test("shared preview loader preserves Egypt publication coverage and domain records", () => {
  const result = loadEgyptPreview();

  expect(result.document.status).toBe("ready");
  expect(result.document.editorialItems).toHaveLength(54);
  expect(result.publicationPlan.sections.length).toBeGreaterThan(0);
  expect(result.domainRecords.length).toBeGreaterThan(0);
});

test("shared preview loader preserves Morocco publication coverage and domain records", () => {
  const result = loadMoroccoPreview();

  expect(result.document.status).toBe("ready");
  expect(result.document.editorialItems).toHaveLength(43);
  expect(result.publicationPlan.sections.map((section) => section.id)).toEqual([
    "city-context",
    "attractions",
    "gastronomy",
    "restaurants",
    "stay-regions",
    "local-transport",
    "preparation",
  ]);
  expect(result.domainRecords.length).toBeGreaterThan(0);
});
