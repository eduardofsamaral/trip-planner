import { createHash } from "node:crypto";
import { parse as parseYaml } from "yaml";
import { unified } from "unified";
import remarkParse from "remark-parse";
import remarkGfm from "remark-gfm";
import remarkFrontmatter from "remark-frontmatter";
import remarkRehype from "remark-rehype";
import rehypeRaw from "rehype-raw";
import { scanLiquidSource, type LiquidSourceIssue, type LiquidSourceNode } from "./liquid-source-scanner.js";

export interface SourceOrigin { sourceId: string; logicalPath: string; }
export interface SourcePosition { byteOffset: number; line: number; column: number; }
export interface SourceLocation { start: SourcePosition; end: SourcePosition; }
export interface SourceAttribute { name: string; value: string | true; }
export interface SourceNode {
  type: string; order: number; raw: string; location: SourceLocation; path: string;
  headingAncestors: string[]; value?: string; depth?: number; level?: number;
  language?: string; attributes?: SourceAttribute[]; children?: SourceNode[];
  tableRows?: string[][];
}
export interface SourceIssue {
  code: string; severity: "blocking" | "warning"; message: string; location?: SourceLocation;
}
export interface ParsedHybridSource {
  origin: SourceOrigin; sha256: string; raw: string;
  frontMatter?: { raw: string; value?: unknown; location: SourceLocation };
  bodyRaw: string; nodes: SourceNode[]; issues: SourceIssue[];
  liquidNodes: LiquidSourceNode[]; liquidIssues: LiquidSourceIssue[];
}

type Position = { start?: { offset?: number; line?: number; column?: number }; end?: { offset?: number; line?: number; column?: number } };
type AstNode = { type: string; value?: string; tagName?: string; properties?: Record<string, unknown>; children?: AstNode[]; position?: Position };

function byteLength(value: string): number { return new TextEncoder().encode(value).length; }
function sourcePosition(source: string, offset: number): SourcePosition {
  const before = source.slice(0, offset);
  const lines = before.split("\n");
  return { byteOffset: byteLength(before), line: lines.length, column: (lines.at(-1) ?? "").length + 1 };
}
function sourceLocation(source: string, start: number, end: number): SourceLocation {
  return { start: sourcePosition(source, start), end: sourcePosition(source, end) };
}
function textContent(node: AstNode): string {
  if (node.type === "text" || node.type === "raw" || node.type === "comment") return node.value ?? "";
  return (node.children ?? []).map(textContent).join("");
}
function attributes(properties: Record<string, unknown> | undefined): SourceAttribute[] {
  if (!properties) return [];
  return Object.entries(properties).map(([name, value]) => ({
    name,
    value: value === true ? true : Array.isArray(value) ? value.join(" ") : value == null ? "" : String(value),
  }));
}
function sourceNodeText(node: SourceNode): string {
  if (node.type === "text" || node.type === "html-comment") return node.value ?? "";
  if (node.type === "image") {
    const alt = node.attributes?.find((attribute) => attribute.name === "alt")?.value;
    return typeof alt === "string" ? alt : "";
  }
  return (node.children ?? []).map(sourceNodeText).join("");
}
function nodeType(node: AstNode): string {
  if (node.type === "text") return "text";
  if (node.type === "comment") return "html-comment";
  if (node.type === "root") return "root";
  if (node.type !== "element") return node.type;
  const tag = node.tagName ?? "";
  const semantic: Record<string, string> = {
    h1: "heading", h2: "heading", h3: "heading", h4: "heading", h5: "heading", h6: "heading",
    p: "paragraph", a: "link", img: "image", table: "table", ul: "list", ol: "list",
    li: "list-item", blockquote: "blockquote", pre: "code-block",
    hr: "thematic-break",
  };
  return semantic[tag] ?? "html-element";
}
function convertNode(
  source: string, ast: AstNode, bodyStart: number, path: string, order: number,
  ancestors: string[], depth = 0,
): SourceNode {
  const start = bodyStart + (ast.position?.start?.offset ?? 0);
  const end = bodyStart + (ast.position?.end?.offset ?? ast.position?.start?.offset ?? 0);
  const type = nodeType(ast);
  const result: SourceNode = {
    type, order, raw: source.slice(start, end), location: sourceLocation(source, start, end),
    path, headingAncestors: [...ancestors],
  };
  if (ast.type === "text" || ast.type === "comment") result.value = ast.value ?? "";
  if (ast.type === "element") {
    result.attributes = attributes(ast.properties);
    if (type === "heading") result.level = Number((ast.tagName ?? "h1").slice(1));
    if (type === "html-element") result.value = ast.tagName;
    if (type === "image") result.value = String(ast.properties?.src ?? "");
    if (type === "link") result.value = String(ast.properties?.href ?? "");
    if (type === "code-block") {
      const code = ast.children?.find((child) => child.tagName === "code");
      result.value = code ? textContent(code) : textContent(ast);
      const classes = code?.properties?.className;
      if (Array.isArray(classes)) {
        const language = classes.find((item) => typeof item === "string" && item.startsWith("language-"));
        if (typeof language === "string") result.language = language.slice("language-".length);
      }
    }
    if (type === "table") {
      const rows: string[][] = [];
      const visitRows = (item: AstNode) => {
        if (item.tagName === "tr") {
          const cells = (item.children ?? []).filter((child) => child.tagName === "th" || child.tagName === "td");
          rows.push(cells.map(textContent));
        } else for (const child of item.children ?? []) visitRows(child);
      };
      visitRows(ast);
      result.tableRows = rows;
    }
  }
  const nextAncestors = type === "heading" ? [...ancestors, textContent(ast)] : ancestors;
  if (type === "list-item") result.depth = depth;
  if (type !== "image" && type !== "code-block" && ast.children?.length) {
    result.children = ast.children.map((child, index) =>
      convertNode(source, child, bodyStart, `${path}.children[${index}]`, index, nextAncestors,
        type === "list" ? depth + 1 : depth));
  }
  return result;
}

