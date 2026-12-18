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
    assert template.index('class="stay-card__indicators"') < template.index("</div>\n    </div>\n  </div>\n  <dl class=\"stay-card__facts\"")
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
