"""WCAG contrast checks calculated from the effective Design System CSS tokens."""

import math
import re
from pathlib import Path


SCSS_PATH = Path("assets/main.scss")


def _root_tokens():
    scss = SCSS_PATH.read_text(encoding="utf-8")
    root = re.search(r":root\s*\{(?P<body>.*?)\n\}", scss, re.DOTALL)
    assert root, "The :root token block must exist in assets/main.scss"
    return dict(
        (name, value.strip())
        for name, value in re.findall(
            r"(--[a-zA-Z0-9_-]+)\s*:\s*([^;]+);", root.group("body")
        )
    )


def _resolve_token(token, tokens, seen=()):
    assert token in tokens, f"Missing required CSS token: {token}"
    assert token not in seen, f"Cyclic CSS token reference: {' -> '.join((*seen, token))}"
    value = tokens[token]
    reference = re.fullmatch(r"var\(\s*(--[a-zA-Z0-9_-]+)\s*\)", value)
    if reference:
        return _resolve_token(reference.group(1), tokens, (*seen, token))
    return _parse_opaque_srgb(value, token)


def _parse_opaque_srgb(value, token):
    value = value.strip()
    short_hex = re.fullmatch(r"#([0-9a-fA-F]{3})", value)
    full_hex = re.fullmatch(r"#([0-9a-fA-F]{6})", value)
    if short_hex:
        value = "#" + "".join(char * 2 for char in short_hex.group(1))
        full_hex = re.fullmatch(r"#([0-9a-fA-F]{6})", value)
    if full_hex:
        raw = full_hex.group(1)
        return tuple(int(raw[index:index + 2], 16) / 255 for index in (0, 2, 4))

    rgb = re.fullmatch(
        r"rgba?\(\s*(\d+(?:\.\d+)?)\s*,\s*"
        r"(\d+(?:\.\d+)?)\s*,\s*(\d+(?:\.\d+)?)"
        r"(?:\s*,\s*(\d+(?:\.\d+)?))?\s*\)",
        value,
    )
    if rgb:
        channels = tuple(float(rgb.group(index)) / 255 for index in (1, 2, 3))
        alpha = float(rgb.group(4)) if rgb.group(4) is not None else 1
        assert math.isclose(alpha, 1), (
            f"{token} is translucent; resolve it against its actual backdrop "
            "before using it in a contrast pair"
        )
        assert all(0 <= channel <= 1 for channel in channels), (
            f"{token} has an out-of-range sRGB channel: {value}"
        )
        return channels

    raise AssertionError(
        f"Unsupported or non-opaque color for {token}: {value!r}. "
        "Extend the parser deliberately rather than skipping the contrast check."
    )


def _linearize(channel):
    return channel / 12.92 if channel <= 0.04045 else ((channel + 0.055) / 1.055) ** 2.4


def _relative_luminance(rgb):
    red, green, blue = (_linearize(channel) for channel in rgb)
    return 0.2126 * red + 0.7152 * green + 0.0722 * blue


def _contrast_ratio(foreground, background, tokens):
    foreground_rgb = _resolve_token(foreground, tokens)
    background_rgb = _resolve_token(background, tokens)
    first, second = sorted(
        (_relative_luminance(foreground_rgb), _relative_luminance(background_rgb)),
        reverse=True,
    )
    return (first + 0.05) / (second + 0.05)


def _assert_pairs_meet_threshold(pairs, threshold, tokens):
    failures = []
    for label, foreground, background in pairs:
        ratio = _contrast_ratio(foreground, background, tokens)
        if ratio + 1e-9 < threshold:
            failures.append(
                f"{label}: {foreground} on {background} = {ratio:.2f}:1 "
                f"(required {threshold:.1f}:1)"
            )
    assert not failures, "WCAG contrast regressions:\n- " + "\n- ".join(failures)


