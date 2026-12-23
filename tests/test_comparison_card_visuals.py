from pathlib import Path
import re
import unittest


ROOT = Path(__file__).resolve().parents[1]
SCSS = (ROOT / "assets" / "main.scss").read_text(encoding="utf-8") + (ROOT / "_sass" / "components" / "_transport-comparison.scss").read_text(encoding="utf-8")
STAY = (ROOT / "_includes" / "trip" / "stay-card.html").read_text(encoding="utf-8")
REGION = (ROOT / "_includes" / "trip" / "region-card.html").read_text(encoding="utf-8")
INDICATOR = (ROOT / "_includes" / "components" / "indicator.html").read_text(encoding="utf-8")


class ComparisonCardVisualTests(unittest.TestCase):
    def test_food_dish_description_uses_available_summary_width(self):
        self.assertRegex(
            SCSS,
            r"\.food-card--dish \.food-card__lead\s*\{[^}]*max-width:\s*none",
        )

    def test_food_dish_chips_keep_consistent_semantic_spacing(self):
        self.assertRegex(
            SCSS,
            r"\.food-card--dish \.food-card__facts\s*\{[^}]*gap:\s*var\(--ds-semantic-space-sm\)",
        )

    def test_stay_card_has_optional_image_and_comparison_indicators(self):
        self.assertIn("if stay.image", STAY)
        self.assertIn('stay.image_alt | default: stay.name', STAY)
        self.assertIn("stay.price_indicator", STAY)
        self.assertIn("stay.location_indicator", STAY)
        self.assertIn("stay.room_indicator", STAY)
        self.assertIn(".stay-card__indicators", SCSS)
        self.assertIn(".stay-card__photo", SCSS)

    def test_stay_comparison_keeps_price_room_and_conditions_visible(self):
        self.assertNotIn("stay.status", STAY)
        self.assertNotIn('class="stay-card__status"', STAY)
        self.assertIn('class="stay-card__priority"', STAY)
        self.assertIn("stay.price", STAY)
        self.assertIn("stay.privacy", STAY)
        self.assertIn("stay.conditions", STAY)
        self.assertIn('severity=stay.caution_level', STAY)
        self.assertIn('components/alert.html', STAY)
        self.assertIn('class="stay-card__caution"', STAY)
        self.assertIn('class="stay-card__details"', STAY)

    def test_restaurant_image_is_larger_but_remains_column_limited(self):
        self.assertIn("grid-template-columns: minmax(0, 400px) minmax(0, 1fr)", SCSS)
        self.assertIn("aspect-ratio: 13 / 8", SCSS)
        self.assertIn("max-width: 400px", SCSS)
        self.assertIn("@media (max-width: 680px)", SCSS)

    def test_all_stay_cards_render_three_shared_indicators(self):
        self.assertIn('stay_price_value = stay.price_indicator | default: "Sem total confirmado"', STAY)
        self.assertIn('stay_location_value = stay.location_indicator | default: stay.area', STAY)
        self.assertIn('stay_room_value = stay.room_indicator | default: "Categoria a confirmar"', STAY)
        self.assertEqual(STAY.count("include components/chip.html"), 3)

    def test_stay_subsections_keep_essential_information_visible_and_formatted(self):
        self.assertIn('modifier="stay-card__fact"', STAY)
        self.assertIn("Preço e datas", STAY)
        self.assertIn("Quarto e privacidade", STAY)
        self.assertIn(".stay-card__fact .info-section__title", SCSS)
        self.assertIn(".stay-card__fact .info-section__content", SCSS)

    def test_neighborhood_photo_height_is_restrained(self):
        self.assertIn("max-height: 230px", SCSS)

    def test_hotel_image_has_license_attribution(self):
        self.assertIn("CairoSteigenbergerHotelElTahrir.jpg", (ROOT / "trips" / "egito.md").read_text(encoding="utf-8"))
        self.assertIn("CC BY-SA 4.0", (ROOT / "trips" / "egito.md").read_text(encoding="utf-8"))

    def test_experience_card_uses_semantic_indicator_collection_and_optional_effort(self):
        experience = (ROOT / "_includes" / "trip" / "experience-card.html").read_text(encoding="utf-8")
        self.assertIn('"duration|opening_hours|best_time|admission|access|physical_effort"', experience)
        self.assertIn("include.indicators", experience)
        self.assertIn("current_indicator_id == wanted_indicator_id", experience)
        self.assertIn("include components/indicator.html", experience)
        self.assertIn("footsteps.svg", (ROOT / "trips" / "egito.md").read_text(encoding="utf-8"))
        self.assertIn('domain="experience" title=experience_detail_title', experience)
        self.assertNotIn("stat1_", experience)
        self.assertNotIn("detail1_", experience)
        info = (ROOT / "_includes" / "trip" / "info-section.html").read_text(encoding="utf-8")
        self.assertIn("include.icon_src | relative_url", info)
        self.assertNotIn("{{ detail_icon }}", experience)

    def test_domain_cards_use_their_semantic_indicator_or_chip_contract(self):
        experience = (ROOT / "_includes" / "trip" / "experience-card.html").read_text(encoding="utf-8")
        visit = (ROOT / "_includes" / "trip" / "visit-card.html").read_text(encoding="utf-8")
        chapter_header = (ROOT / "_includes" / "components" / "chapter-header.html").read_text(encoding="utf-8")
        self.assertIn("include components/indicator.html", experience)
        self.assertNotIn("include components/indicator.html", visit)
        self.assertNotIn("visit-card__stats", visit)
        self.assertIn("duration=include.duration", visit)
        self.assertIn("travel_mode=include.travel_mode", visit)
        self.assertIn("trip-visit-chapter__meta", chapter_header)
        self.assertIn("components/chip.html", chapter_header)
        restaurant = (ROOT / "_includes" / "trip" / "restaurant-card.html").read_text(encoding="utf-8")
        self.assertIn("restaurant-card__chip", restaurant)
        self.assertIn("restaurant-card__identity", restaurant)
        self.assertNotIn("restaurant-card__icon", restaurant)
        self.assertNotIn("include components/indicator.html", restaurant)

    def test_shared_indicator_has_accessible_content_and_optional_icon(self):
        self.assertIn('role="group"', INDICATOR)
        self.assertIn("aria-label=", INDICATOR)
        self.assertIn("atlas-indicator__label", INDICATOR)
        self.assertIn("atlas-indicator__value", INDICATOR)
        self.assertIn("atlas-indicator__note", INDICATOR)
        self.assertIn("{% if include.icon %}", INDICATOR)
        self.assertIn('aria-hidden="true"', INDICATOR)

    def test_single_indicator_width_adapts_to_viewport(self):
        self.assertIn('.atlas-indicator:only-child {', SCSS)
        rule = SCSS.split('.atlas-indicator:only-child {', 1)[1].split('}', 1)[0]
        self.assertIn('max-width: 25%', rule)
        self.assertIn('justify-self: start', rule)
        self.assertIn('@media (max-width: 900px)', SCSS)
        self.assertIn("@media (max-width: 900px) {\n  .atlas-indicator:only-child {\n    max-width: 50%;", SCSS)
        self.assertIn('@media (max-width: 640px)', SCSS)
        self.assertIn("@media (max-width: 640px) {\n  .atlas-indicator:only-child {\n    max-width: 100%;", SCSS)

    def test_two_indicators_are_limited_without_changing_three_item_grids(self):
        selector = '.experience-card__stats:has(> .atlas-indicator:nth-child(2):last-child) > .atlas-indicator'

        desktop_index = SCSS.index(selector)
        desktop_rule = SCSS[desktop_index:].split('}', 1)[0]
        self.assertIn('max-width: 25%', desktop_rule)

        tablet_media = SCSS.index('@media (max-width: 900px)', desktop_index)
        tablet_index = SCSS.index(selector, tablet_media)
        tablet_rule = SCSS[tablet_index:].split('}', 1)[0]
        self.assertIn('max-width: 50%', tablet_rule)

        mobile_media = SCSS.index('@media (max-width: 640px)', tablet_index)
        mobile_index = SCSS.index(selector, mobile_media)
        mobile_rule = SCSS[mobile_index:].split('}', 1)[0]
        self.assertIn('max-width: 100%', mobile_rule)

        self.assertIn(':nth-child(2):last-child', SCSS)
        self.assertIn('Coleções de três ou mais', SCSS)

    def test_shared_indicator_surface_and_icon_alignment_are_consistent(self):
        self.assertRegex(SCSS, r"\.atlas-indicator\s*\{[^}]*background:\s*var\(--ds-semantic-color-surface-card\)")
        self.assertRegex(SCSS, r"\.atlas-indicator\s*\{[^}]*border:\s*var\(--ds-semantic-border-width\) solid var\(--ds-semantic-color-border-subtle\)")
        self.assertRegex(SCSS, r"\.atlas-indicator\s*\{[^}]*border-radius:\s*var\(--ds-semantic-radius-lg\)")
        self.assertRegex(SCSS, r"\.atlas-indicator__icon\s*\{[^}]*grid-column:\s*2")
        self.assertRegex(SCSS, r"\.atlas-indicator__icon\s*\{[^}]*width:\s*1\.5rem")
        self.assertRegex(SCSS, r"\.atlas-indicator__note\s*\{[^}]*grid-column:\s*1")
        self.assertIn("grid-template-columns: minmax(0, 1fr) 1.5rem", SCSS)

    def test_compact_variant_changes_density_without_reversing_structure(self):
        self.assertIn(".atlas-indicator--compact", SCSS)
        self.assertIn(".atlas-indicator--compact .atlas-indicator__icon", SCSS)
        self.assertNotIn('variant="compact"', (ROOT / "_includes" / "trip" / "food-card.html").read_text(encoding="utf-8"))
        self.assertIn("grid-column: 2", SCSS)
        self.assertIn("grid-column: 1", SCSS)

    def test_food_dish_facts_keep_their_original_decorative_chip_pattern(self):
        food = (ROOT / "_includes" / "trip" / "food-card.html").read_text(encoding="utf-8")
        self.assertEqual(food.count("include components/chip.html"), 1)
        self.assertIn("for wanted_food_metadata_id in food_metadata_order", food)
        self.assertIn("current_food_metadata_id == wanted_food_metadata_id", food)
        self.assertNotIn("include components/indicator.html", food)
        self.assertIn(".food-card--dish .food-card__facts { display: flex", SCSS)
        chip = SCSS.split(".atlas-chip {", 1)[1].split(".atlas-chip__icon", 1)[0]
        self.assertIn("border-radius: var(--ds-semantic-radius-pill)", chip)
        self.assertIn("background: var(--ds-semantic-color-surface-card)", chip)
        self.assertIn("font-size: var(--ds-semantic-font-size-xs)", chip)

    def test_gastronomy_skills_distinguish_dish_chips_from_restaurant_indicators(self):
        editorial = (ROOT / "docs" / "Skill_Apresentacao_Editorial_de_Roteiros.md").read_text(encoding="utf-8")
        gastronomy = (ROOT / "docs" / "Skill_Guia_de_Gastronomia_Local.md").read_text(encoding="utf-8")
        tokens = (ROOT / "docs" / "Design_Tokens.md").read_text(encoding="utf-8")
        self.assertIn("Pratos e bebidas preservam os chips gastronômicos próprios", editorial)
        self.assertIn("ícone de 16 × 16 px à esquerda", gastronomy)
        self.assertIn("Não usar `trip/indicator.html` nos chips de pratos e bebidas", gastronomy)
        self.assertIn("indicadores de restaurantes", tokens)
        self.assertIn("Os chips de metadados de FoodCard, RestaurantCard e StayCard usam a mesma apresentação visual", tokens)

    def test_indicator_grids_share_responsive_columns(self):
        for selector in (
            r"\.experience-card__stats",
            r"\.restaurant-card--compact \.restaurant-card__facts",
        ):
            self.assertRegex(SCSS, selector + r"\s*\{[^}]*display:\s*grid")
            self.assertRegex(SCSS, selector + r"\s*\{[^}]*grid-template-columns:\s*repeat\(auto-fit")
            self.assertRegex(SCSS, r"@media \(max-width: 720px\)[\s\S]*?" + selector + r"\s*\{[^}]*grid-template-columns:\s*repeat\(2")
            self.assertRegex(SCSS, r"@media \(max-width: 440px\)[\s\S]*?" + selector + r"\s*\{[^}]*grid-template-columns:\s*1fr")
        self.assertRegex(SCSS, r"\.stay-card__indicators\s*\{[^}]*display:\s*flex")
        self.assertIn(".stay-card__indicators { display: flex", SCSS)


    def test_caution_panels_share_background_and_severity_styles(self):
        for selector in (
            ".atlas-alert",
            ".atlas-alert--warning",
            ".atlas-alert--critical",
        ):
            self.assertRegex(SCSS, re.escape(selector) + r"\s*\{[^}]*background:")
        for path, component_class in (
            ("_includes/trip/stay-card.html", "components/alert.html class=\"stay-card__caution\" severity=stay.caution_level"),
            ("_includes/trip/food-card.html", "components/alert.html class=\"food-card__caution\" severity=\"warning\""),
            ("_includes/trip/restaurant-card.html", "components/alert.html class=\"restaurant-card__caution\" severity=\"warning\""),
        ):
            content = (ROOT / path).read_text(encoding="utf-8")
            self.assertIn(component_class, content)


    def test_region_tradeoffs_follow_the_inline_region_fact_pattern(self):
        self.assertIn('assign tradeoff_label = "Limitações e deslocamentos"', REGION)
        self.assertNotIn("region.tradeoff_label", REGION)
        self.assertIn('class="region-card__fact"', REGION)
        self.assertIn("{{ region.tradeoff | escape }}", REGION)
        self.assertIn("assets/icons/footsteps.svg", REGION)
        self.assertNotIn("trip/indicator.html", REGION)
        self.assertNotIn("atlas-caution", REGION)
        self.assertIn("footsteps.svg", (ROOT / "docs" / "Design_Tokens.md").read_text(encoding="utf-8"))



    def test_editorial_display_font_uses_manrope_and_body_font_remains_system_sans(self):
        self.assertIn('--ds-primitive-font-body: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;', SCSS)
        self.assertIn('--ds-semantic-font-family-body: var(--ds-primitive-font-body);', SCSS)
        self.assertIn('--ds-primitive-font-display: "Manrope", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;', SCSS)
        self.assertIn('--ds-semantic-font-family-display: var(--ds-primitive-font-display);', SCSS)
        self.assertIn('https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&display=swap', SCSS)

    def test_transport_option_durations_use_the_shared_sans_serif_font(self):
        self.assertRegex(SCSS, r"\.transport-option__duration\s*\{[^}]*font-family:\s*var\(--ds-semantic-font-family-body\)")
        self.assertNotRegex(SCSS, r"\.transport-option__duration\s*\{[^}]*font-family:\s*var\(--ds-semantic-font-family-display\)")


    def test_practical_guidance_cards_use_sans_serif_titles(self):
        self.assertRegex(SCSS, r"\.practical-card__header h5\s*\{[^}]*font-family:\s*var\(--ds-semantic-font-family-body\)")
        self.assertRegex(SCSS, r"\.practical-safety h5\s*\{[^}]*font-family:\s*var\(--ds-semantic-font-family-body\)")
        self.assertNotRegex(SCSS, r"\.practical-card__header h5\s*\{[^}]*font-family:\s*var\(--ds-semantic-font-family-display\)")
        self.assertNotRegex(SCSS, r"\.practical-safety h5\s*\{[^}]*font-family:\s*var\(--ds-semantic-font-family-display\)")


    def test_retired_icon_assets_are_removed_and_not_catalogued(self):
        tokens = (ROOT / "docs" / "Design_Tokens.md").read_text(encoding="utf-8")
        for filename in ("scale.svg",):
            self.assertFalse((ROOT / "assets" / "icons" / filename).exists())
            self.assertNotIn(f"`{filename}`", tokens.split("## 9. Aplicação piloto no Egito")[0])
        self.assertTrue((ROOT / "assets" / "icons" / "meal-time.svg").exists())
        self.assertIn("`meal-time.svg`", tokens.split("## 9. Aplicação piloto no Egito")[0])
        self.assertTrue((ROOT / "assets" / "icons" / "calendar-check.svg").exists())
        self.assertTrue((ROOT / "assets" / "icons" / "star.svg").exists())


    def test_food_and_restaurant_styles_remain_structurally_isolated(self):
        rules = re.findall(r"([^{}]+)\{[^{}]*\}", SCSS)
        for selector_group in rules:
            if "food-card" in selector_group and "restaurant-card" in selector_group:
                self.fail(f"Seletor acopla food-card e restaurant-card: {selector_group.strip()}")
        self.assertNotRegex(SCSS, r"\.restaurant-card__fact(?:\s|[.#:\[])")
        self.assertNotIn("restaurant-card__fact-heading", SCSS)

    def test_restaurant_payment_subsection_has_contextual_icon(self):
        restaurant = (ROOT / "_includes" / "trip" / "restaurant-card.html").read_text(encoding="utf-8")
        resolver = (ROOT / "_includes" / "trip" / "section-icon.html").read_text(encoding="utf-8")
        self.assertIn("credit-card.svg", resolver)
        self.assertIn('domain="restaurant"', restaurant)
        self.assertIn('title="Pagamento"', restaurant)
        self.assertTrue((ROOT / "assets" / "icons" / "credit-card.svg").exists())

    def test_stay_card_uses_restaurant_style_subsection_panels_without_domain_unification(self):
        self.assertIn('class="stay-card__more"', STAY)
        self.assertIn('summary>Preço, datas e acomodação</summary>', STAY)
        self.assertIn('modifier="stay-card__fact"', STAY)
        self.assertIn('modifier="stay-card__fact"', STAY)
        self.assertNotIn('content_class=', STAY)
        self.assertEqual(STAY.count("include trip/info-section.html"), 2)
        self.assertNotIn('<dl class="stay-card__fact">', STAY)
        self.assertIn('<dt>', STAY)
        self.assertIn('<dd>', STAY)
        self.assertNotIn('<section class="stay-card__fact">', STAY)
        self.assertIn('stay-card__caution', STAY)
        self.assertIn('class="entity-card stay-card stay-card--{{ priority | escape }}"', STAY)
        self.assertIn('.stay-card__facts { display: grid', SCSS)


