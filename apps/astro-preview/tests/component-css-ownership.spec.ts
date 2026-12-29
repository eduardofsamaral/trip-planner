import { readFile } from "node:fs/promises";
import { expect, test } from "@playwright/test";

const componentRoot = "src/components/TransportComparison";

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
  const legacyCss = await readFile("../../assets/main.scss", "utf8");
  const egyptPage = await readFile("src/pages/egito/index.astro", "utf8");

  expect(egyptPage).toContain('import TransportComparison from "../../components/TransportComparison/TransportComparison.astro";');
  expect(egyptPage).toContain("<TransportComparison");
  expect(globalCss).not.toMatch(/\.transport-card(?:__[-\w]+)?\b|\.transport-options\b|\.transport-option(?:[-_][\w-]+)?\b/);
  expect(legacyCss).toContain(".transport-card {");
  expect(legacyCss).toContain(".transport-options {");
  expect(legacyCss).toContain(".transport-option {");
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

test("legacy international flight and excursion fact selectors stay out of Astro global CSS", async () => {
  const globalCss = await readFile("src/styles/editorial-contracts.css", "utf8");
  const legacyCss = await readFile("../../assets/main.scss", "utf8");
  const flightsInclude = await readFile("../../_includes/trip/international-flights.html", "utf8");
  const egyptPage = await readFile("src/pages/egito/index.astro", "utf8");
  const moroccoPage = await readFile("src/pages/marrocos/index.astro", "utf8");

  expect(flightsInclude).toContain('class="flight-comparison"');
  expect(flightsInclude).toContain('class="flight-option');
  expect(globalCss).not.toMatch(/\.flight-(?:comparison|leg|option)(?:__[-\w]+|--[-\w]+)?\b/);
  expect(globalCss).not.toMatch(/\.trip-excursion-facts\b/);
  expect(legacyCss).toContain(".flight-comparison");
  expect(legacyCss).toContain(".flight-option");
  expect(legacyCss).toContain(".trip-excursion-facts");
  expect(egyptPage).not.toMatch(/flight-comparison|flight-option|trip-excursion-facts/);
  expect(moroccoPage).not.toMatch(/flight-comparison|flight-option|trip-excursion-facts/);
});
