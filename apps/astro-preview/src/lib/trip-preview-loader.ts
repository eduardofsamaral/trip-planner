import { readFileSync, readdirSync } from "node:fs";
import { resolve } from "node:path";
import { loadTripDataset } from "../../../../packages/domain/src/dataset-loader.js";
import { composePublicationDocument } from "../../../../packages/domain/src/publication-composition.js";
import { createDomainSchemaValidators } from "../../../../packages/domain/src/schema-validation.js";
import { parsePublicationPlan } from "../../../../packages/domain/src/publication-plan.js";
import { enrichFoodEditorialCategories } from "./food-category-enrichment.js";

const repositoryRoot = resolve(process.cwd(), "../..");

export interface TripPreviewLoaderConfig {
  tripName: string;
  tripId: string;
  dataDirectory: string;
  editorialDirectory: string;
  aggregateFiles: readonly string[];
}

function readRepositoryFile(path: string): string {
  return readFileSync(resolve(repositoryRoot, path), "utf8");
}

function readEditorialTree(directory: string): string[] {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const path = resolve(directory, entry.name);
    if (entry.isDirectory()) return readEditorialTree(path);
    return entry.isFile() && entry.name.endsWith(".md")
      ? [readFileSync(path, "utf8")]
      : [];
  });
}

/**
 * Shared filesystem-to-publication pipeline for Astro trip previews.
 * Per-trip aggregate inventories remain explicit configuration; the validated
 * Publication Plan remains the sole authority for published content and order.
 */
export function loadTripPreview(config: TripPreviewLoaderConfig) {
  const validators = createDomainSchemaValidators(
    resolve(repositoryRoot, "packages/domain/schemas"),
  );
  const dataPath = (file: string) => `${config.dataDirectory}/${file}`;
  const loaded = loadTripDataset(
    {
      manifestYaml: readRepositoryFile(dataPath("manifest.yaml")),
      sharedAggregateYamls: [
        readRepositoryFile("data/shared/countries.yaml"),
        readRepositoryFile("data/shared/places.yaml"),
        readRepositoryFile("data/shared/experiences.yaml"),
      ],
      aggregateYamls: config.aggregateFiles.map((file) =>
        readRepositoryFile(dataPath(file)),
      ),
      editorialMarkdowns: readEditorialTree(
        resolve(repositoryRoot, config.editorialDirectory),
      ),
    },
    validators,
  );

  const blockingIssues = loaded.issues.filter((item) => item.severity === "blocking");
  if (!loaded.dataset || blockingIssues.length > 0) {
    throw new Error(
      `Dataset canônico de ${config.tripName} inválido: ` +
        blockingIssues.map((item) => item.message).join("; "),
    );
  }

  const planResult = parsePublicationPlan(
    readRepositoryFile(dataPath("publication.yaml")),
    validators.get("https://trip-planner.local/schemas/publication-plan.schema.json"),
  );
  if (!planResult.plan || planResult.issues.length > 0) {
    throw new Error(
      `Publication Plan de ${config.tripName} inválido: ` +
        planResult.issues.map((item) => item.message).join("; "),
    );
  }

  const document = composePublicationDocument(loaded.dataset, planResult.plan);
  if (document.status === "blocked") {
    throw new Error(
      `Composição de ${config.tripName} bloqueada: ` +
        document.issues.map((item) => item.message).join("; "),
    );
  }

  const domainRecords = [...(loaded.dataset.sharedRecords ?? []), ...loaded.dataset.records];
  return {
    document: enrichFoodEditorialCategories(document, domainRecords),
    publicationPlan: planResult.plan,
    domainRecords,
  };
}
