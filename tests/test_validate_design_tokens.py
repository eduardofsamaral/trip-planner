from pathlib import Path

import scripts.validate_design_tokens as validator


def test_geometry_is_component_local():
    for prop, value in (("margin", "1rem"), ("padding", "12px"),
                        ("gap", ".75rem"), ("row-gap", "1rem"),
                        ("column-gap", "2rem")):
        assert not validator.should_report_declaration(prop, value)


def test_shared_identity_requires_tokens():
    for prop, value in (("color", "#123456"), ("background-color", "#fff"),
                        ("font-size", "1.2rem"), ("font-weight", "600"),
                        ("line-height", "1.4"), ("border-radius", "8px"),
                        ("box-shadow", "0 2px 4px #000")):
        assert validator.should_report_declaration(prop, value)


def test_semantic_tokens_and_neutral_values_are_allowed():
    assert not validator.should_report_declaration("color", "var(--ds-semantic-color-text)")
    for prop, value in (("color", "inherit"), ("background", "transparent"),
                        ("border", "0"), ("border-left", "none"),
                        ("border-radius", "0"), ("outline", "none")):
        assert not validator.should_report_declaration(prop, value)


def test_functional_decorations_and_opacity_are_local():
    assert not validator.should_report_declaration("text-decoration", "underline")
    assert not validator.should_report_declaration("opacity", ".86")


def test_geometry_and_functional_properties_are_not_visual_gates():
    assert "margin" not in validator.VISUAL_PROPERTIES
    assert "padding" not in validator.VISUAL_PROPERTIES
    assert "gap" not in validator.VISUAL_PROPERTIES
    assert "text-decoration" not in validator.VISUAL_PROPERTIES
