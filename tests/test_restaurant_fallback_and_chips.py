from pathlib import Path


def test_restaurant_card_uses_neutral_fallback_and_food_style_chips():
    component = Path("_includes/trip/restaurant-card.html").read_text(encoding="utf-8")
    stylesheet = Path("assets/main.scss").read_text(encoding="utf-8")

    assert "restaurant-placeholder.webp" in component
    assert "restaurant-card__identity" in component
    assert "restaurant-card__icon" not in component
    assert 'alt="" loading="lazy" aria-hidden="true"' in component
    assert 'class="restaurant-card__chip"' in component
    assert "trip/indicator.html label=include.fact" not in component
    assert "max-width: 400px" in stylesheet
    assert "aspect-ratio: 13 / 8" in stylesheet
    assert ".restaurant-card--compact .restaurant-card__chip img" in stylesheet


def test_restaurant_facts_follow_description_and_precede_credit():
    component = Path("_includes/trip/restaurant-card.html").read_text(encoding="utf-8")
    assert component.index("restaurant-card__restaurant-overview") < component.index("restaurant-card__facts") < component.index("restaurant-card__restaurant-credit")


def test_restaurant_card_renders_contact_and_legacy_where_fields():
    component = Path("_includes/trip/restaurant-card.html").read_text(encoding="utf-8")

    assert "include.contact_title | default: include.where_title" in component
    assert "include.contact_content | default: include.where_content" in component
    assert "restaurant-card__contact" in component
    assert "restaurant_contact_content | markdownify" in component
