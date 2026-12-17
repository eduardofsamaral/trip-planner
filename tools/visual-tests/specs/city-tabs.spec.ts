import { test, expect } from '@playwright/test';

const egyptPath = '/trip-planner/trips/egito/';

test('Egypt city tabs: selection, keyboard and technical stop separation', async ({ page }) => {
  await page.goto(egyptPath, { waitUntil: 'networkidle' });
  const tabs = page.getByRole('tablist', { name: 'Cidades-base turísticas' });
  const buttons = tabs.getByRole('tab');
  await expect(buttons).toHaveCount(3);
  await expect(buttons.nth(0)).toHaveAttribute('aria-selected', 'true');
  await expect(page.locator('#city-base-panel-cairo-gize')).toHaveAttribute('role', 'tabpanel');
  await expect(page.locator('#city-base-panel-cairo-gize')).toBeVisible();
  await expect(page.locator('#city-base-panel-aswan')).toBeHidden();
  await expect(page.locator('#city-base-panel-luxor')).toBeHidden();

  await buttons.nth(0).focus();
  await page.keyboard.press('ArrowRight');
  await expect(buttons.nth(1)).toBeFocused();
  await expect(buttons.nth(1)).toHaveAttribute('aria-selected', 'true');
  await expect(page.locator('#city-base-panel-aswan')).toBeVisible();

  await buttons.nth(1).press('End');
  await expect(buttons.nth(2)).toBeFocused();
  await expect(page.locator('#city-base-panel-luxor')).toBeVisible();

  const technicalStop = page.locator('.trip-city-section--connection');
  await expect(technicalStop).toBeVisible();
  await expect(technicalStop.locator('[data-tab-panel]')).toHaveCount(0);
});

test('Egypt city tabs: fragment opens the matching city panel', async ({ page }) => {
  await page.goto(egyptPath + '#aswan-title', { waitUntil: 'networkidle' });
  await expect(page.getByRole('tab', { name: 'Aswan' })).toHaveAttribute('aria-selected', 'true');
  await expect(page.locator('#city-base-panel-aswan')).toBeVisible();
});

test('Egypt city tabs: all panels are available in print', async ({ page }) => {
  await page.goto(egyptPath, { waitUntil: 'networkidle' });
  await page.emulateMedia({ media: 'print' });
  for (const id of ['cairo-gize', 'aswan', 'luxor']) {
    await expect(page.locator('#city-base-panel-' + id)).toBeVisible();
  }
});

test('Egypt city tabs: content remains visible without JavaScript', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto(egyptPath, { waitUntil: 'networkidle' });
  for (const id of ['cairo-gize', 'aswan', 'luxor']) {
    await expect(page.locator('#city-base-panel-' + id)).toBeVisible();
  }
  await context.close();
});
