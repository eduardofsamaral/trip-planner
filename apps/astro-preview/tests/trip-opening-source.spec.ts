import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { expect, test } from "@playwright/test";

const repositoryRoot = resolve(process.cwd(), "../..");

test("Egypt and Morocco Astro openings consume canonical TripManifest copy", () => {
  for (const slug of ["egito", "marrocos"]) {
    const page = readFileSync(
      resolve(repositoryRoot, "apps/astro-preview/src/pages", slug, "index.astro"),
      "utf8",
    );
    const manifest = readFileSync(
      resolve(repositoryRoot, "data/trips", slug, "manifest.yaml"),
      "utf8",
    );

    expect(manifest, `${slug} manifest must define the canonical summary`).toMatch(/["\\u0027]?summary["\\u0027]?\\s*:/);
    expect(manifest, `${slug} manifest must define the canonical subtitle`).toMatch(/["\\u0027]?subtitle["\\u0027]?\\s*:/);
    expect(page, `${slug} page must render TripManifest.summary`).toContain("{trip.summary}");
    expect(page, `${slug} page must render TripManifest.subtitle`).toContain("{trip.subtitle}");
    expect(page, `${slug} page must not define editorial copy as local literals`).not.toMatch(
      /<p class="trip-hero__(?:subtitle|summary)">[^<{]+<\\/p>/,
    );
  }
});
