from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SCSS = (ROOT / "assets" / "main.scss").read_text(encoding="utf-8") + (ROOT / "_sass" / "components" / "_transport-comparison.scss").read_text(encoding="utf-8")
VISIT = (ROOT / "_includes" / "trip" / "visit-card.html").read_text(encoding="utf-8")
LAYOUT = (ROOT / "_layouts" / "trip.html").read_text(encoding="utf-8")


def test_recommendation_labels_have_distinct_semantic_visual_variants():
    for variant in ("preferred", "reference", "alternative", "conditional", "unconfirmed", "not_recommended", "not_approved"):
        assert f".transport-option__tag--{variant}" in SCSS
    assert "data-recommendation=" in VISIT
    assert "transport-option--{{ option_status | escape }}" in VISIT


def test_empty_transport_criteria_are_omitted_including_their_container():
    for field in ("option_cost", "option_comfort", "option_frequency", "option_connection_risk"):
        assert f"if {field} != blank" in VISIT
    assert "if option_cost != blank or option_comfort != blank or option_frequency != blank or option_connection_risk != blank" in VISIT


def test_visit_transport_comparison_is_not_nested_in_another_transport_card():
    assert 'class="transport-comparison"' in VISIT
    assert 'class="transport-card">' not in VISIT
    assert "transport-comparison__heading" in SCSS


def test_base_and_circuit_transfer_states_are_separate_from_recommendation():
    assert 'trip-transfer__status--{{ transfer_status_variant | escape }}' in LAYOUT
    for variant in ("preferred", "reference", "review", "pending"):
        assert f".trip-transfer__status--{variant}" in SCSS
    assert 'transfer.status_variant' in LAYOUT
    assert 'stage.transfer_after.status_variant' in LAYOUT


def test_transport_source_metadata_is_not_repeated_in_each_option_card():
    assert "option_source" in VISIT
    assert "option_date" in VISIT
    assert "transport-card__sources" not in VISIT


def test_new_transport_styles_consume_semantic_design_tokens_only():
    assert "--ds-primitive-color-" not in SCSS[SCSS.index("/* Estados semânticos e composição da comparação de transporte */"): ]
    assert "var(--ds-semantic-border-width)" in SCSS
    assert "var(--ds-semantic-font-size-xs)" in SCSS
    assert "var(--ds-semantic-space-sm)" in SCSS
