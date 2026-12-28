from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
LAYOUT = (ROOT / "apps/astro-preview/src/layouts/BaseLayout.astro").read_text(encoding="utf-8")
LAYOUT_CSS = (ROOT / "apps/astro-preview/src/layouts/BaseLayout.css").read_text(encoding="utf-8")
EDITORIAL_CSS = (ROOT / "apps/astro-preview/src/styles/editorial-contracts.css").read_text(encoding="utf-8")
PREVIEW_CSS = (ROOT / "apps/astro-preview/src/styles/preview-components.css").read_text(encoding="utf-8")


def test_base_layout_imports_its_external_stylesheet():
    assert 'import "./BaseLayout.css";' in LAYOUT
    assert "<style" not in LAYOUT


def test_base_layout_owns_its_shell_selectors():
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
        assert selector in LAYOUT_CSS


def test_global_presentation_stylesheets_do_not_own_base_layout_shell():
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
        assert selector not in EDITORIAL_CSS
        assert selector not in PREVIEW_CSS
