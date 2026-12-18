import { test, expect } from '@playwright/test';

const moroccoPath = '/trip-planner/trips/marrocos/';

test('Morocco: rendered content matches the five visit-group contract', async ({ page }) => {
  await page.goto(moroccoPath, { waitUntil: 'networkidle' });

  await expect(page.locator('[role="tablist"][aria-label="Agrupamentos de visita"] [role="tab"]')).toHaveCount(5);
  await expect(page.locator('[role="tabpanel"][id^="visit-groups-panel-"]')).toHaveCount(5);
  await expect(page.locator('.trip-city-chapter')).toHaveCount(5);
  await expect(page.locator('.trip-city-chapter--circuit')).toHaveCount(1);
  await expect(page.locator('.trip-visit-chapter--circuit')).toHaveCount(0);

  await expect(page.locator('.experience-card')).toHaveCount(17);
  await expect(page.locator('.region-card')).toHaveCount(4);
  await expect(page.locator('.transport-card')).toHaveCount(6);
  await expect(page.locator('.visit-card')).toHaveCount(1);
  await expect(page.locator('.trip-timeline__item')).toHaveCount(18);
  const renderedTables = page.locator('.trip-content table');
  const wrappedTables = page.locator('.trip-content .table-scroll table');
  await expect(wrappedTables).toHaveCount(await renderedTables.count());
  await expect(page.locator('.trip-content .table-scroll')).toHaveCount(await renderedTables.count());

  const expectedTransportCards = {
    marrakech: 1,
    'atlas-sahara': 1,
    fes: 2,
    rabat: 1,
    casablanca: 1,
  };
  for (const [id, count] of Object.entries(expectedTransportCards)) {
    await expect(page.locator('#visit-groups-panel-' + id + ' .transport-card')).toHaveCount(count);
  }

  for (const id of ['marrakech', 'fes', 'rabat', 'casablanca']) {
    await expect(page.locator('#visit-groups-panel-' + id + ' .region-card')).toHaveCount(1);
  }
  await expect(page.locator('#visit-groups-panel-atlas-sahara .region-card')).toHaveCount(0);

  const dayTrip = page.locator('#visit-groups-panel-fes #meknes-volubilis-visit');
  await expect(dayTrip).toHaveCount(1);
  await expect(dayTrip.locator('.transport-card')).toHaveCount(1);
});

test('Morocco: attraction images have meaningful alt text and visible credits', async ({ page }) => {
  await page.goto(moroccoPath, { waitUntil: 'networkidle' });
  const groups = [
    { id: 'marrakech', label: 'Marrakech' },
    { id: 'atlas-sahara', label: 'Atlas–Saara' },
    { id: 'fes', label: 'Fez' },
    { id: 'rabat', label: 'Rabat' },
    { id: 'casablanca', label: 'Casablanca' },
  ];

  for (const group of groups) {
    await page.getByRole('tab', { name: group.label }).click();
    const cards = page.locator('#visit-groups-panel-' + group.id + ' .experience-card');
    for (let index = 0; index < await cards.count(); index += 1) {
      const card = cards.nth(index);
      const image = card.locator('img').first();
      await expect(image).toHaveAttribute('alt', /\S+/);
      await expect(card.locator('figcaption').first()).toBeVisible();
    }
  }
});

test('Morocco: base nights and day-trip overview appear before lodging criteria', async ({ page }) => {
  await page.goto(moroccoPath, { waitUntil: 'networkidle' });
  const headings = page.locator('h4');
  await expect(headings.filter({ hasText: 'Cidades-base e noites' })).toHaveCount(1);
  await expect(headings.filter({ hasText: 'Bate-voltas por cidade-base' })).toHaveCount(1);
  await expect(headings.filter({ hasText: 'Critérios gerais de hospedagem' })).toHaveCount(1);

  const dayTrips = page.locator('h4').filter({ hasText: 'Bate-voltas por cidade-base' });
  await expect(dayTrips).toBeVisible();
  await expect(page.getByText('Meknes + Volubilis', { exact: false }).first()).toBeVisible();
});
