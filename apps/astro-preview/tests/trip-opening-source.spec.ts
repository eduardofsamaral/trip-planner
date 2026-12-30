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

    expect(manifest, slug + " manifest must define the canonical summary").toMatch(/["']?summary["']?\s*:/);
    expect(manifest, slug + " manifest must define the canonical subtitle").toMatch(/["']?subtitle["']?\s*:/);
    expect(page, slug + " page must render TripManifest.summary").toContain("{trip.summary}");
    expect(page, slug + " page must render TripManifest.subtitle").toContain("{trip.subtitle}");
    expect(page, slug + " page must not hardcode Morocco summary copy").not.toContain(
      "Uma jornada pelo Marrocos que combina",
    );
    expect(page, slug + " page must not hardcode Egypt summary copy").not.toContain(
      "Das pirâmides de Gizé aos templos do Alto Egito",
    );
    expect(page, slug + " page must not hardcode editorial subtitle copy").not.toContain(
      "Entre as pirâmides e o Vale do Nilo",
    );
  }
});
