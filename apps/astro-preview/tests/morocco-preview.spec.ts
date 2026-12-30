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
      await expect(page.getByTestId("migration-coverage")).toContainText("43 unidades públicas previstas");
      await expect(page.getByTestId("migration-coverage")).toContainText("0 pendentes");
      await expect(page.getByRole("tabpanel", { name: "Marrakech" }).getByTestId("city-base")).toBeVisible();
  });

  test("city context hides base profile and arrival sections", async ({ page }) => {
    await openMoroccoPreview(page);
    await page.locator('[data-tab-trigger="fez"]').click();
    const fezPanel = page.locator("#city-base-panel-fez");
    const cityContext = fezPanel.getByTestId("city-context");
    await expect(cityContext).toBeVisible();
    await expect(cityContext.getByRole("heading", { name: "Perfil da base", exact: true })).toHaveCount(0);
    await expect(cityContext.getByRole("heading", { name: "Chegada e circulação", exact: true })).toHaveCount(0);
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
      await expect(routeTrack.locator(".trip-base").nth(3).getByTestId("route-transfer-caption")).toContainText("202 km");
      await expect(routeTrack.locator(".trip-base").nth(3).getByTestId("route-transfer-caption")).toContainText("2h59");
      await expect(routeTrack.locator(".trip-base").nth(3).getByTestId("route-transfer-caption")).not.toContainText("preferencial");
      await expect(routeTrack.locator(".trip-base").nth(3).getByTestId("route-transfer-caption")).not.toContainText("confirmados no bilhete");
      await expect(routeTrack.locator(".trip-base").nth(4).getByTestId("route-transfer-caption")).toContainText("92 km");
      await expect(routeTrack.locator(".trip-base").nth(4).getByTestId("route-transfer-caption")).toContainText("1h06");
      await expect.poll(() => routeTrack.locator(".trip-base__media img").evaluateAll((images) => images.length > 0 && images.every((image) => getComputedStyle(image).borderRadius === "0px"))).toBe(true);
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

  test("visit-group inventory and excursion navigation", async ({ page }) => {
    await openMoroccoPreview(page);
      await expect(page.getByTestId("excursion-overview")).toHaveCount(0);
      await expect(page.getByTestId("excursion-card")).toHaveCount(2);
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
      await expect(circuitPanel.locator('[data-stop-id="place:city:merzouga"]')).toHaveCount(1);
      await expect(circuitPanel.locator('[data-stop-id="place:city:midelt"]')).toHaveCount(1);
      await expect(circuitPanel.locator('[data-stop-id="place:city:marrakech"]')).toHaveCount(0);
      await expect(circuitPanel.locator('[data-stop-id="place:city:fez"]')).toHaveCount(0);
      await expect(circuitPanel.getByTestId("editorial-card-AttractionEditorial").filter({ hasText: "Palácio Bahia" })).toHaveCount(0);
      await expect(circuitPanel.getByTestId("editorial-card-AttractionEditorial").filter({ hasText: "Palácio El Badi" })).toHaveCount(0);
      await expect(circuitPanel.getByTestId("editorial-card-AttractionEditorial").filter({ hasText: "Jardim Majorelle" })).toHaveCount(0);
      await expect(circuitPanel.getByTestId("editorial-card-AttractionEditorial").filter({ hasText: "Museu Al Batha" })).toHaveCount(0);
      await expect(circuitPanel.getByTestId("editorial-card-AttractionEditorial").filter({ hasText: "Bou Inania" })).toHaveCount(0);
      await expect(circuitPanel.getByTestId("editorial-card-AttractionEditorial")).toHaveCount(8);
      for (const stopId of [
        "place:other:ait-ben-haddou",
        "place:region:dades-ouarzazate",
        "place:other:dades-valley",
        "place:other:todra-gorges",
        "place:city:merzouga",
        "place:other:ziz-valley-errachidia",
        "place:city:midelt",
        "place:city:ifrane",
      ]) {
        const stop = circuitPanel.locator(`[data-stop-id="${stopId}"]`);
        await expect(stop.getByTestId("editorial-card-AttractionEditorial")).toHaveCount(1);
      }
      await expect(circuitPanel.getByTestId("editorial-card-AttractionEditorial").filter({ hasText: "Dunas de Erg Chebbi" })).toHaveCount(1);
      await expect(page.locator("#city-base-panel-fez").getByTestId("editorial-card-AttractionEditorial").filter({ hasText: "Dunas de Erg Chebbi" })).toHaveCount(0);
      await expect(page.getByTestId("excursion-card")).toHaveCount(2);
      await expect(page.locator("#city-base-panel-fez").getByTestId("excursion-card")).toHaveCount(2);
      await expect(page.locator("#city-base-panel-rabat").getByTestId("excursion-card")).toHaveCount(0);
      await expect(page.getByTestId("excursion-card").first().getByTestId("excursion-place")).toHaveCount(1);
      await expect(page.getByTestId("excursion-card").first()).toContainText("Meknes");
      await page.locator('[data-tab-trigger="fez"]').click();
      const meknesCard = page.locator('#city-base-panel-fez [data-excursion-id="morocco-2027:visit-group:meknes"]');
      await expect(meknesCard).toBeVisible();
      await expect(meknesCard).toHaveAttribute("id", "day-trip-morocco-2027:visit-group:meknes");
  });

  test("circuit attraction images are unique, licensed and linked to their source", async ({ page }) => {
    await openMoroccoPreview(page);
    await page.locator('[data-tab-trigger="atlas-sahara"]').click();
    const circuitPanel = page.locator("#city-base-panel-atlas-sahara");
    await expect(circuitPanel).toBeVisible();

    const expectedStops = [
      { id: "place:other:ait-ben-haddou", caption: "Aït Ben Haddou", license: "CC BY-SA 4.0" },
      { id: "place:region:dades-ouarzazate", caption: "Oásis de Skoura", license: "CC0 1.0" },
      { id: "place:other:dades-valley", caption: "Monkey Fingers", license: "CC BY-SA 4.0" },
      { id: "place:other:todra-gorges", caption: "Gargantas de Todra", license: "CC BY-SA 2.0" },
      { id: "place:city:merzouga", caption: "Dunas de Erg Chebbi", license: "CC BY-SA 4.0" },
      { id: "place:other:ziz-valley-errachidia", caption: "Vale do Ziz", license: "CC BY 2.0" },
      { id: "place:city:midelt", caption: "Midelt", license: "CC BY 4.0" },
      { id: "place:city:ifrane", caption: "Ifrane", license: "CC0 1.0" },
    ];
    const routeCards = page.locator('[data-testid="intercity-route"] > .trip-base');
    const routeSources = await routeCards.locator(".trip-base__media img").evaluateAll((images) =>
      images.map((image) => (image as HTMLImageElement).currentSrc || (image as HTMLImageElement).src),
    );
    const gallerySources = await page.getByTestId("morocco-gallery").locator("img").evaluateAll((images) =>
      images.map((image) => (image as HTMLImageElement).currentSrc || (image as HTMLImageElement).src),
    );
    const imageSources: string[] = [];

    for (const expected of expectedStops) {
      const stop = circuitPanel.locator(`[data-stop-id="${expected.id}"]`);
      const image = stop.locator(".experience-card__photo img");
      await expect(image).toHaveCount(1);
      await image.scrollIntoViewIfNeeded();
      await expect(image).toHaveAttribute("alt", /.+/);
      const caption = stop.locator(".experience-card__photo figcaption");
      await expect(caption).toContainText(expected.caption);
      await expect(caption).toContainText(expected.license);
      await expect(caption.getByRole("link", { name: "Fonte da imagem" })).toHaveAttribute(
        "href",
        /^https:\/\/commons\.wikimedia\.org\/wiki\/File:/,
      );
      await expect.poll(() => image.evaluate((element) => {
        const photo = element as HTMLImageElement;
        return photo.complete && photo.naturalWidth > 0;
      })).toBe(true);
      imageSources.push(await image.evaluate((element) => {
        const photo = element as HTMLImageElement;
        return photo.currentSrc || photo.src;
      }));
    }

    expect(imageSources).toHaveLength(8);
    expect(new Set(imageSources).size).toBe(8);
    expect(imageSources.some((source) => gallerySources.includes(source))).toBe(false);
    expect(imageSources.some((source) => routeSources.includes(source))).toBe(false);
  });

  test("attraction inventory remains independent from other editorial domains", async ({ page }) => {
    await openMoroccoPreview(page);
      await expect(page.getByTestId("editorial-card-AttractionEditorial")).toHaveCount(25);
      await expect(page.getByTestId("editorial-card-AttractionEditorial").filter({ hasText: "Meknes — cidade imperial" })).toHaveCount(1);
      await expect(page.getByTestId("editorial-card-AttractionEditorial").filter({ hasText: "Volubilis — sítio arqueológico romano" })).toHaveCount(1);
      await expect(page.getByTestId("editorial-card-AttractionEditorial").filter({ hasText: "Dunas de Erg Chebbi" })).toHaveCount(1);

      await expect(page.getByRole("heading", { name: "Atrações e experiências", exact: true }).first()).toBeVisible();
  });

  test("Meknes and Volubilis excursions render their own canonical attraction cards inside Fez", async ({ page }) => {
    await openMoroccoPreview(page);
    await page.locator('[data-tab-trigger="fez"]').click();
    const panel = page.locator("#city-base-panel-fez");
    await expect(panel).toBeVisible();

    const excursionCards = panel.getByTestId("excursion-card");
    await expect(excursionCards).toHaveCount(2);

    const meknesCard = excursionCards.filter({ hasText: "Meknes" }).first();
    await expect(meknesCard).toHaveAttribute("data-excursion-id", "morocco-2027:visit-group:meknes");
    await expect(meknesCard).toContainText("Roteiro principal");
    await expect(meknesCard.getByTestId("excursion-place")).toContainText("Meknes");
    await expect(meknesCard.getByTestId("editorial-card-AttractionEditorial")).toHaveCount(1);
    await expect(meknesCard).toContainText("Bab Mansour");
    await expect(meknesCard).toContainText("Place el-Hedim");
    await expect(meknesCard).not.toContainText("sítio arqueológico romano");

    const volubilisCard = page.locator('#city-base-panel-fez [data-excursion-id="morocco-2027:visit-group:volubilis"]');
    await expect(volubilisCard).toHaveCount(1);
    await expect(volubilisCard).toBeVisible();
    await expect(volubilisCard).toContainText("Extensão opcional");
    await expect(volubilisCard.getByTestId("excursion-place")).toContainText("Volubilis");
    await expect(volubilisCard.getByTestId("editorial-card-AttractionEditorial")).toHaveCount(1);
    await expect(volubilisCard).toContainText("sítio arqueológico romano");
    await expect(volubilisCard).toContainText("mosaicos");
    await expect(volubilisCard).not.toContainText("Bab Mansour");

    const attractionsSection = panel.getByTestId("city-attractions");
    const excursionsSection = panel.getByTestId("excursion-cards");
    await expect(attractionsSection).toHaveCount(1);
    await expect(excursionsSection).toHaveCount(1);
    const attractionsBeforeExcursions = await attractionsSection.evaluate(
      (attractions, excursions) => Boolean(excursions && attractions.compareDocumentPosition(excursions) & Node.DOCUMENT_POSITION_FOLLOWING),
      await excursionsSection.elementHandle(),
    );
    expect(attractionsBeforeExcursions).toBe(true);
    const gastronomySection = panel.getByTestId("city-gastronomy");
    if (await gastronomySection.count()) {
      const excursionsBeforeGastronomy = await excursionsSection.evaluate(
        (excursions, gastronomy) => Boolean(gastronomy && excursions.compareDocumentPosition(gastronomy) & Node.DOCUMENT_POSITION_FOLLOWING),
        await gastronomySection.elementHandle(),
      );
      expect(excursionsBeforeGastronomy).toBe(true);
    }

  });

  test("city introductions are titled and scoped to their corresponding base tabs", async ({ page }) => {
    await openMoroccoPreview(page);
    const expectedCities = [
      { id: "marrakech", introduction: "Entre os souks, os pátios dos palácios" },
      { id: "fez", introduction: "Entre os labirintos de Fez el-Bali" },
      { id: "rabat", introduction: "Capital marroquina de amplas avenidas e jardins" },
      { id: "casablanca", introduction: "Entre a arquitetura art déco, a vida portuária" },
    ];

    for (const city of expectedCities) {
      await page.locator(`[data-tab-trigger="${city.id}"]`).click();
      const panel = page.locator(`#city-base-panel-${city.id}`);
      await expect(panel).toBeVisible();
      const cityEditorial = panel.getByTestId("editorial-group-CityEditorial");
      await expect(cityEditorial).toHaveCount(1);
      await expect(cityEditorial.getByRole("heading", { name: "Sobre a Cidade", exact: true })).toBeVisible();
      await expect(cityEditorial.locator(".city-editorial-context > p").first()).toContainText(city.introduction);
      await expect(cityEditorial.getByRole("heading", { name: "Chegada e circulação", exact: true })).toHaveCount(0);
      await expect(cityEditorial.getByRole("heading", { name: "Perfil da base", exact: true })).toHaveCount(0);
      const localTransport = panel.getByTestId("city-local-transport").getByTestId("transport-comparison");
      await expect(localTransport).toHaveAttribute("data-presentation", "cards");
      const localTransportCards = localTransport.getByTestId("transport-option-card");
      await expect(localTransportCards.first()).toBeVisible();
      expect(await localTransportCards.count()).toBeGreaterThan(0);
      await expect(panel.getByTestId("city-local-transport")).toContainText("Transporte local");
      await expect(panel.getByTestId("city-base")).toHaveCount(1);

      await expect(panel.locator(".trip-city-chapter__copy")).not.toContainText("noites como base");
      await expect(panel.locator(".trip-city-chapter__copy")).not.toContainText(city.introduction);
      const baseContentOrder = await panel.locator(".city-base > [data-testid]").evaluateAll((nodes) =>
        nodes.map((node) => node.getAttribute("data-testid")),
      );
      const transportIndex = baseContentOrder.indexOf("city-local-transport");
      expect(transportIndex).toBe(baseContentOrder.length - 1);
    }

    await expect(page.getByRole("heading", { name: "Contexto das cidades-base", exact: true })).toHaveCount(0);
    await expect(page.getByRole("heading", { name: "Contexto da Cidade", exact: true })).toHaveCount(0);
    await expect(page.locator("#city-base-panel-atlas-sahara").getByTestId("editorial-group-CityEditorial")).toHaveCount(0);
    await expect(page.getByTestId("editorial-group-CityEditorial")).toHaveCount(4);
  });

  test("attraction indicators follow semantic data and responsive width contracts", async ({ page }) => {
    await openMoroccoPreview(page);
    const attractions = page.getByTestId("editorial-card-AttractionEditorial");
    const rendered = await attractions.evaluateAll((cards) =>
      cards.map((card) => {
        const indicatorElements = Array.from(
          card.querySelectorAll<HTMLElement>(".experience-card__stats > .atlas-indicator"),
        );
        return {
          hasStats: Boolean(card.querySelector(".experience-card__stats")),
          count: indicatorElements.length,
          ids: indicatorElements.map((element) => element.dataset.indicator ?? ""),
          labels: indicatorElements.map((element) => element.querySelector(".atlas-indicator__label")?.textContent?.trim() ?? ""),
          values: indicatorElements.map((element) => element.querySelector(".atlas-indicator__value")?.textContent?.trim() ?? ""),
        };
      }),
    );
    const order = ["duration", "opening_hours", "best_time", "admission", "access", "physical_effort"];
    expect(new Set(rendered.map((item) => item.count)).size).toBeGreaterThan(1);
    expect(rendered.some((item) => item.count === 2)).toBe(true);
    expect(rendered.some((item) => item.count >= 3)).toBe(true);
    for (const item of rendered) {
      expect(item.hasStats).toBe(item.count > 0);
      expect(item.ids).toEqual([...item.ids].sort((left, right) => order.indexOf(left) - order.indexOf(right)));
      expect(item.labels.every((label) => label.length > 0)).toBe(true);
      expect(item.values.every((value) => value.length > 0)).toBe(true);
    }

    const bahia = attractions.filter({ hasText: "Palácio Bahia" }).first();
    await expect(bahia.locator('[data-indicator="duration"] .atlas-indicator__value')).toHaveText("1h–1h30");
    await expect(bahia.locator('[data-indicator="opening_hours"] .atlas-indicator__value')).toHaveText("09h–17h");
    await expect(bahia.locator('[data-indicator="admission"] .atlas-indicator__value')).toHaveText("MAD 100");

    await page.locator('[data-tab-trigger="fez"]').click();
    const meknes = attractions.filter({ hasText: "Meknes — cidade imperial" }).first();
    const meknesStats = meknes.locator(".experience-card__stats");
    await expect(meknes.locator('[data-indicator="best_time"] .atlas-indicator__label')).toHaveText("Quando visitar");
    const readGridLayout = () =>
      meknesStats.evaluate((element) => {
        const card = element.closest<HTMLElement>(".experience-card");
        if (!card) throw new Error("Attraction card not found");
        const cardStyle = window.getComputedStyle(card);
        const availableWidth =
          card.clientWidth -
          Number.parseFloat(cardStyle.paddingLeft) -
          Number.parseFloat(cardStyle.paddingRight);
        const indicatorWidths = Array.from(
          element.querySelectorAll<HTMLElement>(":scope > .atlas-indicator"),
        ).map((indicator) => indicator.getBoundingClientRect().width);
        return {
          columns: window.getComputedStyle(element).gridTemplateColumns.trim().split(/\s+/).length,
          statsWidth: element.getBoundingClientRect().width,
          availableWidth,
          indicatorWidths,
        };
      });

    const desktopLayout = await readGridLayout();
    expect(desktopLayout.columns).toBe(2);
    expect(desktopLayout.statsWidth).toBeGreaterThanOrEqual(desktopLayout.availableWidth - 1);
    expect(Math.abs(desktopLayout.indicatorWidths[0] - desktopLayout.indicatorWidths[1])).toBeLessThan(1);

    await page.setViewportSize({ width: 800, height: 1000 });
    const tabletLayout = await readGridLayout();
    expect(tabletLayout.columns).toBe(2);
    expect(tabletLayout.statsWidth).toBeGreaterThanOrEqual(tabletLayout.availableWidth - 1);
    expect(Math.abs(tabletLayout.indicatorWidths[0] - tabletLayout.indicatorWidths[1])).toBeLessThan(1);

    await page.setViewportSize({ width: 390, height: 844 });
    const mobileLayout = await readGridLayout();
    expect(mobileLayout.columns).toBe(1);
    expect(mobileLayout.statsWidth).toBeGreaterThanOrEqual(mobileLayout.availableWidth - 1);
    expect(mobileLayout.indicatorWidths.every((width) => width >= mobileLayout.statsWidth - 1)).toBe(true);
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


      await expect(page.getByRole("heading", { name: "Gastronomia local", exact: true }).first()).toBeVisible();
  });

  test("restaurant inventory", async ({ page }) => {
    await openMoroccoPreview(page);
      await expect(page.locator(".restaurant-card")).toHaveCount(1);

      await expect(page.getByTestId("editorial-card-RestaurantEditorial")).toHaveCount(1);
  });

  test("renders the recalculated budget without the researched item catalog", async ({ page }) => {
    await openMoroccoPreview(page);
    const budget = page.getByTestId("trip-budget-summary");
    await expect(budget).toBeVisible();
    await expect(budget).toHaveAttribute("data-budget-status", "complete");
    await expect(budget.getByTestId("trip-budget-summary-total")).toContainText(/31\.623.*43\.611/);
    await expect(budget).toContainText("2 pessoas");
    await expect(budget).toContainText("18 dias e 16 noites");
    await expect(budget).toContainText("contingência de 10%");
    await expect(budget.locator('[data-budget-category="international_airfare"]')).toContainText("R$ 13.000");
    await expect(budget.locator('[data-budget-category="international_airfare"]')).toContainText("R$ 18.000");
    await expect(budget.locator('[data-budget-category="attractions"]')).toContainText("R$ 963");
    await expect(budget.locator('[data-budget-category="visas"]')).toContainText("R$ 0");
    await expect(budget.getByText("A cotar")).toHaveCount(0);
    await expect(page.getByRole("heading", { name: "Itens de orçamento pesquisados", exact: true })).toHaveCount(0);
    await expect(page.getByTestId("legacy-budget-reference")).toHaveCount(0);
    await expect(page.getByTestId("budget-items")).toHaveCount(0);
  });

  test("page sections, gallery, pending migration and content hygiene", async ({ page }) => {
    await openMoroccoPreview(page);
      await expect(page.locator('.trip-city-section:not(#city-base-panel-atlas-sahara) .city-base > .trip-city-chapter')).toHaveCount(4);
      await expect(page.locator("#city-base-panel-atlas-sahara > .itinerary-circuit-header")).toHaveCount(1);
      await expect(page.locator("#city-base-panel-atlas-sahara .city-base > .trip-city-chapter")).toHaveCount(0);
      await expect(page.getByTestId("morocco-gallery").locator("img")).toHaveCount(5);
      const routeCards = page.locator('[data-testid="intercity-route"] > .trip-base');
      await expect(routeCards).toHaveCount(5);
      await expect(routeCards.locator(".trip-base__media img")).toHaveCount(5);
      await expect(routeCards.locator(".trip-base__media--fallback")).toHaveCount(0);
      const routeImageSources = await routeCards.locator(".trip-base__media img").evaluateAll((images) =>
        images.map((image) => (image as HTMLImageElement).currentSrc || (image as HTMLImageElement).src),
      );
      const galleryImageSources = await page.getByTestId("morocco-gallery").locator("img").evaluateAll((images) =>
        images.map((image) => (image as HTMLImageElement).currentSrc || (image as HTMLImageElement).src),
      );
      const attractionImageSources = await page.locator(".experience-card__photo img").evaluateAll((images) =>
        images.map((image) => (image as HTMLImageElement).currentSrc || (image as HTMLImageElement).src),
      );
      expect(routeImageSources).toHaveLength(5);
      expect(new Set(routeImageSources).size).toBe(5);
      expect(routeImageSources.some((source) => galleryImageSources.includes(source))).toBe(false);
      expect(routeImageSources.some((source) => attractionImageSources.includes(source))).toBe(false);
      await expect.poll(() => routeCards.locator(".trip-base__media img").evaluateAll((images) =>
        images.length === 5 && images.every((image) => (image as HTMLImageElement).complete && (image as HTMLImageElement).naturalWidth > 0),
      )).toBe(true);
      const galleryImages = page.getByTestId("morocco-gallery").locator("img");
      for (let index = 0; index < 5; index += 1) {
        await galleryImages.nth(index).scrollIntoViewIfNeeded();
      }
      await expect.poll(() => galleryImages.evaluateAll((images) =>
        images.length === 5 &&
        images.every((image) => (image as HTMLImageElement).complete && (image as HTMLImageElement).naturalWidth > 0),
      )).toBe(true);
      await expect(page.getByTestId("migration-coverage")).toContainText("0 pendentes");
      await expect(page.getByTestId("region-section")).toHaveCount(4);
      await expect(page.getByTestId("region-card")).toHaveCount(4);

      await expect(page.getByRole("heading", { name: "Deslocamento entre etapas", exact: true })).toBeVisible();
      await expect(page.getByRole("heading", { name: "Calendário da viagem" })).toBeVisible();

      await expect(page.getByRole("heading", { name: "Orçamento", exact: true })).toBeVisible();
      await expect(page.getByRole("heading", { name: "Itens de orçamento pesquisados", exact: true })).toHaveCount(0);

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

  test("renders canonical international flight groups for Morocco", async ({ page }) => {
    await openMoroccoPreview(page);
    const flights = page.getByTestId("international-flights");
    await expect(flights).toBeVisible();
    await expect(flights.locator(".international-flights__leg")).toHaveCount(2);

    const outbound = flights.locator('[data-flight-direction="outbound"]');
    await expect(outbound).toContainText("Recife (REC)");
    await expect(outbound).toContainText("Marrakech (RAK)");
    await expect(outbound.locator('[data-flight-option="rec-lis-rak"]')).toContainText("9h05");
    await expect(outbound.locator('[data-flight-option="rec-lis-rak"]')).toContainText("TAP Air Portugal");
    await expect(outbound.locator('[data-flight-option="rec-mad-rak"]')).toContainText("10h10");
    await expect(outbound.locator('[data-flight-support="arrival-logistics"]')).toBeVisible();

    const returning = flights.locator('[data-flight-direction="return"]');
    await expect(returning).toContainText("Casablanca (CMN)");
    await expect(returning).toContainText("Recife (REC)");
    await expect(returning.locator('[data-flight-option="cmn-lis-rec"]')).toContainText("9h25");
    await expect(returning.locator('[data-flight-option="cmn-mad-rec"]')).toContainText("10h20");
    await expect(returning.locator('[data-flight-support="return-buffer"]')).toBeVisible();

    await expect(flights.locator('[data-flight-booking-status="Não reservado"]')).toHaveCount(6);
    await expect(returning.locator('[data-flight-option="cmn-cape-verde-rec"]')).toContainText("7h55");
    await expect(returning.locator('[data-flight-option="cmn-cape-verde-rec"]')).toContainText("Condicional");
    await expect(returning.locator('[data-flight-option="cmn-sal-rec"]')).toContainText("8h00");
    await expect(returning.locator('[data-flight-option="cmn-sal-rec"]')).toContainText("sazonal");
    await expect(flights).not.toContainText("voo direto confirmado");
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
    await expect(page.locator("#city-base-panel-marrakech").getByTestId("transport-option-card")).toHaveCount(3);
    await expect(page.locator("#city-base-panel-fez").getByTestId("transport-option-card")).toHaveCount(3);
    await expect(page.locator("#city-base-panel-rabat").getByTestId("transport-option-card")).toHaveCount(3);
    await expect(page.locator("#city-base-panel-casablanca").getByTestId("transport-option-card")).toHaveCount(3);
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


  test("daily timeline mobility legend uses canonical typed modes", async ({ page }) => {
    await openMoroccoPreview(page);
    const rabatToCasablanca = page
      .locator(".daily-timeline__card")
      .filter({ hasText: "Rabat → Casablanca e passeio leve" });
    await expect(rabatToCasablanca.locator(".daily-timeline__mobility-legend")).toContainText(
      "Trem · Tramway · Carro / táxi · A pé",
    );
    await expect(rabatToCasablanca.locator(".daily-timeline__mobility-legend")).toContainText("🚆");
    await expect(rabatToCasablanca.locator(".daily-timeline__mobility-legend")).toContainText("🚊");
    await expect(rabatToCasablanca).not.toContainText("A transferência ocorre depois do dia completo em Rabat");
    const outboundFlight = page
      .locator(".daily-timeline__card")
      .filter({ hasText: "Recife → Marrakech" });
    await expect(outboundFlight.locator(".daily-timeline__mobility-legend")).toContainText("Aéreo");
    await expect(outboundFlight.locator(".daily-timeline__mobility-legend")).toContainText("✈️");
    const meknes = page.locator(".daily-timeline__card").filter({ hasText: "Meknes (Volubilis opcional)" });
    await expect(meknes.locator(".daily-timeline__mobility-legend")).toHaveCount(0);
  });
});
