import re
from pathlib import Path


def test_morocco_city_base_panels_have_profile_and_standard_attractions_heading():
    content = Path("trips/marrocos.md").read_text(encoding="utf-8")
    for panel_id in ("marrakech", "fes", "rabat", "casablanca"):
        match = re.search(
            rf'(?s)<section[^>]*data-tab-panel="{panel_id}".*?</section>',
            content,
        )
        assert match, f"Painel ausente: {panel_id}"
        panel = match.group(0)
        profile = panel.find("#### Perfil e logística")
        attractions = panel.find("#### Atrações e experiências")
        assert profile >= 0, f"{panel_id}: Perfil e logística ausente"
        assert attractions > profile, f"{panel_id}: ordem editorial inválida"


def test_morocco_seasonal_comparison_follows_city_base_panels():
    content = Path("trips/marrocos.md").read_text(encoding="utf-8")
    assert "## Cidades-base e circuito" in content
    last_panel = content.index('data-tab-panel="casablanca"')
    seasonal = content.index("## Comparativo sazonal — período principal x alternativo")
    shared_culture = content.index("### Experiência cultural transversal — chá marroquino")
    assert last_panel < seasonal < shared_culture


def test_egypt_uses_standard_attractions_heading():
    content = Path("trips/egito.md").read_text(encoding="utf-8")
    assert content.count("#### Atrações e experiências") == 3
    assert not re.search(r"(?m)^#### Atrações$", content)
