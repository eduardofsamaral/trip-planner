import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test("renders canonical Egypt data using the existing site design system", async ({ page }) => {
  test.setTimeout(60_000);
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto("egito/");

  await expect(page.getByRole("heading", { name: "Egito", level: 1 })).toBeVisible();
  await expect(page.locator(".trip-hero__summary")).toHaveText("Das pirâmides de Gizé aos templos do Alto Egito, esta viagem combina arqueologia, história, paisagens do Nilo e cultura núbia");
  await expect(page.locator(".trip-hero__subtitle")).toHaveText("Entre as pirâmides e o Vale do Nilo");
  const tripHero = page.locator(".trip-hero");
  const tripHeroTitle = tripHero.locator("h1");
  const tripHeroSubtitle = tripHero.locator(".trip-hero__subtitle");
  const tripHeroSummary = tripHero.locator(".trip-hero__summary");
  const [titleBounds, subtitleBounds, summaryBounds, heroCopyBounds] = await Promise.all([
    tripHeroTitle.boundingBox(),
    tripHeroSubtitle.boundingBox(),
    tripHeroSummary.boundingBox(),
    tripHero.locator(".trip-hero__copy").boundingBox(),
  ]);
  expect(titleBounds).not.toBeNull();
  expect(subtitleBounds).not.toBeNull();
  expect(summaryBounds).not.toBeNull();
  expect(heroCopyBounds).not.toBeNull();
  expect(subtitleBounds!.y - (titleBounds!.y + titleBounds!.height)).toBeGreaterThanOrEqual(10);
  expect(summaryBounds!.width).toBeCloseTo(heroCopyBounds!.width, 0);
  await expect(page).toHaveTitle("Egito | Atlas Pessoal de Viagens");
  await expect(page.getByTestId("preview-status")).toHaveCount(0);
  await expect(page.getByRole("heading", { name: "Visão geral" })).toHaveCount(0);
  await expect(page.getByRole("heading", { name: "Orçamento e premissas" })).toHaveCount(0);
  await expect(page.getByTestId("emergency-contacts").getByRole("heading", { name: "Contatos de emergência" })).toBeVisible();
  await expect(page.getByTestId("visa-migration-gap")).toHaveCount(0);
  const visaCard = page.getByTestId("visa-card");
  await expect(visaCard).toHaveCount(1);
  await expect(visaCard).toHaveAttribute("data-visa-requirement", "required");
  await expect(visaCard).toContainText("Brasileira");
  await expect(visaCard).toContainText("US$");
  await expect(visaCard).toContainText("seis meses");
  await expect(visaCard).toContainText("Consulta: 2026-12-27");
  await expect(visaCard.getByTestId("visa-source-warning")).toHaveCount(0);
  await expect(visaCard.getByRole("link", { name: "Fonte oficial" })).toHaveAttribute("href", /visa2egypt\.gov\.eg/);
  await expect(visaCard.getByRole("link", { name: "Solicitar e consultar o e-Visa no portal oficial" })).toHaveAttribute("href", "https://visa2egypt.gov.eg/");
  await expect(page.locator(".emergency-contact-card")).toHaveCount(7);
  await expect(page.getByRole("link", { name: "122" })).toHaveAttribute("href", "tel:122");
  await expect(page.getByRole("link", { name: "+55 61 98260-0610" })).toHaveAttribute("href", "tel:+5561982600610");
  await expect(page.getByRole("link", { name: "Abrir e-Consular" })).toHaveAttribute("href", "https://ec-cairo.itamaraty.gov.br/");
  await expect(page.locator(".emergency-contact-card__icon")).toHaveCount(7);
  await expect(page.locator(".emergency-contact-card__icon").first()).toHaveAttribute("src", /shield-alert\.svg$/);
  await expect(page.locator(".emergency-contacts__verification")).toContainText("16/12/2026");
  await expect(page.getByTestId("emergency-contacts").getByText("Reconfirmar disponibilidade e escopo antes do embarque.", { exact: true })).toHaveCount(0);
  await expect(page.getByTestId("emergency-contacts").getByText(/Reconfirme os contatos antes do embarque/)).toHaveCount(1);
  const emergencySection = page.getByTestId("emergency-contacts");
  const emergencyHeading = emergencySection.locator(".emergency-contacts__heading");
  const emergencyCards = emergencySection.locator(".emergency-contacts__grid");
  const [sectionBounds, headingBounds, cardsBounds] = await Promise.all([
    emergencySection.boundingBox(),
    emergencyHeading.boundingBox(),
    emergencyCards.boundingBox(),
  ]);
  expect(sectionBounds).not.toBeNull();
  expect(headingBounds).not.toBeNull();
  expect(cardsBounds).not.toBeNull();
  expect(Math.abs(headingBounds!.x - sectionBounds!.x)).toBeLessThanOrEqual(1);
  expect(Math.abs(cardsBounds!.x - sectionBounds!.x)).toBeLessThanOrEqual(1);
  expect(cardsBounds!.y).toBeGreaterThan(headingBounds!.y + headingBounds!.height);
  expect(cardsBounds!.width).toBeGreaterThan(sectionBounds!.width * 0.95);
  const emergencyGrid = await emergencyCards.evaluate((element) => getComputedStyle(element).gridTemplateColumns);
  expect(emergencyGrid.split(" ").length).toBe(4);
  await expect(page.locator(".emergency-contact-card__icon")).toHaveCount(7);
  await emergencySection.scrollIntoViewIfNeeded();
  await expect.poll(async () => {
    const iconLoadStates = await page.locator(".emergency-contact-card__icon").evaluateAll((icons) =>
      icons.map((icon) => ({ complete: (icon as HTMLImageElement).complete, width: (icon as HTMLImageElement).naturalWidth })),
    );
    return iconLoadStates.length === 7 && iconLoadStates.every((icon) => icon.complete && icon.width > 0);
  }).toBe(true);
  const cairoBase = page.getByRole("tabpanel", { name: "Cairo/Gizé" });
  await expect(cairoBase.getByTestId("city-context")).toBeVisible();
  await expect(cairoBase.getByTestId("city-attractions")).toBeVisible();
  await expect(cairoBase.getByTestId("excursion-cards")).toBeVisible();
  await expect(cairoBase.getByTestId("city-gastronomy")).toBeVisible();
  await expect(cairoBase.getByTestId("city-restaurants")).toBeVisible();
  await expect(cairoBase.getByTestId("city-regions")).toBeVisible();
  await expect(cairoBase.getByTestId("city-accommodation")).toBeVisible();
  await expect(cairoBase.getByTestId("city-local-transport")).toBeVisible();
  const citySectionOrder = await cairoBase.locator(":scope > [data-testid]").evaluateAll((nodes) =>
    nodes.map((node) => node.getAttribute("data-testid"))
  );
  expect(citySectionOrder).toEqual(["city-context", "city-attractions", "excursion-cards", "city-gastronomy", "city-restaurants", "city-regions", "city-accommodation", "city-local-transport"]);
  await expect(cairoBase.getByTestId("city-regions").getByTestId("region-card")).toHaveCount(5);
  await expect(page.locator("#city-base-panel-aswan").getByTestId("region-card")).toHaveCount(4);
  await expect(page.locator("#city-base-panel-luxor").getByTestId("region-card")).toHaveCount(4);
  await expect(cairoBase.getByTestId("city-local-transport").locator("[data-testid='transport-comparison']")).toHaveCount(1);
  await expect(page.locator("#city-base-panel-aswan").getByTestId("city-local-transport").locator("[data-transport-option]")).toHaveCount(5);
  await expect(page.locator("#city-base-panel-luxor").getByTestId("city-local-transport").locator("[data-transport-option]")).toHaveCount(4);
  const cairoTransport = cairoBase.getByTestId("city-local-transport");
  const transportTable = cairoTransport.locator(".astro-transport-comparison__table");
  await expect(transportTable.locator("thead th")).toHaveText(["Modalidade", "Quando usar", "Duração", "Custo", "Conforto", "Frequência"]);
  await expect(transportTable.locator("tbody tr")).toHaveCount(5);
  await expect(cairoTransport.getByText("Custos indicativos; confirmar preço, disponibilidade e retorno antes de contratar.", { exact: true })).toHaveCount(0);
  await expect(cairoTransport.getByRole("heading", { name: "Transporte local", level: 4 })).toBeVisible();
  await expect(cairoTransport.locator("[data-transport-option]").nth(0)).toHaveAttribute("data-transport-status", "preferred");
  await expect(cairoTransport.locator("[data-transport-option]").nth(1)).toHaveAttribute("data-transport-status", "reference");
  await expect(cairoTransport.locator("[data-transport-option]").nth(2)).toHaveAttribute("data-transport-status", "alternative");
  await expect(cairoTransport.locator("[data-transport-option]")).toHaveCount(5);
  await expect(cairoTransport.getByText(/EGP 10–20/)).toBeVisible();
  await expect(cairoTransport.getByText(/por pessoa e viagem/)).toBeVisible();
  await expect(transportTable.locator("tbody tr").first().locator('td[data-label="Quando usar"]')).toContainText("Use para deslocamentos porta a porta");
  await expect(cairoTransport.getByText("Detalhes e cuidados", { exact: true }).first()).toBeVisible();
  await expect(transportTable.locator("tbody tr").first().locator("td[data-label]")).toHaveCount(5);
  await expect(cairoTransport.locator(".astro-transport-option__metrics")).toHaveCount(0);
  const aswanTransport = page.locator("#city-base-panel-aswan").getByTestId("city-local-transport");
  const luxorTransport = page.locator("#city-base-panel-luxor").getByTestId("city-local-transport");
  await expect(aswanTransport.locator(".astro-transport-comparison__header h4")).toHaveCount(1);
  await expect(aswanTransport.locator("[data-transport-option]")).toHaveCount(5);
  await expect(aswanTransport.locator("[data-transport-option]").nth(0)).toHaveAttribute("data-transport-status", "preferred");
  await expect(aswanTransport.locator("[data-transport-option]").nth(1)).toHaveAttribute("data-transport-status", "reference");
  await expect(luxorTransport.locator(".astro-transport-comparison__header h4")).toHaveCount(1);
  await expect(luxorTransport.locator("[data-transport-option]")).toHaveCount(4);
  await expect(luxorTransport.locator("[data-transport-option]").nth(0)).toHaveAttribute("data-transport-status", "preferred");
  await expect(luxorTransport.locator("[data-transport-option]").nth(1)).toHaveAttribute("data-transport-status", "reference");
  await expect(aswanTransport).toContainText("EGP 17 de bandeirada + EGP 9/km");
  await expect(aswanTransport).toContainText("EGP 200–300");
  await expect(aswanTransport).toContainText("EGP 7–8");
  await expect(luxorTransport).toContainText("EGP 10–25");
  await expect(luxorTransport).toContainText("por pessoa e sentido");
  await expect(cairoBase.getByTestId("region-card").first()).toHaveAttribute("data-region-role", "primary");
  await expect(cairoBase.getByTestId("region-card").nth(1)).toHaveAttribute("data-region-role", "alternative");
  await expect(cairoBase.getByTestId("region-card").nth(2)).toHaveAttribute("data-region-role", "conditional");
  await expect(cairoBase.getByTestId("region-card").nth(3)).toHaveAttribute("data-region-role", "not_recommended");
  await expect(cairoBase.getByTestId("region-card").nth(4)).toHaveAttribute("data-region-role", "not_recommended");
  const aswanRegions = page.locator("#city-base-panel-aswan").getByTestId("region-card");
  await expect(aswanRegions.nth(0)).toHaveAttribute("data-region-role", "primary");
  await expect(aswanRegions.nth(1)).toHaveAttribute("data-region-role", "alternative");
  await expect(aswanRegions.nth(2)).toHaveAttribute("data-region-role", "experience");
  await expect(aswanRegions.nth(3)).toHaveAttribute("data-region-role", "experience");
  const luxorRegions = page.locator("#city-base-panel-luxor").getByTestId("region-card");
  await expect(luxorRegions.nth(0)).toHaveAttribute("data-region-role", "primary");
  await expect(luxorRegions.nth(1)).toHaveAttribute("data-region-role", "alternative");
  await expect(luxorRegions.nth(2)).toHaveAttribute("data-region-role", "alternative");
  await expect(luxorRegions.nth(3)).toHaveAttribute("data-region-role", "experience");
  const downtownRegion = cairoBase.getByTestId("region-card").first();
  await expect(downtownRegion.locator(":scope > .comparison-card__media > figure")).toHaveCount(1);
  const downtownStructure = await downtownRegion.evaluate((card) => {
    const content = card.querySelector(".comparison-card__content");
    const eyebrow = content?.querySelector(".astro-region-card__eyebrow");
    return {
      topLevel: Array.from(card.children).map((child) =>
        child.classList.contains("comparison-card__media") ? "media" :
        child.classList.contains("comparison-card__content") ? "content" : "other"
      ),
      contentOrder: content
        ? Array.from(content.children).slice(0, 2).map((child) =>
            child.classList.contains("astro-region-card__eyebrow") ? "eyebrow" :
            child.classList.contains("astro-region-card__header") ? "heading" : "other"
          )
        : [],
      areaInsideEyebrow: Boolean(eyebrow?.querySelector(".astro-region-card__area")),
      badgeInsideEyebrow: Boolean(eyebrow?.querySelector(".astro-classification-badge")),
    };
  });
  expect(downtownStructure).toEqual({
    topLevel: ["media", "content"],
    contentOrder: ["eyebrow", "heading"],
    areaInsideEyebrow: true,
    badgeInsideEyebrow: true,
  });
  await expect(page.locator('[data-testid="editorial-card-FoodEditorial"][data-category="dish"]').first()).toBeVisible();
  await expect(page.locator(".food-card__eyebrow").filter({ hasText: /Prato/ }).first()).toBeVisible();
  const firstFoodCard = page.getByTestId("editorial-card-FoodEditorial").first();
  await expect(firstFoodCard.getByTestId("food-profile-chip")).toBeVisible();
  await expect(firstFoodCard.getByTestId("food-meal-period-chip")).toBeVisible();
  await expect(firstFoodCard.locator(".food-card__facts .atlas-chip")).toHaveCount(2);
  await expect(firstFoodCard.getByTestId("food-profile-chip")).toHaveAttribute("aria-label", /^Perfil culinário:/);
  await expect(firstFoodCard.getByTestId("food-meal-period-chip")).toHaveAttribute("aria-label", /^Momento de consumo:/);
  await expect(firstFoodCard.getByTestId("food-profile-chip").locator("img")).toHaveAttribute("src", "/trip-planner/assets/icons/utensils.svg");
  await expect(firstFoodCard.getByTestId("food-meal-period-chip").locator("img")).toHaveAttribute("src", "/trip-planner/assets/icons/meal-time.svg");
  await expect(firstFoodCard.locator(".food-card__facts")).not.toContainText("Contexto");
  const foodDetailsDisclosure = firstFoodCard.locator(".food-card__more");
  await foodDetailsDisclosure.evaluate((element) => { (element as HTMLDetailsElement).open = true; });
  const foodDetailLayout = await firstFoodCard.locator(".food-card__details").evaluate((element) => {
    const list = element.querySelector<HTMLElement>(".food-card__detail ul, .food-card__detail ol");
    const item = list?.querySelector<HTMLElement>("li + li");
    return {
      rowGap: getComputedStyle(element).rowGap,
      listPadding: list ? getComputedStyle(list).paddingInlineStart : null,
      itemPadding: item ? getComputedStyle(item).paddingInlineStart : null,
      itemSpacing: item ? getComputedStyle(item).marginBlockStart : null,
      listAlignment: list ? getComputedStyle(list).textAlign : null,
    };
  });
  expect(parseFloat(foodDetailLayout.rowGap)).toBeGreaterThanOrEqual(16);
  expect(foodDetailLayout.listPadding).toBe("24px");
  expect(foodDetailLayout.itemPadding).toBe("4px");
  expect(foodDetailLayout.itemSpacing).toBe("5.6px");
  expect(foodDetailLayout.listAlignment).toBe("start");
  await expect(page.getByText("Tahrir / Downtown").first()).toBeVisible();
  await expect(page.getByText("Downtown Cairo").first()).toBeVisible();
  await expect(page.getByText("Corniche El Nile · Aswan, Egito").first()).toHaveCount(1);
  await expect(page.getByTestId("editorial-validation-preview")).toHaveCount(0);
  await expect(page.getByText("Fichas em validação — não publicáveis", { exact: true })).toHaveCount(0);

  await expect(page.locator(".site-header")).toBeVisible();
  await expect(page.locator(".site-title")).toHaveText("Atlas Pessoal de Viagens");
  await expect(page.locator('link[rel="stylesheet"][href*="/_astro/BaseLayout."]')).toHaveCount(1);
  await expect(page.locator('link[href*="main.css"]')).toHaveCount(0);
  const pageBackground = await page.locator("body").evaluate((element) => getComputedStyle(element).backgroundColor);
  expect(pageBackground).toBe("rgb(247, 246, 242)");

  await expect(page.locator(".experience-card")).toHaveCount(13);
  const gemAttraction = page.getByTestId("editorial-card-AttractionEditorial").filter({ hasText: "Grande Museu Egípcio" }).first();
  await expect(gemAttraction.locator('[data-indicator="duration"]')).toContainText("Duração estimada");
  await expect(gemAttraction.locator('[data-indicator="hours"]')).toContainText("Horários");
  const gemAdmission = gemAttraction.locator('[data-indicator="admission"]');
  await expect(gemAdmission).toHaveCount(1);
  await expect(gemAdmission).toContainText("EGP");
  await expect(gemAdmission.locator(".atlas-indicator__label")).toHaveText("Ingresso");
  await expect(page.locator(".emergency-contact-card__icon").first()).toHaveAttribute("src", /shield-alert\.svg$/);
  await expect(gemAttraction.locator('[data-indicator="hours"] .atlas-indicator__value')).not.toContainText("Ministério");
  await expect(gemAttraction.locator('[data-indicator="hours"] .atlas-indicator__note')).not.toContainText("planejar a sequência");
  const abuSimbel = page.getByTestId("excursion-cards").getByTestId("editorial-card-AttractionEditorial").filter({ hasText: "Abu Simbel" });
  await expect(abuSimbel).toHaveCount(1);
  await expect(page.getByTestId("city-attractions").getByText("Abu Simbel")).toHaveCount(0);
  await expect(abuSimbel.locator('[data-indicator="hours"] .atlas-indicator__value')).toHaveText("Diariamente · 06h–17h");
  await expect(abuSimbel.locator('[data-indicator="hours"] .atlas-indicator__note')).toHaveText("Última entrada: 16h");
  await expect(abuSimbel.locator('[data-indicator="duration"] .atlas-indicator__value')).toHaveText("1h30–2h");
  await expect(abuSimbel.locator('[data-indicator="admission"] .atlas-indicator__label')).toHaveText("Ingresso");
  const luxorExcursionCards = page.locator("#city-base-panel-luxor").getByTestId("excursion-cards");
  const denderaAttraction = luxorExcursionCards
    .getByTestId("editorial-card-AttractionEditorial")
    .filter({ hasText: "Templo de Hathor" });
  await expect(denderaAttraction).toHaveCount(1);
  await expect(denderaAttraction.locator(":scope > .experience-card__photo")).toHaveCount(1);
  await expect(denderaAttraction.locator(".experience-card__gallery > .experience-card__photo")).toHaveCount(2);
  await expect(page.locator("#city-base-panel-luxor").getByTestId("city-attractions").getByText("Templo de Hathor")).toHaveCount(0);
  await expect(denderaAttraction.locator('[data-indicator="duration"] .atlas-indicator__value')).toHaveText("1h30–2h");
  const denderaAdmissionNote = denderaAttraction.locator('[data-indicator="admission"] .atlas-indicator__note');
  await expect(denderaAdmissionNote).toContainText("Panorama do teto");
  await expect(denderaAdmissionNote).toContainText("Catacumbas/serdab");
  await expect(denderaAdmissionNote).toContainText("Estacionamento");
  await expect(denderaAttraction.locator('[data-indicator="hours"] .atlas-indicator__value')).toHaveText("Diariamente · 07h–17h");
  await expect(denderaAttraction.locator('[data-indicator="hours"] .atlas-indicator__note')).toHaveText("Última entrada: 16h");
  await expect(denderaAttraction.locator('[data-indicator="admission"] .atlas-indicator__value')).toHaveText("EGP 300 · geral");
  const luxorDayTrip = page.locator("#city-base-panel-luxor").getByTestId("excursion-card");
  await expect(luxorDayTrip).toContainText("5–6 h porta a porta");
  await expect(luxorDayTrip).toContainText("Carro");
  await expect(luxorDayTrip).not.toContainText("Bate-volta opcional para o Templo de Hathor");
  await expect(page.locator(".emergency-contact-card__icon").first()).toHaveAttribute("src", /shield-alert\.svg$/);
  const cairoPanel = page.locator("#city-base-panel-cairo-gize");
  const saqqaraMemphisTrip = cairoPanel.getByTestId("excursion-card").filter({ hasText: "Saqqara e Mênfis" });
  await expect(saqqaraMemphisTrip).toHaveCount(1);
  await expect(saqqaraMemphisTrip).toContainText("Cairo/Gizé");
  const saqqaraCard = saqqaraMemphisTrip.getByTestId("editorial-card-AttractionEditorial")
    .filter({ hasText: "Necrópole de Saqqara" });
  const memphisCard = saqqaraMemphisTrip.getByTestId("editorial-card-AttractionEditorial")
    .filter({ hasText: "Mênfis (Mit Rahina)" });
  await expect(saqqaraCard).toHaveCount(1);
  await expect(memphisCard).toHaveCount(1);
  const localCairoAttractions = cairoPanel.getByTestId("city-attractions");
  await expect(localCairoAttractions.getByTestId("editorial-card-AttractionEditorial")
    .filter({ hasText: "Necrópole de Saqqara" })).toHaveCount(0);
  await expect(localCairoAttractions.getByTestId("editorial-card-AttractionEditorial")
    .filter({ hasText: "Mênfis (Mit Rahina)" })).toHaveCount(0);
  await expect(saqqaraCard.locator('[data-indicator="hours"] .atlas-indicator__value')).toHaveText("Saqqara · 08h–16h");
  await expect(saqqaraCard.locator('[data-indicator="hours"] .atlas-indicator__note')).toHaveText("Ramadan: horário reduzido");
  await expect(saqqaraCard.locator('[data-indicator="admission"] .atlas-indicator__value')).toHaveText("EGP 600 · geral");
  await expect(saqqaraCard.locator('[data-indicator="admission"] .atlas-indicator__note')).toContainText("inclusivo: EGP 1400");
  await expect(saqqaraCard.locator('[data-indicator="admission"] .atlas-indicator__note')).toContainText("Estacionamento: EGP 25");
  await expect(memphisCard.locator('[data-indicator="hours"] .atlas-indicator__value')).toHaveText("09h–15h");
  await expect(memphisCard.locator('[data-indicator="admission"] .atlas-indicator__value')).toHaveText("EGP 200 · Mênfis");
  await expect(memphisCard.locator('[data-indicator="admission"] .atlas-indicator__note')).toContainText("Mênfis: EGP 25");
  await expect(memphisCard.locator(".experience-card__photo img")).toHaveAttribute("src", /Memphis%20open%20air%20museum/);
  await expect(saqqaraCard.locator('[data-indicator="admission"] .atlas-indicator__note')).not.toContainText("Mênfis");
  await expect(saqqaraCard.getByTestId("attraction-indicator")).toHaveCount(3);
  await expect(memphisCard.getByTestId("attraction-indicator")).toHaveCount(3);
  await expect(gemAttraction).not.toContainText("Estimated Duration");
  await expect(gemAttraction).not.toContainText("access:");
  await expect(gemAttraction).not.toContainText("notes:");
  const firstAttraction = page.getByTestId("editorial-card-AttractionEditorial").first();
  await expect(firstAttraction.locator(":scope > .experience-card__photo")).toHaveCount(1);
  await expect(firstAttraction.locator(":scope > .experience-card__header")).toHaveCount(1);
  const attractionOrder = await firstAttraction.evaluate((card) =>
    Array.from(card.children).slice(0, 2).map((child) =>
      child.classList.contains("experience-card__photo") ? "image" :
      child.classList.contains("experience-card__header") ? "heading" : child.tagName.toLowerCase()
    )
  );
  expect(attractionOrder).toEqual(["image", "heading"]);
  const imageAndHeaderGeometry = await firstAttraction.evaluate((card) => {
    const image = card.querySelector(":scope > .experience-card__photo");
    const header = card.querySelector(":scope > .experience-card__header");
    if (!image || !header) throw new Error("Attraction image/header missing");
    const imageRect = image.getBoundingClientRect();
    const headerRect = header.getBoundingClientRect();
    const headerStyle = getComputedStyle(header);
    return {
      imageBottom: imageRect.bottom,
      headerTop: headerRect.top,
      headerMarginTop: Number.parseFloat(headerStyle.marginTop),
      expectedMarginTop:
        Number.parseFloat(headerStyle.getPropertyValue("--ds-semantic-space-md")) *
        Number.parseFloat(getComputedStyle(document.documentElement).fontSize),
      cardPaddingTop: Number.parseFloat(getComputedStyle(card).paddingTop),
      imageTop: imageRect.top,
      cardTop: card.getBoundingClientRect().top,
    };
  });
  expect(imageAndHeaderGeometry.headerMarginTop).toBe(imageAndHeaderGeometry.expectedMarginTop);
  expect(imageAndHeaderGeometry.cardPaddingTop).toBe(0);
  expect(imageAndHeaderGeometry.imageTop - imageAndHeaderGeometry.cardTop).toBeLessThanOrEqual(1);
  expect(imageAndHeaderGeometry.headerTop).toBeGreaterThanOrEqual(imageAndHeaderGeometry.imageBottom);
  expect(imageAndHeaderGeometry.headerTop - imageAndHeaderGeometry.imageBottom).toBe(imageAndHeaderGeometry.expectedMarginTop);
  const leadImage = firstAttraction.locator(".experience-card__photo img");
  await expect(leadImage).toBeVisible();
  // A imagem usa loading="lazy"; aproximá-la da viewport antes de exigir o carregamento real.
  await leadImage.scrollIntoViewIfNeeded();
  await expect
    .poll(() =>
      leadImage.evaluate((image) => {
        const element = image as HTMLImageElement;
        return element.complete && element.naturalWidth > 0;
      }),
    )
    .toBe(true);
  const leadImageDimensions = await leadImage.evaluate((image) => {
    const element = image as HTMLImageElement;
    const bounds = element.getBoundingClientRect();
    const card = element.closest(".experience-card")!;
    const cardBounds = card.getBoundingClientRect();
    return {
      imageLeft: bounds.left,
      imageRight: bounds.right,
      imageHeight: bounds.height,
      cardLeft: cardBounds.left,
      cardRight: cardBounds.right,
      objectFit: getComputedStyle(element).objectFit,
    };
  });
  expect(leadImageDimensions.objectFit).toBe("cover");
  expect(Math.abs(leadImageDimensions.imageLeft - leadImageDimensions.cardLeft)).toBeLessThan(2);
  expect(Math.abs(leadImageDimensions.imageRight - leadImageDimensions.cardRight)).toBeLessThan(2);
  expect(leadImageDimensions.imageHeight).toBeLessThanOrEqual(432);
  await expect(firstAttraction.locator(".experience-card__photo figcaption")).toBeVisible();
  await expect(page.locator("[data-tab-panel]")).toHaveCount(4);
  await expect(page.locator(".trip-city-section > .trip-city-chapter")).toHaveCount(3);
  await expect(
    page.locator(".trip-city-section > [data-testid='itinerary-circuit-header']"),
  ).toHaveCount(1);
  await expect(page.locator('[data-component="trip-gallery"]')).toHaveCount(1);
  await expect(page.locator(".trip-gallery__item")).toHaveCount(5);
  await expect(page.locator(".trip-gallery__item").first().locator("img")).toHaveAttribute("fetchpriority", "high");
  const desktopGalleryColumns = await page.locator(".trip-gallery").evaluate((gallery) =>
    getComputedStyle(gallery).gridTemplateColumns.split(" ").length,
  );
  expect(desktopGalleryColumns).toBe(3);
  const desktopGallery = page.locator(".trip-gallery");
  await expect(desktopGallery).toHaveCSS("max-height", "768px");
  const desktopGalleryHeight = await desktopGallery.evaluate((gallery) => gallery.getBoundingClientRect().height);
  expect(desktopGalleryHeight).toBeLessThanOrEqual(768);
  await expect(page.locator(".trip-hero > .trip-hero__copy + .trip-gallery")).toHaveCount(1);
  const templateSectionOrder = await page.locator("main[data-testid='egypt-preview'] > [data-template-section]").evaluateAll((nodes) =>
    nodes.map((node) => node.getAttribute("data-template-section"))
  );
  expect(templateSectionOrder).toEqual(["opening", "route", "groups", "seasonality", "transversal", "execution", "budget", "preparation", "sources", "diagnostics"]);
  await expect(page.locator(".trip-hero__copy .trip-summary-chips [data-summary-chip]")).toHaveCount(4);
  await expect(page.locator(".trip-hero > .trip-hero__copy + .trip-gallery")).toHaveCount(1);
  await expect(page.getByRole("heading", { name: "Transportes e conexões", exact: true })).toHaveCount(0);
  await expect(page.getByRole("heading", { name: "Preparação e informações práticas", level: 2, exact: true })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Contatos de emergência", exact: true })).toBeVisible();
  const summaryChips = page.locator(".trip-summary-chips [data-summary-chip]");
  await expect(summaryChips).toHaveCount(4);
  await expect(summaryChips.nth(0)).toContainText("Entre 23 fev. e 10 mar. 2027");
  await expect(page.locator(".emergency-contact-card__icon").first()).toHaveAttribute("src", /shield-alert\.svg$/);
  await expect(summaryChips.nth(1)).toHaveText("13 noites");
  await expect(page.locator(".emergency-contact-card__icon").first()).toHaveAttribute("src", /shield-alert\.svg$/);
  await expect(summaryChips.nth(2)).toHaveText("4 hospedagens");
  await expect(page.locator(".emergency-contact-card__icon").first()).toHaveAttribute("src", /shield-alert\.svg$/);
  await expect(summaryChips.nth(3)).toContainText("R$ 37.453–54.063 · 2 pessoas");
  await expect(page.locator(".emergency-contact-card__icon").first()).toHaveAttribute("src", /shield-alert\.svg$/);
  await expect(page.locator(".trip-summary-chips .atlas-chip__label")).toHaveCount(0);
  await expect(page.locator(".trip-hero .trip-fact, .trip-hero .financial-indicator, .trip-hero .trip-facts")).toHaveCount(0);
  await expect(page.locator(".trip-summary-chips").locator("xpath=..")).not.toHaveClass(/trip-facts/);
  await expect(page.locator("[data-tab-trigger]")).toHaveCount(4);
  // Every city-base panel must render its city context exactly once.
  for (const panelId of ["city-base-panel-cairo-gize", "city-base-panel-aswan", "city-base-panel-luxor"]) {
    const panel = page.locator(`#${panelId}`);
    await expect(panel.locator(".city-editorial-context")).toHaveCount(1);
    await expect(panel.locator('[data-testid="editorial-group-CityEditorial"] > .catalog-heading h2')).toHaveText("Sobre a cidade");
  }
  await page.getByRole("tab", { name: "Aswan", exact: true }).click();
  await expect(page.locator("#city-base-panel-aswan")).toBeVisible();
  await expect(page.locator("#city-base-panel-aswan .city-editorial-context")).toContainText("Núbia");
  await expect(page.getByTestId("editorial-group-CityEditorial")).toHaveCount(3);
  await expect(page.locator(".editorial-group-CityEditorial .editorial-group-CityEditorial")).toHaveCount(0);
  await expect(page.locator("#city-base-panel-aswan .city-editorial-context")).toHaveCount(1);
  await expect(page.locator("#city-base-panel-aswan").getByRole("heading", { name: "Sobre a cidade", exact: true })).toHaveCount(1);
  await expect(page.locator("#city-base-panel-aswan .city-editorial-context").locator("p")).toHaveCount(1);
  await expect(page.locator("#city-base-panel-cairo-gize")).toBeHidden();
  await page.getByRole("tab", { name: "Luxor", exact: true }).click();
  await expect(page.locator("#city-base-panel-luxor")).toBeVisible();
  await expect(page.locator("#city-base-panel-luxor .city-editorial-context")).toContainText("antiga Tebas");
  await expect(page.locator("#city-base-panel-luxor .city-editorial-context")).toHaveCount(1);
  await expect(page.locator("#city-base-panel-luxor .city-editorial-context").locator("p")).toHaveCount(1);
  await page.getByRole("tab", { name: "Cairo/Gizé" }).click();
  await expect(page.locator(".trip-map")).toBeVisible();
  await expect(page.getByTestId("editorial-card-AttractionEditorial").filter({ hasText: "Abu Simbel" })).toHaveCount(1);
  const routeCarousel = page.locator(".intercity-route-carousel");
  const routeTrack = page.getByTestId("intercity-route");
  const routeBaseCards = routeTrack.locator(".trip-base");
  await expect(routeCarousel).toBeVisible();
  await expect(routeTrack).toHaveAttribute("role", "region");
  await expect(routeTrack).toHaveAttribute("aria-roledescription", "carrossel");
  await expect(routeTrack).toHaveAttribute("tabindex", "0");
  await expect(page.locator(".intercity-route-panel")).toHaveCount(0);
  await expect(routeBaseCards).toHaveCount(5);
  await expect(routeBaseCards.locator("h3")).toHaveText(["Cairo/Gizé", "Aswan", "Aswan → Luxor", "Luxor", "Cairo"]);
  const circuitRouteCard = routeTrack.locator('.trip-base[data-route-item="circuit"]');
  await expect(circuitRouteCard).toHaveCount(1);
  await expect(circuitRouteCard).toContainText("Circuito itinerante");
  const routeHeaderImages = routeTrack.locator(".trip-base__media img");
  await expect(routeHeaderImages).toHaveCount(5);
  await expect(routeHeaderImages.nth(0)).toHaveAttribute("alt", /Pirâmides de Gizé/);
  await expect(routeHeaderImages.nth(1)).toHaveAttribute("alt", /Templo de Philae/);
  await expect(routeHeaderImages.nth(2)).toHaveAttribute("alt", /Templo de Hórus em Edfu/);
  await expect(routeHeaderImages.nth(3)).toHaveAttribute("alt", /Templo de Luxor/);
  await expect(routeHeaderImages.nth(4)).toHaveAttribute("alt", /Pirâmides de Gizé/);
  await expect(routeTrack.locator(".trip-base__media figcaption a")).toHaveCount(5);
  await expect(routeHeaderImages.first()).toHaveCSS("aspect-ratio", "16 / 5");
  await expect(routeTrack.getByTestId("route-transfer-caption")).toHaveCount(3);
  await expect(routeTrack.locator(".trip-base > p")).toHaveCount(0);
  await expect(routeCarousel.locator(".trip-route-stage")).toHaveCount(0);
  await expect(routeCarousel.locator(".horizontal-carousel-controls")).toHaveCount(1);
  await expect(routeTrack).toHaveAttribute("aria-roledescription", "carrossel");

  // City narrative remains in each base panel, never in the geographic route cards.
  await expect(page.locator("#city-base-panel-cairo-gize .trip-city-chapter__copy > p")).toContainText("Entre as pirâmides de Gizé");
  await expect(page.locator("#city-base-panel-aswan .trip-city-chapter__copy > p")).toContainText("Às margens do Nilo");
  await expect(page.locator("#city-base-panel-luxor .trip-city-chapter__copy > p")).toContainText("Luxor reúne");

  const routeTransfers = routeTrack.getByTestId("route-transfer-caption");
  const routeCards = routeTrack.locator("[data-route-item]");
  await expect(routeCards.locator(".trip-base__icon")).toHaveCount(0);
  await expect(routeCards.nth(0).locator(".trip-base__topline .trip-base__nights")).toHaveText("5 noites");
  await expect(routeCards.nth(1).locator(".trip-base__topline .trip-base__nights")).toHaveText("4 noites");
  await expect(routeCards.nth(2).locator(".trip-base__topline .trip-base__nights")).toHaveText("Circuito itinerante");
  await expect(routeCards.nth(3).locator(".trip-base__topline .trip-base__nights")).toHaveText("3 noites");
  const cairoAswanRoute = routeTransfers.nth(0);
  await expect(cairoAswanRoute.locator("xpath=ancestor::article").locator(".trip-base__breadcrumb")).toHaveCount(0);
  await expect(cairoAswanRoute).toContainText("Cairo/Gizé → Aswan");
  await expect(cairoAswanRoute.locator(".trip-base__transfer-icon")).toContainText("✈️");
  await expect(cairoAswanRoute).toContainText("Duração do voo");
  await expect(cairoAswanRoute).toContainText("1 h 25 min");
  await expect(cairoAswanRoute).toContainText("Distância aérea");
  await expect(cairoAswanRoute).toContainText("700 km");
  await expect(cairoAswanRoute).not.toContainText(/Sugestão|Reconfirmar antes da viagem/i);

  const aswanLuxorRoute = routeTransfers.nth(1);
  await expect(aswanLuxorRoute.locator("xpath=ancestor::article")).toHaveAttribute("data-route-item", "circuit");
  await expect(aswanLuxorRoute.locator("xpath=ancestor::article").locator("h3")).toHaveText("Aswan → Luxor");
  const aswanLuxorCard = aswanLuxorRoute.locator("xpath=ancestor::article");
  await expect(aswanLuxorCard.locator(".trip-base__breadcrumb")).toHaveText("Aswan → Kom Ombo → Edfu → Luxor");
  await expect(aswanLuxorCard.locator(".trip-base__breadcrumb")).toBeVisible();
  await expect(aswanLuxorCard.locator(".trip-base__breadcrumb")).toHaveCSS("border-top-style", "solid");
  await expect(aswanLuxorCard).toHaveAttribute("data-route-item", "circuit");

  await expect(aswanLuxorRoute).toContainText("Transfer privado rodoviário");
  await expect(aswanLuxorRoute).toContainText("Duração do percurso");
  await expect(aswanLuxorRoute).toContainText("8–10 h (com visitas)");
  await expect(aswanLuxorRoute).toContainText("Distância rodoviária");
  await expect(aswanLuxorRoute).toContainText("230 km");
  await expect(aswanLuxorRoute).not.toContainText("Tempo de condução");
  await expect(aswanLuxorRoute).not.toContainText("4 h");
  await expect(aswanLuxorRoute).not.toContainText("Kom Ombo · Edfu");
  await expect(aswanLuxorRoute).not.toContainText(/Sugestão|Reconfirmar antes da viagem|última entrada/i);

  const luxorCairoRoute = routeTransfers.nth(2);
  await expect(luxorCairoRoute).toContainText("Luxor → Cairo");
  await expect(luxorCairoRoute.locator(".trip-base__transfer-icon")).toHaveCount(1);
  await expect(luxorCairoRoute).toContainText("Duração do voo");
  await expect(luxorCairoRoute).toContainText("1 h 10 min");
  await expect(luxorCairoRoute).toContainText("Distância aérea");
  await expect(luxorCairoRoute).toContainText("515 km");
  await expect(luxorCairoRoute).not.toContainText(/Sugestão|Reconfirmar antes da viagem/i);

  await expect(page.getByRole("heading", { name: "Deslocamento entre etapas", exact: true })).toBeVisible();
  await expect(page.getByText("Deslocamento contínuo", { exact: true })).toHaveCount(0);
  const stageBounds = await routeCarousel.boundingBox();
  expect(stageBounds).not.toBeNull();
  expect(stageBounds!.width).toBeGreaterThan(0);
  await expect(routeTrack).toHaveCSS("overflow-x", "auto");
  const routeScrollMetrics = () =>
    routeTrack.evaluate((element) => ({
      left: element.scrollLeft,
      max: element.scrollWidth - element.clientWidth,
    }));
  const initialScroll = await routeScrollMetrics();
  expect(initialScroll.max).toBeGreaterThan(0);
  const nextRouteButton = routeCarousel.getByRole("button", { name: "Próxima etapa" });
  const previousRouteButton = routeCarousel.getByRole("button", { name: "Etapa anterior" });
  await expect(previousRouteButton).toBeDisabled();
  await expect(nextRouteButton).toBeEnabled();
  await nextRouteButton.click();
  await expect.poll(async () => (await routeScrollMetrics()).left).toBeGreaterThan(0);
  await expect(previousRouteButton).toBeEnabled();
  await previousRouteButton.click();
  await expect.poll(async () => (await routeScrollMetrics()).left).toBeLessThanOrEqual(1);
  await expect(previousRouteButton).toBeDisabled();

  const transportExecution = page.getByTestId("transport-execution");
  await expect(transportExecution.getByRole("heading", { name: "Transportes", level: 3 })).toBeVisible();
  const summary = page.getByTestId("transport-summary");
  await expect(summary).toContainText("Recife (REC)");
  await expect(summary).toContainText("Cairo (CAI)");
  await expect(summary).toContainText("Aswan");
  await expect(summary).toContainText("Luxor");
  const flights = page.getByTestId("international-flights");
  await expect(flights.getByRole("heading", { name: "Voos internacionais", level: 4 })).toBeVisible();
  await expect(flights.locator('[data-flight-direction="outbound"]')).toContainText("REC → MAD → CAI");
  await expect(flights.locator('[data-flight-direction="outbound"]')).toContainText("Não reservado");
  await expect(flights.locator('[data-flight-direction="return"]')).toContainText("CAI → MAD → REC");
  await expect(flights).toContainText("reconfirmar");
  const intercityTransport = page.getByTestId("intercity-transport");
  await expect(intercityTransport.getByRole("heading", { name: "Deslocamentos entre cidades-base", level: 4 })).toBeVisible();
  const intercityCards = intercityTransport.getByTestId("intercity-transport-card");
  await expect(intercityCards).toHaveCount(3);
  const cairoAswan = intercityCards.filter({ hasText: "Cairo/Gizé → Aswan" });
  await expect(cairoAswan).toContainText("Trem noturno");
  await expect(cairoAswan).toContainText("SuperJet");
  await expect(cairoAswan).toContainText("Air Cairo");
  await expect(cairoAswan).toContainText("Não reservado");
  const aswanLuxor = intercityCards.filter({ hasText: "Aswan → Luxor" });
  await expect(aswanLuxor).toContainText("Trem diurno");
  await expect(aswanLuxor).toContainText("Kom Ombo");
  await expect(aswanLuxor).toContainText("Edfu");
  await expect(aswanLuxor).toContainText("Cruzeiro pelo Nilo");
  await expect(aswanLuxor).toContainText("reconfirmar");
  const luxorCairo = intercityCards.filter({ hasText: "Luxor → Cairo" });
  await expect(luxorCairo).toContainText("SuperJet");
  await expect(luxorCairo).toContainText("9h10–9h40");
  await expect(luxorCairo).toContainText("Porta a porta");

  const routeLayout = await routeTrack.evaluate((element) => ({
    direction: getComputedStyle(element).flexDirection,
    alignment: getComputedStyle(element).alignItems,
    cards: Array.from(element.children).map((card) => ({
      item: card.getAttribute("data-route-item"),
      hasTransfer: Boolean(card.querySelector(".trip-base__transfer")),
    })),
  }));
  expect(routeLayout.direction).toBe("row");
  expect(routeLayout.alignment).toBe("stretch");
  expect(routeLayout.cards).toEqual([
    { item: "base", hasTransfer: false },
    { item: "base", hasTransfer: true },
    { item: "circuit", hasTransfer: true },
    { item: "base", hasTransfer: false },
    { item: "connection", hasTransfer: true },
  ]);
  await expect(page.locator(".food-card")).toHaveCount(6);
  await expect(page.locator(".restaurant-card")).toHaveCount(3);
  await expect(page.locator(".stay-card")).toHaveCount(10);
  const stayCard = (title: string) =>
    page.locator(".stay-card").filter({
      has: page.locator(".stay-card__title").getByText(title, { exact: true }),
    });
  const stayTitles = (await page.locator(".stay-card__title").allTextContents()).map((title) =>
    title.replace(/\s+/g, " ").trim(),
  );
  expect(stayTitles).toHaveLength(10);
  expect(stayTitles.sort()).toEqual(
    [
      "Steigenberger El Tahrir — Cairo inicial",
      "Hapi Hotel — Aswan",
      "Basma Hotel Aswan",
      "Aracan Eatabe Luxor Hotel",
      "Iberotel Luxor Hotel",
      "Steigenberger El Tahrir — Cairo final",
      "Tahrir Plaza Suites",
      "Grand City Palace Hotel",
      "Aswan Plaza Corniche Hotel",
      "Obelisk Nile Hotel",
    ].sort(),
  );
  await expect(stayCard("Hapi Hotel — Aswan")).toContainText("Alternativa econômica e central");
  await expect(stayCard("Basma Hotel Aswan")).toContainText("Alternativa de conforto e paisagem");
  await expect(stayCard("Aracan Eatabe Luxor Hotel")).toContainText("forte adequação territorial");
  await expect(stayCard("Steigenberger El Tahrir — Cairo inicial").locator(".stay-card__area")).toHaveText("Tahrir / Downtown");
  await expect(stayCard("Obelisk Nile Hotel").locator(".stay-card__area")).toHaveText("Corniche El Nile · Aswan, Egito");
  await expect(stayCard("Hapi Hotel — Aswan").locator(".stay-card__area")).toHaveText("Centro de Aswan");
  await expect(stayCard("Basma Hotel Aswan").locator(".stay-card__area")).toHaveText("Sul do centro / Museu Núbio");
  await expect(stayCard("Aracan Eatabe Luxor Hotel").locator(".stay-card__area")).toHaveText("Centro da margem leste / Corniche central");
  await expect(stayCard("Iberotel Luxor Hotel").locator(".stay-card__area")).toHaveText("Corniche do Nilo / margem leste");
  await expect(stayCard("Tahrir Plaza Suites").locator(".stay-card__area")).toHaveText("Tahrir / Downtown");
  await expect(stayCard("Grand City Palace Hotel").locator(".stay-card__area")).toHaveText("Abdeen / Downtown");
  await expect(stayCard("Aswan Plaza Corniche Hotel").locator(".stay-card__area")).toHaveText("Corniche El Nile · Aswan, Egito");
  const stayAreaTexts = await page.locator(".stay-card__area").allTextContents();
  expect(stayAreaTexts.every((area) => !area.includes("Localização não informada"))).toBe(true);

  await expect(page.getByTestId("editorial-card-AttractionEditorial")).toHaveCount(13);
  await expect(page.getByTestId("editorial-card-FoodEditorial")).toHaveCount(6);
  const foodCarouselCards = page.locator(".food-carousel__track > .food-card--dish");
  await expect(foodCarouselCards).toHaveCount(6);
  const secondFoodCardLayout = await foodCarouselCards.nth(1).evaluate((card) => {
    const figure = card.querySelector<HTMLElement>(":scope > .food-card__photo");
    const image = figure?.querySelector<HTMLImageElement>("img");
    const header = card.querySelector<HTMLElement>(":scope > .food-card__body > .food-card__header");
    if (!figure || !image || !header) return null;
    const imageRect = image.getBoundingClientRect();
    const figureRect = figure.getBoundingClientRect();
    const headerRect = header.getBoundingClientRect();
    return {
      imageHeight: imageRect.height,
      expectedImageHeight: imageRect.width * 9 / 16,
      gap: headerRect.top - figureRect.bottom,
    };
  });
  expect(secondFoodCardLayout).not.toBeNull();
  expect(Math.abs(secondFoodCardLayout!.imageHeight - secondFoodCardLayout!.expectedImageHeight)).toBeLessThanOrEqual(2);
  expect(secondFoodCardLayout!.gap).toBeGreaterThanOrEqual(0);
  expect(secondFoodCardLayout!.gap).toBeLessThanOrEqual(24);
  const foodImageAttribution = page.getByTestId("editorial-card-FoodEditorial").first().getByTestId("food-image-attribution");
  await expect(foodImageAttribution).toBeVisible();
  await expect(foodImageAttribution).toContainText("Basma");
  await expect(foodImageAttribution).toContainText("CC BY-SA 4.0");
  const attributionBounds = await foodImageAttribution.boundingBox();
  const foodFigureBounds = await page.getByTestId("editorial-card-FoodEditorial").first().locator("figure").boundingBox();
  expect(attributionBounds).not.toBeNull();
  expect(foodFigureBounds).not.toBeNull();
  expect(attributionBounds!.y + attributionBounds!.height).toBeLessThanOrEqual(foodFigureBounds!.y + foodFigureBounds!.height + 1);
  await expect(foodImageAttribution.getByRole("link", { name: "Fonte e licença" })).toBeVisible();
  await expect(foodImageAttribution.getByRole("link", { name: "Fonte e licença" })).toHaveAttribute("href", /commons\.wikimedia\.org\/wiki\/File:/);
  await expect(page.getByTestId("editorial-card-RestaurantEditorial")).toHaveCount(3);
  const firstRestaurantCard = page.getByTestId("editorial-card-RestaurantEditorial").first();
  await firstRestaurantCard.locator(".restaurant-card__more").evaluate((element) => { (element as HTMLDetailsElement).open = true; });
  const restaurantDetailGap = await firstRestaurantCard.locator(".restaurant-card__details").evaluate((element) => getComputedStyle(element).rowGap);
  expect(parseFloat(restaurantDetailGap)).toBeGreaterThanOrEqual(16);
  await expect(page.getByTestId("editorial-card-StayEditorial")).toHaveCount(10);
  await expect(page.getByTestId("excursion-overview")).toBeVisible();
  await expect(page.getByTestId("excursion-overview-card")).toHaveCount(3);
  await expect(page.getByTestId("excursion-overview-card").nth(0)).toContainText("Cairo/Gizé → Saqqara e Mênfis → Cairo/Gizé");
  await expect(page.getByTestId("excursion-overview-card").nth(0)).toContainText("Roteiro principal");
  await expect(page.getByTestId("excursion-overview-card").nth(1)).toContainText("Extensão opcional");
  await expect(page.getByTestId("excursion-overview-card").nth(2)).toContainText("Sugestão");
  await expect(page.getByTestId("excursion-overview-card").nth(2)).toContainText("Bate-volta opcional para o Templo de Hathor");
  await expect(page.getByTestId("excursion-card")).toHaveCount(3);
  await expect(page.locator("#city-base-panel-cairo-gize").getByTestId("excursion-card")).toHaveCount(1);
  await expect(page.locator("#city-base-panel-aswan").getByTestId("excursion-card")).toHaveCount(1);
  await expect(page.locator("#city-base-panel-luxor").getByTestId("excursion-card")).toHaveCount(1);
  const overview = page.getByTestId("excursion-overview");
  const map = page.locator(".trip-map");
  expect(await map.evaluate((node) => node.compareDocumentPosition(document.querySelector('[data-testid="excursion-overview"]')!) & Node.DOCUMENT_POSITION_FOLLOWING)).toBeTruthy();
  expect(await overview.evaluate((node) => node.compareDocumentPosition(document.querySelector("#bases-title")!) & Node.DOCUMENT_POSITION_FOLLOWING)).toBeTruthy();
  await expect(page.getByTestId("day-card")).toHaveCount(16);
  await expect(page.locator(".daily-timeline__entry:not(:has(p))")).toHaveCount(0);
  await expect(page.locator(".daily-timeline__entry-label").filter({ hasText: "Atração" })).toHaveCount(0);
  await expect(page.locator(".daily-timeline__entry-label").filter({ hasText: "Sugestão" })).toHaveCount(0);
  await expect(page.locator(".daily-timeline__entry-label").filter({ hasText: /Aéreo|Ônibus|Transporte|Excursão/ })).toHaveCount(0);
  await expect(page.locator(".daily-timeline__mobility-legend").filter({ hasText: /Voo aéreo.*Cairo\/Gizé.*Aswan/ })).toBeVisible();
  await expect(page.locator(".daily-timeline__mobility-legend").filter({ hasText: /Excursão de ônibus.*Abu Simbel/ })).toBeVisible();
  await expect(page.locator(".daily-timeline__mobility-legend").filter({ hasText: /^\s*🚐\s*Aeroporto → hospedagem/i })).toBeVisible();
  for (const dayNumber of [7, 9, 14]) {
    const day = page.getByTestId("day-card").nth(dayNumber - 1);
    await expect(day.locator(".daily-timeline__mobility-legend")).toHaveCount(1);
    await expect(day.locator(".daily-timeline__entry-label").filter({ hasText: /Aéreo|Ônibus|Excursão|Transporte/ })).toHaveCount(0);
  }
  await expect(page.locator(".daily-timeline__mobility-legend").first()).toHaveCSS("font-size", "16px");
  const timeline = page.locator(".daily-timeline");
  await expect(timeline).toHaveAttribute("aria-label", "Calendário diário da viagem");
  const timelineWidth = await timeline.evaluate((element) => ({
    width: element.getBoundingClientRect().width,
    maxWidth: getComputedStyle(element).maxWidth,
  }));
  expect(timelineWidth.maxWidth).toBe("none");
  expect(timelineWidth.width).toBeGreaterThan(900);
  await expect(page.locator(".daily-timeline__card")).toHaveCount(16);
  await expect(page.locator(".daily-timeline__logistics").first()).not.toContainText("Base:");
  await expect(page.locator(".daily-timeline__logistics").first()).not.toContainText("Noite em:");
  await expect(page.locator(".daily-timeline__overnight").filter({ hasText: "Cairo/Gizé" }).first()).toBeVisible();
  await expect(page.locator(".daily-timeline__overnight").filter({ hasText: "Aswan" }).first()).toBeVisible();
  await expect(page.locator(".daily-timeline__overnight").filter({ hasText: "Luxor" }).first()).toBeVisible();
  await expect(page.locator(".daily-timeline__overnight").first()).toContainText("Cairo/Gizé");
  await expect(page.locator(".daily-timeline__card").first()).not.toHaveCSS("background-color", "rgb(245, 243, 237)");

  await expect(page.getByRole("heading", { name: "Deslocamento entre etapas", exact: true })).toBeVisible();
  const mapToTransfers = await page.locator(".trip-map").evaluate((map) => map.parentElement?.parentElement?.innerText ?? "");
  expect(mapToTransfers.indexOf("Percurso e mapa")).toBeLessThan(mapToTransfers.indexOf("Deslocamento entre etapas"));
  await expect(page.getByRole("heading", { name: "Cidades-base e circuito", exact: true })).toBeVisible();
  const templateOrder = await page.locator("[data-template-section]").evaluateAll((nodes) => nodes.map((node) => node.getAttribute("data-template-section")));
  expect(templateOrder).toEqual(["opening", "route", "groups", "seasonality", "transversal", "execution", "budget", "preparation", "sources", "diagnostics"]);
  await expect(page.locator('[data-template-section="route"] .trip-map')).toHaveCount(1);
  await expect(page.locator('[data-template-section="groups"] [data-tabs="city-navigation"]')).toHaveCount(1);
  await expect(page.locator('[data-template-section="execution"] .daily-timeline')).toHaveCount(1);
  await expect(page.locator('[data-template-section="budget"] [data-testid="trip-budget-summary"]')).toHaveCount(1);
  await expect(page.locator('[data-template-section="preparation"] [data-testid="emergency-contacts"]')).toHaveCount(1);
  await expect(page.locator('[data-template-section="diagnostics"] > *')).toHaveCount(0);
  const renderedSectionOrder = await page.locator("main[data-testid='egypt-preview'] > [data-template-section]").evaluateAll((nodes) =>
    nodes.filter((node) => node.children.length > 0).map((node) => node.getAttribute("data-template-section"))
  );
  expect(renderedSectionOrder.indexOf("route")).toBeLessThan(renderedSectionOrder.indexOf("groups"));
  expect(renderedSectionOrder.indexOf("route")).toBeLessThan(renderedSectionOrder.indexOf("groups"));
  expect(renderedSectionOrder.indexOf("groups")).toBeLessThan(renderedSectionOrder.indexOf("execution"));
  expect(renderedSectionOrder.indexOf("execution")).toBeLessThan(renderedSectionOrder.indexOf("budget"));
  await expect(page.getByRole("heading", { name: "Execução detalhada" })).toBeVisible();
  const executionHeading = page.getByRole("heading", { name: "Execução detalhada" });
  const executionSection = executionHeading.locator("xpath=ancestor::section[1]");
  const executionSubtitle = executionSection.locator(".catalog-heading p");
  await expect(executionSubtitle).toHaveCSS("max-width", "none");
  await expect(executionSubtitle).toHaveCSS("text-wrap", "pretty");
  const firstDay = page.getByTestId("day-card").first();
  await expect(firstDay.locator(".daily-timeline__summary")).toContainText("Data operacional de referência");
  await expect(firstDay.locator(".daily-timeline__summary")).not.toContainText(/voo internacional/i);
  await expect(firstDay.locator(".daily-timeline__entry p").filter({ hasText: "Saída de Recife (REC)" })).toHaveCount(0);
  await expect(firstDay.locator(".daily-timeline__mobility-legend")).toContainText(/voo internacional/i);
  await expect(firstDay.locator(".daily-timeline__entry-label")).toHaveCount(0);

  const cairoAswanDay = page.getByTestId("day-card").nth(6);
  await expect(cairoAswanDay.locator(".daily-timeline__summary")).toContainText("Chegada à hospedagem e check-in");
  await expect(cairoAswanDay.locator(".daily-timeline__summary")).not.toContainText(/voo doméstico|transfer/i);
  const aswanLuxorDay = page.getByTestId("day-card").nth(10);
  await expect(aswanLuxorDay.locator(".daily-timeline__summary")).toContainText("Transfer privado rodoviário preferido no planejamento");
  await expect(aswanLuxorDay.locator(".daily-timeline__summary")).toContainText("Kom Ombo e Edfu");
  await expect(aswanLuxorDay.locator(".daily-timeline__summary")).toContainText("8–10 horas incluindo visitas");
  await expect(aswanLuxorDay.locator(".daily-timeline__summary")).not.toContainText(/trem|reservado|contratado/i);
  const luxorCairoDay = page.getByTestId("day-card").nth(13);
  await expect(luxorCairoDay.locator(".daily-timeline__summary")).toContainText("Chegada, transfer e check-in");
  await expect(luxorCairoDay.locator(".daily-timeline__summary")).not.toContainText(/voo doméstico/i);
  const returnDay = page.getByTestId("day-card").nth(14);
  await expect(returnDay.locator(".daily-timeline__summary")).not.toContainText(/voo internacional de retorno/i);
  await expect(returnDay.locator(".daily-timeline__mobility-legend")).toContainText(/voo internacional/i);
  await expect(page.getByRole("heading", { name: "Orçamento", exact: true })).toBeVisible();
  const cityNames = await page.locator("#city-base-panel-cairo-gize .trip-city-chapter h3, #city-base-panel-aswan .trip-city-chapter h3, #city-base-panel-luxor .trip-city-chapter h3").allTextContents();
  expect(cityNames).toHaveLength(3);
  expect(new Set(cityNames.map((name) => name.trim())).size).toBe(3);
  expect(cityNames.every((name) => name.trim().length > 0)).toBe(true);
  await expect(page.locator(".city-editorial-context p")).toHaveCount(3);
  await expect(page.locator('[data-template-section="budget"] [data-testid="trip-budget-summary"]')).toHaveCount(1);
  const budgetSummary = page.getByTestId("trip-budget-summary");
  await expect(budgetSummary).toHaveAttribute("data-budget-status", "complete");
  await expect(page.getByTestId("trip-budget-summary-total")).toContainText("37.453");
  await expect(budgetSummary).toContainText("Orçamento · 2 pessoas · estimativa consolidada");
  await expect(page.getByTestId("budget-category-summary")).toHaveCount(9);
  await expect(page.locator('[data-budget-category="attractions"]')).toContainText("1.959");
  await expect(page.locator('[data-budget-category="visas"]')).toContainText("339");
  await expect(page.locator('[data-budget-category="international_airfare"]')).toContainText("14.000");
  await expect(page.locator('[data-budget-category="accommodation"]')).toContainText("5.900");
  await expect(page.locator('[data-budget-category="internal_transport"]')).toContainText("4.500");


  await expect(page.getByRole("heading", { name: "Atrações e experiências" }).first()).toBeVisible();
  await expect(page.locator(".editorial-card, .site-shell, .topbar")).toHaveCount(0);

  const bodyText = await page.locator("body").innerText();
  expect(bodyText).not.toContain("PUBLIC:START");
  expect(bodyText).not.toContain("INTERNAL:START");
  expect(bodyText).not.toContain("{% include");
  expect(bodyText).not.toContain("{% capture");

  await page.screenshot({ path: "test-results/egypt-desktop.png", fullPage: true });
});

test("remains usable on a narrow mobile viewport without horizontal overflow", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("egito/");
  const mobileAttraction = page.getByTestId("editorial-card-AttractionEditorial").first();
  const mobileSpacing = await mobileAttraction.evaluate((card) => {
    const image = card.querySelector(":scope > .experience-card__photo")!;
    const header = card.querySelector(":scope > .experience-card__header")!;
    const cardStyle = getComputedStyle(card);
    return {
      gap: header.getBoundingClientRect().top - image.getBoundingClientRect().bottom,
      marginTop: Number.parseFloat(getComputedStyle(header).marginTop),
      expectedMarginTop:
        Number.parseFloat(getComputedStyle(header).getPropertyValue("--ds-semantic-space-md")) *
        Number.parseFloat(getComputedStyle(document.documentElement).fontSize),
      paddingTop: Number.parseFloat(cardStyle.paddingTop),
      imageOffsetTop: image.getBoundingClientRect().top - card.getBoundingClientRect().top,
    };
  });
  expect(mobileSpacing.marginTop).toBe(mobileSpacing.expectedMarginTop);
  expect(mobileSpacing.paddingTop).toBe(0);
  expect(mobileSpacing.imageOffsetTop).toBeLessThanOrEqual(1);
  expect(mobileSpacing.gap).toBe(mobileSpacing.expectedMarginTop);
  const list = mobileAttraction.locator(".experience-card__detail ul").first();
  if (await list.count()) {
    const alignment = await list.evaluate((element) => {
      const first = element.querySelector("li")!;
      const second = element.querySelectorAll("li")[1];
      const firstRect = first.getBoundingClientRect();
      const secondRect = second?.getBoundingClientRect();
      const style = getComputedStyle(element);
      const itemStyle = getComputedStyle(first);
      return {
        paddingStart: Number.parseFloat(style.paddingInlineStart),
        itemPaddingStart: Number.parseFloat(itemStyle.paddingInlineStart),
        marker: style.listStyleType,
        direction: style.direction,
        firstLeft: firstRect.left,
        secondLeft: secondRect?.left ?? null,
      };
    });
    expect(alignment.paddingStart).toBeGreaterThan(0);
    expect(alignment.itemPaddingStart).toBeGreaterThanOrEqual(0);
    expect(alignment.marker).not.toBe("none");
    if (alignment.secondLeft !== null) expect(Math.abs(alignment.firstLeft - alignment.secondLeft)).toBeLessThanOrEqual(1);
  }

  await expect(page.getByRole("heading", { name: "Egito", level: 1 })).toBeVisible();
  await expect(page.getByTestId("day-card")).toHaveCount(16);
  await expect(page.locator(".trip-summary-chips .atlas-chip")).toHaveCount(4);
  const mobileGalleryColumns = await page.locator(".trip-gallery").evaluate((gallery) =>
    getComputedStyle(gallery).gridTemplateColumns.split(" ").length,
  );
  expect(mobileGalleryColumns).toBe(1);
  const regionViewport = page.locator('#city-base-panel-cairo-gize [data-testid="region-carousel"]');
  const regionCardWidth = await regionViewport.locator(".astro-region-card").first().evaluate((card) => card.getBoundingClientRect().width);
  const regionViewportWidth = await regionViewport.evaluate((element) => element.clientWidth);
  expect(regionCardWidth).toBeLessThan(regionViewportWidth);
  expect(regionCardWidth).toBeGreaterThan(regionViewportWidth * 0.8);
  const mobileTransportRows = page.locator("#city-base-panel-cairo-gize .astro-transport-comparison__table tbody tr");
  await expect(mobileTransportRows).toHaveCount(5);
  await expect(mobileTransportRows.first().locator("td[data-label]")).toHaveCount(5);
  const mobileTransportMode = await mobileTransportRows.first().locator(".astro-transport-comparison__mode").evaluate((cell) => getComputedStyle(cell).display);
  expect(mobileTransportMode).toBe("block");
  const intercityTransportColumns = await page.locator(".intercity-transport__groups").evaluate((groups) =>
    getComputedStyle(groups).gridTemplateColumns.split(" ").length,
  );
  expect(intercityTransportColumns).toBe(1);
  const intercityOptionRails = page.locator(".intercity-transport__groups .astro-transport-comparison__cards--carousel");
  await expect(intercityOptionRails).toHaveCount(3);
  for (const rail of await intercityOptionRails.all()) {
    await expect(rail).toHaveAttribute("tabindex", "0");
  }
  await expect(page.getByTestId("intercity-transport-card")).toHaveCount(3);
  await expect(page.getByTestId("international-flights")).toBeVisible();
  const summaryColumns = await page.locator(".transport-summary__steps").evaluate((list) => getComputedStyle(list).gridTemplateColumns.split(" ").length);
  expect(summaryColumns).toBe(1);
  const flightColumns = await page.locator(".international-flights__grid").evaluate((grid) => getComputedStyle(grid).gridTemplateColumns.split(" ").length);
  expect(flightColumns).toBe(1);
  const dimensions = await page.evaluate(() => ({
    viewport: document.documentElement.clientWidth,
    content: document.documentElement.scrollWidth,
  }));
  const overflowElements = await page.evaluate(() => {
    const viewport = document.documentElement.clientWidth;
    return Array.from(document.querySelectorAll("body *"))
      .map((element) => {
        const rect = element.getBoundingClientRect();
        return {
          tag: element.tagName.toLowerCase(),
          className: typeof element.className === "string" ? element.className : "",
          left: Math.round(rect.left),
          right: Math.round(rect.right),
          width: Math.round(rect.width),
          scrollWidth: element.scrollWidth,
          clientWidth: element.clientWidth,
          text: (element.textContent ?? "").trim().slice(0, 90),
        };
      })
      .filter((element) => element.right > viewport + 1 || element.left < -1)
      .sort((a, b) => b.right - a.right)
      .slice(0, 20);
  });
  await page.screenshot({ path: "test-results/egypt-mobile.png", fullPage: true });
  expect(dimensions.content, JSON.stringify({ dimensions, overflowElements })).toBeLessThanOrEqual(dimensions.viewport);
});

