---
layout: page
title: "Roteiros de viagem"
permalink: /viagens/
---

Este índice reúne os documentos individuais. O estado de cada roteiro é o registrado no próprio documento e no [Atlas mestre]({{ '/atlas/' | relative_url }}).

{% assign trip_pages = site.pages | where_exp: "page", "page.id != nil" | sort: "id" %}
{% for trip in trip_pages %}
- [Viagem {{ trip.id }} — {{ trip.name }}]({{ trip.url | relative_url }})
{% endfor %}

[← Voltar ao início]({{ '/' | relative_url }})
