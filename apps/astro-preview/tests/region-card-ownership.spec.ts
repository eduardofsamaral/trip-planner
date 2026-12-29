import { readFile } from "node:fs/promises";
import { expect, test } from "@playwright/test";

test("ComparisonCard centralizes the shared visual shell without absorbing domain semantics", async () => {
  const comparison = await readFile("src/components/ComparisonCard/ComparisonCard.astro", "utf8");
  const comparisonCss = await readFile("src/components/ComparisonCard/ComparisonCard.css", "utf8");
  const region = await readFile("src/components/RegionCard/RegionCard.astro", "utf8");
  const regionCss = await readFile("src/components/RegionCard/RegionCard.css", "utf8");
  const stay = await readFile("src/components/Stay/Stay.astro", "utf8");
  const stayCss = await readFile("src/components/Stay/Stay.css", "utf8");

  expect(comparison).toContain('import "./ComparisonCard.css";');
  expect(comparison).toContain('<slot name="media" />');
  expect(comparison).toContain('<slot name="eyebrow" />');
  expect(comparison).toContain('<slot name="heading" />');
  expect(comparison).toContain('<slot name="summary" />');
  expect(comparison).toContain('<slot name="details" />');
  expect(comparisonCss).toContain(".comparison-card {");
  expect(comparisonCss).not.toContain("min-height:");
  expect(comparisonCss).toContain("height: auto;");
  expect(comparisonCss.split(".comparison-card__body {", 2)[1]).not.toContain("flex: 1;");
  expect(comparisonCss).toContain("height: 10rem");
  expect(comparisonCss).toContain("var(--ds-semantic-");
  expect(comparisonCss).not.toMatch(/#[0-9a-f]{3,8}\b|\brgba?\s*\(/i);

  for (const [astro, css, domainClass] of [
    [region, regionCss, "astro-region-card"],
    [stay, stayCss, "stay-card__photo"],
  ]) {
    expect(astro).toContain('import ComparisonCard from "../ComparisonCard/ComparisonCard.astro";');
    expect(astro).toContain("<ComparisonCard");
    expect(astro).toContain('slot="media"');
    expect(astro).toContain('slot="eyebrow"');
    expect(astro).toContain('slot="heading"');
    expect(css).toContain(domainClass);
    expect(css).toContain("var(--ds-semantic-");
    expect(css).not.toMatch(/#[0-9a-f]{3,8}\b|\brgba?\s*\(/i);
    expect(astro).not.toMatch(/<style\b|\sstyle\s*=/i);
  }

  expect(region).toContain("data-region-role");
  expect(region).toContain("astro-region-card__facts");
  expect(stay).toContain("data-stay-priority");
  expect(stay).toContain("stay-card__more");
  expect(stay).toContain("Preço, condições e detalhes da propriedade");
});

test("RegionSection and StaySection keep independent, accessible carousel contracts", async () => {
  for (const [component, viewport, card, next] of [
    ["RegionSection", "region-carousel", "region-card", "data-region-next"],
    ["StaySection", "stay-carousel", "editorial-card-StayEditorial", "data-stay-next"],
  ]) {
    const root = `src/components/${component}`;
    const astro = await readFile(`${root}/${component}.astro`, "utf8");
    const css = await readFile(`${root}/${component}.css`, "utf8");
    const script = await readFile(`${root}/${component}.ts`, "utf8");

    expect(astro).toContain(`import "./${component}.css";`);
    expect(astro).toContain(`data-testid="${viewport}"`);
    expect(astro).toContain(next);
    expect(astro).toContain("aria-roledescription");
    expect(css).toContain("align-items: stretch");
    expect(css).toContain("scroll-snap-type: x mandatory");
    expect(css).toContain("var(--ds-semantic-");
    expect(script).toContain(card);
    expect(script).toContain("scrollTo");
    expect(script).toContain("ResizeObserver");
  }
});
