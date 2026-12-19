#!/usr/bin/env python3
"""Gera o painel SVG a partir dos metadados e do conteúdo dos roteiros."""
import argparse
import html
import json
import re
from collections import Counter
from datetime import date
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
TRIPS_DIR = ROOT / "trips"
OUTPUT = ROOT / "assets" / "painel-viagens.svg"
EXPECTED_IDS = [f"{number:02d}" for number in range(1, 17)]
COLORS = {"avancado": "#287A5B", "parcial": "#B7791F", "inicial": "#64748B"}
LABELS = {"avancado": "Avançado", "parcial": "Parcial", "inicial": "Inicial"}
GROUP_LABELS = {"avancado": "Refinamento avançado", "parcial": "Refinamento parcial", "inicial": "Etapa inicial"}
REQUIRED_METADATA_FIELDS = {"number", "title"}
LEGACY_METADATA_FIELDS = {"trip_id", "trip_name"}
EDITORIAL_METADATA_FIELDS = {
    "layout", "editorial_title", "editorial_subtitle", "editorial_summary",
    "status_label", "budget_note", "facts", "gallery",
    "map", "bases", "transfers", "days", "experience_cards", "visa_status",
    "route_stages", "day_trip_summaries", "circuit_stages", "transport_summary", "international_flights",
}
OPTIONAL_METADATA_FIELDS = {
    "region", "countries", "status", "season", "duration_nights", "duration_days",
    "start_city", "end_city", "cover_image", "cover_alt", "cover_credit",
    "cover_source", "cover_license", "summary", "publication",
}
VALID_REGIONS = {
    "África", "América Central e Caribe", "América do Norte",
    "América do Sul", "Ásia", "Europa", "Oceania", "Multirregional",
}
VALID_STATUSES = {
    "ideia", "em_avaliacao", "em_planejamento", "planejada",
    "reservada", "em_andamento", "concluida", "cancelada",
}
TEXT_METADATA_FIELDS = {
    "title", "region", "status", "season", "start_city", "end_city",
    "cover_image", "cover_alt", "cover_credit", "cover_source",
    "cover_license", "summary",
}
CRITERIA = [
    ("rota_duracao", "Rota e duração"),
    ("bases_noites", "Cidades-base e noites"),
    ("atracoes", "Atrações e passeios"),
    ("transporte", "Transporte e deslocamentos"),
    ("voos_rec", "Voos de entrada/saída (código IATA)"),
    ("sazonalidade", "Época e comparação sazonal"),
    ("orcamento", "Orçamento com valores"),
    ("hospedagem", "Hospedagem"),
    ("documentos_seguranca", "Documentos e segurança"),
    ("mapas_fontes", "Mapas e fontes"),
]

