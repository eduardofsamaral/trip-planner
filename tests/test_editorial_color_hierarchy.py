from pathlib import Path
import re
import unittest


ROOT = Path(__file__).resolve().parents[1]
SCSS = (ROOT / "assets" / "main.scss").read_text(encoding="utf-8")
FOOD_CARD = (ROOT / "_includes" / "trip" / "food-card.html").read_text(encoding="utf-8")
RESTAURANT_CARD = (ROOT / "_includes" / "trip" / "restaurant-card.html").read_text(encoding="utf-8")


class EditorialColorHierarchyTests(unittest.TestCase):
    def test_main_card_titles_use_accent_dark(self):
        selectors = (
            ".experience-card__header .experience-card__title",
            ".food-card__header .food-card__title",
            ".restaurant-card--compact .restaurant-card__title",
            ".stay-card__title",
            ".region-card__title",
        )
        for selector in selectors:
            with self.subTest(selector=selector):
                match = re.search(
                    re.escape(selector) + r"\s*\{([^}]*)\}", SCSS, re.S
                )
                self.assertIsNotNone(match, f"Missing CSS rule: {selector}")
                self.assertRegex(match.group(1), r"color:\s*var\(--ds-semantic-color-accent-strong\)")

    def test_detail_and_subsection_titles_use_muted(self):
        # The shared InfoSection owns title color; domain modifiers only add
        # contextual layout/icon treatment and must not duplicate that token.
        shared_title = re.search(
            r"\.info-section__title\s*\{([^}]*)\}", SCSS, re.S
        )
        self.assertIsNotNone(shared_title, "Missing shared InfoSection title rule")
        self.assertRegex(
            shared_title.group(1),
            r"color:\s*var\(--ds-semantic-color-text-secondary\)",
        )

        modifiers = (
            ".experience-card__detail .info-section__title",
            ".food-card__detail .info-section__title",
            ".restaurant-card__detail .info-section__title",
            ".restaurant-card__contact .info-section__title",
            ".restaurant-card__sources .info-section__title",
        )
        for selector in modifiers:
            with self.subTest(selector=selector):
                self.assertIn(selector, SCSS, f"Missing InfoSection modifier: {selector}")

    def test_food_title_matches_restaurant_title_typography(self):
        self.assertIn(
            ".food-card--dish .food-card__title { margin: 0; color: var(--ds-semantic-color-accent-strong); "
            "font-family: var(--ds-semantic-font-family-body); font-size: var(--ds-semantic-font-size-lg); "
            "font-weight: var(--ds-semantic-font-weight-bold); line-height: var(--ds-semantic-line-height-compact); }",
            SCSS,
        )
        self.assertIn(
            ".restaurant-card--compact .restaurant-card__title { margin: 0; "
            "color: var(--ds-semantic-color-accent-strong); font-family: var(--ds-semantic-font-family-body); "
            "font-size: var(--ds-semantic-font-size-lg); font-weight: var(--ds-semantic-font-weight-bold); line-height: var(--ds-semantic-line-height-compact); }",
            SCSS,
        )
        self.assertLess(
            FOOD_CARD.index('class="food-card__title"'),
            FOOD_CARD.index('class="food-card__eyebrow"'),
        )

    def test_restaurant_header_has_no_leading_icon_and_official_links_are_in_identity(self):
        self.assertNotIn("restaurant-card__icon", RESTAURANT_CARD)
        identity_start = RESTAURANT_CARD.index('class="restaurant-card__identity-copy"')
        official_links = RESTAURANT_CARD.index('class="restaurant-card__official-links"')
        overview_end = RESTAURANT_CARD.index("</div>\n  </div>", identity_start)
        self.assertLess(identity_start, official_links)
        self.assertLess(official_links, overview_end)
        self.assertNotIn('class="restaurant-card__official-links"', RESTAURANT_CARD[overview_end:])


if __name__ == "__main__":
    unittest.main()
