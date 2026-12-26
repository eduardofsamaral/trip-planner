import { test, expect } from '@playwright/test';

const moroccoPath = '/trip-planner/trips/marrocos/';

test('Morocco: rendered content matches the five visit-group contract', async ({ page }) => {
  await page.goto(moroccoPath, { waitUntil: 'networkidle' });

  await expect(page.locator('[role="tablist"][aria-label="Agrupamentos de visita"] [role="tab"]')).toHaveCount(5);
  const panels = page.locator('[data-tab-panel][id^="visit-groups-panel-"]');
  await expect(panels).toHaveCount(5);
  for (let index = 0; index < await panels.count(); index += 1) {
    await expect(panels.nth(index)).toHaveAttribute('role', 'tabpanel');
  }

  await expect(page.locator('.trip-city-chapter')).toHaveCount(5);
  await expect(page.locator('.trip-city-chapter--circuit')).toHaveCount(1);
  await expect(page.getByRole('heading', { name: 'Contatos úteis e emergência', level: 4 })).toHaveCount(1);
  await expect(page.getByText(/Salvar os contatos no celular e também em uma cópia offline/)).toHaveCount(0);
  await expect(page.getByText(/Nota sobre os contatos locais:/)).toHaveCount(0);
  await expect(page.locator('.trip-visit-chapter--circuit')).toHaveCount(0);

  await expect(page.locator('.experience-card')).toHaveCount(17);
  await expect(page.locator('.region-card')).toHaveCount(4);
  // Six cards belong to the five visit groups (Fez has two: local mobility + Meknes/Volubilis).
  // Two additional cards belong to direct intercity transport between bases.
  // The Atlas–Saara circuit is detailed only inside its own visit-group panel.
  const visitGroupTransportCards = page.locator('.trip-city-navigation .transport-card, .trip-city-navigation .transport-comparison, .trip-city-navigation .visit-card__transport');
  await expect(visitGroupTransportCards).toHaveCount(6);
  const crossBaseTransportTitles = await page.locator('.transport-card, .transport-comparison, .visit-card__transport').evaluateAll(cards =>
    cards
      .filter(card => !card.closest('.trip-city-navigation'))
      .map(card => card.querySelector('.transport-card__heading h5, .transport-comparison__heading h4')?.textContent?.trim())
  );
  expect(crossBaseTransportTitles).toEqual([
    'Fez → Rabat',
    'Rabat → Casablanca',
  ]);
  await expect(page.locator('#visit-groups-panel-atlas-sahara .transport-card__heading h5'))
    .toHaveText('Marrakech → Fez via Alto Atlas e Saara');
  await expect(page.locator('.visit-card')).toHaveCount(1);
  await expect(page.locator('.trip-timeline__item')).toHaveCount(20);
  const scrollRegions = page.locator('.table-scroll');
  const scrollTables = page.locator('.table-scroll > table');
  await expect(scrollRegions).toHaveCount(await scrollTables.count());

  const expectedTransportCards = {
    marrakech: 1,
    'atlas-sahara': 1,
    fes: 2,
    rabat: 1,
    casablanca: 1,
  };
  for (const [id, count] of Object.entries(expectedTransportCards)) {
    await expect(page.locator('#visit-groups-panel-' + id + ' .transport-card, #visit-groups-panel-' + id + ' .transport-comparison, #visit-groups-panel-' + id + ' .visit-card__transport')).toHaveCount(count);
  }

  for (const id of ['marrakech', 'fes', 'rabat', 'casablanca']) {
    await expect(page.locator('#visit-groups-panel-' + id + ' .region-card')).toHaveCount(1);
  }
  await expect(page.locator('#visit-groups-panel-atlas-sahara .region-card')).toHaveCount(0);

  const dayTrip = page.locator('#visit-groups-panel-fes #meknes-volubilis-visit');
  await expect(dayTrip).toHaveCount(1);
  await expect(dayTrip.locator('.visit-card__transport.visit-transport-section')).toHaveCount(1);
  await expect(dayTrip.locator('.trip-visit-chapter__meta .atlas-chip')).toHaveCount(3);
  await expect(dayTrip.locator('.atlas-indicator')).toHaveCount(0);
  await expect(dayTrip.getByText('Dinâmica logística:', { exact: false })).toHaveCount(0);
  const visitIcons = await dayTrip.locator('.visit-card__details .info-section__title img').evaluateAll(images => images.map(image => image.getAttribute('src')));
  expect(new Set(visitIcons).size).toBe(visitIcons.length);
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

test('Morocco: route presents base nights and circuit duration without duplicating overview blocks', async ({ page }) => {
  await page.goto(moroccoPath, { waitUntil: 'networkidle' });

  const route = page.locator('.trip-route');
  await expect(route).toBeVisible();
  const stages = route.locator('.trip-bases--route .trip-base');
  await expect(stages).toHaveCount(5);

  const expected = [
    { name: 'Marrakech', duration: '3 noites' },
    { name: 'Atlas–Saara', duration: '5 dias · 4 noites' },
    { name: 'Fez', duration: '4 noites' },
    { name: 'Rabat', duration: '3 noites' },
    { name: 'Casablanca', duration: '2 noites' },
  ];
  for (let index = 0; index < expected.length; index += 1) {
    const stage = stages.nth(index);
    await expect(stage.locator('h3')).toHaveText(expected[index].name);
    await expect(stage.locator('.trip-base__nights')).toContainText(expected[index].duration);
  }

  // The route cards replace the retired duplicated nights table in the overview.
  await expect(page.locator('h4').filter({ hasText: 'Cidades-base e noites' })).toHaveCount(0);
  await expect(page.locator('h4').filter({ hasText: 'Critérios gerais de hospedagem' })).toHaveCount(0);
  await expect(page.locator('h4').filter({ hasText: 'Orçamento resumido e custo-benefício' })).toHaveCount(0);
  await expect(page.locator('h4').filter({ hasText: 'Rota detalhada e sequência geográfica' })).toHaveCount(0);

  // Panoramic day-trip summaries remain in the route; operational detail stays under Fez.
  const dayTripSummaries = route.locator('.day-trip-overview__card');
  await expect(dayTripSummaries).toHaveCount(2);
  await expect(dayTripSummaries.nth(0)).toContainText('Meknes');
  await expect(dayTripSummaries.nth(1)).toContainText('Volubilis');
  await expect(dayTripSummaries.nth(1)).toContainText('Extensão opcional');

  const dayTrip = page.locator('#visit-groups-panel-fes #meknes-volubilis-visit');
  await expect(dayTrip).toHaveCount(1);
  await expect(dayTrip).toContainText('Meknes');
  await expect(dayTrip).toContainText('Volubilis');
  await expect(dayTrip).toContainText('opcional');
});