def parse_frontmatter(content):
    """Lê metadados operacionais e ignora blocos editoriais estruturados."""
    if not content.startswith("---\n"):
        raise ValueError("frontmatter YAML ausente no início do arquivo")
    closing = content.find("\n---\n", 4)
    if closing < 0:
        raise ValueError("frontmatter YAML sem delimitador de fechamento")
    values = {}
    skipping_editorial_block = False
    for line in content[4:closing].splitlines():
        if not line.strip():
            continue
        if line[:1].isspace() and skipping_editorial_block:
            continue
        skipping_editorial_block = False
        match = re.fullmatch(r"([a-z_]+):\s*(.*)", line.strip())
        if not match:
            raise ValueError(f"campo de frontmatter inválido: {line!r}")
        key, raw_value = match.groups()
        if key in EDITORIAL_METADATA_FIELDS:
            skipping_editorial_block = True
            continue
        if key in values:
            raise ValueError(f"campo duplicado no frontmatter: {key}")
        if key not in REQUIRED_METADATA_FIELDS | OPTIONAL_METADATA_FIELDS | LEGACY_METADATA_FIELDS:
            raise ValueError(f"campo de metadados não reconhecido: {key}")
        try:
            if raw_value == "null":
                value = None
            elif raw_value.startswith('"') or raw_value.startswith("["):
                value = json.loads(raw_value)
            elif re.fullmatch(r"-?\d+", raw_value):
                value = int(raw_value)
            else:
                raise ValueError("use string entre aspas duplas, inteiro, null ou lista inline")
        except (json.JSONDecodeError, ValueError) as exc:
            raise ValueError(f"valor inválido para {key}: {raw_value!r}") from exc
        values[key] = value

    for new_key, aliases in (
        ("number", ("trip_id",)),
        ("title", ("trip_name",)),
    ):
        present_aliases = [alias for alias in aliases if alias in values]
        if new_key in values and present_aliases:
            raise ValueError(f"não misturar campos antigos e novos para {new_key}")
        if len(present_aliases) > 1:
            raise ValueError(f"múltiplos aliases antigos para {new_key}")
        if present_aliases:
            values[new_key] = values.pop(present_aliases[0])

    missing = REQUIRED_METADATA_FIELDS - values.keys()
    if missing:
        raise ValueError("campos obrigatórios ausentes: " + ", ".join(sorted(missing)))
    if not isinstance(values["number"], str) or not re.fullmatch(r"\d{2}", values["number"]):
        raise ValueError("number deve ser uma string com exatamente dois dígitos")
    if not isinstance(values["title"], str) or not values["title"].strip():
        raise ValueError("title não pode ficar vazio")

    for key in TEXT_METADATA_FIELDS & values.keys():
        value = values[key]
        if value is not None and (not isinstance(value, str) or not value.strip()):
            raise ValueError(f"{key} deve ser uma string não vazia ou null")
    if values.get("publication") not in (None, "marked"):
        raise ValueError("publication deve ser marked quando informado")
    if values.get("region") is not None and values["region"] not in VALID_REGIONS:
        raise ValueError("region deve usar o vocabulário geográfico controlado")
    if values.get("status") is not None and values["status"] not in VALID_STATUSES:
        raise ValueError("status não reconhecido")
    if "countries" in values:
        countries = values["countries"]
        if countries is not None and (
            not isinstance(countries, list)
            or not countries
            or any(not isinstance(country, str) or not country.strip() for country in countries)
        ):
            raise ValueError("countries deve ser uma lista não vazia de strings")
    for key in ("duration_nights", "duration_days"):
        if key in values:
            value = values[key]
            if value is not None and (type(value) is not int or value < 1):
                raise ValueError(f"{key} deve ser um inteiro positivo ou null")
    if values.get("duration_days") is not None and values["duration_days"] > 30:
        raise ValueError("duration_days não pode ultrapassar o limite de 30 dias")
    if ("start_city" in values) != ("end_city" in values):
        raise ValueError("start_city e end_city devem ser informados em conjunto")
    if "cover_image" in values and values["cover_image"] is not None:
        for key in ("cover_alt", "cover_credit", "cover_source", "cover_license"):
            if not values.get(key):
                raise ValueError(f"{key} é obrigatório quando cover_image é informado")
        if not (
            re.match(r"^https?://", values["cover_image"])
            or values["cover_image"].startswith("/")
            or values["cover_image"].startswith("assets/")
        ):
            raise ValueError("cover_image deve ser uma URL HTTP(S) ou caminho relativo validado")
        if not re.match(r"^https?://", values["cover_source"]):
            raise ValueError("cover_source deve ser uma URL HTTP(S) verificável")

    body = content[closing + 5:]
    if body.startswith("---\n"):
        raise ValueError("bloco de frontmatter duplicado")
    return values, body


def flight_section_has_iata_code(markdown):
    """Confirma voos por códigos IATA inline ou pelo componente estruturado compartilhado."""
    if "{% include trip/international-flights.html data=page.international_flights %}" in markdown:
        return True
    lines = markdown.splitlines()
    flight_heading = re.compile(
        r"^(#{1,4})\s+.*(?:voos|passagens|entrada e saída internacional|saída internacional|retorno internacional|entrada internacional)",
        re.I,
    )
    for index, line in enumerate(lines):
        match = flight_heading.match(line)
        if not match:
            continue
        level = len(match.group(1))
        section = []
        for candidate in lines[index + 1:]:
            next_heading = re.match(r"^(#{1,4})\s+", candidate)
            if next_heading and len(next_heading.group(1)) <= level:
                break
            section.append(candidate)
        if re.search(r"\b[A-Z]{3}\b", "\n".join(section)):
            return True
    return False

def seasonal_comparison_eligible(checks):
    """Elegibilidade sazonal: pelo menos 7 dos 9 critérios não sazonais."""
    return sum(value for key, value in checks.items() if key != "sazonalidade") >= 7


