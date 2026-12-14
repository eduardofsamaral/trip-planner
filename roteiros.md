---
layout: page
title: "Roteiros de viagem"
permalink: /viagens/
---

Este índice reúne os documentos individuais. O estado de cada roteiro é o registrado no próprio documento e no [Atlas mestre]({{ '/atlas/' | relative_url }}).

{% assign trip_pages = site.pages | where_exp: "page", "page.trip_id != nil" | sort: "trip_id" %}
{% for trip in trip_pages %}
- [Viagem {{ trip.trip_id }} — {{ trip.trip_name }}]({{ trip.url | relative_url }})
{% endfor %}

[← Voltar ao início]({{ '/' | relative_url }})
