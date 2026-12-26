import re
from pathlib import Path


def test_morocco_city_base_panels_have_profile_and_standard_attractions_heading():
    content = Path("trips/marrocos.md").read_text(encoding="utf-8")
    for panel_id in ("marrakech", "fes", "rabat", "casablanca"):
        match = re.search(
            rf'(?s)<section[^>]*data-tab-panel="{panel_id}".*?</section>',
            content,
        )
        assert match, f"Painel ausente: {panel_id}"
        panel = match.group(0)
        profile = panel.find("#### Perfil e logística")
        attractions = panel.find("#### Atrações e experiências")
        assert profile >= 0, f"{panel_id}: Perfil e logística ausente"
        assert attractions > profile, f"{panel_id}: ordem editorial inválida"


def test_morocco_seasonal_comparison_follows_city_base_panels():
    content = Path("trips/marrocos.md").read_text(encoding="utf-8")
    assert "## Cidades-base e circuito" in content
    last_panel = content.index('data-tab-panel="casablanca"')
    seasonal = content.index("## Comparativo sazonal")
    shared_culture = content.index("### Experiência cultural transversal — chá marroquino")
    assert last_panel < seasonal < shared_culture


def test_egypt_uses_standard_attractions_heading():
    content = Path("trips/egito.md").read_text(encoding="utf-8")
    assert content.count("#### Atrações e experiências") == 3
    assert not re.search(r"(?m)^#### Atrações$", content)


def _attraction_priority_order(content, path):
    rank = {"must-see": 0, "recommended": 1, "complementary": 2}
    sections = re.split(r"(?m)^#### Atrações e experiências\s*$", content)[1:]
    for section in sections:
        section = re.split(r"(?m)^#### ", section, maxsplit=1)[0]
        groups = re.split(r"(?m)^##### ", section)[1:]
        for group in groups:
            priorities = re.findall(
                r'priority="(must-see|recommended|complementary)"',
                group,
            )
            values = [rank[value] for value in priorities]
            assert values == sorted(values), (
                f"{path}: cards fora da ordem de recomendação: {priorities}"
            )


def test_morocco_attraction_cards_follow_recommendation_order():
    content = Path("trips/marrocos.md").read_text(encoding="utf-8")
    _attraction_priority_order(content, "Marrocos")


def test_egypt_attraction_cards_follow_recommendation_order():
    content = Path("trips/egito.md").read_text(encoding="utf-8")
    _attraction_priority_order(content, "Egito")


def test_morocco_circuit_uses_its_own_ordered_timeline_component():
    content = Path("trips/marrocos.md").read_text(encoding="utf-8")
    component = Path("_includes/trip/circuit-timeline.html").read_text(encoding="utf-8")
    assert "{% include trip/circuit-timeline.html stages=page.circuit_stages %}" in content
    assert "circuit_stages:" in content
    assert content.count('  - day: "DIA ') == 5
    assert "DIA 1" in content and "DIA 5" in content
    assert "Erg Chebbi" in content and "Midelt" in content
    assert "<ol class=\"circuit-stages\"" in component
    assert "stage.overnight" in component
    scss = Path("assets/main.scss").read_text(encoding="utf-8")
    timeline = scss.split(".circuit-stages{", 1)[1].split("}", 1)[0]
    assert "grid-template-columns:minmax(0,1fr)" in timeline
    assert ".circuit-stages::before" in scss
    assert ".circuit-stage::before" in scss
    assert "circuit-stage--highlight" not in content
    assert "circuit-stage--highlight" not in component


def test_international_flights_component_is_shared_by_egypt_and_morocco():
    include = Path("_includes/trip/international-flights.html").read_text(encoding="utf-8")
    for field in ("flight_data.legs", "leg.options", "option.route", "option.duration",
                  "leg.subsection_options", "leg.details", "flight_data.callout"):
        assert field in include

    for path, arrival, return_route in [
        ("trips/egito.md", "Cairo (CAI)", "Cairo (CAI) → Recife (REC)"),
        ("trips/marrocos.md", "Marrakech (RAK)", "Casablanca (CMN) → Recife (REC)"),
    ]:
        content = Path(path).read_text(encoding="utf-8")
        transport = content.split("Transportes", 1)[1]
        assert "#### Voos internacionais" in transport
        assert "{% include trip/international-flights.html data=page.international_flights %}" in transport
        assert "international_flights:" in content
        assert '<div class="flight-comparison">' not in transport
        assert arrival in content
        assert return_route in content

    morocco = Path("trips/marrocos.md").read_text(encoding="utf-8")
    egypt = Path("trips/egito.md").read_text(encoding="utf-8")
    assert "9h05 de voo somado" in morocco
    assert "9h25 de voo somado" in morocco
    assert "9h05 de voo somado" not in egypt


