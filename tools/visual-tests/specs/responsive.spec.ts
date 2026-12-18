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
          const root = {
            documentElement: {
              clientWidth: document.documentElement.clientWidth,
              scrollWidth: document.documentElement.scrollWidth,
            },
            body: {
              clientWidth: document.body.clientWidth,
              scrollWidth: document.body.scrollWidth,
            },
            windowInnerWidth: window.innerWidth,
          };

          const clippingAncestor = (element) => {
            let parent = element.parentElement;
            while (parent && parent !== document.body) {
              const overflowX = getComputedStyle(parent).overflowX;
              if (['auto', 'scroll', 'hidden', 'clip'].includes(overflowX)) {
                return {
                  tag: parent.tagName.toLowerCase(),
                  className: typeof parent.className === 'string' ? parent.className : '',
                  id: parent.id,
                  overflowX,
                  clientWidth: parent.clientWidth,
                  scrollWidth: parent.scrollWidth,
                };
              }
              parent = parent.parentElement;
            }
            return null;
          };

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
                overflowX: style.overflowX,
                clippingAncestor: clippingAncestor(element),
                text: (element.textContent || '').trim().replace(/\\s+/g, ' ').slice(0, 100),
              };
            })
            .filter((item) =>
              item.width > 0 &&
              (item.right > viewport + 1 || item.left < -1) &&
              !item.clippingAncestor
            )
            .sort((left, right) => right.right - left.right)
            .slice(0, 12);

          const scrollContainers = [...document.querySelectorAll('.table-scroll')].map((element) => {
            const rect = element.getBoundingClientRect();
            const style = getComputedStyle(element);
            return {
              left: Math.round(rect.left),
              right: Math.round(rect.right),
              width: Math.round(rect.width),
              clientWidth: element.clientWidth,
              scrollWidth: element.scrollWidth,
              overflowX: style.overflowX,
            };
          });

          return { viewport, root, offenders, scrollContainers };
        });
        expect(
          panelDimensions.offenders,
          `horizontal overflow outside intentional clipping/scroll containers in ${group.id}: ${JSON.stringify(panelDimensions)}`,
        ).toEqual([]);
        for (const container of panelDimensions.scrollContainers) {
          expect(
            container.right,
            `table-scroll exceeds viewport in ${group.id}: ${JSON.stringify(container)}`,
          ).toBeLessThanOrEqual(panelDimensions.viewport + 1);
          expect(container.overflowX).toBe('auto');
          expect(container.scrollWidth).toBeGreaterThanOrEqual(container.clientWidth);
        }
        await page.screenshot({
          path: testInfo.outputPath(`morocco-${group.id}-${testInfo.project.name}.png`),
          fullPage: true,
          animations: 'disabled',
        });
      }
    }
  });
}
