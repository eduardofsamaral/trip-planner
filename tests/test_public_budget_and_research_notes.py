import os
import re
import sys
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "scripts"))
import prepare_public_content as publishing


def source_and_public(path):
    source = path.read_text(encoding="utf-8")
    public, _ = publishing.filter_public_blocks(source)
    return source, public


def internal_content(source):
    blocks = re.findall(
        r"<!-- INTERNAL:START -->(.*?)<!-- INTERNAL:END -->",
        source,
        flags=re.DOTALL,
    )
    return "\n".join(blocks)


def section_between(text, start, end):
    return text.split(start, 1)[1].split(end, 1)[0]


@unittest.skipUnless(
    os.environ.get("VALIDATE_TRIPS") == "1",
    "Validação de conteúdo real só roda quando trips/** é alterado.",
)
class PublicBudgetAndResearchNotesTests(unittest.TestCase):
    def test_egypt_lodging_research_is_internal_and_sources_are_public(self):
        source, public = source_and_public(ROOT / "trips/egito.md")
        internal = internal_content(source)

        for phrase in (
            "Síntese territorial:",
            "Pesquisa de referência — sem seleção ou reserva.",
            "Prioridade de pesquisa e alternativas",
        ):
            self.assertNotIn(phrase, public)
            self.assertIn(phrase, internal)

        sources = section_between(
            public,
            "### 18. Fontes consultadas e itens a reconfirmar",
            "#### Vistos, entrada e ingressos",
        )
        for url in (
            "lonelyplanet.com/articles/best-neighborhoods-in-cairo",
            "egypttravel.com/cairo/where-to-stay",
            "holidayinegypt.net/en/where-to-stay/where-to-stay-in-aswan",
            "egypttravel.com/luxor/where-to-stay",
            "visitluxor.org/where-to-stay",
        ):
            self.assertIn(url, sources)
        self.assertIn("consulta em 15/12/2026", sources)

    def test_budget_summaries_keep_decision_critical_information_only(self):
        egypt_source, egypt_public = source_and_public(ROOT / "trips/egito.md")
        morocco_source, morocco_public = source_and_public(ROOT / "trips/marrocos.md")

        egypt_budget = section_between(
            egypt_public, "## Orçamento", "### Comparativo sazonal"
        )
        morocco_budget = section_between(
            morocco_public, "## Orçamento", "### Comparativo sazonal"
        )

        self.assertIn("R$ 37.200–54.000", egypt_budget)
        self.assertIn("contingência de 10%", egypt_budget)
        self.assertIn("Não inclui:", egypt_budget)
        self.assertIn("noite em Abu Simbel", egypt_budget)
        for phrase in ("Referência de planejamento:", "Escopo incluído:", "Fora desta estimativa:"):
            self.assertNotIn(phrase, egypt_budget)
            self.assertIn(phrase, internal_content(egypt_source))

        self.assertIn("R$ 31.623–43.611", morocco_budget)
        self.assertIn("contingência de 10%", morocco_budget)
        self.assertIn("voo multi-city REC–RAK / CMN–REC ainda não foi cotado", morocco_budget)
        self.assertIn("desconta quatro cafés da manhã e dois jantares incluídos no circuito", morocco_budget)
        for phrase in ("Como interpretar a faixa:", "estimada a partir de referências diárias"):
            self.assertNotIn(phrase, morocco_budget)
            self.assertIn(phrase, internal_content(morocco_source))


    def test_budget_category_taxonomy_order_and_icons_match_between_pilots(self):
        expected = {
            "egito": [
                ("Voos internacionais", "route.svg"),
                ("Hospedagem", "bed.svg"),
                ("Transporte interno", "bus.svg"),
                ("Alimentação", "utensils.svg"),
                ("Atrações e excursões", "ticket.svg"),
                ("Seguro-viagem", "shield-check.svg"),
                ("Vistos", "book-open.svg"),
                ("Despesas diversas", "credit-card.svg"),
            ],
            "marrocos": [
                ("Voos internacionais", "route.svg"),
                ("Hospedagem", "bed.svg"),
                ("Transporte interno", "train.svg"),
                ("Excursões", "car.svg"),
                ("Alimentação", "utensils.svg"),
                ("Atrações", "ticket.svg"),
                ("Seguro-viagem", "shield-check.svg"),
                ("Vistos", "clipboard-check.svg"),
                ("Outras despesas", "credit-card.svg"),
            ],
        }

        for destination, categories in expected.items():
            _, public = source_and_public(ROOT / f"trips/{destination}.md")
            budget = section_between(public, "## Orçamento", "### Comparativo sazonal")
            actual = re.findall(
                r'{% include trip/budget-category.html label="([^"]+)" '
                r'value="[^"]+" note="[^"]*" icon="([^"]+)" %}',
                budget,
            )
            self.assertEqual(actual, categories, destination)

        common_order = [
            "Voos internacionais",
            "Hospedagem",
            "Transporte interno",
            "Alimentação",
            "Seguro-viagem",
            "Vistos",
        ]
        for destination in expected:
            labels = [label for label, _ in expected[destination]]
            positions = [labels.index(label) for label in common_order]
            self.assertEqual(positions, sorted(positions), destination)

    def test_seasonal_comparisons_keep_conclusions_but_not_methodology(self):
        egypt_source, egypt_public = source_and_public(ROOT / "trips/egito.md")
        morocco_source, morocco_public = source_and_public(ROOT / "trips/marrocos.md")

        for phrase in ("Comparação de planejamento:", "Alternativa comparada:"):
            self.assertNotIn(phrase, egypt_public)
            self.assertIn(phrase, internal_content(egypt_source))
        self.assertIn("Manter fevereiro–março/2027 como período principal", egypt_public)

        self.assertNotIn("Comparação qualitativa de 11/12/2026:", morocco_public)
        self.assertIn(
            "Comparação qualitativa de 11/12/2026:",
            internal_content(morocco_source),
        )
        self.assertIn("Manter o outono de 2027 como período principal", morocco_public)

    def test_morocco_budget_sources_are_recorded_in_canonical_evidence(self):
        evidence = (ROOT / "data/trips/marrocos/evidence.yaml").read_text(encoding="utf-8")
        for url in (
            "kayak.com.br/voos/Recife-Guararapes-Intl-REC/Marrakech-Menara-RAK",
            "destination.ma/guides/riad-or-hotel-in-morocco",
            "budgetyourtrip.com/morocco/fez",
            "budgetyourtrip.com/morocco/rabat",
            "budgetyourtrip.com/morocco/casablanca",
            "doitinmorocco.com/where-to-eat/food-budget",
            "moroccopulsetravel.com/en/tours/marrakech-group-shared-sahara-5-days",
            "oncf-voyages.ma",
            "hellosafe.com.br/seguro-viagem/europa",
            "ecb.europa.eu/stats/policy_and_exchange_rates/euro_reference_exchange_rates",
            "wise.com/us/currency-converter/eur-to-mad-rate/history",
        ):
            self.assertIn(url, evidence)
        self.assertIn("observed_at: \"2026-12-30T00:00:00Z\"", evidence)


if __name__ == "__main__":
    unittest.main()
