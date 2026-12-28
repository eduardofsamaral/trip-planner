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
  const legacyCss = await readFile("../../../assets/main.scss", "utf8");
  const egyptPage = await readFile("src/pages/egito/index.astro", "utf8");

  expect(egyptPage).toContain('import TransportComparison from "../../components/TransportComparison/TransportComparison.astro";');
  expect(egyptPage).toContain("<TransportComparison");
  expect(globalCss).not.toMatch(/\.transport-card(?:__[-\w]+)?\b|\.transport-options\b|\.transport-option(?:[-_][\w-]+)?\b/);
  expect(legacyCss).toContain(".transport-card {");
  expect(legacyCss).toContain(".transport-options {");
  expect(legacyCss).toContain(".transport-option {");
});
