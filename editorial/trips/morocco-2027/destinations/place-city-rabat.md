---
schema_version: 0.1.0
trip_id: morocco-2027
destination_ref:
  scope: shared
  type: Place
  id: place:city:rabat
records:
  - id: morocco-2027:editorial:city-rabat
    type: CityEditorial
    title: Rabat
    about: "Rabat se desenvolveu na foz do rio Bou Regreg, em posição estratégica diante do Atlântico, e reúne vestígios de diferentes fases de ocupação, da antiga Sala e dos núcleos medievais à cidade administrativa moderna. A capital combina a medina, a Kasbah dos Oudaias, conjuntos históricos e áreas institucionais com avenidas, jardins e bairros residenciais planejados. A proximidade com Salé, do outro lado do rio, dá à região metropolitana uma dimensão urbana compartilhada. Rabat permite observar uma face do Marrocos em que patrimônio, funções de capital e vida costeira coexistem em escala relativamente tranquila."
    summary: "Rabat se desenvolveu na foz do rio Bou Regreg, em posição estratégica diante do Atlântico, e reúne vestígios de diferentes fases de ocupação, da antiga Sala e dos núcleos medievais à cidade administrativa moderna. A capital combina a medina, a Kasbah dos Oudaias, conjuntos históricos e áreas institucionais com avenidas, jardins e bairros residenciais planejados. A proximidade com Salé, do outro lado do rio, dá à região metropolitana uma dimensão urbana compartilhada. Rabat permite observar uma face do Marrocos em que patrimônio, funções de capital e vida costeira coexistem em escala relativamente tranquila."
    subject_refs:
      - scope: shared
        type: Place
        id: place:city:rabat
      - scope: trip
        type: VisitGroup
        id: morocco-2027:visit-group:rabat
    sections:
      route_role: Capital marroquina de amplas avenidas e jardins, Rabat combina patrimônio histórico, muralhas, kasbahs e uma relação singular com o Atlântico, em um ritmo distinto das antigas cidades imperiais. Base turística de 3 noites.
      profile: três noites como base própria para dividir o centro histórico, a Kasbah dos Oudaias e Chellah em dias distintos, sem concentrar visitas e deslocamento ferroviário no mesmo dia.
      arrival_and_mobility: a ligação prevista desde Fez é ferroviária (ONCF), com horários a confirmar. A escolha entre Rabat Ville e Rabat Agdal deve acompanhar a estação indicada no bilhete e o endereço efetivo da hospedagem. O tramway Rabat–Salé complementa caminhadas e táxis; a continuação para Casablanca também está prevista por trem.
    evidence_refs:
      - scope: trip
        type: Evidence
        id: morocco-2027:evidence:transport-rabat
  - id: morocco-2027:editorial:local-transport-rabat
    type: LocalTransportEditorial
    title: Transporte local · Rabat
    subject_refs:
      - scope: trip
        type: VisitGroup
        id: morocco-2027:visit-group:rabat
    options:
      - id: rabat-tram
        mode: "Tramway Rabat–Salé"
        status: preferred
        label: "Deslocamentos no eixo Rabat–Salé e polos atendidos"
        when_to_use: "Use para ligar centros, áreas administrativas, estações e serviços próximos à rede."
        description: "Tarifa unitária publicada de 7 MAD, válida por uma hora e com possibilidade de transferência entre linhas."
        limitations: "Validar bilhete em cada embarque; conferir estação mais próxima do destino."
        evidence_refs:
          - scope: trip
            type: Evidence
            id: morocco-2027:evidence:transport-rabat
      - id: rabat-walk
        mode: "Caminhada no centro e na medina"
        status: reference
        label: "Visitas agrupadas por setor no centro histórico"
        when_to_use: "Agrupe Kasbah dos Oudaias, Torre Hassan e Mausoléu de Mohammed V conforme a localização da hospedagem."
        description: "Sem tarifa de transporte."
        limitations: "Chellah fica fora do núcleo imediato; avaliar transporte para evitar caminhada longa."
        evidence_refs:
          - scope: trip
            type: Evidence
            id: morocco-2027:evidence:transport-rabat
      - id: rabat-taxi
        mode: "Petit taxi"
        status: alternative
        label: "Chellah, bagagem e pontos afastados do tramway"
        when_to_use: "Use quando o destino não estiver próximo das estações ou houver bagagem."
        description: "Preço/taxímetro a confirmar antes do embarque."
        limitations: "Confirmar ponto exato de embarque e desembarque; sem endereço do hotel não há cálculo porta a porta."
        evidence_refs:
          - scope: trip
            type: Evidence
            id: morocco-2027:evidence:transport-rabat
    evidence_refs:
      - scope: trip
        type: Evidence
        id: morocco-2027:evidence:transport-rabat

