import os
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]


def read(path):
    return (ROOT / path).read_text(encoding="utf-8")


class PracticalInfoComponentTests(unittest.TestCase):
    @unittest.skipUnless(
        os.environ.get("VALIDATE_TRIPS") == "1",
        "Validação de conteúdo real só roda quando trips/** é alterado.",
    )
    def test_both_pilots_use_shared_practical_and_emergency_components(self):
        egypt = read("trips/egito.md")
        morocco = read("trips/marrocos.md")
        for trip in (egypt, morocco):
            self.assertIn("trip/practical-info-card.html", trip)
            self.assertIn("trip/emergency-contact.html", trip)
            self.assertIn('class="emergency-contacts" role="group"', trip)
            self.assertIn("Informações práticas e contingências", trip)
            self.assertIn('include components/alert.html severity="warning"', trip)

    @unittest.skipUnless(
        os.environ.get("VALIDATE_TRIPS") == "1",
        "Validação de conteúdo real só roda quando trips/** é alterado.",
    )
    def test_egypt_contacts_include_fire_and_keep_only_shared_component_markup(self):
        egypt = read("trips/egito.md")
        self.assertIn('number="180"', egypt)
        self.assertIn("Apoio turístico e polícia turística", egypt)
        self.assertIn("Assistência consular brasileira", egypt)
        self.assertIn('+55 61 98260-0610', egypt)
        self.assertIn("dac@itamaraty.gov.br", egypt)
        self.assertNotIn('<article class="emergency-contact"', egypt)

    def test_emergency_contact_component_has_named_fields_and_accessible_order(self):
        component = read("_includes/trip/emergency-contact.html")
        self.assertIn('class="emergency-contact', component)
        self.assertIn("include.name", component)
        self.assertIn("<h6>{{ include.name | escape }}</h6>", component)
        self.assertIn("include.number", component)
        self.assertIn("include.coverage", component)
        self.assertIn("include.note", component)
        self.assertIn("include.url", component)
        self.assertIn('target="_blank" rel="noopener noreferrer"', component)
        self.assertIn('aria-hidden="true"', component)

    def test_practical_info_card_is_a_named_thematic_component(self):
        component = read("_includes/trip/practical-info-card.html")
        self.assertIn('class="practical-card"', component)
        self.assertIn("include.title", component)
        self.assertIn("include.content_html", component)
        self.assertIn("<h4>{{ include.title | escape }}</h4>", component)
        self.assertIn('aria-hidden="true"', component)

    @unittest.skipUnless(
        os.environ.get("VALIDATE_TRIPS") == "1",
        "Validação de conteúdo real só roda quando trips/** é alterado.",
    )
    def test_morocco_emergency_dialing_disagreement_is_not_explained_as_mobile_vs_fixed(self):
        morocco = read("trips/marrocos.md")
        self.assertIn('name="Polícia · referência GOV.UK e Smartraveller"', morocco)
        self.assertIn('name="Ambulância e bombeiros · GOV.UK e Smartraveller"', morocco)
        self.assertIn('number="190"', morocco)
        self.assertIn('number="150"', morocco)
        self.assertIn("France Diplomatie lista 19", morocco)
        self.assertIn("France Diplomatie lista 15", morocco)
        self.assertIn("sem confirmação de regra móvel/fixo", morocco)
        self.assertNotIn("GOV.UK e Smartraveller listam 190", morocco)
        self.assertNotIn("não foi possível corroborar um número acionável", morocco)
        self.assertNotIn("190 (móvel) / 19 (fixo)", morocco)
        self.assertNotIn("150 (móvel) / 15 (fixo)", morocco)
        self.assertNotIn("SAMU/SMUP", morocco)

    @unittest.skipUnless(
        os.environ.get("VALIDATE_TRIPS") == "1",
        "Validação de conteúdo real só roda quando trips/** é alterado.",
    )
    def test_redundant_morocco_safety_checklist_is_removed_but_document_checklist_remains(self):
        morocco = read("trips/marrocos.md")
        self.assertNotIn("Checklist de segurança e preparação", morocco)
        self.assertIn("Checklist de documentos e entrada", morocco)
        self.assertNotIn("Confirmar credenciais, avaliações e inclusões da excursão compartilhada", morocco)

    @unittest.skipUnless(
        os.environ.get("VALIDATE_TRIPS") == "1",
        "Validação de conteúdo real só roda quando trips/** é alterado.",
    )
    def test_practical_cards_keep_health_and_accessibility_information_in_egypt(self):
        egypt = read("trips/egito.md")
        self.assertIn('title="Saúde e prevenção"', egypt)
        self.assertIn('title="Acessibilidade e mobilidade"', egypt)
        self.assertIn('title="Cultura e etiqueta"', egypt)
        self.assertIn('title="Segurança pessoal e cuidados operacionais"', egypt)
        self.assertEqual(egypt.count("include trip/practical-info-card.html"), 4)
        self.assertEqual(egypt.count('class="practical-grid"'), 1)
        self.assertNotIn('<article class="practical-card">', egypt)
        self.assertIn("areia, pedra, degraus, rampas íngremes e pouca sombra", egypt)

    @unittest.skipUnless(
        os.environ.get("VALIDATE_TRIPS") == "1",
        "Validação de conteúdo real só roda quando trips/** é alterado.",
    )
    def test_consular_contacts_are_not_duplicated_outside_morocco_contact_cards(self):
        morocco = read("trips/marrocos.md")
        self.assertIn('name="Embaixada do Brasil em Rabat · Setor Consular"', morocco)
        self.assertNotIn("Plantão Consular no Marrocos:", morocco)
        self.assertNotIn("Telefone geral da Embaixada:", morocco)


    def test_practical_card_paragraphs_match_list_body_typography(self):
        styles = read("assets/main.scss")
        paragraph_rule = styles.split(".practical-card p, .practical-safety p {", 1)[1].split("}", 1)[0]
        self.assertIn("font-family: var(--ds-semantic-font-family-body)", paragraph_rule)
        self.assertIn("font-size: var(--ds-semantic-font-size-body)", paragraph_rule)
        self.assertNotIn("font-size: var(--ds-semantic-font-size-sm)", paragraph_rule)

if __name__ == "__main__":
    unittest.main()
