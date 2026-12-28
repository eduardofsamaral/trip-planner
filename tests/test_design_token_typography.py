import re
from pathlib import Path


def test_functional_typography_tokens_are_centralized_and_consumed():
    scss = Path("assets/main.scss").read_text(encoding="utf-8")

    expected_tokens = (
        "--ds-semantic-line-height-compact",
        "--ds-semantic-font-weight-regular",
        "--ds-semantic-font-weight-medium",
        "--ds-semantic-font-weight-semibold",
        "--ds-semantic-font-weight-bold",
        "--ds-semantic-font-weight-extrabold",
        "--ds-semantic-letter-spacing-label",
        "--ds-semantic-letter-spacing-emphasis",
    )
    for token in expected_tokens:
        assert token in scss

    indicator = scss.split(".atlas-indicator {", 1)[1].split(
        ".experience-card__stats", 1
    )[0]
    info_section = scss.split(".info-section__title {", 1)[1].split(
        ".info-section__title img", 1
    )[0]
    assert "var(--ds-semantic-font-weight-extrabold)" in indicator
    assert "var(--ds-semantic-letter-spacing-label)" in indicator
    assert "var(--ds-semantic-line-height-compact)" in indicator
    assert "var(--ds-semantic-font-weight-extrabold)" in info_section
    assert "var(--ds-semantic-letter-spacing-emphasis)" in info_section
    assert "var(--ds-semantic-line-height-compact)" in info_section


def test_metadata_chips_share_the_food_card_typographic_contract():
    scss = Path("assets/main.scss").read_text(encoding="utf-8")
    chip = scss.split(".atlas-chip {", 1)[1].split(".atlas-chip__icon", 1)[0]

    assert "var(--ds-semantic-font-size-xs)" in chip
    assert "var(--ds-semantic-font-weight-semibold)" in chip
    assert "var(--ds-semantic-line-height-compact)" in chip
    assert ".restaurant-card--compact .restaurant-card__chip {" not in scss
    assert ".stay-card__indicators .stay-card__chip {" not in scss


def test_lote_b_form_and_rhythm_tokens_are_consumed_by_foundation_components():
    scss = Path("assets/main.scss").read_text(encoding="utf-8")

    indicator = scss.split(".atlas-indicator {", 1)[1].split(
        ".experience-card__stats", 1
    )[0]
    info_section = scss.split(".info-section {", 1)[1].split(
        ".info-section__title img", 1
    )[0]
    chip_rules = scss.split(".atlas-chip {", 1)[1].split(".food-card__facts", 1)[0]

    assert "var(--ds-semantic-space-md)" in indicator
    assert "var(--ds-semantic-space-2xs)" in indicator
    assert "var(--ds-semantic-border-width)" in indicator
    assert "var(--ds-semantic-space-md)" in info_section
    assert "var(--ds-semantic-radius-md)" in info_section
    assert "var(--ds-semantic-space-xs)" in chip_rules
    assert "var(--ds-semantic-space-sm)" in chip_rules
    assert "var(--ds-semantic-radius-pill)" in chip_rules



def test_lote_c_status_colors_use_semantic_state_tokens():
    scss = Path("assets/main.scss").read_text(encoding="utf-8")
    expected = {
        ".status--ideia": ("text-neutral", "surface-neutral", "border-neutral"),
        ".status--em_avaliacao": ("text-warning", "surface-warning", "border-warning"),
        ".status--em_planejamento": ("text-info", "surface-info", "border-strong"),
        ".status--planejada": ("text-success", "surface-success", "border-neutral"),
        ".status--reservada": ("text-success", "surface-success", "border-neutral"),
        ".status--em_andamento": ("text-progress", "surface-progress", "border-progress"),
        ".status--cancelada": ("text-danger", "surface-danger", "border-danger"),
    }
    for selector, roles in expected.items():
        block = scss.split(selector + " {", 1)[1].split("}", 1)[0]
        for role in roles:
            assert f"var(--ds-semantic-color-{role})" in block




def test_lote_d_domain_cards_consume_functional_typography_tokens():
    scss = Path("assets/main.scss").read_text(encoding="utf-8")
    selectors = (".food-card", ".restaurant-card", ".stay-card", ".experience-card")
    blocks = [
        body for selector, body in re.findall(r"([^{}]+)\{([^{}]*)\}", scss)
        if any(name in selector for name in selectors)
    ]
    combined = "\n".join(blocks)
    assert "var(--ds-semantic-font-weight-bold)" in combined
    assert "var(--ds-semantic-font-weight-extrabold)" in combined
    assert "var(--ds-semantic-line-height-compact)" in combined
    assert "var(--ds-semantic-letter-spacing-label)" in combined


def test_lote_d_domain_card_neutral_and_info_priority_colors_are_semantic():
    scss = Path("assets/main.scss").read_text(encoding="utf-8")
    for selector in (".experience-card__priority--recommended", ".experience-card__priority--complementary", ".food-card__tag--recommended", ".food-card__tag--complementary"):
        block = scss.split(selector + " {", 1)[1].split("}", 1)[0]
        assert "var(--ds-semantic-color-text-" in block
        assert "var(--ds-semantic-color-surface-" in block
        assert "var(--ds-semantic-color-border-" in block



def test_lote_e_general_components_consume_existing_semantic_tokens():
    scss = Path("assets/main.scss").read_text(encoding="utf-8")
    general = (
        ".home-hero", ".catalog-controls", ".trip-card", ".trip-overview",
        ".trip-timeline__card", ".transport-card", ".region-card",
        ".atlas-caution", ".visa-card", ".practical-card",
    )
    blocks = []
    for selector, body in re.findall(r"([^{}]+)\{([^{}]*)\}", scss):
        if any(name in selector for name in general):
            blocks.append(body)
    combined = "\n".join(blocks)
    assert "var(--ds-semantic-radius-" in combined
    assert "var(--ds-semantic-font-weight-" in combined
    assert "var(--ds-semantic-space-" in combined


def test_reduced_motion_is_respected_globally():
    scss = Path("assets/main.scss").read_text(encoding="utf-8")
    assert "@media (prefers-reduced-motion: reduce)" in scss
    assert "transition-duration: .01ms !important" in scss
    assert "animation-duration: .01ms !important" in scss


def test_excursion_overview_keeps_dashed_status_and_documented_typographic_exceptions():
    from pathlib import Path

    component_css = Path(
        "apps/astro-preview/src/components/ExcursionOverview/ExcursionOverview.css"
    ).read_text(encoding="utf-8")
    validator = Path("scripts/validate_design_tokens.py").read_text(encoding="utf-8")

    assert component_css.count("border-style: dashed;") == 2
    assert "border-color: var(--ds-semantic-color-circuit)" in component_css
    assert "design-token-exception:" in component_css
    visual_properties = validator.split("VISUAL_PROPERTIES = {", 1)[1].split("}", 1)[0]
    assert '"border-style"' not in visual_properties
    assert "number not in token_exception_lines" in validator
