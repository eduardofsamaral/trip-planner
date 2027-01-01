import { expect, test } from "@playwright/test";

test.describe("RegionSection carousel", () => {
  test("shows ordered region cards and accessible controls on desktop", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 1000 });
    await page.goto("egito/", { waitUntil: "domcontentloaded" });

    const section = page.locator("#city-base-panel-cairo-gize [data-testid=\"region-section\"]");
    const viewport = section.getByTestId("region-carousel");
    const cards = viewport.getByTestId("region-card");
    await expect(cards).toHaveCount(5);
    await expect(cards.nth(0)).toHaveAttribute("data-region-role", "primary");
    await expect(cards.nth(1)).toHaveAttribute("data-region-role", "alternative");
    await expect(section.getByRole("button", { name: "Região anterior" })).toBeDisabled();
    const next = section.getByRole("button", { name: "Próxima região" });
    await expect(next).toBeVisible();
    await expect(next).toBeEnabled();

    const previous = section.getByRole("button", { name: "Região anterior" });
    const viewportBounds = await viewport.boundingBox();
    expect(viewportBounds).not.toBeNull();

    const fullyVisibleIndices = async () => {
      const bounds = await cards.evaluateAll((elements) =>
        elements.map((element) => {
          const rect = element.getBoundingClientRect();
          return { left: rect.left, right: rect.right };
        }),
      );
      return bounds.flatMap((rect, index) =>
        rect.left >= viewportBounds!.x - 1 &&
        rect.right <= viewportBounds!.x + viewportBounds!.width + 1
          ? [index]
          : [],
      );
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

    const visited = new Set(await fullyVisibleIndices());
    for (let step = 0; step < 5 && !(await next.isDisabled()); step += 1) {
      const before = await viewport.evaluate((element) => element.scrollLeft);
      const previouslyVisible = new Set(await fullyVisibleIndices());
      await next.click();
      await expect.poll(() => viewport.evaluate((element) => element.scrollLeft)).toBeGreaterThan(before);
      await expect.poll(async () =>
        (await fullyVisibleIndices()).some((index) => !previouslyVisible.has(index)),
      ).toBe(true);
      (await fullyVisibleIndices()).forEach((index) => visited.add(index));
      await expect(previous).toBeEnabled();
    }

    await expect(next).toBeDisabled();
    expect([...visited].sort()).toEqual([0, 1, 2, 3, 4]);

    for (let step = 0; step < 5 && !(await previous.isDisabled()); step += 1) {
      const before = await viewport.evaluate((element) => element.scrollLeft);
      await previous.click();
      await expect.poll(() => viewport.evaluate((element) => element.scrollLeft)).toBeLessThan(before);
      await waitForScrollToSettle();
    }
    await expect(previous).toBeDisabled();
    expect(await fullyVisibleIndices()).toContain(0);
  });

  test("keeps a swipeable card preview on mobile without overflowing the page", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("egito/", { waitUntil: "domcontentloaded" });

    const section = page.locator("#city-base-panel-cairo-gize [data-testid=\"region-section\"]");
    const viewport = section.getByTestId("region-carousel");
    const card = viewport.getByTestId("region-card").first();
    const [cardWidth, viewportWidth] = await Promise.all([
      card.evaluate((element) => element.getBoundingClientRect().width),
      viewport.evaluate((element) => element.clientWidth),
    ]);
    expect(cardWidth).toBeLessThan(viewportWidth);
    expect(cardWidth).toBeGreaterThan(viewportWidth * 0.8);
    const pageWidth = await page.evaluate(() => document.documentElement.scrollWidth);
    const clientWidth = await page.evaluate(() => document.documentElement.clientWidth);
    expect(pageWidth).toBeLessThanOrEqual(clientWidth);
  });
});
