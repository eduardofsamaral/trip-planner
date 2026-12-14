---
layout: page
title: "Planejador de Viagens"
permalink: /
---

O **Atlas Pessoal de Viagens** reúne o índice central e os roteiros individuais de 14 viagens em desenvolvimento. Cada roteiro preserva decisões, alternativas e pendências sem confundir planejamento com reserva.

![Painel de acompanhamento dos roteiros](assets/painel-viagens.svg)

## Comece pelo Atlas

O [Atlas Pessoal de Viagens]({{ '/docs/Atlas_Pessoal_de_Viagens_mestre.md' | relative_url }}) apresenta o estado de cada viagem, decisões estruturais, agrupamentos e pendências prioritárias.

## Roteiros individuais

{% assign trip_pages = site.pages | where_exp: "page", "page.trip_id != nil" | sort: "trip_id" %}
{% for trip in trip_pages %}
- [Viagem {{ trip.trip_id }} — {{ trip.trip_name }}]({{ trip.url | relative_url }})
{% endfor %}

## Como interpretar o planejamento

- **Desejado / em pesquisa:** destino ou logística ainda em avaliação.
- **Em desenvolvimento / planejado:** estrutura de roteiro em elaboração, ainda sujeita a revisão.
- **Reservado:** somente quando houver serviço efetivamente contratado.
- **Realizado:** viagem concluída.

Todas as viagens consideram Recife (REC) como origem e retorno, com limite de 30 dias corridos porta a porta, salvo exceção expressamente aprovada. A publicação deste site não significa que passagens, hospedagens ou passeios estejam reservados.

## Documentação e método

- [Sobre o projeto]({{ '/sobre/' | relative_url }})
- [Método de planejamento]({{ '/metodo/planejamento/' | relative_url }})
- [Padrão visual compartilhado]({{ '/metodo/padrao-visual/' | relative_url }})
- [Guia de atrações]({{ '/metodo/atracoes/' | relative_url }})
- [Guia de gastronomia]({{ '/metodo/gastronomia/' | relative_url }})