def test_morocco_transport_section_uses_egypt_style_intercity_cards():
    content = Path("trips/marrocos.md").read_text(encoding="utf-8")
    transport = content.split("### Transportes", 1)[1].split(
        "### Experiência cultural transversal", 1
    )[0]
    assert "#### Deslocamentos entre cidades-base" in transport
    assert "#### Voos internacionais" in transport
    assert transport.index("#### Voos internacionais") < transport.index("#### Deslocamentos entre cidades-base")
    assert "Comparação de modais por trecho" not in transport
    assert "| REC → RAK |" not in transport
    assert "Marrakech → Fez via Alto Atlas e Saara" not in transport
    assert "Marrakech → Fez · via Atlas e Saara" in transport  # apenas a síntese da rota
    assert "Fez → Rabat" in transport
    assert "Rabat → Casablanca" in transport
    assert transport.count('class="transport-card"') == 2
    assert "O transporte urbano permanece nas fichas" not in transport
    assert "#### Transporte do circuito" in content
    assert content.count('<h5>Marrakech → Fez via Alto Atlas e Saara</h5>') == 1
    assert "Casa Voyageurs–CMN" in content
    assert "Fez → Meknes" not in transport.split("#### Voos internacionais", 1)[0]



def test_morocco_circuit_transport_is_scoped_to_its_circuit_panel():
    content = Path("trips/marrocos.md").read_text(encoding="utf-8")
    transport = content.split("### Transportes", 1)[1].split(
        "### Experiência cultural transversal", 1
    )[0]
    circuit_start = content.index('data-tab-panel="atlas-sahara"')
    circuit_end = content.index('data-tab-panel="fes"', circuit_start)
    circuit = content[circuit_start:circuit_end]

    assert "#### Transporte do circuito" in circuit
    assert '<h5>Marrakech → Fez via Alto Atlas e Saara</h5>' in circuit
    assert '<h5>Marrakech → Fez via Alto Atlas e Saara</h5>' not in transport
    assert content.count('<h5>Marrakech → Fez via Alto Atlas e Saara</h5>') == 1
    assert transport.count('class="transport-card"') == 2
    assert "Marrakech → Fez · via Atlas e Saara" in transport  # resumo, não ficha duplicada


def test_egypt_and_morocco_share_the_same_transport_section_scope():
    expected = (
        "Esta seção apresenta o resumo da rota, os voos internacionais e os deslocamentos "
        "entre cidades-base. O transporte local e os bate-voltas vinculados a uma cidade-base "
        "permanecem no painel dessa base; a logística e as alternativas próprias de um circuito "
        "itinerante ficam no painel do circuito. O resumo sintetiza a sequência principal; as "
        "fichas abaixo detalham os deslocamentos interurbanos entre bases. Tempos e modalidades "
        "são referências de planejamento, não horários ou serviços confirmados; custos e "
        "condições devem ser reconfirmados antes da contratação."
    )
    for path in ("trips/egito.md", "trips/marrocos.md"):
        content = Path(path).read_text(encoding="utf-8")
        transport = content.split("### Transportes", 1)[1].split(
            "## Orçamento", 1
        )[0]
        assert expected in transport

