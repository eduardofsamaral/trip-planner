from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
ALERT = ROOT / "_includes" / "components" / "alert.html"
STYLES = ROOT / "assets" / "main.scss"


def test_alert_has_a_bounded_severity_api_and_safe_fallback():
    alert = ALERT.read_text(encoding="utf-8")
    assert 'include.severity | default: "neutral"' in alert
    assert 'alert_severity == "warning" or alert_severity == "critical"' in alert
    assert 'assign alert_severity = "neutral"' in alert
    assert 'include.title | default: "Atenção"' in alert
    assert "if alert_title and include.content" in alert
    assert 'class="atlas-alert atlas-alert--{{ alert_severity }}' in alert
    assert 'aria-label="{{ alert_title | escape }}"' in alert
    assert "{{ alert_title | escape }}" in alert


def test_alert_uses_non_intrusive_and_assertive_semantics_by_severity():
    alert = ALERT.read_text(encoding="utf-8")
    assert 'assign alert_role = "note"' in alert
    assert 'if alert_severity == "critical"' in alert
    assert 'assign alert_role = "alert"' in alert
    assert 'role="{{ alert_role }}"' in alert
    assert 'aria-live="assertive"' in alert


def test_alert_severities_use_their_own_semantic_tokens():
    styles = STYLES.read_text(encoding="utf-8")
    warning = styles.split(".atlas-alert--warning {", 1)[1].split(".atlas-alert--critical", 1)[0]
    critical = styles.split(".atlas-alert--critical {", 1)[1].split("}", 1)[0]
    assert "var(--ds-semantic-color-border-warning)" in warning
    assert "var(--ds-semantic-color-surface-warning)" in warning
    assert "var(--ds-semantic-color-text-warning)" in warning
    assert "var(--ds-semantic-color-border-danger)" in critical
    assert "var(--ds-semantic-color-surface-danger)" in critical
    assert "var(--ds-semantic-color-text-danger)" in critical
    assert "color-warning" not in critical


def test_domain_alerts_are_composed_from_the_shared_component_and_stay_visible():
    for relative in (
        "_includes/trip/food-card.html",
        "_includes/trip/restaurant-card.html",
        "_includes/trip/stay-card.html",
    ):
        source = (ROOT / relative).read_text(encoding="utf-8")
        marker = '{% include components/alert.html'
        assert marker in source, relative
        alert_index = source.index(marker)
        last_details_close = source.rfind("</details>", 0, alert_index)
        assert last_details_close >= 0, relative
        assert alert_index > last_details_close, relative
        assert "atlas-alert" not in source, relative
