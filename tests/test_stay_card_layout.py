from pathlib import Path


def test_stay_card_matches_compact_restaurant_layout():
    template = Path("_includes/trip/stay-card.html").read_text(encoding="utf-8")
    styles = Path("assets/main.scss").read_text(encoding="utf-8")
    indicator = Path("_includes/trip/indicator.html").read_text(encoding="utf-8")
    fallback = Path("assets/images/hotel-placeholder.svg").read_text(encoding="utf-8")

    assert "hotel-placeholder.svg" in template
    assert 'alt="" aria-hidden="true" loading="lazy"' in template
    assert 'class="stay-card__icon"' not in template
    assert template.index('class="stay-card__fit"') < template.index('class="stay-card__indicators"')
    assert template.index('class="stay-card__indicators"') < template.index("</div>\n    </div>\n  </div>\n  <dl class=\"stay-card__facts\"")
    assert template.count("include trip/indicator.html") == 3
    assert 'variant="chip"' in template
    assert ".stay-card__photo { width: 100%; max-width: 400px; aspect-ratio: 13 / 8;" in styles
    assert ".stay-card__indicators .atlas-indicator--chip" in styles
    assert 'include.variant == "chip"' in indicator
    assert 'class="atlas-indicator atlas-indicator--chip"' in indicator

    # O fallback representa o interior de um quarto, não a fachada do edifício.
    assert 'viewBox="0 0 800 480"' in fallback
    for element in ('id="headboard"', 'id="bed"', 'id="pillows"', 'id="nightstand"', 'id="lamp"'):
        assert element in fallback
    assert "hotel-placeholder.webp" not in fallback
    assert "<text" not in fallback


def test_stay_card_preserves_optional_evidence_and_source_fields():
    template = Path("_includes/trip/stay-card.html").read_text(encoding="utf-8")

    for field in (
        "stay.rating", "stay.review_count", "stay.rating_source", "stay.rating_date",
        "stay.fit", "stay.price_note", "stay.location_note", "stay.room_note",
        "stay.price", "stay.privacy", "stay.conditions", "stay.details",
        "stay.official_url", "stay.booking_url", "stay.url",
    ):
        assert field in template
