---
schema_version: 0.1.0
trip_id: egypt-2027
destination_ref:
  scope: shared
  type: Place
  id: place:city:aswan
records:
  - id: egypt-2027:editorial:aswan
    type: CityEditorial
    title: Aswan
    subject_refs:
      - scope: shared
        type: Place
        id: place:city:aswan
      - scope: trip
        type: VisitGroup
        id: egypt-2027:visit-group:aswan
    about: "Aswan ocupa uma posição histórica no extremo sul do vale egípcio do Nilo, próxima à antiga região da Baixa Núbia e a rotas que conectavam o Egito ao interior africano. O rio, as ilhas graníticas e a antiga área das cataratas moldam uma paisagem distinta da região de Cairo e Luxor. A presença núbia é parte central da identidade cultural local, expressa em comunidades, arquitetura, línguas, artesanato e tradições alimentares; não deve ser tratada apenas como atração turística. Aswan também foi importante para a circulação de pessoas e mercadorias e para o acesso a pedreiras e monumentos do sul. No roteiro, a cidade oferece uma pausa de escala menor e uma leitura do Egito ligada ao Nilo, à Núbia e às paisagens fluviais."
  - id: egypt-2027:editorial:obelisk-nile-hotel
    type: StayEditorial
    title: Obelisk Nile Hotel
    summary: Candidato territorial prioritário para o centro/Corniche de Aswan; a unidade e as condições do quarto ainda precisam ser confirmadas.
    subject_refs:
      - scope: trip
        type: Stay
        id: egypt-2027:stay:obelisk-nile-hotel
      - scope: shared
        type: Place
        id: place:city:aswan
    evidence_refs:
      - scope: trip
        type: Evidence
        id: egypt-2027:evidence:obelisk-official-category-prices
    sections:
      area_label: Corniche El Nile · Aswan, Egito
      profile: Hotel indicado como candidato para a base de Aswan; recomendação editorial não significa seleção, disponibilidade ou reserva.
      location_and_surroundings: Corniche El Nile, margem leste central. Comparar a caminhada real até souk, estação e ponto de pickup.
      rooms_and_services:
        - O site oficial lista Standard Garden View e Obelisk Nile Shore Room.
        - Banheiro privativo e ar-condicionado são descritos para quartos do Obelisk Nile Towers; não transferir essas comodidades ao Obelisk Nile Hotel.
      advantages:
        - Candidato territorial prioritário para a região central/Corniche.
        - O site oficial apresenta tarifas públicas por categoria.
      limitations:
        - Não há cotação vinculada a 01–05/03/2027.
        - A identidade da unidade deve ser confirmada para evitar confusão com Obelisk Nile Towers.
        - Banheiro privativo e climatização não estão confirmados para a categoria do Obelisk Nile Hotel.
      price_and_conditions: Site oficial lista Standard Garden View a US$ 111,65/noite e Obelisk Nile Shore Room a US$ 127,05/noite; não são tarifas vinculadas a 01–05/03/2027. Confirmar propriedade exata, categoria dupla, banheiro, climatização, total de quatro noites, taxas, cancelamento e disponibilidade.
      suitability: Prioridade territorial recomendada para cotação, ainda sem elegibilidade da unidade nem seleção.
    classification: recommended
  - id: egypt-2027:editorial:hapi-hotel
    type: StayEditorial
    title: Hapi Hotel — Aswan
    summary: Alternativa econômica e central, ainda não elegível até confirmar a categoria da tarifa e as condições da unidade.
    subject_refs:
      - scope: trip
        type: Stay
        id: egypt-2027:stay:hapi-hotel
      - scope: shared
        type: Place
        id: place:city:aswan
    evidence_refs:
      - scope: trip
        type: Evidence
        id: egypt-2027:evidence:hotel-price-snapshot-dec-15-2026
    sections:
      profile: Hotel simples de padrão econômico, no centro de Aswan.
      location_and_surroundings: 10 Abtal El Tahrir, próximo ao souk e à Corniche; micro-localização conveniente para serviços cotidianos.
      advantages:
        - Menor total observado entre as propriedades comparadas no bloco de Aswan.
        - Localização central, próxima ao souk e à Corniche.
      limitations:
        - Padrão simples, não equivalente em conforto ao Obelisk ou ao Basma.
        - Categoria vinculada à tarifa, banheiro privativo, climatização e política documental precisam de confirmação.
        - Relatos de ruído devem ser verificados em avaliações recentes.
      price_and_conditions: US$ 223 por quatro noites (01–05/03/2027), dois adultos e um quarto; snapshot de 15/12/2026. Revalidar taxas, cancelamento e disponibilidade.
      suitability: Alternativa econômica; manter apenas se a unidade tarifada cumprir os requisitos eliminatórios.
      area_label: Centro de Aswan
    classification: alternative
  - id: egypt-2027:editorial:basma-hotel-aswan
    type: StayEditorial
    title: Basma Hotel Aswan
    summary: Alternativa de conforto e paisagem, com menor conveniência cotidiana que a região central.
    subject_refs:
      - scope: trip
        type: Stay
        id: egypt-2027:stay:basma-hotel-aswan
      - scope: shared
        type: Place
        id: place:city:aswan
    evidence_refs:
      - scope: trip
        type: Evidence
        id: egypt-2027:evidence:hotel-price-snapshot-dec-15-2026
    sections:
      profile: Hotel em área elevada ao sul do centro, no entorno do Museu Núbio.
      location_and_surroundings: A posição elevada e ao sul tende a exigir táxi para souk, estação e serviços centrais.
      advantages:
        - Alternativa de conforto e paisagem.
        - Valor observado dentro do teto preliminar de US$ 800 para Aswan.
      limitations:
        - Categoria, banheiro privativo, climatização e configuração de cama não confirmados.
        - Menor caminhabilidade e maior dependência de táxi.
        - Taxas finais e cancelamento precisam ser verificados.
      price_and_conditions: US$ 680 por quatro noites (01–05/03/2027), dois adultos e um quarto; snapshot Axel de 15/12/2026, sem confirmação de encargos finais.
      suitability: Alternativa de menor adequação territorial; não substituir a prioridade por localização central sem comparar o custo e tempo dos táxis.
      area_label: Sul do centro / Museu Núbio
    classification: less_suitable

  - id: egypt-2027:editorial:nubian-culinary-experience
    type: FoodEditorial
    title: Culinária núbia, guisados e pão gourrasa
    summary: A culinária núbia reflete tradições comunitárias do sul do Egito e do vale do Nilo; não há um prato único que represente toda a região.
    subject_refs:
      - scope: trip
        type: FoodExperience
        id: egypt-2027:food-experience:nubian-culinary-experience
      - scope: shared
        type: Place
        id: place:city:aswan
    media_refs:
      - scope: trip
        type: MediaUsage
        id: egypt-2027:media-usage:nubian-culinary-experience
    evidence_refs:
      - scope: trip
        type: Evidence
        id: egypt-2027:evidence:nubian-dreams-menu
    sections:
      context: Culinária regional · Aswan.
      consumption: Combinar a refeição com visita contratada com anfitriões locais; não fotografar moradores sem consentimento.
      caveats:
        - Nubian Dreams Restaurant & Café ou Kush Nubian Restaurant, na Ilha Elefantina, são pistas de busca; pratos individuais e menu atual não estão confirmados.
        - A fotografia é de um café da manhã no Arti ka Hotel & Restaurant em 2021; não representa o Nubian Dreams nem comprova seu menu.
  - id: egypt-2027:editorial:karkadeh
    type: FoodEditorial
    title: Karkadeh (كركديه)
    summary: Infusão muito difundida no Egito, frequentemente associada à hospitalidade e servida quente ou fria.
    subject_refs:
      - scope: trip
        type: FoodExperience
        id: egypt-2027:food-experience:karkadeh
      - scope: shared
        type: Place
        id: place:city:aswan
    media_refs:
      - scope: trip
        type: MediaUsage
        id: egypt-2027:media-usage:karkadeh
    evidence_refs:
      - scope: trip
        type: Evidence
        id: egypt-2027:evidence:karkadeh-upper-egypt-terroir
    sections:
      context: Bebida tradicional egípcia · Aswan e Alto Egito.
      consumption: Perguntar se é preparado na hora e se contém açúcar.
      caveats:
        - Cafés e restaurantes em Aswan são pistas gerais; não foi localizada confirmação de karkadeh no menu de um estabelecimento específico.
  - id: egypt-2027:editorial:nubian-dreams
    type: RestaurantEditorial
    title: Nubian Dreams Restaurant & Café
    summary: Restaurante/café de perfil egípcio-núbio na Ilha Elefantina, próximo à balsa pública.
    subject_refs:
      - scope: trip
        type: Restaurant
        id: egypt-2027:restaurant:nubian-dreams
      - scope: shared
        type: Place
        id: place:city:aswan
    evidence_refs:
      - scope: trip
        type: Evidence
        id: egypt-2027:evidence:nubian-dreams-menu
      - scope: trip
        type: Evidence
        id: egypt-2027:evidence:nubian-dreams-operations
    sections:
      context: A culinária núbia/egípcia é indicada por listagens secundárias; pratos individuais e menu atual não estão confirmados.
      location_access: Ilha Elefantina, próximo à balsa pública. A travessia depende do serviço de barco público.
      suitability: Confirmar funcionamento diretamente e verificar a última travessia antes de jantar; não tratar o horário de 24 horas como garantido.
  - id: egypt-2027:editorial:aswan-plaza-corniche
    type: StayEditorial
    title: Aswan Plaza Corniche Hotel
    summary: Alternativa de localização central, mas o snapshot de preço cobre apenas três das quatro noites planejadas.
    subject_refs:
      - scope: trip
        type: Stay
        id: egypt-2027:stay:aswan-plaza-corniche
      - scope: shared
        type: Place
        id: place:city:aswan
    evidence_refs:
      - scope: trip
        type: Evidence
        id: egypt-2027:evidence:aswan-plaza-partial-rate
    sections:
      profile: Candidato na Corniche central de Aswan, próximo a mercado e estação.
      area_label: Corniche El Nile · Aswan, Egito
      location_and_surroundings: Corniche central, Kornish Al Nile; validar percurso real até estação, souk e pickup.
      advantages:
        - Localização central e próxima a serviços cotidianos.
      limitations:
        - O snapshot Axel registra US$ 399 para 01–04/03/2027, três noites; não cobre o bloco completo de quatro noites.
        - Categoria dupla, banheiro privativo e climatização não foram confirmados para a tarifa parcial.
        - A fonte relata reformas, piscina rooftop fechada, ruído de tráfego e interiores datados.
        - A listagem menciona exigência de certidão para casais; confirmar por escrito se aplicável a hóspedes estrangeiros, sem inferir regra legal.
      conditions: Não extrapolar o valor de três noites para a quarta. Reabrir disponibilidade, total, categoria, taxas, cancelamento e condição da propriedade.
      suitability: Alternativa de comparação; não é cotação elegível para o bloco completo até que a quarta noite e os requisitos eliminatórios sejam confirmados.
    classification: alternative
