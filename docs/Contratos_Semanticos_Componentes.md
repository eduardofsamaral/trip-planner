---
layout: page
title: "Contratos Semânticos dos Componentes de Domínio"
permalink: /metodo/contratos-semanticos-componentes/
---

# Contratos Semânticos dos Componentes de Domínio

**Versão:** 3.2  
**Estado:** APIs semânticas de RestaurantCard, StayCard, ExperienceCard, VisitCard e FoodCard implementadas e integradas na `main` (PRs #325, #327, #328, #330 e #331). RegionCard e VisaCard possuem contratos semânticos explícitos e integrados ao ClassificationBadge.

Este documento define as APIs semânticas dos componentes de domínio. A presença de um campo aqui não significa que o renderer já o consuma.

## Responsabilidade dos textos da execução diária

- `DayPlan.summary` contém a síntese do dia e é apresentada uma única vez na linha do tempo.
- `DayPlan.notes` contém ressalvas e orientações de âmbito diário, aplicáveis ao conjunto do dia.
- `Activity.notes` contém somente informação específica daquela atividade, como modalidade, condição operacional ou instrução própria.
- Não copiar `DayPlan.summary` para `Activity.notes`, mesmo que se pretenda acrescentar uma frase ao final. Manter apenas o complemento em `Activity.notes`.
- O renderer apresenta os campos sem comparar, recortar ou reescrever frases. A validação semântica emite aviso quando `Activity.notes` começa repetindo `DayPlan.summary`.

## 1. Convenções de nomenclatura

- Usar nomes que expressem finalidade, nunca posição (detail1, fact2, stat3).
- Usar o sufixo _content quando o campo representar um bloco editorial ou formatado — normalmente Markdown — e isso ajudar a distingui-lo de um valor, estado, metadado ou objeto estruturado.
- Não acrescentar _content automaticamente a todo campo textual.
- Usar _state para estados categóricos; _note para observações explicativas curtas; nomes no plural para coleções; e _url para endereços web.
- O chamador fornece dados e conteúdo. O componente de domínio controla títulos canônicos, ordem, hierarquia, apresentação, ícones e omissão de campos opcionais.
- Componentes visuais não interpretam semântica de domínio.
- **VisitGroup de circuito:** `description` é a síntese editorial pública; `duration_label` é o rótulo explícito de duração (dias/noites ou horas); `route_label` é a sequência curta e curada a exibir no cabeçalho. `notes` preserva contexto de planejamento/operação e não serve como fallback de descrição. Não derivar dias de noites nem reconstruir o percurso a partir de texto livre.
- Campos opcionais vazios são omitidos. Nenhum dado fornecido pode desaparecer silenciosamente.
- Campos semanticamente distintos não podem ser fundidos nem usados como fallback uns dos outros sem regra explícita.
- Evidência, cotação, elegibilidade, prioridade editorial, disponibilidade e alerta são dimensões independentes.

## 2. StayCard — hospedagem

| Campo | Função |
|---|---|
| priority | Estado explícito de prioridade: `recommended`, `alternative`, `less_suitable`, `reference` ou `excluded`; não representa evidência, elegibilidade nem reserva. `reference` é referência de mercado e `excluded` significa retirado da comparação, não “não elegível”. Não há valor padrão. |
| evidence_state | Texto de estado da evidência, exibido literalmente como informação de pesquisa; ainda sem enum canônico validado. |
| quote_state | Texto de situação da cotação, exibido literalmente como informação de pesquisa; ainda sem enum canônico validado. |
| eligibility_state | Texto de adequação, exibido literalmente como informação de pesquisa; ainda sem enum canônico validado. |
| evidence_note | Explica qualidade, origem ou limitação da evidência. |
| quote_note | Explica datas, categoria, composição ou lacunas do preço. |
| eligibility_note | Explica condições que afetam a adequação. |
| research_note | Preserva uma observação legada sobre o estado da pesquisa quando sua classificação em evidência/cotação/adequação ainda não é segura. Não substitui os três estados estruturados; é exibida como observação, não como estado categórico. |
| price_indicator | Síntese compacta do preço; não substitui preço detalhado ou estado da cotação. |
| location_indicator | Síntese da localização/acesso. |
| room_indicator | Síntese da categoria e configuração da acomodação. |
| price_note | Explicação complementar do preço, exibida fora do Chip. |
| location_note | Explicação complementar da localização/acesso, exibida fora do Chip. |
| room_note | Explicação complementar da categoria/configuração, exibida fora do Chip. |
| price | Conteúdo detalhado de preço, datas, taxas e premissas. |
| privacy | Conteúdo detalhado de quarto, banheiro e privacidade. |
| conditions | Condições e pendências operacionais. |
| details | Contexto adicional da propriedade e comparação. |

Apresentação: identidade e canais; prioridade; evidência e cotação; adequação; avaliação; indicadores; preço e privacidade; condições; detalhes. Prioridade, evidência, cotação e elegibilidade devem ter rótulos próprios. Condições não substituem estado da evidência ou cotação. A migração deve preservar integralmente o conteúdo atual de status, conditions, price, privacy, details e indicadores. Mensagens legadas sem classificação segura migram literalmente para research_note; não inferir evidence_state, quote_state ou eligibility_state. Não converter texto livre em estado categórico sem classificação verificável.

## 3. ExperienceCard — atração ou experiência

Subseções editoriais opcionais, com títulos e ordem controlados pelo componente:

| Campo | Título |
|---|---|
| observation_content | O que observar |
| experience_content | Percurso e experiências |
| access_cost_content | Acesso, ingressos e custo |
| opening_hours_content | Horário de funcionamento |
| comfort_safety_content | Conforto e cuidados |
| itinerary_fit_content | Como encaixar no roteiro |

Usar a coleção indicators com identificadores permitidos: duration, opening_hours, best_time, admission, physical_effort e access. Cada item pode conter value, note e icon, quando aplicável. O campo state não integra a API dos indicadores de atrações. O identificador determina rótulo, ícone e posição; não enviar títulos livres nem slots numéricos. A coleção é variável e não exige preenchimento artificial.

Prioridade editorial (must-see, recommended, complementary), indicadores, estado operacional, evidência e alertas permanecem separados. Galeria, créditos, introdução, essencial e link oficial de ação continuam como campos próprios.

## 4. VisitCard — excursão ou logística de visita

| Campo | Função |
|---|---|
| route | Percurso exibido no cabeçalho (origem → destinos → retorno, quando aplicável). |
| duration | Duração porta a porta ou dimensão indicada pelo rótulo. |
| duration_label | Dimensão da duração; rótulo acessível do chip. |
| travel_mode | Modalidade de referência. |
| travel_mode_icon | Ícone explícito da modalidade de referência; não inferir pelo texto nem reutilizar o ícone de percurso. |
| summary | Síntese logística. |
| route_content | Percurso e sequência. |
| alternatives_content | Alternativas de deslocamento. |
| operating_conditions_content | Frequência, horários e condições operacionais. |
| precautions_content | Cuidados, riscos e limitações. |
| itinerary_fit_content | Integração ao roteiro. |
| transport_options | Coleção estruturada de alternativas de transporte. |

O cabeçalho apresenta três chips nomeados: percurso, duração e modalidade de referência. O renderer controla ordem e apresentação; não há indicadores de origem/destino nem slots posicionais. Os chips usam ícones distintos: percurso (route.svg), duração (timer.svg) e ícone de modalidade informado em travel_mode_icon. A ausência de um campo opcional omite somente seu chip.

As subseções usam as chaves semânticas route, alternatives, operating_conditions, precautions e itinerary_fit. O include de ícones recebe a chave, não interpreta o título nem a posição. O mapeamento mantém ícones distintos dentro do VisitCard: footsteps.svg, bus.svg, clock.svg, shield-check.svg e calendar-check.svg, respectivamente.

Cada transport_option pode registrar modalidade, duração porta a porta, custo e moeda, conforto, frequência, risco de conexão, fonte, data e observações. Para mobilidade urbana, `LocalTransportEditorial` agrupa opções por uma única `VisitGroup` (cidade-base); cada opção registra `when_to_use`, `description`, `limitations`, critérios comparáveis opcionais e referências de evidência próprias. A ordenação segue o papel explícito (`preferred`, `reference`, `alternative`, `conditional`, `unconfirmed`, `not_recommended`, `not_approved`) e é estável dentro do papel. Os critérios de custo, conforto, frequência e risco são opcionais: quando trouxerem informação útil, devem ser incorporados ao texto da própria alternativa em frase ou parágrafo conciso, com rótulos textuais claros (Custo, Conforto, Frequência, Conexões e risco) e separados por pontuação discreta. Não renderizar chips, ícones ou uma linha paralela de indicadores para esses critérios. O texto deve ser autossuficiente e explícito (por exemplo, “Confortável”, “Razoável”, “Desconfortável” ou “Baixo risco”), evitando “Alto”, “Médio” ou “Baixo” isolados (credit-card, armchair, calendar-check e shield-alert, respectivamente). Omitir campos sem dado relevante, sem placeholders. Avaliações qualitativas devem ser identificadas como relativas/preliminares e nunca apresentadas como cotação ou tarifa confirmada; não inventar valores, frequências ou garantias. Dados desconhecidos permanecem explicitamente não confirmados ou não encontrados quando essa condição altera a decisão. Comparação de transporte é estrutura própria, não HTML livre em transport_content. A logística da excursão não deve ser modelada como ficha de atração. A síntese não deve repetir “Dinâmica logística” nem descrever novamente a condição de bate-volta já identificada pelo componente.

## 5. FoodCard — prato ou bebida

O componente representa exclusivamente prato ou bebida. O argumento type="dish" é redundante e não integra a API.

| Campo | Título |
|---|---|
| composition_content | Composição |
| experience_content | Consumo e experiência |
| consumption_content | Momento e forma de consumo |
| where_to_find_content | Onde encontrar |
| sources_content | Fontes e canais |

Os blocos são opcionais e a ordem é controlada pelo componente. Alergênicos, restrições e riscos alimentares permanecem em alerta visível no fluxo principal, fora de conteúdo recolhível.

A coleção obrigatória `metadata` contém três registros nomeados, nesta ordem:
1. `id=profile` — perfil/tipo do prato ou bebida.
2. Exatamente um entre `id=consumption_moment` — momento de consumo — e `id=experience_context` — contexto de experiência.
3. `id=destination_context` — relação com cidade, região ou destino.

Cada registro exige `id` e `value`; `icon` é opcional. Os rótulos são definidos pelo componente, não pelo chamador. `consumption_moment` usa o ícone semântico `meal-time.svg`; `experience_context` pode não ter ícone. A coleção é serializada em captura Liquid no corpo do roteiro, com propriedades nomeadas separadas por `|` e registros separados por `||`; os valores não podem conter esses delimitadores. Não usar `fact1…factN` nem transferir conteúdo editorial para front matter ou `_data`.

Onde encontrar e fontes/canais são blocos distintos. Links e referências que sustentam a informação devem permanecer em `sources_content`, com rótulo reconhecível e URL original.

## 6. RestaurantCard — restaurante

Campos semânticos aprovados:

- menu_content — Oferta e menu
- pricing_content — Preços
- opening_hours_content — Funcionamento
- payment_content — Pagamento
- contact_content — Endereço e contato
- sources_content — Fontes e canais

São campos opcionais, não seis requisitos de preenchimento para todo estabelecimento. O componente define títulos, ícones, ordem, hierarquia e omissão. Canais oficiais no cabeçalho não devem ser repetidos desnecessariamente em fontes. Os fatos compactos ainda precisam de contrato semântico próprio; fact1…factN são dívida de migração, não modelo-alvo.

## 7. RegionCard — região ou bairro

Preservar a API semântica: title/name, role, area, profile, summary, access, convenience, tradeoff, details, subject_refs, media_refs e evidence_refs. Valores válidos de role: primary, alternative, conditional, not_recommended e experience. `area` identifica a micro-localização; `profile` resume o tipo de região; `summary` apresenta a leitura territorial; `access`, `convenience` e `tradeoff` são eixos distintos para avaliar deslocamento, serviços e limitações. `details` permanece texto simples. A região referencia exatamente uma cidade-base (`VisitGroup`); mídia e evidências usam referências tipadas. Não confundir recomendação territorial com escolha ou reserva de hospedagem.

## 8. VisaCard — condições de entrada

Preservar os campos semânticos existentes: modalidade, custo, validade, documentos, estado, fonte, data de consulta e reconfirmação. Definir obrigatoriedade e omissão individual dos fatos. Seções sem informação útil não devem ser renderizadas vazias. Estado, fonte, data e reconfirmação permanecem distintos. Os campos opcionais procedure_url e procedure_label formam um único link de ação oficial; só renderizar quando ambos forem válidos e não substituir source_url, fonte, data ou reconfirmação.

## 9. PracticalInfoCard e EmergencyContact — informações práticas e contatos

**PracticalInfoCard** agrupa orientação prática específica por tema. API: title e content_html obrigatórios; icon opcional e decorativo. O chamador fornece conteúdo HTML preparado/seguro; o include controla moldura, hierarquia e apresentação. Usar dentro de uma coleção temática responsiva; não converter cada parágrafo em card, não ocultar alertas e não usar o componente para substituir Alert.

**EmergencyContact** apresenta um contato acionável. API: name, number e coverage (opcionais quando não houver informação confirmada), icon, note, url e kind opcionais. kind=consular identifica contato consular e pode ocupar a largura da grade. Contatos nacionais, locais e consulares devem ser agrupados e rotulados por cobertura. Divergências entre fontes permanecem explícitas; não inferir diferenças móvel/fixo ou códigos internacionais sem fonte primária suficiente.

## 10. Critérios de conformidade e migração

- Rejeitar slots posicionais e campos desconhecidos.
- Validar tipos, valores categóricos e obrigatoriedade.
- Verificar títulos e ordem canônicos no renderer, não por nomes de destinos.
- Testar coleções vazias, parciais, completas e com identificadores inválidos.
- Verificar que omissões não alteram títulos, posição ou conteúdo dos demais campos.
- Verificar que todos os dados fornecidos são consumidos ou geram erro explícito.
- Distinguir prioridade, evidência, cotação, elegibilidade, disponibilidade e alerta.
- Usar fixtures sintéticas e comparar fonte, HTML e DOM publicado.
- Migrar chamadas somente após aprovação do contrato e dos testes.
- Não alterar dados, decisões, custos, horários, reservas ou estados de viagem durante migração de API.

## 11. Estado de implementação

| Componente | Estado na `main` | Referência |
|---|---|---|
| RestaurantCard | API semântica implementada; chamadas dos pilotos migradas. | PR #325 |
| StayCard | Estados independentes de evidência, cotação e adequação, notas e chamadas do piloto integrados. | PR #327 |
| ExperienceCard | Subseções nomeadas e coleção de indicadores sem slots posicionais integradas. | PR #328 |
| VisitCard | Campos logísticos semânticos e alternativas estruturadas de transporte integrados. | PR #330 |
| FoodCard | Conteúdo editorial nomeado, metadados identificados e alertas alimentares preservados fora do disclosure. | PR #331 |

A conclusão acima refere-se à integração das APIs e chamadas migradas nos escopos dessas PRs; não significa que todo o conteúdo de todos os roteiros já tenha sido migrado, nem que RegionCard e VisaCard tenham sido reestruturados. O inventário arquitetural deve continuar verificando dados não consumidos, estados vazios, acessibilidade, publicação e paridade do DOM.

**RegionCard:** `role` é obrigatório e aceita somente `primary`, `alternative`, `conditional`, `not_recommended` ou `experience`. Cada valor mapeia para rótulo e tom canônicos descritos na seção 14. Estado ausente ou inválido não recebe badge nem classe de variante; não há fallback. `details` permanece texto simples até contrato específico em contrário.

**VisaCard:** o contrato usa `requirement_state` para comunicar a exigência de entrada para brasileiros (`required`, `exempt`, `conditional`, `unconfirmed`). O renderer e os dois pilotos consomem esse contrato. Não acompanha solicitação ou emissão individual. `procedure_url` e `procedure_label` são opcionais e só aparecem em par quando há procedimento oficial aplicável.

Não declarar conformidade além do escopo efetivamente integrado. Cada alteração futura deve preservar os dados dos roteiros e seguir a ordem, os campos e as coleções definidos neste contrato.


## 12. TransportOption e estado de deslocamento

- `status` representa a recomendação da alternativa: `preferred`, `reference`, `alternative`, `conditional`, `unconfirmed`, `not_recommended` ou `not_approved`. O `label` textual correspondente permanece obrigatório e visível.
- Critérios opcionais: `duration`, `cost` + `currency`, `comfort`, `frequency` e `connection_risk`. Campos vazios são omitidos, nunca renderizados como rótulos sem valor.
- `source` e `date` são metadados de rastreabilidade; não devem ser repetidos automaticamente em cada cartão. Preservar os dados e consolidar sua apresentação pública na seção de fontes quando aplicável.
- Estado operacional de `transfers` e `route_stages.transfer_after` é dimensão independente, com texto e variante próprios. Não inferir que trecho recomendado esteja contratado ou confirmado.




### 12.1 TransportLeg — deslocamento entre cidades-base

- **Identidade e sequência:** `RouteStage` determina a ordem geográfica e as referências de origem/destino; `TransportLeg` descreve o deslocamento associado. A associação é feita pelas referências explícitas, nunca pela posição coincidente de arrays.
- **Campos opcionais de apresentação:** `operator`, `segment_duration_minutes`, `door_to_door_duration_minutes`, `duration_with_stops_min_minutes`, `duration_with_stops_max_minutes`, `intermediate_stops`, `distance_km` e `operational_alert`. A ausência de qualquer campo é válida e não gera placeholder.
- **Paradas de passagem:** cada item de `intermediate_stops` pode declarar `sequence` e `visit_group_ref` para ligar uma parada a um `VisitGroup(group_type=passage_stop)`. A referência deve resolver um único Place e o grupo deve apontar para o circuito pai; não criar cidade-base ou pernoite implícito.
- **Operação de transfer:** `pickup`, `dropoff`, `luggage_policy` e `confirmation_checklist` são campos opcionais estruturados. Eles descrevem o serviço planejado e o que falta confirmar; não inferir preço, operador, guia, permissões ou disponibilidade.
- **Reserva/contratação:** `booking_status` distingue `not_booked`, `quote_requested`, `quote_received`, `contracted`, `ticketed` e `cancelled`. É independente de `certainty`: uma preferência ou estimativa não equivale a contratação.

- **Duração com paradas:** `duration_with_stops_min_minutes` e `duration_with_stops_max_minutes` formam uma faixa estimada de serviço que inclui as paradas estruturadas em `intermediate_stops`. Exibir como “Duração estimada com paradas”; não chamar de condução pura nem de porta a porta quando o escopo completo não estiver comprovado. Ambos os limites exigem `certainty` e `evidence_refs`.
- **Duração:** `segment_duration_minutes` representa somente o tempo embarcado/no veículo; `door_to_door_duration_minutes` representa o percurso completo entre hospedagens, incluindo acesso, espera, conexões e chegada. Se ambas existirem, apresentar porta a porta como principal e o trecho isolado como secundário, com rótulos distintos. Nunca derivar porta a porta de duração parcial.
- **Compatibilidade:** `duration_minutes` e `duration_scope` são campos legados/transicionais. Quando `duration_scope` estiver ausente, não apresentar a duração no card; quando presente, mapear explicitamente para trecho ou porta a porta. Não remover nem invalidar registros legados nesta evolução.
- **Distância:** `distance_km` é número positivo em quilômetros e exige `distance_basis` (`road`, `rail`, `air`, `water`, `route`, `straight_line` ou `other`). Só comparar valores com bases equivalentes; a medida e sua fonte devem ser sustentadas por Evidence.
- **Operador e alerta:** `operator` identifica companhia/serviço; `operational_alert` é uma nota curta e acionável. Não usar `notes` como substituto para campo estruturado ou decompor texto livre automaticamente.
- **Proveniência e certeza:** novos fatos operacionais exibidos exigem `certainty` e ao menos uma referência em `evidence_refs`. Evidence deve preservar `sources`, `observed_at`, `status` e, quando aplicável, `valid_until`/ `reconfirm_before`. O renderer não interpreta URLs nem decide validade: a composição resolve o estado publicável.
- **Estados:** `fact`, `estimate`, `suggestion` e `confirmed` descrevem a certeza da informação. Nenhum desses estados, isoladamente, prova reserva ou contratação; reserva/compra permanece estado operacional separado quando modelado.
- **Contexto e hierarquia de apresentação:** em Percurso e mapa após o mapa, o padrão aprovado para IntercityRoute é um carrossel horizontal navegável (`presentation="carousel"` ou padrão). Cartões de cidade-base seguem a sequência geográfica, com imagem de cabeçalho 16:5 quando houver MediaUsage público, alt, crédito e link da fonte; nome, noites e ícone ficam no corpo. Deslocamentos comuns integram o cartão da cidade de destino. Quando RouteStage referencia um VisitGroup `itinerary_circuit`, o circuito ocupa cartão independente entre as cidades-base e recebe o TransportLeg associado, sem repetir a travessia no cartão de destino. O cartão de circuito apresenta percurso, imagem representativa, paradas e fatos sustentados. Mídia ausente usa fallback visual neutro. O componente possui somente a apresentação em carrossel horizontal; não expõe prop de apresentação nem variante vertical. Modalidade, tempo de voo/condução, distância e duração total com paradas são fatos centrais. O cartão não mostra certainty/booking, alerta de reconfirmação, checklist de contratação ou avisos de última entrada; tais informações permanecem nas fichas de execução/preparação. Métricas sem Evidence válida são omitidas. IntercityRoute não incorpora comparação de alternativas. Comparações, alternativas e critérios detalhados pertencem a Execução → Transportes (#516), usando `TransportComparison` (#513). Não criar componente comparador concorrente.
- **Não redundância:** nome, noites e ícone identificam cada base; descrição narrativa permanece em CityEditorial/painel da base. Preço detalhado, horário específico, endereço de hospedagem e explicações de atrações ficam fora do card.
- **Sequência e associação publicável:** ordenar RouteStage por `sequence` e compor a rota com VisitGroups identificados pelos IDs explícitos de origem/destino. Cada VisitGroup é consumido uma vez, preservando conexões/retornos a localidades já visitadas como etapas distintas. Manter cada RouteStage mesmo quando não houver TransportLeg associado. Associar TransportLeg pela correspondência única dos IDs de origem/destino; ausência ou ambiguidade mantém somente a rota, sem modalidade presumida. Nunca associar por índice ou posição de array.
- **Composição dos fatos:** modalidade e certainty podem ser exibidos como dados estruturados do trecho. Operador, durações, distância e operational_alert só entram no view model quando todas as referências de Evidence estiverem resolvidas e com status `current` ou `needs_reconfirmation`; este último exige aviso textual de reconfirmação. O componente recebe fatos já resolvidos e não consulta Evidence.
- **Texto livre:** `RouteStage.notes` e `TransportLeg.notes` não alimentam o cartão geográfico. Alternativas e instruções ficam no contexto operacional; não extrair modalidade ou alerta de palavras-chave.
### 12.2 TransportOptionGroup — comparações operacionais transversais

- O grupo representa uma ligação entre bases vinculada a `RouteStage` ou um sentido de voo internacional; não substitui `TransportLeg` e não é reserva.
- `kind=intercity` exige referência explícita a `RouteStage`; `kind=international_flight` exige `direction=outbound|return` e origens/destinos com códigos IATA quando conhecidos.
- Cada opção declara recomendação (`status`), grau de informação (`certainty`), situação de reserva (`booking_status`) e evidências. Essas dimensões são independentes: `preferred` não significa reservado.
- `segment_duration`, `door_to_door_duration` e `journey_duration` são medidas diferentes; nunca derivar uma da outra. Intervalos mantêm os limites pesquisados.
- Custo preserva moeda, escopo (pessoa/grupo/veículo) e nota da amostra quando não houver cotação para a data exata; não apresentar tarifa inicial como disponibilidade garantida.
- Operador, rota, conexões, conforto, frequência, risco, descrição, quando usar e limitações são campos opcionais. Ausências são omitidas, não substituídas por placeholders.
- O componente compartilhado `TransportComparison` apresenta as opções. A composição resolve Evidence; itens `needs_reconfirmation` exibem aviso e data de consulta. O renderer não interpreta Markdown nem URLs para inferir dados.
- Circuitos e experiências que alteram o ritmo/noites da viagem não podem ser confundidos com ligações simples. O transfer Aswan–Luxor com paradas é uma jornada com visitas; cruzeiro de 3 noites exige reestruturação das hospedagens e orçamento.

## 13. VisitCard e comparação de transporte integrada

- `VisitCard` descreve a visita e mantém duração, modalidade de referência e resumo; origem e destino são comunicados pelo percurso do cabeçalho e não se repetem em indicadores.
- `TransportComparison` é renderizado dentro da ficha de visita, após a síntese logística e antes dos detalhes expansíveis, com rota/contexto, opções e estado operacional opcional.
- A coleção `transport_options` é obrigatória apenas quando houver comparação documentada; `transport_id`, `transport_icon`, `transport_context` e `operation_status` configuram apresentação/contexto e não substituem os dados das opções.
- Cada opção mantém `status`, `label` e critérios opcionais; campos vazios são omitidos.
- A tag recebe variante cromática por recomendação. A superfície do card é independente: `preferred` usa superfície positiva diferenciada; todas as outras variantes usam superfície neutra.

## 14. Governança transversal de tags

Este contrato define a semântica das tags de estado/recomendação nos componentes de domínio. Tags são rótulos compactos de estado, prioridade ou papel; não são um mecanismo genérico para qualquer metadado.

### 14.1 Regras comuns

- O domínio fornece um estado categórico explícito; o renderer mapeia esse estado para rótulo canônico e variante visual.
- Nunca inferir estado, classe ou cor pela redação, por palavras-chave ou por posição do elemento.
- O rótulo visível corresponde ao estado declarado. Não aceitar rótulos livres para estados que já tenham vocabulário controlado.
- A tag não repete o objeto/modal/categoria que o título ou o próprio card já identifica. Complementos são opcionais e só aparecem quando acrescentam condição ou distinção não evidente no contexto.
- A ausência de complemento é válida e preferível quando o estado, por si só, comunica o necessário.
- Cor não é o único sinal: o rótulo textual permanece visível e acessível. A variante da tag e a superfície do card são decisões independentes.
- Não usar tag para substituir Chip, Indicator ou Alert. Metadados de duração/noites/período continuam descritivos; fatos estruturados continuam Indicators; restrições e riscos que exigem atenção continuam Alerts.
- Não fundir prioridade, evidência, cotação, adequação, disponibilidade, seleção e reserva.

### 14.2 Vocabulários por família

| Família | Estado/campo de domínio | Rótulo canônico | Limite semântico |
|---|---|---|---|
| Prioridade editorial | `must-see` | Imperdível | Relevância editorial da visita. |
| Prioridade editorial | `recommended` | Recomendada | Relevância editorial; não indica disponibilidade. |
| Prioridade editorial | `complementary` | Complementar | Interesse adicional, sem prioridade principal. |
| FoodCard — prioridade editorial | `priority: must-see` | Imperdível | Prato/bebida de destaque editorial; não significa oferta confirmada em estabelecimento. |
| FoodCard — prioridade editorial | `priority: recommended` | Recomendada | Prato/bebida recomendado para conhecer; não indica disponibilidade ou prioridade de reserva. |
| FoodCard — prioridade editorial | `priority: complementary` | Complementar | Sugestão adicional, sem prioridade principal. |
| RestaurantCard — evidência | `evidence_state: offer_associated` | Oferta associada | Estabelecimento associado à preparação/indicação; não confirma menu ou disponibilidade atual. |
| RestaurantCard — evidência | `evidence_state: cuisine_indicated` + `evidence_scope: nubian` | Culinária núbia indicada | Evidência secundária de afinidade com a culinária; não confirma pratos específicos. |
| RestaurantCard — evidência | `evidence_state: cuisine_indicated` + `evidence_scope: egyptian` | Culinária egípcia indicada | Evidência secundária de afinidade com a culinária; não confirma pratos específicos. |
| RestaurantCard — evidência | `evidence_state: official_menu_identified` | Menu oficial identificado | Foi localizado um canal/menu oficial; não significa que todos os itens estejam disponíveis na visita. |
| Hospedagem — prioridade | `recommended` | Recomendada | Melhor opção identificada segundo os critérios definidos; não é seleção ou reserva. |
| Hospedagem — prioridade | `alternative` | Alternativa | Opção viável com compromisso ou vantagem inferior à recomendada. |
| Hospedagem — prioridade | `less_suitable` | Menos adequada | Opção comparável com desvantagens concretas, ainda considerada em circunstâncias específicas; justificar no card. Não significa inelegível. |
| Hospedagem — prioridade | `reference` | Referência de mercado | Referência comparativa; não implica adequação. |
| Hospedagem — prioridade | `excluded` | Excluída da comparação | Retirada da comparação; não significa inelegibilidade. |
| Hospedagem — evidência | `evidence_state`: verificada, parcial, não verificada ou desatualizada | Evidência verificada, Evidência parcial, Evidência não verificada, Evidência desatualizada | Sem enum ou rótulo visual canônico neste momento. O renderer apresenta o texto fornecido literalmente; não inferir variante, tom ou classificação a partir dele. Qualidade/atualidade da evidência; não cotação ou disponibilidade. |
| Hospedagem — cotação | `quote_state`: disponível, parcial, indisponível ou não pesquisada | Cotação disponível, Cotação parcial, Cotação indisponível, Cotação não pesquisada | Valores descritivos documentados na API atual; confirmar os literais efetivamente aceitos pelo renderer antes de migrar chamadas. Situação da cotação; não preço final nem reserva. |
| Hospedagem — adequação | `eligibility_state`: elegível, condicional, não elegível ou pendente | Adequação confirmada, Adequação condicional, Não atende aos critérios, Adequação pendente | Valores descritivos documentados na API atual; confirmar os literais efetivamente aceitos pelo renderer antes de migrar chamadas. Relação com critérios definidos; independente da prioridade. |
| Região/base | `primary`, `alternative`, `conditional`, `not_recommended`, `experience` | Região recomendada, Alternativa, Alternativa condicional, Não recomendada como base, Experiência/visita | Papel territorial como base ou visita; não avaliação geral da cidade. |
| Transporte — recomendação | `preferred`, `alternative`, `conditional`, `informational` | Opção principal, Alternativa viável, Uso condicionado, Informativo | Estado/recomendação da alternativa; o card identifica o modal e o percurso. Complemento só quando não redundante. |
| Transporte — estados adicionais do comparativo | `reference`, `unconfirmed`, `not_recommended`, `not_approved` | Referência, Não confirmada, Não recomendada, Não aprovada | Estados próprios do contrato TransportOption; não colapsar em alternativa ou informação genérica. |
| Ciclo da viagem | `ideia`, `em_avaliacao`, `em_planejamento`, `planejada`, `reservada`, `em_andamento`, `concluida`, `cancelada` | Ideia de viagem, Em avaliação, Em planejamento, Planejada, Reservada, Em andamento, Concluída, Cancelada | Ciclo de vida da viagem; planejada não significa reservada. |
| Bate-volta | Estado de papel da visita | Sugestão, Extensão opcional | Papel no roteiro; não avaliação do transporte. |
| Transferência | Estado operacional explícito | Referência de deslocamento, Em avaliação, A confirmar | Situação do trecho; não inferir por palavras no texto. |
| Voos internacionais | `flight_state: recommended` | Recomendado | Melhor hipótese comparativa atual; não significa emissão, reserva ou confirmação. |
| Voos internacionais | `flight_state: alternative` | Alternativa | Rota pesquisada que permanece viável para comparação; condições ficam na descrição. |
| Voos internacionais | `flight_state: low_priority` | Baixa prioridade | Rota de menor interesse comparativo; justificar no conteúdo. |
| Voos internacionais | `flight_state: no_route` | Sem rota identificada | Nenhuma rota comparável encontrada para o trecho pesquisado; não prova impossibilidade permanente. |

O contrato aplica-se somente a `international_flights.legs[].options`. Comparações de aeroportos em `subsection_options` mantêm semântica própria e não recebem automaticamente `flight_state`. Não confundir recomendação de rota com disponibilidade, tarifa, emissão, proteção de conexão ou reserva.

FoodCard: `priority` opcional aceita `must-see`, `recommended` ou `complementary`; o domínio resolve o rótulo e o tom e o componente visual compartilhado `ClassificationBadge` apresenta a classificação. Ausência de prioridade omite o badge.

RestaurantCard não usa badge de evidência. Características específicas da culinária, relação com pratos e evidências sobre o menu permanecem no conteúdo descritivo e nos links próprios. Não declarar `evidence_state` ou `evidence_scope` como tags do RestaurantCard.

StayCard: `priority` gera rótulo canônico e tom do ClassificationBadge; somente `recommended` mantém superfície de card diferenciada. A variante do badge e a superfície do card são independentes.

TransportOption: estado explícito gera rótulo canônico curto e tom do ClassificationBadge. Não usar complementos após o rótulo; justificativas, funções e condições permanecem na descrição da opção.

### 14.3 Famílias sem contrato fechado e compatibilidade

As famílias acima usam ClassificationBadge apenas para apresentação; vocabulários e mapeamentos continuam sob autoridade de cada domínio.

Para hospedagem, `candidate` e `primary` são valores legados e não são aceitos no contrato atual. `priority` deve ser declarado explicitamente como `recommended`, `alternative`, `less_suitable`, `reference` ou `excluded`; não há fallback. Não migrar automaticamente opções para `less_suitable`: preservar `reference` e `excluded` quando suas funções forem distintas da recomendação.

### 14.4 Critérios de conformidade

- Testar todos os estados permitidos e rejeitar estados desconhecidos.
- Testar a correspondência exata entre estado, rótulo acessível/visível e variante visual.
- Testar que a tag não duplica informação identificada no título/contexto do card.
- Testar que complementos podem ser omitidos e não são inseridos automaticamente.
- Testar separadamente a variante da tag e a superfície do card; somente a alternativa definida como preferencial recebe a superfície diferenciada pelo contrato visual.
- Preservar o conteúdo descritivo completo, inclusive condições que não cabem no rótulo curto.
- Verificar DOM, acessibilidade e responsividade; não aceitar apenas snapshots de texto ou presença de classes.


### 14.5 Apresentação textual e tipográfica do ClassificationBadge

- Usar sentence case (capitalização normal): somente a primeira palavra começa com maiúscula, preservando nomes próprios, siglas e grafias oficiais. Exemplo: “Dispensa de visto”, não “Dispensa De Visto”.
- Não aplicar Title Case, Camel Case visual ou caixa alta integral aos rótulos.
- Usar peso semibold e espaçamento natural entre letras; evitar extrabold e tracking de rótulo.
- O badge é informação secundária em relação ao título e à descrição do card. A diferenciação semântica deve vir prioritariamente do tom visual, sem competir com o conteúdo principal.
- O componente não deve alterar automaticamente a capitalização: o domínio fornece o rótulo já redigido em sentence case.


## RegionCard — comparação de regiões e bairros

| Campo | Função |
|---|---|
| role | Estado obrigatório: `primary`, `alternative`, `conditional`, `not_recommended` ou `experience`. Não há fallback. |

Mapeamento canônico: `primary` → “Região recomendada” (positive); `alternative` → “Alternativa” (neutral); `conditional` → “Alternativa condicional” (warning); `not_recommended` → “Não recomendada como base” (warning); `experience` → “Experiência / visita” (info). O renderer só apresenta badge para esses estados. Não inferir o papel pelo texto nem converter a descrição em recomendação. O papel controla a classe estrutural do card; ClassificationBadge controla apenas o rótulo visual. Nome, acesso, conveniência, limitações, detalhes e imagens permanecem independentes.

## VisaCard — exigência de visto e condições de entrada

| Campo | Função |
|---|---|
| requirement_state | Estado obrigatório da exigência para brasileiros: `required`, `exempt`, `conditional` ou `unconfirmed`. |

Mapeamento canônico: `required` → “Visto obrigatório” (warning); `exempt` → “Dispensa de visto” (positive); `conditional` → “Verificar condições de visto” (warning); `unconfirmed` → “Exigência não confirmada” (neutral). O badge comunica somente a exigência de entrada aplicável ao planejamento. Não representa solicitação, emissão, aprovação ou posse de visto pelo viajante. Não criar estados como “não solicitado” ou “em solicitação”. Estado ausente ou inválido não recebe badge. Modalidade, custo, validade do passaporte, documentos, fontes, data de consulta, reconfirmação e link de procedimento permanecem independentes.


## 15. ExcursionOverview — classificação de bate-voltas e extensões

| Campo | Valores aceitos | Rótulo apresentado | Variante |
|---|---|---|---|
| `status_state` | `primary` | Roteiro principal | padrão |
| `status_state` | `suggestion` | Sugestão | `excursion-overview__card--suggestion` |
| `status_state` | `optional` | Extensão opcional | `excursion-overview__card--optional` |

`status_state` é obrigatório para os resumos globais. O estado determina rótulo e variante; o renderer não lê texto livre para decidir apresentação. Estado ausente ou inválido não recebe rótulo nem variante, sem fallback. O texto descritivo permanece em `summary`; a origem, o destino, o período e o link para a ficha detalhada são campos independentes. Não confundir o papel da visita com a recomendação ou disponibilidade do transporte.

Na migração dos pilotos, os valores legados foram convertidos sem alterar seu significado: “Roteiro principal” → `primary`; “Sugestão” → `suggestion`; “Extensão opcional” → `optional`.

## 16. StayCard — limite atual dos estados de pesquisa

A auditoria dos 16 roteiros da `main` não encontrou ocorrências de `evidence_state`, `quote_state` ou `eligibility_state` nos dados dos roteiros. Portanto, ainda não há literais reais para inventariar ou normalizar nesses campos. O renderer os exibe como texto de pesquisa, não como ClassificationBadge. Os termos descritivos anteriormente listados são exemplos conceituais, não enums aprovados. Não migrar nem criar valores categóricos até que existam ocorrências reais e critérios de domínio verificáveis. `evidence_note`, `quote_note`, `eligibility_note` e `research_note` permanecem independentes.

## 17. BudgetCategory — taxonomia, ordem e iconografia do orçamento

- O resumo financeiro usa exatamente nove categorias canônicas, nesta ordem: **Voos internacionais**, **Hospedagem**, **Alimentação**, **Transporte interno**, **Excursões**, **Ingressos e atrações**, **Vistos**, **Seguro viagem** e **Outras despesas**.
- Categorias equivalentes devem ser somadas no grupo canônico correspondente. Voos domésticos, transporte intermunicipal e mobilidade local integram **Transporte interno**. Custos de conectividade, câmbio, tarifas e pequenas despesas não enquadradas integram **Outras despesas**.
- O rótulo identifica a natureza do custo; notas complementares registram escopo, quantidade, percurso e condições. Não usar nomes de modalidades como substitutos de categorias comuns: “Voos multi-city” continua sendo **Voos internacionais**; “Trens e mobilidade” integra **Transporte interno**.
- Ícones locais são decorativos e distinguem as categorias: route.svg para voos internacionais; bed.svg para hospedagem; utensils.svg para alimentação; bus.svg ou train.svg para transporte interno; map-pin.svg para excursões; ticket.svg para ingressos e atrações; book-open.svg para vistos; shield-check.svg para seguro viagem; credit-card.svg para outras despesas.
- Somatórias do cenário-base consideram apenas itens incluídos. Opcionais permanecem fora delas. Valores em moedas diferentes não são somados sem taxa de câmbio datada e Evidence válida; devem ser exibidos em linhas separadas.
- A padronização é editorial e semântica: não autoriza alterar valores, faixas, premissas, contingência, escopo, fontes, notas de incerteza ou inclusão/exclusão de serviços. A ausência de cotação deve continuar explícita.
- Validar em cada roteiro a sequência, os rótulos, os ícones e a preservação dos valores/notas no DOM publicado.



## 18. ChapterHeader — apresentação editorial da cidade-base

O campo `role` utilizado pelo `trip/city-chapter.html` no cabeçalho de cidade-base funciona como descrição editorial do destino, não como função logística da cidade na rota. O texto deve priorizar identidade, patrimônio, cultura, gastronomia, paisagem, atmosfera e experiências efetivamente contempladas no roteiro. Bate-voltas, conexões e travessias são informações complementares e não devem definir a cidade. Sua menção é opcional. Evitar reduzir o destino a “ponto de partida”, “base de entrada”, “base de apoio” ou “preparação para” outro trecho. A descrição deve ser concisa, específica, factual e não redundante com o conteúdo detalhado do agrupamento. O contrato visual do ChapterHeader permanece inalterado.


## 19. TransportLeg — dados operacionais dos deslocamentos

- TransportLeg representa um trecho operacional do roteiro, não uma alternativa de pesquisa nem uma reserva por si só.
- Campos opcionais de apresentação: operator, distance_km e cost (amount, currency e scope). O renderer omite campos ausentes e não calcula valores derivados.
- duration_scope é opcional para preservar registros legados. Valores aceitos: segment (duração do trecho/viagem embarcada) e door_to_door (duração porta a porta). O renderer só publica duration_minutes quando o escopo está presente; sem escopo, omite a duração até classificação. Não apresentar duração sem escopo.
- certainty mantém os estados fact, estimate, suggestion e confirmed. O estado descreve a certeza do dado, não o ciclo de contratação, emissão ou reserva.
- cost.scope, quando informado, distingue per_person, per_group e per_vehicle. Moeda e escopo permanecem visíveis; não comparar valores de escopos diferentes como equivalentes.
- operator e distance_km não são inferidos a partir de nomes de empresas, terminais, rotas ou fontes narrativas. Só preencher quando houver dado estruturado sustentado.
- RouteStage mantém a sequência geográfica e o contexto do trecho; TransportLeg é associado por correspondência exata das referências from/to. Não associar apenas pela posição de arrays ou semelhança textual.
- Alternativas não selecionadas não devem ser modeladas como TransportLeg operacional. Usar uma estrutura de opções de comparação própria e TransportComparison quando houver dados comparáveis; até lá, preservar a nota de avaliação sem escolher uma opção.


## VisaRequirement — dados de domínio para VisaCard

`VisaRequirement` é o registro estruturado que alimenta o `VisaCard`. `requirement_state` descreve exclusivamente a exigência para uma nacionalidade e destino; não representa elegibilidade individual, solicitação, emissão ou admissão fronteiriça. Nacionalidade, destino, finalidade e número de entradas são explícitos. `application` descreve modalidade e canal oficial. Custos registram quantidade, moeda ISO e unidade; prazos são classificados como confirmados, estimados ou não confirmados. Validade do passaporte e permanência são campos distintos, documentos são itens individuais, e `evidence_refs` aponta para fontes datadas. Evidências não vigentes exigem reconfirmação no card. Regras de conexão podem ser registradas por país quando fizerem parte do itinerário e devem ter Evidence própria. Não há valores inferidos para campos ausentes.


### IntercityRoute — percurso canônico do circuito

- O view model do item `kind="circuit"` pode transportar `breadcrumb`, mapeado exclusivamente de `VisitGroup.route_label`.
- O componente renderiza o breadcrumb abaixo da descrição, com divisor visual e destaque semântico de circuito.
- O campo é opcional. Ausência de `route_label` implica omissão; não derivar a sequência de nomes de paradas, títulos ou notas.
- A apresentação não altera o contrato dos itens `base` e `connection`.


### IntercityRoute — API de apresentação

IntercityRoute não expõe prop `presentation`: o carrossel horizontal é a única apresentação suportada. Não manter variante vertical/sequence nem ramificação de renderização ou CSS correspondente. A remoção não altera a sequência canônica de RouteStage nem o view model dos cartões.
