from pathlib import Path


def test_stay_card_matches_compact_restaurant_layout():
    template = Path("_includes/trip/stay-card.html").read_text(encoding="utf-8")
    styles = Path("assets/main.scss").read_text(encoding="utf-8")
    chip = Path("_includes/components/chip.html").read_text(encoding="utf-8")
    fallback = Path("assets/images/hotel-placeholder.webp")

    assert "hotel-placeholder.webp" in template
    assert 'alt="" aria-hidden="true" loading="lazy"' in template
    assert 'class="stay-card__icon"' not in template
    assert "stay.status" not in template
    assert '<span class="stay-card__priority">{{ priority_label }}</span>' in template
    assert 'class="stay-card__status"' not in template
    assert template.index('class="stay-card__fit"') < template.index('class="stay-card__indicators"')
    assert template.index('class="stay-card__indicators"') < template.index('<details class="stay-card__more">')
    assert template.count("include components/chip.html") == 3
    assert 'variant="chip"' not in template
    assert ".stay-card__photo { width: 100%; max-width: 400px; aspect-ratio: 13 / 8;" in styles
    assert ".stay-card__indicators .stay-card__chip" in styles
    assert ".stay-card__status" not in styles
    assert 'include.variant == "chip"' not in Path("_includes/components/indicator.html").read_text(encoding="utf-8")
    assert "atlas-chip__value" in chip

    # O fallback aprovado é uma imagem WebP, não uma ilustração SVG.
    assert fallback.is_file()
    assert fallback.stat().st_size > 0
    assert "hotel-placeholder.svg" not in template


def test_stay_card_preserves_optional_evidence_and_source_fields():
    template = Path("_includes/trip/stay-card.html").read_text(encoding="utf-8")

    for field in (
        "stay.rating", "stay.review_count", "stay.rating_source", "stay.rating_date",
        "stay.fit", "stay.price_note", "stay.location_note", "stay.room_note",
        "stay.price", "stay.privacy", "stay.conditions", "stay.details",
        "stay.official_url", "stay.booking_url", "stay.url",
    ):
        assert field in template


def test_stay_card_exposes_independent_semantic_research_states():
    template = Path("_includes/trip/stay-card.html").read_text(encoding="utf-8")
    for field in ("evidence_state", "quote_state", "eligibility_state", "evidence_note", "quote_note", "eligibility_note", "research_note"):
        assert f"stay.{field}" in template
    assert "dt>Evidência</dt>" in template
    assert "dt>Cotação</dt>" in template
    assert "dt>Adequação</dt>" in template
    assert "dt>Observação de pesquisa</dt>" in template
    assert "stay.status" not in template
    assert "stay-card__research" in template
    assert 'assign priority_label = "Excluída da comparação"' in template
    assert 'assign priority_label = "Não elegível"' not in template


def test_egypt_stay_cards_preserve_legacy_status_as_research_note():
    source = (Path("trips") / "egito.md").read_text(encoding="utf-8")
    blocks = [line for line in source.splitlines() if "{% include trip/stay-card.html" in line]
    assert len(blocks) == 10
    for block in blocks:
        assert any(f'priority="{value}"' in block for value in ("recommended", "alternative", "reference", "excluded"))
        assert 'research_note="' in block
        assert " status=" not in block


def test_stay_card_uses_explicit_priority_vocabulary_without_legacy_fallback():
    template = Path("_includes/trip/stay-card.html").read_text(encoding="utf-8")

    assert "stay.priority | default:" not in template
    assert 'when "recommended"' in template and 'assign priority_label = "Recomendada"' in template
    assert 'when "alternative"' in template and 'assign priority_label = "Alternativa"' in template
    assert 'when "less_suitable"' in template and 'assign priority_label = "Menos vantajosa"' in template
    assert 'when "reference"' in template and 'assign priority_label = "Referência de mercado"' in template
    assert 'when "excluded"' in template and 'assign priority_label = "Excluída da comparação"' in template
    assert "Candidato em avaliação" not in template
    assert "Prioridade de pesquisa" not in template
    assert 'stay-card--{{ priority | default: "unclassified" | escape }}' in template


def test_stay_card_priority_surface_is_limited_to_recommended_state():
    styles = Path("assets/main.scss").read_text(encoding="utf-8")
    assert ".stay-card--recommended {" in styles
    assert ".stay-card--primary {" not in styles