class SharedVisualContractTests(unittest.TestCase):
    def test_entity_card_is_the_shared_outer_visual_contract(self):
        restaurant = (ROOT / "_includes" / "trip" / "restaurant-card.html").read_text(encoding="utf-8")
        self.assertIn('class="entity-card restaurant-card restaurant-card--compact"', restaurant)
        self.assertIn('class="entity-card stay-card stay-card--{{ priority | escape }}"', STAY)
        self.assertRegex(SCSS, r"\.entity-card\s*\{[^}]*border:[^}]*border-radius:[^}]*background:")
        self.assertNotRegex(SCSS, r"\.restaurant-card--compact\s*\{[^}]*border:")
        self.assertNotRegex(SCSS, r"\.stay-card\s*\{[^}]*border:")

    def test_info_section_is_shared_without_sharing_domain_content(self):
        info = (ROOT / "_includes" / "trip" / "info-section.html").read_text(encoding="utf-8")
        restaurant = (ROOT / "_includes" / "trip" / "restaurant-card.html").read_text(encoding="utf-8")
        self.assertIn('info-section--{{ info_variant }} {{ info_layout_class }}', info)
        self.assertIn('include.variant | default: "default"', info)
        self.assertIn('info_variant == "highlight"', info)
        self.assertIn("info-section__title", info)
        self.assertIn("info-section__content", info)
        self.assertIn('include.modifier | default: ""', info)
        self.assertIn('include.content_html', info)
        self.assertIn('include.icon_src', info)
        self.assertNotIn('include.class', info)
        self.assertNotIn('include.title_class', info)
        self.assertNotIn('include.content_class', info)
        self.assertNotIn('include.content }}', info)
        self.assertEqual(restaurant.count("include trip/info-section.html"), 6)
        self.assertEqual(STAY.count("include trip/info-section.html"), 2)
        self.assertIn('title="Preço e datas"', STAY)
        self.assertIn('title="Quarto e privacidade"', STAY)
        self.assertIn('title="Pagamento"', restaurant)
        resolver = (ROOT / "_includes" / "trip" / "section-icon.html").read_text(encoding="utf-8")
        self.assertIn("credit-card.svg", resolver)
        self.assertIn(".info-section {", SCSS)
        self.assertIn(".info-section__title", SCSS)
        self.assertIn(".info-section__content", SCSS)

    def test_info_section_supports_highlight_variant_without_alert_semantics(self):
        info = (ROOT / "_includes" / "trip" / "info-section.html").read_text(encoding="utf-8")
        food = (ROOT / "_includes" / "trip" / "food-card.html").read_text(encoding="utf-8")
        self.assertIn('info-section--{{ info_variant }}', info)
        self.assertIn('info_variant == "highlight"', info)
        self.assertIn('food_detail_id == "where_to_find"', food)
        self.assertIn('food_detail_variant = "highlight"', food)
        self.assertIn("variant=food_detail_variant", food)
        self.assertNotIn('food-card__where', food)
        self.assertIn('.info-section.info-section--highlight {', SCSS)
        self.assertIn('border-left: 3px solid var(--ds-semantic-color-accent)', SCSS)
        self.assertIn('.info-section--highlight .info-section__title', SCSS)
        highlight_css = SCSS[SCSS.index("/* Variante highlight"):]
        highlight_rule = re.search(r"\.info-section--highlight\s*\{([^}]*)\}", highlight_css, re.S)
        self.assertIsNotNone(highlight_rule)
        self.assertNotRegex(highlight_rule.group(1), r"margin-top\s*:")
        self.assertIn(".food-card--dish .info-section.info-section--highlight { margin-top:", SCSS)

    def test_info_section_supports_stack_and_inline_content_layouts(self):
        info = (ROOT / "_includes" / "trip" / "info-section.html").read_text(encoding="utf-8")
        restaurant = (ROOT / "_includes" / "trip" / "restaurant-card.html").read_text(encoding="utf-8")
        self.assertIn('include.content_layout | default: "stack"', info)
        self.assertIn('info-section--layout-inline', info)
        self.assertIn('info-section--layout-stack', info)
        self.assertIn('.info-section--layout-inline .info-section__content', SCSS)
        self.assertIn('flex-wrap: wrap', SCSS)
        self.assertIn('flex-direction: column', SCSS)
        self.assertIn('title="Endereço e contato"', restaurant)
        self.assertIn('title="Fontes e canais"', restaurant)
        self.assertIn('content_layout=include.contact_layout', restaurant)
        self.assertIn('content_layout=include.sources_layout', restaurant)
        self.assertEqual(restaurant.count("include trip/info-section.html"), 6)

    def test_stay_info_section_keeps_semantic_h6_title_and_neutral_content_wrapper(self):
        validator = (ROOT / "scripts" / "validate_trip_dom.py").read_text(encoding="utf-8")
        self.assertIn('descendants(panel, "h6")', validator)
        self.assertIn("título H6", validator)
        self.assertNotIn('<dl class="stay-card__fact">', STAY)
        self.assertIn("<dt>", STAY)
        self.assertIn("<dd>", STAY)
        self.assertNotIn('<section class="stay-card__fact">', STAY)

    def test_info_section_supports_validated_semantic_heading_tags(self):
        info = (ROOT / "_includes" / "trip" / "info-section.html").read_text(encoding="utf-8")
        for level in ("h2", "h3", "h4", "h5", "h6"):
            self.assertIn(f'when "{level}"', info)
        self.assertIn('default: "p"', info)
        self.assertIn('title_tag="h6"', STAY)
        for filename in ("food-card.html", "experience-card.html", "restaurant-card.html"):
            content = (ROOT / "_includes" / "trip" / filename).read_text(encoding="utf-8")
            self.assertIn("title_tag=detail_title_tag", content)

    def test_food_card_uses_info_section_and_keeps_food_alert_outside_disclosure(self):
        food = (ROOT / "_includes" / "trip" / "food-card.html").read_text(encoding="utf-8")
        self.assertEqual(food.count("include trip/info-section.html"), 1)
        details_start = food.index('<details class="food-card__more">')
        details_end = food.index("</details>", details_start)
        caution = food.index('class="food-card__caution" severity="warning"')
        self.assertTrue(caution < details_start or caution > details_end)
        self.assertNotIn("include.caution", food[details_start:details_end])
        self.assertIn("variant=food_detail_variant", food)
        self.assertNotIn("food-card__links", food)

    def test_dom_validator_accepts_info_section_heading_and_neutral_title_contract(self):
        validator = (ROOT / "scripts" / "validate_trip_dom.py").read_text(encoding="utf-8")
        self.assertIn('has_class(node, "info-section") and has_class(node, detail_class)', validator)
        self.assertIn('node.tag != "h6"', validator)
        self.assertIn('and has_class(node, "info-section__title")', validator)
        self.assertIn('"p", "h2", "h3", "h4", "h5", "h6"', validator)
        self.assertIn('"restaurant-card": "restaurant-card__detail"', validator)
        self.assertIn('detail_class = detail_classes[card_class]', validator)

    def test_experience_detail_surface_is_not_limited_to_feature_modifier(self):
        self.assertIn(".experience-card__detail {", SCSS)
        self.assertNotIn(".experience-card--feature .experience-card__detail {", SCSS)

    def test_experience_card_highlights_only_the_semantic_itinerary_fit_field(self):
        experience = (ROOT / "_includes" / "trip" / "experience-card.html").read_text(encoding="utf-8")
        self.assertIn('when "itinerary_fit"', experience)
        self.assertIn('experience_detail_variant = "highlight"', experience)
        self.assertIn('title=experience_detail_title', experience)
        self.assertIn('variant=experience_detail_variant', experience)
        self.assertIn('assign experience_detail_variant = "default"', experience)
        self.assertIn('assign experience_detail_title = "Como encaixar no roteiro"', experience)
        self.assertNotIn("experience_detail_title_normalized", experience)

    def test_experience_card_uses_info_section_without_changing_detail_hierarchy(self):
        experience = (ROOT / "_includes" / "trip" / "experience-card.html").read_text(encoding="utf-8")
        self.assertEqual(experience.count("include trip/info-section.html"), 1)
        self.assertIn('when 5 or "5"', experience)
        self.assertIn('assign detail_title_tag = "h6"', experience)
        self.assertIn('when 4 or "4"', experience)
        self.assertIn('assign detail_title_tag = "h5"', experience)
        self.assertIn('title_tag=detail_title_tag', experience)


    def test_subsection_icons_are_resolved_from_semantic_titles_not_slot_positions(self):
        resolver = (ROOT / "_includes" / "trip" / "section-icon.html").read_text(encoding="utf-8")
        cases = {
            "experience": ("observar", "eye.svg", "conforto", "shield-check.svg"),
            "food": ("ingrediente", "leaf.svg", "preparo", "cooking-pot.svg"),
            "restaurant": ("funcionamento", "clock.svg", "pagamento", "credit-card.svg"),
        }
        for domain, (first_title, first_icon, second_title, second_icon) in cases.items():
            self.assertIn(f'when "{domain}"', resolver)
            self.assertIn(f'section_title contains "{first_title}"', resolver)
            self.assertIn(first_icon, resolver)
            self.assertIn(f'section_title contains "{second_title}"', resolver)
            self.assertIn(second_icon, resolver)
        visit_icons = {
            "route": "footsteps.svg",
            "alternatives": "bus.svg",
            "operating_conditions": "clock.svg",
            "precautions": "shield-check.svg",
            "itinerary_fit": "calendar-check.svg",
        }
        visit_component = (ROOT / "_includes" / "trip" / "visit-card.html").read_text(encoding="utf-8")
        self.assertIn('key=visit_detail_id', visit_component)
        for key, icon in visit_icons.items():
            self.assertIn(f'when "{key}"', resolver)
            self.assertIn(icon, resolver)
        for filename, domain in (
            ("visit-card.html", "visit"),
            ("experience-card.html", "experience"),
            ("food-card.html", "food"),
            ("restaurant-card.html", "restaurant"),
        ):
            component = (ROOT / "_includes" / "trip" / filename).read_text(encoding="utf-8")
            self.assertIn(f'domain="{domain}"', component)
            self.assertNotIn("{% case slot %}", component)
        self.assertIn('assign section_icon = "info.svg"', resolver)

    def test_food_and_restaurant_subsection_titles_are_not_tied_to_detail_slots(self):
        food = (ROOT / "_includes" / "trip" / "food-card.html").read_text(encoding="utf-8")
        restaurant = (ROOT / "_includes" / "trip" / "restaurant-card.html").read_text(encoding="utf-8")
        self.assertIn('assign food_detail_title = "Onde encontrar"', food)
        self.assertIn('when "where_to_find"', food)
        self.assertIn('title="Endereço e contato"', restaurant)
        self.assertIn('title="Fontes e canais"', restaurant)
        self.assertNotIn('icon="/assets/icons/leaf.svg"', food)
        self.assertNotIn('icon="/assets/icons/cooking-pot.svg"', food)
        self.assertNotIn('icon="/assets/icons/utensils.svg"', restaurant)
        self.assertNotIn('icon="/assets/icons/clock.svg"', restaurant)


    def test_semantic_resolver_handles_canonical_food_and_restaurant_titles(self):
        resolver = (ROOT / "_includes" / "trip" / "section-icon.html").read_text(encoding="utf-8")
        self.assertIn('section_title contains "composição"', resolver)
        self.assertIn('section_title contains "experiência"', resolver)
        self.assertIn('section_title contains "onde "', resolver)
        self.assertIn('section_title contains "pagamento"', resolver)
        self.assertIn('assign section_icon = "credit-card.svg"', resolver)
        self.assertNotIn('section_title contains "funcionamento" and section_title contains "preço" and section_title contains "pagamento"', resolver)
        self.assertIn('assign section_icon = "info.svg"', resolver)


    def test_trip_facts_uses_distinct_general_and_financial_components(self):
        trip_facts = (ROOT / "_includes" / "trip" / "trip-facts.html").read_text(encoding="utf-8")
        trip_fact = (ROOT / "_includes" / "trip" / "trip-fact.html").read_text(encoding="utf-8")
        financial = (ROOT / "_includes" / "trip" / "financial-indicator.html").read_text(encoding="utf-8")
        layout = (ROOT / "_layouts" / "trip.html").read_text(encoding="utf-8")
        egypt = (ROOT / "trips" / "egito.md").read_text(encoding="utf-8")
        for key, icon in (
            ("duration", "clock.svg"),
            ("accommodation", "bed.svg"),
            ("base-cities", "map-pin.svg"),
            ("period", "calendar-check.svg"),
            ("origin-return", "route.svg"),
            ("budget", "price-tag.svg"),
        ):
            self.assertIn(key, trip_facts)
            self.assertIn(icon, trip_facts)
            self.assertIn(f'key: "{key}"', egypt)
        self.assertIn('include trip/trip-fact.html', trip_facts)
        self.assertIn('include trip/financial-indicator.html', trip_facts)
        self.assertIn('fact_key == "budget"', trip_facts)
        self.assertNotIn('include components/indicator.html', trip_facts)
        self.assertIn('class="trip-fact"', trip_fact)
        self.assertIn('class="financial-indicator"', financial)
        self.assertIn('include trip/trip-facts.html facts=page.facts budget_note=page.budget_note', layout)
        self.assertIn('class="trip-facts__grid"', trip_facts)

