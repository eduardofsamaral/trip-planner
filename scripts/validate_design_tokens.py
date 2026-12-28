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

# Propriedades que definem identidade visual compartilhada. Geometria e
# composição (margens, padding, gaps, dimensões e alinhamento) são locais.
VISUAL_PROPERTIES = {
    "color", "background", "background-color", "background-image",
    "border", "border-top", "border-right", "border-bottom", "border-left",
    "border-color", "border-top-color", "border-right-color",
    "border-bottom-color", "border-left-color", "border-width",
    "border-top-width", "border-right-width", "border-bottom-width",
    "border-left-width", "border-style", "border-radius",
    "box-shadow", "text-shadow", "font", "font-family", "font-size",
    "font-style", "font-weight", "line-height", "letter-spacing",
    "outline", "outline-color", "outline-width", "outline-offset",
    "transition", "transition-duration", "transition-timing-function",
    "animation", "animation-duration", "transform-origin",
}
# O estilo da borda (solid/dashed/dotted) comunica estrutura e estado do componente;
# não é um valor de identidade visual compartilhada e pode permanecer local.
# Propriedades funcionais/ornamentais também podem permanecer locais.
LOCAL_FUNCTIONAL_PROPERTIES = {"text-decoration", "text-decoration-color",
                               "text-decoration-thickness", "opacity"}
SOURCE_SUFFIXES = {".scss", ".css"}
SOURCE_DIRS = ("assets", "apps/astro-preview/src/components")
INLINE_DIRS = ("_includes", "_layouts")
ASTRO_DIR = "apps/astro-preview"


@dataclass(frozen=True)
class Finding:
    path: str
    line: int
    property: str
    value: str
    selector: str

    def render(self) -> str:
        return f"{self.path}:{self.line}: {self.selector} {{{self.property}: {self.value}}}"




def _is_zero_spacing_reset(value: str) -> bool:
    """Zero-only spacing resets are structural resets, not visual scale choices."""
    return bool(re.fullmatch(r"(?:0(?:\.0+)?(?:px|rem|em|%)?\s*)+", value.strip(), re.I))


def should_report_declaration(prop: str, value: str) -> bool:
    """Classifica uma declaração de forma idêntica em todos os caminhos do scanner."""
    prop = prop.lower()
    normalized = value.strip().lower()
    if prop not in VISUAL_PROPERTIES:
        return False
    if TOKEN_RE.search(value):
        return False
    if normalized in {
        "inherit", "initial", "unset", "revert", "none",
        "normal", "transparent", "currentcolor",
    }:
        return False
    # Reset explícito e funcional, não uma decisão de identidade visual.
    if prop in {"border", "border-top", "border-right", "border-bottom",
                "border-left", "outline"} and normalized in {"0", "none"}:
        return False
    if prop in {"border-radius", "outline-offset"} and _is_zero_spacing_reset(value):
        return False
    # Raio circular de avatar e pequeno raio de foco são geometria funcional local.
    if prop == "border-radius" and normalized in {"50%", "3px"}:
        return False
    return True


def _strip_comment(line: str) -> str:
    return re.sub(r"/\*.*?\*/", "", line).split("//", 1)[0]


