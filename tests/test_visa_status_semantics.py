import re
import unittest
from pathlib import Path


class VisaStatusSemanticTests(unittest.TestCase):
    def test_visa_status_uses_explicit_semantic_state_and_matching_tokens(self):
        scss = Path("assets/main.scss").read_text(encoding="utf-8")
        component = Path("_includes/trip/visa-card.html").read_text(encoding="utf-8")

        self.assertIn('when "success"', component)
        self.assertIn('when "progress"', component)
        self.assertIn('when "warning"', component)
        self.assertIn('when "neutral"', component)
        self.assertIn("components/classification-badge.html", component)
        self.assertIn("visa_badge_tone != blank and visa.status != blank", component)
        self.assertNotIn("visa_state_class", component)

        success = scss.split(".visa-card__state--success {", 1)[1].split("}", 1)[0]
        progress = scss.split(".visa-card__state--progress {", 1)[1].split("}", 1)[0]
        warning = scss.split(".visa-card__state--warning {", 1)[1].split("}", 1)[0]
        base = scss.split(".visa-card__state {", 1)[1].split("}", 1)[0]

        self.assertIn("var(--ds-semantic-color-text-success)", success)
        self.assertIn("var(--ds-semantic-color-surface-success)", success)
        self.assertIn("var(--ds-semantic-color-text-progress)", progress)
        self.assertIn("var(--ds-semantic-color-surface-progress)", progress)
        self.assertIn("var(--ds-semantic-color-text-warning-strong)", warning)
        self.assertIn("var(--ds-semantic-color-surface-warning)", warning)
        self.assertIn("var(--ds-semantic-color-text-neutral)", base)
        self.assertIn("var(--ds-semantic-color-surface-neutral)", base)
        self.assertNotIn("color-warning", base)

    def test_visa_card_optional_official_procedure_link_is_paired_and_nonduplicative(self):
        component = Path("_includes/trip/visa-card.html").read_text(encoding="utf-8")
        self.assertIn("visa.procedure_url and visa.procedure_label", component)
        self.assertIn('href="{{ visa.procedure_url | escape }}"', component)
        self.assertIn("{{ visa.procedure_label | escape }}", component)
        self.assertIn("visa.source_url", component)
        self.assertIn("visa.reconfirmation", component)

    def test_all_current_visa_cards_declare_their_semantic_state(self):
        trip_files = sorted(Path("trips").glob("*.md"))
        visa_cards = {}
        for path in trip_files:
            content = path.read_text(encoding="utf-8")
            match = re.search(r"(?ms)^visa_status:\s*\n((?:^[ \t]+.*\n?)*)", content)
            if match:
                state = re.search(r'(?m)^  status_state:\s*"(success|progress|warning|neutral)"\s*$', match.group(1))
                self.assertIsNotNone(state, f"{path}: visa_status precisa declarar status_state")
                visa_cards[path.name] = state.group(1)

        self.assertEqual(visa_cards, {"egito.md": "progress", "marrocos.md": "success"})


if __name__ == "__main__":
    unittest.main()