---

# Aswan

## Aswan

Aswan ocupa uma posição histórica no extremo sul do vale egípcio do Nilo, próxima à antiga região da Baixa Núbia e a rotas que conectavam o Egito ao interior africano. O rio, as ilhas graníticas e a antiga área das cataratas moldam uma paisagem distinta da região de Cairo e Luxor. A presença núbia é parte central da identidade cultural local, expressa em comunidades, arquitetura, línguas, artesanato e tradições alimentares; não deve ser tratada apenas como atração turística. Aswan também foi importante para a circulação de pessoas e mercadorias e para o acesso a pedreiras e monumentos do sul. No roteiro, a cidade oferece uma pausa de escala menor e uma leitura do Egito ligada ao Nilo, à Núbia e às paisagens fluviais.

## Obelisk Nile Hotel

Candidato territorial prioritário para o centro/Corniche de Aswan; a unidade e as condições do quarto ainda precisam ser confirmadas.

### Area Label

Corniche El Nile · Aswan, Egito

### Profile

Hotel indicado como candidato para a base de Aswan; recomendação editorial não significa seleção, disponibilidade ou reserva.

### Location And Surroundings

Corniche El Nile, margem leste central. Comparar a caminhada real até souk, estação e ponto de pickup.

### Rooms And Services

