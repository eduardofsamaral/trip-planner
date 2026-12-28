from pathlib import Path
import unittest


ROOT = Path(__file__).resolve().parents[1]
ASTRO = ROOT / "apps/astro-preview/src"
EDITORIAL_CSS = (ASTRO / "styles/editorial-contracts.css").read_text(encoding="utf-8")
PREVIEW_CSS = (ASTRO / "styles/preview-components.css").read_text(encoding="utf-8")
ATTRACTION = (ASTRO / "components/Attraction/Attraction.astro").read_text(encoding="utf-8")
ATTRACTION_CSS = (ASTRO / "components/Attraction/Attraction.css").read_text(encoding="utf-8")
LEGACY_SCSS = (ROOT / "assets/main.scss").read_text(encoding="utf-8")
CITY = (ASTRO / "components/City/City.astro").read_text(encoding="utf-8")
CITY_CSS = (ASTRO / "components/City/City.css").read_text(encoding="utf-8")
INTERCITY_ROUTE = (ASTRO / "components/IntercityRoute/IntercityRoute.astro").read_text(encoding="utf-8")
INTERCITY_ROUTE_CSS = (ASTRO / "components/IntercityRoute/IntercityRoute.css").read_text(encoding="utf-8")
EXCURSION_CARDS = (ASTRO / "components/ExcursionCards/ExcursionCards.astro").read_text(encoding="utf-8")
EXCURSION_CARDS_CSS = (ASTRO / "components/ExcursionCards/ExcursionCards.css").read_text(encoding="utf-8")


class DomainComponentCssOwnershipTests(unittest.TestCase):
    def test_attraction_owns_its_editorial_card_styles(self):
        self.assertIn('import "./Attraction.css";', ATTRACTION)
        self.assertNotRegex(EDITORIAL_CSS, r"(?m)^\s*\.experience-card")
        self.assertNotRegex(PREVIEW_CSS, r"(?m)^\s*\.experience-card")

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
        self.assertNotRegex(PREVIEW_CSS, r"(?m)^\s*\.trip-city-chapter")

        # These wrappers are emitted by the page templates, not by City.astro.
        self.assertIn(".trip-city-section {", PREVIEW_CSS)
        self.assertIn(".trip-city-navigation {", PREVIEW_CSS)

    def test_legacy_official_action_style_stays_with_the_liquid_renderer(self):
        self.assertNotIn("experience-card__official-action", ATTRACTION)
        self.assertNotIn(".experience-card__official-action", ATTRACTION_CSS)
        self.assertIn(".experience-card__official-action", LEGACY_SCSS)


    def test_intercity_route_owns_route_stage_styles_and_liquid_stays_legacy(self):
        self.assertIn('import "./IntercityRoute.css";', INTERCITY_ROUTE)
        self.assertNotRegex(EDITORIAL_CSS, r"(?m)^\\s*\\.(?:trip-bases|trip-base|trip-transfer|trip-route__note)")
        self.assertNotRegex(PREVIEW_CSS, r"(?m)^\\s*\\.(?:trip-bases|trip-base)")
        for selector in (
            ".trip-bases--route {",
            ".trip-bases--route > .trip-base {",
            ".trip-bases--route .trip-base__icon {",
            ".trip-bases--route .trip-base__transfer {",
        ):
            with self.subTest(selector=selector):
                self.assertIn(selector, INTERCITY_ROUTE_CSS)
        self.assertIn(".trip-base__route", LEGACY_SCSS)
        self.assertIn(".trip-transfer", LEGACY_SCSS)

    def test_excursion_cards_owns_its_styles_in_an_external_component_sheet(self):
        self.assertIn('import "./ExcursionCards.css";', EXCURSION_CARDS)
        self.assertNotRegex(PREVIEW_CSS, r"(?m)^\\s*\\.excursion-(?:list|card|place)")
        for selector in (
            ".excursion-list {",
            ".excursion-card {",
            ".excursion-card__header {",
            ".excursion-place {",
            ".excursion-place__pending {",
        ):
            with self.subTest(selector=selector):
                self.assertIn(selector, EXCURSION_CARDS_CSS)

    def test_shared_restaurant_link_contract_is_preserved(self):
        self.assertIn(".restaurant-card__official-links a", EDITORIAL_CSS)


if __name__ == "__main__":
    unittest.main()
