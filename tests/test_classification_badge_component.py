import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
COMPONENT = (ROOT / "_includes" / "components" / "classification-badge.html").read_text(encoding="utf-8")
SCSS = (ROOT / "assets" / "main.scss").read_text(encoding="utf-8")


class ClassificationBadgeComponentTests(unittest.TestCase):
    def test_component_requires_label_and_omits_empty_content(self):
        self.assertIn('include.label | default: "" | strip_html', COMPONENT)
        self.assertIn('replace: "&nbsp;", ""', COMPONENT)
        self.assertIn("assign badge_label_length = badge_label | size", COMPONENT)
        self.assertIn("if badge_label_length > 0", COMPONENT)
        self.assertNotIn("if badge_label != blank", COMPONENT)

    def test_component_accepts_only_visual_tones_and_falls_back_to_neutral(self):
        for tone in ("neutral", "positive", "info", "warning", "emphasis", "muted"):
            self.assertIn(f'badge_tone == "{tone}"', COMPONENT)
            self.assertIn(f".atlas-classification-badge--{tone}", SCSS)
        self.assertIn('assign badge_tone = "neutral"', COMPONENT)

    def test_component_is_presentational_and_does_not_interpret_domain_states(self):
        self.assertNotIn("priority", COMPONENT)
        self.assertNotIn("evidence", COMPONENT)
        self.assertNotIn("recommended", COMPONENT)
        self.assertNotIn("reference", COMPONENT)
        self.assertNotIn("status", COMPONENT)
        self.assertNotIn("complement", COMPONENT)
        self.assertNotIn("title=", COMPONENT)

    def test_visual_contract_uses_design_tokens_and_supports_wrapping(self):
        start = SCSS.index(".atlas-classification-badge {")
        end = SCSS.index("}", start)
        rule = SCSS[start:end]
        for token in ("--ds-semantic-",):
            self.assertIn(token, rule)
        self.assertIn("inline-flex", rule)
        self.assertIn("overflow-wrap", rule)
        self.assertIn("flex-wrap", rule)
        self.assertIn("border-radius", rule)
        self.assertIn("font-weight: var(--ds-semantic-font-weight-semibold)", rule)
        self.assertIn("letter-spacing: normal", rule)
        self.assertIn("text-transform: capitalize", rule)
        self.assertNotIn("text-transform: uppercase", rule)
        self.assertNotIn("font-weight: var(--ds-semantic-font-weight-extrabold)", rule)
        self.assertNotIn("#", rule)
        self.assertNotIn("rgb(", rule)

    def test_each_tone_has_an_explicit_visual_rule(self):
        for tone in ("neutral", "positive", "info", "warning", "emphasis", "muted"):
            self.assertIn(f".atlas-classification-badge--{tone} {{", SCSS)


if __name__ == "__main__":
    unittest.main()
