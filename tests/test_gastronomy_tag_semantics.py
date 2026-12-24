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
            self.assertIn(f".food-card__tag--{state}", SCSS)
        self.assertIn("if food_priority_label != blank", FOOD_CARD)
        self.assertNotIn("include.tag", FOOD_CARD)
        self.assertNotIn("include.tag_style", FOOD_CARD)
        self.assertNotIn("default: 'must-see'", FOOD_CARD)

    def test_restaurant_card_generates_controlled_evidence_labels(self):
        expected = {
            "offer_associated": ("Oferta associada", "offer-associated"),
            "cuisine_indicated": ("Culinária núbia indicada", "cuisine-indicated"),
            "official_menu_identified": ("Menu oficial identificado", "official-menu-identified"),
        }
        for state, (label, css_class) in expected.items():
            self.assertIn(f'when "{state}"', RESTAURANT_CARD)
            self.assertIn(f'assign restaurant_evidence_class = "{css_class}"', RESTAURANT_CARD)
            self.assertIn(f".restaurant-card__tag--{css_class}", SCSS)
            self.assertIn(label, RESTAURANT_CARD)
        self.assertIn('when "egyptian"', RESTAURANT_CARD)
        self.assertIn("Culinária egípcia indicada", RESTAURANT_CARD)
        self.assertIn('when "nubian"', RESTAURANT_CARD)
        self.assertIn("if restaurant_evidence_label != blank", RESTAURANT_CARD)
        self.assertNotIn("include.tag", RESTAURANT_CARD)
        self.assertNotIn("include.tag_style", RESTAURANT_CARD)
        self.assertNotIn("include.priority", RESTAURANT_CARD)

    def test_gastronomy_tag_styles_are_distinct_and_use_design_tokens(self):
        expected_classes = (
            ".restaurant-card--compact .restaurant-card__tag--offer-associated",
            ".restaurant-card--compact .restaurant-card__tag--cuisine-indicated",
            ".restaurant-card--compact .restaurant-card__tag--official-menu-identified",
        )
        for css_class in expected_classes:
            self.assertIn(css_class, SCSS)
            start = SCSS.index(css_class)
            rule = SCSS[start:SCSS.index("}", start)]
            self.assertIn("var(--ds-semantic-", rule)
        self.assertNotIn(".restaurant-card--compact .restaurant-card__tag--evidence", SCSS)
        self.assertNotIn(".restaurant-card--compact .restaurant-card__tag--status", SCSS)
        self.assertNotIn(".food-card__tag--evidence", SCSS)
        self.assertNotIn(".food-card__tag--status", SCSS)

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
        self.assertEqual(len(restaurant_tagged), 4)
        self.assertIn('priority="must-see"', "\n".join(food_tagged))
        joined_restaurant_tags = "\n".join(restaurant_tagged)
        self.assertIn('evidence_state="offer_associated"', joined_restaurant_tags)
        self.assertIn('evidence_state="cuisine_indicated"\n  evidence_scope="nubian"', joined_restaurant_tags)
        self.assertIn('evidence_state="cuisine_indicated"\n  evidence_scope="egyptian"', joined_restaurant_tags)
        self.assertIn('evidence_state="official_menu_identified"', joined_restaurant_tags)

        egypt = (ROOT / "trips" / "egito.md").read_text(encoding="utf-8")
        morocco = (ROOT / "trips" / "marrocos.md").read_text(encoding="utf-8")

    def test_semantic_contract_and_gastronomy_skill_define_independent_dimensions(self):
        for state in ("must-see", "recommended", "complementary"):
            self.assertIn(f"`{state}`", CONTRACT)
            self.assertIn(f"`{state}`", SKILL)
        for state in ("offer_associated", "cuisine_indicated", "official_menu_identified"):
            self.assertIn(f"`{state}`", CONTRACT)
            self.assertIn(f"`{state}`", SKILL)
        self.assertIn("evidence_scope", CONTRACT)
        self.assertIn("evidence_scope", SKILL)
        self.assertIn("prioridade editorial", SKILL)
        self.assertIn("evidência", SKILL)


if __name__ == "__main__":
    unittest.main()
