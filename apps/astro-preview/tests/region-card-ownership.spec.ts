import { readFile } from "node:fs/promises";
import { expect, test } from "@playwright/test";

test("New editorial components own their Astro structure and CSS", async () => {
  for (const component of ["RegionCard", "RegionSection", "ClassificationBadge", "VisaCard", "CultureSafety", "SeasonalComparison"]) {
    const root = `src/components/${component}`;
    const astro = await readFile(`${root}/${component}.astro`, "utf8");
    const css = await readFile(`${root}/${component}.css`, "utf8");

    expect(astro).toContain(`import "./${component}.css";`);
    expect(astro).not.toMatch(/<style\b/i);
    expect(astro).not.toMatch(/\sstyle\s*=/i);
    expect(css).toContain(`astro-${component.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`).replace(/^-/, "")}`);
    expect(astro).not.toMatch(/global\\.css|editorial-contracts\\.css|preview-components\\.css|main\\.scss/i);
    expect(css).toContain("var(--ds-semantic-");
    if (component === "RegionSection") {
      expect(astro).toContain("orderedRegions.length > 0");
      expect(css).toContain("@media (max-width: 640px)");
      expect(css).toContain("grid-template-columns: minmax(0, 1fr)");
    }
    expect(css).not.toMatch(/#[0-9a-f]{3,8}\b|\brgba?\s*\(/i);
  }
});