def test_morocco_transport_follows_canonical_visual_order():
    content = Path("trips/marrocos.md").read_text(encoding="utf-8")
    transport = content.split("### Transportes", 1)[1].split(
        "### Experiência cultural transversal", 1
    )[0]

    summary = "{% include trip/transport-summary.html summary=page.transport_summary %}"
    flights = "#### Voos internacionais"
    intercity = "#### Deslocamentos entre cidades-base"
    excursions = "#### Excursões e deslocamentos especiais"

    # A introdução curta pode anteceder o resumo; nenhum grupo H4 pode
    # aparecer antes do TransportSummary.
    assert summary in transport
    summary_position = transport.index(summary)
    assert not re.search(r"(?m)^#### ", transport[:summary_position]), (
        "TransportSummary deve ser o primeiro bloco estrutural da seção"
    )

    # A ordem dos grupos é canônica. Excursões transversais são opcionais.
    assert flights in transport
    assert intercity in transport
    assert summary_position < transport.index(flights) < transport.index(intercity)
    if excursions in transport:
        assert transport.index(intercity) < transport.index(excursions)

    # O resumo não deve ganhar heading próprio nem ser duplicado.
    assert transport.count(summary) == 1
    assert not re.search(r"(?m)^#### .*Percurso principal", transport)


def test_transport_summary_uses_shared_include_and_trip_data():
    include = Path("_includes/trip/transport-summary.html").read_text(encoding="utf-8")
    assert '<div class="transport-summary"' in include
    assert "summary.departure.name" in include
    assert "summary.arrival.name" in include
    assert "summary.legs" in include
    assert "summary.return_origin.name" in include
    assert "summary.return_destination.name" in include
    assert "summary.note" in include

    for trip_path, arrival, return_origin, route_leg in [
        ("trips/egito.md", "Cairo", "Cairo", "Cairo → Aswan"),
        ("trips/marrocos.md", "Marrakech", "Casablanca", "Marrakech → Fez · via Atlas e Saara"),
    ]:
        content = Path(trip_path).read_text(encoding="utf-8")
        transport = content.split("### Transportes", 1)[1].split(
            "### Experiência cultural transversal", 1
        )[0]
        assert "{% include trip/transport-summary.html summary=page.transport_summary %}" in transport
        assert "transport_summary:" in content
        assert '<div class="transport-summary"' not in transport
        assert f'name: "{arrival}"' in content
        assert f'name: "{return_origin}"' in content
        assert route_leg in content


def test_egypt_and_morocco_share_contracting_heading_and_egypt_has_no_redundant_excursion_section():
    egypt = Path("trips/egito.md").read_text(encoding="utf-8")
    morocco = Path("trips/marrocos.md").read_text(encoding="utf-8")
    for content in (egypt, morocco):
        assert "#### Contratação e reconfirmação" in content
        assert "#### Como reservar e o que confirmar" not in content
        assert "#### Prioridades para contratação e reconfirmação" not in content
    assert "#### 3. Excursões desde as cidades-base" not in egypt
    assert "As demais comparações transversais permanecem nesta seção." not in egypt
    for attraction in ("Abu Simbel", "Saqqara", "Dendera"):
        assert attraction in egypt


def test_egypt_flight_options_show_routes_stops_and_research_limits():
    egypt = Path("trips/egito.md").read_text(encoding="utf-8")
    for route in ('["REC", "MAD", "CAI"]', '["CAI", "MAD", "REC"]',
                  '["REC", "LIS", "BCN", "CAI"]', '["CAI", "BCN", "LIS", "REC"]'):
        assert route in egypt
    for duration in ("18h20", "22h30", "40h10"):
        assert duration in egypt
    assert "23/02/2027" in egypt
    assert "09/03/2027" in egypt
    assert "não são horários ou tarifas confirmados" in egypt
    assert "bilhete único" in egypt.lower()
    assert "self-transfer" in egypt.lower()


def test_egypt_seasonal_comparison_is_public_inside_budget_section_and_keeps_calculation_internal():
    content = Path("trips/egito.md").read_text(encoding="utf-8")
    budget_heading = content.index("## Orçamento")
    public_start = content.rindex("<!-- PUBLIC:START -->", 0, budget_heading)
    public_end = content.index("<!-- PUBLIC:END -->", budget_heading)
    public_budget = content[budget_heading:public_end]
    internal_heading = content.index("### 15. Orçamento detalhado e premissas")
    internal_budget = content[internal_heading:]

    assert public_start < budget_heading < public_end
    assert "### Comparativo sazonal" in public_budget
    assert "{% include trip/seasonal-comparison.html" in public_budget
    assert "R$ 37.200–54.000" in public_budget
    assert "R$ 38.100–55.700" in public_budget
    assert "Previsão de orçamento" in public_budget
    assert "Ramadã esperado" in public_budget
    assert "Khamsin" in public_budget
    assert "Novembro oferece conforto térmico superior em Luxor, Aswan e Abu Simbel" in public_budget
    assert "Orçamento individual — Egito" not in public_budget
    assert "Orçamento principal — fevereiro–março de 2027" not in public_budget
    assert internal_heading > public_end
    assert "Orçamento principal — fevereiro–março de 2027" in internal_budget
    assert "Memória de cálculo sazonal — cenário alternativo direcional, não cotação" in internal_budget
    assert "R$ 37.200–54.000" in internal_budget
    assert "R$ 38.100–55.700" in internal_budget
    assert "A faixa principal corresponde à estimativa de planejamento apresentada no resumo público" in internal_budget
    assert "wind.svg" not in content