---

# Rabat

## Rabat

Rabat se desenvolveu na foz do rio Bou Regreg, em posição estratégica diante do Atlântico, e reúne vestígios de diferentes fases de ocupação, da antiga Sala e dos núcleos medievais à cidade administrativa moderna. A capital combina a medina, a Kasbah dos Oudaias, conjuntos históricos e áreas institucionais com avenidas, jardins e bairros residenciais planejados. A proximidade com Salé, do outro lado do rio, dá à região metropolitana uma dimensão urbana compartilhada. Rabat permite observar uma face do Marrocos em que patrimônio, funções de capital e vida costeira coexistem em escala relativamente tranquila.

### Route Role

Capital marroquina de amplas avenidas e jardins, Rabat combina patrimônio histórico, muralhas, kasbahs e uma relação singular com o Atlântico, em um ritmo distinto das antigas cidades imperiais. Base turística de 3 noites.

### Profile

três noites como base própria para dividir o centro histórico, a Kasbah dos Oudaias e Chellah em dias distintos, sem concentrar visitas e deslocamento ferroviário no mesmo dia.

### Arrival And Mobility

a ligação prevista desde Fez é ferroviária (ONCF), com horários a confirmar. A escolha entre Rabat Ville e Rabat Agdal deve acompanhar a estação indicada no bilhete e o endereço efetivo da hospedagem. O tramway Rabat–Salé complementa caminhadas e táxis; a continuação para Casablanca também está prevista por trem.

### Local Transport

- 🚊Rabat — centro, medina e eixo Rabat–Salé
- Mobilidade dentro da cidade-base
- Tramway Rabat–Salé
- 2 linhas · 43 estações · 27 km
- Conecta os centros de Rabat e Salé e atende polos importantes, incluindo áreas administrativas, estações e serviços. A tarifa unitária publicada é 7 MAD, com validade de uma hora e possibilidade de transferência entre linhas; validar o bilhete em cada embarque e reconfirmar preço e operação.
- Caminhada no centro e na medina
- Kasbah dos Oudaias, Torre Hassan e Mausoléu de Mohammed V podem ser organizados por setores, conforme a localização do hotel e o ritmo do dia. Chellah fica fora do núcleo imediato; avaliar táxi ou transporte público para evitar caminhada longa sem necessidade.
- Petit taxi
- Útil para Chellah, deslocamentos com bagagem e pontos não próximos às estações do tram. Confirmar taxímetro/preço e o ponto exato de embarque e desembarque.
- Comparação prática: tramway custa 7 MAD por viagem e permite transferência entre linhas por uma hora; é a opção previsível e econômica no eixo Rabat–Salé. Caminhada funciona para visitas agrupadas, mas Chellah e bagagem justificam táxi, cujo preço deve ser combinado/confirmado. Malas pequenas são permitidas no tram fora dos picos (07h–09h e 17h–19h), sem bloquear corredores; bagagem volumosa é proibida. Validar o bilhete em cada embarque. Sem endereço de hotel, não é possível calcular o porta a porta.
- Fontes oficiais: Tramway Rabat–Salé — rede (https://www.tram-way.ma/en/who-we-are/); tarifas e validade (https://www.tram-way.ma/en/ticket-and-fines/); guia do usuário (https://www.tram-way.ma/en/tram-user-guide/). Consultadas em 18/12/2026; reconfirmar antes da viagem.
