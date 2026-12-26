import re
from pathlib import Path


def test_negative_letter_spacing_is_limited_to_documented_exceptions():
    stylesheet = Path("assets/main.scss").read_text(encoding="utf-8")
    rules = re.findall(r"([^{}]+)\{([^{}]*)\}", stylesheet, flags=re.S)
    negative_rules = []
    for selector, declarations in rules:
        if re.search(r"letter-spacing\s*:\s*-[\d.]+(?:em|px|rem)", declarations):
            negative_rules.append((selector.strip(), declarations))

    assert len(negative_rules) == 2, negative_rules
    selectors = [selector for selector, _ in negative_rules]
    assert any(".site-title" in selector for selector in selectors)
    assert any(".overview-stat strong" in selector for selector in selectors)


def test_editorial_heading_selectors_do_not_use_negative_tracking():
    stylesheet = Path("assets/main.scss").read_text(encoding="utf-8")
    editorial_selectors = [
        r"h1, h2, h3, h4, h5",
        r"\.home-hero h1",
        r"\.experience-region",
        r"\.trip-hero h1",
        r"\.trip-hero__subtitle",
        r"\.trip-content > h3",
        r"\.trip-content > h4",
        r"\.catalog-heading h2",
        r"\.trip-card__body h3",
    ]
    for selector in editorial_selectors:
        match = re.search(rf"{selector}\s*\{{([^{{}}]*)\}}", stylesheet)
        assert match, f"Seletor editorial ausente: {selector}"
        assert not re.search(r"letter-spacing\s*:\s*-[\d.]+(?:em|px|rem)", match.group(1)), selector