def test_morocco_budget_is_a_concise_public_section_with_visual_summary_first():
    content = Path("trips/marrocos.md").read_text(encoding="utf-8")
    budget_heading = content.index("## Orçamento")
    panel = content.index('<div class="trip-budget-panel">', budget_heading)
    seasonal_heading = content.index("### Comparativo sazonal", budget_heading)
    public_start = content.rindex("<!-- PUBLIC:START -->", 0, budget_heading)
    public_end = content.index("<!-- PUBLIC:END -->", budget_heading)
    public_budget = content[budget_heading:public_end]
    internal_start = content.index("<!-- INTERNAL:START -->", public_end)
    internal_end = content.index("<!-- INTERNAL:END -->", internal_start)
    internal_budget = content[internal_start:internal_end]

    assert budget_heading < panel < seasonal_heading < public_end
    assert public_start < budget_heading
    assert "### Orçamento detalhado e premissas" not in content
    assert "**Premissas:**" not in public_budget
    assert "Para converter os preços publicados" not in public_budget
    assert "Referência publicada consultada anteriormente" not in public_budget
    assert "trip-budget-panel" in public_budget
    assert "### Memória de cálculo do orçamento" in internal_budget
    assert "Referência publicada consultada anteriormente" in internal_budget
    assert "R$ 13.000–17.000" in public_budget
    assert "R$ 2.900–3.500" in public_budget
    assert "R$ 3.400–3.900" in public_budget
    assert "R$ 31.600–41.500" in public_budget
    assert "R$ 500–650" in public_budget
    assert "contingência de 10%" in public_budget
    assert "padrão superior e banheiro privativo a confirmar" in public_budget
    assert "total do casal ainda não consolidado" not in public_budget
    assert "R$ 28.700–38.300" not in public_budget
    assert "R$ 28.700–38.300" in internal_budget
    assert "Estimativa preliminar de R$ 31.600–41.500 para duas pessoas" in content
    assert "{% include trip/seasonal-comparison.html" in public_budget


def test_planning_skill_requires_shared_seasonal_cards_inside_eligible_itinerary():
    content = Path("docs/Skill_Planejamento_Inteligente_de_Viagens.md").read_text(encoding="utf-8")
    assert "trip/seasonal-comparison.html" in content
    assert "dois cards paralelos" in content
    assert "dentro da seção “Orçamento”" in content
    assert "premissas extensas, histórico de cotações e memória de cálculo permanecem na fonte interna" in content


def test_egypt_public_budget_uses_planning_estimates_and_category_summary():
    content = Path("trips/egito.md").read_text(encoding="utf-8")
    budget_heading = content.index("## Orçamento", content.index("<!-- PUBLIC:START -->", content.index("## Orçamento") - 100))
    public_start = content.rindex("<!-- PUBLIC:START -->", 0, budget_heading)
    public_end = content.index("<!-- PUBLIC:END -->", budget_heading)
    public_budget = content[budget_heading:public_end]
    facts_start = content.index("facts:")
    facts_end = content.index("gallery:", facts_start)
    facts = content[facts_start:facts_end]

    assert public_start < budget_heading < public_end
    assert '<div class="trip-budget-panel">' in public_budget
    assert "R$ 37.200–54.000" in public_budget
    assert "R$ 14.000–18.000" in public_budget
    assert "R$ 5.900–8.900" in public_budget
    assert "R$ 4.500–7.500" in public_budget
    assert "R$ 4.100–5.900" in public_budget
    assert "R$ 3.800–6.200" in public_budget
    assert "R$ 600–1.100" in public_budget
    assert "R$ 350–500" in public_budget
    assert "R$ 600–1.000" in public_budget
    assert "contingência de 10%" in public_budget
    assert "não é cotação" in public_budget
    assert "A recalcular" not in public_budget
    assert 'value: "R$ 37.200–54.000"' in facts
    assert 'note: "Estimativa preliminar · inclui contingência de 10%"' in facts
    assert "Faixa de planejamento para duas pessoas, 16 dias e 13 noites" in content
    assert "Faixa preliminar de planejamento para duas pessoas" in content
    assert "Estimativa preliminar de R$ 37.200–54.000 para duas pessoas" in content
    assert "Provisão histórica de planejamento para duas pessoas" not in content
    assert "### Formato, noites e orçamento" not in content