def evaluate_criteria(markdown):
    def heading(pattern):
        return re.search(rf"^#{{1,4}}\s.*(?:{pattern})", markdown, re.I | re.M) is not None
    return {
        "rota_duracao": heading(r"roteiro|rota|sequência|calendário|perfil e duração|janela sazonal e duração")
            and re.search(r"\b\d{1,2}\s*(?:a|–|-)\s*\d{1,2}\s*(?:dias|noites)|\b\d{1,2}\s*(?:dias|noites)\b", markdown, re.I) is not None,
        "bases_noites": heading(r"cidades-base|cidade-base") and re.search(r"noites", markdown, re.I) is not None,
        "atracoes": heading(r"atraç|passeios|visitas|prioridades|lugares"),
        "transporte": heading(r"transport|deslocamento|logística"),
        "voos_rec": flight_section_has_iata_code(markdown),
        "sazonalidade": heading(r"comparativo sazonal|comparação sazonal|comparativo de janelas|comparação das janelas|comparativo de períodos"),
        "orcamento": heading(r"orçamento|custos|estimativa de custos") and re.search(r"R\$|€|US\$|CAD|¥", markdown) is not None,
        "hospedagem": heading(r"hospedagem|acomodaç|hotéis") and re.search(r"quarto|privativo|noite", markdown, re.I) is not None,
        "documentos_seguranca": (heading(r"documentos|visto|passaporte|entrada")
            and heading(r"segurança|emergência|cuidados|cultura")),
        "mapas_fontes": heading(r"mapas") and heading(r"fontes|referências"),
    }

def classify_score(score):
    if score >= 8:
        return "avancado"
    if score >= 5:
        return "parcial"
    return "inicial"

def load_trips(root=ROOT):
    root = Path(root)
    files = sorted((root / "trips").glob("*.md"))
    if len(files) != len(EXPECTED_IDS):
        raise ValueError(f"esperados {len(EXPECTED_IDS)} roteiros Markdown em trips/, encontrados {len(files)}")
    trips, seen = [], set()
    for path in files:
        try:
            metadata, markdown = parse_frontmatter(path.read_text(encoding="utf-8"))
        except ValueError as exc:
            raise ValueError(f"{path.relative_to(root)}: {exc}") from exc
        trip_id = metadata["number"]
        if trip_id in seen:
            raise ValueError(f"number duplicado: {trip_id}")
        seen.add(trip_id)
        checks = evaluate_criteria(markdown)
        score = sum(checks.values())
        seasonal_eligible = seasonal_comparison_eligible(checks)
        trips.append({
            "id": trip_id, "name": metadata["title"],
            "file": str(path.relative_to(root)), "metadata": metadata, "checks": checks,
            "score": score, "level": classify_score(score),
            "seasonal_eligible": seasonal_eligible,
            "missing": [label for key, label in CRITERIA if not checks[key]],
        })
    if sorted(seen) != EXPECTED_IDS:
        raise ValueError(f"IDs devem ser únicos e contínuos de 01 a {EXPECTED_IDS[-1]}; encontrados: " + ", ".join(sorted(seen)))
    return sorted(trips, key=lambda trip: trip["id"])

def esc(value):
    return html.escape(str(value), quote=True)

def wrap_text(value, limit):
    words, lines, current = str(value).split(), [], ""
    for word in words:
        candidate = f"{current} {word}".strip()
        if current and len(candidate) > limit:
            lines.append(current)
            current = word
        else:
            current = candidate
    if current:
        lines.append(current)
    return lines or [""]

def svg_text_lines(lines, x, center_y, font_size, weight, fill):
    line_height = font_size + 3
    first_y = center_y - ((len(lines) - 1) * line_height) / 2
    tspans = "".join(f'<tspan x="{x}" y="{first_y + i * line_height:.1f}">{esc(line)}</tspan>' for i, line in enumerate(lines))
    return f'<text x="{x}" y="{first_y:.1f}" font-family="Arial,sans-serif" font-size="{font_size}" font-weight="{weight}" fill="{fill}">{tspans}</text>'

