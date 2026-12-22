import re
from pathlib import Path


def test_visa_status_uses_explicit_semantic_state_and_matching_tokens():
    scss = Path("assets/main.scss").read_text(encoding="utf-8")
    component = Path("_includes/trip/visa-card.html").read_text(encoding="utf-8")

    assert 'visa.status_state == "success"' in component
    assert 'visa.status_state == "progress"' in component
    assert 'visa.status_state == "warning"' in component
    assert "visa-card__state--{{ visa_state_class }}" in component

    success = scss.split(".visa-card__state--success {", 1)[1].split("}", 1)[0]
    progress = scss.split(".visa-card__state--progress {", 1)[1].split("}", 1)[0]
    warning = scss.split(".visa-card__state--warning {", 1)[1].split("}", 1)[0]
    base = scss.split(".visa-card__state {", 1)[1].split("}", 1)[0]

    assert "var(--ds-semantic-color-text-success)" in success
    assert "var(--ds-semantic-color-surface-success)" in success
    assert "var(--ds-semantic-color-text-progress)" in progress
    assert "var(--ds-semantic-color-surface-progress)" in progress
    assert "var(--ds-semantic-color-text-warning-strong)" in warning
    assert "var(--ds-semantic-color-surface-warning)" in warning
    assert "var(--ds-semantic-color-text-neutral)" in base
    assert "var(--ds-semantic-color-surface-neutral)" in base
    assert "color-warning" not in base


def test_visa_card_optional_official_procedure_link_is_paired_and_nonduplicative():
    component = Path("_includes/trip/visa-card.html").read_text(encoding="utf-8")
    assert "visa.procedure_url and visa.procedure_label" in component
    assert 'href="{{ visa.procedure_url | escape }}"' in component
    assert "{{ visa.procedure_label | escape }}" in component
    assert "visa.source_url" in component
    assert "visa.reconfirmation" in component


def test_all_current_visa_cards_declare_their_semantic_state():
    trip_files = sorted(Path("trips").glob("*.md"))
    visa_cards = {}
    for path in trip_files:
        content = path.read_text(encoding="utf-8")
        match = re.search(r"(?ms)^visa_status:\s*\n((?:^[ \t]+.*\n?)*)", content)
        if match:
            state = re.search(r'(?m)^  status_state:\s*"(success|progress|warning|neutral)"\s*$', match.group(1))
            assert state, f"{path}: visa_status precisa declarar status_state"
            visa_cards[path.name] = state.group(1)

    assert visa_cards == {"egito.md": "progress", "marrocos.md": "success"}
