import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { loadTripDataset } from "../src/dataset-loader.js";
import { parseHybridSource } from "../src/hybrid-source-parser.js";
import { stageMarkedPublication } from "../src/publication-staging.js";
import { composePublicationDocument } from "../src/publication-composition.js";

const root = new URL("../../../", import.meta.url);
const read = (path: string) => readFileSync(fileURLToPath(new URL(path, root)), "utf8");

describe("Egypt typed editorial aggregate", () => {
  it("loads the three city fiches with resolved Place and VisitGroup relations", () => {
    const loaded = loadTripDataset({
      manifestYaml: read("data/trips/egito/manifest.yaml"),
      sharedAggregateYamls: [read("data/trips/egito/shared.yaml")],
      aggregateYamls: [
        read("data/trips/egito/trip.yaml"),
        read("data/trips/egito/editorial.yaml"),
      ],
    });
    const blocking = loaded.issues.filter((issue) => issue.severity === "blocking");
    expect(blocking, JSON.stringify(blocking, null, 2)).toEqual([]);
    const attractionPlaces = (loaded.dataset!.sharedRecords ?? []).filter((record) => record.type === "Place" && ["place:attraction:pyramids-giza", "place:attraction:giza-plateau", "place:attraction:great-sphinx"].includes(record.id));
    expect(attractionPlaces.map((record) => record.id)).toEqual([
      "place:attraction:pyramids-giza",
      "place:attraction:giza-plateau",
      "place:attraction:great-sphinx",
    ]);
    expect(attractionPlaces.every((record) => (record.parent as { id?: string } | undefined)?.id === "place:city:cairo-giza")).toBe(true);
    const cityEditorial = loaded.dataset!.records.filter((record) => record.type === "CityEditorial");
    expect(cityEditorial.map((record) => record.id)).toEqual([
      "egypt-2027:editorial:cairo-gize",
      "egypt-2027:editorial:aswan",
      "egypt-2027:editorial:luxor",
    ]);
    for (const record of cityEditorial) {
      expect(record.subject_refs).toHaveLength(2);
      expect(record.sections).toBeTruthy();
    }
  });

  it("keeps the trip partial until every selected public block is composed", () => {
    const loaded = loadTripDataset({
      manifestYaml: read("data/trips/egito/manifest.yaml"),
      sharedAggregateYamls: [read("data/trips/egito/shared.yaml")],
      aggregateYamls: [
        read("data/trips/egito/trip.yaml"),
        read("data/trips/egito/editorial.yaml"),
      ],
    });
    expect(loaded.dataset).toBeTruthy();
    const source = read("trips/egito.md");
    const parsed = parseHybridSource(source, {
      sourceId: "trip:egypt-2027",
      logicalPath: "trips/egito.md",
    });
    const stage = stageMarkedPublication(parsed, loaded.dataset!.manifest.site_visibility ?? "withheld");
    const publication = composePublicationDocument(loaded.dataset!, stage);
    expect(stage.selectedBlocks).toHaveLength(5);
    expect(publication.status).toBe("partial");
    expect(publication.coverage.uncomposedEditorialBlocks).toHaveLength(5);
    expect(publication.coverage.editorialRecordCount).toBe(3);
  }, 20000);
  it("reports PUBLIC-01 as partially structured, not fully structured", () => {
    const traceability = JSON.parse(read("data/trips/egito/editorial-traceability.json")) as {
      source: { sha256: string };
      records: Array<{ source_block: number; publication: { eligible: boolean } }>;
      coverage: {
        selected_public_blocks: number;
        fully_structured_public_blocks: number[];
        partially_structured_public_blocks: number[];
        unstructured_public_blocks: number[];
        structured_editorial_record_count: number;
        internal_content_included: boolean;
        publication_status: string;
        publication_eligible: boolean;
      };
    };
    const source = read("trips/egito.md");
    expect(traceability.source.sha256).toBe(createHash("sha256").update(source, "utf8").digest("hex"));
    expect(traceability.coverage).toMatchObject({
      selected_public_blocks: 5,
      fully_structured_public_blocks: [],
      partially_structured_public_blocks: [1],
      unstructured_public_blocks: [2, 3, 4, 5],
      structured_editorial_record_count: 3,
      internal_content_included: false,
      publication_status: "partial",
      publication_eligible: false,
    });
    expect(traceability.records).toHaveLength(3);
    expect(traceability.records.every((record) => record.source_block === 1 && record.publication.eligible === false)).toBe(true);
  });

});
