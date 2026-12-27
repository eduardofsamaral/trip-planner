import { describe, expect, it } from "vitest";
import { scanLiquidSource } from "../src/liquid-source-scanner.js";

const origin = "<!-- PUBLIC:START -->\n{% capture intro %}<p>Texto <strong>rico</strong>.</p>{% endcapture %}\n{% include trip/food-card.html title=\"Koshari (كشري)\" composition_content=intro %}\n<!-- PUBLIC:END -->";

describe("scanLiquidSource — non-executing Liquid source model", () => {
  it("captures raw block content and links include variable arguments to the preceding capture", () => {
    const result = scanLiquidSource(origin);
    expect(result.issues).toEqual([]);
    const capture = result.nodes.find((node) => node.type === "capture");
    const include = result.nodes.find((node) => node.type === "include");
    expect(capture).toMatchObject({
      type: "capture",
      name: "intro",
      content_raw: "<p>Texto <strong>rico</strong>.</p>",
      visibility: "PUBLIC",
    });
    expect(include).toMatchObject({
      type: "include",
      template: "trip/food-card.html",
      visibility: "PUBLIC",
    });
    if (include?.type !== "include" || capture?.type !== "capture") throw new Error("Expected capture/include pair");
    expect(include.arguments).toContainEqual({
      name: "title",
      raw: 'title="Koshari (كشري)"',
      kind: "literal",
      value: "Koshari (كشري)",
    });
    expect(include.arguments.find((argument) => argument.name === "composition_content")).toMatchObject({
      kind: "variable",
      value: "intro",
      capture_id: capture.id,
    });
  });

  it("keeps PUBLIC and INTERNAL visibility separate and leaves unmarked content unclassified", () => {
    const source = [
      "Texto sem marcador.",
      "<!-- PUBLIC:START -->",
      "{% capture public_copy %}Público{% endcapture %}",
      "<!-- PUBLIC:END -->",
      "<!-- INTERNAL:START -->",
      "{% capture private_copy %}Interno{% endcapture %}",
      "<!-- INTERNAL:END -->",
    ].join("\n");
    const result = scanLiquidSource(source);
    expect(result.nodes.map((node) => node.visibility)).toEqual(["PUBLIC", "INTERNAL"]);
  });

  it("does not interpret Liquid-looking examples inside raw or comment blocks", () => {
    const source = [
      "{% raw %}",
      "{% capture example %}not a real capture{% endcapture %}",
      "{% include trip/example.html %}",
      "{% endraw %}",
      "{% comment %}",
      "{% capture also_example %}not a capture{% endcapture %}",
      "{% endcomment %}",
      "{% include trip/real.html %}",
    ].join("\n");
    const result = scanLiquidSource(source);
    expect(result.issues).toEqual([]);
    expect(result.nodes.map((node) => node.type === "include" ? node.template : node.name)).toEqual(["trip/real.html"]);
  });

  it("reports unmatched and unclosed capture blocks as blocking", () => {
    const unmatched = scanLiquidSource("{% endcapture %}");
    expect(unmatched.issues.some((issue) => issue.code === "liquid-capture-unmatched-end")).toBe(true);
    const unclosed = scanLiquidSource("{% capture broken %}content");
    expect(unclosed.issues.some((issue) => issue.code === "liquid-capture-unclosed")).toBe(true);
  });

  it("uses UTF-8 byte offsets and keeps the original raw content", () => {
    const source = "🌍\n{% capture title %}Café{% endcapture %}";
    const result = scanLiquidSource(source);
    const capture = result.nodes.find((node) => node.type === "capture");
    expect(capture?.range.startByteOffset).toBe(Buffer.byteLength(source.slice(0, source.indexOf("{%")), "utf8"));
    expect(capture?.content_raw).toBe("Café");
    expect(result.source_sha256).toHaveLength(64);
  });
});
