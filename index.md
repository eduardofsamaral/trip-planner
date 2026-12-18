---
layout: default
title: "Planejador de Viagens"
permalink: /
---

<section class="home-hero" aria-labelledby="home-title">
  <div class="home-hero__copy">
    <p class="home-hero__eyebrow">Atlas digital de destinos e roteiros</p>
    <h1 id="home-title">Destinos que ganham forma. Viagens que fazem sentido.</h1>
    <p class="home-hero__lead">Um espaço para descobrir destinos, comparar possibilidades e transformar ideias em roteiros bem planejados — sem confundir pesquisa, planejamento e reserva.</p>
    <div class="home-hero__actions">
      <a class="atlas-button" href="#explorar-roteiros">Explorar viagens</a>
      <a class="atlas-text-link" href="{{ '/atlas/' | relative_url }}">Abrir o Atlas mestre <span aria-hidden="true">→</span></a>
    </div>
    <p class="home-hero__note">Da primeira ideia ao roteiro pronto para viajar.</p>
  </div>
  <div class="home-hero__mosaic" aria-label="Paisagens de destinos presentes no planejamento">
    <figure>
      <img src="https://commons.wikimedia.org/wiki/Special:FilePath/Bay_of_Kotor_-_Kotor.jpg?width=1000" alt="Baía de Kotor e a cidade histórica de Kotor, em Montenegro" fetchpriority="high">
      <figcaption>Baía de Kotor · <a href="https://commons.wikimedia.org/wiki/File:Bay_of_Kotor_-_Kotor.jpg" target="_blank" rel="noopener noreferrer">Ingo Mehling</a> · CC BY-SA 4.0</figcaption>
    </figure>
    <figure>
      <img src="https://commons.wikimedia.org/wiki/Special:FilePath/Marrakech.jpg?width=700" alt="Panorama de Marrakech ao entardecer" loading="lazy">
      <figcaption>Marrakech · <a href="https://commons.wikimedia.org/wiki/File:Marrakech.jpg" target="_blank" rel="noopener noreferrer">المصطفى كحلاوي</a> · CC BY-SA 4.0</figcaption>
    </figure>
    <figure>
      <img src="https://commons.wikimedia.org/wiki/Special:FilePath/Montreal,_Quebec_skyline.jpg?width=700" alt="Panorama urbano de Montreal, no Quebec" loading="lazy">
      <figcaption>Montreal · <a href="https://commons.wikimedia.org/wiki/File:Montreal,_Quebec_skyline.jpg" target="_blank" rel="noopener noreferrer">Quintin Soloviev</a> · CC BY 4.0</figcaption>
    </figure>
  </div>
</section>

{% assign current_trip_pages = site.pages | where_exp: "page", "page.number != nil" %}
{% assign legacy_trip_pages = site.pages | where_exp: "page", "page.trip_id != nil" %}
{% assign trip_pages = current_trip_pages | concat: legacy_trip_pages | sort: "path" %}
{% assign total_trips = trip_pages | size %}
{% assign count_ideas = trip_pages | where: "status", "ideia" | size %}
{% assign count_evaluation = trip_pages | where: "status", "em_avaliacao" | size %}
{% assign count_planning = trip_pages | where: "status", "em_planejamento" | size %}
{% assign count_planned = trip_pages | where: "status", "planejada" | size %}
{% assign count_reserved = trip_pages | where: "status", "reservada" | size %}
{% assign count_running = trip_pages | where: "status", "em_andamento" | size %}
{% assign count_done = trip_pages | where: "status", "concluida" | size %}
{% assign count_early = count_ideas | plus: count_evaluation %}
{% assign count_later = count_planned | plus: count_reserved | plus: count_running | plus: count_done %}

<section class="trip-overview" aria-label="Visão geral dos roteiros">
  <div class="overview-stat"><strong>{{ total_trips }}</strong><span>roteiros no catálogo</span></div>
  <div class="overview-stat"><strong>{{ count_planning }}</strong><span>em planejamento</span></div>
  <div class="overview-stat"><strong>{{ count_early }}</strong><span>ideias ou em avaliação</span></div>
  <div class="overview-stat"><strong>{{ count_later }}</strong><span>planejadas ou em etapas posteriores</span></div>