def scan_stylesheet(path: Path) -> list[Finding]:
    """Varre regras SCSS/CSS, inclusive declarações na mesma linha e aninhamento."""
    findings: list[Finding] = []
    stack: list[tuple[str, bool]] = []
    source = path.read_text(encoding="utf-8")
    token_exception_lines = {
        number
        for number, line in enumerate(source.splitlines(), 1)
        if "design-token-exception:" in line
    }
    # Remove comentários preservando quebras para manter números de linha.
    source = re.sub(r"/\*.*?\*/", lambda m: "\n" * m.group(0).count("\n"), source, flags=re.S)
    source = re.sub(r"//[^\n]*", "", source)
    for number, line in enumerate(source.splitlines(), 1):
        buffer = ""
        quote = None
        escaped = False
        for char in line:
            if quote:
                buffer += char
                if escaped:
                    escaped = False
                elif char == "\\":
                    escaped = True
                elif char == quote:
                    quote = None
                continue
            if char in ("'", '"'):
                quote = char
                buffer += char
            elif char == "{":
                selector = buffer.strip()
                is_root = ":root" in selector or "[data-theme" in selector
                stack.append((selector, is_root))
                buffer = ""
            elif char in (";", "}"):
                declaration = DECLARATION_RE.match(buffer.strip())
                if declaration:
                    prop, value = declaration.groups()
                    prop = prop.lower()
                    if number not in token_exception_lines and should_report_declaration(prop, value):
                        selector = next(
                            (name for name, _ in reversed(stack)
                             if name and not name.startswith("@")),
                            "<seletor>",
                        )
                        findings.append(Finding(
                            path.relative_to(ROOT).as_posix(), number,
                            prop, value.strip(), selector,
                        ))
                buffer = ""
                if char == "}":
                    if stack:
                        stack.pop()
            else:
                buffer += char
        # CSS/SCSS permite declarações sem ponto e vírgula antes do fechamento
        # da linha; só são aceitas se o buffer corresponder a uma declaração.
        declaration = DECLARATION_RE.match(buffer.strip())
        if declaration:
            prop, value = declaration.groups()
            prop = prop.lower()
            if number not in token_exception_lines and should_report_declaration(prop, value):
                selector = next((name for name, _ in reversed(stack)
                                 if name and not name.startswith("@")), "<seletor>")
                findings.append(Finding(
                    path.relative_to(ROOT).as_posix(), number,
                    prop, value.strip(), selector,
                ))
    return findings


def scan_inline_styles() -> list[Finding]:
    """Analisa atributos style completos, inclusive quando ocupam várias linhas."""
    findings: list[Finding] = []
    style_attribute = re.compile(r"\bstyle\s*=\s*([\"'])(.*?)\1", re.I | re.S)
    for directory in INLINE_DIRS:
        root = ROOT / directory
        if not root.exists():
            continue
        for path in root.rglob("*.html"):
            source = path.read_text(encoding="utf-8")
            for match in style_attribute.finditer(source):
                start_line = source.count("\n", 0, match.start()) + 1
                body = match.group(2)
                for declaration in body.split(";"):
                    item = re.match(r"\s*([a-z-]+)\s*:\s*(.*?)\s*$", declaration, re.I | re.S)
                    if not item:
                        continue
                    prop, value = item.groups()
                    prop = prop.lower()
                    normalized = value.strip().lower()
                    if should_report_declaration(prop, value):
                        line = start_line + body.count("\n", 0, body.find(declaration))
                        findings.append(Finding(
                            path.relative_to(ROOT).as_posix(), line,
                            prop, value.strip(), "[style inline]",
                        ))
    return findings



def scan_astro_local_styles() -> list[Finding]:
    """Proíbe qualquer CSS local ou atributo style em arquivos Astro."""
    findings: list[Finding] = []
    root = ROOT / ASTRO_DIR
    if not root.exists():
        return findings
    patterns = (
        (re.compile(r"<style\b[^>]*>", re.I), "astro-style-block"),
        (re.compile(r"\bstyle\s*=", re.I), "astro-inline-style"),
    )
    for path in root.rglob("*.astro"):
        source = path.read_text(encoding="utf-8")
        for pattern, violation in patterns:
            for match in pattern.finditer(source):
                line = source.count("\n", 0, match.start()) + 1
                findings.append(Finding(
                    path.relative_to(ROOT).as_posix(), line,
                    violation, match.group(0), "[Astro: CSS local proibido]",
                ))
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
        ["git", "diff", "--unified=0", f"{base}...HEAD", "--", "assets", "_includes", "_layouts", ASTRO_DIR],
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
    findings.extend(scan_astro_local_styles())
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
