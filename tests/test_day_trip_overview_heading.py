from pathlib import Path


def test_day_trip_overview_heading_stacks_description_below_title():
    scss = Path("assets/main.scss").read_text(encoding="utf-8")
    block = scss.split(".day-trip-overview__heading {", 1)[1].split("}", 1)[0]

    assert "flex-direction: column" in block
    assert "align-items: flex-start" in block
    assert "justify-content: space-between" not in block

    description = scss.split(".day-trip-overview__heading > p {", 1)[1].split("}", 1)[0]
    assert "margin: 0" in description
    assert "max-width" not in description
