---
schema_version: 0.1.0
trip_id: egypt-2027
destination_ref:
  scope: shared
  type: Place
  id: place:city:luxor
records:
  - id: egypt-2027:editorial:luxor
    type: CityEditorial
    title: Luxor
    subject_refs:
      - scope: shared
        type: Place
        id: place:city:luxor
      - scope: trip
        type: VisitGroup
        id: egypt-2027:visit-group:luxor
    about: "Luxor se encontra no território da antiga Tebas, que teve papel central na vida política e religiosa do Egito, sobretudo durante o Império Novo. O Nilo divide a visita entre a margem leste, associada à cidade atual e a grandes complexos de templos, e a margem oeste, onde se distribuem necrópoles, tumbas e templos funerários em uma paisagem mais árida. Essa separação não é apenas geográfica: reflete diferentes funções religiosas e funerárias na antiga Tebas e determina a logística contemporânea das visitas. Luxor é uma cidade habitada, com mercados, bairros e serviços, ao lado de um conjunto arqueológico de escala excepcional; compreender essa convivência ajuda a organizar os dias sem reduzir o destino a uma sequência de monumentos."
  - id: egypt-2027:editorial:aracan-eatabe-luxor
    type: StayEditorial
    title: Aracan Eatabe Luxor Hotel
    summary: Candidato com forte adequação territorial pela localização central na margem leste; unidade e condições tarifárias ainda pendentes.
    subject_refs:
      - scope: trip
        type: Stay
        id: egypt-2027:stay:aracan-eatabe-luxor
      - scope: shared
        type: Place
        id: place:city:luxor
    evidence_refs:
      - scope: trip
        type: Evidence
        id: egypt-2027:evidence:hotel-price-snapshot-dec-15-2026
    sections:
      profile: Hotel na Corniche El Nile, centro da margem leste.
      location_and_surroundings: Próximo ao Templo de Luxor, Museu, ferry e serviços centrais.
      advantages:
        - Melhor aderência territorial entre os candidatos de Luxor pesquisados.
        - Valor observado abaixo do teto preliminar de US$ 600 para o bloco.
      limitations:
        - Avaliações intermediárias exigem leitura recente de manutenção, limpeza e ruído.
        - Categoria tarifada, banheiro privativo, climatização e taxas finais não confirmados.
      price_and_conditions: US$ 262 por três noites (05–08/03/2027), dois adultos e um quarto, snapshot Axel de 15/12/2026. Referências anteriores de Booking eram de outro canal e não devem ser somadas ou confundidas.
      suitability: Recomendação preliminar por localização, condicionada à validação dos requisitos eliminatórios e do total final.
      area_label: Centro da margem leste / Corniche central
    classification: recommended
  - id: egypt-2027:editorial:iberotel-luxor
    type: StayEditorial
    title: Iberotel Luxor Hotel
    summary: Alternativa na margem leste, com tarifa reembolsável observada, mas unidade e micro-localização ainda precisam ser verificadas.
    subject_refs:
      - scope: trip
        type: Stay
        id: egypt-2027:stay:iberotel-luxor
      - scope: shared
        type: Place
        id: place:city:luxor
    evidence_refs:
      - scope: trip
        type: Evidence
        id: egypt-2027:evidence:hotel-price-snapshot-dec-15-2026
    sections:
      profile: Hotel na Corniche do Nilo, margem leste de Luxor.
      location_and_surroundings: Comparar percurso real a pé até o Templo de Luxor, estação e restaurantes com o Aracan.
      advantages:
        - Valor observado abaixo do teto preliminar de US$ 600 para o bloco.
        - Tarifa do snapshot descrita como reembolsável, com cancelamento grátis até 25/02/2027.
      limitations:
        - Banheiro privativo, climatização e configuração da cama da unidade tarifada ainda não confirmados.
        - Taxas finais e condições completas precisam ser reabertas.
      price_and_conditions: US$ 393 por três noites (05–08/03/2027), dois adultos e um quarto, snapshot de 15/12/2026.
      suitability: Alternativa comparável ao Aracan; não supera automaticamente a vantagem territorial do candidato central.
      area_label: Corniche do Nilo / margem leste
    classification: alternative

  - id: egypt-2027:editorial:molokhia-fatta
    type: FoodEditorial
    title: Molokhia e fatta
    summary: Preparações de cozinha doméstica presentes em ocasiões familiares e menus tradicionais, com variações regionais.
    subject_refs:
      - scope: trip
        type: FoodExperience
        id: egypt-2027:food-experience:molokhia-fatta
      - scope: shared
        type: Place
        id: place:city:luxor
    media_refs:
      - scope: trip
        type: MediaUsage
        id: egypt-2027:media-usage:molokhia-fatta
    evidence_refs:
      - scope: trip
        type: Evidence
        id: egypt-2027:evidence:luxor-food-guide
    sections:
      context: Culinária egípcia · pratos tradicionais.
      consumption: Perguntar se a molokhia é servida com coelho, frango ou carne bovina e se a fatta é porção individual ou para compartilhar.
      caveats:
        - Sofra Restaurant & Café é associado a pratos caseiros egípcios por guia local de 2026; El-Kababgy também é citado para fatta. São pistas secundárias, não confirmação de menu oficial atual.
        - Confirmar o prato do dia diretamente.
  - id: egypt-2027:editorial:hamam-mahshi
    type: FoodEditorial
    title: Hamam mahshi (pombo recheado)
    summary: Prato tradicional de ocasiões especiais, também encontrado em restaurantes de culinária egípcia.
    subject_refs:
      - scope: trip
        type: FoodExperience
        id: egypt-2027:food-experience:hamam-mahshi
      - scope: shared
        type: Place
        id: place:city:luxor
    media_refs:
      - scope: trip
        type: MediaUsage
        id: egypt-2027:media-usage:hamam-mahshi
    evidence_refs:
      - scope: trip
        type: Evidence
        id: egypt-2027:evidence:luxor-food-guide
    sections:
      context: Culinária egípcia · ocasiões especiais.
      consumption: Confirmar preço por unidade, tamanho e acompanhamentos antes de pedir.
      caveats:
        - Al-Sahaby Lane e El-Kababgy Luxor são citados por guia local de 2026 como locais que servem hamam mahshi; trata-se de evidência secundária, não de menu oficial consultado.
        - Confirmar disponibilidade, preço por unidade e acompanhamentos antes de pedir.
  - id: egypt-2027:editorial:sofra-luxor
    type: RestaurantEditorial
    title: Sofra Restaurant & Café
    summary: Casa tradicional no centro de Luxor, indicada como opção de culinária egípcia; pratos específicos ainda precisam de confirmação.
    subject_refs:
      - scope: trip
        type: Restaurant
        id: egypt-2027:restaurant:sofra-luxor
      - scope: shared
        type: Place
        id: place:city:luxor
    evidence_refs:
      - scope: trip
        type: Evidence
        id: egypt-2027:evidence:sofra-listings
    sections:
      context: Fontes secundárias associam a casa à cozinha egípcia e citam mezze, molokhia, hamam mahshi e tagine de cordeiro; não foi localizado menu oficial atual.
      location_access: Centro de Luxor · El Manshiya.
      suitability: Confirmar prato do dia, preço, horário, pagamento e acessibilidade diretamente antes da visita.
