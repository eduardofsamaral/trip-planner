import re
import unittest
from pathlib import Path


class VisaRequirementSemanticTests(unittest.TestCase):
    def test_visa_requirement_maps_planning_states_to_canonical_badges(self):
        component = Path("_includes/trip/visa-card.html").read_text(encoding="utf-8")
        self.assertIn("case visa.requirement_state", component)
        self.assertIn('when "required"', component)
        self.assertIn('visa_badge_label = "Visto obrigatório"', component)
        self.assertIn('visa_badge_tone = "warning"', component)
        self.assertIn('when "exempt"', component)
        self.assertIn('visa_badge_label = "Dispensa de visto"', component)
        self.assertIn('visa_badge_tone = "positive"', component)
        self.assertIn('when "conditional"', component)
        self.assertIn('when "unconfirmed"', component)
        self.assertNotIn("visa.status_state", component)
        self.assertNotIn("visa.status", component)

    def test_visa_card_does_not_track_the_travellers_application(self):
        component = Path("_includes/trip/visa-card.html").read_text(encoding="utf-8")
        self.assertNotIn("visa.status", component)
        self.assertNotIn("não solicitado", component.lower())
        self.assertNotIn("em solicitação", component.lower())

    def test_visa_card_optional_official_procedure_link_is_paired_and_nonduplicative(self):
        component = Path("_includes/trip/visa-card.html").read_text(encoding="utf-8")
        self.assertIn("visa.procedure_url and visa.procedure_label", component)
        self.assertIn('href="{{ visa.procedure_url | escape }}"', component)
        self.assertIn("{{ visa.procedure_label | escape }}", component)
        self.assertIn("visa.source_url", component)
        self.assertIn("visa.reconfirmation", component)

    def test_all_current_visa_cards_declare_a_valid_requirement_state(self):
        trip_files = sorted(Path("trips").glob("*.md"))
        visa_cards = {}
        allowed = {"required", "exempt", "conditional", "unconfirmed"}
        for path in trip_files:
            content = path.read_text(encoding="utf-8")
            match = re.search(r"(?ms)^visa_status:\s*\n((?:^[ \t]+.*\n?)*)", content)
            if match:
                state = re.search(r'(?m)^  requirement_state:\s*"(required|exempt|conditional|unconfirmed)"\s*$', match.group(1))
                self.assertIsNotNone(state, f"{path}: visa_status precisa declarar requirement_state")
                self.assertIn(state.group(1), allowed)
                self.assertNotRegex(match.group(1), r'(?m)^  status(?:_state)?:')
                visa_cards[path.name] = state.group(1)

        self.assertEqual(visa_cards, {"egito.md": "required", "marrocos.md": "exempt"})


if __name__ == "__main__":
    unittest.main()
