from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
STAY = (ROOT / "_includes" / "trip" / "stay-card.html").read_text(encoding="utf-8")
SCSS = (ROOT / "assets" / "main.scss").read_text(encoding="utf-8")


def test_stay_priority_uses_shared_badge_with_distinct_domain_tones():
    assert "components/classification-badge.html" in STAY
    mappings = {
        "recommended": "positive",
        "alternative": "info",
        "less_suitable": "warning",
        "reference": "muted",
        "excluded": "neutral",
    }
    for state, tone in mappings.items():
        assert f'when "{state}"' in STAY
        assert f'priority_tone = "{tone}"' in STAY
        assert f'priority_label = "' in STAY


def test_recommended_card_surface_is_independent_from_badge_tone():
    assert '.stay-card--recommended {' in SCSS
    start = SCSS.index('.stay-card--recommended {')
    rule = SCSS[start:SCSS.index('}', start)]
    assert 'var(--ds-semantic-color-surface-success)' in rule
    assert '.stay-card--reference' not in SCSS
    assert '.stay-card--alternative' not in SCSS


def test_stay_card_does_not_own_duplicate_badge_typography_or_capsule_styles():
    assert ".stay-card__priority {" not in SCSS