test("presents visa details as a subsection of preparation without metadata panels", async ({ page }) => {
  for (const viewport of [{ width: 1440, height: 1000 }, { width: 390, height: 844 }]) {
    await page.setViewportSize(viewport);
    await page.goto("egito/");

    const preparation = page.locator("[data-template-section='preparation']");
    const preparationHeading = preparation.getByRole("heading", {
      name: "Preparação e informações práticas",
      level: 2,
    });
    const visaCard = preparation.getByTestId("visa-card");
    const visaHeading = visaCard.getByRole("heading", {
      name: "Visto e entrada — Egito",
      level: 3,
    });
    const contactsHeading = preparation.getByRole("heading", {
      name: "Contatos de emergência",
      level: 3,
    });
    await expect(preparationHeading).toBeVisible();
    await expect(visaHeading).toBeVisible();
    await expect(contactsHeading).toBeVisible();

    const metadata = visaCard.getByTestId("visa-metadata");
    await expect(metadata).toContainText("Nacionalidade considerada: Brasileira.");
    await expect(metadata).toContainText("Prazo de processamento:");
    await expect(visaCard).not.toContainText("elegíveis para solicitação eletrônica de e-Visa");

    const metadataStyle = await metadata.evaluate((element) => {
      const style = getComputedStyle(element);
      return {
        backgroundColor: style.backgroundColor,
        borderWidth: style.borderWidth,
        padding: style.padding,
      };
    });
    expect(metadataStyle.backgroundColor).toBe("rgba(0, 0, 0, 0)");
    expect(metadataStyle.borderWidth).toBe("0px");
    expect(metadataStyle.padding).toBe("0px");
  }
});

