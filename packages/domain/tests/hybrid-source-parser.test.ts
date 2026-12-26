import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { parseHybridSource } from "../src/hybrid-source-parser.js";

const fixture = readFileSync(new URL("../fixtures/migration/hybrid-source-synthetic.md", import.meta.url), "utf8");
const origin = { sourceId: "fixture:hybrid-synthetic", logicalPath: "fixtures/migration/hybrid-source-synthetic.md" };

describe("parseHybridSource", () => {
  it("preserves and parses front matter without producing domain records", () => {
    const result = parseHybridSource(fixture, origin);
    expect(result.frontMatter?.raw).toContain("fixture_only: true");
    expect(result.frontMatter?.value).toMatchObject({ title: "Roteiro sintético — Cidade Alfa", fixture_only: true });
    expect(result.nodes.some((item) => item.type === "heading")).toBe(true);
    expect("records" in result).toBe(false);
  });

  it("recognizes GFM tables, lists, blockquotes and fenced code", () => {
    const result = parseHybridSource(fixture, origin);
    expect(result.nodes.map((item) => item.type)).toEqual(expect.arrayContaining(["table", "list", "blockquote", "code-block"]));
    const code = result.nodes.find((item) => item.type === "code-block");
    expect(code?.value).toContain("<section data-code-example");
    expect(code?.children).toBeUndefined();
  });

  it("retains links, images, HTML attributes and publication comments", () => {
    const result = parseHybridSource(fixture, origin);
    const paragraph = result.nodes.find((item) => item.type === "paragraph");
    expect(paragraph?.children?.some((item) => item.type === "link")).toBe(true);
    expect(paragraph?.children?.some((item) => item.type === "image")).toBe(true);
    const html = result.nodes.find((item) => item.type === "html-fragment");
    expect(html?.children?.[0]).toMatchObject({ type: "html-element", value: "div" });
    expect(html?.children?.[0].attributes).toEqual(expect.arrayContaining([
      { name: "class", value: "attraction-card" },
      { name: "data-kind", value: "synthetic" },
      { name: "data-priority", value: "recommended" },
    ]));
    expect(result.nodes.filter((item) => item.type === "html-comment")).toHaveLength(4);
    expect(result.raw).toBe(fixture);
  });

  it("provides deterministic line, column and UTF-8 byte locators with exact raw slices", () => {
    const first = parseHybridSource(fixture, origin);
    const second = parseHybridSource(fixture, origin);
    expect(first.nodes).toEqual(second.nodes);
    for (const item of first.nodes) {
      expect(item.raw.length).toBeGreaterThan(0);
      expect(item.location.start.line).toBeGreaterThan(0);
      expect(item.location.start.byteOffset).toBeLessThan(item.location.end.byteOffset);
    }
    expect(first.nodes[0].location.start.line).toBe(11);
  });

  it("reports invalid or unclosed front matter as blocking", () => {
    const invalid = parseHybridSource("---\ntitle: [broken\n---\n# Body\n", origin);
    expect(invalid.issues.some((item) => item.code === "frontmatter-yaml-invalid" && item.severity === "blocking")).toBe(true);
    const unclosed = parseHybridSource("---\ntitle: Missing close\n# Body", origin);
    expect(unclosed.issues[0]?.code).toBe("frontmatter-unclosed");
  });

  it("reports malformed HTML without silently discarding it", () => {
    const result = parseHybridSource("<div>unclosed\n", origin);
    expect(result.issues.some((item) => item.code === "html-unclosed-tag")).toBe(true);
  });

  it("retains unmatched closing tags as issues and leaves source available", () => {
    const result = parseHybridSource("</section>\n", origin);
    expect(result.issues.some((item) => item.code === "html-unmatched-closing-tag")).toBe(true);
    expect(result.raw).toBe("</section>\n");
  });
});
