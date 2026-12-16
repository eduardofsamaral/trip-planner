from pathlib import Path
import re


def test_egypt_hotel_evidence_inventories_are_preserved_in_disclosures():
    content = Path("trips/egito.md").read_text(encoding="utf-8")

    inventories = re.findall(
        r'\*\*Propriedades pesquisadas — inventário de evidências\*\*'
        r'(.*?)\*\*Síntese visual — prioridade de pesquisa e alternativas:\*\*',
        content,
        flags=re.DOTALL,
    )

    assert len(inventories) == 3

    for inventory in inventories:
        assert '<details class="stay-evidence" markdown="1">' in inventory
        assert "<summary>Abrir inventário completo de evidências e pendências</summary>" in inventory
        assert "| Propriedade | Região/endereço | Evidência atual localizada | Adequação e pendências |" in inventory
        assert "</details>" in inventory
        assert inventory.count("| **") >= 3


def test_hotel_evidence_disclosures_do_not_change_trip_decisions():
    content = Path("trips/egito.md").read_text(encoding="utf-8")

    assert "13 noites" in content
    assert "16 dias porta a porta" in content
    assert "Cairo/Gizé → Aswan → Luxor → Cairo" in content
    assert "Nenhuma propriedade está aprovada ou reservada." in content
