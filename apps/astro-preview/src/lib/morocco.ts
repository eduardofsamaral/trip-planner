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

/** Loads Morocco from global catalogs, responsibility-split trip data and editorial Markdown. */
export function loadMoroccoPreview() {
  const validators = createDomainSchemaValidators(
    resolve(repositoryRoot, "packages/domain/schemas"),
  );
  const loaded = loadTripDataset(
    {
      manifestYaml: readRepositoryFile("data/trips/marrocos/manifest.yaml"),
      sharedAggregateYamls: [
        readRepositoryFile("data/shared/countries.yaml"),
        readRepositoryFile("data/shared/places.yaml"),
        readRepositoryFile("data/shared/experiences.yaml"),
      ],
      aggregateYamls: [
        readRepositoryFile("data/trips/marrocos/trip.yaml"),
        readRepositoryFile("data/trips/marrocos/itinerary.yaml"),
        readRepositoryFile("data/trips/marrocos/experiences.yaml"),
        readRepositoryFile("data/trips/marrocos/transport.yaml"),
        readRepositoryFile("data/trips/marrocos/stays-and-food.yaml"),
        readRepositoryFile("data/trips/marrocos/budget.yaml"),
        readRepositoryFile("data/trips/marrocos/preparation.yaml"),
        readRepositoryFile("data/trips/marrocos/evidence.yaml"),
        readRepositoryFile("data/trips/marrocos/decisions.yaml"),
        readRepositoryFile("data/trips/marrocos/media.yaml"),
      ],
      editorialMarkdowns: readEditorialTree(
        resolve(repositoryRoot, "editorial/trips/morocco-2027"),
      ),
    },
    validators,
  );
  const blockingIssues = loaded.issues.filter((item) => item.severity === "blocking");
  if (!loaded.dataset || blockingIssues.length > 0) {
    throw new Error(
      "Dataset canônico de Morocco inválido: " +
        blockingIssues.map((item) => item.message).join("; "),
    );
  }
  const planResult = parsePublicationPlan(
    readRepositoryFile("data/trips/marrocos/publication.yaml"),
    validators.get("https://trip-planner.local/schemas/publication-plan.schema.json"),
  );
  if (!planResult.plan || planResult.issues.length > 0) {
    throw new Error(
      "Publication Plan de Morocco inválido: " +
        planResult.issues.map((item) => item.message).join("; "),
    );
  }
  const document = composePublicationDocument(loaded.dataset, planResult.plan);
  if (document.status === "blocked") {
    throw new Error(
      "Composição de Morocco bloqueada: " + document.issues.map((item) => item.message).join("; "),
    );
  }
  const domainRecords = [...(loaded.dataset.sharedRecords ?? []), ...loaded.dataset.records];
  return {
    document: enrichFoodEditorialCategories(document, domainRecords),
    publicationPlan: planResult.plan,
    domainRecords,
  };
}
