import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
TRIPS = ROOT / "trips"
VALID_MODES = {
    "private_driver", "private_transfer", "shared_excursion", "organized_excursion",
    "taxi_or_app", "public_transport", "bus", "train", "cruise", "air", "overnight", "other",
}
VALID_STATUSES = {
    "preferred", "reference", "alternative", "conditional", "not_recommended",
    "not_approved", "unconfirmed",
}
DETAIL_FIELDS = {
    "route_content", "alternatives_content", "operating_conditions_content",
    "precautions_content", "itinerary_fit_content",
}


def capture_records(source: str, name: str):
    match = re.search(
        r"{% capture " + re.escape(name) + r" %}([\s\S]*?){% endcapture %}",
        source,
    )
    assert match, f"capture ausente: {name}"
    rows = []
    for raw_row in match.group(1).split("||"):
        raw_row = raw_row.strip()
        if not raw_row:
            continue
        record = {}
        for raw_field in raw_row.split("|"):
            key, sep, value = raw_field.partition("=")
            assert sep, f"campo malformado: {raw_field}"
            assert key.strip() not in record
            record[key.strip()] = value.strip()
        rows.append(record)
    return rows


def test_visit_card_renderer_uses_named_semantic_sections_and_transport_collection():
    template = (ROOT / "_includes" / "trip" / "visit-card.html").read_text(encoding="utf-8")
    for field in DETAIL_FIELDS:
        assert field.removesuffix("_content") in template
    assert 'include.transport_options' in template
    assert 'class="transport-comparison"' in template
    assert 'class="transport-card"' not in template
    assert 'data-recommendation="{{ option_status | escape }}"' in template
    assert 'transport-option__tag--{{ option_status | escape }}' in template
    assert 'if option_cost != blank' in template
    assert 'if option_comfort != blank' in template
    assert 'if option_frequency != blank' in template
    assert 'if option_connection_risk != blank' in template
    assert 'transport-card__sources' not in template
    assert 'include.origin' in template
    assert 'include.destination' in template
    assert 'include.duration' in template
    assert 'include.travel_mode' in template
    assert 'include.transport_content' not in template
    assert '<h4>{{ include.route | default: include.title | escape }}</h4>' in template
    assert '<h5>{{ include.route | default: include.title | escape }}</h5>' not in template
    assert 'detail1_' not in template and 'stat1_' not in template


def test_dom_validator_checks_transport_heading_level_by_component_context():
    validator = (ROOT / "scripts" / "validate_trip_dom.py").read_text(encoding="utf-8")
    assert 'inside_visit_card = any(has_class(parent, "visit-card") for parent in ancestors(card))' in validator
    assert 'expected_level = "h4" if inside_visit_card else "h5"' in validator


def test_all_visit_cards_use_semantic_arguments_and_preserve_structured_transport_options():
    expected = {"egito.md": 4, "marrocos.md": 1}
    total_options = 0
    for filename, count in expected.items():
        source = (TRIPS / filename).read_text(encoding="utf-8")
        cards = re.findall(r"{% include trip/visit-card\.html([\s\S]*?)%}", source)
        assert len(cards) == count
        for card in cards:
            assert not re.search(r"\b(?:stat\d+_|detail\d+_|transport_content)\s*=", card)
            required = ("origin", "destination", "duration", "travel_mode", "summary", "transport_options")
            for field in required:
                assert re.search(r"\b" + field + r"\s*=", card), field
            variable = re.search(r"\btransport_options=(\w+)", card).group(1)
            records = capture_records(source, variable)
            assert records
            total_options += len(records)
            for record in records:
                assert {"id", "mode", "title", "status", "label", "notes"} <= set(record)
                assert record["mode"] in VALID_MODES
                assert record["status"] in VALID_STATUSES
                assert record["title"] and record["notes"]
                assert not any("|" in value or "||" in value for value in record.values())
    assert total_options == 20
