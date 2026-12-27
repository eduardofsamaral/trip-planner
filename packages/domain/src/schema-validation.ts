import Ajv2020Module, { type ValidateFunction } from "ajv/dist/2020.js";
import addFormats from "ajv-formats";
import { readFileSync, readdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const schemaDirectory = fileURLToPath(new URL("../schemas/", import.meta.url));

function collectSchemaFiles(directory: string): string[] {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const path = join(directory, entry.name);
    return entry.isDirectory()
      ? collectSchemaFiles(path)
      : entry.name.endsWith(".schema.json")
        ? [path]
        : [];
  });
}

export function createDomainSchemaValidators(directory: string = schemaDirectory): Map<string, ValidateFunction> {
  const Ajv2020 = Ajv2020Module.default;
  const ajv = new Ajv2020({ allErrors: true, strict: true });
  addFormats.default(ajv);

  const schemas = collectSchemaFiles(directory).map((path) =>
    JSON.parse(readFileSync(path, "utf8")) as { $id: string },
  );

  for (const schema of schemas) ajv.addSchema(schema);

  const validators = new Map<string, ValidateFunction>();
  for (const schema of schemas) {
    const validator = ajv.getSchema(schema.$id);
    if (!validator) throw new Error(`Schema was not compiled: ${schema.$id}`);
    validators.set(schema.$id, validator);
  }
  return validators;
}

export function schemaFilePath(relativePath: string): string {
  return fileURLToPath(new URL(relativePath, import.meta.url));
}

export function schemaDirectoryPath(): string {
  return dirname(schemaDirectory);
}
