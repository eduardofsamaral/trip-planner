---
schema_version: 0.1.0
trip_id: egypt-2027
destination_ref:
  scope: shared
  type: Place
  id: place:city:cairo-giza
records:
  - id: egypt-2027:editorial:cairo-gize
    type: CityEditorial
    title: Cairo/Gizé
    subject_refs:
      - scope: shared
        type: Place
        id: place:city:cairo-giza
      - scope: trip
        type: VisitGroup
        id: egypt-2027:visit-group:cairo-gize
    about: "Cairo é o centro político, econômico e cultural do Egito e uma metrópole formada por camadas históricas que se estendem muito além de um único centro monumental. A cidade histórica reúne heranças islâmicas e coptas, mercados, mesquitas, igrejas e bairros de diferentes períodos, enquanto o Nilo estrutura a geografia e os deslocamentos urbanos. Na margem oeste, Gizé integra a região metropolitana, mas apresenta outra escala e outra relação com o território: o planalto das pirâmides e a necrópole real pertencem à paisagem da antiga realeza egípcia. Tratar Cairo e Gizé como um único bloco de visita exige reconhecer as distâncias, o trânsito e a diferença entre a metrópole contemporânea e o sítio arqueológico."
  - id: egypt-2027:editorial:koshari
    type: FoodEditorial
    title: Koshari (كشري)
    summary: Uma refeição urbana substancial que combina grãos, massa, molho de tomate e cebola crocante — um dos pratos mais reconhecíveis do Egito moderno.
    subject_refs:
      - scope: trip
        type: FoodExperience
        id: egypt-2027:food-experience:koshari
    media_refs:
      - scope: trip
        type: MediaUsage
        id: egypt-2027:media-usage:koshari
    sections:
      context: Culinária nacional · comida urbana.
      consumption: Pergunte o tamanho da porção e se o molho picante é servido separadamente. É uma refeição substancial.
  - id: egypt-2027:editorial:koshary-abou-tarek
    type: RestaurantEditorial
    title: Koshary Abou Tarek
    summary: Casa conhecida pelo koshari, no centro do Cairo. A imagem é histórica e serve apenas como referência documental do estabelecimento.
    subject_refs:
      - scope: trip
        type: Restaurant
        id: egypt-2027:restaurant:koshary-abou-tarek
      - scope: shared
        type: Place
        id: place:city:cairo-giza
    media_refs:
      - scope: trip
        type: MediaUsage
        id: egypt-2027:media-usage:koshary-abou-tarek
    evidence_refs:
      - scope: trip
        type: Evidence
        id: egypt-2027:evidence:koshary-aboutarek-official
      - scope: trip
        type: Evidence
        id: egypt-2027:evidence:koshary-aboutarek-prices
    price_refs:
      - scope: trip
        type: BudgetItem
        id: egypt-2027:budget:koshary-abou-tarek
    sections:
      context: Restaurante especializado em koshari; o site oficial identifica a filial Shamblion/West El Balad.
      location_access: "Site oficial: https://www.koshary-aboutarek.com/en/branches. Uma listagem secundária menciona cartão, mas o meio de pagamento não foi confirmado diretamente; verificar antes da visita."
      suitability: Casa conhecida pelo koshari. Como referência secundária, quatro tamanhos aparecem listados por EGP 55–110; não é uma faixa geral oficial do estabelecimento. Confirmar horário, preço vigente e meios de pagamento diretamente antes da visita.
    classification: recommended
  - id: egypt-2027:editorial:steigenberger-el-tahrir-initial
    type: StayEditorial
    title: Steigenberger El Tahrir — Cairo inicial
    summary: Candidato de referência para as cinco noites iniciais no Cairo; o snapshot de preço é preliminar e a unidade tarifada ainda precisa ser verificada.
    subject_refs:
      - scope: trip
        type: Stay
        id: egypt-2027:stay:steigenberger-el-tahrir-initial
      - scope: shared
        type: Place
        id: place:city:cairo-giza
    evidence_refs:
      - scope: trip
        type: Evidence
        id: egypt-2027:evidence:hotel-price-snapshot-dec-15-2026
    sections:
      profile: Hotel candidato no setor de Tahrir/Downtown, associado ao bloco inicial de cinco noites.
      location_and_surroundings: Região central do Cairo; validar percursos porta a porta para os polos previstos e o acesso ao aeroporto.
      advantages:
        - Referência de localização central para combinar museus e Cairo histórico.
        - Valor observado abaixo do teto preliminar de US$ 1.000 para o bloco.
      limitations:
        - Categoria, configuração de camas e banheiro privativo da tarifa não foram confirmados.
        - Impostos, taxas finais e condições da cotação precisam ser reabertos.
      price_and_conditions: US$ 676 por cinco noites, dois adultos e um quarto, snapshot de 15/12/2026; tarifa descrita como reembolsável, mas condições completas não foram preservadas.
      suitability: Candidato de comparação, não seleção final. Só considerar elegível após validar unidade, banheiro privativo, climatização, total final e percurso real.
      area_label: Tahrir / Downtown
    classification: reference
  - id: egypt-2027:editorial:steigenberger-el-tahrir-final
    type: StayEditorial
    title: Steigenberger El Tahrir — Cairo final
    summary: Referência de hospedagem para proteger a conexão internacional na última noite; não representa seleção ou reserva.
    subject_refs:
      - scope: trip
        type: Stay
        id: egypt-2027:stay:steigenberger-el-tahrir-final
      - scope: shared
        type: Place
        id: place:city:cairo-giza
    evidence_refs:
      - scope: trip
        type: Evidence
        id: egypt-2027:evidence:hotel-price-snapshot-dec-15-2026
    sections:
      profile: Candidato de referência para uma noite no Cairo antes do retorno internacional.
      location_and_surroundings: Região de Tahrir/Downtown; comparar acesso porta a porta ao aeroporto no horário do voo.
      advantages:
        - Repetir a propriedade do Cairo inicial pode simplificar a logística, se o preço e a localização forem adequados.
        - Valor observado abaixo do teto preliminar de US$ 200 para a última noite.
      limitations:
        - Categoria, banheiro privativo, impostos e taxas da tarifa não confirmados.
        - Não há confirmação de disponibilidade para a data do bloco.
      price_and_conditions: US$ 162 por uma noite (08–09/03/2027), dois adultos e um quarto, snapshot de 15/12/2026; não há fonte direta da cotação recuperada no inventário.
      suitability: Referência comparativa; escolher somente após comparar acesso ao aeroporto e total final.

      area_label: Tahrir / Downtown
    classification: reference

  - id: egypt-2027:editorial:ful-medames-taameya
    type: FoodEditorial
    title: Ful medames e ta’ameya (فول مدمس / طعمية)
    summary: Combinação comum no café da manhã e em refeições rápidas; a ta’ameya egípcia costuma usar fava, não grão-de-bico.
    subject_refs:
      - scope: trip
        type: FoodExperience
        id: egypt-2027:food-experience:ful-medames-taameya
      - scope: shared
        type: Place
        id: place:city:cairo-giza
    media_refs:
      - scope: trip
        type: MediaUsage
        id: egypt-2027:media-usage:ful-medames-taameya
    evidence_refs:
      - scope: trip
        type: Evidence
        id: egypt-2027:evidence:ful-medames-traditional-breakfast
    sections:
      context: Culinária nacional · café da manhã.
      consumption: Verificar se acompanhamentos e picles estão incluídos; a oferta pode variar ao longo do dia.
      caveats:
        - Lojas e carrinhos de café da manhã no centro são pistas adequadas; não foi encontrada confirmação recente e específica de ful/ta’ameya em uma unidade de Felfela ou Gad. Oferta por estabelecimento não confirmada.
  - id: egypt-2027:editorial:tahrir-plaza-suites
    type: StayEditorial
    title: Tahrir Plaza Suites
    summary: Candidato bem localizado no eixo Tahrir, com categorias duplas documentadas, mas sem cotação para as datas do roteiro.
    subject_refs:
      - scope: trip
        type: Stay
        id: egypt-2027:stay:tahrir-plaza-suites
      - scope: shared
        type: Place
        id: place:city:cairo-giza
    evidence_refs:
      - scope: trip
        type: Evidence
        id: egypt-2027:evidence:tahrir-plaza-room-category
    sections:
      profile: Candidato de hospedagem no eixo Tahrir, próximo ao Museu Egípcio.
      area_label: Tahrir / Downtown
      location_and_surroundings: 19 Meret Basha Street, região de Tahrir/Downtown; validar percursos porta a porta para as atrações e o aeroporto.
      rooms_and_services:
        - O canal de reservas descreve Hathor Deluxe Double (18 m²), Queen (20–22 m²) e King com banheiro privativo e ar-condicionado.
      advantages:
        - Localização no eixo Tahrir, conveniente para comparar com a referência de Downtown.
      limitations:
        - O calendário público consultado não apresentou as datas de 24/02–01/03/2027.
        - O vínculo do canal de reservas com a propriedade e a categoria exata precisam ser reconfirmados.
      conditions: Sem total confirmado para cinco noites, dois adultos e um quarto. Confirmar categoria dupla específica, disponibilidade, tarifa total com impostos/taxas, cancelamento, cama e ruído.
      suitability: Candidato recomendado para cotação paralela; não representa seleção nem reserva.
    classification: recommended
  - id: egypt-2027:editorial:grand-city-palace
    type: StayEditorial
    title: Grand City Palace Hotel
    summary: Alternativa central para cotação paralela ao candidato prioritário, sem tarifa confirmada para as datas.
    subject_refs:
      - scope: trip
        type: Stay
        id: egypt-2027:stay:grand-city-palace
      - scope: shared
        type: Place
        id: place:city:cairo-giza
    evidence_refs:
      - scope: trip
        type: Evidence
        id: egypt-2027:evidence:grand-city-palace-room-category
    sections:
      profile: Hotel candidato na região central do Cairo, no entorno de Tahrir.
      area_label: Abdeen / Downtown
      location_and_surroundings: Al Amir Kedadar, Downtown/entorno de Tahrir; confirmar o endereço e o percurso real até as bases de visita.
      rooms_and_services:
        - Booking.com descreve quartos Deluxe Double ou Twin para dois hóspedes, com banheiro privativo e ar-condicionado.
      advantages:
        - Alternativa central para comparação com Tahrir Plaza Suites e Steigenberger El Tahrir.
        - Snapshot de 15/12/2026 registrava 8,3/10 em 160 avaliações no Booking.com.
      limitations:
        - Não há tarifa confirmada para 24/02–01/03/2027.
        - Revalidar manutenção, limpeza, ruído, configuração de cama, taxas e cancelamento.
      conditions: Preços de outras datas não foram usados como cotação para o roteiro. Confirmar disponibilidade e total final para cinco noites, dois adultos e um quarto.
      suitability: Alternativa de localização central; elegibilidade depende da validação da unidade e das condições finais.
    classification: alternative
