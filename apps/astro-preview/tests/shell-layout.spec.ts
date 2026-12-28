import { expect, test } from "@playwright/test";

test.describe("BaseLayout — shell global", () => {
  test("renders header, primary navigation and footer", async ({ page }) => {
    await page.goto("./");

    await expect(page.locator(".site-header")).toBeVisible();
    await expect(
      page.getByRole("navigation", { name: "Navegação principal" }),
    ).toBeVisible();
    await expect(page.locator(".site-footer")).toBeVisible();

    const headerLayout = await page.locator(".site-header .wrapper").evaluate((element) => {
      const style = getComputedStyle(element);
      return {
        display: style.display,
        maxWidth: style.maxWidth,
        flexDirection: style.flexDirection,
      };
    });

    expect(headerLayout.display).toBe("flex");
    expect(headerLayout.maxWidth).toBe("1320px");
    expect(headerLayout.flexDirection).toBe("row");
  });

  test("adapts the header and navigation to a narrow viewport", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("./");

    const headerLayout = await page.locator(".site-header .wrapper").evaluate((element) => {
      const style = getComputedStyle(element);
      return {
        flexDirection: style.flexDirection,
        scrollWidth: element.scrollWidth,
        clientWidth: element.clientWidth,
      };
    });
    const navigation = page.getByRole("navigation", { name: "Navegação principal" });
    const navigationLayout = await navigation.evaluate((element) => ({
      scrollWidth: element.scrollWidth,
      clientWidth: element.clientWidth,
    }));

    expect(headerLayout.flexDirection).toBe("column");
    expect(headerLayout.scrollWidth).toBeLessThanOrEqual(headerLayout.clientWidth);
    expect(navigationLayout.scrollWidth).toBeLessThanOrEqual(navigationLayout.clientWidth);
  });
});