- O site oficial lista Standard Garden View e Obelisk Nile Shore Room.
- Banheiro privativo e ar-condicionado são descritos para quartos do Obelisk Nile Towers; não transferir essas comodidades ao Obelisk Nile Hotel.

### Advantages

- Candidato territorial prioritário para a região central/Corniche.
- O site oficial apresenta tarifas públicas por categoria.

### Limitations

- Não há cotação vinculada a 01–05/03/2027.
- A identidade da unidade deve ser confirmada para evitar confusão com Obelisk Nile Towers.
- Banheiro privativo e climatização não estão confirmados para a categoria do Obelisk Nile Hotel.

### Price And Conditions

Site oficial lista Standard Garden View a US$ 111,65/noite e Obelisk Nile Shore Room a US$ 127,05/noite; não são tarifas vinculadas a 01–05/03/2027. Confirmar propriedade exata, categoria dupla, banheiro, climatização, total de quatro noites, taxas, cancelamento e disponibilidade.

### Suitability

Prioridade territorial recomendada para cotação, ainda sem elegibilidade da unidade nem seleção.

## Hapi Hotel — Aswan

Alternativa econômica e central, ainda não elegível até confirmar a categoria da tarifa e as condições da unidade.

### Profile

Hotel simples de padrão econômico, no centro de Aswan.

