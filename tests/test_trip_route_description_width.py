from pathlib import Path


def test_trip_route_description_uses_available_heading_width():
    scss = Path("assets/main.scss").read_text(encoding="utf-8")
    block = scss.split(".trip-route__heading p:last-child {", 1)[1].split("}", 1)[0]

    assert "max-width" not in block
    assert "margin: 0" in block
    assert "var(--ds-semantic-color-text-secondary)" in block
