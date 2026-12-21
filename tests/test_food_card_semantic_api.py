import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
TRIPS = ROOT / "trips"
DETAIL_ORDER = [
    "composition",
    "experience",
    "consumption",
    "where_to_find",
    "sources",
]
METADATA_ORDER = [
    "profile",
    "consumption_moment",
    "experience_context",
    "destination_context",
]
ALLOWED_METADATA = set(METADATA_ORDER)


def parse_capture(source: str, name: str) -> str:
    match = re.search(
        r"{% capture " + re.escape(name) + r" %}([\s\S]*?){% endcapture %}",
        source,
    )
    assert match, f"capture ausente: {name}"
    return match.group(1).strip()


def parse_metadata(source: str, name: str):
    rows = []
    for raw_row in parse_capture(source, name).split("||"):
        raw_row = raw_row.strip()
        if not raw_row:
            continue
        record = {}
        for raw_field in raw_row.split("|"):
            key, separator, value = raw_field.partition("=")
            assert separator, f"metadado malformado: {raw_field}"
            key = key.strip()
            assert key in {"id", "value", "icon"}
            assert key not in record
            record[key] = value.strip()
        assert record.get("id") in ALLOWED_METADATA
        assert record.get("value")
        rows.append(record)
    return rows


def test_food_card_renderer_uses_only_semantic_metadata_and_subsections():
    renderer = (ROOT / "_includes" / "trip" / "food-card.html").read_text(encoding="utf-8")
    for field in DETAIL_ORDER:
        assert f'when "{field}"' in renderer
    assert "include.metadata" in renderer
    assert "include.fact1_" not in renderer
    assert "include.detail1_" not in renderer
    assert "include.where_content" not in renderer
    assert "include.sources_content" in renderer
    assert "include components/chip.html" in renderer
    assert "include components/indicator.html" not in renderer
    caution = renderer.index('if include.caution')
    disclosure = renderer.index('<details class="food-card__more">')
    assert caution < disclosure, "alertas alimentares devem vir antes do disclosure"


def test_normative_contract_defines_the_metadata_collection():
    contract = (ROOT / "docs" / "Contratos_Semanticos_Componentes.md").read_text(encoding="utf-8")
    assert "**Versão:** 1.2" in contract
    assert "A coleção obrigatória `metadata` contém três registros nomeados" in contract
    assert "Exatamente um entre `id=consumption_moment`" in contract
    assert "`sources_content`" in contract


def test_food_card_renderer_restricts_heading_levels_and_omits_blank_optional_content():
    renderer = (ROOT / "_includes" / "trip" / "food-card.html").read_text(encoding="utf-8")
    assert '{%- assign heading_level = 5 -%}' in renderer
    assert '{%- case include.heading_level -%}' in renderer
    assert '{%- when 4 or "4" -%}{%- assign heading_level = 4 -%}{%- assign detail_title_tag = "h5" -%}' in renderer
    assert '{%- when 5 or "5" -%}{%- assign heading_level = 5 -%}{%- assign detail_title_tag = "h6" -%}' in renderer
    assert 'if include[food_content_key] != blank' in renderer
    assert 'if food_detail_content != blank' in renderer
    assert 'if include.caution != blank' in renderer


def test_eight_food_cards_use_named_fields_without_positional_arguments():
    expected = {"egito.md": 6, "marrocos.md": 2}
    for filename, expected_count in expected.items():
        source = (TRIPS / filename).read_text(encoding="utf-8")
        cards = re.findall(r"{% include trip/food-card\.html([\s\S]*?)%}", source)
        assert len(cards) == expected_count
        for card in cards:
            assert not re.search(
                r"\b(?:fact\d+_|detail\d+_|where_title|where_content|links_html|type)\s*=",
                card,
            )
            metadata = re.search(r"\bmetadata=(food_[A-Za-z0-9_]+_metadata)", card)
            assert metadata, "FoodCard deve declarar metadata"
            records = parse_metadata(source, metadata.group(1))
            ids = [record["id"] for record in records]
            assert len(ids) == len(set(ids))
            assert ids == sorted(ids, key=METADATA_ORDER.index)
            assert "profile" in ids and "destination_context" in ids
            assert ("consumption_moment" in ids) != ("experience_context" in ids)
            assert re.search(r"\bcomposition_content=", card)
            assert re.search(r"\bwhere_to_find_content=", card)
            for field in ("experience_content", "consumption_content", "sources_content"):
                if re.search(r"\b" + field + r"=", card):
                    variable = re.search(r"\b" + field + r"=(food_[A-Za-z0-9_]+)", card).group(1)
                    assert parse_capture(source, variable)
            for record in records:
                if record["id"] == "consumption_moment":
                    assert record.get("icon") == "/assets/icons/meal-time.svg"


def test_where_to_find_and_sources_are_distinct_and_original_source_urls_survive():
    expected_urls = {
        "https://www.egyptarch.gov.eg/sites/default/files/pdf/Books/Culture%20Shock_Egypt.pdf",
        "https://prod.lsa.umich.edu/content/dam/kelsey-assets/kelsey-images/education/educational-resources/recipes/recipe_egypt_ful-medames.pdf",
        "https://www.unido.org/sites/default/files/files/2020-08/Inventorying_of_Egypian_Terroir_Food_Products.pdf",
        "https://www.theluxorguide.com/city/luxor/articles/the-sugar-and-spice-trail-through-luxor-s-home-kitchens",
        "https://www.visitmorocco.com/en/travel-info/food-drinks",
    }
    all_sources = "\n".join(
        path.read_text(encoding="utf-8")
        for path in (TRIPS / "egito.md", TRIPS / "marrocos.md")
    )
    for url in expected_urls:
        assert url in all_sources
    assert re.search(r"\bwhere_to_find_content=food_[A-Za-z0-9_]+_where\b", all_sources)
    assert re.search(r"\bsources_content=food_[A-Za-z0-9_]+_sources\b", all_sources)


def test_food_alerts_remain_visible_outside_the_disclosure():
    renderer = (ROOT / "_includes" / "trip" / "food-card.html").read_text(encoding="utf-8")
    caution_index = renderer.index('if include.caution')
    disclosure_index = renderer.index('<details class="food-card__more">')
    assert caution_index < disclosure_index
    for filename in ("egito.md", "marrocos.md"):
        source = (TRIPS / filename).read_text(encoding="utf-8")
        cards = re.findall(r"{% include trip/food-card\.html([\s\S]*?)%}", source)
        for card in cards:
            if re.search(r'\bcaution=', card):
                assert re.search(r'\bcaution_label=', card)