test("uses two gallery columns at tablet width", async ({ page }) => {
  await page.setViewportSize({ width: 768, height: 1024 });
  await page.goto("egito/");

  const gallery = page.locator(".trip-gallery");
  await expect(gallery).toBeVisible();
  const columns = await gallery.evaluate((element) =>
    getComputedStyle(element).gridTemplateColumns.split(" ").length,
  );
  expect(columns).toBe(2);
});

test("has no WCAG 2.1 A/AA accessibility violations", async ({ page }) => {
  await page.goto("egito/");
  const results = await new AxeBuilder({ page: page as never })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
    .analyze();

  expect(results.violations).toEqual([]);
});

test("day-trip overview links activate the origin tab and scroll to the matching detail card", async ({ page }) => {
  await page.goto("egito/");
  const summary = page.getByTestId("excursion-overview-card").nth(1);
  const link = summary.getByRole("link", { name: "Ver detalhes da excursão" });
  const href = await link.getAttribute("href");
  expect(href).toMatch(/^#day-trip-/);
  const targetId = href!.slice(1);

  await link.click();

  await expect.poll(() => new URL(page.url()).hash).toBe(`#${targetId}`);
  await expect(page.locator("#city-base-panel-aswan")).toBeVisible();
  await expect(page.locator(`[id="${targetId}"]`)).toBeVisible();
  await expect(page.locator(`[id="${targetId}"]`)).toHaveAttribute("data-testid", "excursion-card");
});


test("uses semantic h2 headings without decorative dividers for editorial sections", async ({ page }) => {
  await page.goto("egito/");

  const headings = [
    page.locator("[data-template-section='preparation'] > .trip-preparation__heading .atlas-section-heading"),
    page.locator("[data-testid='region-section'] .atlas-section-heading").first(),
    page.locator("[data-testid='trip-budget-summary'] .atlas-section-heading"),
  ];
  const readHeadingStyle = (element: Element) => {
    const title = element.querySelector("h2")!;
    const style = getComputedStyle(title);
    const wrapper = getComputedStyle(element);
    return {
      tagName: title.tagName,
      fontFamily: style.fontFamily,
      fontSize: style.fontSize,
      fontWeight: style.fontWeight,
      lineHeight: style.lineHeight,
      titleBorder: style.borderBottomWidth,
      wrapperBorder: wrapper.borderBottomWidth,
    };
  };
  const styles = await Promise.all(headings.map((heading) =>
    heading.evaluate(readHeadingStyle),
  ));
  const pageHeadingStyle = await page.locator("h2:not(.atlas-section-heading h2)").first()
    .evaluate((element) => {
      const style = getComputedStyle(element);
      return { fontFamily: style.fontFamily, fontSize: style.fontSize, fontWeight: style.fontWeight, lineHeight: style.lineHeight };
    });

  for (const style of styles) {
    expect(style.tagName).toBe("H2");
    expect(style.fontFamily).toBe(pageHeadingStyle.fontFamily);
    expect(style.fontSize).toBe(pageHeadingStyle.fontSize);
    expect(style.fontWeight).toBe(pageHeadingStyle.fontWeight);
    expect(style.lineHeight).toBe(pageHeadingStyle.lineHeight);
    expect(style.titleBorder).toBe("0px");
    expect(style.wrapperBorder).toBe("0px");
  }
});

test("renders the published culture, etiquette and safety records in preparation", async ({ page }) => {
  await page.goto("egito/");
  const preparation = page.locator('[data-template-section="preparation"]');
  const cultureSafety = preparation.getByTestId("culture-safety");
  const contacts = preparation.getByTestId("emergency-contacts");

  await expect(cultureSafety).toBeVisible();
  await expect(contacts).toBeVisible();
  const sectionHeading = cultureSafety.locator(":scope > .atlas-section-heading");
  await expect(sectionHeading.getByRole("heading", { name: "Cultura, etiqueta e segurança", level: 3 })).toBeVisible();
  await expect(sectionHeading).toContainText("Orientações práticas e alertas contextualizados");
  const topicIcons = cultureSafety.locator(".astro-culture-topic__icon");
  await expect(topicIcons).toHaveCount(3);
  await expect(topicIcons.nth(0)).toHaveAttribute("aria-hidden", "true");
  await expect(topicIcons.nth(0).locator("svg")).toBeVisible();
  await expect(topicIcons.nth(1).locator("svg")).toBeVisible();
  await expect(topicIcons.nth(2).locator("svg")).toBeVisible();
  const ids = await cultureSafety.locator("[data-topic-id]").evaluateAll((nodes) =>
    nodes.map((node) => node.getAttribute("data-topic-id")),
  );
  expect(ids).toEqual([
    "egypt-2027:narrative-block:cultural-context",
    "egypt-2027:narrative-block:etiquette-photography",
    "egypt-2027:narrative-block:personal-security",
  ]);
  await expect(cultureSafety.getByText("Cultura e convivência religiosa")).toBeVisible();
  await expect(cultureSafety.getByText(/Fotografia pessoal não comercial/)).toBeVisible();
  await expect(cultureSafety.getByText(/alto grau de cautela/)).toBeVisible();
  await expect(cultureSafety.locator(".astro-culture-topic__guidance h5")).toHaveCount(3);
  expect(await cultureSafety.locator(".astro-culture-topic__guidance li").count()).toBeGreaterThan(0);
  await expect(cultureSafety.locator(".astro-culture-topic__source h5")).toHaveCount(3);
  await expect(cultureSafety.getByRole("link", { name: /Smartraveller — aviso de viagem/ })).toHaveAttribute(
    "href",
    "https://www.smartraveller.gov.au/destinations/africa/egypt",
  );
  await expect(cultureSafety.locator(".astro-culture-topic__metadata").getByText("28/12/2026")).toHaveCount(3);
  await expect(cultureSafety.locator(".astro-culture-topic__reconfirmation").filter({ hasText: /Reconsultar avisos oficiais imediatamente/ })).toBeVisible();
  const cultureCard = cultureSafety.locator('[data-culture-topic="culture"]');
  const etiquetteCard = cultureSafety.locator('[data-culture-topic="etiquette"]');
  const [cultureBounds, etiquetteBounds] = await Promise.all([cultureCard.boundingBox(), etiquetteCard.boundingBox()]);
  expect(cultureBounds).not.toBeNull();
  expect(etiquetteBounds).not.toBeNull();
  expect(cultureBounds!.height).toBeCloseTo(etiquetteBounds!.height, 0);
  await expect(sectionHeading.locator("p")).toHaveCSS("max-width", "none");
  const sourceList = cultureCard.locator(".astro-culture-topic__source-list");
  await expect(sourceList).toHaveCSS("display", "flex");
  await expect(sourceList).toHaveCSS("flex-wrap", "wrap");
  const safetyCard = cultureSafety.locator('[data-culture-topic="safety"]');
  await expect(safetyCard.getByRole("heading", { name: "Segurança pessoal e contingências", level: 4 })).toBeVisible();
  expect(await safetyCard.evaluate((node) => getComputedStyle(node).gridColumn)).toBe("1 / -1");
  const followsContacts = await cultureSafety.evaluate(
    (node, contact) => Boolean(node.compareDocumentPosition(contact as Node) & Node.DOCUMENT_POSITION_FOLLOWING),
    await contacts.elementHandle(),
  );
  expect(followsContacts).toBe(true);
});

test("adapts culture, etiquette and safety cards to a narrow viewport", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("egito/");
  const section = page.getByTestId("culture-safety");
  const grid = section.locator(".astro-culture-safety__topics");
  await expect(section).toBeVisible();
  const columns = await grid.evaluate((node) => getComputedStyle(node).gridTemplateColumns);
  expect(columns.split(" ").length).toBe(1);
  const safetyCard = section.locator('[data-culture-topic="safety"]');
  const [gridBounds, cardBounds] = await Promise.all([grid.boundingBox(), safetyCard.boundingBox()]);
  expect(gridBounds).not.toBeNull();
  expect(cardBounds).not.toBeNull();
  expect(cardBounds!.width).toBeLessThanOrEqual(gridBounds!.width + 1);
  expect(await section.evaluate((node) => node.scrollWidth <= node.clientWidth)).toBe(true);
});


