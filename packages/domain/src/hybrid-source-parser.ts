import { createHash } from "node:crypto";
import { parse as parseYaml } from "yaml";

export interface SourceOrigin {
  sourceId: string;
  logicalPath: string;
}

export interface SourcePosition {
  byteOffset: number;
  line: number;
  column: number;
}

export interface SourceLocation {
  start: SourcePosition;
  end: SourcePosition;
}

export interface SourceAttribute {
  name: string;
  value: string | true;
}

export interface SourceNode {
  type: string;
  order: number;
  raw: string;
  location: SourceLocation;
  path: string;
  headingAncestors: string[];
  value?: string;
  depth?: number;
  level?: number;
  language?: string;
  attributes?: SourceAttribute[];
  children?: SourceNode[];
  tableRows?: string[][];
}

export interface SourceIssue {
  code: string;
  severity: "blocking" | "warning";
  message: string;
  location?: SourceLocation;
}

export interface ParsedHybridSource {
  origin: SourceOrigin;
  sha256: string;
  raw: string;
  frontMatter?: { raw: string; value?: unknown; location: SourceLocation };
  bodyRaw: string;
  nodes: SourceNode[];
  issues: SourceIssue[];
}

const VOID_ELEMENTS = new Set(["area", "base", "br", "col", "embed", "hr", "img", "input", "link", "meta", "param", "source", "track", "wbr"]);

function byteLength(value: string): number {
  return new TextEncoder().encode(value).length;
}

function position(source: string, offset: number): SourcePosition {
  const before = source.slice(0, offset);
  const lines = before.split("\n");
  return {
    byteOffset: byteLength(before),
    line: lines.length,
    column: (lines.at(-1) ?? "").length + 1,
  };
}

function location(source: string, start: number, end: number): SourceLocation {
  return { start: position(source, start), end: position(source, end) };
}

function node(source: string, type: string, start: number, end: number, order: number, path: string, ancestors: string[], extra: Partial<SourceNode> = {}): SourceNode {
  return { type, order, raw: source.slice(start, end), location: location(source, start, end), path, headingAncestors: [...ancestors], ...extra };
}

function parseAttributes(tag: string): SourceAttribute[] {
  const body = tag.replace(/^<\/?[A-Za-z][^\s/>]*/, "").replace(/\/?\s*>$/, "");
  const attrs: SourceAttribute[] = [];
  const pattern = /([^\s=/>]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+)))?/g;
  let match: RegExpExecArray | null;
  while ((match = pattern.exec(body))) {
    attrs.push({ name: match[1], value: match[2] ?? match[3] ?? match[4] ?? true });
  }
  return attrs;
}

function inlineNodes(source: string, start: number, end: number, orderBase: number, path: string, ancestors: string[]): SourceNode[] {
  const raw = source.slice(start, end);
  const pattern = /!\[([^\]]*)\]\(([^\s)]+)(?:\s+"([^"]*)")?\)|\[([^\]]+)\]\(([^\s)]+)(?:\s+"([^"]*)")?\)|<!--([\s\S]*?)-->|<\/?[A-Za-z][^>]*>/g;
  const out: SourceNode[] = [];
  let cursor = 0;
  let match: RegExpExecArray | null;
  while ((match = pattern.exec(raw))) {
    if (match.index > cursor) out.push(node(source, "text", start + cursor, start + match.index, orderBase + out.length, `${path}.children[${out.length}]`, ancestors, { value: raw.slice(cursor, match.index) }));
    const s = start + match.index, e = s + match[0].length;
    if (match[1] !== undefined) {
      out.push(node(source, "image", s, e, orderBase + out.length, `${path}.children[${out.length}]`, ancestors, { value: match[2], attributes: [{ name: "alt", value: match[1] }, ...(match[3] ? [{ name: "title", value: match[3] }] : [])] }));
    } else if (match[4] !== undefined) {
      out.push(node(source, "link", s, e, orderBase + out.length, `${path}.children[${out.length}]`, ancestors, { value: match[5], children: [node(source, "text", s + 1, s + 1 + match[4].length, 0, `${path}.label`, ancestors, { value: match[4] })], ...(match[6] ? { attributes: [{ name: "title", value: match[6] }] } : {}) }));
    } else if (match[7] !== undefined) {
      out.push(node(source, "html-comment", s, e, orderBase + out.length, `${path}.children[${out.length}]`, ancestors, { value: match[7] }));
    } else {
      const tag = match[0];
      out.push(node(source, "html-tag", s, e, orderBase + out.length, `${path}.children[${out.length}]`, ancestors, { value: tag, attributes: parseAttributes(tag) }));
    }
    cursor = match.index + match[0].length;
  }
  if (cursor < raw.length) out.push(node(source, "text", start + cursor, end, orderBase + out.length, `${path}.children[${out.length}]`, ancestors, { value: raw.slice(cursor) }));
  return out;
}