def test_wcag_contrast_formula_matches_reference_values():
    black = (0.0, 0.0, 0.0)
    white = (1.0, 1.0, 1.0)
    tokens = {"black": "#000000", "white": "#ffffff", "gray": "#777777"}
    assert _relative_luminance(black) == 0
    assert _relative_luminance(white) == 1
    assert _contrast_ratio("black", "white", tokens) == 21
    assert _contrast_ratio("gray", "white", tokens) < 4.5


def test_normal_text_pairs_meet_wcag_aa_from_effective_css_tokens():
    tokens = _root_tokens()
    pairs = [
        ("Body text on page", "--ds-semantic-color-text-primary", "--ds-semantic-color-surface-page"),
        ("Body text on card", "--ds-semantic-color-text-primary", "--ds-semantic-color-surface-card"),
        ("Body text on soft surface", "--ds-semantic-color-text-primary", "--ds-semantic-color-surface-soft"),
        ("Body text on sand surface", "--ds-semantic-color-text-primary", "--ds-semantic-color-surface-sand"),
        ("Secondary text on page", "--ds-semantic-color-text-secondary", "--ds-semantic-color-surface-page"),
        ("Secondary text in chips", "--ds-semantic-color-text-secondary", "--ds-semantic-color-surface-card"),
        ("Secondary text on soft surface", "--ds-semantic-color-text-secondary", "--ds-semantic-color-surface-soft"),
        ("Secondary text on sand surface", "--ds-semantic-color-text-secondary", "--ds-semantic-color-surface-sand"),
        ("Circuit chapter text and title", "--ds-semantic-color-text-on-circuit", "--ds-semantic-color-circuit"),
        ("Neutral status and classification", "--ds-semantic-color-text-neutral", "--ds-semantic-color-surface-neutral"),
        ("Informational status and recommended chip", "--ds-semantic-color-text-info", "--ds-semantic-color-surface-info"),
        ("Success status", "--ds-semantic-color-text-success", "--ds-semantic-color-surface-success"),
        ("Warning status", "--ds-semantic-color-text-warning", "--ds-semantic-color-surface-warning"),
        ("Strong warning status", "--ds-semantic-color-text-warning-strong", "--ds-semantic-color-surface-warning"),
        ("Progress status", "--ds-semantic-color-text-progress", "--ds-semantic-color-surface-progress"),
        ("Danger status", "--ds-semantic-color-text-danger", "--ds-semantic-color-surface-danger"),
        ("Must-see priority chip", "--ds-semantic-color-text-priority-must-see", "--ds-semantic-color-surface-priority-must-see"),
        ("Primary indicator on card", "--ds-semantic-color-text-primary", "--ds-semantic-color-surface-card"),
        ("Primary alert text on neutral surface", "--ds-semantic-color-text-primary", "--ds-semantic-color-surface-neutral"),
        ("Default link on page", "--ds-semantic-color-accent-strong", "--ds-semantic-color-surface-page"),
        ("Hovered link on page", "--ds-semantic-color-accent", "--ds-semantic-color-surface-page"),
    ]
    _assert_pairs_meet_threshold(pairs, 4.5, tokens)


def test_large_text_pairs_meet_wcag_aa_from_effective_css_tokens():
    tokens = _root_tokens()
    pairs = [
        ("Large primary heading on page", "--ds-semantic-color-text-primary", "--ds-semantic-color-surface-page"),
        ("Large primary heading on card", "--ds-semantic-color-text-primary", "--ds-semantic-color-surface-card"),
        ("Large primary heading on soft surface", "--ds-semantic-color-text-primary", "--ds-semantic-color-surface-soft"),
    ]
    _assert_pairs_meet_threshold(pairs, 3.0, tokens)


