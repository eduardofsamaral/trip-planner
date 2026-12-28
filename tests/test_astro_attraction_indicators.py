from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
ATTRACTION = (ROOT / "apps/astro-preview/src/components/Attraction/Attraction.astro").read_text(encoding="utf-8")
ATTRACTION_CSS = (ROOT / "apps/astro-preview/src/components/Attraction/Attraction.css").read_text(encoding="utf-8")
SHARED_CSS = (ROOT / "apps/astro-preview/src/styles/editorial-contracts.css").read_text(encoding="utf-8")


def test_attraction_indicators_use_the_shared_atlas_indicator_contract():
    assert 'class="atlas-indicator"' in ATTRACTION
    assert 'class="atlas-indicator__content"' in ATTRACTION
    assert 'class="atlas-indicator__label"' in ATTRACTION
    assert 'class="atlas-indicator__value"' in ATTRACTION
    assert 'class="atlas-indicator__note"' in ATTRACTION
    assert 'class="atlas-indicator__icon"' in ATTRACTION
    assert 'role="group"' in ATTRACTION
    assert 'data-testid="attraction-indicator"' in ATTRACTION


def test_attraction_no_longer_uses_the_incompatible_legacy_stat_markup():
    assert 'class="experience-card__stat"' not in ATTRACTION
    assert 'class="experience-card__stat-heading"' not in ATTRACTION
    assert ".atlas-indicator {" in SHARED_CSS
    assert ".atlas-indicator__content {" in SHARED_CSS
    assert ".atlas-indicator__icon {" in SHARED_CSS


def test_attraction_text_glyph_icons_keep_the_shared_icon_column_alignment():
    rule = ATTRACTION_CSS.split(".experience-card .atlas-indicator__icon {", 1)[1].split("}", 1)[0]
    assert "display: grid" in rule
    assert "place-items: center" in rule
