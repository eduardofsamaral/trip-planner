#!/usr/bin/env python3
"""Filtra o Markdown das páginas marcadas antes da geração do GitHub Pages.

O arquivo-fonte no Git não é alterado: somente o checkout efêmero do workflow
é transformado. O filtro é deliberadamente fail-closed.
"""
from pathlib import Path
import re
import sys

ROOT = Path(__file__).resolve().parents[1]
TRIPS_DIR = ROOT / "trips"
START = "<!-- PUBLIC:START -->"
END = "<!-- PUBLIC:END -->"
FRONTMATTER = re.compile(r"\A---\n(.*?)\n---\n", re.S)


def extract_frontmatter(text):
    match = FRONTMATTER.match(text)
    if not match:
        raise ValueError("front matter ausente ou inválido")
    return match.group(0), match.group(1)


def is_marked(metadata):
    return re.search(r'^publication:\s*["\']marked["\']\s*$', metadata, re.M) is not None


def filter_public_blocks(text):
    frontmatter, metadata = extract_frontmatter(text)
    body = text[len(frontmatter):]
    lines = body.splitlines(keepends=True)
    output, block, inside, count = [], [], False, 0
    for line_number, line in enumerate(lines, start=1):
        token = line.strip()
        if token == START:
            if inside:
                raise ValueError(f"bloco público aninhado na linha {line_number}")
            inside, block = True, []
        elif token == END:
            if not inside:
                raise ValueError(f"fechamento sem abertura na linha {line_number}")
            inside = False
            output.extend(block)
            output.append("\n")
            count += 1
            block = []
        elif inside:
            if START in line or END in line:
                raise ValueError(f"delimitador deve ocupar uma linha própria (linha {line_number})")
            block.append(line)
    if inside:
        raise ValueError("bloco público sem fechamento")
    if count == 0:
        raise ValueError("publication: marked exige ao menos um bloco público")
    filtered = frontmatter + "\n" + "".join(output).strip() + "\n"
    if START in filtered or END in filtered:
        raise ValueError("delimitadores não foram removidos corretamente")
    return filtered, count


def prepare_editorial_headings(text):
    """Remove numbering from published headings; keep source Markdown unchanged."""
    text = re.sub(
        r'^(#{1,6})[ \\t]+(?:\\d+(?:\\.\\d+)*[.)]?)[ \\t]+',
        r'\\1 ',
        text,
        flags=re.M,
    )
    text = re.sub(
        r'^##[ \\t]+Bloco C[ \\t]*[—–-][ \\t]*Transformar em roteiro executável[ \\t]*    changed = []
    for path in sorted(TRIPS_DIR.glob("*.md")):
        original = path.read_text(encoding="utf-8")
        _, metadata = extract_frontmatter(original)
        if not is_marked(metadata):
            continue
        filtered, count = filter_public_blocks(original)
        filtered = prepare_editorial_headings(filtered)
        path.write_text(filtered, encoding="utf-8")
        changed.append((path.relative_to(ROOT), count, len(original), len(filtered)))
    if not changed:
        print("Nenhum roteiro marcado para publicação seletiva.")
        return
    for path, count, before, after in changed:
        print(f"{path}: {count} blocos públicos; {before} → {after} caracteres no build")
    print("Conteúdo fora dos blocos públicos excluído antes do Jekyll.")


if __name__ == "__main__":
    try:
        main()
    except Exception as exc:
        print(f"ERRO ao preparar conteúdo público: {exc}", file=sys.stderr)
        raise SystemExit(1)
,
        '## Roteiro e logística',
        text,
        flags=re.M | re.I,
    )
    text = re.sub(
        r'^##[ \\t]+Bloco D[ \\t]*[—–-][ \\t]*Preparar e controlar[ \\t]*    changed = []
    for path in sorted(TRIPS_DIR.glob("*.md")):
        original = path.read_text(encoding="utf-8")
        _, metadata = extract_frontmatter(original)
        if not is_marked(metadata):
            continue
        filtered, count = filter_public_blocks(original)
        path.write_text(filtered, encoding="utf-8")
        changed.append((path.relative_to(ROOT), count, len(original), len(filtered)))
    if not changed:
        print("Nenhum roteiro marcado para publicação seletiva.")
        return
    for path, count, before, after in changed:
        print(f"{path}: {count} blocos públicos; {before} → {after} caracteres no build")
    print("Conteúdo fora dos blocos públicos excluído antes do Jekyll.")


if __name__ == "__main__":
    try:
        main()
    except Exception as exc:
        print(f"ERRO ao preparar conteúdo público: {exc}", file=sys.stderr)
        raise SystemExit(1)
,
        '## Preparação e informações práticas',
        text,
        flags=re.M | re.I,
    )
    return text


def main():
    changed = []
    for path in sorted(TRIPS_DIR.glob("*.md")):
        original = path.read_text(encoding="utf-8")
        _, metadata = extract_frontmatter(original)
        if not is_marked(metadata):
            continue
        filtered, count = filter_public_blocks(original)
        path.write_text(filtered, encoding="utf-8")
        changed.append((path.relative_to(ROOT), count, len(original), len(filtered)))
    if not changed:
        print("Nenhum roteiro marcado para publicação seletiva.")
        return
    for path, count, before, after in changed:
        print(f"{path}: {count} blocos públicos; {before} → {after} caracteres no build")
    print("Conteúdo fora dos blocos públicos excluído antes do Jekyll.")


if __name__ == "__main__":
    try:
        main()
    except Exception as exc:
        print(f"ERRO ao preparar conteúdo público: {exc}", file=sys.stderr)
        raise SystemExit(1)
