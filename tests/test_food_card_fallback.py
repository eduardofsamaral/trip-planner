import unittest
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
TEMPLATE = ROOT / "_includes" / "trip" / "food-card.html"
STYLES = ROOT / "assets" / "main.scss"
PLACEHOLDER = ROOT / "assets" / "images" / "food-placeholder.svg"


class FoodCardFallbackContractTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.template = TEMPLATE.read_text(encoding="utf-8")
        cls.styles = STYLES.read_text(encoding="utf-8")
        cls.placeholder = PLACEHOLDER.read_text(encoding="utf-8")

    def test_missing_photo_renders_local_decorative_fallback(self):
        self.assertIn("{% if include.image != blank %}", self.template)
        self.assertIn(
            '<figure class="food-card__photo food-card__photo--fallback" aria-hidden="true">',
            self.template,
        )
        self.assertIn(
            """<img src="{{ '/assets/images/food-placeholder.svg' | relative_url }}" alt="" loading="lazy">""",
            self.template,
        )
        self.assertIn('alt="{{ include.image_alt | default: include.title | escape }}"', self.template)

    def test_fallback_keeps_square_dimensions_at_each_breakpoint(self):
        expected_rules = (
            ".food-card--dish .food-card__photo--fallback { display: grid; width: 160px; height: 160px;",
            ".food-card--dish .food-card__photo--fallback { height: 112px; }",
            ".food-card--dish .food-card__photo--fallback { height: 96px; }",
        )
        for rule in expected_rules:
            with self.subTest(rule=rule):
                self.assertIn(rule, self.styles)

    def test_local_placeholder_is_a_valid_vector_asset(self):
        self.assertTrue(PLACEHOLDER.is_file())
        self.assertIn('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 160">', self.placeholder)
        self.assertIn('fill="#f1f6f3"', self.placeholder)


if __name__ == "__main__":
    unittest.main()
