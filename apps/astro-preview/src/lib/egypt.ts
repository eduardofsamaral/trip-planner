import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { loadTripDataset } from "../../../../packages/domain/src/dataset-loader.js";
import { composePublicationDocument } from "../../../../packages/domain/src/publication-composition.js";
import { createDomainSchemaValidators } from "../../../../packages/domain/src/schema-validation.js";
import { parsePublicationPlan } from "../../../../packages/domain/src/publication-plan.js";

const repositoryRoot = resolve(process.cwd(), "../..");
const readRepositoryFile = (path: string) => readFileSync(resolve(repositoryRoot, path), "utf8");

/**
 * Loads Egypt exclusively from validated canonical/editorial aggregates and
 * its explicit Publication Plan. The Markdown source is not read by Astro.
 */
export function loadEgyptPreview() {
  const validators = createDomainSchemaValidators(resolve(repositoryRoot, "packages/domain/schemas"));
  const loaded = loadTripDataset({
    manifestYaml: readRepositoryFile("data/trips/egito/manifest.yaml"),
    sharedAggregateYamls: [readRepositoryFile("data/trips/egito/shared.yaml"), readRepositoryFile("data/trips/egito/shared-editorial.yaml")],
    aggregateYamls: [
      readRepositoryFile("data/trips/egito/trip.yaml"),
      readRepositoryFile("data/trips/egito/domain.yaml"),
      readRepositoryFile("data/trips/egito/editorial.yaml"),
    ],
  }, validators);

  const blockingIssues = loaded.issues.filter((issue) => issue.severity === "blocking");
  if (!loaded.dataset || blockingIssues.length > 0) {
    throw new Error("Dataset canônico do Egito inválido: " + blockingIssues.map((issue) => issue.message).join("; "));
  }

  const planResult = parsePublicationPlan(
    readRepositoryFile("data/trips/egito/publication.yaml"),
    validators.get("https://trip-planner.local/schemas/publication-plan.schema.json"),
  );
  if (!planResult.plan || planResult.issues.length > 0) {
    throw new Error("Publication Plan do Egito inválido: " + planResult.issues.map((issue) => issue.message).join("; "));
  }

  const document = composePublicationDocument(loaded.dataset, planResult.plan);

  if (document.status === "blocked") {
    throw new Error("Composição do Egito bloqueada: " + document.issues.map((issue) => issue.message).join("; "));
  }

  return {
    document,
    publicationPlan: planResult.plan,
  };
}
