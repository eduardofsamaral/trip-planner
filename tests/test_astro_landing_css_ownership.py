from pathlib import Path
import unittest


ROOT = Path(__file__).resolve().parents[1]
PAGE = (ROOT / "apps/astro-preview/src/pages/index.astro").read_text(encoding="utf-8")
PAGE_CSS = (ROOT / "apps/astro-preview/src/pages/index.css").read_text(encoding="utf-8")
GLOBAL_CSS = (ROOT / "apps/astro-preview/src/styles/global.css").read_text(encoding="utf-8")


class AstroLandingCssOwnershipTests(unittest.TestCase):
    def test_landing_page_imports_its_own_stylesheet(self):
        self.assertIn('import "./index.css";', PAGE)
        self.assertNotIn("preview-components.css", GLOBAL_CSS)
        self.assertFalse((ROOT / "apps/astro-preview/src/styles/preview-components.css").exists())

    def test_landing_selectors_are_scoped_to_the_page(self):
        for selector in (
            ".landing {",
            ".landing .eyebrow {",
            ".landing h1 {",
            ".landing .link-card {",
            ".landing .link-card span:first-child {",
            ".landing .link-card strong {",
            ".landing .link-card small {",
        ):
            with self.subTest(selector=selector):
                self.assertIn(selector, PAGE_CSS)

    def test_landing_styles_do_not_leak_into_global_css(self):
        for selector in (".landing", ".eyebrow", ".link-card"):
            with self.subTest(selector=selector):
                self.assertNotIn(selector, GLOBAL_CSS)
        self.assertNotIn("\nh1 {", PAGE_CSS)


if __name__ == "__main__":
    unittest.main()