def test_editorial_skill_allows_defensible_budget_estimates_without_quotes():
    content = Path("docs/Skill_Apresentacao_Editorial_de_Roteiros.md").read_text(encoding="utf-8")
    assert "estimativas modeladas por categoria" in content
    assert "não bloquear as demais estimativas" in content
    assert "não apresentar estimativas como tarifas disponíveis" in content


def test_morocco_budget_uses_estimates_for_food_circuit_and_meknes_day_trip():
    content = Path("trips/marrocos.md").read_text(encoding="utf-8")
    public_start = content.rindex("<!-- PUBLIC:START -->", 0, content.index("### Orçamento"))
    public_end = content.index("<!-- PUBLIC:END -->", content.index("### Orçamento"))
    public_budget = content[content.index("### Orçamento", public_start):public_end]
    assert "R$ 2.900–3.500" in public_budget
    assert "R$ 3.400–3.900" in public_budget
    assert "R$ 31.600–41.500" in public_budget
    assert "R$ 500–650" in public_budget
    assert public_budget.count("<article>") == 9
    assert "padrão superior e banheiro privativo a confirmar" in public_budget
    assert "Do It in Morocco" in public_budget
    assert "A recalcular" not in public_budget


def test_egypt_and_morocco_share_semantic_heading_levels_for_contracting_and_budget():
    egypt = Path("trips/egito.md").read_text(encoding="utf-8")
    morocco = Path("trips/marrocos.md").read_text(encoding="utf-8")
    for content in (egypt, morocco):
        assert re.search(r"(?m)^#### Contratação e reconfirmação$", content)
        assert re.search(r"(?m)^## Orçamento$", content)
        assert re.search(r"(?m)^### Comparativo sazonal$", content)
    assert not re.search(r"(?m)^#{3,4} Orçamento$", morocco)
    assert not re.search(r"(?m)^#### Comparativo sazonal$", morocco)


def test_budget_category_cards_use_shared_component_and_semantic_icons():
    component = Path("_includes/trip/budget-category.html").read_text(encoding="utf-8")
    assert 'class="trip-budget-category"' in component
    assert 'class="trip-budget-category__heading"' in component
    assert 'aria-hidden="true"' in component
    assert 'include.icon' in component

    expectations = {
        "trips/egito.md": {
            "Passagens internacionais": "route.svg",
            "Hospedagem": "bed.svg",
            "Transporte interno": "bus.svg",
            "Alimentação": "utensils.svg",
            "Atrações e excursões": "ticket.svg",
            "Seguro-viagem": "shield-check.svg",
            "Vistos": "book-open.svg",
            "Internet, gorjetas e despesas": "phone.svg",
        },
        "trips/marrocos.md": {
            "Voos multi-city": "route.svg",
            "Circuito compartilhado": "route.svg",
            "Hospedagem": "bed.svg",
            "Alimentação": "utensils.svg",
            "Trens e mobilidade": "train.svg",
            "Meknes + Volubilis": "map-pin.svg",
            "Atrações": "ticket.svg",
            "Seguro-viagem": "shield-check.svg",
            "Despesas e gorjetas": "credit-card.svg",
        },
    }
    for path, categories in expectations.items():
        content = Path(path).read_text(encoding="utf-8")
        for label, icon in categories.items():
            assert f'label="{label}"' in content
            assert f'icon="{icon}"' in content
            assert (Path("assets/icons") / icon).is_file(), f"{path}: ícone inexistente: {icon}"
        assert content.count("{% include trip/budget-category.html") == len(categories)


