from pathlib import Path


def test_restaurant_card_uses_neutral_fallback_and_food_style_chips():
    component = Path("_includes/trip/restaurant-card.html").read_text(encoding="utf-8")
    stylesheet = Path("assets/main.scss").read_text(encoding="utf-8")

    assert "restaurant-placeholder.webp" in component
    assert "restaurant-card__identity" in component
    assert "restaurant-card__icon" not in component
    assert 'alt="" loading="lazy" aria-hidden="true"' in component
    assert 'class="restaurant-card__chip"' not in component
    assert 'class="restaurant-card__chip"' in Path("_includes/components/chip.html").read_text(encoding="utf-8")
    assert "trip/indicator.html label=include.fact" not in component
    assert "max-width: 400px" in stylesheet
    assert "aspect-ratio: 13 / 8" in stylesheet
    assert ".restaurant-card--compact .restaurant-card__chip .atlas-chip__icon" in stylesheet


def test_restaurant_facts_follow_description_and_precede_credit():
    component = Path("_includes/trip/restaurant-card.html").read_text(encoding="utf-8")
    assert component.index("restaurant-card__restaurant-overview") < component.index("restaurant-card__facts") < component.index("restaurant-card__restaurant-credit")


def test_restaurant_card_renders_contact_and_legacy_where_fields():
    component = Path("_includes/trip/restaurant-card.html").read_text(encoding="utf-8")

    assert "include.contact_title | default: include.where_title" in component
    assert "include.contact_content | default: include.where_content" in component
    assert "restaurant-card__contact" in component
    assert "restaurant_contact_content | markdownify" in component
    details_grid_start = component.index('<div class="restaurant-card__details">')
    contact_start = component.index('class="restaurant-card__contact"')
    details_grid_end = component.index("</div>", contact_start)
    payment_start = component.index('include.detail4_title and include.detail4_content')
    assert details_grid_start < contact_start < details_grid_end < payment_start
    stylesheet = Path("assets/main.scss").read_text(encoding="utf-8")
    assert ".restaurant-card--compact .restaurant-card__contact { margin-top: 0; }" in stylesheet
    assert ".restaurant-card--compact .restaurant-card__details { grid-template-columns: minmax(0, 1fr); }" in stylesheet


def test_restaurant_card_supports_four_independent_practical_sections():
    component = Path("_includes/trip/restaurant-card.html").read_text(encoding="utf-8")
    assert "include.detail3_title and include.detail3_content" in component
    assert "include.detail4_title and include.detail4_content" in component
    assert 'domain="restaurant"' in component
    resolver = Path("_includes/trip/section-icon.html").read_text(encoding="utf-8")
    assert "clock.svg" in resolver
    assert "price-tag.svg" in resolver
    assert component.count('class="restaurant-card__detail"') == 4


def test_egypt_restaurant_content_uses_real_markdown_paragraphs():
    egypt = Path("trips/egito.md").read_text(encoding="utf-8")
    assert "\\n\\n" not in egypt
    assert "detail2_title=\"Funcionamento\"" in egypt
    assert "detail3_title=\"Preços\"" in egypt
    assert "detail4_title=\"Pagamento\"" in egypt
    assert "{% capture nubian_hours %}" in egypt
    assert "{% capture nubian_prices %}" in egypt
    assert "{% capture nubian_payment %}" in egypt
