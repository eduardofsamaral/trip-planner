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


def test_restaurant_cards_keep_practical_sections_separate_and_ordered():
    cards = [
        block
        for _, source in all_trip_sources()
        for block in include_blocks(source, "restaurant-card")
    ]
    assert cards, "Expected at least one RestaurantCard in trip sources"
    for card in cards:
        assert field_values(card, "detail1_title") == ["Oferta e menu"]
        assert field_values(card, "detail2_title") == ["Preços"]
        assert field_values(card, "detail3_title") == ["Funcionamento"]
        contact = field_values(card, "contact_title") or field_values(card, "where_title") or (
            ["Endereço e contato"] if field_values(card, "detail4_title") == ["Endereço e contato"] else []
        )
        assert contact == ["Endereço e contato"]
        payment = field_values(card, "detail5_title") or (
            field_values(card, "detail4_title") if field_values(card, "detail4_title") == ["Pagamento"] else []
        )
        assert payment == ["Pagamento"]
        assert (
            field_values(card, "detail6_title") == ["Fontes e canais"]
            or "sources_content=" in card
        )
    renderer = (ROOT / "_includes" / "trip" / "restaurant-card.html").read_text(encoding="utf-8")
    assert renderer.index("restaurant_contact_content") < renderer.index("include.detail4_title")
    assert renderer.index("include.detail4_title") < renderer.index("include.detail5_title")
    assert renderer.index("include.detail5_title") < renderer.index("include.detail6_title")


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


def test_visit_cards_share_the_same_logistics_subsection_title():
    cards = [
        block
        for _, source in all_trip_sources()
        for block in include_blocks(source, "visit-card")
    ]
    assert cards, "Expected at least one VisitCard in trip sources"
    for card in cards:
        titles = [
            title
            for slot in range(1, 9)
            for title in field_values(card, f"detail{slot}_title")
        ]
        assert titles == ["Percurso, alternativas e condições"]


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


def test_egypt_restaurants_do_not_merge_functioning_prices_and_payment():
    egypt = (TRIPS / "egito.md").read_text(encoding="utf-8")
    blocks = include_blocks(egypt, "restaurant-card")
    assert blocks
    for block in blocks:
        assert field_values(block, "detail2_title") == ["Preços"]
        assert field_values(block, "detail3_title") == ["Funcionamento"]
        assert field_values(block, "detail4_title") == ["Pagamento"]
    renderer = (ROOT / "_includes" / "trip" / "restaurant-card.html").read_text(encoding="utf-8")
    assert renderer.index("include.detail3_title") < renderer.index("restaurant_contact_title") < renderer.index("include.detail4_title")
    assert 'detail2_title="Funcionamento, preços e pagamento"' not in egypt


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
