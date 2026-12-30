import re
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
TRIP = ROOT / "trips" / "marrocos.md"
NAV = ROOT / "_includes" / "trip" / "visit-group-navigation.html"
CHAPTER = ROOT / "_includes" / "trip" / "visit-group-chapter.html"
HEADER = ROOT / "_includes" / "components" / "chapter-header.html"
CITY_CHAPTER = ROOT / "_includes" / "trip" / "city-chapter.html"
STYLES = ROOT / "assets" / "main.scss"


class VisitGroupTabsTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.trip = TRIP.read_text(encoding="utf-8")
        cls.nav = NAV.read_text(encoding="utf-8")
        cls.chapter = CHAPTER.read_text(encoding="utf-8")
        cls.header = HEADER.read_text(encoding="utf-8")
        cls.city_chapter = CITY_CHAPTER.read_text(encoding="utf-8")
        cls.styles = STYLES.read_text(encoding="utf-8")

    def panel(self, key, next_key):
        start = self.trip.index(f'data-tab-panel="{key}"')
        end = self.trip.index(f'data-tab-panel="{next_key}"', start)
        return self.trip[start:end]

    def test_route_has_four_city_bases_and_one_itinerary_circuit_tab(self):
        self.assertIn('visit-group-navigation.html', self.trip)
        self.assertIn('items="marrakech:Marrakech|atlas-sahara:Atlas–Saara|fes:Fez|rabat:Rabat|casablanca:Casablanca"', self.trip)
        self.assertEqual(self.trip.count('data-tab-panel="'), 5)
        self.assertIn('route_stages:', self.trip)
        self.assertIn('type: "circuit"', self.trip)
        self.assertIn('duration: "5 dias · 4 noites"', self.trip)

    def test_every_tab_has_a_matching_panel_and_accessible_label(self):
        for key in ("marrakech", "atlas-sahara", "fes", "rabat", "casablanca"):
            self.assertIn(f'data-tab-panel="{key}"', self.trip)
            self.assertIn(f'aria-labelledby="visit-groups-tab-{key}"', self.trip)
        self.assertIn('id="visit-groups"', self.nav)
        self.assertIn('label="Agrupamentos de visita"', self.nav)
        self.assertIn("<h2>Cidades-base e circuito</h2>", self.nav)
        self.assertEqual(self.nav.count("<h2>"), 1)
        self.assertNotIn("## Cidades-base e circuito", self.trip)

    def test_city_and_circuit_share_chapter_pattern_but_keep_contextual_data(self):
        self.assertIn('variant="visit"', self.chapter)
        self.assertIn('context="circuit"', self.chapter)
        self.assertIn('eyebrow=include.eyebrow', self.chapter)
        self.assertIn('include.eyebrow | default: default_chapter_eyebrow', self.city_chapter)
        self.assertIn('trip-city-chapter--circuit', self.header)
        self.assertIn('trip-city-chapter__route', self.header)
        self.assertIn('font-size: var(--ds-semantic-font-size-heading-chapter)', self.styles)
        self.assertIn('trip-visit-chapter', self.header)
        self.assertNotIn('trip-visit-chapter--circuit', self.header)

    def test_city_specific_content_stays_in_its_panel(self):
        marrakech = self.panel("marrakech", "atlas-sahara")
        fes = self.panel("fes", "rabat")
        self.assertIn('title="Restaurant Argana"', marrakech)
        self.assertIn("Meknes e Volubilis", fes)
        self.assertIn("Bate-voltas e excursões", fes)

    def test_circuit_has_its_own_content_and_no_city_base_fields(self):
        circuit = self.panel("atlas-sahara", "fes")
        self.assertIn("Etapas e experiências", circuit)
        self.assertIn("Erg Chebbi", circuit)
        self.assertNotIn("Bairros e hospedagem por cidade-base", circuit)

    def test_local_transport_is_consolidated_inside_each_city_base(self):
        panels = {
            "Marrakech": self.panel("marrakech", "atlas-sahara"),
            "Fez": self.panel("fes", "rabat"),
            "Rabat": self.panel("rabat", "casablanca"),
        }
        casa_start = self.trip.index('data-tab-panel="casablanca"')
        casa_end = self.trip.index("</section>", casa_start)
        panels["Casablanca"] = self.trip[casa_start:casa_end]
        for city, panel in panels.items():
            self.assertIn("#### Transporte local", panel, city)
            self.assertIn('class="transport-card"', panel, city)
        fes = panels["Fez"]
        self.assertEqual(self.trip.count('class="transport-card"'), 7)
        circuit = self.panel("atlas-sahara", "fes")
        self.assertIn("#### Transporte do circuito", circuit)
        self.assertIn('class="transport-card"', circuit)
        self.assertIn('id="meknes-volubilis-visit"', fes)
        self.assertIn("transport_options=meknes_volubilis_transport", fes)
        self.assertIn('transport_id="meknes-volubilis-transport"', fes)
        visit_start = fes.index('id="meknes-volubilis-visit"')
        visit_end = fes.index("%}", visit_start)
        self.assertIn("transport_options=", fes[visit_start:visit_end])
        self.assertIn("include trip/visit-card.html", fes)
        self.assertNotIn("##### 2. Marrakech — aeroporto, medina e deslocamentos locais", self.trip)
        self.assertNotIn("A medina de Fez el-Bali deve ser explorada a pé", self.trip)

    def test_base_specific_lodging_and_food_are_inside_their_panels(self):
        panels = {
            "Marrakech": self.panel("marrakech", "atlas-sahara"),
            "Fez": self.panel("fes", "rabat"),
            "Rabat": self.panel("rabat", "casablanca"),
        }
        casa_start = self.trip.index('data-tab-panel="casablanca"')
        casa_end = self.trip.index("</section>", casa_start)
        panels["Casablanca"] = self.trip[casa_start:casa_end]
        for city, panel in panels.items():
            self.assertIn("#### Bairros e hospedagem", panel, city)
            self.assertIn("include trip/region-card.html", panel, city)
            food_heading = "#### Gastronomia e restaurantes" if city == "Marrakech" else "#### Gastronomia local"
            self.assertIn(food_heading, panel, city)
        circuit = self.panel("atlas-sahara", "fes")
        self.assertIn("#### Alimentação durante o circuito", circuit)
        self.assertNotIn("- **Marrakech:** tanjia marrakchia", self.trip)
        self.assertNotIn("- **Fez:** pastilla, bissara", self.trip)
        self.assertNotIn("</article>\n<!-- PUBLIC:END -->", self.trip)

    def test_priority_attractions_use_contextual_cards_with_image_credits(self):
        panels = {
            "Marrakech": self.panel("marrakech", "atlas-sahara"),
            "Fez": self.panel("fes", "rabat"),
            "Rabat": self.panel("rabat", "casablanca"),
        }
        casa_start = self.trip.index('data-tab-panel="casablanca"')
        casa_end = self.trip.index("</section>", casa_start)
        panels["Casablanca"] = self.trip[casa_start:casa_end]
        expected = {
            "Marrakech": ("Palácio El Badi", "Túmulos Saadianos", "Madraça Ben Youssef", "Jardim Majorelle"),
            "Fez": ("Museu Al Batha", "Madraça Bou Inania", "Curtumes Chouara"),
            "Rabat": ("Torre Hassan", "Chellah"),
            "Casablanca": ("Arquitetura Art Déco",),
        }
        for city, titles in expected.items():
            for title in titles:
                self.assertIn(title, panels[city], city)
        cards = re.findall(r"{% include trip/experience-card\.html(.*?)%}", self.trip, re.S)
        self.assertEqual(len(cards), 16)
        for card in cards:
            self.assertIn("image=", card)
            self.assertIn("image_alt=", card)
            self.assertIn("image_caption", card)
        for credit in ("El_Badi_Palace.jpg", "La_Chouara_Tannery.jpg", "Hassan_Tower_Rabat.jpg", "Chellah,_Rabat.jpg", "Casablanca_Art_Deco"):
            self.assertIn(credit, self.trip)

    def test_markdown_comparison_tables_are_responsive(self):
        tables = list(re.finditer(r"(?m)^\|.*\|\n\|[-:| ]+\|\n(?:^\|.*\|\n?)+", self.trip))
        # A tabela editorial de classificação e o comparativo de ingressos
        # usam contêineres próprios, ambos acessíveis e com rolagem horizontal.
        self.assertEqual(len(tables), 2)
        self.assertNotIn("#### Comparação de modais por trecho", self.trip)
        for table in tables:
            before = self.trip[:table.start()].rstrip().splitlines()[-1]
            after = self.trip[table.end():].lstrip().splitlines()[0]
            self.assertRegex(
                before,
                r'<div class="(?:table-scroll|ticket-reference__table-wrap)"[^>]*tabindex="0"[^>]*markdown="1">',
            )
            self.assertEqual(after, "</div>")
        self.assertIn("| Cidade / região | Atração | Por adulto | Casal | Situação e observações |", self.trip)

    def test_morocco_visual_summaries_and_flight_comparison_are_present(self):
        self.assertIn("{% include trip/international-flights.html data=page.international_flights %}", self.trip)
        self.assertIn("international_flights:", self.trip)
        self.assertIn('{% include trip/circuit-timeline.html stages=page.circuit_stages %}', self.trip)
        self.assertIn('circuit_stages:', self.trip)
        self.assertIn('route_stages:', self.trip)
        self.assertIn('type: "circuit"', self.trip)
        self.assertIn('name: "Atlas–Saara"', self.trip)
        self.assertIn('day_trip_summaries:', self.trip)
        self.assertNotIn("#### Cidades-base e noites", self.trip)
        self.assertIn("| Cidade / região | Atração | Por adulto | Casal | Situação e observações |", self.trip)
        self.assertNotIn('class="trip-price-grid"', self.trip)
        self.assertNotIn('class="trip-price-card"', self.trip)
        self.assertIn('class="trip-budget-panel"', self.trip)
        self.assertIn('class="emergency-contacts"', self.trip)
        self.assertIn('name="Embaixada do Brasil em Rabat · Setor Consular"', self.trip)
        self.assertIn("TAP via Lisboa", self.trip)
        self.assertIn("Iberia via Madri", self.trip)
        self.assertIn("Dia 4: 4–5 h até Midelt", self.trip)
        self.assertIn("Dia 5: 3–4 h até Fez", self.trip)
        self.assertIn("16 noites no destino", self.trip)

    def test_daily_schedule_uses_structured_timeline_and_preserves_night_count(self):
        self.assertIn("{% include trip/daily-timeline.html days=page.days %}", self.trip)
        self.assertNotIn("| Dia | Base | Plano |", self.trip)
        self.assertEqual(len(re.findall(r"(?m)^  - day: \d+$", self.trip)), 20)
        for base, night in (("Marrakech", "3/3"), ("Circuito Atlas–Saara", "4/4"), ("Fez", "4/4"), ("Rabat", "3/3"), ("Casablanca", "2/2")):
            self.assertIn(f'overnight: "{base}"', self.trip)
            self.assertIn(f'night: "{night}"', self.trip)
        self.assertIn("Chellah e tempo livre em Rabat", self.trip)
        self.assertIn("Mesquita Hassan II e Casablanca", self.trip)
        self.assertIn("Casablanca → Recife", self.trip)

    def test_dashboard_sections_include_base_nights_and_iata_flights(self):
        self.assertIn('route_stages:', self.trip)
        self.assertIn('name: "Marrakech"', self.trip)
        self.assertIn('name: "Casablanca"', self.trip)
        self.assertRegex(self.trip, r"(?m)^#### Voos internacionais$")
        flight_start = self.trip.index("#### Voos internacionais")
        next_section = self.trip.index("\n#### ", flight_start + 1)
        flight_section = self.trip[flight_start:next_section]
        self.assertIn("{% include trip/international-flights.html data=page.international_flights %}", flight_section)
        self.assertIn("international_flights:", self.trip)
        for code in ("REC", "RAK", "CMN"):
            self.assertIn(code, flight_section + self.trip)

    def test_global_day_trip_summary_is_compact_and_details_remain_in_origin_panel(self):
        self.assertIn('day_trip_summaries:', self.trip)
        self.assertIn('origin: "Fez"', self.trip)
        self.assertIn('destination: "Meknes"', self.trip)
        self.assertIn('status_state: "primary"', self.trip)
        self.assertIn('status_state: "optional"', self.trip)
        self.assertIn('detail_url: "#meknes-volubilis-visit"', self.trip)
        self.assertNotIn("#### Cidades-base e noites", self.trip)
        self.assertIn('id="meknes-volubilis-visit"', self.trip)
        self.assertIn("Bate-voltas e excursões", self.trip)


    def test_food_cards_follow_geographic_and_transversal_placement(self):
        marrakech_start = self.trip.index('id="visit-groups-panel-marrakech"')
        fes_start = self.trip.index('id="visit-groups-panel-fes"', marrakech_start)
        marrakech_panel = self.trip[marrakech_start:fes_start]
        self.assertIn('title="Tajine"', marrakech_panel)
        self.assertIn("Restaurant Argana", marrakech_panel)
        self.assertNotIn('title="Chá marroquino de hortelã"', marrakech_panel)

        transversal_start = self.trip.index("### Experiência cultural transversal — chá marroquino")
        transversal_end = self.trip.index("<!-- PUBLIC:END -->", transversal_start)
        transversal_section = self.trip[transversal_start:transversal_end]
        self.assertIn('title="Chá marroquino de hortelã"', transversal_section)
        self.assertIn('heading_level="4"', transversal_section)
        self.assertNotIn('title="Tajine"', transversal_section)

    def test_volubilis_remains_optional_inside_meknes_day_trip_not_as_city_attraction(self):
        self.assertIn('title: "Meknes (Volubilis opcional)"', self.trip)
        self.assertIn('title="Meknes (Volubilis opcional)"', self.trip)
        self.assertIn('id="meknes-volubilis-visit"', self.trip)
        self.assertIn('destination: "Volubilis"', self.trip)
        self.assertIn('status_state: "optional"', self.trip)
        self.assertIn('detail_url: "#meknes-volubilis-visit"', self.trip)
        self.assertIn("Volubilis é uma extensão opcional", self.trip)
        self.assertNotIn('title="Sítio arqueológico de Volubilis"', self.trip)
        self.assertNotIn("Volubilis no Dia 11", self.trip)

    def test_pilot_scope_preserves_route_nights_and_recalculated_budget(self):
        self.assertEqual(len(re.findall(r"(?m)^  - day: \d+$", self.trip)), 20)
        self.assertIn("16 noites no destino", self.trip)
        self.assertIn("18 dias-base", self.trip)
        self.assertIn("dias 19–20 são contingências opcionais", self.trip)
        self.assertIn("Estimativa de planejamento de R$ 31.623–43.611 para duas pessoas", self.trip)
        self.assertIn("Orçamento anterior suspenso até cotação", self.trip)
        self.assertNotIn("Orçamento-base pendente de revisão", self.trip)

    def test_intercity_transport_gaps_are_explicitly_unresolved(self):
        for route in ("Fez → Rabat", "Rabat → Casablanca"):
            self.assertIn(route, self.trip)
        self.assertIn("Casa Voyageurs", self.trip)
        self.assertIn("aeroporto CMN", self.trip)
        self.assertIn("Sem endereço de hotel", self.trip)
        self.assertIn("não há cotação comparável registrada", self.trip)
        self.assertIn("tempo porta a porta", self.trip)

    def test_public_sections_do_not_contain_editorial_audit_notes(self):
        public_sections = re.findall(r"<!-- PUBLIC:START -->([\s\S]*?)<!-- PUBLIC:END -->", self.trip)
        self.assertTrue(public_sections)
        for section in public_sections:
            self.assertNotRegex(section, r"(?i)auditoria editorial|nota de implementação|migração editorial")


    def test_every_experience_card_has_specific_attributed_image(self):
        cards = re.findall(r"{% include trip/experience-card\.html([\s\S]*?)%}", self.trip)
        self.assertEqual(len(cards), 16)
        for card in cards:
            self.assertRegex(card, r'\bimage="https://')
            self.assertRegex(card, r'\bimage_alt="[^"]+')
            caption_match = re.search(r'\bimage_caption=(\w+)', card)
            self.assertIsNotNone(caption_match)
            caption_name = caption_match.group(1)
            caption_block = re.search(
                rf"{{% capture {re.escape(caption_name)} %}}([\s\S]*?){{% endcapture %}}",
                self.trip
            )
            self.assertIsNotNone(caption_block, caption_name)
            caption = caption_block.group(1)
            self.assertIn("Wikimedia Commons", caption, caption_name)
            self.assertRegex(caption, r"CC BY(?:-SA)?|CC0|Public domain")
            self.assertRegex(caption, r"""href=["']https://commons[.]wikimedia[.]org/wiki/File:""")


    def test_every_experience_card_has_estimated_duration_and_required_sections(self):
        cards = re.findall(r"{% include trip/experience-card\.html([\s\S]*?)%}", self.trip)
        self.assertEqual(len(cards), 16)
        for card in cards:
            indicators_match = re.search(r'\bindicators=(\w+)', card)
            self.assertIsNotNone(indicators_match)
            capture_name = indicators_match.group(1)
            capture = re.search(
                r"{% capture " + re.escape(capture_name) + r" %}([\s\S]*?){% endcapture %}",
                self.trip,
            )
            self.assertIsNotNone(capture)
            self.assertRegex(capture.group(1), r'id=duration\|value=[^|]+')
            for field in ("access_cost_content=", "comfort_safety_content=", "itinerary_fit_content="):
                self.assertIn(field, card)
            self.assertNotRegex(card, r'\b(?:stat\d+_|detail\d+_)')

    def test_circuit_transport_durations_match_five_day_stages(self):
        self.assertIn("Dia 4: 4–5 h até Midelt", self.trip)
        self.assertIn("Dia 5: 3–4 h até Fez", self.trip)
        self.assertNotIn("Dia 4, cerca de 7–8 h de estrada efetiva até Fez", self.trip)


    def test_morocco_emergency_number_source_disagreement_is_explicit(self):
        self.assertIn('number="190"', self.trip)
        self.assertIn('number="150"', self.trip)
        self.assertIn('number="177"', self.trip)
        self.assertIn("+212 524 38 46 01", self.trip)
        self.assertIn("+212 535 62 48 43", self.trip)
        self.assertIn("+212 537 72 02 31", self.trip)
        self.assertIn("+212 537 72 02 32", self.trip)
        self.assertIn("+212 522 98 98 65", self.trip)
        self.assertIn("France Diplomatie lista 19", self.trip)
        self.assertIn("France Diplomatie lista 15", self.trip)
        self.assertIn("sem confirmação de regra móvel/fixo", self.trip)
        self.assertIn('name="Polícia · referência GOV.UK e Smartraveller"', self.trip)
        self.assertIn('name="Ambulância e bombeiros · GOV.UK e Smartraveller"', self.trip)
        self.assertNotIn("GOV.UK e Smartraveller listam 190", self.trip)
        self.assertNotIn("não permitem afirmar que a diferença corresponda a telefone móvel versus fixo", self.trip)
        self.assertNotIn("190 em móvel; 19 em telefone fixo", self.trip)
        self.assertNotIn("150 em móvel; 15 em telefone fixo", self.trip)
        self.assertNotIn("+212 537 73 73 73", self.trip)
        self.assertNotIn("<strong>141</strong>", self.trip)

    def test_morocco_transport_references_are_dated_and_not_presented_as_quotes(self):
        self.assertIn("Cerca de 2h59", self.trip)
        self.assertIn("Cerca de 1h06", self.trip)
        self.assertIn("aeroporto CMN", self.trip)
        self.assertIn("60 MAD/80 MAD (2ª/1ª classe)", self.trip)
        self.assertIn("desde 49 MAD em compra antecipada", self.trip)

    def test_current_morocco_safety_sources_are_recorded(self):
        self.assertIn("12/12/2026", self.trip)
        self.assertIn("18/11/2026", self.trip)
        self.assertIn("https://www.gov.uk/foreign-travel-advice/morocco/getting-help", self.trip)
        self.assertIn("https://www.diplomatie.gouv.fr/fr/information-par-pays/maroc/conseils-aux-voyageurs-contacts-utiles", self.trip)


    def test_transport_cards_cover_local_circuit_and_intercity_decision_fields(self):
        cards = re.findall(r'<div class="transport-card"[\\s\\S]*?</div>\\s*</div>', self.trip)
        self.assertEqual(self.trip.count('class="transport-card"'), 7)
        for title in (
            "Marrakech — circulação urbana e chegada",
            "Marrakech → Fez via Alto Atlas e Saara",
            "Fez → Meknes → Fez (Volubilis opcional)",
            "Fez — medina e deslocamentos entre bairros",
            "Rabat — centro, medina e eixo Rabat–Salé",
            "Casablanca — centro, Corniche e Mesquita Hassan II",
        ):
            self.assertIn(title, self.trip)
        self.assertEqual(self.trip.count("<strong>Comparação prática:</strong>"), 6)
        for term in ("bagagem", "preço a confirmar", "cotação", "porta a porta"):
            self.assertIn(term, self.trip.lower())

    def test_intercity_transport_cards_replace_the_retired_comparison_matrix(self):
        start = self.trip.index("#### Deslocamentos entre cidades-base")
        # O grupo de voos agora antecede os deslocamentos entre bases.
        # Delimitar o bloco pelo próximo H4, não por um heading que foi
        # deliberadamente movido para antes dele.
        next_heading = re.search(
            r"(?m)^#### ",
            self.trip[start + len("#### Deslocamentos entre cidades-base"):],
        )
        end = (
            start + len("#### Deslocamentos entre cidades-base") + next_heading.start()
            if next_heading
            else len(self.trip)
        )
        section = self.trip[start:end]
        for route in ("Fez → Rabat", "Rabat → Casablanca"):
            self.assertIn(route, section)
        self.assertNotIn("Marrakech → Fez via Alto Atlas e Saara", section)
        self.assertEqual(section.count('class="transport-card"'), 2)
        self.assertNotIn("| Trecho | Modal-base | Alternativas |", section)
        self.assertIn("Trem ONCF direto", section)
        self.assertIn("Ônibus CTM", section)

    def test_transport_hierarchy_and_public_copy_have_no_internal_audit_heading(self):
        self.assertNotIn("###### Casablanca", self.trip)
        self.assertNotIn("##### Casablanca → aeroporto Mohammed V (CMN)", self.trip)
        self.assertNotIn("##### 2. Fez → Rabat (trem ONCF)", self.trip)
        self.assertNotIn("Auditoria editorial das imagens de pratos e estabelecimentos", self.trip)
        self.assertNotIn("### Créditos e licenças das atrações", self.trip)

    def test_food_sections_do_not_claim_unverified_local_offers(self):
        self.assertIn('title="Tajine"', self.trip)
        self.assertIn("O que procurar na medina", self.trip)
        self.assertIn("Referências gastronômicas em Rabat", self.trip)
        self.assertIn("Referências gastronômicas em Casablanca", self.trip)
        self.assertIn("Não há restaurante adicional aprovado nesta pesquisa", self.trip)
        self.assertIn("Chá marroquino de hortelã", self.trip)



