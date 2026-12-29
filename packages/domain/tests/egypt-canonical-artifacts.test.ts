import { spawnSync } from "node:child_process";
import { readFileSync, readdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { loadTripDataset } from "../src/dataset-loader.js";

const root = new URL("../../../", import.meta.url);
const canonicalPath = (name: string) =>
  fileURLToPath(new URL("data/trips/egito/" + name, root));
const repositoryPath = (name: string) => fileURLToPath(new URL(name, root));
function readEditorialTree(directory: string): string[] {
  const absolute = repositoryPath(directory);
  return readdirSync(absolute, { withFileTypes: true }).flatMap((entry) => {
    const path = absolute + "/" + entry.name;
    if (entry.isDirectory()) return readEditorialTree(directory + "/" + entry.name);
    return entry.isFile() && entry.name.endsWith(".md") ? [readFileSync(path, "utf8")] : [];
  });
}
const converterPath = fileURLToPath(new URL("../scripts/migrate-egypt.mjs", import.meta.url));

describe("Egypt committed canonical artifacts", () => {
  it("preserves deterministic source provenance and validates the responsibility-split artifacts", () => {
    const converted = spawnSync(process.execPath, [converterPath, "--check"], {
      cwd: fileURLToPath(new URL("..", import.meta.url)),
      encoding: "utf8",
      maxBuffer: 10 * 1024 * 1024,
    });
    expect(converted.status, converted.stderr).toBe(0);

    const generated = JSON.parse(converted.stdout) as {
      manifestYaml: string;
      sharedYaml: string;
      tripYaml: string;
      editorialMarkdown: string;
      traceabilityJson: string;
      sourceSha: string;
    };

    expect(generated.sourceSha).toBe("be5fe739b11bea43da5835f6c39e348c241745233cb6b91d747500f7eb2b4750");
    expect(readFileSync(canonicalPath("manifest.yaml"), "utf8")).toBe(generated.manifestYaml);
    expect(readFileSync(canonicalPath("editorial-source.md"), "utf8")).toBe(generated.editorialMarkdown);
    const generatedTraceability = JSON.parse(generated.traceabilityJson) as Record<string, any>;
    const committedTraceability = JSON.parse(readFileSync(canonicalPath("traceability.json"), "utf8")) as Record<string, any>;
    expect(committedTraceability.source_sha256).toBe(generated.sourceSha);
    expect(committedTraceability.frontmatter_units).toEqual(generatedTraceability.frontmatter_units);
    expect(committedTraceability.field_provenance).toEqual(generatedTraceability.field_provenance);
    expect(committedTraceability.editorial_body).toEqual(generatedTraceability.editorial_body);
    expect(committedTraceability.explicit_non_mappings).toEqual(generatedTraceability.explicit_non_mappings);
    expect(committedTraceability.summary).toMatchObject(generatedTraceability.summary);
    expect(committedTraceability.pending).toEqual([]);
    expect(committedTraceability.editorial_page_mappings).toMatchObject({
      transport: {
        path: "editorial/trips/egypt-2027/transport.md",
        source_pointers: expect.any(Array),
      },
      preparation: {
        path: "editorial/trips/egypt-2027/preparation.md",
        source_pointers: expect.any(Array),
      },
      overview: { path: "editorial/trips/egypt-2027/overview.md" },
      budget: { path: "editorial/trips/egypt-2027/budget.md" },
    });
    expect(committedTraceability.editorial_page_mappings.transport.source_pointers).toHaveLength(51);
    expect(committedTraceability.editorial_page_mappings.preparation.source_pointers).toHaveLength(12);
    expect(committedTraceability.migration_status).toBe("complete");
    expect(committedTraceability.summary).toMatchObject({
      pending_frontmatter_fields: 0,
      migrated_editorial_documents: 4,
      migrated_editorial_records: 31,
    });

    const loaded = loadTripDataset({
      manifestYaml: readFileSync(canonicalPath("manifest.yaml"), "utf8"),
      sharedAggregateYamls: [
        readFileSync(repositoryPath("data/shared/countries.yaml"), "utf8"),
        readFileSync(repositoryPath("data/shared/places.yaml"), "utf8"),
        readFileSync(repositoryPath("data/shared/experiences.yaml"), "utf8"),
      ],
      aggregateYamls: [
        "trip.yaml", "itinerary.yaml", "experiences.yaml", "transport.yaml", "transport-options.yaml",
        "stays-and-food.yaml", "budget.yaml", "preparation.yaml",
        "evidence.yaml", "decisions.yaml", "media.yaml",
      ].map((name) => readFileSync(canonicalPath(name), "utf8")),
      editorialMarkdowns: readEditorialTree("editorial/trips/egypt-2027"),
    });
    const blocking = loaded.issues.filter((issue) => issue.severity === "blocking");
    expect(blocking, JSON.stringify(blocking, null, 2)).toEqual([]);
    expect(loaded.dataset?.manifest.trip_id).toBe("egypt-2027");
    expect(loaded.dataset?.records.filter((record) => record.type === "DayPlan")).toHaveLength(16);
    expect(loaded.dataset?.records.filter((record) => record.type === "TransportLeg")).toHaveLength(3);
    const transportGroups = loaded.dataset?.records.filter((record) => record.type === "TransportOptionGroup") ?? [];
    expect(transportGroups.map((record) => record.id)).toEqual(expect.arrayContaining([
      "egypt-2027:transport-option-group:international-outbound",
      "egypt-2027:transport-option-group:international-return",
      "egypt-2027:transport-option-group:cairo-aswan",
      "egypt-2027:transport-option-group:luxor-cairo",
      "egypt-2027:transport-option-group:aswan-luxor",
    ]));
    expect(transportGroups).toHaveLength(5);
    const outboundFlights = transportGroups.find((record) => record.id === "egypt-2027:transport-option-group:international-outbound");
    const returnFlights = transportGroups.find((record) => record.id === "egypt-2027:transport-option-group:international-return");
    expect(outboundFlights?.supporting_sections).toEqual(expect.arrayContaining([
      expect.objectContaining({ id: "arrival-airports", presentation: "cards" }),
      expect.objectContaining({ id: "arrival-logistics", presentation: "bullets" }),
    ]));
    expect(returnFlights?.supporting_sections).toEqual(expect.arrayContaining([
      expect.objectContaining({ id: "return-buffer", presentation: "bullets" }),
    ]));
    for (const group of transportGroups) {
      for (const option of group.options as Array<Record<string, unknown>>) {
        expect(option.booking_status).toBe("not_booked");
        expect(option.evidence_refs).toEqual(expect.arrayContaining([
          expect.objectContaining({ scope: "trip", type: "Evidence" }),
        ]));
      }
    }
    const budgetItems = loaded.dataset?.records.filter((record) => record.type === "BudgetItem") ?? [];
    const summaries = loaded.dataset?.records.filter((record) => record.type === "TripBudgetSummary") ?? [];
    expect(summaries).toHaveLength(1);
    const summary = summaries[0]!;
    expect(summary.status).toBe("complete");
    expect(summary.amount_min).toBe(37222);
    expect(summary.amount_max).toBe(53832);
    expect(summary.party_size).toBe(2);
    const publishedBudgetIds = [
      ...((summary.included_item_refs as Array<{ id: string }>).map((reference) => reference.id)),
      ...((summary.optional_item_refs as Array<{ id: string }>).map((reference) => reference.id)),
    ];
    expect(publishedBudgetIds).toHaveLength(24);
    expect(new Set(publishedBudgetIds).size).toBe(24);
    expect(budgetItems.filter((record) => publishedBudgetIds.includes(record.id))).toHaveLength(24);
    expect(budgetItems.some((record) => record.category === "trip_total")).toBe(false);
    const includedItems = budgetItems.filter((record) =>
      (summary.included_item_refs as Array<{ id: string }>).some((reference) => reference.id === record.id),
    );
    expect(includedItems.map((item) => item.category)).toEqual(expect.arrayContaining([
      "international_airfare", "accommodation", "meals", "domestic_transport",
      "excursions", "attraction_admission", "visa", "travel_insurance", "other_expenses",
    ]));
    for (const item of budgetItems.filter((record) => publishedBudgetIds.includes(record.id))) {
      expect(item.quantity).toBe(item.cost_scope === "per_person" ? 2 : 1);
      expect(item.evidence_refs).toEqual(expect.arrayContaining([expect.objectContaining({ scope: "trip", type: "Evidence" })]));
    }
  });
});
