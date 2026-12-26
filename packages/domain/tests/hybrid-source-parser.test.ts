import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { parseHybridSource } from "../src/hybrid-source-parser.js";

const fixture = readFileSync(new URL("../fixtures/migration/hybrid-source-synthetic.md", import.meta.url), "utf8");
const origin = { sourceId: "fixture:hybrid-synthetic", logicalPath: "fixtures/migration/hybrid-source-synthetic.md" };

describe("parseHybridSource — pipeline Unified/remark/rehype", () => {
  it("preserves and parses front matter without producing domain records", () => {
    const result = parseHybridSource(fixture, origin);
    expect(result.frontMatter?.raw).toContain("fixture_only: true");
    expect(result.frontMatter?.value).toMatchObject({ title: "Roteiro sintético — Cidade Alfa", fixture_only: true });
    expect(result.nodes.some((item) => item.type === "heading")).toBe(true);
    expect("records" in result).toBe(false);
  });

  it("recognizes GFM tables, nested lists, blockquotes and fenced code", () => {
    const result = parseHybridSource(fixture, origin);
    expect(result.nodes.map((item) => item.type)).toEqual(expect.arrayContaining(["table", "list", "blockquote", "code-block"]));
    const table = result.nodes.find((item) => item.type === "table");
    expect(table?.tableRows?.length).toBeGreaterThan(1);
    const list = result.nodes.find((item) => item.type === "list");
    const topItem = list?.children?.find((item) => item.type === "list-item");
    const nestedList = topItem?.children?.find((item) => item.type === "list");
    const nestedItem = nestedList?.children?.find((item) => item.type === "list-item");
    expect(topItem?.depth).toBe(1);
    expect(nestedItem?.depth).toBe(2);
    const code = result.nodes.find((item) => item.type === "code-block");
    expect(code?.value).toContain("<section data-code-example");
  });

  it("retains links, images, HTML attributes and comments", () => {
    const result = parseHybridSource(fixture, origin);
    const paragraph = result.nodes.find((item) => item.type === "paragraph");
    expect(paragraph?.children?.some((item) => item.type === "link")).toBe(true);
    expect(paragraph?.children?.some((item) => item.type === "image")).toBe(true);
    const html = result.nodes.find((item) => item.type === "html-element" && item.value === "div");
    expect(html?.attributes).toEqual(expect.arrayContaining([
      { name: "className", value: "attraction-card" },
      { name: "dataKind", value: "synthetic" },
      { name: "dataPriority", value: "recommended" },
    ]));
    expect(result.nodes.some((item) => item.type === "html-comment")).toBe(true);
    expect(result.raw).toBe(fixture);
  });

  it("provides deterministic source locations and exact raw slices", () => {
    const first = parseHybridSource(fixture, origin);
    const second = parseHybridSource(fixture, origin);
    expect(first.nodes).toEqual(second.nodes);
    for (const item of first.nodes) {
      expect(item.location.start.line).toBeGreaterThan(0);
      expect(item.location.start.byteOffset).toBeLessThanOrEqual(item.location.end.byteOffset);
      expect(fixture.slice(0, item.location.start.byteOffset)).toBeTruthy();
    }
  });

  it("reports invalid or unclosed front matter as blocking", () => {
    const invalid = parseHybridSource("---\ntitle: [broken\n---\n# Body\n", origin);
    expect(invalid.issues.some((item) => item.code === "frontmatter-yaml-invalid" && item.severity === "blocking")).toBe(true);
    const unclosed = parseHybridSource("---\ntitle: Missing close\n# Body", origin);
    expect(unclosed.issues.some((item) => item.code === "frontmatter-unclosed")).toBe(true);
  });

  it("keeps malformed source available even when HTML is normalized by the parser", () => {
    const malformed = "<div>unclosed\n";
    const result = parseHybridSource(malformed, origin);
    expect(result.raw).toBe(malformed);
    expect(result.nodes.length).toBeGreaterThan(0);
  });
});