export function parseHybridSource(source: string, origin: SourceOrigin): ParsedHybridSource {
  const sha256 = createHash("sha256").update(source, "utf8").digest("hex");
  const issues: SourceIssue[] = [];
  const liquid = scanLiquidSource(source);
  const frontMatterTree = unified().use(remarkParse).use(remarkFrontmatter, ["yaml"]).parse(source) as unknown as AstNode;
  const first = frontMatterTree.children?.[0];
  let bodyStart = 0;
  let frontMatter: ParsedHybridSource["frontMatter"];
  if (first?.type === "yaml") {
    const end = first.position?.end?.offset;
    if (typeof end !== "number") {
      issues.push({ code: "frontmatter-location-missing", severity: "blocking", message: "Não foi possível localizar o fim do front matter." });
    } else {
      bodyStart = end;
      if (source.slice(bodyStart, bodyStart + 2) === "\r\n") bodyStart += 2;
      else if (source[bodyStart] === "\n" || source[bodyStart] === "\r") bodyStart += 1;
      const raw = source.slice(0, bodyStart);
      try {
        frontMatter = { raw, value: parseYaml(first.value ?? "", { uniqueKeys: true, prettyErrors: true }), location: sourceLocation(source, 0, bodyStart) };
      } catch (error) {
        issues.push({
          code: "frontmatter-yaml-invalid", severity: "blocking",
          message: error instanceof Error ? error.message : "Front matter YAML inválido.",
          location: sourceLocation(source, 0, bodyStart),
        });
        frontMatter = { raw, location: sourceLocation(source, 0, bodyStart) };
      }
    }
  } else if (/^(?:---|\\+\\+\\+)\s*\r?\n/.test(source) && !/\r?\n(?:---|\\+\\+)\s*(?:\r?\n|$)/.test(source)) {
    issues.push({ code: "frontmatter-unclosed", severity: "blocking", message: "Front matter iniciado, mas sem delimitador de fechamento.", location: sourceLocation(source, 0, source.indexOf("\n") + 1) });
    return { origin, sha256, raw: source, bodyRaw: "", nodes: [], issues, liquidNodes: liquid.nodes, liquidIssues: liquid.issues };
  }
  const bodyRaw = source.slice(bodyStart);
  const mdast = unified().use(remarkParse).use(remarkGfm).parse(bodyRaw) as unknown as AstNode;
  const hast = unified().use(remarkRehype, { allowDangerousHtml: true }).use(rehypeRaw).runSync(mdast as never) as unknown as AstNode;
  const headings: string[] = [];
  const nodes: SourceNode[] = [];
  for (const [index, child] of (hast.children ?? []).entries()) {
    const converted = convertNode(source, child, bodyStart, `body[${index}]`, index, headings.filter(Boolean));
    if (converted.type === "heading") {
      const level = converted.level ?? 1;
      converted.headingAncestors = headings.slice(0, level - 1).filter((heading): heading is string => Boolean(heading));
      headings.length = level - 1;
      headings[level - 1] = sourceNodeText(converted);
    } else {
      converted.headingAncestors = headings.filter(Boolean);
    }
    nodes.push(converted);
  }
  return { origin, sha256, raw: source, ...(frontMatter ? { frontMatter } : {}), bodyRaw, nodes, issues, liquidNodes: liquid.nodes, liquidIssues: liquid.issues };
}
