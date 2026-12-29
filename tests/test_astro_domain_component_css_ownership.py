from pathlib import Path
import unittest


ROOT = Path(__file__).resolve().parents[1]
ASTRO = ROOT / "apps/astro-preview/src"
EDITORIAL_CSS = (ASTRO / "styles/editorial-contracts.css").read_text(encoding="utf-8")
GLOBAL_CSS = (ASTRO / "styles/global.css").read_text(encoding="utf-8")
ATTRACTION = (ASTRO / "components/Attraction/Attraction.astro").read_text(encoding="utf-8")
ATTRACTION_CSS = (ASTRO / "components/Attraction/Attraction.css").read_text(encoding="utf-8")
LEGACY_SCSS = (ROOT / "assets/main.scss").read_text(encoding="utf-8")
CITY = (ASTRO / "components/City/City.astro").read_text(encoding="utf-8")
CITY_CSS = (ASTRO / "components/City/City.css").read_text(encoding="utf-8")
INTERCITY_ROUTE = (ASTRO / "components/IntercityRoute/IntercityRoute.astro").read_text(encoding="utf-8")
INTERCITY_ROUTE_CSS = (ASTRO / "components/IntercityRoute/IntercityRoute.css").read_text(encoding="utf-8")
EXCURSION_CARDS = (ASTRO / "components/ExcursionCards/ExcursionCards.astro").read_text(encoding="utf-8")
EXCURSION_CARDS_CSS = (ASTRO / "components/ExcursionCards/ExcursionCards.css").read_text(encoding="utf-8")
TRIP_TEMPLATE = (ASTRO / "components/TripPageTemplate.astro").read_text(encoding="utf-8")
TRIP_TEMPLATE_CSS = (ASTRO / "components/TripPageTemplate.css").read_text(encoding="utf-8")
TRIP_GALLERY = (ASTRO / "components/TripGallery/TripGallery.astro").read_text(encoding="utf-8")
TRIP_GALLERY_CSS = (ASTRO / "components/TripGallery/TripGallery.css").read_text(encoding="utf-8")


