import os
import sys
import tempfile
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "scripts"))
import generate_dashboard as dashboard


class FrontmatterTests(unittest.TestCase):
    def test_parse_valid_frontmatter(self):
        metadata, body = dashboard.parse_frontmatter(
            '---\nnumber: "01"\ntitle: "China"\n---\n# Roteiro\n'
        )
        self.assertEqual(metadata, {"number": "01", "title": "China"})
        self.assertIn("# Roteiro", body)

    def test_reject_malformed_number_and_blank_title(self):
        with self.assertRaisesRegex(ValueError, "number deve ser uma string"):
            dashboard.parse_frontmatter(
                '---\nnumber: "1"\ntitle: "China"\n---\n'
            )
        with self.assertRaisesRegex(ValueError, "title não pode ficar vazio"):
            dashboard.parse_frontmatter(
                '---\nnumber: "01"\ntitle: ""\n---\n'
            )

    def test_normalize_legacy_trip_metadata(self):
        metadata, _ = dashboard.parse_frontmatter(
            '---\ntrip_id: "03"\ntrip_name: "Alpes"\n---\n'
        )
        self.assertEqual(metadata, {"number": "03", "title": "Alpes"})

    def test_reject_mixed_legacy_and_new_identifiers(self):
        with self.assertRaisesRegex(ValueError, "não misturar"):
            dashboard.parse_frontmatter(
                '---\nnumber: "03"\ntrip_id: "03"\ntitle: "Alpes"\n---\n'
            )

    def test_reject_missing_frontmatter(self):
        with self.assertRaises(ValueError):
            dashboard.parse_frontmatter("# China\n")


    def test_parse_extended_trip_metadata_with_typed_values(self):
        metadata, _ = dashboard.parse_frontmatter(
            '---\n'
            'number: "14"\n'
            'title: "Adriático e Bálcãs"\n'
            'region: "Europa"\n'
            'countries: ["Albânia", "Montenegro", "Croácia"]\n'
            'status: "em_planejamento"\n'
            'duration_nights: 19\n'
            'start_city: "Recife"\n'
            'end_city: "Recife"\n'
            '---\n# Roteiro\n'
        )
        self.assertEqual(metadata["region"], "Europa")
        self.assertEqual(metadata["countries"], ["Albânia", "Montenegro", "Croácia"])
        self.assertEqual(metadata["status"], "em_planejamento")
        self.assertEqual(metadata["duration_nights"], 19)
        self.assertEqual(metadata["start_city"], "Recife")
        self.assertEqual(metadata["end_city"], "Recife")

    def test_parse_editorial_metadata_blocks_without_treating_them_as_operational_fields(self):
        metadata, body = dashboard.parse_frontmatter(
            '---\n'
            'number: "05"\n'
            'title: "Egito"\n'
            'editorial_title: "Egito"\n'
            'editorial_subtitle: "Entre as pirâmides e o Vale do Nilo"\n'
            'transfers:\n'
            '  - icon: "✈️"\n'
            '    icon_label: "Avião"\n'
            '    label: "Voo doméstico"\n'
            '    detail: "Cairo → Aswan"\n'
            '    status: "A confirmar"\n'
            'experience_cards:\n'
            '  gize:\n'
            '    title: "Planalto de Gizé"\n'
            '    details:\n'
            '      - title: "O que observar"\n'
            '        paragraphs: ["Descrição"]\n'
            '---\n'
            '# Roteiro\n'
        )
        self.assertEqual(metadata, {"number": "05", "title": "Egito"})
        self.assertIn("# Roteiro", body)

    def test_reject_unknown_metadata_field(self):
        with self.assertRaisesRegex(ValueError, "não reconhecido"):
            dashboard.parse_frontmatter(
                '---\nnumber: "01"\ntitle: "China"\nunknown: "x"\n---\n'
            )

    def test_reject_unknown_status_and_over_limit_duration(self):
        with self.assertRaisesRegex(ValueError, "status não reconhecido"):
            dashboard.parse_frontmatter(
                '---\nnumber: "01"\ntitle: "China"\nstatus: "desejado"\n---\n'
            )
        with self.assertRaisesRegex(ValueError, "30 dias"):
            dashboard.parse_frontmatter(
                '---\nnumber: "01"\ntitle: "China"\nduration_days: 31\n---\n'
            )

    def test_cover_image_requires_visible_credit_and_license_metadata(self):
        with self.assertRaisesRegex(ValueError, "cover_alt é obrigatório"):
            dashboard.parse_frontmatter(
                '---\nnumber: "01"\ntitle: "China"\n'
                'cover_image: "https://example.com/image.jpg"\n---\n'
            )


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
GRU São Paulo ida e volta.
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
        checks = dashboard.evaluate_criteria(markdown)
        self.assertEqual(sum(checks.values()), 10)
        self.assertTrue(checks["voos_rec"])
        self.assertTrue(dashboard.flight_section_has_iata_code(markdown))

    def test_iata_code_must_be_inside_flight_section(self):
        markdown = """
## Rota
REC é apenas a origem mencionada no texto geral.
## Voos internacionais
A definir.
"""
        self.assertFalse(dashboard.flight_section_has_iata_code(markdown))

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

    def test_seasonal_eligibility_excludes_its_own_point(self):
        checks = {key: False for key, _ in dashboard.CRITERIA}
        nonseasonal = [key for key in checks if key != "sazonalidade"]
        for key in nonseasonal[:6]:
            checks[key] = True
        self.assertFalse(dashboard.seasonal_comparison_eligible(checks))
        checks["hospedagem"] = True
        self.assertTrue(dashboard.seasonal_comparison_eligible(checks))
        checks["sazonalidade"] = True
        self.assertTrue(dashboard.seasonal_comparison_eligible(checks))

    def test_classification_thresholds(self):
        self.assertEqual(dashboard.classify_score(4), "inicial")
        self.assertEqual(dashboard.classify_score(5), "parcial")
        self.assertEqual(dashboard.classify_score(7), "parcial")
        self.assertEqual(dashboard.classify_score(8), "avancado")
        self.assertEqual(dashboard.classify_score(10), "avancado")


