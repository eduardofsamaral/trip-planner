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


def test_metadata_chips_use_shared_functional_typography_tokens():
    scss = Path("assets/main.scss").read_text(encoding="utf-8")

    food_chip = scss.split(".food-card__chip strong,", 1)[1].split(
        ".food-card__details", 1
    )[0]
    restaurant_chip = scss.split(".restaurant-card__chip {", 1)[1].split(
        ".restaurant-card--compact", 1
    )[0]
    stay_chip = scss.split(".stay-card__indicators .atlas-indicator--chip {", 1)[1].split(
        ".stay-card__indicators .atlas-indicator--chip .atlas-indicator__icon", 1
    )[0]

    for block in (food_chip, restaurant_chip, stay_chip):
        assert "var(--ds-semantic-font-weight-semibold)" in block or (
            "var(--ds-semantic-font-weight-bold)" in block
        )
        assert "var(--ds-semantic-line-height-compact)" in block


def test_lote_b_form_and_rhythm_tokens_are_consumed_by_foundation_components():
    scss = Path("assets/main.scss").read_text(encoding="utf-8")

    indicator = scss.split(".atlas-indicator {", 1)[1].split(
        ".experience-card__stats", 1
    )[0]
    info_section = scss.split(".info-section {", 1)[1].split(
        ".info-section__title img", 1
    )[0]
    chip_rules = scss.split("/* Contrato tipográfico único para chips:", 1)[0]

    assert "var(--ds-semantic-space-md)" in indicator
    assert "var(--ds-semantic-space-2xs)" in indicator
    assert "var(--ds-semantic-border-width)" in indicator
    assert "var(--ds-semantic-space-md)" in info_section
    assert "var(--ds-semantic-radius-md)" in info_section
    assert "var(--ds-semantic-space-xs)" in chip_rules
    assert "var(--ds-semantic-space-sm)" in chip_rules
    assert "var(--ds-semantic-radius-pill)" in chip_rules
