from pathlib import Path
import re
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



    def test_all_stay_cards_render_three_neutral_indicators(self):
        self.assertIn('stay_price_value = stay.price_indicator | default: "Sem total confirmado"', STAY)
        self.assertIn('stay_location_value = stay.location_indicator | default: stay.area', STAY)
        self.assertIn('stay_room_value = stay.room_indicator | default: "Categoria a confirmar"', STAY)
        self.assertEqual(STAY.count('include trip/indicator.html'), 3)
        self.assertIn('background: var(--atlas-card)', SCSS)
        self.assertIn('grid-template-columns: minmax(0, 1fr) 1.15rem', SCSS)
        self.assertIn('atlas-indicator__icon', (ROOT / "_includes" / "trip" / "indicator.html").read_text(encoding="utf-8"))

    def test_stay_subsections_keep_essential_information_visible_and_formatted(self):
        self.assertIn('class="stay-card__fact"', STAY)
        self.assertIn('Preço e datas', STAY)
        self.assertIn('Quarto e privacidade', STAY)
        self.assertIn('.stay-card__facts dd', SCSS)

    def test_neighborhood_photo_height_is_restrained(self):
        self.assertIn('max-height: 230px', SCSS)

    def test_hotel_image_has_license_attribution(self):
        self.assertIn('CairoSteigenbergerHotelElTahrir.jpg', (ROOT / "trips" / "egito.md").read_text(encoding="utf-8"))
        self.assertIn('CC BY-SA 4.0', (ROOT / "trips" / "egito.md").read_text(encoding="utf-8"))



        for selector in (
            ".restaurant-card--compact .restaurant-card__fact",
            ".stay-card__indicator",
            ".experience-card__stat",
        ):
            self.assertRegex(
                SCSS,
                re.escape(selector) + r"\s*\{[^}]*border-radius:\s*var\(--atlas-radius-lg\)",
            )
        self.assertRegex(
            SCSS,
            r"\.restaurant-card--compact \.restaurant-card__fact strong\s*\{[^}]*font-family:\s*var\(--atlas-font-body\)",
        )
        self.assertRegex(
            SCSS,
            r"\.experience-card__stat strong\s*\{[^}]*font-family:\s*var\(--atlas-font-body\)",
        )
        self.assertRegex(
            SCSS,
            r"\.stay-card__indicator strong\s*\{[^}]*font-family:\s*var\(--atlas-font-body\)",
        )
        self.assertNotIn("font-family: var(--atlas-font-display); font-size: .95rem", SCSS)
        self.assertRegex(SCSS, r"\.food-card__facts > div, \.food-card__chip\s*\{[^}]*border-radius:\s*var\(--atlas-radius-lg\)")
        self.assertRegex(SCSS, r"\.restaurant-card--compact \.restaurant-card__fact-heading > span\s*\{[^}]*font-family:\s*var\(--atlas-font-body\)")
        self.assertRegex(SCSS, r"\.food-card__fact-heading span\s*\{[^}]*font-family:\s*var\(--atlas-font-body\)")
        self.assertRegex(SCSS, r"\.experience-card__stat-heading > span\s*\{[^}]*font-family:\s*var\(--atlas-font-body\)")
        self.assertRegex(SCSS, r"\.stay-card__indicator span\s*\{[^}]*font-family:\s*var\(--atlas-font-body\)")
        self.assertRegex(SCSS, r"\.experience-card__stat small\s*\{[^}]*grid-column:\s*2")


if __name__ == "__main__":
    unittest.main()


    def test_shared_indicator_component_is_used_by_all_card_types(self):
        shared = (ROOT / "_includes" / "trip" / "indicator.html").read_text(encoding="utf-8")
        for token in ("atlas-indicator__label", "atlas-indicator__value", "atlas-indicator__note", "atlas-indicator__icon"):
            self.assertIn(token, shared)
        for path in ("experience-card.html", "food-card.html", "restaurant-card.html", "stay-card.html"):
            content = (ROOT / "_includes" / "trip" / path).read_text(encoding="utf-8")
            self.assertIn("include trip/indicator.html", content)
        self.assertRegex(SCSS, r"\.atlas-indicator\s*\{[^}]*background:\s*var\(--atlas-card\)")
        self.assertRegex(SCSS, r"\.atlas-indicator__icon\s*\{[^}]*grid-column:\s*2")
        self.assertRegex(SCSS, r"\.atlas-indicator__note\s*\{[^}]*grid-column:\s*1")
