import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch

from scripts.validate_design_tokens import (
    Finding, TOKEN_RE, VISUAL_PROPERTIES, scan_astro_local_styles, scan_inline_styles, scan_stylesheet, source_files,
)


class DesignTokenEnforcementTests(unittest.TestCase):
    def scan(self, source):
        with tempfile.TemporaryDirectory() as directory:
            path = Path(directory) / "fixture.scss"
            path.write_text(source, encoding="utf-8")
            with patch("scripts.validate_design_tokens.ROOT", Path(directory)):
                return scan_stylesheet(path)

    def test_literal_typography_and_border_are_reported_individually(self):
        findings = self.scan("""
:root { --ds-semantic-font-size-xs: .7rem; }
.card {
  font-size: .8rem;
  border: 1px solid #ddd;
  color: var(--ds-semantic-color-text-primary);
}
""")
        self.assertEqual([(f.property, f.value) for f in findings], [
            ("font-size", ".8rem"),
            ("border", "1px solid #ddd"),
        ])


    def test_zero_spacing_resets_are_allowed_but_positive_spacing_still_requires_tokens(self):
        findings = self.scan("""
.card {
  margin: 0;
  padding: 0 0 0 0;
  gap: 0px;
  margin-bottom: 0 1rem;
}
""")
        self.assertEqual([(f.property, f.value) for f in findings], [
            ("margin-bottom", "0 1rem"),
        ])

    def test_token_in_another_property_does_not_mask_violation(self):
        findings = self.scan("""
.card {
  color: var(--ds-semantic-color-text-primary);
  padding: 1rem;
}
""")
        self.assertEqual(len(findings), 1)
        self.assertEqual(findings[0].property, "padding")

    def test_nested_media_rules_are_scanned(self):
        findings = self.scan("""
@media (max-width: 700px) {
  .card {
    font-size: 14px;
  }
}
""")
        self.assertEqual(len(findings), 1)
        self.assertEqual(findings[0].property, "font-size")

    def test_semantic_component_and_theme_tokens_are_accepted(self):
        findings = self.scan("""
.card {
  color: var(--ds-semantic-color-text-primary);
  border-radius: var(--ds-component-card-radius);
  padding: var(--theme-card-space);
}
""")
        self.assertEqual(findings, [])


    def test_visual_declarations_inside_root_are_not_exempt(self):
        findings = self.scan("""
:root {
  --ds-semantic-space-md: .75rem;
  color: #222;
  padding: 1rem;
}
""")
        self.assertEqual([(f.property, f.value) for f in findings], [
            ("color", "#222"),
            ("padding", "1rem"),
        ])

    def test_visual_declarations_inside_theme_scope_are_not_exempt(self):
        findings = self.scan("""
[data-theme="atlas"] {
  --theme-text: #222;
  color: #222;
}
""")
        self.assertEqual([(f.property, f.value) for f in findings], [
            ("color", "#222"),
        ])

    def test_multiline_inline_style_is_scanned(self):
        with tempfile.TemporaryDirectory() as directory:
            root = Path(directory)
            include = root / "_includes"
            include.mkdir()
            (include / "fixture.html").write_text(
                '<div style="\n  color: #222;\n  padding: 1rem;\n"></div>',
                encoding="utf-8",
            )
            with patch("scripts.validate_design_tokens.ROOT", root):
                findings = scan_inline_styles()
        self.assertEqual([(f.property, f.value) for f in findings], [
            ("color", "#222"),
            ("padding", "1rem"),
        ])


    def test_astro_style_blocks_and_inline_style_attributes_are_rejected(self):
        with tempfile.TemporaryDirectory() as directory:
            root = Path(directory)
            page = root / "apps" / "astro-preview" / "src" / "components"
            page.mkdir(parents=True)
            (page / "Fixture.astro").write_text(
                '<div style="color: red"></div>\\n<style is:global> .x { color: red; } </style>',
                encoding="utf-8",
            )
            with patch("scripts.validate_design_tokens.ROOT", root):
                findings = scan_astro_local_styles()
        self.assertEqual(
            [finding.property for finding in findings],
            ["astro-style-block", "astro-inline-style"],
        )

    def test_astro_component_without_local_styles_is_accepted(self):
        with tempfile.TemporaryDirectory() as directory:
            root = Path(directory)
            page = root / "apps" / "astro-preview" / "src" / "components"
            page.mkdir(parents=True)
            (page / "Fixture.astro").write_text(
                '<section class="trip-route"><slot /></section>',
                encoding="utf-8",
            )
            with patch("scripts.validate_design_tokens.ROOT", root):
                self.assertEqual(scan_astro_local_styles(), [])


    def test_component_css_files_are_included_in_design_token_scan(self):
        with tempfile.TemporaryDirectory() as directory:
            root = Path(directory)
            component = root / "apps" / "astro-preview" / "src" / "components" / "Example"
            component.mkdir(parents=True)
            css = component / "Example.css"
            css.write_text(".example { color: var(--ds-semantic-color-text-primary); }", encoding="utf-8")
            with patch("scripts.validate_design_tokens.ROOT", root):
                self.assertEqual(source_files(), [css])

    def test_geometry_properties_are_not_misclassified_as_visual_tokens(self):
        self.assertNotIn("width", VISUAL_PROPERTIES)
        self.assertNotIn("grid-template-columns", VISUAL_PROPERTIES)

    def test_token_reference_pattern_is_strict(self):
        self.assertIsNotNone(TOKEN_RE.search("var(--ds-semantic-space-md)"))
        self.assertIsNone(TOKEN_RE.search("var(--local-space-md)"))

    def test_single_line_scss_rules_are_scanned(self):
        findings = self.scan(".card { padding: 1rem; color: var(--ds-semantic-color-text-primary); }")
        self.assertEqual(len(findings), 1)
        self.assertEqual(findings[0].property, "padding")

    def test_single_line_root_tokens_are_exempt(self):
        self.assertEqual(self.scan(":root { --ds-semantic-space-md: .75rem; }"), [])


if __name__ == "__main__":
    unittest.main()
