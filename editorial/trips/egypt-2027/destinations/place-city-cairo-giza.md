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
    about: Cairo é a capital política e cultural do Egito e uma das grandes metrópoles históricas do mundo árabe. Às margens do Nilo, reúne camadas de história islâmica, copta e moderna; ao lado, Gizé amplia esse contexto com a paisagem monumental da antiga realeza egípcia.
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
      category_label: Gastronomia egípcia
      context: Culinária nacional · comida urbana.
      consumption: Pergunte o tamanho da porção e se o molho picante é servido separadamente. É uma refeição substancial.
      where_to_find:
        - scope: trip
          type: Restaurant
          id: egypt-2027:restaurant:koshary-abou-tarek
      caveats:
        - As receitas variam; o molho picante pode vir à parte.
        - Contém trigo/glúten na massa. Confirmar composição, molhos e risco de contaminação cruzada diretamente com o estabelecimento.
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
    sections:
      area_label: Downtown Cairo · Cairo, Egito
      context: Restaurante especializado em koshari; o site oficial identifica a filial Shamblion/West El Balad.
      specialties:
        - Koshari · especialidade da casa
      price_range: Como referência secundária, quatro tamanhos de koshari aparecem listados por EGP 55–110. Não é faixa geral oficial do estabelecimento.
      opening_hours: Diretórios divergem entre 07h–01h e 09h–00h; o site oficial consultado não confirma horário. Confirmar antes da visita.
      payment_methods:
        - Cartão aparece em uma listagem, mas não foi confirmado pelo restaurante.
      location_access: "16 Maarouf St., esquina com Champollion St., filial Shamblion/West El Balad, Downtown Cairo. Telefones oficiais: 16011 e +20 2 2577 5935. Site: https://www.koshary-aboutarek.com/en/branches"
      suitability: Casa conhecida pelo prato associado à ficha gastronômica. Confirmar horário, preço vigente e meios de pagamento diretamente antes da visita.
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
---

# Cairo/Gizé

## Cairo/Gizé

Cairo é a capital política e cultural do Egito e uma das grandes metrópoles históricas do mundo árabe. Às margens do Nilo, reúne camadas de história islâmica, copta e moderna; ao lado, Gizé amplia esse contexto com a paisagem monumental da antiga realeza egípcia.

## Koshari (كشري)

Uma refeição urbana substancial que combina grãos, massa, molho de tomate e cebola crocante — um dos pratos mais reconhecíveis do Egito moderno.

### Category Label

Gastronomia egípcia

### Context

Culinária nacional · comida urbana.

### Consumption

Pergunte o tamanho da porção e se o molho picante é servido separadamente. É uma refeição substancial.

### Where To Find

- [object Object]

### Caveats

- As receitas variam; o molho picante pode vir à parte.
- Contém trigo/glúten na massa. Confirmar composição, molhos e risco de contaminação cruzada diretamente com o estabelecimento.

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
