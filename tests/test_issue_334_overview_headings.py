import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
EGYPT = ROOT / "trips" / "egito.md"
MOROCCO = ROOT / "trips" / "marrocos.md"
SKILL = ROOT / "docs" / "Skill_Apresentacao_Editorial_de_Roteiros.md"
CITY_NAV = ROOT / "_includes" / "trip" / "city-navigation.html"
GROUP_NAV = ROOT / "_includes" / "trip" / "visit-group-navigation.html"


class TripOverviewHeadingTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.egypt = EGYPT.read_text(encoding="utf-8")
        cls.morocco = MOROCCO.read_text(encoding="utf-8")
        cls.skill = SKILL.read_text(encoding="utf-8")
        cls.city_nav = CITY_NAV.read_text(encoding="utf-8")
        cls.group_nav = GROUP_NAV.read_text(encoding="utf-8")

    def test_egypt_keeps_real_overview_content_without_generic_decision_wrapper(self):
        self.assertIn("## Visão geral da viagem", self.egypt)
        self.assertNotIn("### Decidir se vale a pena", self.egypt)
        for heading in (
            "### Resumo executivo e ficha de decisão",
            "### Atratividade e experiências prioritárias",
            "### Época recomendada e comparativo sazonal",
            "### Viabilidade, rota e duração",
            "### Formato, noites e rota",
        ):
            self.assertIn(heading, self.egypt)
        self.assertNotIn("#### Resumo executivo e ficha de decisão", self.egypt)
        self.assertNotIn("#### Atratividade e experiências prioritárias", self.egypt)
        self.assertNotIn("#### Época recomendada e comparativo sazonal", self.egypt)
        self.assertNotIn("#### Viabilidade, rota e duração", self.egypt)

    def test_morocco_has_no_loose_period_note_before_its_route_overview(self):
        period = "**Período principal:** outono de 2027, preferencialmente outubro. **Alternativa:** abril–maio de 2027. Não há vantagem de preço comprovada."
        self.assertNotIn("## Visão geral da viagem", self.morocco)
        self.assertNotIn("### Época recomendada", self.morocco)
        self.assertNotIn(period, self.morocco)
        self.assertIn("<h2>Cidades-base e circuito</h2>", self.group_nav)
        self.assertEqual(self.group_nav.count("<h2>"), 1)
        self.assertNotIn("## Cidades-base e circuito", self.morocco)

    def test_grouping_headings_reflect_route_types_with_consistent_naming(self):
        self.assertIn("<h2>Cidades-base</h2>", self.city_nav)
        self.assertEqual(self.city_nav.count("<h2>"), 1)
        self.assertNotIn("## Cidades-base e circuito", self.egypt)
        self.assertIn("<h2>Cidades-base e circuito</h2>", self.group_nav)
        self.assertEqual(self.group_nav.count("<h2>"), 1)
        self.assertNotIn("## Cidades-base e circuito", self.morocco)

    def test_editorial_skill_defines_functional_not_literal_heading_parity(self):
        self.assertIn("A visão geral não exige um H2 próprio em todos os roteiros.", self.skill)
        self.assertIn("Não criar o subtítulo “Decidir se vale a pena” como contêiner genérico.", self.skill)
        self.assertIn("“Cidades-base” quando a rota principal tiver apenas cidades-base", self.skill)
        self.assertIn("“Cidades-base e circuito” quando combinar cidades-base e circuito itinerante", self.skill)
        self.assertIn("Não impor a expressão “e circuito” quando não houver circuito", self.skill)
        self.assertNotIn("Não impor igualdade literal entre destinos", self.skill)


if __name__ == "__main__":
    unittest.main()
