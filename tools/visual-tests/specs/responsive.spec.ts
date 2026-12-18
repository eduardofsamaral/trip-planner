import { test, expect } from '@playwright/test';

const pages = [
  { name: 'home', path: '/trip-planner/' },
  { name: 'egypt', path: '/trip-planner/trips/egito/' },
  { name: 'morocco', path: '/trip-planner/trips/marrocos/' },
];

for (const target of pages) {
  test(`${target.name}: render and capture responsive layout`, async ({ page }, testInfo) => {
    await page.goto(target.path, { waitUntil: 'networkidle' });
    await expect(page.locator('body')).toBeVisible();
    await expect(page.locator('body')).not.toBeEmpty();

    const dimensions = await page.evaluate(() => ({
      viewport: document.documentElement.clientWidth,
      content: document.documentElement.scrollWidth,
      title: document.title,
      font: getComputedStyle(document.body).fontFamily,
    }));

    expect(dimensions.content, 'horizontal overflow detected').toBeLessThanOrEqual(dimensions.viewport + 1);
    expect(dimensions.title).not.toBe('');
    expect(dimensions.font).not.toBe('');

    await page.screenshot({
      path: testInfo.outputPath(`${target.name}-${testInfo.project.name}.png`),
      fullPage: true,
      animations: 'disabled',
    });

    if (target.name === 'morocco') {
      const groups = [
        { id: 'marrakech', label: 'Marrakech' },
        { id: 'atlas-sahara', label: 'Atlas–Saara' },
        { id: 'fes', label: 'Fez' },
        { id: 'rabat', label: 'Rabat' },
        { id: 'casablanca', label: 'Casablanca' },
      ];

      for (const group of groups) {
        await page.getByRole('tab', { name: group.label }).click();
        await expect(page.locator('#visit-groups-panel-' + group.id)).toBeVisible();
        const panelDimensions = await page.evaluate(() => ({
          viewport: document.documentElement.clientWidth,
          content: document.documentElement.scrollWidth,
        }));
        expect(panelDimensions.content, `horizontal overflow in ${group.id}`).toBeLessThanOrEqual(panelDimensions.viewport + 1);
        await page.screenshot({
          path: testInfo.outputPath(`morocco-${group.id}-${testInfo.project.name}.png`),
          fullPage: true,
          animations: 'disabled',
        });
      }
    }
  });
}