function parseHtmlBlock(source: string, start: number, end: number, order: number, path: string, ancestors: string[], issues: SourceIssue[]): SourceNode {
  const raw = source.slice(start, end);
  const root: SourceNode = node(source, "html-fragment", start, end, order, path, ancestors, { children: [] });
  const stack: SourceNode[] = [root];
  const tokenPattern = /<!--[\s\S]*?-->|<\/?[A-Za-z][^>]*>/g;
  let cursor = 0, match: RegExpExecArray | null;
  while ((match = tokenPattern.exec(raw))) {
    const absoluteStart = start + match.index, absoluteEnd = absoluteStart + match[0].length;
    if (match.index > cursor) {
      const textStart = start + cursor, textEnd = absoluteStart;
      stack.at(-1)!.children!.push(node(source, "html-text", textStart, textEnd, stack.at(-1)!.children!.length, `${stack.at(-1)!.path}.children[${stack.at(-1)!.children!.length}]`, ancestors, { value: raw.slice(cursor, match.index) }));
    }
    const token = match[0];
    if (token.startsWith("<!--")) {
      stack.at(-1)!.children!.push(node(source, "html-comment", absoluteStart, absoluteEnd, stack.at(-1)!.children!.length, `${stack.at(-1)!.path}.children[${stack.at(-1)!.children!.length}]`, ancestors, { value: token.slice(4, -3) }));
    } else {
      const closing = /^<\//.test(token);
      const name = /^<\/?([A-Za-z][^\s/>]*)/.exec(token)?.[1]?.toLowerCase() ?? "unknown";
      if (closing) {
        const current = stack.at(-1)!;
        if (current.type !== "html-element" || current.value !== name) {
          issues.push({ code: "html-unmatched-closing-tag", severity: "warning", message: `Tag de fechamento sem correspondência: ${name}.`, location: location(source, absoluteStart, absoluteEnd) });
        } else {
          current.location.end = position(source, absoluteEnd);
          stack.pop();
        }
      } else {
        const element = node(source, "html-element", absoluteStart, absoluteEnd, stack.at(-1)!.children!.length, `${stack.at(-1)!.path}.children[${stack.at(-1)!.children!.length}]`, ancestors, { value: name, attributes: parseAttributes(token), children: [] });
        stack.at(-1)!.children!.push(element);
        if (!VOID_ELEMENTS.has(name) && !/\/\s*>$/.test(token)) stack.push(element);
      }
    }
    cursor = match.index + token.length;
  }
  if (cursor < raw.length) {
    const textStart = start + cursor;
    stack.at(-1)!.children!.push(node(source, "html-text", textStart, end, stack.at(-1)!.children!.length, `${stack.at(-1)!.path}.children[${stack.at(-1)!.children!.length}]`, ancestors, { value: raw.slice(cursor) }));
  }
  for (const unclosed of stack.slice(1)) {
    issues.push({ code: "html-unclosed-tag", severity: "warning", message: `Tag HTML sem fechamento: ${unclosed.value}.`, location: unclosed.location });
  }
  return root;
}

