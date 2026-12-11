#!/usr/bin/env python3
"""Gera o painel SVG localmente, sem dependências externas ou chamadas de rede."""
import json
import html
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
DATA = ROOT / "data" / "trips_status.json"
OUTPUT = ROOT / "assets" / "painel-viagens.svg"

COLORS = {
    "avancado": "#287A5B",
    "parcial": "#B7791F",
    "inicial": "#64748B",
}
LABELS = {
    "avancado": "Avançado",
    "parcial": "Parcial",
    "inicial": "Inicial",
}

def esc(value):
    return html.escape(str(value), quote=True)

def wrap_text(value, limit):
    """Quebra texto em palavras para caber na coluna SVG."""
    words = str(value).split()
    lines, current = [], ""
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
    line_height = font_size + 4
    first_y = center_y - ((len(lines) - 1) * line_height) / 2
    tspans = "".join(
        f'<tspan x="{x}" y="{first_y + i * line_height:.1f}">{esc(line)}</tspan>'
        for i, line in enumerate(lines)
    )
    return (
        f'<text x="{x}" y="{first_y:.1f}" font-family="Arial,sans-serif" '
        f'font-size="{font_size}" font-weight="{weight}" fill="{fill}">{tspans}</text>'
    )

def main():
    data = json.loads(DATA.read_text(encoding="utf-8"))
    trips = data["trips"]
    groups = data["groups"]
    width, top = 1200, 310
    summary = ", ".join(f"{group['count']} {LABELS[group['key']].lower()}" for group in groups)
    parts = [
        f'<svg xmlns="http://www.w3.org/2000/svg" width="{width}" height="1000" viewBox="0 0 {width} 1000" role="img" aria-labelledby="title desc">',
        '<title id="title">Painel de maturidade do planejamento de viagens</title>',
        f'<desc id="desc">{len(trips)} viagens: {summary}.</desc>',
        '<rect width="100%" height="100%" fill="#F8FAFC"/>',
        '<text x="56" y="72" font-family="Arial,sans-serif" font-size="34" font-weight="700" fill="#0F172A">Painel de planejamento de viagens</text>',
        f'<text x="58" y="112" font-family="Arial,sans-serif" font-size="17" fill="#475569">Visão de maturidade dos roteiros · atualização de referência: {esc(data["updated_at"])}</text>',
    ]
    card_w, card_y, gap = 344, 150, 28
    for i, group in enumerate(groups):
        x = 56 + i * (card_w + gap)
        color = COLORS[group["key"]]
        parts += [
            f'<rect x="{x}" y="{card_y}" width="{card_w}" height="112" rx="14" fill="#FFFFFF" stroke="#E2E8F0"/>',
            f'<rect x="{x}" y="{card_y}" width="8" height="112" rx="4" fill="{color}"/>',
            f'<text x="{x+28}" y="{card_y+43}" font-family="Arial,sans-serif" font-size="17" fill="#475569">{esc(group["label"])}</text>',
            f'<text x="{x+28}" y="{card_y+88}" font-family="Arial,sans-serif" font-size="34" font-weight="700" fill="#0F172A">{group["count"]}</text>',
        ]
    parts += [
        '<text x="58" y="294" font-family="Arial,sans-serif" font-size="18" font-weight="700" fill="#0F172A">Situação por viagem</text>',
        '<text x="1140" y="294" text-anchor="end" font-family="Arial,sans-serif" font-size="13" fill="#64748B">Classificação editorial</text>',
    ]
    y = top
    for trip in trips:
        name_lines = wrap_text(trip["name"], 29)
        note_lines = wrap_text(trip["note"], 72)
        line_count = max(len(name_lines), len(note_lines))
        row_h = max(48, line_count * 18 + 18)
        color = COLORS[trip["level"]]
        parts += [
            f'<rect x="56" y="{y}" width="1088" height="{row_h}" rx="9" fill="#FFFFFF" stroke="#E2E8F0"/>',
            f'<text x="74" y="{y + row_h/2 + 5:.1f}" font-family="Arial,sans-serif" font-size="15" font-weight="700" fill="#64748B">{esc(trip["id"])}</text>',
            svg_text_lines(name_lines, 116, y + row_h/2, 16, 700, "#0F172A"),
            svg_text_lines(note_lines, 440, y + row_h/2, 12, 400, "#64748B"),
            f'<rect x="1000" y="{y + (row_h-30)/2:.1f}" width="126" height="30" rx="15" fill="{color}" fill-opacity="0.12"/>',
            f'<text x="1063" y="{y + row_h/2 + 5:.1f}" text-anchor="middle" font-family="Arial,sans-serif" font-size="13" font-weight="700" fill="{color}">{LABELS[trip["level"]]}</text>',
        ]
        y += row_h + 8
    footer_y = y + 38
    height = footer_y + 52
    parts[0] = f'<svg xmlns="http://www.w3.org/2000/svg" width="{width}" height="{height}" viewBox="0 0 {width} {height}" role="img" aria-labelledby="title desc">'
    parts += [
        f'<text x="58" y="{footer_y}" font-family="Arial,sans-serif" font-size="13" fill="#475569">Refinamento não significa viagem confirmada, passagem comprada ou hospedagem reservada.</text>',
        f'<text x="58" y="{footer_y+23}" font-family="Arial,sans-serif" font-size="12" fill="#64748B">Fonte: data/trips_status.json · notas resumem pendências e escopo de cada roteiro.</text>',
        '</svg>',
    ]
    OUTPUT.parent.mkdir(parents=True, exist_ok=True)
    OUTPUT.write_text("\n".join(parts) + "\n", encoding="utf-8")

if __name__ == "__main__":
    main()
