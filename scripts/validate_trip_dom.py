#!/usr/bin/env python3
"""Valida a estrutura semântica renderizada do roteiro-piloto do Egito."""
from html.parser import HTMLParser
from pathlib import Path
import sys

ROOT = Path(__file__).resolve().parents[1]
SITE = ROOT / "_site"
EXPECTED = {
    "cairo-gize-title": [
        "Perfil e logística", "Atrações e experiências", "Bate-voltas e excursões desde Cairo/Gizé",
        "Gastronomia", "Bairros e hospedagem", "Transporte local",
    ],
    "aswan-title": [
        "Perfil e logística", "Atrações e experiências", "Bate-voltas e excursões desde Aswan",
        "Gastronomia", "Bairros e hospedagem", "Transporte local",
    ],
    "luxor-title": [
        "Perfil e logística", "Atrações e experiências", "Bate-voltas e excursões desde Luxor",
        "Gastronomia", "Bairros e hospedagem", "Transporte local",
    ],
    "cairo-connection-title": ["Função e logística", "Hospedagem"],
}
VOID = {
    "area", "base", "br", "col", "embed", "hr", "img", "input",
    "link", "meta", "param", "source", "track", "wbr",
}


class Node:
    def __init__(self, tag, attrs=None, parent=None):
        self.tag = tag
        self.attrs = dict(attrs or [])
        self.parent = parent
        self.children = []
        self.parts = []

    def walk(self):
        yield self
        for child in self.children:
            yield from child.walk()

    def text_content(self):
        return "".join(part if isinstance(part, str) else part.text_content() for part in self.parts)