def test_trip_facts_route_general_and_financial_values_to_distinct_components():
    facts = Path("_includes/trip/trip-facts.html").read_text(encoding="utf-8")
    trip_fact = Path("_includes/trip/trip-fact.html").read_text(encoding="utf-8")
    financial = Path("_includes/trip/financial-indicator.html").read_text(encoding="utf-8")
    assert 'fact_order = "duration|accommodation|base-cities|period|origin-return|budget"' in facts
    assert "fact_icons =" in facts
    assert "icon=indicator_icon" in facts
    assert 'fact_key == "budget"' in facts
    assert "include trip/financial-indicator.html" in facts
    assert "include trip/trip-fact.html" in facts
    assert "include components/indicator.html" not in facts
    assert 'class="trip-fact"' in trip_fact
    assert 'class="trip-fact__icon"' in trip_fact
    assert 'class="financial-indicator"' in financial
    assert 'class="financial-indicator__value"' in financial
    assert 'aria-hidden="true"' in trip_fact
    assert 'aria-hidden="true"' in financial


def test_trip_fact_and_financial_indicator_share_neutral_tokenized_styles():
    scss = Path("assets/main.scss").read_text(encoding="utf-8")
    assert ".trip-fact,\n.financial-indicator { background: var(--ds-semantic-color-surface-card); }" in scss
    assert ".trip-fact__value,\n.financial-indicator__value {" in scss
    assert ".financial-indicator {\n  border-color:" not in scss
    assert ".financial-indicator__value {\n  color:" not in scss
    assert "var(--ds-semantic-color-surface-soft)" not in scss[scss.index("/* TripFact e FinancialIndicator"):scss.index(".trip-route {")]
    assert "var(--ds-semantic-font-size-heading-subsection)" not in scss[scss.index("/* TripFact e FinancialIndicator"):scss.index(".trip-route {")]
    assert ".atlas-indicator {" in scss  # remains available to attraction/visit domain cards



def test_egypt_and_morocco_share_the_canonical_travel_planning_heading_tree():
    expected = [
        ("##", "Planejamento da viagem"),
        ("###", "Roteiro diário de referência"),
        ("####", "Linha do tempo diária"),
        ("###", "Mapas"),
        ("###", "Transportes"),
        ("####", "Voos internacionais"),
        ("####", "Deslocamentos entre cidades-base"),
        ("####", "Contratação e reconfirmação"),
    ]
    subtitle = '<p class="trip-section-subtitle">Calendário, mapas e transportes</p>'

    for path in ("trips/egito.md", "trips/marrocos.md"):
        content = Path(path).read_text(encoding="utf-8")
        planning = content.split("## Planejamento da viagem", 1)[1].split(
            "## Orçamento", 1
        )[0]
        headings = [
            (match.group(1), match.group(2).strip())
            for match in re.finditer(r"(?m)^(#{2,4})\s+(.+?)\s*$", planning)
        ]
        assert headings == expected[1:], f"{path}: hierarquia ou nomenclatura divergente"
        assert subtitle in content.split("## Planejamento da viagem", 1)[1].split(
            "## Orçamento", 1
        )[0]
        assert not re.search(r"(?m)^#{2,4}\s+\d+[.)]\s", planning), (
            f"{path}: numeração não deve integrar os títulos canônicos"
        )
        assert not re.search(r"(?m)^#### Linha do tempo diária\s+[—–-]", planning), (
            f"{path}: duração não deve ser anexada ao título da linha do tempo"
        )


def test_transport_option_tags_use_shared_badge_without_auxiliary_suffixes():
    allowed = ("preferred", "alternative", "conditional", "informational")
    labels = {
        "preferred": "Opção principal",
        "alternative": "Alternativa viável",
        "conditional": "Uso condicionado",
        "informational": "Informativo",
    }
    for path in ("trips/egito.md", "trips/marrocos.md"):
        content = Path(path).read_text(encoding="utf-8")
        options = re.findall(
            r'<article class="([^"]*transport-option[^"]*)">([\\s\\S]*?)</article>',
            content,
        )
        assert options, f"{path}: nenhum bloco de alternativa de transporte encontrado"
        for card_class, body in options:
            badge = re.search(r'include components/classification-badge.html label="([^"]+)" tone="([^"]+)"', body)
            assert badge, f"{path}: alternativa sem ClassificationBadge"
            label, tone = badge.groups()
            assert label in labels.values()
            assert " · " not in label
            category = next(key for key, value in labels.items() if value == label)
            expected_tones = {"preferred": "positive", "alternative": "info", "conditional": "warning", "informational": "neutral"}
            assert tone == expected_tones[category]
            is_preferred = "transport-option--preferred" in card_class.split()
            assert is_preferred == (category == "preferred")


