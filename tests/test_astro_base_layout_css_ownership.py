from pathlib import Path
import unittest


ROOT = Path(__file__).resolve().parents[1]
LAYOUT = (ROOT / "apps/astro-preview/src/layouts/BaseLayout.astro").read_text(encoding="utf-8")
LAYOUT_CSS = (ROOT / "apps/astro-preview/src/layouts/BaseLayout.css").read_text(encoding="utf-8")
EDITORIAL_CSS = (ROOT / "apps/astro-preview/src/styles/editorial-contracts.css").read_text(encoding="utf-8")
PREVIEW_CSS = (ROOT / "apps/astro-preview/src/styles/preview-components.css").read_text(encoding="utf-8")


class BaseLayoutCssOwnershipTests(unittest.TestCase):
    def test_base_layout_imports_its_external_stylesheet(self):
        self.assertIn('import "./BaseLayout.css";', LAYOUT)
        self.assertNotIn("<style", LAYOUT)

    def test_base_layout_owns_its_shell_selectors(self):
        for selector in (
            ".wrapper {",
            ".site-header {",
            ".site-header .wrapper {",
            ".site-title,",
            ".site-nav__links {",
            ".site-nav__links a {",
            ".site-footer {",
            ".footer-heading {",
            ".footer-col-wrapper {",
            ".site-version {",
        ):
            with self.subTest(selector=selector):
                self.assertIn(selector, LAYOUT_CSS)

    def test_global_presentation_stylesheets_do_not_own_base_layout_shell(self):
        shell_selectors = (
            ".wrapper {",
            ".site-header {",
            ".site-header .wrapper {",
            ".site-title,",
            ".site-nav__links {",
            ".site-nav__links a {",
            ".site-footer {",
            ".footer-heading {",
            ".footer-col-wrapper {",
            ".site-version {",
        )

        for selector in shell_selectors:
            with self.subTest(selector=selector, stylesheet="editorial-contracts.css"):
                self.assertNotIn(selector, EDITORIAL_CSS)
            with self.subTest(selector=selector, stylesheet="preview-components.css"):
                self.assertNotIn(selector, PREVIEW_CSS)


if __name__ == "__main__":
    unittest.main()