---

# Luxor

## Luxor

Luxor se encontra no território da antiga Tebas, que teve papel central na vida política e religiosa do Egito, sobretudo durante o Império Novo. O Nilo divide a visita entre a margem leste, associada à cidade atual e a grandes complexos de templos, e a margem oeste, onde se distribuem necrópoles, tumbas e templos funerários em uma paisagem mais árida. Essa separação não é apenas geográfica: reflete diferentes funções religiosas e funerárias na antiga Tebas e determina a logística contemporânea das visitas. Luxor é uma cidade habitada, com mercados, bairros e serviços, ao lado de um conjunto arqueológico de escala excepcional; compreender essa convivência ajuda a organizar os dias sem reduzir o destino a uma sequência de monumentos.

## Aracan Eatabe Luxor Hotel

Candidato com forte adequação territorial pela localização central na margem leste; unidade e condições tarifárias ainda pendentes.

### Profile

Hotel na Corniche El Nile, centro da margem leste.

### Location And Surroundings

Próximo ao Templo de Luxor, Museu, ferry e serviços centrais.

### Advantages

- Melhor aderência territorial entre os candidatos de Luxor pesquisados.
- Valor observado abaixo do teto preliminar de US$ 600 para o bloco.

### Limitations

- Avaliações intermediárias exigem leitura recente de manutenção, limpeza e ruído.
- Categoria tarifada, banheiro privativo, climatização e taxas finais não confirmados.

### Price And Conditions

US$ 262 por três noites (05–08/03/2027), dois adultos e um quarto, snapshot Axel de 15/12/2026. Referências anteriores de Booking eram de outro canal e não devem ser somadas ou confundidas.

### Suitability

Recomendação preliminar por localização, condicionada à validação dos requisitos eliminatórios e do total final.

### Area Label

Centro da margem leste / Corniche central

## Iberotel Luxor Hotel

Alternativa na margem leste, com tarifa reembolsável observada, mas unidade e micro-localização ainda precisam ser verificadas.

### Profile

Hotel na Corniche do Nilo, margem leste de Luxor.

### Location And Surroundings

Comparar percurso real a pé até o Templo de Luxor, estação e restaurantes com o Aracan.

### Advantages

- Valor observado abaixo do teto preliminar de US$ 600 para o bloco.
- Tarifa do snapshot descrita como reembolsável, com cancelamento grátis até 25/02/2027.

### Limitations

- Banheiro privativo, climatização e configuração da cama da unidade tarifada ainda não confirmados.
- Taxas finais e condições completas precisam ser reabertas.

### Price And Conditions

US$ 393 por três noites (05–08/03/2027), dois adultos e um quarto, snapshot de 15/12/2026.

### Suitability

Alternativa comparável ao Aracan; não supera automaticamente a vantagem territorial do candidato central.

### Area Label

Corniche do Nilo / margem leste