class AdditionalVisualContractTests(unittest.TestCase):
    def test_alert_component_has_safe_severity_and_accessible_roles(self):
        alert = (ROOT / "_includes" / "components" / "alert.html").read_text(encoding="utf-8")
        self.assertIn('assign alert_severity = include.severity | default: "neutral"', alert)
        self.assertIn('alert_severity == "warning" or alert_severity == "critical"', alert)
        self.assertIn('role="{{ alert_role }}"', alert)
        self.assertIn('aria-live="assertive"', alert)
        self.assertIn('include.content', alert)
        self.assertIn(".atlas-alert--warning", SCSS)
        self.assertIn(".atlas-alert--critical", SCSS)

    def test_info_section_restricts_title_and_layout_and_requires_content(self):
        info = (ROOT / "_includes" / "trip" / "info-section.html").read_text(encoding="utf-8")
        self.assertIn('unless info_title_tag == "p"', info)
        self.assertIn('info_title_tag == "h6"', info)
        self.assertIn('info_content_layout == "inline"', info)
        self.assertIn('if include.title and include.content_html', info)

    def test_transport_recommendation_tags_use_distinct_semantic_variants(self):
        for variant in ("preferred", "reference", "alternative", "conditional", "unconfirmed", "not_recommended", "not_approved"):
            self.assertIn(f".transport-option__tag--{variant}", SCSS)
        self.assertIn(".transport-option--preferred", SCSS)
        self.assertIn("background: var(--ds-semantic-color-surface-success)", SCSS)
        self.assertIn(".transport-option--alternative", SCSS)
        self.assertIn("background: var(--ds-semantic-color-surface-card)", SCSS)

    def test_transport_comparison_omits_empty_criteria_and_repeated_source_metadata(self):
        visit = (ROOT / "_includes" / "trip" / "visit-card.html").read_text(encoding="utf-8")
        transport = (ROOT / "_includes" / "trip" / "transport-comparison.html").read_text(encoding="utf-8")
        self.assertIn(".transport-card__heading h4", SCSS)
        self.assertIn('class="visit-card__transport visit-transport-section"', transport)
        self.assertNotIn('class="transport-comparison"', visit)
        self.assertIn("trip/transport-comparison.html", visit)
        self.assertIn("include.transport_options", visit)
        self.assertNotIn("include.origin", visit)
        self.assertNotIn("include.destination", visit)
        for field in ("option_cost", "option_comfort", "option_frequency", "option_connection_risk"):
            self.assertIn(f"if {field}.size > 0", transport)
        self.assertNotIn('class="transport-card__sources"', transport)

    def test_base_transfer_statuses_have_distinct_textual_variants(self):
        layout = (ROOT / "_layouts" / "trip.html").read_text(encoding="utf-8")
        self.assertIn('trip-transfer__status--{{ transfer_status_state | escape }}', layout)
        self.assertIn('transfer.status_state', layout)
        self.assertIn('stage.transfer_after.status_state', layout)
        self.assertNotIn('transfer_status_variant', layout)
        self.assertNotIn('status_text', layout)
        self.assertNotIn('contains "avaliação"', layout)
        self.assertNotIn('contains "confirmar"', layout)
        self.assertNotIn('contains "modal-base"', layout)
        for variant in ("preferred", "reference", "review", "pending"):
            self.assertIn(f".trip-transfer__status--{variant}", SCSS)


if __name__ == "__main__":
    unittest.main()
