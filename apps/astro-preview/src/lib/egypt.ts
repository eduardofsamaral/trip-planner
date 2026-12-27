import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { loadTripDataset } from "../../../../packages/domain/src/dataset-loader.js";
import { parseHybridSource } from "../../../../packages/domain/src/hybrid-source-parser.js";
import { composePublicationDocument } from "../../../../packages/domain/src/publication-composition.js";
import { stageMarkedPublication } from "../../../../packages/domain/src/publication-staging.js";
import { createDomainSchemaValidators } from "../../../../packages/domain/src/schema-validation.js";

const repositoryRoot = resolve(process.cwd(), "../..");
const readRepositoryFile = (path: string) => readFileSync(resolve(repositoryRoot, path), "utf8");

/**
 * Loads the real Egypt source through the same schema, parser, staging and
 * composition boundaries validated by the domain package. This is build-time
 * data loading only; no Liquid or legacy HTML is evaluated.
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

  const source = readRepositoryFile("trips/egito.md");
  const parsed = parseHybridSource(source, {
    sourceId: "trip:egypt-2027",
    logicalPath: "trips/egito.md",
  });
  const stage = stageMarkedPublication(parsed, loaded.dataset.manifest.site_visibility ?? "withheld");
  const document = composePublicationDocument(loaded.dataset, stage);

  if (document.status === "blocked") {
    throw new Error("Composição do Egito bloqueada: " + document.issues.map((issue) => issue.message).join("; "));
  }

  return {
    document,
    stageSummary: {
      internalBlockCount: stage.internalBlockCount,
      unclassifiedRangeCount: stage.unclassifiedRanges.length,
      sourceSha256: parsed.sha256,
    },
  };
}
