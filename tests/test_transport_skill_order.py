from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]


def test_transport_visual_order_has_one_editorial_authority():
    editorial = (ROOT / "docs/Skill_Apresentacao_Editorial_de_Roteiros.md").read_text(encoding="utf-8")
    planning = (ROOT / "docs/Skill_Planejamento_Inteligente_de_Viagens.md").read_text(encoding="utf-8")
    catalog = (ROOT / "docs/Catalogo_de_Componentes.md").read_text(encoding="utf-8")

    ordered = [
        "TransportSummary / Percurso principal",
        "H4 “Voos internacionais”",
        "H4 “Deslocamentos entre cidades-base”",
        "H4 “Excursões e deslocamentos especiais”",
    ]
    positions = [editorial.index(item) for item in ordered]
    assert positions == sorted(positions)

    assert "Esta lista define cobertura de pesquisa e não a ordem visual de publicação." in planning
    assert "A sequência visual e a hierarquia da seção são definidas exclusivamente pela **Skill de Apresentação Editorial de Roteiros**" in planning
    assert "Não inverter essa ordem." in planning
    assert "Depois dele vêm H4 “Voos internacionais” e H4 “Deslocamentos entre cidades-base”" in catalog
