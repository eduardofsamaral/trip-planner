---
schema_version: 0.1.0
trip_id: morocco-2027
destination_ref:
  scope: shared
  type: Place
  id: place:city:marrakech
records:
  - id: morocco-2027:editorial:city-marrakech
    type: CityEditorial
    title: Marrakech
    about: "Marrakech cresceu como centro político e comercial nas rotas que ligavam o Magrebe, o Atlas e as regiões saariana e subsaariana. Sua identidade urbana se organiza em torno da medina histórica, dos souks e de grandes conjuntos palacianos e religiosos, enquanto bairros mais recentes ampliam a cidade para além das muralhas. A praça Jemaa el-Fna funciona como espaço público de encontro e expressão cultural, com atividades que mudam ao longo do dia. No roteiro, Marrakech oferece a introdução à história urbana marroquina e o contraste entre patrimônio, vida cotidiana e expansão contemporânea."
    summary: "Marrakech cresceu como centro político e comercial nas rotas que ligavam o Magrebe, o Atlas e as regiões saariana e subsaariana. Sua identidade urbana se organiza em torno da medina histórica, dos souks e de grandes conjuntos palacianos e religiosos, enquanto bairros mais recentes ampliam a cidade para além das muralhas. A praça Jemaa el-Fna funciona como espaço público de encontro e expressão cultural, com atividades que mudam ao longo do dia. No roteiro, Marrakech oferece a introdução à história urbana marroquina e o contraste entre patrimônio, vida cotidiana e expansão contemporânea."
    subject_refs:
      - scope: shared
        type: Place
        id: place:city:marrakech
      - scope: trip
        type: VisitGroup
        id: morocco-2027:visit-group:marrakech
    sections:
      route_role: Entre os souks, os pátios dos palácios, os jardins e a energia da medina, Marrakech revela uma das faces mais vibrantes do Marrocos, marcada pela arquitetura, pela cultura e pela gastronomia. Base turística de 3 noites.
      profile: três noites como base de entrada para a medina, os souks, Jemaa el-Fna, palácios e jardins. A estadia também prepara a transição para a travessia itinerante do Alto Atlas e do Saara.
      arrival_and_mobility: a chegada internacional está planejada pelo aeroporto de Marrakech (RAK). No centro histórico, a circulação é principalmente a pé; veículos não alcançam muitas ruas internas da medina. Confirmar com a hospedagem o ponto de desembarque, a distância real com bagagem e eventual encontro/apoio para chegar ao riad.
    evidence_refs:
      - scope: trip
        type: Evidence
        id: morocco-2027:evidence:transport-marrakech
  - id: morocco-2027:editorial:restaurant-restaurant-argana
    type: RestaurantEditorial
    title: Restaurant Argana
    summary: Estabelecimento na praça Jemaa el-Fna, com menu online que identifica tajines e tanjia marrakchia.
    subject_refs:
      - scope: trip
        type: Restaurant
        id: morocco-2027:restaurant:restaurant-argana
      - scope: shared
        type: Place
        id: place:city:marrakech
    media_refs:
      - scope: trip
        type: MediaUsage
        id: morocco-2027:media-usage:restaurant-argana
    evidence_refs:
      - scope: trip
        type: Evidence
        id: morocco-2027:evidence:restaurant-argana
    classification: recommended
    price_refs:
      - scope: trip
        type: BudgetItem
        id: morocco-2027:budget:restaurant-argana-tajine
      - scope: trip
        type: BudgetItem
        id: morocco-2027:budget:restaurant-argana-tanjia
    sections:
      context: Restaurante na praça Jemaa el-Fna, em Marrakech.
      location_access: Consultar os canais oficiais para contato e informações atualizadas. Meios de pagamento não identificados nas informações consultadas; confirmar diretamente com o estabelecimento.
      suitability: Menu oficial consultado em 13/12/2026 lista tajines de frango, kefta, cordeiro e carne bovina, além de tanjia marrakchia. Os preços referenciados são 70–110 MAD para tajines e 150 MAD para tanjia; valores sujeitos a alteração. Reconfirmar disponibilidade, preço e condições diretamente antes da visita.
  - id: morocco-2027:editorial:local-transport-marrakech
    type: LocalTransportEditorial
    title: Transporte local · Marrakech
    subject_refs:
      - scope: trip
        type: VisitGroup
        id: morocco-2027:visit-group:marrakech
    options:
      - id: marrakech-walk
        mode: "Caminhada na medina"
        status: preferred
        label: "Circulação nas ruas internas e atrações próximas"
        when_to_use: "Organize souks, Jemaa el-Fna e monumentos da medina a pé; veículos não alcançam muitas ruas internas."
        description: "Souks, Jemaa el-Fna e grande parte dos monumentos ficam em área de circulação pedonal. Confirmar com o riad o portão de desembarque e apoio com bagagem."
        limitations: "Ruas estreitas e áreas pedonais; não é adequada para malas ou deslocamentos longos."
        evidence_refs:
          - scope: trip
            type: Evidence
            id: morocco-2027:evidence:transport-marrakech
      - id: marrakech-bus
        mode: "Ônibus urbano"
        status: reference
        label: "Deslocamentos urbanos econômicos e ligação com o aeroporto"
        when_to_use: "Use a rede Marrakech Mobilité quando a linha atender origem e destino. A linha 19 liga o aeroporto ao centro."
        description: "Tarifa publicada de 4 MAD por viagem na rede urbana; linha 19 aeroporto–centro indicada a 30 MAD, com intervalo de 20 minutos, das 06h às 21h30. Reconfirmar."
        limitations: "Pode exigir caminhada final e não deixa necessariamente na porta da hospedagem."
        evidence_refs:
          - scope: trip
            type: Evidence
            id: morocco-2027:evidence:transport-marrakech
      - id: marrakech-taxi
        mode: "Petit taxi autorizado ou transfer do alojamento"
        status: alternative
        label: "Aeroporto, estação, Guéliz, Jardim Majorelle e bagagem"
        when_to_use: "Use para pontos fora da medina ou chegada com malas; priorize transfer combinado com o riad ou táxi oficial."
        description: "Portal turístico publica 70 MAD de dia e 100 MAD à noite na ligação aeroporto–centro; confirmar tarifa, taxímetro e ponto de encontro."
        limitations: "Trânsito, tarifa aplicável e ponto de embarque precisam ser confirmados."
        evidence_refs:
          - scope: trip
            type: Evidence
            id: morocco-2027:evidence:transport-marrakech
    evidence_refs:
      - scope: trip
        type: Evidence
        id: morocco-2027:evidence:transport-marrakech

