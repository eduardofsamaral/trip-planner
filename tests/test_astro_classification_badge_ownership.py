from pathlib import Path
import unittest


ROOT = Path(__file__).resolve().parents[1]
COMPONENT = ROOT / "apps/astro-preview/src/components/ClassificationBadge/ClassificationBadge.astro"
STYLES = ROOT / "apps/astro-preview/src/components/ClassificationBadge/ClassificationBadge.css"
GLOBAL = ROOT / "apps/astro-preview/src/styles/editorial-contracts.css"
LEGACY = ROOT / "assets/main.scss"


class AstroClassificationBadgeOwnershipTests(unittest.TestCase):
    def test_shared_component_owns_its_stylesheet_and_supported_tones(self):
        component = COMPONENT.read_text(encoding="utf-8")
        styles = STYLES.read_text(encoding="utf-8")

        self.assertIn('import "./ClassificationBadge.css";', component)
        self.assertIn("className?: string;", component)
        self.assertIn(".astro-classification-badge {", styles)
        for tone in ("neutral", "positive", "info", "warning", "danger", "emphasis", "muted"):
            self.assertIn(f".astro-classification-badge--{tone} {{", styles)
            self.assertIn(f'"{tone}"', component)

    def test_food_restaurant_and_stay_consume_the_shared_component(self):
        consumers = (
            ROOT / "apps/astro-preview/src/components/Food/Food.astro",
            ROOT / "apps/astro-preview/src/components/Restaurant/Restaurant.astro",
            ROOT / "apps/astro-preview/src/components/Stay/Stay.astro",
        )
        for path in consumers:
            source = path.read_text(encoding="utf-8")
            self.assertIn('import ClassificationBadge from "../ClassificationBadge/ClassificationBadge.astro";', source)
            self.assertIn("<ClassificationBadge", source)
            self.assertNotIn('"atlas-classification-badge"', source)

    def test_global_astro_css_no_longer_owns_badge_and_liquid_contract_is_preserved(self):
        global_styles = GLOBAL.read_text(encoding="utf-8")
        legacy_styles = LEGACY.read_text(encoding="utf-8")

        self.assertNotIn(".atlas-classification-badge", global_styles)
        self.assertIn(".atlas-classification-badge {", legacy_styles)
        self.assertIn(".atlas-classification-badge--muted", legacy_styles)

    def test_badge_preserves_domain_copy_in_sentence_case(self):
        component = COMPONENT.read_text(encoding="utf-8")
        styles = STYLES.read_text(encoding="utf-8")

        self.assertIn("{label}", component)
        self.assertIn('tone ?? "neutral"', component)
        self.assertIn("text-transform: none;", styles)
        self.assertNotIn("text-transform: capitalize", styles)


if __name__ == "__main__":
    unittest.main()
