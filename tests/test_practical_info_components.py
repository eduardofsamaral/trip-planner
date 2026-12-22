from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]


def read(path):
    return (ROOT / path).read_text(encoding="utf-8")


def test_both_pilots_use_shared_practical_and_emergency_components():
    egypt = read("trips/egito.md")
    morocco = read("trips/marrocos.md")
    for trip in (egypt, morocco):
        assert "trip/practical-info-card.html" in trip
        assert "trip/emergency-contact.html" in trip
        assert 'class="emergency-contacts" role="group"' in trip
        assert "Informações práticas e contingências" in trip
        assert 'include components/alert.html severity="warning"' in trip


def test_egypt_contacts_include_fire_and_keep_only_shared_component_markup():
    egypt = read("trips/egito.md")
    assert 'number="180"' in egypt
    assert "Apoio turístico e polícia turística" in egypt
    assert "Assistência consular brasileira" in egypt
    assert '<article class="emergency-contact"' not in egypt


def test_emergency_contact_component_has_named_fields_and_accessible_order():
    component = read("_includes/trip/emergency-contact.html")
    assert 'class="emergency-contact' in component
    assert "include.name" in component
    assert "<h6>{{ include.name | escape }}</h6>" in component
    assert "include.number" in component
    assert "include.coverage" in component
    assert "include.note" in component
    assert "include.url" in component
    assert 'target="_blank" rel="noopener noreferrer"' in component
    assert 'aria-hidden="true"' in component


def test_practical_info_card_is_a_named_thematic_component():
    component = read("_includes/trip/practical-info-card.html")
    assert 'class="practical-card"' in component
    assert "include.title" in component
    assert "include.content_html" in component
    assert "<h4>{{ include.title | escape }}</h4>" in component
    assert 'aria-hidden="true"' in component


def test_morocco_emergency_dialing_disagreement_is_not_explained_as_mobile_vs_fixed():
    morocco = read("trips/marrocos.md")
    assert "GOV.UK e Smartraveller listam" in morocco
    assert "France Diplomatie lista" in morocco
    assert "não permitem afirmar que a diferença corresponda a telefone móvel versus fixo" in morocco
    assert "190 (móvel) / 19 (fixo)" not in morocco
    assert "150 (móvel) / 15 (fixo)" not in morocco


def test_redundant_morocco_safety_checklist_is_removed_but_document_checklist_remains():
    morocco = read("trips/marrocos.md")
    assert "Checklist de segurança e preparação" not in morocco
    assert "Checklist de documentos e entrada" in morocco
    assert "Confirmar credenciais, avaliações e inclusões da excursão compartilhada" not in morocco


def test_practical_cards_keep_health_and_accessibility_information_in_egypt():
    egypt = read("trips/egito.md")
    assert 'title="Saúde e prevenção"' in egypt
    assert 'title="Acessibilidade e mobilidade"' in egypt
    assert "areia, pedra, degraus, rampas íngremes e pouca sombra" in egypt


def test_consular_contacts_are_not_duplicated_outside_morocco_contact_cards():
    morocco = read("trips/marrocos.md")
    assert 'name="Embaixada do Brasil em Rabat · Setor Consular"' in morocco
    assert "Plantão Consular no Marrocos:" not in morocco
    assert "Telefone geral da Embaixada:" not in morocco
