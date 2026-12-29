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
    if (component === "RegionCard") {
      expect(astro).toContain("astro-region-card__content");
      expect(astro).toContain("astro-region-card__eyebrow");
      expect(astro).toContain("astro-region-card__media");
      expect(astro).toContain("astro-region-card__placeholder");
      expect(css).toContain("height: 10rem");
      expect(css).toContain("min-height: 36rem");
      expect(css).toContain("height: 100%");
      expect(css).toContain("astro-region-card__summary");
      expect(css).toContain("border-top:");
      expect(css).toContain("min-height: 0");
      expect(css).not.toContain(".astro-region-card--primary");
      expect(astro).not.toContain("astro-region-card--primary");
    }
    expect(css).toContain("var(--ds-semantic-");
    if (component === "RegionSection") {
      expect(css).toContain("align-items: stretch");
      expect(astro).toContain("orderedRegions.length > 0");
      expect(css).toContain("scroll-snap-type: x mandatory");
      expect(css).toContain("astro-region-section__viewport--static");
      expect(astro).toContain("orderedRegions.length > 1");
      expect(astro).toContain("data-region-next");
    }
    expect(css).not.toMatch(/#[0-9a-f]{3,8}\b|\brgba?\s*\(/i);
  }
});
