from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
ATTRACTION = (ROOT / "apps/astro-preview/src/components/Attraction/Attraction.astro").read_text(encoding="utf-8")
INDICATOR = (ROOT / "apps/astro-preview/src/components/Indicator/Indicator.astro").read_text(encoding="utf-8")
INDICATOR_CSS = (ROOT / "apps/astro-preview/src/components/Indicator/Indicator.css").read_text(encoding="utf-8")
ATTRACTION_CSS = (ROOT / "apps/astro-preview/src/components/Attraction/Attraction.css").read_text(encoding="utf-8")
SHARED_CSS = (ROOT / "apps/astro-preview/src/styles/editorial-contracts.css").read_text(encoding="utf-8")

def test_indicator_is_reusable_and_typed():
    assert 'import Indicator from "../Indicator/Indicator.astro";' in ATTRACTION
    assert "label: string;" in INDICATOR and "value: string | number;" in INDICATOR
    assert "icon?: string;" in INDICATOR and "note?: string;" in INDICATOR
    assert 'import "./Indicator.css";' in INDICATOR

def test_attraction_delegates_markup_and_uses_semantic_indicator_ids():
    assert "<Indicator" in ATTRACTION
    assert "indicator={indicator.id}" in ATTRACTION
    assert 'testId="attraction-indicator"' in ATTRACTION
    assert 'class="atlas-indicator"' not in ATTRACTION

def test_indicator_owns_accessible_structure_and_visual_styles():
    for name in ("atlas-indicator", "atlas-indicator__content", "atlas-indicator__label", "atlas-indicator__value", "atlas-indicator__note", "atlas-indicator__icon"):
        assert name in INDICATOR and f".{name} {{" in INDICATOR_CSS
    assert 'role="group"' in INDICATOR and "aria-label={accessibleLabel}" in INDICATOR

def test_indicator_styles_are_not_duplicated_globally():
    for selector in (".atlas-indicator {", ".atlas-indicator__content {", ".atlas-indicator__label {", ".atlas-indicator__value {", ".atlas-indicator__note {", ".atlas-indicator__icon {"):
        assert selector not in SHARED_CSS

def test_attraction_collection_layout_is_consistent_and_responsive():
    assert ATTRACTION_CSS.count(".experience-card__stats {") == 3
    assert "grid-template-columns: repeat(3, minmax(0, 1fr));" in ATTRACTION_CSS
    assert "grid-template-columns: repeat(2, minmax(0, 1fr));" in ATTRACTION_CSS
    assert "grid-template-columns: 1fr;" in ATTRACTION_CSS
    assert ".experience-card__stats > .atlas-indicator:only-child" in ATTRACTION_CSS
    assert ":has(> .atlas-indicator:nth-child(2):last-child)" not in ATTRACTION_CSS
    assert ".experience-card__stats {" not in SHARED_CSS

def test_attraction_indicators_use_contract_ids_and_omit_empty_values():
    for identifier in ("duration", "opening_hours", "admission"):
        assert f'id: "{identifier}"' in ATTRACTION
    assert 'label: "Funcionamento"' in ATTRACTION
    assert 'label: "Duração estimada"' in ATTRACTION and 'label: "Ingresso"' in ATTRACTION
    assert "const durationValue = formatDuration(duration);" in ATTRACTION
    assert "...(durationValue ?" in ATTRACTION and "...(hours?.value ?" in ATTRACTION
    assert "formatPriceAmount(budget).length > 0" in ATTRACTION
    assert '" /trip-planner/assets/icons/clock.svg"' not in ATTRACTION
    assert '"/trip-planner/assets/icons/timer.svg"' in ATTRACTION
    assert '"/trip-planner/assets/icons/clock.svg"' in ATTRACTION
    assert '"/trip-planner/assets/icons/ticket.svg"' in ATTRACTION

def test_indicator_icons_are_decorative_and_have_fixed_size():
    assert '<img class="atlas-indicator__icon" src={icon} alt="" aria-hidden="true"' in INDICATOR
    assert "width: 1.75rem;" in INDICATOR_CSS and "height: 1.75rem;" in INDICATOR_CSS
    assert "overflow-wrap: break-word;" in INDICATOR_CSS

def test_collection_handles_zero_one_two_and_three_items_without_empty_shells():
    assert "indicators.length > 0" in ATTRACTION
    assert "indicators.map((indicator)" in ATTRACTION
    assert "grid-template-columns: repeat(3, minmax(0, 1fr));" in ATTRACTION_CSS
    assert "grid-template-columns: repeat(2, minmax(0, 1fr));" in ATTRACTION_CSS
    assert "grid-template-columns: 1fr;" in ATTRACTION_CSS
