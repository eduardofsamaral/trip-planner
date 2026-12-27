import { readFileSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { parse as parseYaml } from "yaml";
import { describe, expect, it } from "vitest";
import { parseHybridSource } from "../src/hybrid-source-parser.js";
import { stageMarkedPublication } from "../src/publication-staging.js";

const origin = {
  sourceId: "fixture:publication-staging",
  logicalPath: "fixtures/migration/publication-staging.md",
};

function stage(source: string, visibility: "public" | "withheld" = "public") {
  return stageMarkedPublication(parseHybridSource(source, origin), visibility);
}

describe("stageMarkedPublication", () => {
  it("selects only explicit PUBLIC blocks and withholds internal and unclassified source", () => {
    const source = [
      "---",
      'publication: "marked"',
      "---",
      "# Unclassified introduction",
      "",
      "<!-- PUBLIC:START -->",
      "## Public section",
      "Content visible to the renderer.",
      "<!-- PUBLIC:END -->",
      "",
      "<!-- INTERNAL:START -->",
      "Private audit note.",
      "<!-- INTERNAL:END -->",
      "",
      "Unclassified tail.",
    ].join("\n");

    const result = stage(source);
    expect(result.status).toBe("ready");
    expect(result.selectedBlocks).toHaveLength(1);
    expect(result.selectedBlocks[0]?.content).toContain("## Public section");
    expect(result.selectedBlocks[0]?.content).not.toContain("Private audit note");
    expect(result.selectedBlocks[0]?.content).not.toContain("Unclassified introduction");
    expect(result.selectedBlocks[0]?.content).not.toContain("Unclassified tail");
    expect(result.internalBlockCount).toBe(1);
    expect(result.unclassifiedRanges).toHaveLength(3);
    expect(result.issues).toEqual([]);
  });

  it("does not interpret marker-looking text inside fenced code as a publication marker", () => {
    const source = [
      "---",
      'publication: "marked"',
      "---",
      "<!-- PUBLIC:START -->",
      "## Example",
      "```html",
      "<!-- INTERNAL:START -->",
      "```",
      "<!-- PUBLIC:END -->",
    ].join("\n");

    const result = stage(source);
    expect(result.status).toBe("ready");
    expect(result.selectedBlocks).toHaveLength(1);
    expect(result.selectedBlocks[0]?.content).toContain("<!-- INTERNAL:START -->");
    expect(result.internalBlockCount).toBe(0);
  });

  it("blocks publication when marker syntax is malformed", () => {
    const result = stage([
      "---",
      'publication: "marked"',
      "---",
      "<!-- PUBLIC START -->",
      "Content.",
    ].join("\n"));

    expect(result.status).toBe("blocked");
    expect(result.selectedBlocks).toEqual([]);
    expect(result.issues.map((issue) => issue.code)).toContain("publication-marker-invalid");
  });

  it("blocks nested, mismatched, unmatched and unclosed markers", () => {
    const cases = [
      "<!-- PUBLIC:START -->\n<!-- INTERNAL:START -->\n<!-- INTERNAL:END -->\n<!-- PUBLIC:END -->",
      "<!-- PUBLIC:START -->\n<!-- INTERNAL:END -->",
      "<!-- PUBLIC:END -->",
      "<!-- PUBLIC:START -->\nOpen block",
    ];

    for (const body of cases) {
      const result = stage(`---\npublication: "marked"\n---\n${body}`);
      expect(result.status).toBe("blocked");
      expect(result.selectedBlocks).toEqual([]);
      expect(result.issues.length).toBeGreaterThan(0);
    }
  });

  it("fails closed when the source is not declared as marked", () => {
    const result = stage("---\ntitle: No publication mode\n---\n<!-- PUBLIC:START -->\nPublic\n<!-- PUBLIC:END -->");
    expect(result.status).toBe("blocked");
    expect(result.issues.map((issue) => issue.code)).toContain("publication-mode-not-marked");
  });

  it("withholds all selected blocks when the trip manifest is not public", () => {
    const result = stage(
      '---\npublication: "marked"\n---\n<!-- PUBLIC:START -->\nPublic\n<!-- PUBLIC:END -->',
      "withheld",
    );
    expect(result.status).toBe("withheld");
    expect(result.selectedBlocks).toEqual([]);
    expect(result.issues).toEqual([]);
  });

  it("stages the real Egypt source without exposing its internal research block", () => {
    const sourcePath = fileURLToPath(new URL("../../../trips/egito.md", import.meta.url));
    const source = readFileSync(sourcePath, "utf8");
    const parsed = parseHybridSource(source, {
      sourceId: "trip:egypt-2027",
      logicalPath: "trips/egito.md",
    });
    const converterPath = fileURLToPath(new URL("../scripts/migrate-egypt.mjs", import.meta.url));
    const converted = spawnSync(process.execPath, [converterPath, "--check"], {
      encoding: "utf8",
      maxBuffer: 10 * 1024 * 1024,
    });
    expect(converted.status, converted.stderr).toBe(0);
    const artifacts = JSON.parse(converted.stdout) as { manifestYaml: string };
    const manifest = parseYaml(artifacts.manifestYaml) as { site_visibility: "public" | "withheld" };

    const result = stageMarkedPublication(parsed, manifest.site_visibility);
    expect(result.status).toBe("ready");
    expect(result.sourceSha256).toBe("421079cbed7ce19f75d26b74592c49ef1fd4c3d82dd90998a10207203a98943e");
    expect(result.selectedBlocks).toHaveLength(5);
    expect(result.selectedBlocks[0]?.content).toContain("data-tabs=\"city-navigation\"");
    expect(result.selectedBlocks.map((block) => block.content).join("\n")).not.toContain("## Cidades-base");
    expect(result.selectedBlocks.map((block) => block.content).join("\n")).toContain("## Orçamento");
    expect(result.selectedBlocks.map((block) => block.content).join("\n")).not.toContain("Registro interno — pesquisa de hospedagem");
    expect(result.selectedBlocks.map((block) => block.content).join("\n")).not.toContain("Inventário editorial de imagens");
    expect(result.internalBlockCount).toBe(1);
    expect(result.unclassifiedRanges.length).toBeGreaterThan(0);
  }, 30_000);
});