def test_editorial_skill_declares_the_canonical_travel_planning_heading_contract():
    skill = Path("docs/Skill_Apresentacao_Editorial_de_Roteiros.md").read_text(encoding="utf-8")
    assert "**Versão:** 5.99" in skill
    for heading in (
        "Roteiro diário de referência",
        "Linha do tempo diária",
        "Mapas",
        "Transportes",
        "Voos internacionais",
        "Deslocamentos entre cidades-base",
        "Contratação e reconfirmação",
    ):
        assert heading in skill
    assert "A numeração sequencial não deve ser embutida nos headings desta seção" in skill


def test_egypt_and_morocco_share_tokenized_heading_styles_without_route_overrides():
    scss = Path("assets/main.scss").read_text(encoding="utf-8")
    hierarchy_start = scss.index("/* Hierarquia visual das seções locais")
    hierarchy_end = scss.index("/* Accommodation comparison cards", hierarchy_start)
    hierarchy = scss[hierarchy_start:hierarchy_end]

    assert "font-size: var(--ds-semantic-font-size-heading-section)" in hierarchy
    assert "font-size: var(--ds-semantic-font-size-heading-subsection)" in hierarchy
    assert "font-weight: var(--ds-semantic-font-weight-semibold)" in hierarchy
    assert "line-height: var(--ds-semantic-line-height-tight)" in hierarchy
    assert "font-size: 1.4rem" not in hierarchy
    assert "font-size: 1.08rem" not in hierarchy
    assert "--ds-semantic-space-2xl: 1.9rem;" in scss
    assert "margin-top: var(--ds-semantic-space-2xl)" in hierarchy
    assert "margin-top: var(--ds-semantic-space-xl)" in hierarchy

    # Pilot pages must not override shared heading or entity-title typography.
    for selector in (
        ".trip-page--egypt .trip-content > h4",
        ".trip-page--egypt .trip-content > h5",
        ".trip-page--egypt .trip-city-chapter h3",
        ".trip-page--egypt .food-card__header .food-card__title",
        ".trip-page--egypt .restaurant-card--compact .restaurant-card__title",
        ".trip-page--egypt .stay-card__title",
        ".trip-page--egypt .region-card__title",
    ):
        assert selector not in scss

    assert ".region-card__title { margin: 0; color: var(--ds-semantic-color-accent-strong); font-size: var(--ds-semantic-font-size-lg); line-height: var(--ds-semantic-line-height-compact); }" in scss



def test_egypt_and_morocco_seasonal_comparisons_use_neutral_budget_and_explicit_status_tags():
    for path in ("trips/egito.md", "trips/marrocos.md"):
        content = Path(path).read_text(encoding="utf-8")
        public = content.split("### Comparativo sazonal", 1)[1].split("<!-- PUBLIC:END -->", 1)[0]
        assert "Orçamento do casal" not in public
        assert "Previsão de orçamento" in public
        assert "Melhor neste critério" not in public
        assert "Sem vantagem comprovada</span>" not in public
        assert 'seasonal-comparison__tag--warning">Reconfirmar</span>' in public
        assert "Estimativa · reconfirmar" not in public
        assert "seasonal-comparison__status" not in public
        assert "seasonal-comparison__tag--positive" in public

    scss = Path("assets/main.scss").read_text(encoding="utf-8")
    assert ".seasonal-comparison__tag--positive" in scss
    assert ".seasonal-comparison__tag--alternative" in scss
    assert ".seasonal-comparison__tag--warning" in scss
    assert "var(--ds-semantic-color-text-warning)" in scss
    assert "var(--ds-semantic-color-surface-warning)" in scss

    skill = Path("docs/Skill_Apresentacao_Editorial_de_Roteiros.md").read_text(encoding="utf-8")
    assert "Previsão de orçamento" in skill
    assert "“Reconfirmar” é o único texto da tag de atenção" in skill
