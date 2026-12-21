from pathlib import Path
import re


ROOT = Path(__file__).resolve().parents[1]
TRIPS = ROOT / "trips"


def include_blocks(source: str, include_name: str) -> list[str]:
    pattern = rf"{{% include trip/{re.escape(include_name)}\.html(?P<body>.*?)%}}"
    return [match.group("body") for match in re.finditer(pattern, source, re.S)]


def field_values(block: str, field: str) -> list[str]:
    return re.findall(rf'\b{re.escape(field)}\s*=\s*"([^"]*)"', block)


def all_trip_sources() -> list[tuple[Path, str]]:
    return [(path, path.read_text(encoding="utf-8")) for path in sorted(TRIPS.glob("*.md"))]


def test_food_cards_use_one_stable_subsection_vocabulary():
    cards = [
        block
        for _, source in all_trip_sources()
        for block in include_blocks(source, "food-card")
    ]
    assert cards, "Expected at least one FoodCard in trip sources"
    for card in cards:
        assert field_values(card, "detail1_title") == ["Composição"]
        assert field_values(card, "detail2_title") == ["Consumo e experiência"]
        assert field_values(card, "where_title") == ["Onde encontrar"]


def test_restaurant_cards_use_semantic_fields_and_fixed_order():
    cards = [
        block
        for _, source in all_trip_sources()
        for block in include_blocks(source, "restaurant-card")
    ]
    assert cards, "Expected at least one RestaurantCard in trip sources"
    semantic_fields = (
        "menu_content",
        "pricing_content",
        "opening_hours_content",
        "payment_content",
        "contact_content",
        "sources_content",
    )
    renderer = (ROOT / "_includes" / "trip" / "restaurant-card.html").read_text(encoding="utf-8")
    positions = [renderer.index(f"{{% if include.{field} %}}") for field in semantic_fields]
    assert positions == sorted(positions)
    for card in cards:
        for legacy in ("detail1_title", "detail2_title", "detail3_title", "detail4_title",
                       "detail5_title", "detail6_title", "detail1_content", "detail2_content",
                       "detail3_content", "detail4_content", "detail5_content", "detail6_content",
                       "where_title", "where_content", "contact_title"):
            assert not re.search(rf"\b{legacy}\s*=", card), legacy
        assert any(re.search(rf"\b{field}\s*=", card) for field in semantic_fields)
    for field, title in (
        ("menu_content", "Oferta e menu"),
        ("pricing_content", "Preços"),
        ("opening_hours_content", "Funcionamento"),
        ("payment_content", "Pagamento"),
        ("contact_content", "Endereço e contato"),
        ("sources_content", "Fontes e canais"),
    ):
        assert f'title="{title}"' in renderer


def test_experience_cards_use_canonical_titles_in_canonical_order():
    canonical = [
        "O que observar",
        "Percurso e experiências",
        "Acesso, ingressos e custo",
        "Horário de funcionamento",
        "Conforto e cuidados",
        "Como encaixar no roteiro",
    ]
    rank = {title: index for index, title in enumerate(canonical)}
    cards = [
        block
        for _, source in all_trip_sources()
        for block in include_blocks(source, "experience-card")
    ]
    assert cards, "Expected at least one ExperienceCard in trip sources"
    for card in cards:
        titles = [
            title
            for slot in range(1, 9)
            for title in field_values(card, f"detail{slot}_title")
        ]
        assert all(title in rank for title in titles), titles
        assert [rank[title] for title in titles] == sorted(rank[title] for title in titles)


def test_visit_cards_use_semantic_fields_and_transport_collections():
    cards = [
        block
        for _, source in all_trip_sources()
        for block in include_blocks(source, "visit-card")
    ]
    assert len(cards) == 5
    required = ("origin", "destination", "duration", "travel_mode", "summary", "transport_options")
    semantic = ("route_content", "alternatives_content", "operating_conditions_content",
                "precautions_content", "itinerary_fit_content")
    for card in cards:
        for field in required:
            assert re.search(rf"\\b{field}\\s*=", card), field
        assert not re.search(r"\\b(?:stat\\d+_|detail\\d+_|transport_content)\\s*=", card)
        assert any(re.search(rf"\\b{field}\\s*=", card) for field in semantic)


def test_region_and_stay_cards_enforce_their_fixed_subsection_titles():
    region = (ROOT / "_includes" / "trip" / "region-card.html").read_text(encoding="utf-8")
    stay = (ROOT / "_includes" / "trip" / "stay-card.html").read_text(encoding="utf-8")
    assert 'assign tradeoff_label = "Limitações e deslocamentos"' in region
    assert "region.tradeoff_label" not in region
    assert "Acesso e posição no roteiro" in region
    assert "Conveniência cotidiana" in region
    assert region.index("Limitações e deslocamentos") < region.index("Conveniência cotidiana")
    assert "Preço e datas" in stay
    assert "Quarto e privacidade" in stay


def test_egypt_restaurants_keep_semantic_operational_fields_separate():
    egypt = (TRIPS / "egito.md").read_text(encoding="utf-8")
    blocks = include_blocks(egypt, "restaurant-card")
    assert blocks
    for block in blocks:
        assert field_values(block, "pricing_content")
        assert field_values(block, "opening_hours_content")
        assert field_values(block, "payment_content")
        assert field_values(block, "contact_content")
        for legacy in ("detail1_title", "detail2_title", "detail3_title", "detail4_title",
                       "detail1_content", "detail2_content", "detail3_content", "detail4_content",
                       "where_title", "where_content"):
            assert not re.search(rf"\b{legacy}\s*=", block), legacy
    renderer = (ROOT / "_includes" / "trip" / "restaurant-card.html").read_text(encoding="utf-8")
    assert renderer.index('title="Preços"') < renderer.index('title="Funcionamento"')
    assert renderer.index('title="Funcionamento"') < renderer.index('title="Pagamento"')
    assert renderer.index('title="Pagamento"') < renderer.index('title="Endereço e contato"')


def test_legacy_food_and_visit_subsection_names_are_not_used_as_titles():
    forbidden = (
        'detail1_title="O que leva"',
        'detail2_title="Como pedir"',
        'detail2_title="Experiência respeitosa"',
        'detail1_title="Antes de contratar"',
        'detail1_title="Pontos de atenção"',
        'detail1_title="Percurso, duração e ingressos"',
        'detail1_title="Percurso, alternativas e duração"',
    )
    for path, source in all_trip_sources():
        for legacy in forbidden:
            assert legacy not in source, f"{path}: {legacy}"