test("navigates independently between city bases and the Aswan–Luxor itinerary circuit", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto("egito/");

  const tablist = page.getByRole("tablist", { name: "Cidades-base e circuitos do roteiro" });
  await expect(tablist.getByRole("tab")).toHaveCount(4);
  await expect(page.locator("[data-tab-panel][role='tabpanel']")).toHaveCount(4);

  await expect(tablist.getByRole("tab").allTextContents().then((titles) => titles.map((title) => title.replace(/\s+/g, " ").trim()))).resolves.toEqual(["Cairo/Gizé", "Aswan", "Aswan–Luxor via Kom Ombo e Edfu", "Luxor"]);
  await expect(page.locator("[data-tab-panel]").evaluateAll((panels) => panels.map((panel) => panel.getAttribute("data-tab-panel")))).resolves.toEqual(["cairo-gize", "aswan", "aswan-luxor-circuit", "luxor"]);

  const circuitTab = tablist.getByRole("tab", { name: "Aswan–Luxor via Kom Ombo e Edfu", exact: true });
  await expect(circuitTab).toBeVisible();
  await circuitTab.click();

  const circuitPanel = page.getByRole("tabpanel", { name: "Aswan–Luxor via Kom Ombo e Edfu", exact: true });
  await expect(circuitPanel).toBeVisible();
  const circuitHeader = circuitPanel.getByTestId("itinerary-circuit-header");
  await expect(circuitHeader).toContainText("Agrupamento 03 · Circuito itinerante");
  await expect(circuitHeader).toContainText("8–10 h · com visitas");
  await expect(circuitHeader.locator("h3")).toHaveText("Aswan–Luxor via Kom Ombo e Edfu");
  await expect(circuitHeader).toContainText("Percurso rodoviário entre as hospedagens de Aswan e Luxor");
  await expect(circuitHeader.locator(".itinerary-circuit-header__route")).toHaveText(
    "Aswan → Kom Ombo → Edfu → Luxor",
  );
  await expect(circuitHeader).toHaveCSS("background-color", "rgb(81, 65, 106)");
  await expect(circuitPanel.locator(".trip-city-chapter")).toHaveCount(0);
  const baseTitleSize = await page
    .locator("#city-base-panel-aswan .trip-city-chapter h3")
    .evaluate((element) => getComputedStyle(element).fontSize);
  const circuitTitleSize = await circuitHeader
    .locator("h3")
    .evaluate((element) => getComputedStyle(element).fontSize);
  expect(circuitTitleSize).toBe(baseTitleSize);
  const circuitDetails = circuitPanel.getByTestId("itinerary-circuit-details");
  const routeNodes = circuitDetails.getByTestId("circuit-route-path").locator("[data-route-node]");
  await expect(routeNodes).toHaveCount(4);
  await expect(routeNodes.nth(0)).toContainText("Aswan");
  await expect(routeNodes.nth(1)).toContainText("Kom Ombo");
  await expect(routeNodes.nth(2)).toContainText("Edfu");
  await expect(routeNodes.nth(3)).toContainText("Luxor");
  const stops = circuitDetails.getByTestId("circuit-stop");
  await expect(stops).toHaveCount(2);
  const komOmbo = circuitDetails.locator('[data-stop-id="egypt-2027:visit-group:kom-ombo-passage-stop"]');
  await expect(komOmbo).toContainText("Templo duplo de Sobek e Haroeris");
  await expect(komOmbo).toContainText("45–75 min");
  await expect(komOmbo.locator(".experience-card__photo--wide img")).toHaveCount(1);
  await expect(komOmbo).toContainText("EGP 450");
  const edfu = circuitDetails.locator('[data-stop-id="egypt-2027:visit-group:edfu-passage-stop"]');
  await expect(edfu).toContainText("Templo de Hórus");
  await expect(edfu).toContainText("1–1.5 h");
  await expect(edfu.locator(".experience-card__photo--wide img")).toHaveCount(1);
  await expect(edfu).toContainText("EGP 550");
  await expect(edfu).toContainText("Fechamento às 17h");
  const transferDetails = circuitDetails.getByTestId("circuit-transport-card");
  await expect(transferDetails).toContainText("8–10 h");
  await expect(transferDetails).toContainText("Não reservado");
  await expect(transferDetails).toContainText("Retirada na hospedagem em Aswan");
  await expect(transferDetails).toContainText("Desembarque na hospedagem em Luxor");
  await expect(transferDetails).toContainText("A bagagem acompanha os viajantes");
  await expect(transferDetails).toContainText("Ainda não definidos · solicitar cotação");
  await expect(transferDetails).toContainText("Antes de contratar");
  await expect(transferDetails).toContainText("Confirmar veículo, motorista");
  await expect(transferDetails).toContainText("última entrada");
  await expect(circuitDetails.locator(".circuit-transport__sources a")).toHaveCount(7);

  await page.setViewportSize({ width: 390, height: 844 });
  const routeColumns = await circuitDetails.locator(".circuit-route-path__nodes").evaluate(
    (element) => getComputedStyle(element).gridTemplateColumns.split(" ").length,
  );
  const stopColumns = await circuitDetails.locator(".itinerary-circuit__stop-list").evaluate(
    (element) => getComputedStyle(element).gridTemplateColumns.split(" ").length,
  );
  expect(routeColumns).toBe(1);
  expect(stopColumns).toBe(1);
  await expect(stops.nth(0)).toBeVisible();
  await expect(stops.nth(1)).toBeVisible();
  await expect(transferDetails).toBeVisible();
  await expect(circuitHeader).toBeVisible();
  const headerOverflows = await circuitHeader.evaluate(
    (element) => element.scrollWidth > element.clientWidth,
  );
  expect(headerOverflows).toBe(false);

  for (const city of ["Cairo/Gizé", "Aswan", "Luxor"]) {
    const cityTab = tablist.getByRole("tab", { name: city, exact: true });
    await cityTab.click();
    await expect(page.getByRole("tabpanel", { name: city, exact: true })).toBeVisible();
  }

  await expect(page.locator("#city-base-panel-aswan-luxor-circuit")).toHaveCount(1);
  await expect(page.locator("#city-base-panel-aswan-luxor-circuit .city-editorial-context")).toHaveCount(0);
});