class DomainComponentCssOwnershipTests(unittest.TestCase):
    def test_attraction_owns_its_editorial_card_styles(self):
        self.assertIn('import "./Attraction.css";', ATTRACTION)
        self.assertNotRegex(EDITORIAL_CSS, r"(?m)^\s*\.experience-card")
        self.assertNotRegex(GLOBAL_CSS, r"(?m)^\s*\.experience-card")

        for selector in (
            ".experience-card {",
            "min-width: 0;",
            "line-height: var(--ds-semantic-line-height-tight);",
            "display: block;",
            "background: var(--ds-semantic-color-surface-neutral);",
            "overflow: hidden;",
            ".experience-card__header {",
            ".experience-card__priority {",
            ".experience-card__photo--wide img {",
            ".experience-card__stats {",
            ".experience-card__disclosure {",
            ".experience-card__detail {",
        ):
            with self.subTest(selector=selector):
                self.assertIn(selector, ATTRACTION_CSS)

    def test_city_owns_its_chapter_styles_without_absorbing_page_composition(self):
        self.assertIn('import "./City.css";', CITY)
        self.assertIn(".trip-city-chapter {", CITY_CSS)
        self.assertIn(".trip-city-chapter--circuit", CITY_CSS)
        self.assertNotRegex(EDITORIAL_CSS, r"(?m)^\s*\.trip-city-chapter")
        self.assertNotRegex(GLOBAL_CSS, r"(?m)^\s*\.trip-city-chapter")

        # These wrappers are emitted by the page templates, not by City.astro.
        self.assertIn(".trip-city-section {", TRIP_TEMPLATE_CSS)
        self.assertIn(".trip-city-navigation {", TRIP_TEMPLATE_CSS)

    def test_legacy_official_action_style_stays_with_the_liquid_renderer(self):
        self.assertNotIn("experience-card__official-action", ATTRACTION)
        self.assertNotIn(".experience-card__official-action", ATTRACTION_CSS)
        self.assertIn(".experience-card__official-action", LEGACY_SCSS)


    def test_intercity_route_owns_carousel_styles_and_liquid_stays_legacy(self):
        self.assertIn('import "./IntercityRoute.css";', INTERCITY_ROUTE)
        self.assertNotRegex(EDITORIAL_CSS, r"(?m)^\s*\.(?:trip-bases|trip-base|trip-transfer|trip-route__note)")
        self.assertNotRegex(GLOBAL_CSS, r"(?m)^\s*\.(?:trip-bases|trip-base)")
        self.assertIn(".trip-bases--route--carousel {", INTERCITY_ROUTE_CSS)
        self.assertIn(".trip-bases--route .trip-base__breadcrumb {", INTERCITY_ROUTE_CSS)
        self.assertNotIn("presentation?:", INTERCITY_ROUTE)
        self.assertNotIn('presentation === "sequence"', INTERCITY_ROUTE)
        for obsolete in (
            ".intercity-route-panel",
            ".trip-route-stage",
            ".trip-route-transfer",
        ):
            with self.subTest(selector=obsolete):
                self.assertNotIn(obsolete, INTERCITY_ROUTE_CSS)
                self.assertNotIn(obsolete, INTERCITY_ROUTE)
        self.assertNotIn(".trip-bases--route .trip-base__icon {", INTERCITY_ROUTE_CSS)
        self.assertIn(".trip-base__route", LEGACY_SCSS)
        self.assertIn(".trip-transfer", LEGACY_SCSS)

    def test_excursion_cards_owns_its_styles_in_an_external_component_sheet(self):
        self.assertIn('import "./ExcursionCards.css";', EXCURSION_CARDS)
        self.assertNotRegex(GLOBAL_CSS, r"(?m)^\s*\.excursion-(?:list|card|place)")
        for selector in (
            ".excursion-list {",
            ".excursion-card {",
            ".excursion-card__header {",
            ".excursion-place {",
            ".excursion-place__pending {",
        ):
            with self.subTest(selector=selector):
                self.assertIn(selector, EXCURSION_CARDS_CSS)


    def test_trip_page_template_owns_page_composition_styles(self):
        self.assertIn('import "./TripPageTemplate.css";', TRIP_TEMPLATE)
        self.assertNotIn(".trip-content", TRIP_TEMPLATE_CSS)
        self.assertNotIn("section-eyebrow", TRIP_TEMPLATE_CSS)

        selectors = (
            ".trip-page {",
            ".trip-facts__grid {",
            ".trip-facts__note {",
            ".trip-fact,",
            ".trip-fact__content,",
            ".trip-route {",
            ".trip-route__heading {",
            ".trip-map {",
            ".trip-map__fallback {",
            ".trip-city-section {",
            ".trip-city-navigation {",
            ".catalog-heading {",
        )
        for selector in selectors:
            with self.subTest(selector=selector):
                self.assertIn(selector, TRIP_TEMPLATE_CSS)

        global_prefixes = (
            r"(?m)^\s*\.trip-page(?!--)",
            r"(?m)^\s*\.trip-gallery(?:[-_\s:.#>]|$)",
            r"(?m)^\s*\.trip-facts(?:[-_\s:.#>]|$)",
            r"(?m)^\s*\.trip-route(?:[-_\s:.#>]|$)",
            r"(?m)^\s*\.catalog-heading(?:[-_\s:.#>]|$)",
            r"(?m)^\s*\.trip-content(?:[-_\s:.#>]|$)",
            r"(?m)^\s*\.trip-city-section(?:[-_\s:.#>]|$)",
            r"(?m)^\s*\.trip-city-navigation(?:[-_\s:.#>]|$)",
            r"(?m)^\s*\.trip-map(?:[-_\s:.#>]|$)",
            r"(?m)^\s*\.financial-indicator(?:[-_\s:.#>]|$)",
            r"(?m)^\s*\.trip-fact(?:[-_\s:.#>]|$)",
        )
        for pattern in global_prefixes:
            with self.subTest(pattern=pattern, stylesheet="editorial-contracts.css"):
                self.assertNotRegex(EDITORIAL_CSS, pattern)
            with self.subTest(pattern=pattern, stylesheet="preview-components.css"):
                self.assertNotRegex(GLOBAL_CSS, pattern)

    def test_trip_gallery_owns_its_markup_and_responsive_styles(self):
        self.assertIn('import "./TripGallery.css";', TRIP_GALLERY)
        self.assertIn('data-component="trip-gallery"', TRIP_GALLERY)
        self.assertIn(".trip-gallery {", TRIP_GALLERY_CSS)
        self.assertIn(".trip-gallery--single {", TRIP_GALLERY_CSS)
        self.assertIn("@media (max-width: 900px)", TRIP_GALLERY_CSS)
        self.assertIn("@media (max-width: 640px)", TRIP_GALLERY_CSS)
        self.assertNotRegex(TRIP_TEMPLATE_CSS, r"(?m)^\\s*\\.trip-gallery")
        for page in ("egito/index.astro", "marrocos/index.astro"):
            source = (ASTRO / "pages" / page).read_text(encoding="utf-8")
            self.assertIn("TripGallery", source)

    def test_obsolete_day_trip_cards_component_is_removed(self):
        obsolete_component = ASTRO / "components/DayTripCards/DayTripCards.astro"
        self.assertFalse(obsolete_component.exists())
        self.assertIn('import "./ExcursionOverview.css";', (ASTRO / "components/ExcursionOverview/ExcursionOverview.astro").read_text(encoding="utf-8"))
        self.assertIn('import "./ExcursionCards.css";', EXCURSION_CARDS)

    def test_food_restaurant_and_stay_own_domain_styles_without_global_duplicates(self):
        food = (ASTRO / "components/Food/Food.astro").read_text(encoding="utf-8")
        food_css = (ASTRO / "components/Food/Food.css").read_text(encoding="utf-8")
        restaurant = (ASTRO / "components/Restaurant/Restaurant.astro").read_text(encoding="utf-8")
        restaurant_css = (ASTRO / "components/Restaurant/Restaurant.css").read_text(encoding="utf-8")
        stay = (ASTRO / "components/Stay/Stay.astro").read_text(encoding="utf-8")
        stay_css = (ASTRO / "components/Stay/Stay.css").read_text(encoding="utf-8")

        for markup, stylesheet in (
            (food, food_css),
            (restaurant, restaurant_css),
            (stay, stay_css),
        ):
            with self.subTest(component=markup.splitlines()[1]):
                self.assertRegex(markup, r'import "./(?:Food|Restaurant|Stay)\.css";')
                self.assertTrue(stylesheet.strip())

        for family, stylesheet in (
            ("food-card", food_css),
            ("restaurant-card", restaurant_css),
            ("stay-card", stay_css),
        ):
            with self.subTest(family=family):
                self.assertRegex(stylesheet, rf"(?m)^\s*\.{family}(?:[-_:#. >~+\[]|\s|\{{)")
                self.assertNotRegex(EDITORIAL_CSS, rf"(?m)^\s*\.{family}(?:[-_:#. >~+\[]|\s|\{{)")

        # RegionCard's Liquid contract remains in the Jekyll stylesheet, not Astro.
        self.assertNotIn(".region-card__details", EDITORIAL_CSS)
        self.assertIn(".region-card__details", LEGACY_SCSS)


    def test_region_card_astro_owns_region_presentation_without_legacy_global_rules(self):
        region_card = (ASTRO / "components/RegionCard/RegionCard.astro").read_text(encoding="utf-8")
        region_card_css = (ASTRO / "components/RegionCard/RegionCard.css").read_text(encoding="utf-8")
        region_section = (ASTRO / "components/RegionSection/RegionSection.astro").read_text(encoding="utf-8")
        region_section_css = (ASTRO / "components/RegionSection/RegionSection.css").read_text(encoding="utf-8")

        self.assertIn('import "./RegionCard.css";', region_card)
        self.assertIn('import "./RegionSection.css";', region_section)
        self.assertIn('import ComparisonCard from "../ComparisonCard/ComparisonCard.astro";', region_card)
        self.assertIn("<ComparisonCard", region_card)
        comparison_css = (ASTRO / "components/ComparisonCard/ComparisonCard.css").read_text(encoding="utf-8")
        self.assertIn(".comparison-card {", comparison_css)
        self.assertIn(".astro-region-card__details {", region_card_css)
        self.assertIn(".astro-region-card__figure img,", region_card_css)
        self.assertIn(".astro-region-card__figure figcaption {", region_card_css)
        self.assertIn("border-radius: 0;", region_card_css)
        self.assertIn(".astro-region-section__viewport {", region_section_css)
        self.assertIn(".astro-region-section__track {", region_section_css)
        self.assertIn("scroll-snap-type: x mandatory;", region_section_css)
        self.assertNotIn(".astro-region-section__grid {", region_section_css)
        self.assertIn("<RegionCard {...region} />", region_section)
        self.assertIn('data-testid="region-carousel"', region_section)
        self.assertIn("data-region-next", region_section)
        self.assertIn("orderedRegions.length === 1", region_section)
        self.assertNotRegex(EDITORIAL_CSS, r"(?m)^\\s*\\.region-card(?:[-_:#. >~+\\[]|\\s|\\{)")
        self.assertIn(".region-card {", LEGACY_SCSS)
        self.assertIn(".region-card__details", LEGACY_SCSS)

    def test_daily_timeline_owns_calendar_styles_and_is_shared_by_trip_pages(self):
        timeline = (ASTRO / "components/DailyTimeline/DailyTimeline.astro").read_text(encoding="utf-8")
        timeline_css = (ASTRO / "components/DailyTimeline/DailyTimeline.css").read_text(encoding="utf-8")
        morocco = (ASTRO / "pages/marrocos/index.astro").read_text(encoding="utf-8")
        egypt = (ASTRO / "pages/egito/index.astro").read_text(encoding="utf-8")

        self.assertIn('import "./DailyTimeline.css";', timeline)
        self.assertIn('import DailyTimeline from "../../components/DailyTimeline/DailyTimeline.astro";', morocco)
        self.assertIn('import DailyTimeline from "../../components/DailyTimeline/DailyTimeline.astro";', egypt)
        self.assertIn("<DailyTimeline", morocco)
        self.assertIn("<DailyTimeline", egypt)
        for selector in (
            ".daily-timeline {",
            ".daily-timeline__list {",
            ".daily-timeline__list::before {",
            ".daily-timeline__item {",
            ".daily-timeline__card {",
            ".daily-timeline__legend {",
            ".daily-timeline__legend-list {",
        ):
            self.assertIn(selector, timeline_css)
        self.assertIn('data-testid="mobility-legend"', timeline)
        self.assertIn('aria-label="Legenda de modalidades de transporte"', timeline)
        self.assertNotIn("daily-timeline__logistics", timeline)
        self.assertNotIn("daily-timeline__logistics", timeline_css)
        self.assertNotRegex(EDITORIAL_CSS, r"(?m)^\\s*\\.trip-timeline(?:[-_:#. >~+\\[]|\\s|\\{)")
        self.assertNotRegex(EDITORIAL_CSS, r"(?m)^\\s*\\.daily-timeline(?:[-_:#. >~+\\[]|\\s|\\{)")

    def test_emergency_contacts_component_isolated_from_legacy_global_selectors(self):
        component = (ASTRO / "components/EmergencyContacts.astro").read_text(encoding="utf-8")
        component_css = (ASTRO / "components/EmergencyContacts.css").read_text(encoding="utf-8")

        self.assertIn('import "./EmergencyContacts.css";', component)
        self.assertIn('class="emergency-contacts"', component)
        self.assertIn(".emergency-contacts {", component_css)
        self.assertIn(".emergency-contacts__grid {", component_css)
        self.assertIn(".emergency-contact-card {", component_css)
        for selector in (".emergency-grid", ".emergency-contact", ".emergency-contacts {"):
            self.assertNotIn(selector, EDITORIAL_CSS)
            self.assertIn(selector, LEGACY_SCSS)

    def test_visa_card_legacy_styles_are_not_owned_by_global_astro_css(self):
        component = (ASTRO / "components/VisaCard/VisaCard.astro").read_text(encoding="utf-8")
        component_css = (ASTRO / "components/VisaCard/VisaCard.css").read_text(encoding="utf-8")

        self.assertIn('import "./VisaCard.css";', component)
        self.assertIn('class="astro-visa-card"', component)
        self.assertIn(".astro-visa-card {", component_css)
        self.assertNotIn(".visa-card", EDITORIAL_CSS)
        self.assertIn(".visa-card", LEGACY_SCSS)

    def test_chip_is_an_astro_component_and_owns_its_visual_contract(self):
        chip = (ASTRO / "components/Chip/Chip.astro").read_text(encoding="utf-8")
        chip_css = (ASTRO / "components/Chip/Chip.css").read_text(encoding="utf-8")
        self.assertIn('import "./Chip.css";', chip)
        for selector in (".atlas-chip {", ".atlas-chip__icon {", ".atlas-chip__label,", ".atlas-chip__value {"):
            self.assertIn(selector, chip_css)
        self.assertNotRegex(EDITORIAL_CSS, r"(?m)^\\s*\\.atlas-chip(?:[-_:#. >~+\\[]|\\s|\\{)")
        for path in (
            ASTRO / "components/Food/Food.astro",
            ASTRO / "components/Restaurant/Restaurant.astro",
            ASTRO / "pages/egito/index.astro",
        ):
            source = path.read_text(encoding="utf-8")
            self.assertIn("Chip.astro", source)
            self.assertRegex(source, r"<Chip(?:\s|>)")

    def test_info_section_and_entity_card_are_astro_components(self):
        info_section = (ASTRO / "components/InfoSection/InfoSection.astro").read_text(encoding="utf-8")
        info_section_css = (ASTRO / "components/InfoSection/InfoSection.css").read_text(encoding="utf-8")
        entity_card = (ASTRO / "components/EntityCard/EntityCard.astro").read_text(encoding="utf-8")
        entity_card_css = (ASTRO / "components/EntityCard/EntityCard.css").read_text(encoding="utf-8")

        self.assertIn('import "./InfoSection.css";', info_section)
        self.assertIn('import "./EntityCard.css";', entity_card)
        for selector in (".info-section {", ".info-section__title {", ".info-section__content {", ".info-section--highlight {"):
            self.assertIn(selector, info_section_css)
        self.assertIn(".entity-card {", entity_card_css)

        for component in ("Attraction", "Food", "Restaurant", "Stay"):
            source = (ASTRO / f"components/{component}/{component}.astro").read_text(encoding="utf-8")
            self.assertIn('import InfoSection from "../InfoSection/InfoSection.astro";', source)
            self.assertIn("<InfoSection ", source)

        source = (ASTRO / "components/Restaurant/Restaurant.astro").read_text(encoding="utf-8")
        self.assertIn('import EntityCard from "../EntityCard/EntityCard.astro";', source)
        self.assertIn("<EntityCard\n", source)
        stay = (ASTRO / "components/Stay/Stay.astro").read_text(encoding="utf-8")
        self.assertIn('import ComparisonCard from "../ComparisonCard/ComparisonCard.astro";', stay)
        self.assertIn("<ComparisonCard", stay)

        self.assertNotRegex(EDITORIAL_CSS, r"(?m)^\s*\.info-section(?:[-_\s:.#>]|$)")
        self.assertNotRegex(EDITORIAL_CSS, r"(?m)^\s*\.entity-card(?:[-_\s:.#>]|$)")

    def test_shared_restaurant_link_contract_is_preserved(self):
        restaurant_css = (ASTRO / "components/Restaurant/Restaurant.css").read_text(encoding="utf-8")
        self.assertIn(".restaurant-card__official-links a", restaurant_css)


if __name__ == "__main__":
    unittest.main()