---

# Cairo/Gizé

## Cairo/Gizé

Cairo é o centro político, econômico e cultural do Egito e uma metrópole formada por camadas históricas que se estendem muito além de um único centro monumental. A cidade histórica reúne heranças islâmicas e coptas, mercados, mesquitas, igrejas e bairros de diferentes períodos, enquanto o Nilo estrutura a geografia e os deslocamentos urbanos. Na margem oeste, Gizé integra a região metropolitana, mas apresenta outra escala e outra relação com o território: o planalto das pirâmides e a necrópole real pertencem à paisagem da antiga realeza egípcia. Tratar Cairo e Gizé como um único bloco de visita exige reconhecer as distâncias, o trânsito e a diferença entre a metrópole contemporânea e o sítio arqueológico.

## Koshari (كشري)

Uma refeição urbana substancial que combina grãos, massa, molho de tomate e cebola crocante — um dos pratos mais reconhecíveis do Egito moderno.

### Context

Culinária nacional · comida urbana.

### Consumption

Pergunte o tamanho da porção e se o molho picante é servido separadamente. É uma refeição substancial.

## Koshary Abou Tarek

Casa conhecida pelo koshari, no centro do Cairo. A imagem é histórica e serve apenas como referência documental do estabelecimento.

### Area Label

Downtown Cairo · Cairo, Egito

