import { readFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { describe, expect, it } from "vitest";
import { parseHybridSource, type SourceNode } from "../src/hybrid-source-parser.js";

const source = readFileSync(new URL("../../../trips/egito.md", import.meta.url), "utf8");
const expectedSha = "f0d7f82c05b963692a0ca5d91c3297e7267be53ec5e357c5ba234f04a853ff4d";
const origin = {
  sourceId: "trip:egito",
  logicalPath: "trips/egito.md",
};

function flatten(nodes: SourceNode[]): SourceNode[] {
  return nodes.flatMap((node) => [node, ...flatten(node.children ?? [])]);
}

describe("Egypt source — real parser integration (read-only)", () => {
  it("pins the approved source revision and parses its YAML front matter", () => {
    expect(createHash("sha256").update(source, "utf8").digest("hex")).toBe(expectedSha);

    const parsed = parseHybridSource(source, origin);

    expect(parsed.sha256).toBe(expectedSha);
    expect(parsed.raw).toBe(source);
    expect(parsed.frontMatter?.value).toMatchObject({
      number: "05",
      title: "Egito",
      layout: "trip",
      publication: "marked",
      region: "África",
      countries: ["Egito"],
      start_city: "Recife",
      end_city: "Recife",
    });
    expect(parsed.issues).toEqual([]);
  });

  it("recognizes the mixed HTML/Liquid body without dropping its original source", () => {
    const parsed = parseHybridSource(source, origin);
    const nodes = flatten(parsed.nodes);
    const types = new Set(nodes.map((node) => node.type));

    expect(parsed.bodyRaw).toContain("{% capture");
    expect(parsed.bodyRaw).toContain("{% include trip/daily-timeline.html days=page.days %}");
    expect(types.has("html-element")).toBe(true);
    expect(types.has("heading")).toBe(true);
    expect(types.has("link")).toBe(true);
    expect(types.has("image")).toBe(true);
    expect(types.has("html-comment")).toBe(true);
    expect(nodes.some((node) => node.type === "heading" && [4, 5].includes(node.level ?? 0))).toBe(true);
  });

  it("preserves every explicit PUBLIC/INTERNAL publication marker in the parsed tree", () => {
    const parsed = parseHybridSource(source, origin);
    const markers = flatten(parsed.nodes)
      .filter((node) => node.type === "html-comment")
      .map((node) => (node.value ?? "").trim())
      .filter((value) => /^(PUBLIC|INTERNAL):(START|END)$/.test(value));

    expect(markers.filter((value) => value.endsWith(":START"))).toHaveLength(6);
    expect(markers.filter((value) => value.endsWith(":END"))).toHaveLength(6);
    expect(markers).toContain("INTERNAL:START");
    expect(markers).toContain("INTERNAL:END");
  });
});
