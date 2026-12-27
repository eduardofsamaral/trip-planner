import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test("renders canonical Egypt data and makes partial publication explicit", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto("/egito/");

  await expect(page).toHaveTitle(/Egito — Preview Astro/);
  await expect(page.getByRole("heading", { name: "Egito", level: 1 })).toBeVisible();
  await expect(page.getByTestId("preview-status")).toContainText("Preview parcial");
  await expect(page.getByTestId("preview-status")).toContainText("5 blocos da fonte");
  await expect(page.getByTestId("editorial-content")).toBeVisible();
  await expect(page.getByTestId("editorial-card-AttractionEditorial")).toHaveCount(9);
  await expect(page.getByTestId("editorial-card-CityEditorial")).toHaveCount(3);
  await expect(page.getByTestId("editorial-card-FoodEditorial")).toHaveCount(1);
  await expect(page.getByTestId("editorial-card-RestaurantEditorial")).toHaveCount(1);
  await expect(page.getByTestId("editorial-card-StayEditorial")).toHaveCount(1);
  await expect(page.getByTestId("base-card")).toHaveCount(3);
  await expect(page.getByTestId("day-trip-card")).toHaveCount(3);
  await expect(page.getByTestId("day-card")).toHaveCount(16);
  await expect(page.locator(".activity-detail")).toHaveCount(16);
  await expect(page.getByText("Atração", { exact: true }).first()).toBeVisible();
  await expect(page.locator(".activity-tags").filter({ hasText: "Transporte" }).first()).toContainText("Aéreo");
  await expect(page.locator(".activity-tags").filter({ hasText: "Ônibus" }).first()).toBeVisible();
  await expect(page.getByRole("heading", { name: "O percurso", exact: true })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Cidades-base" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Calendário da viagem" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Orçamento" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Atrações e experiências" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Conciliação editorial pendente" })).toBeVisible();

  const bodyText = await page.locator("body").innerText();
  expect(bodyText).not.toContain("PUBLIC:START");
  expect(bodyText).not.toContain("INTERNAL:START");
  expect(bodyText).not.toContain("{% include");
  expect(bodyText).not.toContain("{% capture");

  await page.screenshot({ path: "test-results/egypt-desktop.png", fullPage: true });
});

test("remains usable on a narrow mobile viewport without horizontal overflow", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/egito/");

  await expect(page.getByRole("heading", { name: "Egito", level: 1 })).toBeVisible();
  await expect(page.getByTestId("day-card")).toHaveCount(16);
  const dimensions = await page.evaluate(() => ({
    viewport: document.documentElement.clientWidth,
    content: document.documentElement.scrollWidth,
  }));
  expect(dimensions.content).toBeLessThanOrEqual(dimensions.viewport);
  await page.screenshot({ path: "test-results/egypt-mobile.png", fullPage: true });
});

test("has no WCAG 2.1 A/AA accessibility violations", async ({ page }) => {
  await page.goto("/egito/");
  const results = await new AxeBuilder({ page: page as never })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
    .analyze();

  expect(results.violations).toEqual([]);
});