test("presents the Aswan–Luxor transfer consistently in circuit and intercity transport views", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto("egito/");

  const routeTransfer = page.getByTestId("intercity-route").getByTestId("route-transfer-caption").nth(1);
  const circuitCard = routeTransfer.locator("xpath=ancestor::article");
  await expect(circuitCard).toHaveAttribute("data-route-item", "circuit");
  await expect(circuitCard.locator("h3")).toHaveText("Aswan → Luxor");
  await expect(circuitCard.locator(".trip-base__breadcrumb")).toHaveText(
    "Aswan → Kom Ombo → Edfu → Luxor",
  );
  await expect(circuitCard.locator(".trip-base__content > p:not(.trip-base__breadcrumb)")).toHaveCount(0);
  await expect(routeTransfer.locator(".trip-base__transfer-label")).toHaveText("Deslocamento");
  const routeTitle = routeTransfer.locator("strong");
  const firstFactLabel = routeTransfer.locator(".trip-base__transfer-facts dt").first();
  const firstFactValue = routeTransfer.locator(".trip-base__transfer-facts dd").first();
  expect(await routeTitle.evaluate((element) => parseFloat(getComputedStyle(element).fontSize))).toBeGreaterThanOrEqual(21);
  expect(await firstFactLabel.evaluate((element) => parseFloat(getComputedStyle(element).fontSize))).toBeGreaterThanOrEqual(16);
  expect(await firstFactValue.evaluate((element) => parseFloat(getComputedStyle(element).fontSize))).toBeGreaterThanOrEqual(18);
  const transferFacts = routeTransfer.locator(".trip-base__transfer-facts > div");
  await expect(transferFacts).toHaveCount(3);
  await expect(transferFacts.nth(0).locator("dt")).toHaveText("Modalidade");
  await expect(transferFacts.nth(0).locator("dd")).toHaveText("Transfer privado rodoviário");
  await expect(transferFacts.nth(1).locator("dt")).toHaveText("Duração do percurso");
  await expect(transferFacts.nth(1).locator("dd")).toHaveText("8–10 h (com visitas)");
  await expect(transferFacts.nth(2).locator("dt")).toHaveText("Distância rodoviária");
  await expect(transferFacts.nth(2).locator("dd")).toHaveText("230 km");

  const assertThreeColumnFactLayout = async () => {
    const layout = await routeTransfer.locator(".trip-base__transfer-facts").evaluate((grid) => {
      const columns = getComputedStyle(grid).gridTemplateColumns.split(" ").length;
      const firstLabel = grid.querySelector("dt")!.getBoundingClientRect();
      const firstValue = grid.querySelector("dd")!.getBoundingClientRect();
      return {
        columns,
        labelBottom: firstLabel.bottom,
        valueTop: firstValue.top,
      };
    });
    expect(layout.columns).toBe(3);
    expect(layout.valueTop).toBeGreaterThanOrEqual(layout.labelBottom);
  };

  const assertTransfersAreAnchoredToCardBottom = async () => {
    const gaps = await page
      .locator(".trip-bases--route--carousel > .trip-base")
      .evaluateAll((cards) =>
        cards.flatMap((card) => {
          const content = card.querySelector<HTMLElement>(".trip-base__content");
          const transfer = card.querySelector<HTMLElement>(".trip-base__transfer");
          if (!content || !transfer) return [];
          return [content.getBoundingClientRect().bottom - transfer.getBoundingClientRect().bottom];
        }),
      );
    expect(gaps.length).toBeGreaterThan(0);
    for (const gap of gaps) expect(gap).toBeGreaterThanOrEqual(20);
    for (const gap of gaps) expect(gap).toBeLessThanOrEqual(28);
  };

  await assertThreeColumnFactLayout();
  await assertTransfersAreAnchoredToCardBottom();
  await page.setViewportSize({ width: 390, height: 844 });
  await assertThreeColumnFactLayout();
  await assertTransfersAreAnchoredToCardBottom();
  await page.setViewportSize({ width: 1440, height: 1000 });

  await expect(routeTransfer).not.toContainText("Paradas");
  await expect(routeTransfer).not.toContainText("Tempo de condução");
  await expect(routeTransfer).not.toContainText("4 h");
  await expect(routeTransfer).not.toContainText("Kom Ombo · Edfu");
  await expect(routeTransfer).not.toContainText(/Sugestão|Reconfirmar antes da viagem|última entrada|a informar|reservado|contratado/i);

  const transportCard = page.getByTestId("intercity-transport").getByTestId("intercity-transport-card").nth(1);
  await expect(transportCard).toHaveAttribute("data-certainty", "estimate");
  await expect(transportCard).toHaveAttribute("data-transport-mode", "transfer");
  await expect(transportCard).toContainText("Aswan");
  await expect(transportCard).toContainText("Luxor");
  await expect(transportCard).toContainText("Kom Ombo");
  await expect(transportCard).toContainText("Edfu");
  await expect(transportCard).toContainText("7–9 h");
  await expect(transportCard).toContainText("Não reservado");
  await expect(transportCard).not.toContainText(/contratado/i);
});

