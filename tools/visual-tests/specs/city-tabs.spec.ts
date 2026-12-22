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


const moroccoPath = '/trip-planner/trips/marrocos/';

test('Morocco visit-group tabs: five panels, keyboard and circuit header semantics', async ({ page }) => {
  await page.goto(moroccoPath, { waitUntil: 'networkidle' });
  const tabs = page.getByRole('tablist', { name: 'Agrupamentos de visita' });
  const buttons = tabs.getByRole('tab');
  await expect(buttons).toHaveCount(5);
  await expect(buttons.nth(0)).toHaveAttribute('aria-selected', 'true');

  const panelIds = [
    'marrakech',
    'atlas-sahara',
    'fes',
    'rabat',
    'casablanca',
  ];
  for (const id of panelIds) {
    const panel = page.locator('#visit-groups-panel-' + id);
    await expect(panel).toHaveAttribute('role', 'tabpanel');
    await expect(panel).toHaveAttribute('aria-labelledby', 'visit-groups-tab-' + id);
    const tab = page.locator('#visit-groups-tab-' + id);
    await expect(tab).toHaveAttribute('aria-controls', 'visit-groups-panel-' + id);
  }

  const circuitPanel = page.locator('#visit-groups-panel-atlas-sahara');
  await expect(circuitPanel).toBeHidden();

  // Measure the city-base header only while its tab is active and visible.
  await buttons.nth(2).click();
  const baseHeader = page.locator('#visit-groups-panel-fes header.trip-city-chapter');
  await expect(baseHeader).toBeVisible();
  const circuitHeader = circuitPanel.locator('header.trip-city-chapter--circuit');
  const baseTitleSize = await baseHeader.locator('h3').evaluate((el) => getComputedStyle(el).fontSize);
  const baseBackground = await baseHeader.evaluate((el) => getComputedStyle(el).backgroundColor);
  await buttons.nth(1).click();
  await expect(circuitPanel).toBeVisible();
  const circuitTitleSize = await circuitHeader.locator('h3').evaluate((el) => getComputedStyle(el).fontSize);
  const circuitBackground = await circuitHeader.evaluate((el) => getComputedStyle(el).backgroundColor);
  expect(circuitTitleSize).toBe(baseTitleSize);
  expect(circuitBackground).not.toBe(baseBackground);
  await expect(circuitHeader).toHaveCount(1);
  await expect(page.locator('.trip-visit-chapter--circuit')).toHaveCount(0);

  const dayTrip = page.locator('#visit-groups-panel-fes #meknes-volubilis-visit');
  await expect(dayTrip).toHaveCount(1);
  await expect(dayTrip.locator('.trip-visit-chapter')).toHaveCount(1);
  await expect(dayTrip.locator('.trip-city-chapter--circuit')).toHaveCount(0);
  await expect(dayTrip.locator('.transport-card, .transport-comparison')).toHaveCount(1);
});

test('Morocco visit-group tabs: all panels are available in print', async ({ page }) => {
  await page.goto(moroccoPath, { waitUntil: 'networkidle' });
  await page.emulateMedia({ media: 'print' });
  for (const id of ['marrakech', 'atlas-sahara', 'fes', 'rabat', 'casablanca']) {
    await expect(page.locator('#visit-groups-panel-' + id)).toBeVisible();
  }
});

test('Morocco visit-group tabs: all panels remain visible without JavaScript', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto(moroccoPath, { waitUntil: 'networkidle' });
  for (const id of ['marrakech', 'atlas-sahara', 'fes', 'rabat', 'casablanca']) {
    await expect(page.locator('#visit-groups-panel-' + id)).toBeVisible();
  }
  await context.close();
});
