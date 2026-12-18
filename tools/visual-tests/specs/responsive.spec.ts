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
        const panelDimensions = await page.evaluate(() => {
          const viewport = document.documentElement.clientWidth;
          const offenders = [...document.querySelectorAll('body *')]
            .map((element) => {
              const rect = element.getBoundingClientRect();
              const style = getComputedStyle(element);
              return {
                tag: element.tagName.toLowerCase(),
                className: typeof element.className === 'string' ? element.className : '',
                id: element.id,
                left: Math.round(rect.left),
                right: Math.round(rect.right),
                width: Math.round(rect.width),
                scrollWidth: element.scrollWidth,
                clientWidth: element.clientWidth,
                display: style.display,
                minWidth: style.minWidth,
                overflowX: style.overflowX,
                ancestors: (() => {
                  const chain = [];
                  let parent = element.parentElement;
                  while (parent && chain.length < 5) {
                    const parentStyle = getComputedStyle(parent);
                    const parentRect = parent.getBoundingClientRect();
                    chain.push({
                      tag: parent.tagName.toLowerCase(),
                      className: typeof parent.className === 'string' ? parent.className : '',
                      id: parent.id,
                      width: Math.round(parentRect.width),
                      overflowX: parentStyle.overflowX,
                      display: parentStyle.display,
                    });
                    parent = parent.parentElement;
                  }
                  return chain;
                })(),
                text: (element.textContent || '').trim().replace(/\\s+/g, ' ').slice(0, 100),
              };
            })
            .filter((item) => item.right > viewport + 1 || item.left < -1)
            .sort((left, right) => right.right - left.right)
            .slice(0, 12);
          return { viewport, content: document.documentElement.scrollWidth, offenders };
        });
        expect(
          panelDimensions.content,
          `horizontal overflow in ${group.id}: ${JSON.stringify(panelDimensions.offenders)}`,
        ).toBeLessThanOrEqual(panelDimensions.viewport + 1);
        await page.screenshot({
          path: testInfo.outputPath(`morocco-${group.id}-${testInfo.project.name}.png`),
          fullPage: true,
          animations: 'disabled',
        });
      }
    }
  });
}
