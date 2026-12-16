---
layout: page
title: "Roteiros de viagem"
permalink: /viagens/
---

Este índice reúne os documentos individuais. O estado de cada roteiro é o registrado no próprio documento e no [Atlas mestre]({{ '/atlas/' | relative_url }}).

{% assign current_trip_pages = site.pages | where_exp: "page", "page.number != nil" %}
{% assign legacy_trip_pages = site.pages | where_exp: "page", "page.trip_id != nil" %}
{% assign trip_pages = current_trip_pages | concat: legacy_trip_pages | sort: "path" %}
{% for trip in trip_pages %}
{% assign item_number = trip.number | default: trip.trip_id %}
{% assign item_title = trip.title | default: trip.trip_name %}
- [Viagem {{ item_number }} — {{ item_title }}]({{ trip.url | relative_url }})
{% endfor %}

[← Voltar ao início]({{ '/' | relative_url }})
