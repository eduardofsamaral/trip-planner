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


def test_transport_criteria_are_text_not_chips():
    assert 'class="transport-option__assessment"' in TRANSPORT
    for label in ("Custo", "Conforto", "Frequência", "Conexões e risco"):
        assert f"<strong>{label}:</strong>" in TRANSPORT
    assert "components/chip.html" not in TRANSPORT
    assert "transport-option__facts" not in TRANSPORT
    assert ".transport-option__assessment {" in SCSS
    assert "transport-option__facts" not in SCSS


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


def test_transport_assessment_uses_textual_labels_without_icons():
    assert "atlas-chip" not in TRANSPORT
    assert all(label in TRANSPORT for label in ("Custo:", "Conforto:", "Frequência:", "Conexões e risco:"))
    assert ".transport-option__assessment {" in SCSS


def test_new_transport_styles_consume_semantic_design_tokens_only():
    assert "--ds-primitive-color-" not in SCSS[SCSS.index("/* Estados semânticos e composição da comparação de transporte */"): ]
    assert "var(--ds-semantic-border-width)" in SCSS
    assert "var(--ds-semantic-font-size-xs)" in SCSS
    assert "var(--ds-semantic-space-sm)" in SCSS
