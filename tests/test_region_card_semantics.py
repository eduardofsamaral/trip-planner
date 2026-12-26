import re
from pathlib import Path


def test_region_card_maps_only_explicit_roles_to_classification_badges():
    template = Path("_includes/trip/region-card.html").read_text(encoding="utf-8")
    expected = {
        "primary": ("Região recomendada", "positive"),
        "alternative": ("Alternativa", "neutral"),
        "conditional": ("Alternativa condicional", "warning"),
        "not_recommended": ("Não recomendada como base", "warning"),
        "experience": ("Experiência / visita", "info"),
    }
    assert 'region.role | default: ""' in template
    assert '{%- assign role_label = "" -%}' in template
    assert '{%- else -%}{%- assign role_label = "Alternativa"' not in template
    for role, (label, tone) in expected.items():
        assert f'when "{role}"' in template
        assert f'assign role_label = "{label}"' in template
        assert f'assign role_tone = "{tone}"' in template
    assert 'components/classification-badge.html label=role_label tone=role_tone' in template
    assert 'assign role_class = "region-card--primary"' in template
    assert '{% if role_class != blank %} {{ role_class }}{% endif %}' in template
    assert 'region-card--{{ role | escape }}' not in template


def test_all_current_region_cards_use_the_controlled_role_vocabulary():
    allowed = {"primary", "alternative", "conditional", "not_recommended", "experience"}
    found = []
    for path in sorted(Path("trips").glob("*.md")):
        content = path.read_text(encoding="utf-8")
        for match in re.finditer(r'{%[-]?\s*include\s+trip/region-card\.html([\s\S]*?)%}', content):
            role = re.search(r'\brole="([^"]+)"', match.group(1))
            assert role, f"{path}: RegionCard sem role explícito"
            assert role.group(1) in allowed, f"{path}: role inválido {role.group(1)}"
            found.append((path.name, role.group(1)))
    assert found, "Nenhum RegionCard encontrado"


def test_region_card_badges_do_not_stretch_to_the_identity_column_width():
    styles = Path("assets/main.scss").read_text(encoding="utf-8")
    assert ".region-card__identity { display: grid; justify-items: start; gap: var(--ds-semantic-space-2xs);" in styles
    assert "gap: .12rem" not in styles
    assert ".region-card__role { width: fit-content; max-width: 100%; }" in styles
