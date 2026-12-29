import { expect, test } from "@playwright/test";

test("matches the issue 516 visual pattern for international and intercity transport", async ({ page }) => {
  await page.goto("/trip-planner/preview/egito/");

  const flights = page.getByTestId("international-flights");
  await expect(flights.locator(".international-flights__leg")).toHaveCount(2);
  await expect(flights.locator(".international-flight-option")).toHaveCount(4);
  await expect(flights.locator('[data-flight-direction="outbound"] .international-flight-option__route')).toHaveCount(2);
  await expect(flights.locator('[data-flight-support="arrival-airports"] .international-flights__airport-card')).toHaveCount(2);
  await expect(flights.locator('[data-flight-support="arrival-logistics"] li')).toHaveCount(3);
  await expect(flights.locator('[data-flight-support="return-buffer"] li')).toHaveCount(3);
  await expect(flights.locator(".astro-transport-comparison__table")).toHaveCount(0);
  await expect(flights.locator(".international-flight-option--preferred")).toHaveCount(2);

  const flightSurfaces = await flights.locator(".international-flights__leg").first().evaluate((panel) => {
    const option = panel.querySelector(".international-flight-option") as HTMLElement;
    const resolveToken = (name: string) => {
      const probe = document.createElement("span");
      probe.style.backgroundColor = `var(${name})`;
      panel.append(probe);
      const color = getComputedStyle(probe).backgroundColor;
      probe.remove();
      return color;
    };
    return {
      panel: getComputedStyle(panel).backgroundColor,
      option: getComputedStyle(option).backgroundColor,
      soft: resolveToken("--ds-semantic-color-surface-soft"),
      card: resolveToken("--ds-semantic-color-surface-card"),
    };
  });
  expect(flightSurfaces.panel).toBe(flightSurfaces.soft);
  expect(flightSurfaces.option).toBe(flightSurfaces.card);
  const allFlightCardsUseCardSurface = await flights.locator(".international-flight-option").evaluateAll(
    (cards) => cards.every((card) => getComputedStyle(card).backgroundColor === getComputedStyle(cards[0]).backgroundColor),
  );
  expect(allFlightCardsUseCardSurface).toBe(true);
  expect(flightSurfaces.panel).not.toBe(flightSurfaces.option);

  const flightColumns = await flights.locator(".international-flights__grid").evaluate(
    (element) => getComputedStyle(element).gridTemplateColumns.split(" ").length,
  );
  expect(flightColumns).toBe(2);

  const intercity = page.getByTestId("intercity-transport");
  const routes = intercity.getByTestId("intercity-transport-card");
  await expect(routes).toHaveCount(3);
  await expect(intercity.locator('[data-presentation="cards"]')).toHaveCount(3);
  await expect(intercity.locator(".astro-transport-option-card")).toHaveCount(11);
  await expect(intercity.locator(".astro-transport-comparison__table")).toHaveCount(0);

  const intercitySurfaces = await routes.first().evaluate((panel) => {
    const option = panel.querySelector(".astro-transport-option-card") as HTMLElement;
    const resolveToken = (name: string) => {
      const probe = document.createElement("span");
      probe.style.backgroundColor = `var(${name})`;
      panel.append(probe);
      const color = getComputedStyle(probe).backgroundColor;
      probe.remove();
      return color;
    };
    return {
      panel: getComputedStyle(panel).backgroundColor,
      option: getComputedStyle(option).backgroundColor,
      soft: resolveToken("--ds-semantic-color-surface-soft"),
      card: resolveToken("--ds-semantic-color-surface-card"),
    };
  });
  expect(intercitySurfaces.panel).toBe(intercitySurfaces.soft);
  expect(intercitySurfaces.option).toBe(intercitySurfaces.card);
  const allIntercityCardsUseCardSurface = await intercity.locator(".astro-transport-option-card").evaluateAll(
    (cards) => cards.every((card) => getComputedStyle(card).backgroundColor === getComputedStyle(cards[0]).backgroundColor),
  );
  expect(allIntercityCardsUseCardSurface).toBe(true);
  expect(intercitySurfaces.panel).not.toBe(intercitySurfaces.option);

  const routeColumns = await intercity.locator(".intercity-transport__grid").evaluate(
    (element) => getComputedStyle(element).gridTemplateColumns.split(" ").length,
  );
  expect(routeColumns).toBe(3);

  await page.setViewportSize({ width: 390, height: 844 });
  const mobileFlightColumns = await flights.locator(".international-flights__grid").evaluate(
    (element) => getComputedStyle(element).gridTemplateColumns.split(" ").length,
  );
  const mobileRouteColumns = await intercity.locator(".intercity-transport__grid").evaluate(
    (element) => getComputedStyle(element).gridTemplateColumns.split(" ").length,
  );
  expect(mobileFlightColumns).toBe(1);
  expect(mobileRouteColumns).toBe(1);
  await expect(flights.locator(".international-flight-option").first()).toBeVisible();
  await expect(routes.first().locator(".astro-transport-option-card").first()).toBeVisible();
});