function splitTableRow(line: string): string[] {
  return line.trim().replace(/^\|/, "").replace(/\|$/, "").split("|").map((cell) => cell.trim());
}

export function parseHybridSource(source: string, origin: SourceOrigin): ParsedHybridSource {
  const issues: SourceIssue[] = [];
  const nodes: SourceNode[] = [];
  let bodyStart = 0;
  let frontMatter: ParsedHybridSource["frontMatter"];
  const opening = source.startsWith("---\n") || source.startsWith("---\r\n");
  if (opening) {
    const firstEnd = source.indexOf("\n") + 1;
    const closingMatch = /^(?:---|\.\.\.)\s*$/m.exec(source.slice(firstEnd));
    if (!closingMatch) {
      issues.push({ code: "frontmatter-unclosed", severity: "blocking", message: "Front matter iniciado, mas sem delimitador de fechamento.", location: location(source, 0, firstEnd) });
      return { origin, sha256: "", raw: source, bodyRaw: "", nodes, issues };
    }
    const closeStart = firstEnd + closingMatch.index;
    const closeEnd = closeStart + closingMatch[0].length;
    const fmEnd = source.indexOf("\n", closeEnd) === -1 ? source.length : source.indexOf("\n", closeEnd) + 1;
    const raw = source.slice(0, fmEnd);
    const yamlText = source.slice(firstEnd, closeStart);
    let value: unknown;
    try { value = parseYaml(yamlText, { uniqueKeys: true, prettyErrors: true }); }
    catch (error) {
      issues.push({ code: "frontmatter-yaml-invalid", severity: "blocking", message: error instanceof Error ? error.message : "Front matter YAML inválido.", location: location(source, firstEnd, closeStart) });
    }
    frontMatter = { raw, value, location: location(source, 0, fmEnd) };
    bodyStart = fmEnd;
  }

  const bodyRaw = source.slice(bodyStart);
  const lines: { text: string; start: number; end: number; next: number }[] = [];
  let offset = bodyStart;
  for (const text of bodyRaw.split(/(?<=\n)/)) {
    const end = offset + text.replace(/\r?\n$/, "").length;
    lines.push({ text: text.replace(/\r?\n$/, ""), start: offset, end, next: offset + text.length });
    offset += text.length;
  }
  const headings: string[] = [];
  let i = 0;
  const add = (type: string, first: number, last: number, extra: Partial<SourceNode> = {}) => {
    const start = lines[first].start, end = lines[last].end;
    nodes.push(node(source, type, start, end, nodes.length, `body[${nodes.length}]`, headings, extra));
  };
  const isBlank = (line: string) => !line.trim();
  const isFence = (line: string) => /^\s{0,3}(`{3,}|~{3,})/.test(line);
  const isBlockStart = (line: string) => /^(\s{0,3}#{1,6}\s|\s{0,3}>|\s{0,3}([-*+]\s|\d+[.)]\s)|\s{0,3}<|\s{0,3}(`{3,}|~{3,}))/.test(line);

  while (i < lines.length) {
    const line = lines[i].text;
    if (isBlank(line)) { i++; continue; }
    const fence = /^\s{0,3}(`{3,}|~{3,})(.*)$/.exec(line);
    if (fence) {
      const marker = fence[1][0], minimum = fence[1].length;
      let last = i + 1;
      while (last < lines.length && !new RegExp(`^\\s{0,3}${marker}{${minimum},}\\s*$`).test(lines[last].text)) last++;
      if (last < lines.length) { add("code-block", i, last, { language: fence[2].trim().split(/\s+/)[0] || undefined, value: lines.slice(i + 1, last).map((item) => item.text).join("\n") }); i = last + 1; }
      else { add("code-block", i, lines.length - 1, { language: fence[2].trim().split(/\s+/)[0] || undefined, value: lines.slice(i + 1).map((item) => item.text).join("\n") }); issues.push({ code: "markdown-unclosed-fence", severity: "warning", message: "Bloco de código sem fechamento.", location: location(source, lines[i].start, lines.at(-1)!.end) }); i = lines.length; }
      continue;
    }
    const heading = /^\s{0,3}(#{1,6})\s+(.+?)\s*#*\s*$/.exec(line);
    if (heading) {
      const level = heading[1].length, title = heading[2];
      headings.splice(level - 1);
      headings[level - 1] = title;
      add("heading", i, i, { level, value: title, children: inlineNodes(source, lines[i].start + line.indexOf(title), lines[i].start + line.indexOf(title) + title.length, 0, `body[${nodes.length}]`, headings) });
      i++; continue;
    }
    if (/^\s{0,3}<!--/.test(line)) {
      let last = i;
      while (last < lines.length - 1 && !lines.slice(i, last + 1).map((x) => x.text).join("\n").includes("-->")) last++;
      add("html-comment", i, last, { value: lines.slice(i, last + 1).map((x) => x.text).join("\n").replace(/^\s*<!--|-->\s*$/g, "") });
      i = last + 1; continue;
    }
    if (/^\s{0,3}</.test(line)) {
      let last = i;
      while (last < lines.length - 1 && !isBlank(lines[last + 1].text)) last++;
      add("html-fragment", i, last);
      const parsed = parseHtmlBlock(source, lines[i].start, lines[last].end, nodes.length - 1, `body[${nodes.length - 1}]`, headings, issues);
      nodes[nodes.length - 1] = parsed;
      i = last + 1; continue;
    }
    if (line.includes("|") && i + 1 < lines.length && /^\s*\|?\s*:?-{3,}/.test(lines[i + 1].text)) {
      let last = i + 2;
      while (last < lines.length && lines[last].text.includes("|") && !isBlank(lines[last].text)) last++;
      const rows = lines.slice(i, last).map((item) => splitTableRow(item.text));
      add("table", i, last - 1, { tableRows: rows });
      i = last; continue;
    }
    if (/^\s{0,3}>/.test(line)) {
      let last = i;
      while (last + 1 < lines.length && /^\s{0,3}>/.test(lines[last + 1].text)) last++;
      add("blockquote", i, last, { value: lines.slice(i, last + 1).map((item) => item.text.replace(/^\s{0,3}>\s?/, "")).join("\n") });
      i = last + 1; continue;
    }
    if (/^\s{0,3}([-*+]\s|\d+[.)]\s)/.test(line)) {
      let last = i;
      while (last + 1 < lines.length && (/^\s{0,3}([-*+]\s|\d+[.)]\s)/.test(lines[last + 1].text) || /^\s{2,}\S/.test(lines[last + 1].text))) last++;
      const items = lines.slice(i, last + 1).map((item) => {
        const match = /^(\s*)(?:[-*+]|\d+[.)])\s+(.*)$/.exec(item.text);
        return { depth: Math.floor((match?.[1].length ?? 0) / 2), text: match?.[2] ?? item.text.trim() };
      });
      add("list", i, last, { children: items.map((item, index) => node(source, "list-item", lines[i + index].start, lines[i + index].end, index, `body[${nodes.length}].items[${index}]`, headings, { depth: item.depth, value: item.text, children: inlineNodes(source, lines[i + index].start + lines[i + index].text.indexOf(item.text), lines[i + index].end, 0, `body[${nodes.length}].items[${index}]`, headings) })) });
      i = last + 1; continue;
    }
    let last = i;
    while (last + 1 < lines.length && !isBlank(lines[last + 1].text) && !isBlockStart(lines[last + 1].text)) last++;
    const start = lines[i].start, end = lines[last].end;
    add("paragraph", i, last, { children: inlineNodes(source, start, end, 0, `body[${nodes.length}]`, headings) });
    i = last + 1;
  }

  const sha256 = createHash("sha256").update(source, "utf8").digest("hex");
  return { origin, sha256, raw: source, ...(frontMatter ? { frontMatter } : {}), bodyRaw, nodes, issues };
}
