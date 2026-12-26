import Ajv2020Module, { type ValidateFunction } from "ajv/dist/2020.js";
import addFormats from "ajv-formats";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const schemaFiles = [
  "../schemas/common/id.schema.json",
  "../schemas/common/reference.schema.json",
  "../schemas/common/aggregate-envelope.schema.json",
  "../schemas/trip-manifest.schema.json",
] as const;

export type DomainSchemaName =
  | "id"
  | "reference"
  | "aggregate-envelope"
  | "trip-manifest";

const schemaNames: readonly DomainSchemaName[] = [
  "id",
  "reference",
  "aggregate-envelope",
  "trip-manifest",
];

export function createDomainSchemaValidators(): Record<
  DomainSchemaName,
  ValidateFunction
> {
  const Ajv2020 = Ajv2020Module.default;
  const ajv = new Ajv2020({ allErrors: true, strict: true });
  addFormats.default(ajv);

  const schemas = schemaFiles.map((relativePath) =>
    JSON.parse(
      readFileSync(new URL(relativePath, import.meta.url), "utf8"),
    ) as object,
  );

  for (const schema of schemas) {
    ajv.addSchema(schema);
  }

  return Object.fromEntries(
    schemaNames.map((name) => {
      const schema = schemas[schemaNames.indexOf(name)] as { $id: string };
      const validator = ajv.getSchema(schema.$id);
      if (!validator) {
        throw new Error(`Schema was not compiled: ${schema.$id}`);
      }
      return [name, validator];
    }),
  ) as Record<DomainSchemaName, ValidateFunction>;
}

export function schemaFilePath(relativePath: string): string {
  return fileURLToPath(new URL(relativePath, import.meta.url));
}
