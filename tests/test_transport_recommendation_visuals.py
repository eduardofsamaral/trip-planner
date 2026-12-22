from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SCSS = (ROOT / "assets" / "main.scss").read_text(encoding="utf-8") + (ROOT / "_sass" / "components" / "_transport-comparison.scss").read_text(encoding="utf-8")
VISIT = (ROOT / "_includes" / "trip" / "visit-card.html").read_text(encoding="utf-8")
TRANSPORT = (ROOT / "_includes" / "trip" / "transport-comparison.html").read_text(encoding="utf-8")
LAYOUT = (ROOT / "_layouts" / "trip.html").read_text(encoding="utf-8")


def test_recommendation_labels_have_distinct_semantic_visual_variants():
    for variant in ("preferred", "reference", "alternative", "conditional", "unconfirmed", "not_recommended", "not_approved"):
        assert f".transport-option__tag--{variant}" in SCSS
    assert "data-recommendation=" in TRANSPORT
    assert "transport-option--{{ option_status | escape }}" in TRANSPORT


def test_empty_transport_criteria_are_omitted_including_their_container():
    for field in ("option_cost", "option_comfort", "option_frequency", "option_connection_risk"):
        assert f"if {field}.size > 0" in TRANSPORT
    assert "if option_cost.size > 0 or option_comfort.size > 0 or option_frequency.size > 0 or option_connection_risk.size > 0" in TRANSPORT
    assert 'class="transport-option__facts" aria-label="Comparação resumida"' in TRANSPORT
    for label, icon in (("Custo", "credit-card.svg"), ("Conforto", "armchair.svg"), ("Frequência", "calendar-check.svg"), ("Conexões e risco", "shield-alert.svg")):
        assert f'label="{label}"' in TRANSPORT
        assert f'/assets/icons/{icon}' in TRANSPORT
    assert "hide_label=true" in TRANSPORT
    assert ".transport-option__facts .transport-option__fact" in SCSS
    assert "background: transparent" in SCSS
    assert ".transport-option__facts .atlas-chip__label { display: none; }" in SCSS


def test_visit_transport_comparison_is_nested_in_visit_card_without_duplicate_route_indicators():
    assert 'class="visit-card__transport visit-transport-section"' in TRANSPORT
    assert '{% include trip/transport-comparison.html' in VISIT
    assert 'class="transport-comparison"' not in VISIT
    assert 'include.origin' not in VISIT
    assert 'include.destination' not in VISIT
    assert 'include.travel_mode' in VISIT
    assert "transport-option__tag--preferred" in SCSS
    assert "transport-option__tag--not_recommended" in SCSS
    assert ".transport-option--preferred" in SCSS
    assert "background: var(--ds-semantic-color-surface-success)" in SCSS


def test_base_and_circuit_transfer_states_are_separate_from_recommendation():
    assert 'trip-transfer__status--{{ transfer_status_variant | escape }}' in LAYOUT
    for variant in ("preferred", "reference", "review", "pending"):
        assert f".trip-transfer__status--{variant}" in SCSS
    assert 'transfer.status_variant' in LAYOUT
    assert 'stage.transfer_after.status_variant' in LAYOUT


def test_transport_source_metadata_is_not_repeated_in_each_option_card():
    assert "option_source" not in TRANSPORT
    assert "option_date" not in TRANSPORT
    assert "transport-card__sources" not in TRANSPORT


def test_transport_criteria_use_semantic_chips_and_only_matching_icons():
    assert ".transport-option__facts {" in SCSS
    assert "display: flex" in SCSS[SCSS.index(".transport-option__facts {"):]
    assert "var(--ds-semantic-space-xs)" in SCSS[SCSS.index(".transport-option__facts {"):]
    assert "armchair.svg" in TRANSPORT
    assert "shield-alert.svg" in TRANSPORT


def test_new_transport_styles_consume_semantic_design_tokens_only():
    assert "--ds-primitive-color-" not in SCSS[SCSS.index("/* Estados semânticos e composição da comparação de transporte */"): ]
    assert "var(--ds-semantic-border-width)" in SCSS
    assert "var(--ds-semantic-font-size-xs)" in SCSS
    assert "var(--ds-semantic-space-sm)" in SCSS
