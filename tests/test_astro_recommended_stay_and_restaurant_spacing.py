from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
STAY_CSS = (ROOT / "apps/astro-preview/src/components/Stay/Stay.css").read_text(encoding="utf-8")
RESTAURANT_CSS = (ROOT / "apps/astro-preview/src/components/Restaurant/Restaurant.css").read_text(encoding="utf-8")


def test_recommended_stay_card_keeps_neutral_surface():
    rule = STAY_CSS.split(".stay-card--recommended {", 1)[1].split("}", 1)[0]

    assert "border-color: var(--ds-semantic-color-border-strong)" in rule
    assert "background:" not in rule


def test_restaurant_overview_has_stay_equivalent_spacing_before_details():
    rule = RESTAURANT_CSS.split(
        ".restaurant-card--compact .restaurant-card__restaurant-overview {", 1
    )[1].split("}", 1)[0]

    assert "margin: .25rem 0 .8rem" in rule
