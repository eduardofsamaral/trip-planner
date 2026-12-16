from pathlib import Path
import unittest


ROOT = Path(__file__).resolve().parents[1]
SCSS = (ROOT / "assets" / "main.scss").read_text(encoding="utf-8")
STAY = (ROOT / "_includes" / "trip" / "stay-card.html").read_text(encoding="utf-8")
REGION = (ROOT / "_includes" / "trip" / "region-card.html").read_text(encoding="utf-8")
RESTAURANT = (ROOT / "_includes" / "trip" / "restaurant-card.html").read_text(encoding="utf-8")


class ComparisonCardVisualTests(unittest.TestCase):
    def test_region_tradeoffs_have_graduated_semantic_levels(self):
        self.assertIn('region.tradeoff_level | default: "commitment"', REGION)
        self.assertIn('region.tradeoff_label | default: "Compromissos da região"', REGION)
        self.assertIn('region-card__caution--{{ tradeoff_level', REGION)
        self.assertIn(".region-card__caution--caution", SCSS)
        self.assertIn(".region-card__caution--critical", SCSS)

    def test_stay_card_has_optional_image_and_comparison_indicators(self):
        self.assertIn("if stay.image", STAY)
        self.assertIn('stay.image_alt | default: stay.name', STAY)
        self.assertIn("stay.price_indicator", STAY)
        self.assertIn("stay.location_indicator", STAY)
        self.assertIn("stay.room_indicator", STAY)
        self.assertIn(".stay-card__indicators", SCSS)
        self.assertIn(".stay-card__photo", SCSS)

    def test_stay_comparison_keeps_price_room_and_conditions_visible(self):
        self.assertIn("stay.price", STAY)
        self.assertIn("stay.privacy", STAY)
        self.assertIn("stay.conditions", STAY)
        self.assertIn('class="stay-card__caution"', STAY)
        self.assertIn('class="stay-card__details"', STAY)

    def test_restaurant_image_is_larger_but_remains_column_limited(self):
        self.assertIn("minmax(260px, 300px)", SCSS)
        self.assertIn("height: 185px", SCSS)
        self.assertIn("@media (max-width: 720px)", SCSS)


if __name__ == "__main__":
    unittest.main()