class TreeParser(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.root = Node("document")
        self.stack = [self.root]

    def handle_starttag(self, tag, attrs):
        node = Node(tag, attrs, self.stack[-1])
        self.stack[-1].children.append(node)
        self.stack[-1].parts.append(node)
        if tag not in VOID:
            self.stack.append(node)

    def handle_startendtag(self, tag, attrs):
        node = Node(tag, attrs, self.stack[-1])
        self.stack[-1].children.append(node)
        self.stack[-1].parts.append(node)

    def handle_endtag(self, tag):
        for index in range(len(self.stack) - 1, 0, -1):
            if self.stack[index].tag == tag:
                del self.stack[index:]
                return

    def handle_data(self, data):
        self.stack[-1].parts.append(data)


def has_class(node, class_name):
    return class_name in node.attrs.get("class", "").split()


def descendants(node, tag=None):
    return [
        item for item in node.walk()
        if item is not node and (tag is None or item.tag == tag)
    ]


def validate(path):
    parser = TreeParser()
    parser.feed(path.read_text(encoding="utf-8"))
    root = parser.root
    all_nodes = list(root.walk())

    ids = [node.attrs["id"] for node in all_nodes if node.attrs.get("id")]
    duplicates = sorted({value for value in ids if ids.count(value) > 1})
    if duplicates:
        raise ValueError("IDs duplicados: " + ", ".join(duplicates))

    id_set = set(ids)
    broken_links = []
    for node in all_nodes:
        if node.tag != "a":
            continue
        href = node.attrs.get("href", "").strip()
        if not href or href == "#":
            broken_links.append(href or "(href ausente)")
        elif href.startswith("#") and href[1:] not in id_set:
            broken_links.append(href)
    if broken_links:
        raise ValueError("links internos sem destino: " + ", ".join(sorted(set(broken_links))))

    breadcrumb = [
        node for node in descendants(root, "nav")
        if has_class(node, "trip-breadcrumb")
    ]
    if len(breadcrumb) != 1 or not descendants(breadcrumb[0], "a"):
        raise ValueError("breadcrumb do roteiro ausente ou sem link")

    mains = [node for node in all_nodes if node.tag == "main"]
    if len(mains) != 1:
        raise ValueError(f"esperado exatamente um landmark main; encontrados {len(mains)}")

    articles = [
        node for node in all_nodes
        if node.tag == "article" and has_class(node, "trip-page")
    ]
    if len(articles) != 1:
        raise ValueError(f"esperado um article.trip-page; encontrados {len(articles)}")
    article = articles[0]

    content = [
        node for node in descendants(article, "div")
        if has_class(node, "trip-content")
    ]
    if len(content) != 1:
        raise ValueError(f"esperado um .trip-content; encontrados {len(content)}")
    content = content[0]

    # Guardas contra duplicação acidental nas seções práticas do roteiro.
    def heading_count(label):
        return sum(
            1 for node in descendants(content)
            if node.tag in {"h1", "h2", "h3", "h4", "h5", "h6"}
            and " ".join(node.text_content().split()) == label
        )

    for label in (
        "Preparação e informações práticas",
        "Entrada e procedimento — brasileiros",
        "Contatos úteis e emergência",
        "Contratação e reconfirmação",
    ):
        count = heading_count(label)
        if count != 1:
            raise ValueError(f"seção prática duplicada ou ausente ({label!r}): {count}")

    emergency_groups = [
        node for node in descendants(content, "div")
        if has_class(node, "emergency-contacts")
    ]
    if len(emergency_groups) != 1:
        raise ValueError(
            "esperado um único grupo de contatos de emergência; "
            f"encontrados {len(emergency_groups)}"
        )
    emergency_cards = [
        node for node in descendants(emergency_groups[0], "article")
        if has_class(node, "emergency-contact")
    ]
    if len(emergency_cards) != 7:
        raise ValueError(
            "esperados sete contatos úteis (cinco serviços locais + dois canais consulares); "
            f"encontrados {len(emergency_cards)}"
        )

    city_sections = [
        node for node in descendants(content, "section")
        if has_class(node, "trip-city-section")
    ]
    if len(city_sections) != 4:
        raise ValueError(f"esperadas quatro seções de cidade; encontradas {len(city_sections)}")

    seen = set()
    tab_panels = []
    for section in city_sections:
        panel_id = section.attrs.get("data-tab-panel")
        labelledby = section.attrs.get("aria-labelledby")
        if panel_id:
            chapter_id = f"{panel_id}-title"
            expected_tab_id = f"city-base-tab-{panel_id}"
            if labelledby != expected_tab_id:
                raise ValueError(f"{panel_id}: aria-labelledby não aponta para a aba correspondente")
            tab_buttons = [
                node for node in all_nodes
                if node.tag == "button"
                and node.attrs.get("id") == expected_tab_id
                and node.attrs.get("role") == "tab"
                and node.attrs.get("aria-controls") == section.attrs.get("id")
                and node.attrs.get("data-tab-trigger") == panel_id
            ]
            if len(tab_buttons) != 1:
                raise ValueError(f"{panel_id}: botão de aba ausente ou com aria-controls incorreto")
            tab_panels.append(section)
        else:
            chapter_id = labelledby
            if labelledby not in EXPECTED:
                raise ValueError(f"aria-labelledby inesperado: {labelledby!r}")
        if chapter_id not in EXPECTED:
            raise ValueError(f"capítulo inesperado: {chapter_id!r}")
        if chapter_id in seen:
            raise ValueError(f"capítulo duplicado: {chapter_id}")
        seen.add(chapter_id)

        headings = [
            node for node in descendants(section)
            if node.tag in {"h3", "h4", "h5", "h6"}
        ]
        title_nodes = [
            node for node in headings
            if node.tag == "h3" and node.attrs.get("id") == chapter_id
        ]
        if len(title_nodes) != 1:
            raise ValueError(f"{chapter_id}: título h3 não corresponde ao identificador do capítulo")
        if not headings or headings[0] is not title_nodes[0]:
            raise ValueError(f"{chapter_id}: o título do capítulo não é o primeiro heading")

        actual = [
            " ".join(node.text_content().split())
            for node in headings
            if node.tag == "h4"
        ]
        expected = EXPECTED[chapter_id]
        cursor = 0
        for label in expected:
            try:
                cursor = actual.index(label, cursor) + 1
            except ValueError as exc:
                raise ValueError(
                    f"{labelledby}: heading h4 ausente ou fora de ordem: {label!r}; "
                    f"ordem encontrada: {actual}"
                ) from exc

        # O wrapper de cada capítulo deve estar dentro do conteúdo editorial.
        if not any(has_class(parent, "trip-content") for parent in ancestors(section)):
            raise ValueError(f"{labelledby}: seção fora de .trip-content")


    # A linha do tempo aparece sob o H4 "Linha do tempo diária".
    # Cada dia deve ser um título H5; H3/H4 dentro do componente quebrariam
    # a hierarquia e fariam o calendário parecer seção irmã do capítulo.
    timelines = [
        node for node in descendants(content, "div")
        if has_class(node, "trip-timeline")
    ]
    if len(timelines) != 1:
        raise ValueError(f"esperada uma linha do tempo; encontradas {len(timelines)}")
    timeline = timelines[0]
    timeline_articles = [
        node for node in descendants(timeline, "article")
        if has_class(node, "trip-timeline__item")
    ]
    timeline_headings = [
        node for node in descendants(timeline)
        if node.tag in {"h1", "h2", "h3", "h4", "h5", "h6"}
    ]
    if len(timeline_articles) != 16 or len(timeline_headings) != 16:
        raise ValueError(
            "linha do tempo: esperados 16 cards e 16 títulos; "
            f"encontrados {len(timeline_articles)} cards e {len(timeline_headings)} títulos"
        )
    if any(node.tag != "h5" for node in timeline_headings):
        levels = [node.tag for node in timeline_headings]
        raise ValueError(f"linha do tempo: títulos diários devem ser H5; encontrados {levels}")

    # Alertas alimentares são decisórios e nunca podem ficar dentro de disclosures.
    food_cards = [
        node for node in descendants(content, "article")
        if has_class(node, "food-card")
    ]
    for card in food_cards:
        for caution in descendants(card):
            if has_class(caution, "food-card__caution"):
                if any(has_class(parent, "food-card__more") for parent in ancestors(caution)):
                    raise ValueError("food-card: alerta alimentar não pode ficar dentro de details")

    # Cards locais usam títulos contextuais: H5 → InfoSection H6; H6 → InfoSection P.
    detail_classes = {
        "experience-card": "experience-card__detail",
        "food-card": "food-card__detail",
        "restaurant-card": "restaurant-card__detail",
    }
    for card_class in ("experience-card", "food-card", "restaurant-card"):
        cards = [
            node for node in descendants(content, "article")
            if has_class(node, card_class)
        ]
        for card in cards:
            card_headings = [
                node for node in descendants(card)
                if node.tag in {"h1", "h2", "h3", "h4", "h5", "h6"}
            ]
            if not card_headings or card_headings[0].tag not in {"h5", "h6"}:
                raise ValueError(f"{card_class}: título principal deve ser H5 ou H6 conforme o contexto")
            if card_headings[0].tag == "h6" and len(card_headings) > 1:
                raise ValueError(f"{card_class}: card com título H6 não pode criar subtítulos H6 concorrentes")
            if card_headings[0].tag == "h5" and any(node.tag != "h6" for node in card_headings[1:]):
                raise ValueError(f"{card_class}: detalhamentos de card H5 devem usar H6")

            detail_class = detail_classes[card_class]
            detail_sections = [
                node for node in descendants(card, "div")
                if has_class(node, "info-section") and has_class(node, detail_class)
            ]
            if card_headings[0].tag == "h6":
                for detail in detail_sections:
                    if any(node.tag in {"h1", "h2", "h3", "h4", "h5", "h6"} for node in descendants(detail)):
                        raise ValueError(f"{card_class}: card H6 deve usar título neutro em InfoSection")
            if card_headings[0].tag == "h5":
                for detail in detail_sections:
                    detail_titles = [
                        node for node in descendants(detail)
                        if has_class(node, "info-section__title")
                    ]
                    if len(detail_titles) != 1 or detail_titles[0].tag != "h6":
                        raise ValueError(f"{card_class}: InfoSection de card H5 precisa de título H6")

            if card_class == "food-card":
                photos = [
                    node for node in descendants(card, "figure")
                    if has_class(node, "food-card__photo")
                ]
                if len(photos) != 1:
                    raise ValueError("food-card: esperado exatamente um espaço de imagem ou fallback")
                photo = photos[0]
                images = descendants(photo, "img")
                if len(images) != 1 or not images[0].attrs.get("src"):
                    raise ValueError("food-card: imagem ou fallback sem src")
                if has_class(photo, "food-card__photo--fallback"):
                    if photo.attrs.get("aria-hidden") != "true" or images[0].attrs.get("alt") != "":
                        raise ValueError("food-card: fallback deve ser decorativo e oculto de leitores de tela")
                    if not images[0].attrs["src"].endswith("/assets/images/food-placeholder.svg"):
                        raise ValueError("food-card: caminho do fallback inesperado")


    # Toda section deve ter título próprio ou nome acessível; section sem
    # heading só para estilização é substituída por contêiner neutro.
    unnamed_sections = []
    for section in descendants(content, "section"):
        if section.attrs.get("aria-label") or section.attrs.get("aria-labelledby"):
            continue
        if not any(
            node.tag in {"h1", "h2", "h3", "h4", "h5", "h6"}
            for node in descendants(section)
        ):
            unnamed_sections.append(section.attrs.get("class", "(sem classe)"))
    if unnamed_sections:
        raise ValueError("sections sem título/nome acessível: " + ", ".join(unnamed_sections))

    # Evita repetição imediata do mesmo título em níveis H5/H6.
    page_headings = [
        node for node in descendants(content)
        if node.tag in {"h1", "h2", "h3", "h4", "h5", "h6"}
    ]
    for previous, current in zip(page_headings, page_headings[1:]):
        previous_text = " ".join(previous.text_content().split())
        current_text = " ".join(current.text_content().split())
        if previous.tag == "h5" and current.tag == "h6" and previous_text and previous_text == current_text:
            raise ValueError("título duplicado em H5/H6: " + current_text)

    # Cada bate-volta tem comparação de transporte específica dentro do VisitCard.
    # A ficha ExperienceCard permanece independente e focada na atração.
    visit_cards = [
        node for node in descendants(content, "section")
        if has_class(node, "visit-card")
    ]
    if len(visit_cards) != 4:
        raise ValueError(f"esperados quatro VisitCards logísticos; encontrados {len(visit_cards)}")
    expected_visits = {
        "abu-simbel-visit": ("Abu Simbel", "Cerca de 10 h"),
        "saqqara-memphis-visit": ("Saqqara e Mênfis", "Cerca de 7–9 h"),
        "dendera-abydos-visit": ("Dendera e opção de Abydos", "5–6 h"),
        "edfu-kom-ombo-transit": ("Edfu e Kom Ombo", "Cerca de 7–9 h"),
    }
    for visit in visit_cards:
        visit_id = visit.attrs.get("id")
        if visit_id not in expected_visits:
            raise ValueError(f"VisitCard com id inesperado: {visit_id!r}")
        visit_text = " ".join(visit.text_content().split())
        if "Dinâmica logística" in visit_text:
            raise ValueError(f"VisitCard {visit_id}: resumo redundante de dinâmica logística")
        visit_headers = [
            node for node in descendants(visit, "header")
            if has_class(node, "trip-visit-chapter")
        ]
        if len(visit_headers) != 1:
            raise ValueError(f"VisitCard {visit_id}: esperado um cabeçalho de visita")
        header_chips = [
            node for node in descendants(visit_headers[0])
            if has_class(node, "atlas-chip")
        ]
        if len(header_chips) != 3:
            raise ValueError(f"VisitCard {visit_id}: esperado chip de percurso, duração e modalidade; encontrados {len(header_chips)}")
        if any(has_class(node, "atlas-indicator") for node in descendants(visit)):
            raise ValueError(f"VisitCard {visit_id}: Indicator não permitido no resumo do cabeçalho")
        detail_sections = [
            node for node in descendants(visit, "div")
            if has_class(node, "visit-card__detail")
        ]
        detail_icons = []
        for detail in detail_sections:
            title_nodes = [
                node for node in descendants(detail)
                if has_class(node, "info-section__title")
            ]
            if len(title_nodes) != 1:
                raise ValueError(f"VisitCard {visit_id}: subseção sem título único")
            title_icons = [node for node in descendants(title_nodes[0], "img")]
            if len(title_icons) != 1:
                raise ValueError(f"VisitCard {visit_id}: subseção sem ícone contextual único")
            detail_icons.append(title_icons[0].attrs.get("src", ""))
        if len(detail_icons) != len(set(detail_icons)):
            raise ValueError(f"VisitCard {visit_id}: ícones repetidos nas InfoSections")
        for expected in expected_visits[visit_id]:
            if expected not in visit_text:
                raise ValueError(f"VisitCard {visit_id}: informação logística ausente: {expected!r}")
        transport_blocks = [
            node for node in descendants(visit, "div")
            if has_class(node, "visit-transport-section")
        ]
        if len(transport_blocks) != 1:
            raise ValueError(
                f"VisitCard {visit_id}: esperado exatamente um comparativo interno; "
                f"encontrados {len(transport_blocks)}"
            )
        transport_heading = [
            node for node in descendants(transport_blocks[0])
            if node.tag == "h4" and " ".join(node.text_content().split()) == "Transporte"
        ]
        if len(transport_heading) != 1:
            raise ValueError(f"VisitCard {visit_id}: comparativo interno deve ter um título H4 'Transporte'")
        transport_options = [
            node for node in descendants(transport_blocks[0], "article")
            if has_class(node, "transport-option")
        ]
        if not transport_options:
            raise ValueError(f"VisitCard {visit_id}: comparativo sem alternativas de transporte")

    # Saqqara/Mênfis e Abu Simbel são excursões subordinadas às respectivas
    # bases; cada experiência deve ter uma única ficha.
    for title in ("Saqqara e Mênfis", "Abu Simbel — templos de Ramsés II e Nefertari"):
        matches = [
            node for node in descendants(content, "article")
            if has_class(node, "experience-card")
            and title in " ".join(node.text_content().split())
        ]
        if len(matches) != 1:
            raise ValueError(f"ficha duplicada ou ausente para {title!r}: {len(matches)}")


    # Cards de região estão sob o H5 "Bairros e regiões" e, portanto,
    # seus títulos devem ser H6 no DOM publicado.
    region_cards = [
        node for node in descendants(content, "article")
        if has_class(node, "region-card")
    ]
    for card in region_cards:
        titles = [
            node for node in descendants(card)
            if node.tag in {"h1", "h2", "h3", "h4", "h5", "h6"}
        ]
        if len(titles) != 1 or titles[0].tag != "h6":
            raise ValueError("region-card: esperado exatamente um título H6")


    # Contratos visuais compartilhados devem estar presentes sem substituir os componentes de domínio.
    entity_cards = [
        node for node in descendants(content, "article")
        if has_class(node, "restaurant-card") or has_class(node, "stay-card")
    ]
    total_info_sections = 0
    for card in entity_cards:
        if not has_class(card, "entity-card"):
            raise ValueError("RestaurantCard/StayCard: moldura visual entity-card ausente")
        info_sections = [node for node in descendants(card, "div") if has_class(node, "info-section")]
        total_info_sections += len(info_sections)
        for section in info_sections:
            titles = [
                node for node in descendants(section)
                if node.tag in {"p", "h2", "h3", "h4", "h5", "h6"}
                and has_class(node, "info-section__title")
            ]
            contents = [
                node for node in descendants(section, "div")
                if has_class(node, "info-section__content")
            ]
            if len(titles) != 1 or len(contents) != 1:
                raise ValueError("InfoSection: esperado exatamente um título (p ou heading validado) e um conteúdo")
            if not titles[0].text_content().strip():
                raise ValueError("InfoSection: título não pode ficar vazio")

    if not entity_cards or total_info_sections == 0:
        raise ValueError("EntityCard/InfoSection: contratos visuais não encontrados no roteiro")

    # Cards de hospedagem são comparativos e devem expor um único título H5,
    # imagem própria ou fallback e links externos com proteção de nova aba.
    stay_cards = [
        node for node in descendants(content, "article")
        if has_class(node, "stay-card")
    ]
    if not stay_cards:
        raise ValueError("stay-card: nenhum card de hospedagem encontrado no roteiro-piloto")
    for card in stay_cards:
        titles = [
            node for node in descendants(card)
            if has_class(node, "stay-card__title")
        ]
        if len(titles) != 1 or titles[0].tag != "h5":
            raise ValueError("stay-card: esperado exatamente um título H5 com classe stay-card__title")

        photos = [
            node for node in descendants(card, "figure")
            if has_class(node, "stay-card__photo")
        ]
        if len(photos) != 1:
            raise ValueError("stay-card: esperado exatamente um espaço de imagem ou fallback")
        images = descendants(photos[0], "img")
        if len(images) != 1 or not images[0].attrs.get("src"):
            raise ValueError("stay-card: imagem ou fallback sem src")
        if has_class(photos[0], "stay-card__photo--fallback"):
            if images[0].attrs.get("aria-hidden") != "true" or images[0].attrs.get("alt") != "":
                raise ValueError("stay-card: fallback deve ser decorativo e oculto de leitores de tela")
            if not images[0].attrs["src"].endswith("/assets/images/hotel-placeholder.webp"):
                raise ValueError("stay-card: caminho do fallback inesperado")
            fallback_file = ROOT / "assets" / "images" / "hotel-placeholder.webp"
            if not fallback_file.is_file() or fallback_file.stat().st_size == 0:
                raise ValueError("stay-card: imagem WebP de fallback ausente ou vazia")

        icons = [
            node for node in descendants(card)
            if has_class(node, "stay-card__icon")
        ]
        if icons:
            raise ValueError("stay-card: ícone junto ao título deve estar ausente")

        fact_panels = [
            node for node in descendants(card, "div")
            if has_class(node, "stay-card__fact")
        ]
        if not fact_panels:
            raise ValueError("stay-card: esperado ao menos um painel factual")
        for panel in fact_panels:
            titles = [
                node for node in descendants(panel, "h6")
                if has_class(node, "info-section__title")
            ]
            values = [
                node for node in descendants(panel, "div")
                if has_class(node, "info-section__content")
            ]
            if len(titles) != 1 or len(values) != 1:
                raise ValueError(
                    "stay-card: cada painel deve conter um título H6 e um conteúdo em contêineres neutros"
                )
            if not titles[0].text_content().strip():
                raise ValueError("stay-card: título do painel não pode ficar vazio")

        for link in descendants(card, "a"):
            if link.attrs.get("target") == "_blank":
                rel = set(link.attrs.get("rel", "").lower().split())
                if not {"noopener", "noreferrer"}.issubset(rel):
                    raise ValueError("stay-card: link em nova aba precisa de rel noopener noreferrer")



    # Os cards de transporte ficam subordinados aos subtítulos H4 da seção.
    transport_cards = [
        node for node in descendants(content, "div")
        if has_class(node, "transport-card") or has_class(node, "transport-comparison")
    ]
    # O componente compartilhado de voos internacionais substitui os dois
    # antigos transport-cards de ida/volta. Permanecem três cards locais e
    # três deslocamentos transversais entre bases; as quatro comparações de
    # bate-volta são verificadas dentro dos respectivos VisitCards.
    if len(transport_cards) != 6:
        raise ValueError(
            "esperados seis cards de transporte fora dos VisitCards "
            "(três locais + três intermunicipais); "
            f"encontrados {len(transport_cards)}"
        )

    flight_comparisons = [
        node for node in descendants(content, "div")
        if has_class(node, "flight-comparison")
    ]
    flight_legs = [
        node for node in descendants(content, "section")
        if has_class(node, "flight-leg")
    ]
    if len(flight_comparisons) != 1 or len(flight_legs) != 2:
        raise ValueError(
            "international-flights: esperado um comparativo com duas colunas (ida e volta)"
        )
    for leg in flight_legs:
        headings = [
            node for node in descendants(leg, "div")
            if has_class(node, "flight-leg__heading")
        ]
        if len(headings) != 1 or len(descendants(headings[0], "h5")) != 1:
            raise ValueError("international-flights: cada sentido deve ter exatamente um título H5")
        if not any(has_class(node, "flight-option") for node in descendants(leg, "article")):
            raise ValueError("international-flights: cada sentido deve conter ao menos uma alternativa")
    local_transport_titles = {"Cairo e Gizé", "Aswan", "Luxor"}
    local_count = 0
    for card in transport_cards:
        headings = [
            node for node in descendants(card)
            if node.tag in {"h1", "h2", "h3", "h4", "h5", "h6"}
        ]
        inside_visit_card = any(has_class(parent, "visit-card") for parent in ancestors(card))
        expected_level = "h4" if inside_visit_card else "h5"
        if len(headings) != 1 or headings[0].tag != expected_level:
            raise ValueError(
                "transport-card: esperado exatamente um título "
                f"{expected_level.upper()} conforme o contexto"
            )
        title = " ".join(headings[0].text_content().split())
        if title in local_transport_titles:
            local_count += 1
    if local_count != 3:
        raise ValueError(
            "esperados três cards de transporte local (Cairo e Gizé, Aswan e Luxor); "
            f"encontrados {local_count}"
        )

    if len(tab_panels) != 3:
        raise ValueError(f"esperados três painéis de cidades-base turísticas; encontrados {len(tab_panels)}")
    tab_wrappers = [
        node for node in descendants(content, "div")
        if node.attrs.get("data-tabs") == "city-navigation"
    ]
    if len(tab_wrappers) != 1:
        raise ValueError(f"esperado um wrapper CityNavigation; encontrados {len(tab_wrappers)}")
    if any(not any(parent is tab_wrappers[0] for parent in ancestors(panel)) for panel in tab_panels):
        raise ValueError("painel turístico fora do wrapper CityNavigation")
    technical_sections = [
        section for section in city_sections
        if has_class(section, "trip-city-section--connection")
    ]
    if len(technical_sections) != 1 or technical_sections[0].attrs.get("data-tab-panel"):
        raise ValueError("a conexão técnica do Cairo deve permanecer fora das abas")

    missing = sorted(set(EXPECTED) - seen)
    if missing:
        raise ValueError("capítulos ausentes: " + ", ".join(missing))

    print(f"DOM validado: {path.relative_to(ROOT)}")
    print("Landmarks: 1 main e 1 article.trip-page; IDs únicos; links internos resolvidos; breadcrumb presente.")
    print("Capítulos validados: Cairo/Gizé, Aswan, Luxor e Cairo — conexão final.")


def ancestors(node):
    current = node.parent
    while current is not None:
        yield current
        current = current.parent


def main():
    if not SITE.exists():
        raise FileNotFoundError("_site não existe; execute após o build Jekyll.")
    # O Jekyll pode renderizar outras páginas/documentos que reproduzam
    # exemplos de IDs do Egito. Validar o permalink canônico evita contar
    # essas ocorrências documentais como páginas duplicadas do roteiro.
    egypt_page = SITE / "trips" / "egito" / "index.html"
    if not egypt_page.is_file():
        raise FileNotFoundError(
            "página canônica do Egito ausente: trips/egito/index.html"
        )
    validate(egypt_page)

    # Página temporária de fixture: força o Jekyll a renderizar um food-card
    # sem include.image, já que o roteiro do Egito não contém essa ocorrência.
    fallback_fixture = SITE / "__tests__" / "food-card-fallback" / "index.html"
    if fallback_fixture.exists():
        fixture_parser = TreeParser()
        fixture_parser.feed(fallback_fixture.read_text(encoding="utf-8"))
        cards = [
            node for node in descendants(fixture_parser.root, "article")
            if has_class(node, "food-card")
        ]
        if len(cards) != 1:
            raise ValueError(
                "fixture food-card: esperado exatamente um card renderizado; "
                f"encontrados {len(cards)}"
            )
        photos = [
            node for node in descendants(cards[0], "figure")
            if has_class(node, "food-card__photo")
        ]
        if len(photos) != 1 or not has_class(photos[0], "food-card__photo--fallback"):
            raise ValueError("fixture food-card: ramo sem fotografia não renderizou o fallback")
        images = descendants(photos[0], "img")
        if (
            len(images) != 1
            or not images[0].attrs.get("src", "").endswith("/assets/images/food-placeholder.svg")
            or images[0].attrs.get("alt") != ""
            or photos[0].attrs.get("aria-hidden") != "true"
        ):
            raise ValueError("fixture food-card: SVG, alt ou aria-hidden incorreto")
        print("Fallback food-card validado após renderização Jekyll (sem fotografia).")


if __name__ == "__main__":
    try:
        main()
    except Exception as exc:
        print(f"ERRO na validação do DOM do Egito: {exc}", file=sys.stderr)
        raise SystemExit(1)