test("shows Dendera as an optional excursion inside Luxor without duplicating its summary", async ({ page }) => {
  await page.goto("egito/");
  await page.getByRole("tab", { name: "Luxor", exact: true }).click();

  const luxorPanel = page.locator("#city-base-panel-luxor");
  await expect(luxorPanel).toBeVisible();

  const denderaDayTrip = luxorPanel
    .getByTestId("excursion-card")
    .filter({ hasText: "Templo de Hathor" });
  await expect(denderaDayTrip).toBeVisible();
  await expect(denderaDayTrip).toContainText("5–6 h porta a porta");
  await expect(denderaDayTrip).toContainText("Transporte: Carro");
  await expect(denderaDayTrip.locator(".excursion-card__summary")).toHaveCount(0);

  const denderaAttraction = denderaDayTrip
    .getByTestId("editorial-card-AttractionEditorial")
    .filter({ hasText: "Templo de Hathor" });
  await expect(denderaAttraction).toBeVisible();
  await expect(denderaAttraction.locator(".experience-card__photo--wide img")).toHaveCount(1);
  await expect(denderaAttraction.locator(".experience-card__gallery img")).toHaveCount(2);
  await expect(denderaAttraction.locator('[data-indicator="hours"] .atlas-indicator__value')).toHaveText("Diariamente · 07h–17h");
  await expect(denderaAttraction.locator('[data-indicator="hours"] .atlas-indicator__note')).toHaveText("Última entrada: 16h");
  await expect(denderaAttraction.locator('[data-indicator="admission"] .atlas-indicator__value')).toHaveText("EGP 300 · geral");
  await expect(denderaAttraction.locator('[data-indicator="admission"] .atlas-indicator__note')).toContainText("Panorama do teto");
  await expect(denderaAttraction.locator('[data-indicator="admission"] .atlas-indicator__note')).toContainText("Catacumbas/serdab");

  await expect(page.getByTestId("excursion-overview-card").filter({ hasText: "Dendera" })).toContainText(
    "Bate-volta opcional para o Templo de Hathor",
  );
});
