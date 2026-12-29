import { expect, test } from "@playwright/test";

test.describe("RegionSection carousel", () => {
  test("shows ordered region cards and accessible controls on desktop", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 1000 });
    await page.goto("egito/");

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

    for (let index = 1; index < 5; index += 1) {
      const before = await viewport.evaluate((element) => element.scrollLeft);
      await next.click();
      await expect.poll(() => viewport.evaluate((element) => element.scrollLeft)).toBeGreaterThan(before);
      const visibleCard = cards.nth(index);
      await expect.poll(async () => {
        const bounds = await visibleCard.boundingBox();
        return bounds !== null &&
          bounds.x >= viewportBounds!.x - 1 &&
          bounds.x + bounds.width <= viewportBounds!.x + viewportBounds!.width + 1;
      }).toBe(true);
      await expect(previous).toBeEnabled();
    }

    await expect(next).toBeDisabled();
    for (let index = 3; index >= 0; index -= 1) {
      await previous.click();
      const visibleCard = cards.nth(index);
      await expect.poll(async () => {
        const bounds = await visibleCard.boundingBox();
        return bounds !== null &&
          bounds.x >= viewportBounds!.x - 1 &&
          bounds.x + bounds.width <= viewportBounds!.x + viewportBounds!.width + 1;
      }).toBe(true);
    }
    await expect(previous).toBeDisabled();
  });

  test("keeps a swipeable card preview on mobile without overflowing the page", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("egito/");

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
