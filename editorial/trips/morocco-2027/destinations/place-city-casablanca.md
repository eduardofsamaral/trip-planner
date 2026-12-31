---
schema_version: 0.1.0
trip_id: morocco-2027
destination_ref:
  scope: shared
  type: Place
  id: place:city:casablanca
records:
  - id: morocco-2027:editorial:city-casablanca
    type: CityEditorial
    title: Casablanca
    about: "Casablanca se expandiu como porto atlântico e centro econômico, tornando-se a maior metrópole do Marrocos e um polo de comércio, indústria, serviços e cultura. Sua paisagem urbana combina edifícios administrativos e residenciais do período do Protetorado, exemplares de art déco e arquitetura moderna, bairros comerciais densos e grandes eixos viários. A Mesquita Hassan II, junto ao oceano, tornou-se um marco monumental da cidade, mas não resume sua identidade: Casablanca é sobretudo uma metrópole de trabalho, mobilidade e vida cotidiana. O contraste entre o centro histórico-comercial, os bairros modernos e a Corniche ajuda a entender sua escala."
    summary: "Casablanca se expandiu como porto atlântico e centro econômico, tornando-se a maior metrópole do Marrocos e um polo de comércio, indústria, serviços e cultura. Sua paisagem urbana combina edifícios administrativos e residenciais do período do Protetorado, exemplares de art déco e arquitetura moderna, bairros comerciais densos e grandes eixos viários. A Mesquita Hassan II, junto ao oceano, tornou-se um marco monumental da cidade, mas não resume sua identidade: Casablanca é sobretudo uma metrópole de trabalho, mobilidade e vida cotidiana. O contraste entre o centro histórico-comercial, os bairros modernos e a Corniche ajuda a entender sua escala."
    subject_refs:
      - scope: shared
        type: Place
        id: place:city:casablanca
      - scope: trip
        type: VisitGroup
        id: morocco-2027:visit-group:casablanca
    sections:
      route_role: Entre a arquitetura art déco, a vida portuária e a monumental Mesquita Hassan II à beira do Atlântico, Casablanca apresenta a face mais cosmopolita e contemporânea do Marrocos. Base turística de 2 noites.
      profile: duas noites como base final, com tempo para a Mesquita Hassan II e o passeio Art Déco/centro histórico, além de margem antes do voo internacional de retorno por Casablanca (CMN).
      arrival_and_mobility: a chegada prevista é de trem desde Rabat. Tramway e busway atendem parte dos deslocamentos urbanos; petit taxi pode ser mais conveniente para a Mesquita Hassan II, a Corniche e trajetos com bagagem. O percurso Casa Voyageurs–aeroporto CMN deve ser planejado separadamente, com horários e margem de embarque reconfirmados.
    evidence_refs:
      - scope: trip
        type: Evidence
        id: morocco-2027:evidence:transport-casablanca
  - id: morocco-2027:editorial:local-transport-casablanca
    type: LocalTransportEditorial
    title: Transporte local · Casablanca
    subject_refs:
      - scope: trip
        type: VisitGroup
        id: morocco-2027:visit-group:casablanca
    options:
      - id: casablanca-tram-bus
        mode: "Casatramway e Casabusway"
        status: preferred
        label: "Deslocamentos urbanos atendidos pela rede integrada"
        when_to_use: "Use o bilhete/rede comum e o aplicativo do operador para planejar o trajeto e verificar estações e horários."
        description: "8 MAD por viagem avulsa; 6 MAD com cartão recarregável, acrescido de 15 MAD pelo cartão. O busway publica intervalo de 5min30 em pico."
        limitations: "Frequência varia por linha; conferir cobertura para hotel, centro e atrações."
        evidence_refs:
          - scope: trip
            type: Evidence
            id: morocco-2027:evidence:transport-casablanca
      - id: casablanca-walk
        mode: "Caminhada por setores"
        status: reference
        label: "Centro Art Déco, Place Mohammed V e Marché Central"
        when_to_use: "Agrupe os pontos centrais conforme a localização da hospedagem."
        description: "Sem tarifa de transporte."
        limitations: "Corniche e Mesquita Hassan II devem ser tratadas como outro setor; não presumir percurso integral confortável a pé."
        evidence_refs:
          - scope: trip
            type: Evidence
            id: morocco-2027:evidence:transport-casablanca
      - id: casablanca-taxi
        mode: "Petit taxi"
        status: alternative
        label: "Mesquita Hassan II, Corniche e deslocamentos com bagagem"
        when_to_use: "Use para pontos afastados da rede ou quando a caminhada for pouco prática."
        description: "Preço a confirmar com taxímetro/operador."
        limitations: "Sujeito ao trânsito; confirmar local de retorno e condições para bagagem."
        evidence_refs:
          - scope: trip
            type: Evidence
            id: morocco-2027:evidence:transport-casablanca
    evidence_refs:
      - scope: trip
        type: Evidence
        id: morocco-2027:evidence:transport-casablanca

