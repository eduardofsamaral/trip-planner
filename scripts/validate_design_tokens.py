#!/usr/bin/env python3
"""Fiscaliza declarações visuais locais e impede novas regressões de Design Tokens.

A definição central em :root pode conter valores concretos. Fora dela, propriedades
visuais devem consumir tokens semânticos/de componente/tema. O modo --changed-only
avalia apenas linhas adicionadas no diff contra a base da PR, permitindo corrigir
o legado progressivamente sem aceitar novas violações.
"""
from __future__ import annotations

import argparse
import re
import subprocess
import sys
from dataclasses import dataclass
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
TOKEN_RE = re.compile(r"var\(\s*--(?:ds-semantic|ds-component|theme)-[\w-]+", re.I)
DECLARATION_RE = re.compile(r"^\s*([a-z-]+)\s*:\s*(.*?)\s*;?\s*(?:/\*.*?\*/)?\s*$", re.I)

# Propriedades que representam decisões de apresentação. Geometria de composição
# (width/height/grid-template/position) fica fora desta lista deliberadamente.
VISUAL_PROPERTIES = {
    "color", "background", "background-color", "background-image",
    "border", "border-top", "border-right", "border-bottom", "border-left",
    "border-color", "border-top-color", "border-right-color",
    "border-bottom-color", "border-left-color", "border-width",
    "border-top-width", "border-right-width", "border-bottom-width",
    "border-left-width", "border-style", "border-radius",
    "box-shadow", "text-shadow", "font", "font-family", "font-size",
    "font-style", "font-weight", "line-height", "letter-spacing",
    "text-decoration", "text-decoration-color", "text-decoration-thickness",
    "margin", "margin-top", "margin-right", "margin-bottom", "margin-left",
    "padding", "padding-top", "padding-right", "padding-bottom", "padding-left",
    "gap", "row-gap", "column-gap", "outline", "outline-color",
    "outline-width", "outline-offset", "opacity", "transition",
    "transition-duration", "transition-timing-function", "animation",
    "animation-duration", "transform-origin",
}
SOURCE_SUFFIXES = {".scss", ".css"}
SOURCE_DIRS = ("assets",)
INLINE_DIRS = ("_includes", "_layouts")


@dataclass(frozen=True)
class Finding:
    path: str
    line: int
    property: str
    value: str
    selector: str

    def render(self) -> str:
        return f"{self.path}:{self.line}: {self.selector} {{{self.property}: {self.value}}}"


def _strip_comment(line: str) -> str:
    return re.sub(r"/\*.*?\*/", "", line).split("//", 1)[0]


def scan_stylesheet(path: Path) -> list[Finding]:
    """Varre declarações linha a linha mantendo contexto de blocos/seletores SCSS."""
    findings: list[Finding] = []
    stack: list[tuple[str, bool]] = []
    in_block_comment = False
    for number, original in enumerate(path.read_text(encoding="utf-8").splitlines(), 1):
        line = original
        if in_block_comment:
            if "*/" not in line:
                continue
            line = line.split("*/", 1)[1]
            in_block_comment = False
        while "/*" in line:
            before, rest = line.split("/*", 1)
            if "*/" not in rest:
                line = before
                in_block_comment = True
                break
            line = before + rest.split("*/", 1)[1]
        clean = line.strip()
        if not clean:
            continue

        match = DECLARATION_RE.match(_strip_comment(line))
        if match:
            prop, value = match.groups()
            prop = prop.lower()
            in_token_root = any(is_root for _, is_root in stack)
            if prop in VISUAL_PROPERTIES and not in_token_root and not TOKEN_RE.search(value):
                # Valores universais de reset/herança não constituem uma decisão visual.
                if value.strip().lower() not in {"inherit", "initial", "unset", "revert", "none", "normal", "transparent", "currentcolor"}:
                    selector = next((name for name, _ in reversed(stack) if name and not name.startswith("@")), "<seletor>")
                    findings.append(Finding(path.relative_to(ROOT).as_posix(), number, prop, value.strip(), selector))

        # Atualiza a pilha após ler declarações; suporta seletores aninhados e @media.
        opens = clean.count("{")
        closes = clean.count("}")
        if opens:
            prefix = clean.split("{", 1)[0].strip()
            is_root = ":root" in prefix or "[data-theme" in prefix
            for _ in range(opens):
                stack.append((prefix, is_root))
        for _ in range(closes):
            if stack:
                stack.pop()
    return findings


def scan_inline_styles() -> list[Finding]:
    findings: list[Finding] = []
    for directory in INLINE_DIRS:
        root = ROOT / directory
        if not root.exists():
            continue
        for path in root.rglob("*.html"):
            for number, line in enumerate(path.read_text(encoding="utf-8").splitlines(), 1):
                for match in re.finditer(r"\bstyle\s*=\s*([\"'])(.*?)\1", line, re.I):
                    for declaration in match.group(2).split(";"):
                        item = re.match(r"\s*([a-z-]+)\s*:\s*(.*?)\s*$", declaration, re.I)
                        if not item:
                            continue
                        prop, value = item.groups()
                        if prop.lower() in VISUAL_PROPERTIES and not TOKEN_RE.search(value):
                            if value.lower() not in {"inherit", "initial", "unset", "none", "normal", "transparent", "currentcolor"}:
                                findings.append(Finding(path.relative_to(ROOT).as_posix(), number, prop.lower(), value, "[style inline]"))
    return findings


def source_files() -> list[Path]:
    files: list[Path] = []
    for directory in SOURCE_DIRS:
        root = ROOT / directory
        if root.exists():
            files.extend(p for p in root.rglob("*") if p.is_file() and p.suffix.lower() in SOURCE_SUFFIXES)
    return sorted(files)


def added_line_numbers(base: str) -> dict[str, set[int]]:
    result = subprocess.run(
        ["git", "diff", "--unified=0", f"{base}...HEAD", "--", "assets", "_includes", "_layouts"],
        cwd=ROOT, text=True, capture_output=True, check=True,
    )
    changed: dict[str, set[int]] = {}
    current = None
    for line in result.stdout.splitlines():
        if line.startswith("+++ b/"):
            current = line[6:]
            changed.setdefault(current, set())
        elif line.startswith("@@"):
            match = re.search(r"\+(\d+)(?:,(\d+))?", line)
            new_line = int(match.group(1)) if match else 0
        elif line.startswith("+") and not line.startswith("+++"):
            if current:
                changed.setdefault(current, set()).add(new_line)
            new_line += 1
        elif line.startswith(" ") and current:
            new_line += 1
    return changed


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--changed-only", metavar="BASE", help="falha somente em declarações adicionadas desde BASE")
    parser.add_argument("--report", action="store_true", help="lista inventário completo, sem falhar")
    args = parser.parse_args()

    findings = [finding for path in source_files() for finding in scan_stylesheet(path)]
    findings.extend(scan_inline_styles())
    if args.changed_only:
        changed = added_line_numbers(args.changed_only)
        findings = [f for f in findings if f.line in changed.get(f.path, set())]
    findings.sort(key=lambda f: (f.path, f.line, f.property))

    if findings:
        print("Declarações visuais sem Design Token:")
        for finding in findings:
            print(" - " + finding.render())
        print(f"Total: {len(findings)} ocorrência(s).")
    else:
        print("Nenhuma nova declaração visual sem token encontrada.")

    if args.report:
        return 0
    return 1 if findings else 0


if __name__ == "__main__":
    sys.exit(main())
