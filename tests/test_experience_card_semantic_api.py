import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
ALLOWED_INDICATORS = {
    "duration",
    "opening_hours",
    "best_time",
    "admission",
    "access",
    "physical_effort",
}
INDICATOR_ORDER = [
    "duration",
    "opening_hours",
    "best_time",
    "admission",
    "access",
    "physical_effort",
]
DETAIL_FIELDS = {
    "observation_content",
    "experience_content",
    "access_cost_content",
    "opening_hours_content",
    "comfort_safety_content",
    "itinerary_fit_content",
}


def parse_indicator_capture(source: str, variable: str):
    match = re.search(
        r"{% capture " + re.escape(variable) + r" %}([\s\S]*?){% endcapture %}",
        source,
    )
    assert match, f"capture ausente: {variable}"
    records = []
    for raw_record in match.group(1).split("||"):
        raw_record = raw_record.strip()
        if not raw_record:
            continue
        fields = {}
        for raw_field in raw_record.split("|"):
            key, separator, value = raw_field.partition("=")
            assert separator, f"campo sem atribuição: {raw_field}"
            key = key.strip()
            value = value.strip()
            assert key in {"id", "value", "note", "icon", "state"}
            assert key not in fields, f"campo duplicado: {key}"
            fields[key] = value
        records.append(fields)
    return records


def test_experience_card_renderer_consumes_only_semantic_api():
    component = (ROOT / "_includes" / "trip" / "experience-card.html").read_text(encoding="utf-8")
    for field in DETAIL_FIELDS:
        assert field.removesuffix("_content") in component
    assert 'append: "_content"' in component
    assert "include.indicators" in component
    assert '"duration|opening_hours|best_time|admission|access|physical_effort"' in component
    assert "current_indicator_id == wanted_indicator_id" in component
    assert "include components/indicator.html" in component
    assert "current_indicator_state" not in component
    assert 'when "state"' not in component
    indicator = (ROOT / "_includes" / "components" / "indicator.html").read_text(encoding="utf-8")
    assert "include.state" not in indicator
    assert "Estado:" not in indicator
    assert "include[content_key]" in component
    assert "stat1_" not in component and "detail1_" not in component


def test_egypt_and_morocco_experience_cards_use_named_fields_and_collection_records():
    expected_counts = {"egito.md": 9, "marrocos.md": 17}
    for filename, expected_count in expected_counts.items():
        source = (ROOT / "trips" / filename).read_text(encoding="utf-8")
        cards = re.findall(r"{% include trip/experience-card\.html([\s\S]*?)%}", source)
        assert len(cards) == expected_count
        for card in cards:
            assert not re.search(r"\b(?:stat\d+_|detail\d+_)", card)
            indicators = re.search(r"\bindicators=(\w+)", card)
            assert indicators, "cada ExperienceCard precisa declarar a coleção indicators"
            records = parse_indicator_capture(source, indicators.group(1))
            ids = [record["id"] for record in records]
            assert ids and len(ids) == len(set(ids))
            assert set(ids) <= ALLOWED_INDICATORS
            assert ids == sorted(ids, key=INDICATOR_ORDER.index)
            for record in records:
                assert record.get("value"), f"indicador sem value: {record}"
            fields = {
                key
                for key in DETAIL_FIELDS
                if re.search(r"\b" + re.escape(key) + r"=", card)
            }
            assert fields
            assert not re.search(r"\bdetail\d+_(?:title|content)=", card)
