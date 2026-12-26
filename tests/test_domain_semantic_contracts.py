import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]


def test_day_trip_overview_uses_only_explicit_semantic_states():
    component = (ROOT / "_includes/trip/day-trip-overview.html").read_text(encoding="utf-8")
    assert "item.status_state" in component
    assert not re.search(r"item\.status(?!_state)", component)
    for state, label in (
        ("primary", "Roteiro principal"),
        ("optional", "Extensão opcional"),
        ("suggestion", "Sugestão"),
    ):
        assert f'when "{state}"' in component
        assert label in component


def test_pilot_day_trip_summaries_declare_only_controlled_states():
    allowed = {"primary", "optional", "suggestion"}
    for name in ("egito.md", "marrocos.md"):
        content = (ROOT / "trips" / name).read_text(encoding="utf-8")
        block = content.split("day_trip_summaries:", 1)[1].split("\nbases:", 1)[0]
        states = re.findall(r'^\s+status_state:\s*"([^"]+)"', block, re.M)
        assert states, f"{name}: nenhum status_state encontrado"
        assert set(states) <= allowed
        assert not re.search(r'^\s+status:', block, re.M), f"{name}: status textual legado"


def test_stay_research_fields_are_not_claimed_as_controlled_enums_without_real_data():
    trips = list((ROOT / "trips").glob("*.md"))
    occurrences = {key: [] for key in ("evidence_state", "quote_state", "eligibility_state")}
    for path in trips:
        content = path.read_text(encoding="utf-8")
        for key in occurrences:
            if re.search(rf"^\s*{key}:", content, re.M):
                occurrences[key].append(path.name)
    assert all(not paths for paths in occurrences.values()), occurrences
    contract = (ROOT / "docs/Contratos_Semanticos_Componentes.md").read_text(encoding="utf-8")
    assert "ainda sem enum canônico validado" in contract
    assert "não há literais reais para inventariar ou normalizar" in contract


def test_visa_card_uses_requirement_state_and_does_not_model_personal_application():
    template = (ROOT / "_includes/trip/visa-card.html").read_text(encoding="utf-8")
    contract = (ROOT / "docs/Contratos_Semanticos_Componentes.md").read_text(encoding="utf-8")
    assert "visa.requirement_state" in template
    assert "visa.status_state" not in template
    for state in ("required", "exempt", "conditional", "unconfirmed"):
        assert f'when "{state}"' in template
    assert "Não representa solicitação, emissão, aprovação ou posse de visto" in contract
