#!/usr/bin/env python3
"""Validate the mandatory Skills-governance evidence in a pull request body."""
from __future__ import annotations

import os
import re
import sys
from pathlib import Path

REQUIRED_SECTIONS = (
    "Escopo e impacto",
    "Skills consultadas (arquivo, versão e referência da main)",
    "Autoridade e conflitos",
    "Critérios de aceitação derivados",
    "Testes e atualização do contrato",
    "Validação final e limitações",
)
PLACEHOLDERS = (
    "objetivo:",
    "arquivos/domínios afetados:",
    "skill/contrato:",
    "versão:",
    "commit sha da main:",
    "regra/seção aplicada:",
    "matriz de autoridade aplicada:",
    "conflitos identificados e resolução:",
    "critério observável — fonte e seção:",
    "testes adicionados/alterados:",
    "testes existentes revisados:",
    "comandos executados e resultados:",
)


def validate(body: str) -> list[str]:
    errors: list[str] = []
    normalized = body.casefold()
    for heading in REQUIRED_SECTIONS:
        if f"## {heading}".casefold() not in normalized:
            errors.append(f"Seção obrigatória ausente: {heading}")

    if len(body.strip()) < 500:
        errors.append("O corpo da PR está curto demais para registrar as evidências obrigatórias.")

    for placeholder in PLACEHOLDERS:
        if placeholder in normalized:
            # A label is expected in a template; require content after its line.
            line = next((line for line in body.splitlines() if placeholder in line.casefold()), "")
            value = line.split(":", 1)[-1].strip()
            if not value or value.startswith("[") or value.endswith("..."):
                errors.append(f"Campo não preenchido: {placeholder.rstrip(':')}")

    if not re.search(r"(?i)docs/[^\s)]+\.md", body):
        errors.append("Informe pelo menos um caminho de Skill/contrato em docs/.")

    if not re.search(r"(?i)vers[aã]o\s*[:=]\s*[^\n]+", body):
        errors.append("Informe a versão declarada de cada Skill/contrato aplicável.")

    if not re.search(r"(?i)(?:sha|commit)[^\n]*\b(?:[0-9a-f]{40}|[0-9a-f]{64})\b", body):
        errors.append("Informe ao menos um SHA completo de commit da main.")

    if not re.search(r"(?i)(?:pytest|unittest|playwright|build|validate_|teste|validaç)", body):
        errors.append("Informe testes ou validações executadas, ou justifique explicitamente a não aplicabilidade.")

    return errors


def main() -> int:
    body = os.environ.get("PR_BODY", "")
    errors = validate(body)
    if errors:
        print("Falha no gate de governança das Skills:")
        for error in errors:
            print(f"- {error}")
        return 1
    print("Gate de governança das Skills: evidências mínimas presentes.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
