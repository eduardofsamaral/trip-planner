from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
ATTRACTION = (ROOT / "apps/astro-preview/src/components/Attraction/Attraction.astro").read_text(encoding="utf-8")
INDICATOR = (ROOT / "apps/astro-preview/src/components/Indicator/Indicator.astro").read_text(encoding="utf-8")
INDICATOR_CSS = (ROOT / "apps/astro-preview/src/components/Indicator/Indicator.css").read_text(encoding="utf-8")
ATTRACTION_CSS = (ROOT / "apps/astro-preview/src/components/Attraction/Attraction.css").read_text(encoding="utf-8")
SHARED_CSS = (ROOT / "apps/astro-preview/src/styles/editorial-contracts.css").read_text(encoding="utf-8")


def test_indicator_is_a_reusable_astro_component_with_a_typed_presentation_api():
    assert 'import Indicator from "../Indicator/Indicator.astro";' in ATTRACTION
    assert "interface Props" in INDICATOR
    assert "label: string;" in INDICATOR
    assert "value: string | number;" in INDICATOR
    assert "icon?: string;" in INDICATOR
    assert "note?: string;" in INDICATOR
    assert 'import "./Indicator.css";' in INDICATOR


def test_attraction_delegates_indicator_markup_to_the_shared_component():
    assert "<Indicator" in ATTRACTION
    assert 'testId="attraction-indicator"' in ATTRACTION
    assert 'class="atlas-indicator"' not in ATTRACTION
    assert 'class="atlas-indicator__content"' not in ATTRACTION
    assert 'class="atlas-indicator__label"' not in ATTRACTION
    assert "indicator={indicator.id}" in ATTRACTION


def test_indicator_owns_its_structure_accessibility_and_visual_styles():
    for class_name in (
        "atlas-indicator",
        "atlas-indicator__content",
        "atlas-indicator__label",
        "atlas-indicator__value",
        "atlas-indicator__note",
        "atlas-indicator__icon",
    ):
        assert class_name in INDICATOR
        assert f".{class_name} {{" in INDICATOR_CSS
    assert 'role="group"' in INDICATOR
    assert "aria-label={accessibleLabel}" in INDICATOR


def test_indicator_styles_are_not_duplicated_in_global_editorial_contracts():
    assert ".atlas-indicator {" not in SHARED_CSS
    assert ".atlas-indicator__content {" not in SHARED_CSS
    assert ".atlas-indicator__label {" not in SHARED_CSS
    assert ".atlas-indicator__value {" not in SHARED_CSS
    assert ".atlas-indicator__note {" not in SHARED_CSS
    assert ".atlas-indicator__icon {" not in SHARED_CSS


def test_attraction_collection_layout_remains_owned_by_attraction():
    assert ".experience-card__stats {" in ATTRACTION_CSS
    assert ".experience-card__stats:has(> .atlas-indicator:only-child) {" in ATTRACTION_CSS
    assert ".experience-card__stats:has(> .atlas-indicator:nth-child(2):last-child) {" in ATTRACTION_CSS
    assert "grid-template-columns: minmax(0, 1fr);" in ATTRACTION_CSS
    assert "grid-template-columns: repeat(2, minmax(0, 1fr));" in ATTRACTION_CSS
    assert "grid-template-columns: 1fr;" in ATTRACTION_CSS
    assert "grid-template-columns: repeat(4, minmax(0, 1fr));" not in ATTRACTION_CSS
    assert ATTRACTION_CSS.count(".experience-card__stats {") == 4
    assert ".experience-card__stats {" not in SHARED_CSS



def test_attraction_indicators_use_short_editorial_summaries_and_existing_site_icons():
    assert 'label: "Funcionamento"' in ATTRACTION
    assert 'label: "Ingresso"' in ATTRACTION
    assert 'label: "Duração estimada"' in ATTRACTION
    assert 'label: "Quando visitar"' in ATTRACTION
    assert ATTRACTION.index('id: "duration"') < ATTRACTION.index('id: "opening_hours"') < ATTRACTION.index('id: "best_time"') < ATTRACTION.index('id: "admission"')
    assert 'value: "Consultar horário"' not in ATTRACTION
    assert 'value: "Consultar valor"' not in ATTRACTION
    assert '"/trip-planner/assets/icons/timer.svg"' in ATTRACTION
    assert '"/trip-planner/assets/icons/clock.svg"' in ATTRACTION
    assert '"/trip-planner/assets/icons/ticket.svg"' in ATTRACTION
    assert "sections.opening_hours" in ATTRACTION
    assert "summarizeOpeningHours" in ATTRACTION
    assert 'label: budget.label' not in ATTRACTION
    assert 'icon: "◷"' not in ATTRACTION
    assert 'icon: "¤"' not in ATTRACTION


def test_indicator_renders_site_icon_assets_as_decorative_images():
    assert '<img class="atlas-indicator__icon" src={icon} alt="" aria-hidden="true"' in INDICATOR
    assert 'const accessibleLabel = `${label}: ${value}${note ? `. ${note}` : ""}`;' in INDICATOR
    assert "width: 1.75rem;" in INDICATOR_CSS
    assert "height: 1.75rem;" in INDICATOR_CSS
    assert "overflow-wrap: break-word;" in INDICATOR_CSS

def test_morocco_admission_prices_resolve_through_budget_item_place_relations():
    assert "const itemPlaceRefs = Array.isArray(item.subject_refs)" in ATTRACTION
    assert "const relatedPlaceCosts = budgetItems.filter" in ATTRACTION
    assert 'budget.category === "attraction_admission"' in ATTRACTION
    assert "budget.related_entity" in ATTRACTION
    assert "reference.id === relatedEntity.id" in ATTRACTION
    assert "const referencedCosts = explicitCosts.length > 0 ? explicitCosts : relatedPlaceCosts;" in ATTRACTION

def test_incomplete_indicator_values_are_omitted_instead_of_placeholder_text():
    assert 'value: "Consultar horário"' not in ATTRACTION
    assert 'return "Consultar valor";' not in ATTRACTION
    assert "...(durationValue" in ATTRACTION
    assert "...(hours?.value" in ATTRACTION
    assert "...(bestVisitWindow" in ATTRACTION
    assert "...(primaryCost" in ATTRACTION
    assert "indicators.length > 0" in ATTRACTION
