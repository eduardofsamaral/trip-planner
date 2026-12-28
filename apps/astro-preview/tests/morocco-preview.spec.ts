import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test("renders Morocco from structured aggregates with bases, circuit and editorial fiches", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto("marrocos/");

  await expect(page).toHaveTitle(/Marrocos — Preview Astro/);
  await expect(page.getByRole("heading", { name: "Marrocos", level: 1 })).toBeVisible();
  await expect(page.getByTestId("preview-status")).toContainText("Preview parcial");
  await expect(page.getByTestId("preview-status")).toContainText("23 fichas editoriais migradas");
  await expect(page.getByTestId("preview-status")).toContainText("5 unidades permanecem pendentes");
  await expect(page.getByTestId("editorial-content")).toBeVisible();

  await expect(page.locator(".trip-bases .trip-base")).toHaveCount(5);
  const routeTrack = page.getByTestId("intercity-route");
  await expect(routeTrack).toHaveAttribute("role", "region");
  await expect(routeTrack).toHaveAttribute("aria-roledescription", "carrossel");
  await expect(routeTrack.locator(".trip-base")).toHaveCount(5);
  await expect(routeTrack.locator(".trip-transfer")).toHaveCount(0);
  await expect(routeTrack.getByTestId("route-transfer-caption")).toHaveCount(2);
  const routeLayout = await routeTrack.evaluate((element) => {
    const style = getComputedStyle(element);
    const items = Array.from(element.children) as HTMLElement[];
    const viewport = element.getBoundingClientRect();
    const next = items[1]?.getBoundingClientRect();
    return { direction: style.flexDirection, alignment: style.alignItems, overflow: element.scrollWidth > element.clientWidth, widths: items.map((item) => Math.round(item.getBoundingClientRect().width)), order: items.map((item) => item.getAttribute("data-route-item")), nextItemPeeks: Boolean(next && next.left < viewport.right && next.right > viewport.right), scrollbar: style.scrollbarWidth };
  });
  expect(routeLayout.direction).toBe("row");
  expect(routeLayout.alignment).toBe("stretch");
  expect(routeLayout.overflow).toBe(true);
  expect(routeLayout.widths.filter((_, index) => routeLayout.order[index] !== "transfer").every((width) => width >= 360)).toBe(true);
  expect(routeLayout.order).toEqual(["base", "circuit", "base", "base", "base"]);
  expect(routeLayout.nextItemPeeks).toBe(true);
  expect(routeLayout.scrollbar).toBe("none");
  await expect(page.locator(".trip-timeline__item")).toHaveCount(20);
  await expect(page.getByTestId("day-trip-overview")).toBeVisible();
  await expect(page.getByTestId("day-trip-summary-card")).toHaveCount(2);
  await expect(page.getByTestId("day-trip-summary-card").first()).toContainText("Fez → Meknes → Fez");
  await expect(page.getByTestId("day-trip-summary-card").first()).toContainText("Dia inteiro");
  await expect(page.getByTestId("day-trip-summary-card").first()).toContainText("Roteiro principal");
  await expect(page.getByTestId("day-trip-summary-card").nth(1)).toContainText("Extensão opcional");
  await expect(page.getByTestId("day-trip-card")).toHaveCount(2);
  const meknesLink = page.getByTestId("day-trip-summary-card").first().getByRole("link", { name: "Ver detalhes da excursão" });
  const meknesTarget = (await meknesLink.getAttribute("href"))!.slice(1);
  await meknesLink.click();
  await expect(page).toHaveURL(new RegExp(`\\${meknesTarget.replace(/[.*+?^${}()|[\\]\\\\]/g, "\\\\  await expect(page.getByTestId("day-trip-summary-card").nth(1)).toContainText("Extensão opcional");")}import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test("renders Morocco from structured aggregates with bases, circuit and editorial fiches", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto("marrocos/");

  await expect(page).toHaveTitle(/Marrocos — Preview Astro/);
  await expect(page.getByRole("heading", { name: "Marrocos", level: 1 })).toBeVisible();
  await expect(page.getByTestId("preview-status")).toContainText("Preview parcial");
  await expect(page.getByTestId("preview-status")).toContainText("23 fichas editoriais migradas");
  await expect(page.getByTestId("preview-status")).toContainText("5 unidades permanecem pendentes");
  await expect(page.getByTestId("editorial-content")).toBeVisible();

  await expect(page.locator(".trip-bases .trip-base")).toHaveCount(5);
  const routeTrack = page.getByTestId("intercity-route");
  await expect(routeTrack).toHaveAttribute("role", "region");
  await expect(routeTrack).toHaveAttribute("aria-roledescription", "carrossel");
  await expect(routeTrack.locator(".trip-base")).toHaveCount(5);
  await expect(routeTrack.locator(".trip-transfer")).toHaveCount(0);
  await expect(routeTrack.getByTestId("route-transfer-caption")).toHaveCount(2);
  const routeLayout = await routeTrack.evaluate((element) => {
    const style = getComputedStyle(element);
    const items = Array.from(element.children) as HTMLElement[];
    const viewport = element.getBoundingClientRect();
    const next = items[1]?.getBoundingClientRect();
    return { direction: style.flexDirection, alignment: style.alignItems, overflow: element.scrollWidth > element.clientWidth, widths: items.map((item) => Math.round(item.getBoundingClientRect().width)), order: items.map((item) => item.getAttribute("data-route-item")), nextItemPeeks: Boolean(next && next.left < viewport.right && next.right > viewport.right), scrollbar: style.scrollbarWidth };
  });
  expect(routeLayout.direction).toBe("row");
  expect(routeLayout.alignment).toBe("stretch");
  expect(routeLayout.overflow).toBe(true);
  expect(routeLayout.widths.filter((_, index) => routeLayout.order[index] !== "transfer").every((width) => width >= 360)).toBe(true);
  expect(routeLayout.order).toEqual(["base", "circuit", "base", "base", "base"]);
  expect(routeLayout.nextItemPeeks).toBe(true);
  expect(routeLayout.scrollbar).toBe("none");
  await expect(page.locator(".trip-timeline__item")).toHaveCount(20);
  await expect(page.getByTestId("day-trip-overview")).toBeVisible();
  await expect(page.getByTestId("day-trip-summary-card")).toHaveCount(2);
  await expect(page.getByTestId("day-trip-summary-card").first()).toContainText("Fez → Meknes → Fez");
  await expect(page.getByTestId("day-trip-summary-card").first()).toContainText("Dia inteiro");
  await expect(page.getByTestId("day-trip-summary-card").first()).toContainText("Roteiro principal");
));
  await expect(page.locator(`[id="${meknesTarget}"]`)).toBeVisible();
  await expect(page.locator(`[id="${meknesTarget}"]`)).toHaveAttribute("data-testid", "day-trip-card");
  await expect(page.locator(".experience-card")).toHaveCount(16);
  await expect(page.locator(".food-card")).toHaveCount(2);
  await expect(page.locator(".restaurant-card")).toHaveCount(1);
  await expect(page.getByTestId("editorial-card-AttractionEditorial")).toHaveCount(16);
  await expect(page.getByTestId("editorial-card-FoodEditorial")).toHaveCount(2);
  const foodCarousel = page.getByTestId("food-carousel");
  await expect(foodCarousel).toHaveAttribute("role", "region");
  await expect(foodCarousel).toHaveAttribute("aria-roledescription", "carrossel");
  const foodCarouselLayout = await foodCarousel.evaluate((element) => {
    const cards = Array.from(element.querySelectorAll(".food-card")) as HTMLElement[];
    const first = cards[0];
    const second = cards[1];
    const viewport = element.getBoundingClientRect();
    const next = second.getBoundingClientRect();
    return {
      overflow: element.scrollWidth > element.clientWidth,
      scrollbar: getComputedStyle(element).scrollbarWidth,
      firstWidth: first.getBoundingClientRect().width,
      imageFirst: first.firstElementChild?.classList.contains("food-card__photo"),
      titleAfterImage: first.querySelector(".food-card__body")?.firstElementChild?.classList.contains("food-card__header"),
      nextItemPeeks: next.left < viewport.right && next.right > viewport.right,
    };
  });
  expect(foodCarouselLayout.overflow).toBe(true);
  expect(foodCarouselLayout.scrollbar).toBe("none");
  expect(foodCarouselLayout.firstWidth).toBeLessThan(400);
  expect(foodCarouselLayout.imageFirst).toBe(true);
  expect(foodCarouselLayout.titleAfterImage).toBe(true);
  expect(foodCarouselLayout.nextItemPeeks).toBe(true);
  await expect(page.getByText("Gastronomia marroquina").first()).toBeVisible();
  await expect(page.getByText("Jemaa el-Fna · Marrakech, Marrocos").first()).toBeVisible();
  await expect(page.getByTestId("editorial-card-RestaurantEditorial")).toHaveCount(1);
  await expect(page.locator(".trip-city-chapter")).toHaveCount(4);
  await expect(page.getByTestId("morocco-gallery").locator("img")).toHaveCount(5);
  await expect(page.getByTestId("pending-migration").locator("li")).toHaveCount(5);

  await expect(page.getByRole("heading", { name: "O percurso", exact: true })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Calendário da viagem" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Atrações e experiências" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Gastronomia local" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Orçamento e ingressos estruturados" })).toBeVisible();

  const bodyText = await page.locator("body").innerText();
  expect(bodyText).not.toContain("Gastronomia egípcia");
  expect(bodyText).not.toContain("Cairo · Egito");
  expect(bodyText).not.toContain("Aswan · Egito");
  expect(bodyText).not.toContain("PUBLIC:START");
  expect(bodyText).not.toContain("INTERNAL:START");
  expect(bodyText).not.toContain("{% include");
  expect(bodyText).not.toContain("{% capture");

  await page.screenshot({ path: "test-results/morocco-desktop.png", fullPage: true });
});

test("remains usable on mobile without horizontal overflow", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("marrocos/");
  await expect(page.getByRole("heading", { name: "Marrocos", level: 1 })).toBeVisible();
  await expect(page.getByTestId("day-card")).toHaveCount(20);
  const dimensions = await page.evaluate(() => ({
    viewport: document.documentElement.clientWidth,
    content: document.documentElement.scrollWidth,
  }));
  await page.screenshot({ path: "test-results/morocco-mobile.png", fullPage: true });
  expect(dimensions.content).toBeLessThanOrEqual(dimensions.viewport);
});

test("has no WCAG 2.1 A/AA accessibility violations", async ({ page }) => {
  await page.goto("marrocos/");
  const results = await new AxeBuilder({ page: page as never })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
    .analyze();
  expect(results.violations).toEqual([]);
});
