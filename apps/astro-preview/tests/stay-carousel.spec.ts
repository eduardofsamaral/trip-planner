import { expect, test } from "@playwright/test";

test.describe("StaySection carousel", () => {
  test("renders stay cards in the shared comparison geometry and navigates without clipping a card", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 1000 });
    await page.goto("egito/");

    const section = page.locator("#city-base-panel-cairo-gize [data-testid='stay-section']");
    const viewport = section.getByTestId("stay-carousel");
    const cards = viewport.getByTestId("editorial-card-StayEditorial");
    await expect(cards).toHaveCount(4);
    await expect(cards.first()).toHaveAttribute("data-stay-priority", "recommended");
    const priorities = await cards.evaluateAll((elements) => elements.map((element) => element.getAttribute("data-stay-priority")));
    expect(priorities.every((priority) => ["recommended", "alternative", "less_suitable", "reference", "excluded"].includes(priority ?? ""))).toBe(true);
    await expect(section.getByRole("button", { name: "Hospedagem anterior" })).toBeDisabled();

    const dimensions = await cards.evaluateAll((elements) =>
      elements.map((element) => {
        const bounds = element.getBoundingClientRect();
        return { width: bounds.width, height: bounds.height };
      }),
    );
    expect(dimensions.every((item) => Math.abs(item.width - dimensions[0].width) <= 1)).toBe(true);
    expect(dimensions.every((item) => Math.abs(item.height - dimensions[0].height) <= 1)).toBe(true);

    const contentGaps = await cards.evaluateAll((elements) =>
      elements.map((element) => {
        const summary = element.querySelector(".stay-card__fit");
        const disclosure = element.querySelector(".stay-card__more");
        if (!summary || !disclosure) return Number.POSITIVE_INFINITY;
        return disclosure.getBoundingClientRect().top - summary.getBoundingClientRect().bottom;
      }),
    );
    expect(contentGaps.every((gap) => gap < 48)).toBe(true);

    const next = section.getByRole("button", { name: "Próxima hospedagem" });
    await expect(next).toBeVisible();
    await expect(next).toBeEnabled();
    const viewportBounds = await viewport.boundingBox();
    expect(viewportBounds).not.toBeNull();

    const lastCardIsFullyVisible = async () => {
      const bounds = await cards.last().boundingBox();
      return bounds !== null &&
        bounds.x >= viewportBounds!.x - 1 &&
        bounds.x + bounds.width <= viewportBounds!.x + viewportBounds!.width + 1;
    };

    const waitForScrollToSettle = async () => {
      let previousPosition = Number.NaN;
      let stableSamples = 0;
      await expect.poll(async () => {
        const currentPosition = await viewport.evaluate((element) => element.scrollLeft);
        stableSamples =
          Math.abs(currentPosition - previousPosition) < 1 ? stableSamples + 1 : 0;
        previousPosition = currentPosition;
        return stableSamples;
      }).toBeGreaterThanOrEqual(2);
    };

    for (let step = 0; step < 4 && !(await lastCardIsFullyVisible()); step += 1) {
      const before = await viewport.evaluate((element) => element.scrollLeft);
      await next.click();
      await expect.poll(() => viewport.evaluate((element) => element.scrollLeft)).toBeGreaterThan(before);
      await waitForScrollToSettle();
    }

    expect(await lastCardIsFullyVisible()).toBe(true);
    await expect(next).toBeDisabled();

    const previous = section.getByRole("button", { name: "Hospedagem anterior" });
    await expect(previous).toBeEnabled();
    for (let step = 0; step < 4 && !(await previous.isDisabled()); step += 1) {
      const before = await viewport.evaluate((element) => element.scrollLeft);
      await previous.click();
      await expect.poll(() => viewport.evaluate((element) => element.scrollLeft)).toBeLessThan(before);
      await waitForScrollToSettle();
    }
    await expect(previous).toBeDisabled();
    await expect(cards.first()).toBeVisible();
    await expect(cards).toHaveCount(4);
  });

  test("keeps stay cards swipeable on mobile without page overflow", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("egito/");

    const section = page.locator("#city-base-panel-cairo-gize [data-testid='stay-section']");
    const viewport = section.getByTestId("stay-carousel");
    const card = viewport.getByTestId("editorial-card-StayEditorial").first();
    const [cardWidth, viewportWidth] = await Promise.all([
      card.evaluate((element) => element.getBoundingClientRect().width),
      viewport.evaluate((element) => element.clientWidth),
    ]);
    expect(cardWidth).toBeLessThan(viewportWidth);
    expect(cardWidth).toBeGreaterThan(viewportWidth * 0.8);
    const [pageWidth, clientWidth] = await Promise.all([
      page.evaluate(() => document.documentElement.scrollWidth),
      page.evaluate(() => document.documentElement.clientWidth),
    ]);
    expect(pageWidth).toBeLessThanOrEqual(clientWidth);
  });
});