### Location And Surroundings

10 Abtal El Tahrir, próximo ao souk e à Corniche; micro-localização conveniente para serviços cotidianos.

### Advantages

- Menor total observado entre as propriedades comparadas no bloco de Aswan.
- Localização central, próxima ao souk e à Corniche.

### Limitations

- Padrão simples, não equivalente em conforto ao Obelisk ou ao Basma.
- Categoria vinculada à tarifa, banheiro privativo, climatização e política documental precisam de confirmação.
- Relatos de ruído devem ser verificados em avaliações recentes.

### Price And Conditions

US$ 223 por quatro noites (01–05/03/2027), dois adultos e um quarto; snapshot de 15/12/2026. Revalidar taxas, cancelamento e disponibilidade.

### Suitability

Alternativa econômica; manter apenas se a unidade tarifada cumprir os requisitos eliminatórios.

### Area Label

Centro de Aswan

## Basma Hotel Aswan

Alternativa de conforto e paisagem, com menor conveniência cotidiana que a região central.

### Profile

Hotel em área elevada ao sul do centro, no entorno do Museu Núbio.

### Location And Surroundings

A posição elevada e ao sul tende a exigir táxi para souk, estação e serviços centrais.

### Advantages

- Alternativa de conforto e paisagem.
- Valor observado dentro do teto preliminar de US$ 800 para Aswan.

### Limitations

- Categoria, banheiro privativo, climatização e configuração de cama não confirmados.
- Menor caminhabilidade e maior dependência de táxi.
- Taxas finais e cancelamento precisam ser verificados.

### Price And Conditions

US$ 680 por quatro noites (01–05/03/2027), dois adultos e um quarto; snapshot Axel de 15/12/2026, sem confirmação de encargos finais.

### Suitability

Alternativa de menor adequação territorial; não substituir a prioridade por localização central sem comparar o custo e tempo dos táxis.

### Area Label

Sul do centro / Museu Núbio