class GlobalDayTripOverviewTests(unittest.TestCase):
    def test_shared_component_is_summary_only_and_marks_status(self):
        component = (ROOT / "_includes" / "trip" / "day-trip-overview.html").read_text(encoding="utf-8")
        self.assertIn("item.origin", component)
        self.assertIn("item.destination", component)
        self.assertIn("item.period", component)
        self.assertIn("item.status_state", component)
        self.assertNotRegex(component, r"item\\.status(?!_state)")
        self.assertIn('when "primary"', component)
        self.assertIn('when "suggestion"', component)
        self.assertIn('when "optional"', component)
        self.assertIn("Ver detalhes na base de origem", component)
        self.assertIn("day-trip-overview__card--suggestion", component)
        self.assertNotIn("transport-options", component)
        self.assertNotIn("Acesso, ingressos e custo", component)

    def test_egypt_global_summary_distinguishes_main_optional_and_suggestions(self):
        egypt = (ROOT / "trips" / "egito.md").read_text(encoding="utf-8")
        self.assertIn('destination: "Saqqara e Mênfis"', egypt)
        self.assertIn('status_state: "primary"', egypt)
        self.assertIn('status_state: "optional"', egypt)
        self.assertIn('status_state: "suggestion"', egypt)
        self.assertNotIn('status: "Roteiro principal"', egypt)
        self.assertNotIn('status: "Extensão opcional"', egypt)
        self.assertNotIn('status: "Sugestão"', egypt)
        self.assertIn('destination: "Abu Simbel"', egypt)
        self.assertIn('destination: "Dendera"', egypt)
        self.assertIn("Abydos + Dendera exigiria 10–11 h", egypt)
        self.assertNotIn('destination: "Abydos"', egypt)

    def test_ticket_status_badges_always_break_below_the_price(self):
        styles = (ROOT / "assets" / "main.scss").read_text(encoding="utf-8")
        status_rule = styles.split(".ticket-status {", 1)[1].split("}", 1)[0]
        price_rule = styles.split(".ticket-reference__table-wrap td:nth-child(2) strong {", 1)[1].split("}", 1)[0]
        self.assertIn("display: block;", status_rule)
        self.assertIn("width: fit-content;", status_rule)
        self.assertIn("display: block;", price_rule)

    def test_route_layout_prefers_route_stages_and_keeps_legacy_fallback(self):
        layout = (ROOT / "_layouts" / "trip.html").read_text(encoding="utf-8")
        self.assertIn("page.route_stages", layout)
        self.assertIn("page.day_trip_summaries", layout)
        self.assertIn("trip/day-trip-overview.html", layout)
        self.assertIn("page.bases", layout)


if __name__ == "__main__":
    unittest.main()
