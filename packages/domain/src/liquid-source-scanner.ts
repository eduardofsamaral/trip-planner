import { createHash } from "node:crypto";

export type LiquidVisibility = "PUBLIC" | "INTERNAL" | "unclassified";

export interface LiquidSourceRange {
  startByteOffset: number;
  endByteOffset: number;
  startLine: number;
  endLine: number;
  startColumn: number;
  endColumn: number;
}

export interface LiquidArgument {
  name: string;
  raw: string;
  kind: "literal" | "variable";
  value: string;
  capture_id?: string;
}

export interface LiquidCaptureNode {
  id: string;
  type: "capture";
  name: string;
  raw: string;
  content_raw: string;
  range: LiquidSourceRange;
  content_range: LiquidSourceRange;
  visibility: LiquidVisibility;
}

export interface LiquidIncludeNode {
  id: string;
  type: "include";
  template: string;
  raw: string;
  arguments: LiquidArgument[];
  range: LiquidSourceRange;
  visibility: LiquidVisibility;
}

export type LiquidSourceNode = LiquidCaptureNode | LiquidIncludeNode;

export interface LiquidSourceIssue {
  code: string;
  severity: "blocking" | "warning";
  message: string;
  range?: LiquidSourceRange;
}

export interface ScannedLiquidSource {
  source_sha256: string;
  nodes: LiquidSourceNode[];
  issues: LiquidSourceIssue[];
}

interface TagToken {
  name: string;
  body: string;
  raw: string;
  start: number;
  end: number;
}

function range(source: string, start: number, end: number): LiquidSourceRange {
  const before = source.slice(0, start);
  const through = source.slice(0, end);
  const startLines = before.split("\n");
  const endLines = through.split("\n");
  return {
    startByteOffset: Buffer.byteLength(before, "utf8"),
    endByteOffset: Buffer.byteLength(through, "utf8"),
    startLine: startLines.length,
    endLine: endLines.length,
    startColumn: (startLines.at(-1) ?? "").length + 1,
    endColumn: (endLines.at(-1) ?? "").length + 1,
  };
}

function findTagEnd(source: string, start: number): number {
  let quote: "'" | '"' | undefined;
  for (let index = start + 2; index < source.length - 1; index += 1) {
    const character = source[index];
    if (quote) {
      if (character === quote && source[index - 1] !== "\\") quote = undefined;
      continue;
    }
    if (character === "'" || character === '"') {
      quote = character;
      continue;
    }
    if (character === "%" && source[index + 1] === "}") return index + 2;
  }
  return -1;
}

function readTag(source: string, start: number, end: number): TagToken | undefined {
  const raw = source.slice(start, end);
  const body = raw
    .replace(/^\{%[-]?\s*/, "")
    .replace(/\s*[-]?%\}$/, "")
    .trim();
  const match = /^([A-Za-z_][\w-]*)(?:\s+([\s\S]*))?$/.exec(body);
  if (!match) return undefined;
  return { name: match[1], body: match[2] ?? "", raw, start, end };
}

function tokenizeArguments(input: string): string[] {
  const tokens: string[] = [];
  let token = "";
  let quote: "'" | '"' | undefined;
  for (let index = 0; index < input.length; index += 1) {
    const character = input[index];
    if (quote) {
      token += character;
      if (character === quote && input[index - 1] !== "\\") quote = undefined;
    } else if (character === "'" || character === '"') {
      quote = character;
      token += character;
    } else if (/\s/.test(character)) {
      if (token) tokens.push(token);
      token = "";
    } else {
      token += character;
    }
  }
  if (token) tokens.push(token);
  return tokens;
}

