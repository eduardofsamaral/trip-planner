from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
STAY = (ROOT / "apps/astro-preview/src/components/Stay/Stay.astro").read_text(encoding="utf-8")
STAY_CSS = (ROOT / "apps/astro-preview/src/components/Stay/Stay.css").read_text(encoding="utf-8")
COMPARISON_CSS = (ROOT / "apps/astro-preview/src/components/ComparisonCard/ComparisonCard.css").read_text(encoding="utf-8")
RESTAURANT_CSS = (ROOT / "apps/astro-preview/src/components/Restaurant/Restaurant.css").read_text(encoding="utf-8")


def test_recommended_stay_cards_keep_the_shared_neutral_surface():
    assert ".stay-card--recommended" not in STAY_CSS
    assert "background: var(--ds-semantic-color-surface-card)" in COMPARISON_CSS
    assert "background: var(--ds-semantic-color-surface-success)" not in STAY_CSS


def test_restaurant_overview_has_stay_equivalent_spacing_before_details():
    rule = RESTAURANT_CSS.split(
        ".restaurant-card--compact .restaurant-card__restaurant-overview {", 1
    )[1].split("}", 1)[0]

    assert "margin: .25rem 0 .8rem" in rule


def test_astro_stay_uses_comparison_card_without_legacy_recommendation_surface():
    assert 'className="astro-stay-card stay-card"' in STAY
    assert 'import ComparisonCard from "../ComparisonCard/ComparisonCard.astro";' in STAY
    assert "<ComparisonCard" in STAY
    assert "stay-card--recommended" not in STAY
    assert '"data-stay-priority": item.classification ?? "unclassified"' in STAY


def test_stay_details_disclosure_is_anchored_at_the_bottom_of_the_shared_card():
    rule = STAY_CSS.split(".stay-card__more {", 1)[1].split("}", 1)[0]

    assert "margin-top: auto" not in rule
    assert "margin-top: var(--ds-semantic-space-sm)" in rule
    assert "border-top:" in rule


def test_stays_are_sorted_by_editorial_classification_before_section_rendering():
    editorial = (ROOT / "apps/astro-preview/src/components/EditorialSections.astro").read_text(encoding="utf-8")

    assert 'group.type === "StayEditorial"' in editorial
    assert '["recommended", "alternative", "less_suitable", "excluded"]' in editorial
    assert "const orderedEntries" in editorial
    assert "orderedEntries.map((item)" in editorial
    assert "<StaySection title={group.title} stays={stays} />" in editorial


def test_stay_cards_use_the_shared_comparison_geometry_and_preserve_domain_details():
    assert ".comparison-card {" in COMPARISON_CSS
    assert "min-height:" not in COMPARISON_CSS
    assert "height: 10rem" in COMPARISON_CSS
    body_rule = COMPARISON_CSS.split(".comparison-card__body {", 1)[1].split("}", 1)[0]
    assert "flex: 1" not in body_rule
    assert ".stay-card__photo" in STAY_CSS
    assert ".stay-card__more" in STAY_CSS
    assert "Preço, condições e detalhes da propriedade" in STAY
