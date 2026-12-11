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

def main():
    data = json.loads(DATA.read_text(encoding="utf-8"))
    trips = data["trips"]
    groups = data["groups"]
    width, row_h, top = 1200, 58, 310
    height = top + len(trips) * row_h + 105
    summary = ", ".join(f"{group['count']} {LABELS[group['key']].lower()}" for group in groups)
    parts = [
        f'<svg xmlns="http://www.w3.org/2000/svg" width="{width}" height="{height}" viewBox="0 0 {width} {height}" role="img" aria-labelledby="title desc">',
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
    for i, trip in enumerate(trips):
        y = top + i * row_h
        color = COLORS[trip["level"]]
        parts += [
            f'<rect x="56" y="{y}" width="1088" height="48" rx="9" fill="#FFFFFF" stroke="#E2E8F0"/>',
            f'<text x="74" y="{y+30}" font-family="Arial,sans-serif" font-size="15" font-weight="700" fill="#64748B">{esc(trip["id"])}</text>',
            f'<text x="116" y="{y+30}" font-family="Arial,sans-serif" font-size="17" font-weight="700" fill="#0F172A">{esc(trip["name"])}</text>',
            f'<text x="440" y="{y+29}" font-family="Arial,sans-serif" font-size="13" fill="#64748B">{esc(trip["note"])}</text>',
            f'<rect x="1000" y="{y+9}" width="126" height="30" rx="15" fill="{color}" fill-opacity="0.12"/>',
            f'<text x="1063" y="{y+29}" text-anchor="middle" font-family="Arial,sans-serif" font-size="13" font-weight="700" fill="{color}">{LABELS[trip["level"]]}</text>',
        ]
    footer_y = top + len(trips) * row_h + 52
    parts += [
        f'<text x="58" y="{footer_y}" font-family="Arial,sans-serif" font-size="13" fill="#475569">Refinamento não significa viagem confirmada, passagem comprada ou hospedagem reservada.</text>',
        f'<text x="58" y="{footer_y+23}" font-family="Arial,sans-serif" font-size="12" fill="#64748B">Fonte: data/trips_status.json · notas resumem pendências e escopo de cada roteiro.</text>',
        '</svg>',
    ]
    OUTPUT.parent.mkdir(parents=True, exist_ok=True)
    OUTPUT.write_text("\n".join(parts) + "\n", encoding="utf-8")

if __name__ == "__main__":
    main()
