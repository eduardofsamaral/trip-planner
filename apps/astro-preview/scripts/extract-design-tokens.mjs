import { createHash } from "node:crypto";
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const scriptDirectory = dirname(fileURLToPath(import.meta.url));
const repositoryRoot = resolve(scriptDirectory, "../../..");
const sourcePath = resolve(repositoryRoot, "assets/main.scss");
const outputPath = resolve(scriptDirectory, "../src/styles/design-tokens.generated.css");
const source = readFileSync(sourcePath, "utf8");
const match = source.match(/:root\s*\{[\s\S]*?\n\}/);

if (!match) {
  throw new Error("Não foi possível localizar o bloco :root em assets/main.scss.");
}

const tokenBlock = match[0];
const tokenCount = (tokenBlock.match(/--[\w-]+\s*:/g) ?? []).length;
if (tokenCount < 50) {
  throw new Error("Bloco de tokens inesperado: apenas " + tokenCount + " propriedades encontradas.");
}

const sourceHash = createHash("sha256").update(tokenBlock).digest("hex");
const output = "/* Generated from assets/main.scss; do not edit. Source SHA-256: " + sourceHash + " */\n" + tokenBlock + "\n";
mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, output, "utf8");
process.stdout.write("Extraídos " + tokenCount + " tokens da fonte oficial (SHA-256 " + sourceHash + ").\n");
