import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { loadTripDataset } from "../../../../packages/domain/src/dataset-loader.js";
import { composePublicationDocument } from "../../../../packages/domain/src/publication-composition.js";
import { createDomainSchemaValidators } from "../../../../packages/domain/src/schema-validation.js";
import { parsePublicationPlan } from "../../../../packages/domain/src/publication-plan.js";

const repositoryRoot = resolve(process.cwd(), "../..");
const readRepositoryFile = (path: string) => readFileSync(resolve(repositoryRoot, path), "utf8");

/** Loads Morocco from structured aggregates only; the Markdown source is never read by Astro. */
export function loadMoroccoPreview() {
  const validators = createDomainSchemaValidators(resolve(repositoryRoot, "packages/domain/schemas"));
  const loaded = loadTripDataset({
    manifestYaml: readRepositoryFile("data/trips/marrocos/manifest.yaml"),
    sharedAggregateYamls: [readRepositoryFile("data/trips/marrocos/shared.yaml")],
    aggregateYamls: [
      readRepositoryFile("data/trips/marrocos/trip.yaml"),
      readRepositoryFile("data/trips/marrocos/domain.yaml"),
      readRepositoryFile("data/trips/marrocos/editorial.yaml"),
    ],
  }, validators);

  const blockingIssues = loaded.issues.filter((issue) => issue.severity === "blocking");
  if (!loaded.dataset || blockingIssues.length > 0) {
    throw new Error("Dataset canônico de Marrocos inválido: " + blockingIssues.map((issue) => issue.message).join("; "));
  }

  const planResult = parsePublicationPlan(
    readRepositoryFile("data/trips/marrocos/publication.yaml"),
    validators.get("https://trip-planner.local/schemas/publication-plan.schema.json"),
  );
  if (!planResult.plan || planResult.issues.length > 0) {
    throw new Error("Publication Plan de Marrocos inválido: " + planResult.issues.map((issue) => issue.message).join("; "));
  }

  const document = composePublicationDocument(loaded.dataset, planResult.plan);
  if (document.status === "blocked") {
    throw new Error("Composição de Marrocos bloqueada: " + document.issues.map((issue) => issue.message).join("; "));
  }

  return { document, publicationPlan: planResult.plan };
}
