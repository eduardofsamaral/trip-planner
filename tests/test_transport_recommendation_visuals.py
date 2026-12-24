from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SCSS = (ROOT / "assets" / "main.scss").read_text(encoding="utf-8") + (ROOT / "_sass" / "components" / "_transport-comparison.scss").read_text(encoding="utf-8")
VISIT = (ROOT / "_includes" / "trip" / "visit-card.html").read_text(encoding="utf-8")
TRANSPORT = (ROOT / "_includes" / "trip" / "transport-comparison.html").read_text(encoding="utf-8")
LAYOUT = (ROOT / "_layouts" / "trip.html").read_text(encoding="utf-8")


def test_recommendation_labels_have_distinct_semantic_visual_variants():
    assert "components/classification-badge.html" in TRANSPORT
    for label in ("Opção principal", "Alternativa viável", "Uso condicionado", "Informativo"):
        assert label in TRANSPORT
    assert "option_label | escape" not in TRANSPORT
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
    assert 'trip-transfer__status--{{ transfer_status_state | escape }}' in LAYOUT
    for variant in ("preferred", "reference", "review", "pending"):
        assert f".trip-transfer__status--{variant}" in SCSS
    assert 'transfer.status_state' in LAYOUT
    assert 'stage.transfer_after.status_state' in LAYOUT
    assert 'transfer_status_state' in LAYOUT
    assert 'transfer_status_variant' not in LAYOUT
    assert 'status_text' not in LAYOUT
    assert 'contains "avaliação"' not in LAYOUT
    assert 'contains "confirmar"' not in LAYOUT
    assert 'contains "modal-base"' not in LAYOUT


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



def test_transfer_states_are_explicit_in_egypt_and_morocco_pilots():
    egypt = (ROOT / "trips" / "egito.md").read_text(encoding="utf-8")
    morocco = (ROOT / "trips" / "marrocos.md").read_text(encoding="utf-8")
    assert 'status_state: "pending"' in egypt
    assert 'status_state: "review"' in egypt
    assert morocco.count('status_state: "pending"') >= 4
    assert 'status: "Horários a confirmar"' in morocco
    assert 'status: "Em avaliação"' in egypt


def test_transfer_state_contract_preserves_contextual_status_copy():
    contract = (ROOT / "docs" / "Contrato_Editorial_Roteiros.md").read_text(encoding="utf-8")
    skill = (ROOT / "docs" / "Skill_Apresentacao_Editorial_de_Roteiros.md").read_text(encoding="utf-8")
    for state in ("pending", "review", "reference", "neutral"):
        assert f"`{state}`" in contract
        assert f"`{state}`" in skill
    assert "status_state" in contract
    assert "status_state" in skill


def test_international_flight_states_have_canonical_labels_and_distinct_styles():
    flights = (ROOT / "_includes" / "trip" / "international-flights.html").read_text(encoding="utf-8")
    for state, label in (("recommended", "Recomendado"), ("alternative", "Alternativa"), ("low_priority", "Baixa prioridade"), ("no_route", "Sem rota identificada")):
        css_state = state.replace("_", "-")
        assert f'when "{state}"' in flights
        assert label in flights
        assert f".flight-option__tag--{css_state}" in SCSS
    assert "option.flight_state" in flights
    assert "option.variant" not in flights
    assert "option.tag" in flights

def test_flight_recommendation_surface_is_exclusive_and_tokenized():
    assert ".flight-option--recommended" in SCSS
    assert "background:var(--ds-semantic-color-surface-success)" in SCSS
    assert ".flight-option--alternative" not in SCSS
    assert ".flight-option--low-priority" not in SCSS
    assert ".flight-option--no-route" not in SCSS
    flight_css = SCSS[SCSS.index(".flight-comparison{"):SCSS.index(".flight-leg__subheading{")]
    assert "var(--ds-semantic-" in flight_css

def test_egypt_and_morocco_flight_options_declare_semantic_states_without_touching_airports():
    egypt = (ROOT / "trips" / "egito.md").read_text(encoding="utf-8")
    morocco = (ROOT / "trips" / "marrocos.md").read_text(encoding="utf-8")
    assert egypt.count('flight_state: "recommended"') == 2
    assert 'flight_state: "low_priority"' in egypt
    assert 'flight_state: "alternative"' in egypt
    assert morocco.count('flight_state: "recommended"') == 2
    assert morocco.count('flight_state: "alternative"') == 3
    assert 'tag: "Principal"' in egypt
    assert 'tag: "Sem rota confirmada"' in egypt
    egypt_flights = egypt.split("international_flights:", 1)[1].split("\nvisa_status:", 1)[0]
    morocco_flights = morocco.split("international_flights:", 1)[1].split("\nvisa_status:", 1)[0]
    assert 'variant: "preferred"' not in egypt_flights
    assert 'variant: "preferred"' not in morocco_flights

def test_flight_state_contract_is_documented_and_separate_from_airport_choices():
    contract = (ROOT / "docs" / "Contratos_Semanticos_Componentes.md").read_text(encoding="utf-8")
    editorial = (ROOT / "docs" / "Contrato_Editorial_Roteiros.md").read_text(encoding="utf-8")
    skill = (ROOT / "docs" / "Skill_Apresentacao_Editorial_de_Roteiros.md").read_text(encoding="utf-8")
    for state in ("recommended", "alternative", "low_priority", "no_route"):
        assert f'`{state}`' in contract
        assert f'`{state}`' in editorial
        assert f'`{state}`' in skill
    assert "subsection_options" in contract
    assert "aeroportos" in editorial