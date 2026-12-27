---
title: "Roteiro sintético — Cidade Alfa"
planning_status: research
site_visibility: public
publication: marked
trip_window:
  start: "2027-04-01"
  end: "2027-04-03"
budget:
  minimum: 120
  maximum: 180
  currency: BRL
excursion:
  title: "Circuito sintético de Cidade Alfa"
day_plan:
  title: "Dia sintético de visitas"
operations:
  lodging:
    name: Hospedaria Sintética Alfa
    stay_type: hotel
    certainty: estimate
    priority: recommended
    check_in: '2027-04-01'
    check_out: '2027-04-03'
    price: 280
    currency: BRL
  restaurant:
    name: Restaurante Sintético Beta
    price_level: moderate
    opening_hours_note: 'Todos os dias, 12h–22h (fixture)'
    payment_methods: [cash, card]
    certainty: fact
  food:
    name: Prato Sintético Gama
    description: Preparação tradicional fictícia para teste.
    ingredients: [grão sintético, ervas]
    allergens: [gluten]
    where_to_find:
      - scope: trip
        type: Restaurant
        id: synthetic-rich:restaurant:beta
    meal_period: dinner
  transport:
    first_leg:
      mode: train
      departure_local: '2027-04-02T08:00:00+02:00'
      arrival_local: '2027-04-02T09:10:00+02:00'
      duration_minutes: 70
      certainty: suggestion
    second_leg:
      mode: bus
      departure_local: '2027-04-02T10:40:00+02:00'
      arrival_local: '2027-04-02T11:25:00+02:00'
      duration_minutes: 45
      certainty: estimate
  emergency:
    service_type: consulate
    name: Atendimento Consular Sintético
    contact_kind: official
    channels:
      - type: phone
        value: '+00 000 000 000'
        purpose: emergência
      - type: email
        value: 'emergency@example.test'
    jurisdiction: País Sintético Alfa
    availability:
      status: requires_verification
      hours_note: Horário não confirmado.
      timezone: Europe/Paris
    languages: [pt, en]
    verification_date: '2026-12-20'
  route_stage:
    sequence: 1
    from:
      scope: shared
      type: Place
      id: place:city:sample-alpha
    to:
      scope: shared
      type: Place
      id: place:city:sample-delta
    notes: Trecho sintético contínuo entre duas cidades-base.
  city_editorial:
    title: Cidade Alfa
    summary: Cidade fictícia usada para validar conteúdo editorial de cidade.
    sections:
      cultural_identity: Identidade cultural inteiramente sintética.
      heritage:
        - Centro histórico fictício
      atmosphere: Atmosfera urbana inventada para teste.
      gastronomy:
        - Prato Sintético Gama
      experiences:
        - Caminhada pelo centro fictício
      route_role: Cidade-base inicial da rota sintética.
---

<!-- PUBLIC:START -->
# Cidade Alfa

<div class="attraction-card"><h3>Sítio Beta</h3><p>Observação sintética da experiência.</p></div>

## Experiência e logística

- Primeiro item da lista sintética
  - Subitem aninhado da lista
- Segundo item da lista sintética

| Campo | Valor |
| --- | --- |
| Acesso | Entrada sintética |
| Duração | 4 horas |

[Fonte oficial sintética](https://example.test/attraction)

![Imagem sintética do sítio](/assets/synthetic-site.jpg "Imagem de fixture")

### Histórico sintético

Decisão anterior sintética.

Decisão vigente sintética.
<!-- PUBLIC:END -->

<!-- INTERNAL:START -->
Nota interna sintética: preservar para auditoria, sem publicar.
<!-- INTERNAL:END -->
