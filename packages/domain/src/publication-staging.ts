import type { ParsedHybridSource, SourceNode } from "./hybrid-source-parser.js";

export type SiteVisibility = "public" | "withheld";
export type PublicationStageStatus = "ready" | "withheld" | "blocked";

export interface PublicationSourceRange {
  startByteOffset: number;
  endByteOffset: number;
  startLine: number;
  endLine: number;
}

export interface SelectedEditorialBlock {
  index: number;
  content: string;
  sourceRange: PublicationSourceRange;
}

export interface PublicationStageIssue {
  code: string;
  message: string;
  sourceLine?: number;
}

export interface PublicationStage {
  status: PublicationStageStatus;
  sourceSha256: string;
  selectedBlocks: SelectedEditorialBlock[];
  internalBlockCount: number;
  unclassifiedRanges: PublicationSourceRange[];
  issues: PublicationStageIssue[];
}

/**
 * Selects editorial source blocks for a future renderer.
 *
 * This is a selection/staging boundary only: it does not render Markdown,
 * execute Liquid, sanitize HTML, or produce publishable HTML.
 */
export function stageMarkedPublication(
  parsed: ParsedHybridSource,
  siteVisibility: SiteVisibility,
): PublicationStage {
  const issues: PublicationStageIssue[] = [];
  const selectedBlocks: SelectedEditorialBlock[] = [];
  const unclassifiedRanges: PublicationSourceRange[] = [];
  let internalBlockCount = 0;

  const frontMatter = parsed.frontMatter?.value;
  const publicationMode =
    frontMatter && typeof frontMatter === "object" && !Array.isArray(frontMatter)
      ? (frontMatter as Record<string, unknown>).publication
      : undefined;

  if (publicationMode !== "marked") {
    issues.push({
      code: "publication-mode-not-marked",
      message: 'A fonte precisa declarar publication: "marked" para selecionar blocos públicos.',
    });
  }

  for (const issue of parsed.issues.filter((item) => item.severity === "blocking")) {
    issues.push({
      code: "source-parse-blocking",
      message: issue.message,
      ...(issue.location ? { sourceLine: issue.location.start.line } : {}),
    });
  }

  const comments: SourceNode[] = [];
  const visit = (nodes: SourceNode[]) => {
    for (const node of nodes) {
      if (node.type === "html-comment") comments.push(node);
      if (node.children) visit(node.children);
    }
  };
  visit(parsed.nodes);

  type Marker = {
    kind: "PUBLIC" | "INTERNAL";
    edge: "START" | "END";
    startByteOffset: number;
    endByteOffset: number;
    startLine: number;
    endLine: number;
  };

  const markers: Marker[] = [];
  for (const comment of comments) {
    const value = (comment.value ?? "").trim();
    if (!/^(PUBLIC|INTERNAL)\b/i.test(value)) continue;
    const match = /^(PUBLIC|INTERNAL)\s*:\s*(START|END)$/.exec(value);
    if (!match) {
      issues.push({
        code: "publication-marker-invalid",
        message: "Marcador PUBLIC/INTERNAL com sintaxe não reconhecida.",
        sourceLine: comment.location.start.line,
      });
      continue;
    }
    markers.push({
      kind: match[1] as Marker["kind"],
      edge: match[2] as Marker["edge"],
      startByteOffset: comment.location.start.byteOffset,
      endByteOffset: comment.location.end.byteOffset,
      startLine: comment.location.start.line,
      endLine: comment.location.end.line,
    });
  }
  markers.sort((a, b) => a.startByteOffset - b.startByteOffset);

  const source = parsed.raw;
  const byteLength = new TextEncoder().encode(source).length;
  const bodyStart = parsed.frontMatter?.location.end.byteOffset ?? 0;
  const targetOffsets = new Set<number>([
    bodyStart,
    byteLength,
    ...markers.flatMap((marker) => [marker.startByteOffset, marker.endByteOffset]),
  ]);
  const offsetLocations = new Map<number, { index: number; line: number }>();
  const encoder = new TextEncoder();
  let byteOffset = 0;
  let charIndex = 0;
  let line = 1;
  for (const character of source) {
    if (targetOffsets.has(byteOffset)) offsetLocations.set(byteOffset, { index: charIndex, line });
    byteOffset += encoder.encode(character).length;
    charIndex += character.length;
    if (character === "\n") line += 1;
  }
  if (targetOffsets.has(byteOffset)) offsetLocations.set(byteOffset, { index: charIndex, line });

  const charIndexAtByteOffset = (offset: number): number | undefined =>
    offsetLocations.get(offset)?.index;

  const lineAtByteOffset = (offset: number): number =>
    offsetLocations.get(offset)?.line ?? 1;

  const makeRange = (start: number, end: number): PublicationSourceRange => ({
    startByteOffset: start,
    endByteOffset: end,
    startLine: lineAtByteOffset(start),
    endLine: lineAtByteOffset(end),
  });

  const addUnclassifiedRange = (start: number, end: number) => {
    if (end > start) unclassifiedRanges.push(makeRange(start, end));
  };

  let cursor = bodyStart;
  let active: { kind: Marker["kind"]; contentStart: number; startLine: number } | undefined;

  for (const marker of markers) {
    if (marker.startByteOffset < bodyStart) continue;
    if (!active) {
      addUnclassifiedRange(cursor, marker.startByteOffset);
      if (marker.edge === "END") {
        issues.push({
          code: "publication-marker-unmatched-end",
          message: "Marcador END sem um START correspondente.",
          sourceLine: marker.startLine,
        });
        cursor = marker.endByteOffset;
        continue;
      }
      active = {
        kind: marker.kind,
        contentStart: marker.endByteOffset,
        startLine: marker.endLine,
      };
      cursor = marker.endByteOffset;
      continue;
    }

    if (marker.edge === "START") {
      issues.push({
        code: "publication-marker-nested",
        message: "Blocos PUBLIC/INTERNAL não podem ser aninhados.",
        sourceLine: marker.startLine,
      });
      continue;
    }
    if (marker.kind !== active.kind) {
      issues.push({
        code: "publication-marker-mismatched-end",
        message: "O tipo do marcador END não corresponde ao bloco aberto.",
        sourceLine: marker.startLine,
      });
      continue;
    }

    if (active.kind === "PUBLIC") {
      const startIndex = charIndexAtByteOffset(active.contentStart);
      const endIndex = charIndexAtByteOffset(marker.startByteOffset);
      if (startIndex === undefined || endIndex === undefined) {
        issues.push({
          code: "publication-marker-offset-invalid",
          message: "Não foi possível recuperar o trecho exato do bloco público.",
          sourceLine: active.startLine,
        });
      } else {
        selectedBlocks.push({
          index: selectedBlocks.length + 1,
          content: source.slice(startIndex, endIndex),
          sourceRange: makeRange(active.contentStart, marker.startByteOffset),
        });
      }
    } else {
      internalBlockCount += 1;
    }

    active = undefined;
    cursor = marker.endByteOffset;
  }

  if (active) {
    issues.push({
      code: "publication-marker-unclosed",
      message: "Bloco PUBLIC/INTERNAL sem marcador END.",
      sourceLine: active.startLine,
    });
  } else {
    addUnclassifiedRange(cursor, byteLength);
  }

  if (siteVisibility === "public" && selectedBlocks.length === 0 && issues.length === 0) {
    issues.push({
      code: "publication-no-public-blocks",
      message: "A viagem está marcada como pública, mas não há blocos PUBLIC válidos.",
    });
  }

  if (issues.length > 0) {
    return {
      status: "blocked",
      sourceSha256: parsed.sha256,
      selectedBlocks: [],
      internalBlockCount,
      unclassifiedRanges,
      issues,
    };
  }

  if (siteVisibility === "withheld") {
    return {
      status: "withheld",
      sourceSha256: parsed.sha256,
      selectedBlocks: [],
      internalBlockCount,
      unclassifiedRanges,
      issues: [],
    };
  }

  return {
    status: "ready",
    sourceSha256: parsed.sha256,
    selectedBlocks,
    internalBlockCount,
    unclassifiedRanges,
    issues: [],
  };
}
