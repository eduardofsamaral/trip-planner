---
layout: page
title: "Roteiros de viagem"
permalink: /viagens/
---

Este índice reúne os documentos individuais. O estado de cada roteiro é o registrado no próprio documento e no [Atlas mestre]({{ '/atlas/' | relative_url }}).

{% assign trip_pages = site.pages | where_exp: "page", "page.number != nil or page.trip_id != nil or page.id != nil" | sort: "path" %}
{% for trip in trip_pages %}
{% assign item_id = trip.number | default: trip.trip_id | default: trip.id %}
{% assign item_name = trip.title | default: trip.trip_name %}
- [Viagem {{ item_id }} — {{ item_name }}]({{ trip.url | relative_url }})
{% endfor %}

[← Voltar ao início]({{ '/' | relative_url }})