---

# Marrakech

## Marrakech

Marrakech cresceu como centro político e comercial nas rotas que ligavam o Magrebe, o Atlas e as regiões saariana e subsaariana. Sua identidade urbana se organiza em torno da medina histórica, dos souks e de grandes conjuntos palacianos e religiosos, enquanto bairros mais recentes ampliam a cidade para além das muralhas. A praça Jemaa el-Fna funciona como espaço público de encontro e expressão cultural, com atividades que mudam ao longo do dia. No roteiro, Marrakech oferece a introdução à história urbana marroquina e o contraste entre patrimônio, vida cotidiana e expansão contemporânea.

### Route Role

Entre os souks, os pátios dos palácios, os jardins e a energia da medina, Marrakech revela uma das faces mais vibrantes do Marrocos, marcada pela arquitetura, pela cultura e pela gastronomia. Base turística de 3 noites.

### Profile

três noites como base de entrada para a medina, os souks, Jemaa el-Fna, palácios e jardins. A estadia também prepara a transição para a travessia itinerante do Alto Atlas e do Saara.

### Arrival And Mobility

a chegada internacional está planejada pelo aeroporto de Marrakech (RAK). No centro histórico, a circulação é principalmente a pé; veículos não alcançam muitas ruas internas da medina. Confirmar com a hospedagem o ponto de desembarque, a distância real com bagagem e eventual encontro/apoio para chegar ao riad.

### Local Transport

- 🚶Marrakech — circulação urbana e chegada
- Mobilidade dentro da cidade-base
- Caminhada na medina
- Souks, Jemaa el-Fna e grande parte dos monumentos da medina devem ser organizados a pé. Ruas estreitas e áreas pedonais limitam a chegada de carros; confirmar com o riad o portão ou ponto de desembarque mais próximo e o apoio com bagagem.
- Ônibus urbano
- A rede Marrakech Mobilité atende deslocamentos urbanos: a tarifa publicada é 4 MAD por viagem. A linha 19 liga o aeroporto ao centro por 30 MAD, a cada 20 minutos, das 6h às 21h30. Reconfirmar horários e tarifas antes da viagem; não presumir que o ônibus deixe o viajante na porta da hospedagem.
- Petit taxi autorizado ou transfer do alojamento
- Usar para aeroporto, estação ferroviária, Guéliz, Jardim Majorelle e outros pontos fora da medina. O portal turístico publica 70 MAD de dia e 100 MAD à noite para a ligação aeroporto–centro; confirmar tarifa aplicável, taxímetro e ponto de encontro no embarque.
- Comparação prática: medina a pé = menor custo e melhor acesso às atrações, mas esforço maior e sem acesso para malas; ônibus = 4 MAD por viagem e linha 19 do aeroporto a cada 20 min (06h–21h30; 30 MAD), econômico, porém com caminhada final; táxi = 70 MAD de dia/100 MAD à noite entre aeroporto e centro, mais confortável com bagagem, sujeito a trânsito e confirmação do ponto. Para chegada com malas, priorizar transfer combinado com o riad ou táxi oficial.
- Fontes: Visit Marrakech — Transport (https://www.visitmarrakech.com/en/transport) (rede urbana e ligação do aeroporto); consultar novamente antes da viagem.

## Restaurant Argana

Estabelecimento na praça Jemaa el-Fna, com menu online que identifica tajines e tanjia marrakchia.

### Context

Restaurante · Jemaa el-Fna, Marrakech

### Specialties

- Tajines e tanjia marrakchia
- Menu oficial consultado em 13/12/2026 lista tajines de frango, kefta, cordeiro e carne bovina, além de tanjia marrakchia. A oferta deve ser reconfirmada diretamente antes da visita.

### Price Range

Preços publicados no menu online: tajines de 70 a 110 MAD conforme a versão; tanjia marrakchia 150 MAD. Valores sujeitos a alteração e confirmação presencial.

### Opening Hours

Horário publicado: diariamente, 8h–23h. Reconfirmar antes da visita.

### Payment Methods

- Meios de pagamento não identificados nas informações consultadas; confirmar diretamente com o estabelecimento.

### Location Access

Place Jamaa El Fna, Marrakech. Consultar os canais oficiais para contato e informações atualizadas.

### Suitability

A oferta de tajines e tanjia está identificada no menu online; reconfirmar disponibilidade, preço e condições diretamente.

### Area Label

Jemaa el-Fna · Marrakech, Marrocos
