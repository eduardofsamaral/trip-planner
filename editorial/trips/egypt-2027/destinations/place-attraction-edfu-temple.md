---
schema_version: 0.1.0
trip_id: egypt-2027
destination_ref:
  scope: shared
  type: Place
  id: place:attraction:edfu-temple
records:
  - id: egypt-2027:editorial:edfu-temple
    type: AttractionEditorial
    title: Templo de Hórus
    summary: "Edfu abriga um dos grandes templos ptolomaicos mais bem preservados do Egito. Dedicado a Hórus, o conjunto conserva pilone monumental, estátuas do deus-falcão, pátio, salas hipostilas e santuário."
    subject_refs:
      - scope: shared
        type: Place
        id: place:attraction:edfu-temple
    media_refs:
      - scope: trip
        type: MediaUsage
        id: egypt-2027:media-usage:edfu-temple
    evidence_refs:
      - scope: trip
        type: Evidence
        id: egypt-2027:evidence:edfu-temple-context
      - scope: trip
        type: Evidence
        id: egypt-2027:evidence:edfu-kom-ombo-visit-hours
    typical_visit_duration:
      minimum: 1
      maximum: 1.5
      unit: hours
      scope: on_site
    best_visit_window: "Durante a etapa Aswan–Luxor"
    best_visit_window_note: "Chegar com ampla margem antes da última entrada; o fechamento publicado é mais cedo que o de Kom Ombo."
    cost_refs:
      - scope: trip
        type: BudgetItem
        id: egypt-2027:budget:edfu-admission
    sections:
      observation: "O pilone de entrada e as duas estátuas de granito de Hórus marcam o acesso ao pátio. No interior, observe as salas hipostilas, os relevos rituais e o eixo que conduz ao santuário."
      experience:
        - "Percorra o pilone, o pátio peristilo, as salas hipostilas e o santuário, na sequência permitida no dia."
        - "Os relevos registram rituais e a barca sagrada; compare a escala monumental da fachada com os espaços internos mais resguardados."
        - "Reserve cerca de 1–1,5 hora no sítio como estimativa de planejamento, além do acesso entre o estacionamento, o controle e a entrada."
      access_and_cost:
        access: "Ingresso de referência para adulto estrangeiro: EGP 550 por pessoa."
        notes: "Valor publicado pelo Ministério do Turismo e Antiguidades, consultado em 29/12/2026; não é cotação para março de 2027. Confirmar categoria, horário e última entrada no canal oficial antes de sair de Aswan. Ingresso não inclui o transfer ou guia."
      opening_hours: "Fechamento às 17h; abertura e última entrada podem variar por dia e canal. Confirmar o horário específico da data antes de definir a saída de Aswan."
      precautions:
        - "Edfu é a parada com janela de fechamento mais restrita no percurso. Sair cedo de Aswan e confirmar por escrito a margem de chegada e a última entrada."
        - "Levar água e proteção solar; há deslocamento a pé e áreas externas expostas."
      itinerary_integration: "Segunda parada do percurso Kom Ombo → Edfu → hospedagem em Luxor. A visita integra o dia de mudança de base e não acrescenta pernoite."
    classification: must_see
---