def test_keyboard_focus_indicators_meet_non_text_contrast():
    tokens = _root_tokens()
    pairs = [
        ("Primary focus outline on page", "--ds-semantic-color-accent", "--ds-semantic-color-surface-page"),
        ("Primary focus outline on card", "--ds-semantic-color-accent", "--ds-semantic-color-surface-card"),
        ("Strong focus outline on page", "--ds-semantic-color-accent-strong", "--ds-semantic-color-surface-page"),
        ("Strong focus outline on card", "--ds-semantic-color-accent-strong", "--ds-semantic-color-surface-card"),
    ]
    _assert_pairs_meet_threshold(pairs, 3.0, tokens)


def test_contrast_pairs_resolve_through_semantic_tokens_to_primitive_values():
    tokens = _root_tokens()
    required = (
        "--ds-semantic-color-text-primary",
        "--ds-semantic-color-text-secondary",
        "--ds-semantic-color-text-on-circuit",
        "--ds-semantic-color-text-neutral",
        "--ds-semantic-color-text-info",
        "--ds-semantic-color-text-success",
        "--ds-semantic-color-text-warning",
        "--ds-semantic-color-text-warning-strong",
        "--ds-semantic-color-text-progress",
        "--ds-semantic-color-text-danger",
        "--ds-semantic-color-text-priority-must-see",
        "--ds-semantic-color-accent",
        "--ds-semantic-color-accent-strong",
        "--ds-semantic-color-circuit",
        "--ds-semantic-color-surface-page",
        "--ds-semantic-color-surface-card",
        "--ds-semantic-color-surface-soft",
        "--ds-semantic-color-surface-sand",
        "--ds-semantic-color-surface-neutral",
        "--ds-semantic-color-surface-info",
        "--ds-semantic-color-surface-success",
        "--ds-semantic-color-surface-warning",
        "--ds-semantic-color-surface-progress",
        "--ds-semantic-color-surface-danger",
        "--ds-semantic-color-surface-priority-must-see",
    )
    for token in required:
        assert _resolve_token(token, tokens)

def _selector_block(scss, selector):
    match = re.search(
        re.escape(selector) + r"\s*\{(?P<body>[^{}]*)\}", scss
    )
    assert match, f"Missing component rule: {selector}"
    return match.group("body")


def test_chip_indicator_and_auxiliary_component_pairs_are_currently_consumed():
    scss = SCSS_PATH.read_text(encoding="utf-8")
    chip = _selector_block(scss, ".atlas-chip")
    indicator = _selector_block(scss, ".atlas-indicator")
    badge = _selector_block(scss, ".atlas-classification-badge")
    alert = _selector_block(scss, ".atlas-alert")
    highlight = _selector_block(scss, ".info-section--highlight")

    assert "var(--ds-semantic-color-text-secondary)" in chip
    assert "var(--ds-semantic-color-surface-card)" in chip
    assert "var(--ds-semantic-color-text-primary)" in indicator
    assert "var(--ds-semantic-color-surface-card)" in indicator
    assert "var(--ds-semantic-color-text-neutral)" in badge
    assert "var(--ds-semantic-color-surface-neutral)" in badge
    assert "var(--ds-semantic-color-text-primary)" in alert
    assert "var(--ds-semantic-color-surface-neutral)" in alert
    assert "var(--ds-semantic-color-text-secondary)" in scss.split(
        ".info-section--highlight .info-section__title", 1
    )[1].split("}", 1)[0]
    assert "var(--ds-semantic-color-surface-soft)" in highlight


def test_focus_contrast_tokens_remain_in_visible_focus_rules():
    scss = SCSS_PATH.read_text(encoding="utf-8")
    focus_rules = [
        body
        for selector, body in re.findall(r"([^{}]+)\{([^{}]*)\}", scss)
        if ":focus-visible" in selector
    ]
    combined = "\n".join(focus_rules)
    assert focus_rules, "Visible keyboard focus rules must remain present"
    assert "var(--ds-semantic-color-accent)" in combined
    assert "var(--ds-semantic-color-accent-strong)" in combined

