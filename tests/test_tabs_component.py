import unittest
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
TRIP = ROOT / "trips" / "egito.md"
TABS = ROOT / "_includes" / "components" / "tabs.html"
CITY_NAV = ROOT / "_includes" / "trip" / "city-navigation.html"
SCRIPT = ROOT / "assets" / "js" / "tabs.js"
STYLES = ROOT / "assets" / "main.scss"
LAYOUT = ROOT / "_layouts" / "trip.html"


class TabsComponentContractTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.trip = TRIP.read_text(encoding="utf-8")
        cls.tabs = TABS.read_text(encoding="utf-8")
        cls.city_nav = CITY_NAV.read_text(encoding="utf-8")
        cls.script = SCRIPT.read_text(encoding="utf-8")
        cls.styles = STYLES.read_text(encoding="utf-8")
        cls.layout = LAYOUT.read_text(encoding="utf-8")

    def test_general_component_is_separate_from_trip_domain_wrapper(self):
        self.assertIn("include.items", self.tabs)
        self.assertIn("role=\"tablist\"", self.tabs)
        self.assertIn("components/tabs.html", self.city_nav)
        self.assertIn("Cidades-base turísticas", self.city_nav)
        self.assertIn("<h2>Cidades-base</h2>", self.city_nav)
        self.assertEqual(self.city_nav.count("<h2>"), 1)
        self.assertNotIn("<h2>", self.tabs)

    def test_only_three_tourist_bases_are_tabs(self):
        self.assertEqual(self.trip.count('data-tab-panel='), 3)
        for city in ("cairo-gize", "aswan", "luxor"):
            self.assertIn(f'data-tab-panel="{city}"', self.trip)
        self.assertIn('trip-city-section--connection', self.trip)
        self.assertLess(
            self.trip.index('data-tab-panel="luxor"'),
            self.trip.index('trip-city-section--connection'),
        )

    def test_existing_city_anchors_are_preserved(self):
        for anchor in ("cairo-gize", "aswan", "luxor", "cairo-connection"):
            self.assertIn(f'id="{anchor}"', self.trip)

    def test_tab_and_panel_aria_relationships_are_bidirectional(self):
        # Liquid composes each tab's ID and controls target from the caller's
        # stable component ID plus the matching panel key.
        self.assertIn('id="{{ include.id | escape }}-tab-{{ tab_id | escape }}"', self.tabs)
        self.assertIn('aria-controls="{{ include.id | escape }}-panel-{{ tab_id | escape }}"', self.tabs)
        for city in ("cairo-gize", "aswan", "luxor"):
            tab_id = f"city-base-tab-{city}"
            panel_id = f"city-base-panel-{city}"
            self.assertIn(f'id="{panel_id}"', self.trip)
            self.assertIn(f'aria-labelledby="{tab_id}"', self.trip)

    def test_accessibility_keyboard_hash_and_progressive_enhancement_contract(self):
        for key in ("ArrowRight", "ArrowLeft", "Home", "End"):
            self.assertIn(f'"{key}"', self.script)
        self.assertIn('role", "tabpanel"', self.script)
        self.assertIn("hashchange", self.script)
        self.assertIn('a[href^="#"]', self.script)
        self.assertNotRegex(self.trip, r'data-tab-panel="[^"]+"[^>]*\shidden(?:\s|>)')

    def test_tabs_fill_available_width_with_neutral_active_state_and_compact_spacing(self):
        self.assertIn("width: 100%;", self.styles)
        self.assertIn("flex: 1 1 0;", self.styles)
        self.assertIn("background: var(--ds-semantic-color-surface-card);", self.styles)
        self.assertIn(".tabs__panel {", self.styles)
        self.assertIn("margin-top: .75rem;", self.styles)
        self.assertIn(".tabs__panel > h3:first-child", self.styles)

    def test_print_exposes_every_panel_and_script_is_loaded(self):
        self.assertIn("@media print", self.styles)
        self.assertIn(".tabs__panel[hidden] { display: block !important;", self.styles)
        self.assertIn("/assets/js/tabs.js", self.layout)


if __name__ == "__main__":
    unittest.main()
