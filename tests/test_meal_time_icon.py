import re
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
ICON = ROOT / "assets" / "icons" / "meal-time.svg"
TOKENS = ROOT / "docs" / "Design_Tokens.md"
SKILL = ROOT / "docs" / "Skill_Apresentacao_Editorial_de_Roteiros.md"
TRIP = ROOT / "trips" / "egito.md"


class MealTimeIconContractTests(unittest.TestCase):
    def test_icon_matches_local_svg_visual_system(self):
        svg = ICON.read_text(encoding="utf-8")
        self.assertIn('viewBox="0 0 24 24"', svg)
        self.assertIn('stroke="#37685b"', svg)
        self.assertIn('stroke-width="1.8"', svg)
        self.assertIn('stroke-linecap="round"', svg)
        self.assertIn('stroke-linejoin="round"', svg)
        self.assertIn("<circle", svg)
        self.assertIn("<path", svg)

    def test_design_tokens_separate_meal_time_from_opening_hours(self):
        tokens = TOKENS.read_text(encoding="utf-8")
        self.assertIn("`clock.svg` | Horário de funcionamento", tokens)
        self.assertIn("`meal-time.svg` | Momento de consumo", tokens)
        self.assertIn("`meal-time.svg` para momento de consumo", tokens)

    def test_editorial_skill_uses_dedicated_meal_time_icon(self):
        skill = SKILL.read_text(encoding="utf-8")
        self.assertIn("`meal-time.svg` para momento de consumo", skill)
        self.assertIn("`clock.svg` exclusivamente para horário de funcionamento", skill)

    def test_egypt_food_cards_use_meal_time_icon(self):
        trip = TRIP.read_text(encoding="utf-8")
        food_cards = re.findall(r"{% include trip/food-card\\.html([\\s\\S]*?)%}", trip)
        self.assertEqual(len(food_cards), 6)
        self.assertIn("id=consumption_moment|value=", trip)
        self.assertIn("icon=/assets/icons/meal-time.svg", trip)
        self.assertNotIn("fact2_icon=", "\\n".join(food_cards))


if __name__ == "__main__":
    unittest.main()
