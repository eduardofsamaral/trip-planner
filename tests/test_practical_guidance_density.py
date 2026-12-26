import os
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]


def read(path):
    return (ROOT / path).read_text(encoding="utf-8")


@unittest.skipUnless(
    os.environ.get("VALIDATE_TRIPS") == "1",
    "Validação de conteúdo real só roda quando trips/** é alterado.",
)
class PracticalGuidanceDensityTests(unittest.TestCase):
    def test_morocco_has_named_culture_safety_subsection(self):
        morocco = read("trips/marrocos.md")
        self.assertIn("### Informações práticas e contingências", morocco)
        self.assertIn("#### Cultura, etiqueta e segurança", morocco)
        self.assertIn('aria-label="Orientações práticas no Marrocos"', morocco)

    def test_both_pilots_use_one_continuous_grid_with_four_practical_cards(self):
        for path, country in (("trips/egito.md", "Egito"), ("trips/marrocos.md", "Marrocos")):
            with self.subTest(country=country):
                trip = read(path)
                self.assertEqual(trip.count('class="practical-grid"'), 1)
                self.assertEqual(trip.count("include trip/practical-info-card.html"), 4)
                self.assertIn("Cultura e etiqueta", trip)
                self.assertIn("Segurança pessoal", trip)
                self.assertIn("Saúde e prevenção", trip)
                self.assertIn("Acessibilidade e mobilidade", trip)

    def test_morocco_guidance_is_not_a_gender_split_or_long_operational_checklist(self):
        morocco = read("trips/marrocos.md")
        self.assertNotIn("**Para mulheres**", morocco)
        self.assertNotIn("**Para homens**", morocco)
        self.assertNotIn("**Para o casal e para todos**", morocco)
        self.assertNotIn('title="Medinas, ruas e pertences"', morocco)
        self.assertNotIn('title="Compras, dinheiro e golpes"', morocco)
        self.assertNotIn('title="Deslocamentos e excursão do deserto"', morocco)
        self.assertNotIn('title="Leis e restrições"', morocco)

    def test_official_travel_alert_remains_separate_from_practical_cards(self):
        for path in ("trips/egito.md", "trips/marrocos.md"):
            trip = read(path)
            self.assertIn('include components/alert.html severity="warning"', trip)
            self.assertIn("title=\"Cultura e etiqueta\"", trip)


if __name__ == "__main__":
    unittest.main()