### Context

Restaurante especializado em koshari; o site oficial identifica a filial Shamblion/West El Balad.

### Specialties

- Koshari · especialidade da casa

### Price Range

Como referência secundária, quatro tamanhos de koshari aparecem listados por EGP 55–110. Não é faixa geral oficial do estabelecimento.

### Opening Hours

Diretórios divergem entre 07h–01h e 09h–00h; o site oficial consultado não confirma horário. Confirmar antes da visita.

### Payment Methods

- Cartão aparece em uma listagem, mas não foi confirmado pelo restaurante.

### Location Access

16 Maarouf St., esquina com Champollion St., filial Shamblion/West El Balad, Downtown Cairo. Telefones oficiais: 16011 e +20 2 2577 5935. Site: https://www.koshary-aboutarek.com/en/branches

### Suitability

Casa conhecida pelo prato associado à ficha gastronômica. Confirmar horário, preço vigente e meios de pagamento diretamente antes da visita.

## Steigenberger El Tahrir — Cairo inicial

Candidato de referência para as cinco noites iniciais no Cairo; o snapshot de preço é preliminar e a unidade tarifada ainda precisa ser verificada.

### Profile

Hotel candidato no setor de Tahrir/Downtown, associado ao bloco inicial de cinco noites.

### Location And Surroundings