</section>

<section id="explorar-roteiros" data-trip-catalog aria-labelledby="catalog-title">
  <div class="catalog-heading">
    <div>
      <p class="section-eyebrow">O catálogo</p>
      <h2 id="catalog-title">Explore as viagens</h2>
      <p>Busque por destino, país ou cidade e combine os filtros para encontrar um roteiro.</p>
    </div>
  </div>

  <form class="catalog-controls" id="trip-filters" role="search">
    <div class="catalog-field">
      <label for="trip-search">Buscar destino, país ou cidade</label>
      <input id="trip-search" type="search" placeholder="Ex.: Kyoto, Canadá, Adriático" autocomplete="off">
    </div>
    <div class="catalog-field">
      <label for="trip-region">Região</label>
      <select id="trip-region">
        <option value="">Todas as regiões</option>
        <option value="áfrica">África</option>
        <option value="américa central e caribe">América Central e Caribe</option>
        <option value="américa do norte">América do Norte</option>
        <option value="américa do sul">América do Sul</option>
        <option value="ásia">Ásia</option>
        <option value="europa">Europa</option>
        <option value="oceania">Oceania</option>
        <option value="multirregional">Multirregional</option>
      </select>
    </div>
    <div class="catalog-field">
      <label for="trip-status">Estado do planejamento</label>
      <select id="trip-status">
        <option value="">Todos os estados</option>
        <option value="ideia">Ideia de viagem</option>
        <option value="em_avaliacao">Em avaliação</option>
        <option value="em_planejamento">Em planejamento</option>
        <option value="planejada">Planejada</option>
        <option value="reservada">Reservada</option>
        <option value="em_andamento">Em andamento</option>
        <option value="concluida">Concluída</option>
      </select>
    </div>
    <div class="catalog-field">
      <label for="trip-sort">Ordenar por</label>
      <select id="trip-sort">
        <option value="title-asc">Nome: A–Z</option>
        <option value="title-desc">Nome: Z–A</option>
        <option value="nights-asc">Menos noites</option>
        <option value="nights-desc">Mais noites</option>
      </select>
    </div>
    <button class="catalog-reset" id="trip-reset" type="button">Limpar filtros</button>
  </form>

  <div class="catalog-meta">
    <span id="trip-result-count" aria-live="polite">{{ total_trips }} viagens no catálogo</span>
    <span>Os estados vêm dos metadados de cada roteiro.</span>
  </div>

  <div class="trip-card-grid" data-trip-list>
    {% for trip in trip_pages %}
      {% assign item_title = trip.title | default: trip.trip_name %}
      {% assign item_status = trip.status | default: "ideia" %}
      {% assign provisional_cover = site.data.provisional_covers[trip.number] %}
      {% assign card_cover_image = trip.cover_image | default: provisional_cover.image %}
      {% assign card_cover_alt = trip.cover_alt | default: provisional_cover.alt | default: item_title %}
      {% assign card_cover_credit = trip.cover_credit | default: provisional_cover.credit %}
      {% assign card_cover_source = trip.cover_source | default: provisional_cover.source %}
      {% assign card_cover_license = trip.cover_license | default: provisional_cover.license %}
      {% assign status_label = "Estado não informado" %}
      {% case item_status %}
        {% when "ideia" %}{% assign status_label = "Ideia de viagem" %}
        {% when "em_avaliacao" %}{% assign status_label = "Em avaliação" %}
        {% when "em_planejamento" %}{% assign status_label = "Em planejamento" %}
        {% when "planejada" %}{% assign status_label = "Planejada" %}
        {% when "reservada" %}{% assign status_label = "Reservada" %}
        {% when "em_andamento" %}{% assign status_label = "Em andamento" %}
        {% when "concluida" %}{% assign status_label = "Concluída" %}
        {% when "cancelada" %}{% assign status_label = "Cancelada" %}
      {% endcase %}
      {% capture search_text %}{{ item_title }} {{ trip.region }} {{ trip.countries | join: " " }} {{ trip.summary }} {{ trip.content | strip_html | strip_newlines }}{% endcapture %}
      <article class="trip-card" data-title="{{ item_title | escape }}" data-region="{{ trip.region | downcase | escape }}" data-status="{{ item_status }}" data-nights="{{ trip.duration_nights }}" data-search="{{ search_text | downcase | escape }}">
        <div class="trip-card__media">
          {% if card_cover_image %}
            <a href="{{ trip.url | relative_url }}" aria-label="Abrir roteiro: {{ item_title | escape }}">
              <img src="{{ card_cover_image }}" alt="{{ card_cover_alt | escape }}" loading="lazy">
            </a>
            <p class="trip-card__credit">
              {% if card_cover_source %}<a href="{{ card_cover_source }}" target="_blank" rel="noopener noreferrer">Foto: {{ card_cover_credit | escape }}</a>{% else %}Foto: {{ card_cover_credit | escape }}{% endif %}
              {% if card_cover_license %} · {{ card_cover_license | escape }}{% endif %}
              {% if provisional_cover %} · Imagem provisória{% endif %}
            </p>
          {% else %}
            <a href="{{ trip.url | relative_url }}" aria-label="Abrir roteiro: {{ item_title | escape }}">
              <div class="trip-card__placeholder" aria-hidden="true">Caderno de viagem</div>
            </a>
          {% endif %}
        </div>
        <div class="trip-card__body">
          <span class="status-pill status--{{ item_status }}">{{ status_label }}</span>
          <h3><a href="{{ trip.url | relative_url }}">{{ item_title }}</a></h3>
          {% if trip.region or trip.countries %}
            <p class="trip-card__context">{% if trip.region %}{{ trip.region }}{% endif %}{% if trip.region and trip.countries %} · {% endif %}{% if trip.countries %}{{ trip.countries | join: " · " }}{% endif %}</p>
          {% endif %}
          {% if trip.summary %}<p class="trip-card__summary">{{ trip.summary }}</p>{% endif %}
          {% if trip.duration_nights or trip.season %}
            <div class="trip-card__facts">
              {% if trip.duration_nights %}<span class="trip-card__fact">{{ trip.duration_nights }} noites no destino</span>{% endif %}
              {% if trip.season %}<span class="trip-card__fact">{{ trip.season }}</span>{% endif %}
            </div>
          {% endif %}
        </div>
      </article>
    {% endfor %}
  </div>
  <p class="catalog-empty" id="trip-empty" hidden>Nenhum roteiro corresponde a essa busca. Tente outro termo ou limpe os filtros.</p>
  <p class="catalog-note">Duração exibida em noites de hospedagem quando disponível; não equivale à duração porta a porta. Sugestões e roteiros planejados não representam reservas.</p>
  <noscript><p class="catalog-note">A busca e os filtros precisam de JavaScript; todos os roteiros continuam listados acima.</p></noscript>
</section>

<nav class="project-navigation" aria-label="Documentação e método">
  <a href="{{ '/atlas/' | relative_url }}">Atlas mestre</a>
  <a href="{{ '/metodo/planejamento/' | relative_url }}">Método de planejamento</a>
  <a href="{{ '/metodo/padrao-visual/' | relative_url }}">Padrão visual</a>
  <a href="{{ '/metodo/apresentacao-editorial/' | relative_url }}">Apresentação editorial</a>
  <a href="{{ '/metodo/atracoes/' | relative_url }}">Guia de atrações</a>
  <a href="{{ '/metodo/gastronomia/' | relative_url }}">Guia de gastronomia</a>
  <a href="{{ '/metodo/hospedagem/' | relative_url }}">Guia de hospedagem</a>
</nav>

<p class="catalog-note">Todas as viagens consideram Recife (REC) como origem e retorno, com limite de 30 dias corridos porta a porta. A publicação do site não significa que passagens, hospedagens ou passeios estejam reservados.</p>

<script src="{{ '/assets/js/trip-catalog.js' | relative_url }}" defer></script>
