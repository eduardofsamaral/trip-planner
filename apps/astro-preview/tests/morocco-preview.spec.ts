import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";

async function openMoroccoPreview(page: Page) {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto("marrocos/");
}

test.describe("Morocco Astro preview", () => {
  test("page identity and migration status", async ({ page }) => {
    await openMoroccoPreview(page);
      await expect(page).toHaveTitle(/Marrocos — Preview Astro/);
      await expect(page.getByRole("heading", { name: "Marrocos", level: 1 })).toBeVisible();
      await expect(page.locator(".trip-hero__subtitle")).toHaveText("Entre o Atlas, as medinas e as dunas do Saara");
      await expect(page.locator(".trip-hero__summary")).toHaveText("Uma jornada pelo Marrocos que combina a atmosfera vibrante de Marrakech, as paisagens monumentais do Alto Atlas e a imensidão do Saara, antes de seguir pelas antigas cidades imperiais de Fez e Rabat até a cosmopolita Casablanca. Ao longo do percurso, arquitetura, história, tradições e cenários contrastantes revelam diferentes facetas do país, em uma viagem que conecta montanhas, deserto e cidades marcadas por séculos de cultura.");
      await expect(page.getByTestId("morocco-preview")).toHaveAttribute("data-testid", "morocco-preview");
      await expect(page.locator('[data-template-section="opening"]')).toBeVisible();
      await expect(page.locator('[data-template-section="route"]')).toBeVisible();
      await expect(page.locator('[data-template-section="groups"]')).toBeVisible();
      await expect(page.locator('[data-template-section="budget"]')).toBeVisible();
      await expect(page.getByTestId("migration-coverage")).toContainText("31 unidades públicas previstas");
      await expect(page.getByTestId("migration-coverage")).toContainText("0 pendentes");
      await expect(page.getByRole("tabpanel", { name: "Marrakech" }).getByTestId("editorial-content")).toBeVisible();
  });

  test("base route and intercity carousel behavior", async ({ page }) => {
    await openMoroccoPreview(page);
      await expect(page.locator(".trip-bases .trip-base")).toHaveCount(5);
      const routeTrack = page.getByTestId("intercity-route");
      await expect(routeTrack).toHaveAttribute("role", "region");
      await expect(routeTrack).toHaveAttribute("aria-roledescription", "carrossel");
      await expect(routeTrack.locator(".trip-base")).toHaveCount(5);
      await expect(routeTrack.locator(".trip-transfer")).toHaveCount(0);
      await expect(routeTrack.getByTestId("route-transfer-caption")).toHaveCount(2);
      await expect(routeTrack.locator(".trip-base").first().getByTestId("route-transfer-caption")).toHaveCount(0);
      await expect(routeTrack.locator(".trip-base").nth(3).getByTestId("route-transfer-caption")).toContainText("Fez → Rabat");
      await expect(routeTrack.locator(".trip-base").nth(3).locator(".trip-base__transfer-icon")).toContainText("🚆");
      await expect(page.getByRole("heading", { name: "Deslocamento entre etapas", exact: true })).toBeVisible();
      await expect(page.getByText("Deslocamento contínuo", { exact: true })).toHaveCount(0);
      const routeNext = page.getByRole("button", { name: "Próxima etapa" });
      await expect(routeNext).toBeVisible();
      const routeStart = await routeTrack.evaluate((el) => el.scrollLeft);
      await routeNext.click();
      await expect.poll(() => routeTrack.evaluate((el) => el.scrollLeft)).toBeGreaterThan(routeStart);
      await routeTrack.evaluate((element) => element.scrollTo({ left: 0 }));
      const routeLayout = await routeTrack.evaluate((element) => {
        const style = getComputedStyle(element);
        const items = Array.from(element.children) as HTMLElement[];
        const viewport = element.getBoundingClientRect();
        return { direction: style.flexDirection, alignment: style.alignItems, overflow: element.scrollWidth > element.clientWidth, widths: items.map((item) => Math.round(item.getBoundingClientRect().width)), order: items.map((item) => item.getAttribute("data-route-item")), nextItemPeeks: items.some((item) => { const rect = item.getBoundingClientRect(); return rect.left < viewport.right && rect.right > viewport.right; }), scrollbar: style.scrollbarWidth };
      });
      expect(routeLayout.direction).toBe("row");
      expect(routeLayout.alignment).toBe("stretch");
      expect(routeLayout.overflow).toBe(true);
      expect(routeLayout.widths.filter((_, index) => routeLayout.order[index] !== "transfer").every((width) => width >= 360)).toBe(true);
      expect(routeLayout.order).toEqual(["base", "circuit", "base", "base", "base"]);
      expect(routeLayout.nextItemPeeks).toBe(true);
      expect(routeLayout.scrollbar).toBe("none");
      await expect(page.locator(".daily-timeline__item")).toHaveCount(20);
  });

  test("daily timeline presents transport once in a shared legend", async ({ page }) => {
    await openMoroccoPreview(page);
    const timeline = page.locator(".daily-timeline");
    const legend = page.getByTestId("mobility-legend");

    await expect(timeline).toHaveAttribute("role", "region");
    await expect(timeline).toHaveAttribute("aria-label", "Calendário diário da viagem");
    await expect(page.getByTestId("day-card")).toHaveCount(20);
    await expect(legend).toHaveCount(1);
    await expect(legend).toContainText("Excursão de outro meio");
    await expect(legend).toContainText("Meknes");
    await expect(page.locator(".daily-timeline__card .daily-timeline__mobility-legend")).toHaveCount(0);
    await expect(page.locator(".daily-timeline__logistics")).toHaveCount(0);

    const excursionDay = page.getByTestId("day-card").nth(11);
    await expect(excursionDay).toContainText("Meknes (Volubilis opcional)");
  });

  test("visit-group inventory and excursion navigation", async ({ page }) => {
    await openMoroccoPreview(page);
      await expect(page.getByTestId("excursion-overview")).toBeVisible();
      await expect(page.getByTestId("excursion-overview-card")).toHaveCount(2);
      await expect(page.getByTestId("excursion-overview-card").first()).toContainText("Fez → Meknes → Fez");
      await expect(page.getByTestId("excursion-overview-card").first()).toContainText("Dia inteiro");
      await expect(page.getByTestId("excursion-overview-card").first()).toContainText("Roteiro principal");
      await expect(page.getByTestId("excursion-overview-card").nth(1)).toContainText("Extensão opcional");
      await expect(page.locator("[data-tab-panel]")).toHaveCount(5);
      await expect(page.locator("[data-tab-trigger]")).toHaveCount(5);
      await expect(page.locator('[data-tab-trigger="atlas-sahara"]')).toContainText("Atlas–Saara");
      await expect(page.locator("#city-base-panel-atlas-sahara")).toContainText("Circuito itinerante");
      await page.locator('[data-tab-trigger="atlas-sahara"]').click();
      await expect(page.locator("#city-base-panel-atlas-sahara")).toBeVisible();
      await expect(page.locator("#city-base-panel-atlas-sahara").getByTestId("circuit-editorial-content")).toBeVisible();
      const circuitPanel = page.locator("#city-base-panel-atlas-sahara");
      await expect(circuitPanel.getByTestId("itinerary-circuit-header")).toBeVisible();
      await expect(circuitPanel.getByTestId("itinerary-circuit-header")).toContainText("5 dias · 4 noites");
      await expect(circuitPanel.getByTestId("itinerary-circuit-header")).toContainText("Marrakech → Alto Atlas → Dades/Todra → Merzouga → Fez");
      await expect(circuitPanel.getByTestId("itinerary-circuit-details")).toBeVisible();
      await expect(circuitPanel.getByTestId("circuit-route-path").locator('[data-route-kind="base"]')).toHaveCount(2);
      await expect(circuitPanel.getByTestId("circuit-route-path").locator('[data-route-kind="stop"]')).toHaveCount(8);
      await expect(circuitPanel.getByTestId("circuit-stop")).toHaveCount(8);
      await expect(circuitPanel.locator('[data-stop-id="place:region:dades-ouarzazate"]')).toHaveCount(1);
      await expect(circuitPanel.locator('[data-stop-id="place:other:dades-valley"]')).toHaveCount(1);
      await expect(circuitPanel.getByTestId("circuit-stop").filter({ hasText: "Merzouga" })).toHaveCount(1);
      await expect(circuitPanel.getByTestId("circuit-stop").filter({ hasText: "Midelt" })).toHaveCount(1);
      await expect(circuitPanel.locator('[data-stop-id="place:city:marrakech"]')).toHaveCount(0);
      await expect(circuitPanel.locator('[data-stop-id="place:city:fez"]')).toHaveCount(0);
      await expect(circuitPanel.getByTestId("editorial-card-AttractionEditorial").filter({ hasText: "Palácio Bahia" })).toHaveCount(0);
      await expect(circuitPanel.getByTestId("editorial-card-AttractionEditorial").filter({ hasText: "Palácio El Badi" })).toHaveCount(0);
      await expect(circuitPanel.getByTestId("editorial-card-AttractionEditorial").filter({ hasText: "Jardim Majorelle" })).toHaveCount(0);
      await expect(circuitPanel.getByTestId("editorial-card-AttractionEditorial").filter({ hasText: "Museu Al Batha" })).toHaveCount(0);
      await expect(circuitPanel.getByTestId("editorial-card-AttractionEditorial").filter({ hasText: "Bou Inania" })).toHaveCount(0);
      await expect(circuitPanel.getByTestId("editorial-card-AttractionEditorial")).toContainText("Dunas de Erg Chebbi");
      await expect(page.locator("#city-base-panel-fez").getByTestId("editorial-card-AttractionEditorial").filter({ hasText: "Dunas de Erg Chebbi" })).toHaveCount(0);
      await expect(page.getByTestId("excursion-card")).toHaveCount(2);
      await expect(page.locator("#city-base-panel-fez").getByTestId("excursion-card")).toHaveCount(2);
      await expect(page.locator("#city-base-panel-rabat").getByTestId("excursion-card")).toHaveCount(0);
      await expect(page.getByTestId("excursion-card").first().getByTestId("excursion-place")).toHaveCount(1);
      await expect(page.getByTestId("excursion-card").first()).toContainText("Meknes (Volubilis opcional)");
      const meknesLink = page.getByTestId("excursion-overview-card").first().getByRole("link", { name: "Ver detalhes da excursão" });
      const meknesTarget = (await meknesLink.getAttribute("href"))!.slice(1);
      await meknesLink.click();
      await expect.poll(() => new URL(page.url()).hash).toBe(`#${meknesTarget}`);
      await expect(page.locator("#city-base-panel-fez")).toBeVisible();
      await expect(page.locator(`[id="${meknesTarget}"]`)).toBeVisible();
      await expect(page.locator(`[id="${meknesTarget}"]`)).toHaveAttribute("data-testid", "excursion-card");
  });

  test("attraction inventory remains independent from other editorial domains", async ({ page }) => {
    await openMoroccoPreview(page);
      await expect(page.getByTestId("editorial-card-AttractionEditorial")).toHaveCount(17);
      await expect(page.getByTestId("editorial-card-AttractionEditorial").filter({ hasText: "Meknes (Volubilis opcional)" })).toHaveCount(1);
      await expect(page.getByTestId("editorial-card-AttractionEditorial").filter({ hasText: "Dunas de Erg Chebbi" })).toHaveCount(1);

      await expect(page.getByRole("heading", { name: "Atrações e experiências", exact: true }).first()).toBeVisible();
  });

  test("gastronomy inventory, carousel interaction and dish classification", async ({ page }) => {
    await openMoroccoPreview(page);
      await expect(page.locator(".food-card")).toHaveCount(2);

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
      expect(foodCarouselLayout.scrollbar).toBe("none");
      expect(foodCarouselLayout.firstWidth).toBeLessThanOrEqual(560);
      expect(foodCarouselLayout.imageFirst).toBe(true);
      expect(foodCarouselLayout.titleAfterImage).toBe(true);
      const foodNext = page.getByRole("button", { name: "Próximo item" });
      if (foodCarouselLayout.overflow) {
        expect(foodCarouselLayout.nextItemPeeks).toBe(true);
        await expect(foodNext).toBeVisible();
        const foodStart = await foodCarousel.evaluate((el) => el.scrollLeft);
        await foodNext.click();
        await expect.poll(() => foodCarousel.evaluate((el) => el.scrollLeft)).toBeGreaterThan(foodStart);
      } else {
        expect(foodCarouselLayout.nextItemPeeks).toBe(false);
        await expect(foodNext).toBeHidden();
      }
      await expect(page.locator('[data-testid="editorial-card-FoodEditorial"][data-category="dish"]').first()).toBeVisible();
      await expect(page.locator('[data-testid="editorial-card-FoodEditorial"][data-category="drink"]').first()).toBeVisible();
      await expect(page.locator('[data-testid="editorial-card-FoodEditorial"][data-category="dish"]').first().locator(".food-card__eyebrow").getByText("Prato", { exact: true })).toBeVisible();
      await expect(page.locator('[data-testid="editorial-card-FoodEditorial"][data-category="drink"]').first().locator(".food-card__eyebrow").getByText("Bebida", { exact: true })).toBeVisible();
      await expect(page.getByText("Jemaa el-Fna").first()).toBeVisible();

      await expect(page.getByRole("heading", { name: "Gastronomia local", exact: true }).first()).toBeVisible();
  });

  test("restaurant inventory", async ({ page }) => {
    await openMoroccoPreview(page);
      await expect(page.locator(".restaurant-card")).toHaveCount(1);

      await expect(page.getByTestId("editorial-card-RestaurantEditorial")).toHaveCount(1);
  });

  test("page sections, gallery, pending migration and content hygiene", async ({ page }) => {
    await openMoroccoPreview(page);
      await expect(page.locator('.trip-city-section:not(#city-base-panel-atlas-sahara) > .trip-city-chapter')).toHaveCount(4);
      await expect(page.locator("#city-base-panel-atlas-sahara > .itinerary-circuit-header")).toHaveCount(1);
      await expect(page.locator("#city-base-panel-atlas-sahara > .trip-city-chapter")).toHaveCount(0);
      await expect(page.getByTestId("morocco-gallery").locator("img")).toHaveCount(5);
      const routeCards = page.locator('[data-testid="intercity-route"] > .trip-base');
      await expect(routeCards).toHaveCount(5);
      const circuitRouteCard = page.locator('[data-route-id="morocco-2027:visit-group:atlas-sahara"]');
      await expect(circuitRouteCard.locator(".trip-base__transfer-facts")).toContainText("Excursão rodoviária compartilhada a cotar");
      await expect(circuitRouteCard.locator(".trip-base__transfer-facts")).toContainText("19h");
      await expect(circuitRouteCard.locator(".trip-base__transfer-facts")).toContainText("1.080 km");
      const fezRouteCard = page.locator('[data-route-id="morocco-2027:visit-group:fez"]');
      await expect(fezRouteCard.locator(".trip-base__transfer-facts")).toContainText("Trem ONCF");
      await expect(fezRouteCard.locator(".trip-base__transfer-facts")).toContainText("2h59");
      await expect(fezRouteCard.locator(".trip-base__transfer-facts")).toContainText("231 km");
      const rabatRouteCard = page.locator('[data-route-id="morocco-2027:visit-group:rabat"]');
      await expect(rabatRouteCard.locator(".trip-base__transfer-facts")).toContainText("Trem ONCF");
      await expect(rabatRouteCard.locator(".trip-base__transfer-facts")).toContainText("1h15");
      await expect(rabatRouteCard.locator(".trip-base__transfer-facts")).toContainText("90 km");
      await expect(routeCards.locator(".trip-base__media img")).toHaveCSS("border-radius", "0px");
      await expect(routeCards.locator(".trip-base__media img")).toHaveCount(5);
      await expect(routeCards.locator(".trip-base__media--fallback")).toHaveCount(0);
      await expect(page.getByTestId("migration-coverage")).toContainText("0 pendentes");
      await expect(page.getByTestId("region-section")).toHaveCount(4);
      await expect(page.getByTestId("region-card")).toHaveCount(4);

      await expect(page.getByRole("heading", { name: "Deslocamento entre etapas", exact: true })).toBeVisible();
      await expect(page.getByRole("heading", { name: "Calendário da viagem" })).toBeVisible();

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

  test("canonical preparation, emergency contacts and transport sections", async ({ page }) => {
    await openMoroccoPreview(page);
    await expect(page.locator('[data-template-section="preparation"]')).toBeVisible();
    await expect(page.getByTestId("visa-card")).toHaveAttribute("data-visa-requirement", "exempt");
    await expect(page.getByTestId("culture-safety")).toBeVisible();
    await expect(page.locator("[data-culture-topic]")).toHaveCount(3);
    await expect(page.getByTestId("emergency-contacts")).toBeVisible();
    await expect(page.locator(".emergency-contact-card")).toHaveCount(9);
    await expect(page.getByTestId("transport-execution")).toBeVisible();
    await expect(page.getByTestId("intercity-transport-card")).toHaveCount(2);
    await expect(page.getByTestId("intercity-transport-card").nth(0)).toContainText("Fez → Rabat");
    await expect(page.getByTestId("intercity-transport-card").nth(1)).toContainText("Rabat → Casablanca");
    await expect(page.getByTestId("transport-option-card")).toHaveCount(4);
    await expect(page.locator('[data-template-section="sources"] a')).toHaveCount(6);
    await expect(page.locator('.emergency-contact-card').filter({ hasText: '190' })).toBeVisible();
    await expect(page.locator('.emergency-contact-card').filter({ hasText: '150' })).toBeVisible();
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
      expect(dimensions.content).toBeLessThanOrEqual(dimensions.viewport);
  });

  test("has no WCAG 2.1 A/AA accessibility violations", async ({ page }) => {
      await page.goto("marrocos/");
      const results = await new AxeBuilder({ page: page as never })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
        .analyze();
      expect(results.violations).toEqual([]);
  });

});
