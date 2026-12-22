import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const egyptPath = '/trip-planner/trips/egito/';

test('Egypt: WCAG 2.2 AA automated accessibility audit', async ({ page }, testInfo) => {
  await page.goto(egyptPath, { waitUntil: 'networkidle' });

  const results = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'])
    .analyze();

  await testInfo.attach('axe-accessibility-results.json', {
    body: JSON.stringify(results, null, 2),
    contentType: 'application/json',
  });

  const summary = results.violations.map((violation) => ({
    id: violation.id,
    impact: violation.impact,
    description: violation.description,
    help: violation.help,
    helpUrl: violation.helpUrl,
    nodes: violation.nodes.map((node) => ({
      target: node.target,
      html: node.html,
      failureSummary: node.failureSummary,
    })),
  }));

  expect(summary, JSON.stringify(summary, null, 2)).toEqual([]);
});

test('Egypt: tabs script is included exactly once', async ({ page }) => {
  await page.goto(egyptPath, { waitUntil: 'networkidle' });
  await expect(page.locator('script[src*="/assets/js/tabs.js"]')).toHaveCount(1);
});

test('Egypt: keyboard can enter and leave the page without a focus trap', async ({ page }) => {
  await page.goto(egyptPath, { waitUntil: 'networkidle' });
  await page.locator('body').click({ position: { x: 2, y: 2 } });

  const first = page.locator(':focus');
  await page.keyboard.press('Tab');
  await expect(page.locator(':focus')).not.toHaveCount(0);
  await expect(page.locator(':focus')).toBeVisible();

  // Repeated Tab presses must continue moving focus rather than trapping it.
  const visited = new Set<string>();
  for (let index = 0; index < 30; index += 1) {
    const active = await page.locator(':focus').evaluate((element) => {
      const item = element as HTMLElement;
      return item.id || item.getAttribute('aria-label') || item.textContent?.trim().slice(0, 80) || item.tagName;
    });
    visited.add(active);
    await page.keyboard.press('Tab');
  }
  expect(visited.size).toBeGreaterThan(5);
  await expect(page.locator(':focus')).toBeVisible();
});


const moroccoPath = '/trip-planner/trips/marrocos/';

test('Morocco: WCAG 2.2 AA automated accessibility audit across all visit groups', async ({ page }, testInfo) => {
  await page.goto(moroccoPath, { waitUntil: 'networkidle' });

  const groups = [
    { id: 'marrakech', label: 'Marrakech' },
    { id: 'atlas-sahara', label: 'Atlas–Saara' },
    { id: 'fes', label: 'Fez' },
    { id: 'rabat', label: 'Rabat' },
    { id: 'casablanca', label: 'Casablanca' },
  ];
  const reports = [];

  for (const group of groups) {
    await page.getByRole('tab', { name: group.label }).click();
    await expect(page.locator('#visit-groups-panel-' + group.id)).toBeVisible();
    const results = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'])
      .analyze();
    reports.push({
      group: group.id,
      violations: results.violations.map((violation) => ({
        id: violation.id,
        impact: violation.impact,
        description: violation.description,
        help: violation.help,
        helpUrl: violation.helpUrl,
        nodes: violation.nodes.map((node) => ({
          target: node.target,
          html: node.html,
          failureSummary: node.failureSummary,
        })),
      })),
    });
  }

  await testInfo.attach('axe-accessibility-results-morocco.json', {
    body: JSON.stringify(reports, null, 2),
    contentType: 'application/json',
  });

  const violations = reports.flatMap((report) => report.violations.map((violation) => ({
    group: report.group,
    ...violation,
  })));
  expect(violations, JSON.stringify(violations, null, 2)).toEqual([]);
});

test('Morocco: tabs script is included exactly once', async ({ page }) => {
  await page.goto(moroccoPath, { waitUntil: 'networkidle' });
  await expect(page.locator('script[src*="/assets/js/tabs.js"]')).toHaveCount(1);
});


