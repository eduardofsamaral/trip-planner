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



def test_astro_stay_does_not_inherit_legacy_recommended_surface_class():
    stay = (ROOT / "apps/astro-preview/src/components/Stay/Stay.astro").read_text(encoding="utf-8")

    assert 'class="entity-card stay-card"' in stay
    assert 'stay-card--recommended' not in stay
    assert 'data-classification={item.classification ?? "unclassified"}' in stay


def test_stay_details_disclosure_does_not_add_redundant_outer_margin():
    rule = STAY_CSS.split(".stay-card__more {", 1)[1].split("}", 1)[0]

    assert "margin: 0" in rule


def test_stays_are_sorted_by_editorial_classification():
    editorial = (ROOT / "apps/astro-preview/src/components/EditorialSections.astro").read_text(encoding="utf-8")

    assert 'group.type === "StayEditorial"' in editorial
    assert '["recommended", "alternative", "less_suitable", "excluded"]' in editorial
    assert "const orderedEntries" in editorial
    assert "orderedEntries.map((item)" in editorial



def test_stay_disclosure_finishes_at_card_bottom_without_residual_spacing():
    stay_css = (ROOT / "apps/astro-preview/src/components/Stay/Stay.css").read_text(encoding="utf-8")

    assert ".entity-card.stay-card { padding-bottom: 0; }" in stay_css
    assert ".stay-card .stay-card__more { margin-bottom: 0; }" in stay_css



def test_stay_overview_keeps_spacing_before_details_separator():
    stay_css = (ROOT / "apps/astro-preview/src/components/Stay/Stay.css").read_text(encoding="utf-8")

    overview_rule = stay_css.split(".stay-card__top {", 2)[2].split("}", 1)[0]

    assert "margin-bottom: var(--ds-semantic-space-lg)" in overview_rule
    assert stay_css.count(".stay-card__top {") == 2
    assert ".entity-card.stay-card { padding-bottom: 0; }" in stay_css