def render_svg(trips, generated_on=None):
    generated_on = generated_on or date.today().isoformat()
    counts = Counter(trip["level"] for trip in trips)
    keys = ("avancado", "parcial", "inicial")
    summary = ", ".join(f"{counts[key]} {LABELS[key].lower()}" for key in keys)
    width, y = 1200, 300
    parts = [
        f'<svg xmlns="http://www.w3.org/2000/svg" width="{width}" height="1000" viewBox="0 0 {width} 1000" role="img" aria-labelledby="title desc">',
        '<title id="title">Painel de maturidade do planejamento de viagens</title>',
        f'<desc id="desc">{len(trips)} viagens: {esc(summary)}.</desc>',
        '<rect width="100%" height="100%" fill="#F8FAFC"/>',
        '<text x="56" y="72" font-family="Arial,sans-serif" font-size="34" font-weight="700" fill="#0F172A">Painel de planejamento de viagens</text>',
        f'<text x="58" y="112" font-family="Arial,sans-serif" font-size="17" fill="#475569">Completude documental por critérios objetivos · painel gerado em {esc(generated_on)}</text>',
    ]
    card_w, card_y, gap = 344, 150, 28
    for i, key in enumerate(keys):
        x = 56 + i * (card_w + gap)
        parts += [
            f'<rect x="{x}" y="{card_y}" width="{card_w}" height="112" rx="14" fill="#FFFFFF" stroke="#E2E8F0"/>',
            f'<rect x="{x}" y="{card_y}" width="8" height="112" rx="4" fill="{COLORS[key]}"/>',
            f'<text x="{x+28}" y="{card_y+43}" font-family="Arial,sans-serif" font-size="17" fill="#475569">{GROUP_LABELS[key]}</text>',
            f'<text x="{x+28}" y="{card_y+88}" font-family="Arial,sans-serif" font-size="34" font-weight="700" fill="#0F172A">{counts[key]}</text>',
        ]
    parts += [
        '<text x="58" y="294" font-family="Arial,sans-serif" font-size="18" font-weight="700" fill="#0F172A">Situação por viagem</text>',
        '<text x="1140" y="294" text-anchor="end" font-family="Arial,sans-serif" font-size="13" fill="#64748B">Pontuação objetiva · 10 critérios</text>',
    ]
    for trip in trips:
        name_lines = wrap_text(trip["name"], 28)
        seasonal_note = "comparativo sazonal elegível" if trip["seasonal_eligible"] else "comparativo sazonal pendente (<7/9 critérios não sazonais)"
        missing = "Pendências: " + (", ".join(trip["missing"]) if trip["missing"] else "nenhuma") + " · " + seasonal_note
        missing_lines = wrap_text(missing, 75)
        row_h = max(50, max(len(name_lines), len(missing_lines)) * 17 + 18)
        color = COLORS[trip["level"]]
        parts += [
            f'<rect x="56" y="{y}" width="1088" height="{row_h}" rx="9" fill="#FFFFFF" stroke="#E2E8F0"/>',
            f'<text x="74" y="{y + row_h/2 + 5:.1f}" font-family="Arial,sans-serif" font-size="15" font-weight="700" fill="#64748B">{esc(trip["id"])}</text>',
            svg_text_lines(name_lines, 116, y + row_h/2, 15, 700, "#0F172A"),
            svg_text_lines(missing_lines, 420, y + row_h/2, 11, 400, "#64748B"),
            f'<rect x="1000" y="{y + (row_h-30)/2:.1f}" width="126" height="30" rx="15" fill="{color}" fill-opacity="0.12"/>',
            f'<text x="1063" y="{y + row_h/2 + 5:.1f}" text-anchor="middle" font-family="Arial,sans-serif" font-size="13" font-weight="700" fill="{color}">{trip["score"]}/10 · {LABELS[trip["level"]]}</text>',
        ]
        y += row_h + 8
    footer_y = y + 34
    height = footer_y + 74
    parts[0] = f'<svg xmlns="http://www.w3.org/2000/svg" width="{width}" height="{height}" viewBox="0 0 {width} {height}" role="img" aria-labelledby="title desc">'
    parts += [
        f'<text x="58" y="{footer_y}" font-family="Arial,sans-serif" font-size="13" fill="#475569">Faixas: inicial 0–4 · parcial 5–7 · avançado 8–10. Cada critério atendido vale um ponto.</text>',
        f'<text x="58" y="{footer_y+23}" font-family="Arial,sans-serif" font-size="12" fill="#64748B">A pontuação mede conteúdo documentado; não indica reserva, confirmação ou qualidade da viagem.</text>',
        f'<text x="58" y="{footer_y+45}" font-family="Arial,sans-serif" font-size="12" fill="#64748B">Critérios detalhados no README.md · fonte: metadados e conteúdo dos arquivos em trips/.</text>',
        '</svg>',
    ]
    return "\n".join(parts) + "\n"

def main(argv=None):
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--check", action="store_true", help="valida metadados e critérios sem gravar o SVG")
    args = parser.parse_args(argv)
    trips = load_trips()
    counts = Counter(trip["level"] for trip in trips)
    print("Validação concluída: " + ", ".join(f"{counts[key]} {LABELS[key].lower()}" for key in ("avancado", "parcial", "inicial")))
    for trip in trips:
        pending = ", ".join(trip["missing"]) if trip["missing"] else "nenhuma"
        print(f'{trip["id"]} | {trip["name"]} | {trip["score"]}/10 | {LABELS[trip["level"]]} | pendências: {pending}')
    if not args.check:
        OUTPUT.parent.mkdir(parents=True, exist_ok=True)
        OUTPUT.write_text(render_svg(trips), encoding="utf-8")
        print(f"Painel atualizado: {OUTPUT.relative_to(ROOT)}")

if __name__ == "__main__":
    main()