Região central do Cairo; validar percursos porta a porta para os polos previstos e o acesso ao aeroporto.

### Advantages

- Referência de localização central para combinar museus e Cairo histórico.
- Valor observado abaixo do teto preliminar de US$ 1.000 para o bloco.

### Limitations

- Categoria, configuração de camas e banheiro privativo da tarifa não foram confirmados.
- Impostos, taxas finais e condições da cotação precisam ser reabertos.

### Price And Conditions

US$ 676 por cinco noites, dois adultos e um quarto, snapshot de 15/12/2026; tarifa descrita como reembolsável, mas condições completas não foram preservadas.

### Suitability

Candidato de comparação, não seleção final. Só considerar elegível após validar unidade, banheiro privativo, climatização, total final e percurso real.

### Area Label

Tahrir / Downtown

## Steigenberger El Tahrir — Cairo final

Referência de hospedagem para proteger a conexão internacional na última noite; não representa seleção ou reserva.

### Profile

Candidato de referência para uma noite no Cairo antes do retorno internacional.

### Location And Surroundings

Região de Tahrir/Downtown; comparar acesso porta a porta ao aeroporto no horário do voo.

### Advantages

- Repetir a propriedade do Cairo inicial pode simplificar a logística, se o preço e a localização forem adequados.
- Valor observado abaixo do teto preliminar de US$ 200 para a última noite.

### Limitations

- Categoria, banheiro privativo, impostos e taxas da tarifa não confirmados.
- Não há confirmação de disponibilidade para a data do bloco.

### Price And Conditions

US$ 162 por uma noite (08–09/03/2027), dois adultos e um quarto, snapshot de 15/12/2026; não há fonte direta da cotação recuperada no inventário.

### Suitability

Referência comparativa; escolher somente após comparar acesso ao aeroporto e total final.

### Area Label

Tahrir / Downtown
