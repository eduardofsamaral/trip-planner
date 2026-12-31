---
schema_version: 0.1.0
trip_id: egypt-2027
destination_ref:
  scope: shared
  type: Place
  id: place:attraction:kom-ombo-temple
records:
  - id: egypt-2027:editorial:kom-ombo-temple
    type: AttractionEditorial
    title: Templo duplo de Sobek e Haroeris
    summary: "À margem do Nilo, Kom Ombo é um templo duplo do período greco-romano, dedicado a Sobek e Haroeris (Hórus, o Ancião). A planta em dois eixos paralelos, com salas e santuários duplicados, é o principal motivo da parada."
    subject_refs:
      - scope: shared
        type: Place
        id: place:attraction:kom-ombo-temple
    media_refs:
      - scope: trip
        type: MediaUsage
        id: egypt-2027:media-usage:kom-ombo-temple
    evidence_refs:
      - scope: trip
        type: Evidence
        id: egypt-2027:evidence:kom-ombo-temple-context
      - scope: trip
        type: Evidence
        id: egypt-2027:evidence:edfu-kom-ombo-visit-hours
    typical_visit_duration:
      minimum: 45
      maximum: 75
      unit: minutes
      scope: on_site
    best_visit_window: "Durante a etapa Aswan–Luxor"
    best_visit_window_note: "Visitar na primeira parte do percurso, mantendo margem para Edfu, cujo fechamento publicado é mais cedo."
    cost_refs:
      - scope: trip
        type: BudgetItem
        id: egypt-2027:budget:kom-ombo-admission
    sections:
      observation: "Observe os dois eixos paralelos, as salas hipostilas e os santuários dedicados a Sobek e Haroeris. Relevos de calendário e cenas associadas à medicina ajudam a distinguir o conjunto."
      experience:
        - "Comece pelo pátio e avance pelas salas em direção aos dois santuários; compare a organização duplicada do edifício."
        - "O Museu do Crocodilo é um complemento próximo, com múmias ligadas ao culto de Sobek. Inclua-o se estiver aberto e houver tempo, confirmando a inclusão no bilhete no checkout."
        - "Reserve 45–75 minutos como estimativa de planejamento para o templo e um complemento breve; a duração real depende do acesso ao museu e do ritmo da visita."
      access_and_cost:
        access: "Ingresso de referência para adulto estrangeiro: EGP 450 por pessoa."
        notes: "Valor publicado pelo canal oficial consultado em 29/12/2026; não é cotação para março de 2027. Confirmar categoria, última entrada e se o Museu do Crocodilo está incluído no bilhete emitido. O ingresso não inclui o transfer, motorista ou guia."
      opening_hours: "Diariamente a partir das 07h; fechamento às 21h. Reconfirmar a última entrada, eventuais alterações e o acesso ao Museu do Crocodilo na semana da visita."
      precautions:
        - "Levar água, proteção solar e calçado confortável; parte do percurso é externa e exposta."
        - "Manter margem de tempo para a próxima parada em Edfu; não prolongar a visita sem verificar o horário de última entrada do Templo de Hórus."
      itinerary_integration: "Primeira parada de visita no deslocamento rodoviário Aswan → Luxor, depois da retirada na hospedagem em Aswan. Não cria bate-volta nem pernoite."
    classification: must_see
---
