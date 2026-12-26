import re
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
FOOD_CARD = (ROOT / "_includes" / "trip" / "food-card.html").read_text(encoding="utf-8")
RESTAURANT_CARD = (ROOT / "_includes" / "trip" / "restaurant-card.html").read_text(encoding="utf-8")
SCSS = (ROOT / "assets" / "main.scss").read_text(encoding="utf-8")
CONTRACT = (ROOT / "docs" / "Contratos_Semanticos_Componentes.md").read_text(encoding="utf-8")
SKILL = (ROOT / "docs" / "Skill_Guia_de_Gastronomia_Local.md").read_text(encoding="utf-8")

TRIP_PATHS = (
    "adriatico-croacia-montenegro-albania.md",
    "aurora-boreal.md",
    "canada.md",
    "chile.md",
    "china.md",
    "coreia-do-sul.md",
    "dolomitas-cinque-terre-suica-floresta-negra.md",
    "egito.md",
    "franca-normandia-monte-saint-michel.md",
    "japao.md",
    "marrocos.md",
    "mexico-yucatan.md",
    "patagonia.md",
    "peru.md",
    "sao-petersburgo-moscou.md",
    "turquia.md",
)


class GastronomyTagSemanticTests(unittest.TestCase):
    def test_food_card_generates_only_controlled_editorial_priority_labels(self):
        expected = {
            "must-see": "Imperdível",
            "recommended": "Recomendada",
            "complementary": "Complementar",
        }
        for state, label in expected.items():
            self.assertIn(f'when "{state}"', FOOD_CARD)
            self.assertIn(f'assign food_priority_label = "{label}"', FOOD_CARD)
            self.assertIn(f'assign food_priority_class = "{state}"', FOOD_CARD)
        self.assertIn('if include.priority == "must-see" or include.priority == "recommended" or include.priority == "complementary"', FOOD_CARD)
        self.assertNotIn("if food_priority_label != blank", FOOD_CARD)
        self.assertNotIn("include.tag", FOOD_CARD)
        self.assertNotIn("include.tag_style", FOOD_CARD)
        self.assertNotIn("default: 'must-see'", FOOD_CARD)

    def test_restaurant_card_has_no_classification_badge_or_evidence_tag(self):
        self.assertNotIn("restaurant_evidence_label", RESTAURANT_CARD)
        self.assertNotIn("evidence_state", RESTAURANT_CARD)
        self.assertNotIn("evidence_scope", RESTAURANT_CARD)
        self.assertNotIn("restaurant-card__tag", RESTAURANT_CARD)

    def test_all_sixteen_routes_use_only_explicit_gastronomy_tag_fields(self):
        food_calls = []
        restaurant_calls = []
        for filename in TRIP_PATHS:
            content = (ROOT / "trips" / filename).read_text(encoding="utf-8")
            food_calls.extend(re.findall(r"{% include trip/food-card\.html(.*?)%}", content, re.S))
            restaurant_calls.extend(re.findall(r"{% include trip/restaurant-card\.html(.*?)%}", content, re.S))

        for call in food_calls + restaurant_calls:
            self.assertNotRegex(call, r"(?m)^\s*tag(?:_style)?\s*=")

        food_tagged = [call for call in food_calls if re.search("priority" + r"\s*=", call)]
        restaurant_tagged = [call for call in restaurant_calls if re.search("evidence_state" + r"\s*=", call)]
        self.assertEqual(len(food_calls), 8)
        self.assertEqual(len(restaurant_calls), 4)
        self.assertEqual(len(food_tagged), 1)
        self.assertEqual(len(restaurant_tagged), 0)
        self.assertIn('priority="must-see"', "\n".join(food_tagged))

        egypt = (ROOT / "trips" / "egito.md").read_text(encoding="utf-8")
        morocco = (ROOT / "trips" / "marrocos.md").read_text(encoding="utf-8")

    def test_semantic_contract_and_gastronomy_skill_define_independent_dimensions(self):
        for state in ("must-see", "recommended", "complementary"):
            self.assertIn(f"`{state}`", CONTRACT)
            self.assertIn(f"`{state}`", SKILL)
        self.assertIn("ClassificationBadge", CONTRACT)
        self.assertIn("RestaurantCard não recebe badge de evidência", SKILL)
        self.assertIn("prioridade editorial", SKILL)
        self.assertIn("evidência", SKILL)


    def test_food_card_dish_row_and_badge_keep_two_column_layout(self):
        self.assertIn(
            ".food-card--dish .food-card__dish-row { display: grid;",
            SCSS,
        )
        self.assertNotIn(
            ".food-card--dish .food-card--dish .food-card__dish-row",
            SCSS,
        )
        self.assertIn(
            ".food-card--dish .food-card__badge { flex: 0 0 auto;",
            SCSS,
        )
        self.assertIn("width: max-content", SCSS)

    def test_food_card_without_priority_does_not_invoke_classification_badge(self):
        badge_section = FOOD_CARD.split("<header class=\"food-card__header\">", 1)[1].split("</header>", 1)[0]
        self.assertIn("if include.priority == ", badge_section)
        self.assertIn("include components/classification-badge.html", badge_section)
        self.assertNotIn("else", badge_section)



if __name__ == "__main__":
    unittest.main()