function parseInclude(body: string): { template: string; arguments: LiquidArgument[] } | undefined {
  const tokens = tokenizeArguments(body);
  const template = tokens.shift();
  if (!template) return undefined;
  const arguments_: LiquidArgument[] = [];
  for (const token of tokens) {
    const match = /^([A-Za-z_][\w-]*)=(.*)$/.exec(token);
    if (!match) continue;
    const rawValue = match[2];
    const quoted = /^(["'])([\s\S]*)\1$/.exec(rawValue);
    arguments_.push({
      name: match[1],
      raw: token,
      kind: quoted ? "literal" : "variable",
      value: quoted ? quoted[2] : rawValue,
    });
  }
  return { template, arguments: arguments_ };
}

function visibilityRanges(source: string): Array<{ start: number; end: number; visibility: "PUBLIC" | "INTERNAL" }> {
  const markerPattern = /<!--\s*(PUBLIC|INTERNAL):(START|END)\s*-->/g;
  const intervals: Array<{ start: number; end: number; visibility: "PUBLIC" | "INTERNAL" }> = [];
  let active: { visibility: "PUBLIC" | "INTERNAL"; start: number } | undefined;
  for (const match of source.matchAll(markerPattern)) {
    const markerStart = match.index ?? 0;
    const markerEnd = markerStart + match[0].length;
    if (match[2] === "START") {
      if (!active) active = { visibility: match[1] as "PUBLIC" | "INTERNAL", start: markerEnd };
    } else if (active && active.visibility === match[1]) {
      intervals.push({ start: active.start, end: markerStart, visibility: active.visibility });
      active = undefined;
    }
  }
  return intervals;
}

/**
 * Scans Liquid capture/include tags without evaluating Liquid, filters,
 * templates, layouts or includes. All locators refer to the original UTF-8
 * source and each include argument remains a literal or unresolved variable.
 */
export function scanLiquidSource(source: string): ScannedLiquidSource {
  const source_sha256 = createHash("sha256").update(source, "utf8").digest("hex");
  const issues: LiquidSourceIssue[] = [];
  const nodes: LiquidSourceNode[] = [];
  const visibility = visibilityRanges(source);
  const visibilityAt = (offset: number): LiquidVisibility =>
    visibility.find((item) => offset >= item.start && offset < item.end)?.visibility ?? "unclassified";

  const captures: Array<{ name: string; id: string; start: number; openEnd: number }> = [];
  let rawMode: "raw" | "comment" | undefined;
  let cursor = 0;
  let sequence = 0;

  while (cursor < source.length) {
    const start = source.indexOf("{%", cursor);
    if (start < 0) break;
    const end = findTagEnd(source, start);
    if (end < 0) {
      issues.push({
        code: "liquid-tag-unclosed",
        severity: "blocking",
        message: "Tag Liquid iniciado sem delimitador de fechamento.",
        range: range(source, start, source.length),
      });
      break;
    }
    const tag = readTag(source, start, end);
    cursor = end;
    if (!tag) continue;

    if (rawMode) {
      if ((rawMode === "raw" && tag.name === "endraw") ||
          (rawMode === "comment" && tag.name === "endcomment")) rawMode = undefined;
      continue;
    }
    if (tag.name === "raw" || tag.name === "comment") {
      rawMode = tag.name;
      continue;
    }

    if (tag.name === "capture") {
      const name = tag.body.trim();
      if (!/^[A-Za-z_][\w-]*$/.test(name)) {
        issues.push({
          code: "liquid-capture-name-invalid",
          severity: "blocking",
          message: "Nome de capture inválido ou não suportado.",
          range: range(source, tag.start, tag.end),
        });
        continue;
      }
      const id = `capture:${name}@${range(source, tag.start, tag.end).startByteOffset}`;
      captures.push({ name, id, start: tag.start, openEnd: tag.end });
      continue;
    }

    if (tag.name === "endcapture") {
      const capture = captures.pop();
      if (!capture) {
        issues.push({
          code: "liquid-capture-unmatched-end",
          severity: "blocking",
          message: "endcapture sem capture correspondente.",
          range: range(source, tag.start, tag.end),
        });
        continue;
      }
      sequence += 1;
      const sourceRange = range(source, capture.start, tag.end);
      const contentRange = range(source, capture.openEnd, tag.start);
      nodes.push({
        id: capture.id,
        type: "capture",
        name: capture.name,
        raw: source.slice(capture.start, tag.end),
        content_raw: source.slice(capture.openEnd, tag.start),
        range: sourceRange,
        content_range: contentRange,
        visibility: visibilityAt(capture.start),
      });
      continue;
    }

    if (tag.name === "include") {
      const parsed = parseInclude(tag.body);
      if (!parsed) {
        issues.push({
          code: "liquid-include-invalid",
          severity: "blocking",
          message: "Chamada include sem template identificável.",
          range: range(source, tag.start, tag.end),
        });
        continue;
      }
      sequence += 1;
      const sourceRange = range(source, tag.start, tag.end);
      nodes.push({
        id: `include:${parsed.template}@${sourceRange.startByteOffset}`,
        type: "include",
        template: parsed.template,
        raw: tag.raw,
        arguments: parsed.arguments,
        range: sourceRange,
        visibility: visibilityAt(tag.start),
      });
    }
  }

  for (const capture of captures) {
    issues.push({
      code: "liquid-capture-unclosed",
      severity: "blocking",
      message: `capture "${capture.name}" sem endcapture.`,
      range: range(source, capture.start, source.length),
    });
  }

  const completedCaptures = nodes.filter((node): node is LiquidCaptureNode => node.type === "capture");
  const includes = nodes.filter((node): node is LiquidIncludeNode => node.type === "include");
  for (const include of includes) {
    for (const argument of include.arguments) {
      if (argument.kind !== "variable") continue;
      const candidates = completedCaptures
        .filter((capture) => capture.name === argument.value && capture.range.startByteOffset < include.range.startByteOffset)
        .sort((left, right) => right.range.startByteOffset - left.range.startByteOffset);
      if (candidates[0]) argument.capture_id = candidates[0].id;
    }
  }

  nodes.sort((left, right) => left.range.startByteOffset - right.range.startByteOffset);
  return { source_sha256, nodes, issues };
}
