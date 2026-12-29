import { expect, test } from "@playwright/test";

test("presents seasonal periods in parallel cards with aligned criteria", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto("egito/");

  const comparison = page.getByTestId("seasonal-comparison");
  await expect(comparison).toBeVisible();
  const periods = comparison.locator(".seasonal-period");
  await expect(periods).toHaveCount(2);
  await expect(periods.nth(0)).toContainText("Fevereiro–março/2027");
  await expect(periods.nth(1)).toContainText("Novembro/2027");

  const firstCriteria = await periods.nth(0).locator("[data-criterion-id]").evaluateAll((nodes) =>
    nodes.map((node) => node.getAttribute("data-criterion-id")),
  );
  const secondCriteria = await periods.nth(1).locator("[data-criterion-id]").evaluateAll((nodes) =>
    nodes.map((node) => node.getAttribute("data-criterion-id")),
  );
  expect(firstCriteria).toEqual(["climate", "khamsin", "calendar-operations"]);
  expect(secondCriteria).toEqual(firstCriteria);

  const desktopColumns = await comparison.locator(".seasonal-comparison__periods").evaluate((element) =>
    getComputedStyle(element).gridTemplateColumns,
  );
  expect(desktopColumns.split(" ").length).toBe(2);
  await expect(periods.nth(0).locator('[data-criterion-id="climate"] .astro-classification-badge')).toHaveCount(0);
  await expect(periods.nth(1).locator(".astro-classification-badge").filter({ hasText: "Menor exposição sazonal" })).toBeVisible();
  await expect(periods.nth(1).locator(".astro-classification-badge").filter({ hasText: "Fora do calendário previsto" })).toBeVisible();
  await expect(comparison.getByText(/vencedor geral|período vencedor/i)).toHaveCount(0);
  const ramadanEvidence = periods.nth(0).locator('[data-criterion-id="calendar-operations"] .seasonal-criterion__evidence').first();
  await ramadanEvidence.locator("summary").click();
  await expect(ramadanEvidence).toContainText("Natureza: estimativa");

  const sectionOrder = await page.locator("[data-template-section]").evaluateAll((nodes) =>
    nodes.map((node) => node.getAttribute("data-template-section")),
  );
  expect(sectionOrder.indexOf("groups")).toBeLessThan(sectionOrder.indexOf("seasonality"));
  expect(sectionOrder.indexOf("seasonality")).toBeLessThan(sectionOrder.indexOf("transversal"));
  expect(sectionOrder.indexOf("transversal")).toBeLessThan(sectionOrder.indexOf("execution"));

  await page.setViewportSize({ width: 390, height: 844 });
  const mobileColumns = await comparison.locator(".seasonal-comparison__periods").evaluate((element) =>
    getComputedStyle(element).gridTemplateColumns,
  );
  expect(mobileColumns.split(" ").length).toBe(1);
  const overflow = await comparison.evaluate((element) => element.scrollWidth > element.clientWidth);
  expect(overflow).toBe(false);
});