class RepositoryValidationTests(unittest.TestCase):
    def test_requires_exactly_sixteen_documents_and_ids(self):
        with tempfile.TemporaryDirectory() as temp:
            trips = Path(temp) / "trips"
            trips.mkdir()
            for number in range(1, 17):
                (trips / f"{number:02d}_trip.md").write_text(
                    f'---\nnumber: "{number:02d}"\ntitle: "Trip {number}"\n---\n',
                    encoding="utf-8",
                )
            self.assertEqual(len(dashboard.load_trips(Path(temp))), 16)
            (trips / "16_trip.md").unlink()
            with self.assertRaises(ValueError):
                dashboard.load_trips(Path(temp))


@unittest.skipUnless(
    os.environ.get("VALIDATE_TRIPS") == "1",
    "Integração com os 16 roteiros reais só roda quando trips/** é alterado.",
)
class RealRepositoryIntegrationTests(unittest.TestCase):
    def test_all_real_documents_are_loaded_and_each_criterion_is_reported(self):
        trips = dashboard.load_trips(dashboard.ROOT)
        self.assertEqual(len(trips), 16)
        self.assertEqual([trip["id"] for trip in trips], [f"{n:02d}" for n in range(1, 17)])
        expected_keys = {key for key, _ in dashboard.CRITERIA}
        for trip in trips:
            with self.subTest(trip=trip["id"], name=trip["name"]):
                self.assertEqual(set(trip["checks"]), expected_keys)
                self.assertTrue(all(type(value) is bool for value in trip["checks"].values()))
                self.assertEqual(trip["score"], sum(trip["checks"].values()))
                self.assertIs(type(trip["seasonal_eligible"]), bool)
                self.assertEqual(trip["seasonal_eligible"], dashboard.seasonal_comparison_eligible(trip["checks"]))
                self.assertEqual(trip["level"], dashboard.classify_score(trip["score"]))
                print(
                    f'\n{trip["id"]} | {trip["name"]} | {trip["score"]}/10 | '
                    f'{trip["level"]} | pendências: '
                    f'{", ".join(trip["missing"]) if trip["missing"] else "nenhuma"}'
                )

    def test_real_documents_have_no_duplicate_frontmatter(self):
        for path in sorted((dashboard.ROOT / "trips").glob("*.md")):
            with self.subTest(file=path.name):
                content = path.read_text(encoding="utf-8")
                _, body = dashboard.parse_frontmatter(content)
                self.assertFalse(body.startswith("---\n"), "frontmatter duplicado")


if __name__ == "__main__":
    unittest.main()
