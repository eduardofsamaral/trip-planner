from pathlib import Path


def test_chip_is_a_shared_visual_component_with_accessible_metadata():
    chip = Path("_includes/components/chip.html").read_text(encoding="utf-8")
    assert 'class="atlas-chip {{ include.class | default: \'\' | escape }}"' in chip
    assert "aria-label=" in chip
    assert "title=" in chip
    assert "atlas-chip__icon" in chip
    assert "atlas-chip__value" in chip
    assert "atlas-chip__note" in chip
    assert "role=\"button\"" not in chip


def test_domain_cards_compose_the_shared_chip_without_indicator_variant():
    food = Path("_includes/trip/food-card.html").read_text(encoding="utf-8")
    restaurant = Path("_includes/trip/restaurant-card.html").read_text(encoding="utf-8")
    stay = Path("_includes/trip/stay-card.html").read_text(encoding="utf-8")
    indicator = Path("_includes/components/indicator.html").read_text(encoding="utf-8")

    assert food.count("include components/chip.html") == 3
    assert restaurant.count("include components/chip.html") == 4
    assert stay.count("include components/chip.html") == 3
    assert 'variant="chip"' not in stay
    assert 'include.variant == "chip"' not in indicator
    assert "atlas-indicator--chip" not in indicator


def test_chip_styles_use_semantic_tokens_and_keep_domain_modifiers():
    styles = Path("assets/main.scss").read_text(encoding="utf-8")
    assert ".atlas-chip {" in styles
    assert "border-radius: var(--ds-semantic-radius-pill)" in styles
    assert "background: var(--ds-semantic-color-surface-card)" in styles
    assert ".food-card__chip {" in styles
    assert ".restaurant-card--compact .restaurant-card__chip {" in styles
    assert ".stay-card__indicators .stay-card__chip" in styles
    assert ".stay-card__indicators .atlas-indicator--chip" not in styles
