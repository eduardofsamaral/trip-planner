import { readFileSync, readdirSync } from "node:fs";
import { resolve } from "node:path";
import { loadTripDataset } from "../../../../packages/domain/src/dataset-loader.js";
import { composePublicationDocument } from "../../../../packages/domain/src/publication-composition.js";
import { createDomainSchemaValidators } from "../../../../packages/domain/src/schema-validation.js";
import { parsePublicationPlan } from "../../../../packages/domain/src/publication-plan.js";
import { enrichFoodEditorialCategories } from "./food-category-enrichment.js";

const repositoryRoot = resolve(process.cwd(), "../..");
const readRepositoryFile = (path: string) => readFileSync(resolve(repositoryRoot, path), "utf8");
function readEditorialTree(directory: string): string[] {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const path = resolve(directory, entry.name);
    if (entry.isDirectory()) return readEditorialTree(path);
    return entry.isFile() && entry.name.endsWith(".md") ? [readFileSync(path, "utf8")] : [];
  });
}

/** Loads Egypt from global catalogs, responsibility-split trip data and editorial Markdown. */
export function loadEgyptPreview() {
  const validators = createDomainSchemaValidators(
    resolve(repositoryRoot, "packages/domain/schemas"),
  );
  const loaded = loadTripDataset(
    {
      manifestYaml: readRepositoryFile("data/trips/egito/manifest.yaml"),
      sharedAggregateYamls: [
        readRepositoryFile("data/shared/countries.yaml"),
        readRepositoryFile("data/shared/places.yaml"),
        readRepositoryFile("data/shared/experiences.yaml"),
      ],
      aggregateYamls: [
        readRepositoryFile("data/trips/egito/trip.yaml"),
        readRepositoryFile("data/trips/egito/itinerary.yaml"),
        readRepositoryFile("data/trips/egito/experiences.yaml"),
        readRepositoryFile("data/trips/egito/transport.yaml"),
        readRepositoryFile("data/trips/egito/transport-options.yaml"),
        readRepositoryFile("data/trips/egito/stays-and-food.yaml"),
        readRepositoryFile("data/trips/egito/regions.yaml"),
        readRepositoryFile("data/trips/egito/local-transport.yaml"),
        readRepositoryFile("data/trips/egito/budget.yaml"),
        readRepositoryFile("data/trips/egito/preparation.yaml"),
        readRepositoryFile("data/trips/egito/evidence.yaml"),
        readRepositoryFile("data/trips/egito/decisions.yaml"),
        readRepositoryFile("data/trips/egito/seasonality.yaml"),
        readRepositoryFile("data/trips/egito/media.yaml"),
      ],
      editorialMarkdowns: readEditorialTree(resolve(repositoryRoot, "editorial/trips/egypt-2027")),
    },
    validators,
  );
  const blockingIssues = loaded.issues.filter((item) => item.severity === "blocking");
  if (!loaded.dataset || blockingIssues.length > 0) {
    throw new Error(
      "Dataset canônico de Egypt inválido: " +
        blockingIssues.map((item) => item.message).join("; "),
    );
  }
  const planResult = parsePublicationPlan(
    readRepositoryFile("data/trips/egito/publication.yaml"),
    validators.get("https://trip-planner.local/schemas/publication-plan.schema.json"),
  );
  if (!planResult.plan || planResult.issues.length > 0) {
    throw new Error(
      "Publication Plan de Egypt inválido: " +
        planResult.issues.map((item) => item.message).join("; "),
    );
  }
  const document = composePublicationDocument(loaded.dataset, planResult.plan);
  if (document.status === "blocked") {
    throw new Error(
      "Composição de Egypt bloqueada: " + document.issues.map((item) => item.message).join("; "),
    );
  }
  const domainRecords = [...(loaded.dataset.sharedRecords ?? []), ...loaded.dataset.records];
  return {
    document: enrichFoodEditorialCategories(document, domainRecords),
    publicationPlan: planResult.plan,
    domainRecords,
  };
}
