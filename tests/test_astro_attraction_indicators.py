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

def test_attraction_layout_obeys_one_or_two_indicator_width_contract():
    assert ".experience-card__stats:has(> .atlas-indicator:only-child)" in ATTRACTION_CSS
    assert ".experience-card__stats:has(> .atlas-indicator:nth-child(2):last-child)" in ATTRACTION_CSS
    assert "grid-template-columns: repeat(4, minmax(0, 1fr));" in ATTRACTION_CSS
    assert "grid-template-columns: repeat(2, minmax(0, 1fr));" in ATTRACTION_CSS
    assert "grid-template-columns: 1fr;" in ATTRACTION_CSS
    assert ATTRACTION_CSS.count(".experience-card__stats {") == 3
    assert ".experience-card__stats {" not in SHARED_CSS

def test_attraction_indicators_follow_semantic_order_and_omit_incomplete_values():
    for identifier in ("duration", "opening_hours", "best_time", "admission"):
        assert f'id: "{identifier}"' in ATTRACTION
    assert 'label: "Duração estimada"' in ATTRACTION
    assert 'label: "Funcionamento"' in ATTRACTION
    assert 'label: "Quando visitar"' in ATTRACTION
    assert 'label: "Ingresso"' in ATTRACTION
    assert ATTRACTION.index('id: "duration"') < ATTRACTION.index('id: "opening_hours"') < ATTRACTION.index('id: "best_time"') < ATTRACTION.index('id: "admission"')
    assert "const durationValue = formatDuration(duration);" in ATTRACTION
    assert "...(durationValue" in ATTRACTION
    assert "...(hours?.value" in ATTRACTION
    assert "...(bestVisitWindow" in ATTRACTION
    assert "formatPriceAmount(budget).length > 0" in ATTRACTION
    assert 'value: "Consultar horário"' not in ATTRACTION
    assert 'value: "Consultar valor"' not in ATTRACTION
    assert 'return "";' in ATTRACTION

def test_morocco_admission_prices_resolve_through_budget_item_place_relations():
    assert "const itemPlaceRefs = Array.isArray(item.subject_refs)" in ATTRACTION
    assert "const relatedPlaceCosts = budgetItems.filter" in ATTRACTION
    assert "budget.category === " + '"attraction_admission"' in ATTRACTION
    assert "budget.related_entity" in ATTRACTION
    assert "reference.id === relatedEntity.id" in ATTRACTION
    assert "const referencedCosts = explicitCosts.length > 0 ? explicitCosts : relatedPlaceCosts;" in ATTRACTION

def test_indicator_icons_are_decorative_and_have_fixed_size():
    assert '<img class="atlas-indicator__icon" src={icon} alt="" aria-hidden="true"' in INDICATOR
    assert "width: 1.75rem;" in INDICATOR_CSS and "height: 1.75rem;" in INDICATOR_CSS
    assert "overflow-wrap: break-word;" in INDICATOR_CSS

def test_indicator_collection_is_omitted_when_no_useful_values_exist():
    assert "indicators.length > 0" in ATTRACTION
    assert "indicators.map((indicator)" in ATTRACTION
    assert "return undefined;" in ATTRACTION
    assert "...(durationValue" in ATTRACTION and "...(hours?.value" in ATTRACTION
    assert "...(bestVisitWindow" in ATTRACTION and "...(primaryCost" in ATTRACTION
