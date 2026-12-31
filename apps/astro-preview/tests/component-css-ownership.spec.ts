import { readFile, readdir } from "node:fs/promises";
import { expect, test } from "@playwright/test";

const componentRoot = "src/components/TransportComparison";

async function collectAstroFiles(directory: string): Promise<string[]> {
  const entries = await readdir(directory, { withFileTypes: true });
  const nested = await Promise.all(
    entries.map((entry) => {
      const path = `${directory}/${entry.name}`;
      if (entry.isDirectory()) return collectAstroFiles(path);
      return entry.name.endsWith(".astro") ? [path] : [];
    }),
  );
  return nested.flat();
}

test("TransportComparison owns its Astro structure and CSS", async () => {
  const astro = await readFile(`${componentRoot}/TransportComparison.astro`, "utf8");
  const css = await readFile(`${componentRoot}/TransportComparison.css`, "utf8");

  expect(astro).toContain('import "./TransportComparison.css";');
  expect(astro).not.toMatch(/<style\b/i);
  expect(astro).not.toMatch(/\sstyle\s*=/i);
  expect(astro).not.toMatch(/global\\.css|editorial-contracts\\.css|preview-components\\.css|main\\.scss/i);
  expect(astro).toContain('data-testid="transport-comparison"');
  expect(css).toContain(".astro-transport-comparison");
  expect(css).toContain("var(--ds-semantic-");
  expect(css).not.toMatch(/#[0-9a-f]{3,8}\b|\brgba?\s*\(/i);
});

test("TransportComparison legacy selectors stay out of Astro global CSS", async () => {
  const globalCss = await readFile("src/styles/editorial-contracts.css", "utf8");
  const componentCss = await readFile("src/components/TransportComparison/TransportComparison.css", "utf8");
  const egyptPage = await readFile("src/pages/egito/index.astro", "utf8");

  expect(egyptPage).toContain('import TransportComparison from "../../components/TransportComparison/TransportComparison.astro";');
  expect(egyptPage).toContain("<TransportComparison");
  expect(globalCss).not.toMatch(/\.transport-card(?:__[-\w]+)?\b|\.transport-options\b|\.transport-option(?:[-_][\w-]+)?\b/);
  expect(componentCss).toContain(".astro-transport-comparison");
  expect(componentCss).toContain(".astro-transport-option-card");
  expect(componentCss).not.toContain(".transport-card");
});

test("legacy budget selectors stay out of Astro global CSS", async () => {
  const globalCss = await readFile("src/styles/editorial-contracts.css", "utf8");
  const legacyCss = await readFile("../../assets/main.scss", "utf8");
  const budgetAstro = await readFile("src/components/Budget/Budget.astro", "utf8");
  const budgetCss = await readFile("src/components/Budget/Budget.css", "utf8");
  const summaryAstro = await readFile("src/components/TripBudgetSummary/TripBudgetSummary.astro", "utf8");
  const summaryCss = await readFile("src/components/TripBudgetSummary/TripBudgetSummary.css", "utf8");

  expect(budgetAstro).toContain('import "./Budget.css";');
  expect(budgetCss).toContain(".budget .trip-budget-panel");
  expect(summaryAstro).toContain('import "./TripBudgetSummary.css";');
  expect(summaryCss).toContain(".trip-budget-summary");
  expect(globalCss).not.toMatch(/\.trip-budget-(?:panel|total|grid|category)\b/);
  expect(legacyCss).toContain(".trip-budget-panel");
  expect(legacyCss).toContain(".trip-budget-total");
  expect(legacyCss).toContain(".trip-budget-category");
});

test("legacy stay evidence selectors stay out of Astro global CSS", async () => {
  const globalCss = await readFile("src/styles/editorial-contracts.css", "utf8");
  const legacyCss = await readFile("../../assets/main.scss", "utf8");
  const stayAstro = await readFile("src/components/Stay/Stay.astro", "utf8");
  const stayCss = await readFile("src/components/Stay/Stay.css", "utf8");

  expect(stayAstro).toContain('import "./Stay.css";');
  expect(stayAstro).not.toMatch(/stay-evidence|stay-territory-sources/);
  expect(stayCss).not.toMatch(/stay-evidence|stay-territory-sources/);
  expect(globalCss).not.toMatch(/\.stay-evidence(?:__[\w-]+)?\b|\.stay-territory-sources\b/);
  expect(legacyCss).toContain(".stay-evidence");
  expect(legacyCss).toContain(".stay-territory-sources");
});

test("legacy practical guidance selectors stay out of Astro global CSS", async () => {
  const globalCss = await readFile("src/styles/editorial-contracts.css", "utf8");
  const legacyCss = await readFile("../../assets/main.scss", "utf8");
  const practicalInclude = await readFile("../../_includes/trip/practical-info-card.html", "utf8");
  const egyptPage = await readFile("src/pages/egito/index.astro", "utf8");
  const moroccoPage = await readFile("src/pages/marrocos/index.astro", "utf8");

  expect(practicalInclude).toContain('class="practical-card"');
  expect(globalCss).not.toMatch(/\.practical-(?:grid|card|safety)\b/);
  expect(legacyCss).toContain(".practical-grid");
  expect(legacyCss).toContain(".practical-card");
  expect(legacyCss).toContain(".practical-safety");
  expect(egyptPage).not.toMatch(/practical-grid|practical-card|practical-safety/);
  expect(moroccoPage).not.toMatch(/practical-grid|practical-card|practical-safety/);
});

test("EmergencyContacts owns its Astro presentation independently of Liquid", async () => {
  const globalCss = await readFile("src/styles/editorial-contracts.css", "utf8");
  const legacyCss = await readFile("../../assets/main.scss", "utf8");
  const legacyInclude = await readFile("../../_includes/trip/emergency-contact.html", "utf8");
  const astroComponent = await readFile("src/components/EmergencyContacts.astro", "utf8");
  const astroCss = await readFile("src/components/EmergencyContacts.css", "utf8");
  const egyptPage = await readFile("src/pages/egito/index.astro", "utf8");

  expect(astroComponent).toContain('import "./EmergencyContacts.css";');
  expect(egyptPage).toContain('import EmergencyContacts from "../../components/EmergencyContacts.astro";');
  expect(egyptPage).toContain("<EmergencyContacts contacts={emergencyContacts");
  expect(astroCss).toContain(".emergency-contact-card");
  expect(globalCss).not.toMatch(/\.emergency-contacts(?:__[-\w]+)?\b|\.emergency-contact-card(?:__[-\w]+)?\b/);
  expect(legacyInclude).toContain('class="emergency-contact');
  expect(legacyCss).toContain(".emergency-contacts {");
  expect(legacyCss).toContain(".emergency-contact__note");
});

test("legacy transport summary, circuit timeline and price card CSS stay out of Astro global CSS", async () => {
  const globalCss = await readFile("src/styles/editorial-contracts.css", "utf8");
  const legacyCss = await readFile("../../assets/main.scss", "utf8");
  const transportInclude = await readFile("../../_includes/trip/transport-summary.html", "utf8");
  const circuitInclude = await readFile("../../_includes/trip/circuit-timeline.html", "utf8");
  const egyptPage = await readFile("src/pages/egito/index.astro", "utf8");
  const moroccoPage = await readFile("src/pages/marrocos/index.astro", "utf8");

  expect(transportInclude).toContain('class="transport-summary"');
  expect(circuitInclude).toContain('class="circuit-stages"');
  expect(globalCss).not.toMatch(/\.transport-summary(?:__[-\w]+)?\b/);
  expect(globalCss).not.toMatch(/\.circuit-stages\b|\.circuit-stage(?:__[-\w]+)?\b/);
  expect(globalCss).not.toMatch(/\.trip-price-card(?:__[-\w]+)?\b|\.trip-price-grid\b/);
  expect(legacyCss).toContain(".transport-summary");
  expect(legacyCss).toContain(".circuit-stages");
  expect(legacyCss).toContain(".trip-price-card");
  expect(egyptPage).not.toMatch(/transport-summary|circuit-stages|trip-price-card/);
  expect(moroccoPage).not.toMatch(/transport-summary|circuit-stages|trip-price-card/);
});


test("legacy VisitCard and visit chapter styles stay out of Astro global CSS", async () => {
  const globalCss = await readFile("src/styles/editorial-contracts.css", "utf8");
  const legacyCss = await readFile("../../assets/main.scss", "utf8");
  const visitInclude = await readFile("../../_includes/trip/visit-card.html", "utf8");
  const chapterInclude = await readFile("../../_includes/components/chapter-header.html", "utf8");
  const egyptPage = await readFile("src/pages/egito/index.astro", "utf8");
  const moroccoPage = await readFile("src/pages/marrocos/index.astro", "utf8");

  expect(visitInclude).toContain('class="visit-card"');
  expect(chapterInclude).toContain('class="trip-visit-chapter"');
  expect(globalCss).not.toMatch(/\\.trip-visit-chapter(?:__[\\w-]+)?\\b|\\.visit-card(?:__[\\w-]+)?\\b/);
  expect(legacyCss).toContain(".trip-visit-chapter {");
  expect(legacyCss).toContain(".visit-card {");
  expect(legacyCss).toContain(".visit-card__summary {");
  expect(egyptPage).not.toMatch(/trip-visit-chapter|visit-card/);
  expect(moroccoPage).not.toMatch(/trip-visit-chapter|visit-card/);
});

test("Jekyll homepage and catalog styles stay out of Astro global CSS", async () => {
  const globalCss = await readFile("src/styles/editorial-contracts.css", "utf8");
  const legacyCss = await readFile("../../assets/main.scss", "utf8");
  const legacyHome = await readFile("../../index.md", "utf8");
  const astroFiles = await collectAstroFiles("src");
  const astroMarkup = (
    await Promise.all(astroFiles.map((path) => readFile(path, "utf8")))
  ).join("\n");
  const legacySelectors =
    /\.(?:home-hero(?:[-\w]*)?|atlas-button|atlas-text-link|trip-overview|overview-stat|catalog-(?:controls|field|reset|meta)|trip-card(?:[-\w]*)?|status-pill|status--[\w-]+)\b/;

  expect(legacyHome).toContain('class="home-hero"');
  expect(legacyHome).toContain('class="trip-overview"');
  expect(legacyHome).toContain('class="catalog-controls"');
  expect(legacyHome).toContain('class="trip-card"');
  expect(globalCss).not.toMatch(legacySelectors);
  expect(astroMarkup).not.toMatch(legacySelectors);
  expect(globalCss).not.toContain(".section-eyebrow {");
  expect(legacyCss).toContain(".section-eyebrow {");
  expect(legacyCss).toContain(".home-hero {");
  expect(legacyCss).toContain(".trip-overview {");
  expect(legacyCss).toContain(".catalog-controls {");
  expect(legacyCss).toContain(".trip-card {");
  expect(legacyCss).toContain(".status-pill {");
});

test("legacy editorial contracts stay out of Astro global CSS", async () => {
  const globalCss = await readFile("src/styles/editorial-contracts.css", "utf8");
  const legacyCss = await readFile("../../assets/main.scss", "utf8");
  const egyptLegacy = await readFile("../../trips/egito.md", "utf8");
  const moroccoLegacy = await readFile("../../trips/marrocos.md", "utf8");
  const alertInclude = await readFile("../../_includes/components/alert.html", "utf8");
  const seasonalInclude = await readFile("../../_includes/trip/seasonal-comparison.html", "utf8");
  const flightsInclude = await readFile("../../_includes/trip/international-flights.html", "utf8");
  const tripLayout = await readFile("../../_layouts/trip.html", "utf8");
  const astroFiles = await collectAstroFiles("src");
  const astroMarkup = (
    await Promise.all(astroFiles.map((path) => readFile(path, "utf8")))
  ).join("\n");
  const legacyOnlySelectors =
    /\.(?:ticket-reference(?:__[\w-]+)?|ticket-status(?:--[\w-]+)?|table-scroll|trip-section-subtitle|atlas-alert(?:__[\w-]+|--[\w-]+)?|seasonal-comparison(?:__[\w-]+|--[\w-]+)?|trip-summary-grid|trip-summary-card(?:__[\w-]+)?|trip-summary-total|trip-summary-callout(?:--[\w-]+)?|trip-excursion-facts(?:__[\w-]+)?|flight-comparison)\b/;

  expect(egyptLegacy).toContain('class="ticket-reference"');
  expect(egyptLegacy).toContain('class="table-scroll"');
  expect(egyptLegacy).toContain("trip-section-subtitle");
  expect(moroccoLegacy).toContain('class="table-scroll"');
  expect(alertInclude).toContain('class="atlas-alert atlas-alert--');
  expect(seasonalInclude).toContain('class="seasonal-comparison"');
  expect(flightsInclude).toContain('class="flight-comparison"');
  expect(globalCss).not.toMatch(legacyOnlySelectors);
  expect(astroMarkup).not.toMatch(legacyOnlySelectors);
  expect(tripLayout).toContain('class="trip-content"');
  expect(tripLayout).toContain('class="section-eyebrow"');
  expect(globalCss).not.toContain(".trip-page--egypt .trip-content");
  expect(globalCss).not.toContain(".section-eyebrow");
  expect(astroMarkup).not.toContain("section-eyebrow");
  expect(astroMarkup).not.toContain("trip-page--egypt .trip-content");
  expect(astroMarkup).not.toContain("trip-content");
  expect(legacyCss).toContain(".trip-page--egypt .trip-content");
  expect(legacyCss).toContain(".section-eyebrow");
  expect(globalCss).toContain(".tabs__list");
  expect(globalCss).toContain(".trip-status-tag");
  expect(legacyCss).toContain(".ticket-reference {");
  expect(legacyCss).toContain(".table-scroll {");
  expect(legacyCss).toContain(".trip-section-subtitle {");
  expect(legacyCss).toContain(".atlas-alert {");
  expect(legacyCss).toContain(".seasonal-comparison {");
  expect(legacyCss).toContain(".trip-summary-grid");
  expect(legacyCss).toContain(".trip-excursion-facts");
});


test("remaining page-specific and legacy styles stay out of Astro global CSS", async () => {
  const globalCss = await readFile("src/styles/editorial-contracts.css", "utf8");
  const templateCss = await readFile("src/components/TripPageTemplate.css", "utf8");
  const legacyCss = await readFile("../../assets/main.scss", "utf8");
  const homepage = await readFile("../../index.md", "utf8");
  const tripLayout = await readFile("../../_layouts/trip.html", "utf8");
  const egyptPage = await readFile("src/pages/egito/index.astro", "utf8");

  expect(homepage).toContain('class="project-navigation"');
  expect(tripLayout).toContain('class="trip-breadcrumb"');
  expect(egyptPage).toContain('class="trip-summary-chips"');
  expect(templateCss).toContain(".trip-summary-chips");
  expect(globalCss).not.toContain(".experience-region");
  expect(globalCss).not.toContain(".project-navigation");
  expect(globalCss).not.toContain(".trip-breadcrumb");
  expect(globalCss).not.toContain(".trip-summary-chips");
  expect(globalCss).toContain(".trip-status-tag");
  expect(legacyCss).toContain(".experience-region {");
  expect(legacyCss).toContain(".project-navigation {");
  expect(legacyCss).toContain(".trip-breadcrumb {");
  expect(legacyCss).toContain(".trip-summary-chips {");
});

test("Jekyll theme shell and catalog helper styles stay out of Astro global CSS", async () => {
  const globalCss = await readFile("src/styles/editorial-contracts.css", "utf8");
  const legacyCss = await readFile("../../assets/main.scss", "utf8");
  const legacyHome = await readFile("../../index.md", "utf8");
  const astroFiles = await collectAstroFiles("src");
  const astroMarkup = (
    await Promise.all(astroFiles.map((path) => readFile(path, "utf8")))
  ).join("\n");
  const legacyOnlySelectors =
    /\.site-nav\s+\.page-link\b|\.page-content\b|\.catalog-empty(?:\[hidden\])?\b|\.catalog-note\b/;

  expect(legacyHome).toContain('class="catalog-empty"');
  expect(legacyHome).toContain('class="catalog-note"');
  expect(globalCss).not.toMatch(legacyOnlySelectors);
  expect(astroMarkup).not.toMatch(legacyOnlySelectors);
  expect(legacyCss).toContain(".site-nav .page-link");
  expect(legacyCss).toContain(".page-content {");
  expect(legacyCss).toContain(".page-content > p > img");
  expect(legacyCss).toContain(".catalog-empty {");
  expect(legacyCss).toContain(".catalog-note {");
});

test("Astro global tokens have one generated owner", async () => {
  const globalCss = await readFile("src/styles/global.css", "utf8");
  const editorialCss = await readFile("src/styles/editorial-contracts.css", "utf8");

  expect(globalCss).toContain('@import "./design-tokens.generated.css";');
  expect(globalCss).toContain('@import "./editorial-contracts.css";');
  expect(globalCss.indexOf("design-tokens.generated.css")).toBeLessThan(
    globalCss.indexOf("editorial-contracts.css"),
  );
  expect(editorialCss).not.toContain("--ds-primitive-color-ink:");
  expect(editorialCss).not.toContain("--ds-semantic-font-size-xs:");
  expect(editorialCss).not.toContain("--theme-map-route:");
  expect(
    editorialCss
      .split(String.fromCharCode(10))
      .some((line) => line.trim().startsWith("--ds-") || line.trim().startsWith("--theme-map-")),
  ).toBe(false);
});

test("Astro global base rules have one stylesheet owner", async () => {
  const globalCss = await readFile("src/styles/global.css", "utf8");
  const editorialCss = await readFile("src/styles/editorial-contracts.css", "utf8");

  expect(globalCss).toContain("text-decoration: underline;");
  expect(globalCss).toContain("text-underline-offset: 0.18em;");
  expect(editorialCss).not.toContain("body {");
  expect(editorialCss).not.toContain("a {");
  expect(editorialCss).not.toContain("a:hover {");
  expect(editorialCss).not.toContain("h1,");
  expect(editorialCss.split("@media (prefers-reduced-motion: reduce)").length - 1).toBe(1);
});

test("TripPageTemplate excludes legacy content wrapper selectors", async () => {
  const templateCss = await readFile("src/components/TripPageTemplate.css", "utf8");
  const legacyCss = await readFile("../../assets/main.scss", "utf8");
  const astroFiles = await collectAstroFiles("src");
  const astroMarkup = (
    await Promise.all(astroFiles.map((path) => readFile(path, "utf8")))
  ).join("\n");

  expect(templateCss).not.toContain(".trip-content");
  expect(templateCss).not.toContain("section-eyebrow");
  expect(astroMarkup).not.toContain("trip-content");
  expect(astroMarkup).not.toContain("section-eyebrow");
  expect(legacyCss).toContain(".trip-content");
  expect(legacyCss).toContain(".section-eyebrow");
});
