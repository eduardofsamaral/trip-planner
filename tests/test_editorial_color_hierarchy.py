from pathlib import Path
import re
import unittest


ROOT = Path(__file__).resolve().parents[1]
SCSS = (ROOT / "assets" / "main.scss").read_text(encoding="utf-8")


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
                self.assertRegex(match.group(1), r"color:\s*var\(--atlas-accent-dark\)")

    def test_detail_and_subsection_titles_use_muted(self):
        selectors = (
            ".experience-card__detail .experience-card__detail-title",
            ".food-card__details .food-card__detail-title",
            ".restaurant-card--compact .restaurant-card__detail-title",
            ".restaurant-card--compact .restaurant-card__section-title",
        )
        for selector in selectors:
            with self.subTest(selector=selector):
                match = re.search(
                    re.escape(selector) + r"\s*\{([^}]*)\}", SCSS, re.S
                )
                self.assertIsNotNone(match, f"Missing CSS rule: {selector}")
                self.assertRegex(match.group(1), r"color:\s*var\(--atlas-muted\)")
        self.assertRegex(
            SCSS,
            r"\.restaurant-card--compact \.restaurant-card__detail-title strong,\s*"
            r"\.restaurant-card--compact \.restaurant-card__section-title strong\s*"
            r"\{\s*color:\s*var\(--atlas-muted\);\s*\}",
        )


if __name__ == "__main__":
    unittest.main()