test('Egypt and Morocco: all six trip indicators and public budget summaries are rendered', async ({ page }) => {
  const targets = [
    {
      path: egyptPath,
      budget: 'R$ 37.200–54.000',
      categories: 8,
      values: [
        '16 dias',
        '13 noites',
        '3 principais',
        'Fevereiro–março 2027',
        'Recife (REC)',
        'R$ 37.200–54.000',
      ],
    },
    {
      path: moroccoPath,
      budget: 'R$ 31.600–41.500',
      categories: 9,
      values: [
        '18 dias-base · até 20 com margens',
        '16 noites',
        '4 bases',
        'Outono de 2027',
        'Recife (REC)',
        'R$ 31.600–41.500',
      ],
    },
  ];

  for (const target of targets) {
    await page.goto(target.path, { waitUntil: 'networkidle' });

    const facts = page.locator('.trip-facts');
    await expect(facts).toBeVisible();
    const generalFacts = facts.locator('.trip-fact');
    const financial = facts.locator('.financial-indicator');
    await expect(generalFacts).toHaveCount(5);
    await expect(financial).toHaveCount(1);

    const visualProperties = [
      'background-color',
      'border-top-color',
      'border-top-style',
      'border-top-width',
      'border-radius',
      'padding-top',
      'padding-right',
      'padding-bottom',
      'padding-left',
      'font-family',
      'font-size',
      'font-weight',
      'line-height',
      'color',
    ];
    const generalSignatures = await generalFacts.evaluateAll((nodes, properties) =>
      nodes.map((node) => {
        const style = getComputedStyle(node);
        return Object.fromEntries(properties.map((property) => [property, style.getPropertyValue(property)]));
      }), visualProperties);
    const financialSignature = await financial.evaluate((node, properties) => {
      const style = getComputedStyle(node);
      return Object.fromEntries(properties.map((property) => [property, style.getPropertyValue(property)]));
    }, visualProperties);
    for (const signature of generalSignatures) {
      expect(financialSignature).toEqual(signature);
    }

    const generalValueSignatures = await generalFacts.locator('.trip-fact__value').evaluateAll((nodes) =>
      nodes.map((node) => {
        const style = getComputedStyle(node);
        return {
          color: style.color,
          fontFamily: style.fontFamily,
          fontSize: style.fontSize,
          fontWeight: style.fontWeight,
          lineHeight: style.lineHeight,
          fontVariantNumeric: style.fontVariantNumeric,
        };
      })
    );
    const financialValueSignature = await financial.locator('.financial-indicator__value').evaluate((node) => {
      const style = getComputedStyle(node);
      return {
        color: style.color,
        fontFamily: style.fontFamily,
        fontSize: style.fontSize,
        fontWeight: style.fontWeight,
        lineHeight: style.lineHeight,
        fontVariantNumeric: style.fontVariantNumeric,
      };
    });
    for (const signature of generalValueSignatures) {
      expect(financialValueSignature).toEqual(signature);
    }
    await expect(facts.locator('.trip-fact__label, .financial-indicator__label')).toHaveText([
      'Duração total',
      'Hospedagem',
      'Cidades-base',
      'Período',
      'Origem e retorno',
      'Orçamento · 2 pessoas',
    ]);
    await expect(facts.locator('.trip-fact__value, .financial-indicator__value')).toHaveText(target.values);
    const factIcons = facts.locator('.trip-fact__icon, .financial-indicator__icon');
    await expect(factIcons).toHaveCount(6);
    await expect.poll(async () => factIcons.evaluateAll((icons) =>
      icons.every((icon) => icon instanceof HTMLImageElement && icon.complete && icon.naturalWidth > 0)
    )).toBe(true);

    await expect(page.locator('.seasonal-comparison')).toBeVisible();

    const budget = page.locator('.trip-budget-panel');
    await expect(budget).toBeVisible();
    await expect(budget.locator('.trip-budget-total strong')).toHaveText(target.budget);
    await expect(budget.locator('.trip-budget-grid article')).toHaveCount(target.categories);
  }
});


test('Egypt and Morocco: travel planning uses the same visible heading hierarchy', async ({ page }) => {
  const expected = [
    ['H2', 'Planejamento da viagem'],
    ['H3', 'Roteiro diário de referência'],
    ['H4', 'Linha do tempo diária'],
    ['H3', 'Mapas'],
    ['H3', 'Transportes'],
    ['H4', 'Voos internacionais'],
    ['H4', 'Deslocamentos entre cidades-base'],
    ['H4', 'Contratação e reconfirmação'],
  ];

  for (const path of [egyptPath, moroccoPath]) {
    await page.goto(path, { waitUntil: 'networkidle' });
    const headings = await page.locator('.trip-content').first().locator('h2, h3, h4').evaluateAll((nodes) =>
      nodes.map((node) => [node.tagName, node.textContent?.trim() || ''])
    );
    const start = headings.findIndex(([tag, text]) => tag === 'H2' && text === 'Planejamento da viagem');
    const end = headings.findIndex(([tag, text], index) => index > start && tag === 'H2' && text === 'Orçamento');
    expect(start, path + ': seção de planejamento ausente').toBeGreaterThanOrEqual(0);
    expect(end, path + ': seção de orçamento ausente').toBeGreaterThan(start);
    expect(headings.slice(start, end), path + ': hierarquia de títulos divergente').toEqual(expected);
    await expect(page.locator('.trip-content .trip-section-subtitle').filter({
      hasText: 'Calendário, mapas e transportes',
    })).toHaveCount(1);
  }
});