---

# Casablanca

## Casablanca

Casablanca se expandiu como porto atlântico e centro econômico, tornando-se a maior metrópole do Marrocos e um polo de comércio, indústria, serviços e cultura. Sua paisagem urbana combina edifícios administrativos e residenciais do período do Protetorado, exemplares de art déco e arquitetura moderna, bairros comerciais densos e grandes eixos viários. A Mesquita Hassan II, junto ao oceano, tornou-se um marco monumental da cidade, mas não resume sua identidade: Casablanca é sobretudo uma metrópole de trabalho, mobilidade e vida cotidiana. O contraste entre o centro histórico-comercial, os bairros modernos e a Corniche ajuda a entender sua escala.

### Route Role

Entre a arquitetura art déco, a vida portuária e a monumental Mesquita Hassan II à beira do Atlântico, Casablanca apresenta a face mais cosmopolita e contemporânea do Marrocos. Base turística de 2 noites.

### Profile

duas noites como base final, com tempo para a Mesquita Hassan II e o passeio Art Déco/centro histórico, além de margem antes do voo internacional de retorno por Casablanca (CMN).

### Arrival And Mobility

a chegada prevista é de trem desde Rabat. Tramway e busway atendem parte dos deslocamentos urbanos; petit taxi pode ser mais conveniente para a Mesquita Hassan II, a Corniche e trajetos com bagagem. O percurso Casa Voyageurs–aeroporto CMN deve ser planejado separadamente, com horários e margem de embarque reconfirmados.

### Local Transport

- 🚊Casablanca — centro, Corniche e Mesquita Hassan II
- Mobilidade dentro da cidade-base
- Casatramway e Casabusway
- 4 linhas de tramway · 2 linhas de busway · 151 estações
- O operador informa integração de tramway e busway com bilhete/rede comum e aplicativo para planejar trajetos, consultar horários e acompanhar o serviço. Conferir no mapa oficial quais estações atendem o hotel, o centro e os pontos de visita.
- Caminhada por setores
- Centro Art Déco, Place Mohammed V, Marché Central e bairros centrais podem ser agrupados conforme a hospedagem. A Corniche e a Mesquita Hassan II devem ser avaliadas como outro setor, sem presumir que todo o trajeto seja confortável a pé.
- Petit taxi
- Útil para a Mesquita Hassan II, Corniche, deslocamentos com bagagem e pontos afastados da rede. Confirmar taxímetro/preço e o local de retorno; prever trânsito nos horários de maior movimento.
- Comparação prática: tramway/busway custa 8 MAD por viagem avulsa (ou 6 MAD com cartão recarregável, mais 15 MAD pelo cartão); há integração entre as quatro linhas de tram e duas de busway. É a alternativa econômica, com frequência variável por linha; o busway publica intervalo de 5min30 em pico. Caminhada atende setores próximos; petit taxi é mais confortável para Corniche, mesquita e malas, mas depende do trânsito e de preço confirmado. Malas volumosas devem ser avaliadas com o operador antes do embarque. Para o aeroporto CMN, o trem ONCF parte de Casa Voyageurs: cerca de 30 min de viagem, com serviço de referência entre 06h50 e 22h50 e tarifa consultada de 60 MAD/80 MAD (2ª/1ª classe). Somar acesso à estação, espera e margem para procedimentos; táxi/transfer é porta a porta, mas sujeito a trânsito. Reconfirmar horários e tarifas antes da viagem.
- Fontes oficiais: Casatramway & Casabusway (https://www.casatramway.ma/); RATP Dev Casablanca — rede (https://www.ratpdev.com/fr/casablanca/). Consultadas em 18/12/2026; reconfirmar mapa, horários e bilhetagem antes da viagem.
