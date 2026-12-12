import sys
import tempfile
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "scripts"))
import generate_dashboard as dashboard


class FrontmatterTests(unittest.TestCase):
    def test_parse_valid_frontmatter(self):
        metadata, body = dashboard.parse_frontmatter(
            '---\ntrip_id: "01"\ntrip_name: "China"\n---\n# Roteiro\n'
        )
        self.assertEqual(metadata, {"trip_id": "01", "trip_name": "China"})
        self.assertIn("# Roteiro", body)

    def test_reject_missing_frontmatter(self):
        with self.assertRaises(ValueError):
            dashboard.parse_frontmatter("# China\n")


class ClassificationTests(unittest.TestCase):
    def test_all_ten_criteria_are_detected(self):
        markdown = """
## Roteiro e duração
Viagem de 12 a 15 dias.
## Cidades-base e noites
Duas bases, 5 noites.
## Atrações
Museus e passeios.
## Transporte
Trem e ônibus.
## Voos internacionais
REC Recife ida e volta.
## Comparativo sazonal
Época principal e alternativa.
## Orçamento
R$ 5.000 e € 100.
## Hospedagem
Quarto privativo por noite.
## Documentos e segurança
Visto e emergência.
## Mapas
Mapa do percurso.
## Fontes consultadas
Referências oficiais.
"""
        self.assertEqual(sum(dashboard.evaluate_criteria(markdown).values()), 10)

    def test_season_and_safety_need_both_parts(self):
        markdown = """
## Melhor época
A época principal é setembro.
## Documentos
Passaporte válido.
"""
        checks = dashboard.evaluate_criteria(markdown)
        self.assertFalse(checks["sazonalidade"])
        self.assertFalse(checks["documentos_seguranca"])
        markdown += """
## Comparativo sazonal
Alternativa: maio.
## Segurança e emergência
Cuidados e contatos.
"""
        checks = dashboard.evaluate_criteria(markdown)
        self.assertTrue(checks["sazonalidade"])
        self.assertTrue(checks["documentos_seguranca"])

    def test_classification_thresholds(self):
        self.assertEqual(dashboard.classify_score(4), "inicial")
        self.assertEqual(dashboard.classify_score(5), "parcial")
        self.assertEqual(dashboard.classify_score(7), "parcial")
        self.assertEqual(dashboard.classify_score(8), "avancado")
        self.assertEqual(dashboard.classify_score(10), "avancado")


class RepositoryValidationTests(unittest.TestCase):
    def test_requires_exactly_fourteen_documents_and_ids(self):
        with tempfile.TemporaryDirectory() as temp:
            trips = Path(temp) / "trips"
            trips.mkdir()
            for number in range(1, 15):
                (trips / f"{number:02d}_trip.md").write_text(
                    f'---\ntrip_id: "{number:02d}"\ntrip_name: "Trip {number}"\n---\n',
                    encoding="utf-8",
                )
            self.assertEqual(len(dashboard.load_trips(Path(temp))), 14)
            (trips / "14_trip.md").unlink()
            with self.assertRaises(ValueError):
                dashboard.load_trips(Path(temp))


if __name__ == "__main__":
    unittest.main()
