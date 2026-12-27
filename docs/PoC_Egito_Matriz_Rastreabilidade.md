# Matriz de rastreabilidade — PoC de migração do Egito

**Versão:** 0.5 — contrato agregado de orçamento e crosswalk atualizado  
**Base analisada:** `main` em `8ce082ca9c7d98e1c9c0b7bae87f2c13bc42eeb2442e60a688482d375cc6c5b1`  
**Fonte:** `trips/egito.md`  
**SHA da fonte:** `f0d7f82c05b963692a0ca5d91c3297e7267be53ec5e357c5ba234f04a853ff4d` (idêntico ao baseline)  
**Relatório de impacto relacionado:** `docs/PoC_Egito_Relatorio_Impacto.md`

## 1. Objetivo e limites

O crosswalk entre os 37 grupos e os cinco blocos PUBLIC foi detalhado em [Mapa de publicação e transformação editorial — PoC do Egito](PoC_Egito_Mapa_Publicacao_Editorial.md). A matriz permanece o inventário dos grupos temáticos; o mapa novo explicita a fronteira de publicação, a classificação por família e a sequência de transformação.

Esta matriz detalha ocorrências identificáveis na fonte, propõe destinos dentro dos schemas existentes e registra lacunas. Ela **não cria registros canônicos**, não converte conteúdo e não altera `trips/egito.md`.

A referência de linha é relativa à versão da fonte identificada pelo SHA acima. Os 37 IDs agrupam conjuntos temáticos de ocorrências; não substituem a rastreabilidade individual por unidade, atributo e elemento de mídia que será produzida no dry-run. Os destinos abaixo indicam compatibilidade contratual, não autorização para criar registros de produção.

Estados usados:

- **Mapeável — candidato:** há entidade/campo existente compatível em princípio; ainda requer revisão e implementação.
- **Ambíguo — decisão necessária:** a fonte ou o contrato não permite transformação segura sem escolha explícita.
- **Sem contrato:** não há entidade/campo adequado no catálogo atual.
- **Editorial:** conteúdo de apresentação/narrativa que não deve ser convertido em dado de domínio.
- **Não migrar como registro:** alternativa, cotação, reserva ou fato não confirmado que não pode ser promovido a registro factual.

## 2. Contratos de destino consultados

Schemas presentes em `packages/domain/schemas` na base analisada (incluindo os contratos integrados nas PRs #397–#399):

- Manifesto: `trip-manifest.schema.json`.
- Comuns: `common/id`, `common/reference`, `common/status`, `common/aggregate-envelope`.
- Domínio: `Activity`, `BudgetItem`, `DayPlan`, `Decision`, `Evidence`, `Excursion`, `FoodExperience`, `MediaAsset`, `MediaUsage`, `Place`, `Restaurant`, `RouteStage`, `Stay`, `TransitConnection`, `TransportLeg`, `VisitGroup`.

Campos observáveis relevantes nos schemas:

- `TripManifest`: `trip_id`, `title`, `planning_status`, `site_visibility`, `origin`, `destination`, `return`, `travel_window`, `aggregates`.
- `Place`: `name`, `place_type`, `parent`, `country_code`, `timezone`, `coordinates`.
- `VisitGroup`: `group_type`, `title`, `places`, `parent_group`, `stage_refs`, `overnight_count`, `overnight_allocations`, campos de duração e exceção.
- `RouteStage`: `sequence`, `from`, `to`, `transport`, `overnights`, `group`, `overnight_allocations`.
- `Activity`: `title`, `activity_type`, `place`, horários, duração, `certainty`, `notes`.
- `Excursion`: `departure_base`, `destination`, `transport_mode`, `travel_hours_each_way`, `effective_visit_hours`, `exception_justification`, `overnight_count`, `certainty`.
- `TransportLeg` e `TransitConnection`: trechos e conexões efetivos, com origem/destino, modo, duração, custos e cronologia.
- `Stay`: `name`, `place`, `stay_type`, datas, preço/moeda, `certainty`, `priority`.
- `FoodExperience`: nome, descrição, ingredientes, alérgenos, onde encontrar e período de refeição.
- `Restaurant`: nome, `place`, nível de preço, observação de horário, meios de pagamento e `certainty`.
- `BudgetItem`: valor numérico, moeda, escopo de custo, quantidade, certeza e estado de reserva. `TripBudgetSummary`: escopo de viajantes/duração, moeda-base, contingência, referências incluídas/opcionais, categorias pendentes e taxas cambiais com Evidence.
- `Evidence`: afirmação, estado, certeza, datas de observação/validade/reconfirmação e fontes.
- `EmergencyContact`: serviço, tipo de contato, jurisdição, canais, disponibilidade, idiomas, fontes e data de verificação.
- `AttractionEditorial`, `FoodEditorial`, `RestaurantEditorial`, `StayEditorial` e `CityEditorial`, reunidos por `EditorialContent`: fichas tipadas com `subject_refs` e seções editoriais específicas.
- `MediaAsset` / `MediaUsage`: URI, tipo, crédito, licença, origem, alt, vínculo, papel, legenda e visibilidade; `TripManifest.media_refs` identifica mídia geral da viagem.

Limites que permanecem: não há entidade `Visa`, objeto de domínio `Map`, endereço completo obrigatório para `Stay`, ; o agregado de custos passa a usar `TripBudgetSummary`, separado de `BudgetItem`. A descrição rica de atração não pertence a `Place`: usa ficha `AttractionEditorial` ligada a `Place`/`Activity`. `BudgetItem` já suporta `amount_min`/`amount_max`; `EmergencyContact` e as famílias editoriais já têm schemas.

## 3. Matriz de ocorrências — identidade, rota e bases

| ID | Origem na fonte | Ocorrência | Destino/campos candidatos | Transformação e consumidor editorial | Validação proposta | Estado |
|---|---|---|---|---|---|---|
| EG-001 | Front matter, L1–120; visão geral L413–427 | Identidade, título, status, resumo, janela, viajantes, duração e orçamento resumido | `TripManifest.title`, `planning_status`, `travel_window`, `trip_id`, `site_visibility`; premissas adicionais em conteúdo editorial | Separar metadados da viagem de resumo narrativo. Para Egito e Marrocos, manter `site_visibility: public`; o conteúdo interno do Egito continua delimitado pelos marcadores existentes e excluído do build público. Não introduzir regra nova por registro nesta etapa. Datas são janela de planejamento, não reservas. | Schema do manifesto; REC origem/retorno; duração porta a porta ≤30 dias; teste de distinção entre planejamento e reserva; regressão dos blocos PUBLIC/INTERNAL. | Mapeável — candidato |
| EG-002 | Front matter, L1–120; rota L482–513 | Origem REC, chegada CAI, rota doméstica Cairo → Aswan → Luxor → Cairo e retorno REC | `TripManifest.origin/destination/return`; `Place`; `VisitGroup` do tipo circuito; `RouteStage` | Resolver referências tipadas para aeroportos/cidades. Criar etapas sequenciais somente para o percurso principal; Abu Simbel fica fora do circuito principal. Preservar a noite final do Cairo como bloco de conexão, não nova base turística. | Referências resolvidas; sequência contínua; origem e retorno `place:airport:rec`; noites das etapas somam 13; datas não excedem 30 dias. | Mapeável — candidato |
| EG-003 | Front matter, L1–120 | Alternativas de voo internacional, aeroportos, conexões e amostras de duração | `Evidence`; eventualmente `Decision`; `TransportLeg` somente para trecho selecionado/planejado com status e certeza explícitos | As opções REC–MAD–CAI, REC–LIS–BCN–CAI e equivalentes de retorno são comparativos, não trechos contratados. Não criar um `TransportLeg` para cada opção como se fosse itinerário efetivo. A amostra de data próxima não vira horário confirmado. | Teste que impede promover alternativa a trecho confirmado; evidência com data observada, validade e fonte; revisão de regra de conexão/visto. | Não migrar como registro factual; evidências/editorial |
| EG-004 | Front matter, L1–120; L2355–2366 | Regras de visto, modalidade e-Visa, tarifa, validade de passaporte, documentos e links oficiais | `Evidence` para cada afirmação verificável; checklist como conteúdo editorial | Separar requisito, tarifa, validade e procedimento em afirmações rastreáveis. Não existe entidade `Visa` no catálogo atual. A elegibilidade é específica ao viajante e deve manter escopo e data de consulta. | Evidência com fonte oficial, `observed_at`, `valid_until`/reconfirmação; bloqueio de informação vencida apresentada como atual. | Mapeável via Evidence; sem entidade Visa |
| EG-005 | Front matter, L1–120; L2023–2027 | Linha do tempo diária invocada por `page.days` | `DayPlan`, `Activity`, `TransportLeg` | `DayPlan.entries` é a sequência canônica ordenada, com referências tipadas a `Activity`, `TransportLeg` ou `Excursion`. O contrato foi integrado; a transformação ainda precisa preservar cada dia, ordem, local_date/timezone apenas quando explícitos, overnight_place e notas sem duplicar detalhes dos itens referenciados. | Unicidade de número/data; datas dentro da janela; fuso IANA quando informado; referências para atividades/transportes existentes. | Mapeável — contrato DayPlan integrado |
| EG-006 | L518–1021 | Base Cairo/Gizé: cinco noites, função, localização territorial e logística | `Place` para Cairo/Gizé e `VisitGroup(group_type=base)`; `Stay` para estadia | A decisão é uma única base Cairo, com Gizé como bate-volta. Cairo e Gizé podem manter Places distintos para identidade/localização, mas o grupo de base e a hospedagem não devem ser duplicados. Bairros são sublugares/áreas de visita, não bases adicionais. | Cardinalidade de base; referência a Place; soma de noites e alocação por data. | Decidido — base única Cairo; Gizé como bate-volta |
| EG-007 | L536–717 | Atrações de Gizé e Cairo histórico | `Place` para sítios físicos; `Activity` para visita/experiência; `Evidence`; `MediaAsset/MediaUsage` | A ficha `AttractionEditorial` separa conteúdo rico da identidade canônica `Place`/`Activity`. Cada ficha precisa de `subject_refs` válidos; fatos canônicos não devem ser duplicados. O contrato suporta classificação e seções editoriais, mas a correspondência de cada bloco HTML/Markdown e mídia continua exigindo rastreabilidade individual. | Place e Activity com referências válidas; não duplicar o mesmo sítio; fontes e mídia ligadas à ocorrência correta; DOM preserva ficha. | Mapeável — ficha AttractionEditorial disponível |
| EG-008 | L718–836 | Excursão Saqqara + Mênfis desde Cairo; opções de motorista, excursão compartilhada, táxi e transporte público | `Excursion`, `VisitGroup(group_type=day_trip)`, `Place`; `Evidence` para opções e custos | O contrato `Excursion.destinations` já representa sequência ordenada; `departure_base` referencia `Place`. `VisitGroup` classifica o bate-volta. As opções de transporte continuam comparativas e não devem gerar `TransportLeg` efetivo. | Duração por sentido ≤3h ou justificativa F04 válida; destino e base resolvidos; não converter opções em transporte contratado. | Mapeável — Excursion com destinos ordenados |
| EG-009 | L837–947 | Gastronomia do Cairo: pratos, ingredientes, modo de consumo e onde encontrar | `FoodExperience` | `FoodExperience` guarda fatos canônicos do prato/experiência e `FoodEditorial` preserva a ficha de apresentação. Ingredientes/alérgenos só entram quando explicitamente sustentados; recomendações narrativas sem campo próprio permanecem editoriais. | Campos obrigatórios de FoodExperience; não inferir alérgenos; vínculo de lugar quando houver referência verificável. | Mapeável — FoodExperience + FoodEditorial |
| EG-010 | L914–947 | Restaurantes do Cairo | `Restaurant` + `Place`; `Evidence`; `MediaAsset/MediaUsage` | `Restaurant` e `RestaurantEditorial` estão disponíveis. O campo canônico `opening_hours_note` não é grade semanal estruturada; horários, preço e pagamento precisam de evidência datada e consistência quando repetidos na ficha editorial. | Referência a Place; certeza; evidência para horário, preço e pagamento; licença de imagem. | Mapeável em parte — Restaurant + RestaurantEditorial |
| EG-011 | L948–1021 | Bairros/regiões e comparação de hospedagem do Cairo | `Place` para bairros; `Decision`/`Evidence`; `Stay` para propriedades efetivamente comparadas | `StayEditorial` permite a ficha tipada da hospedagem; `Stay` representa a propriedade e seu estado. Recomendação de bairro continua distinta de propriedade, seleção e reserva. Não inferir endereço, coordenadas ou disponibilidade. | Referências de Place; status de decisão; evidências atuais; teste de não promoção de candidato a reserva. | Mapeável em parte — Place/Stay/StayEditorial |
| EG-012 | L994–1021 | Alternativas de transporte local no Cairo | `Evidence` e narrativa comparativa; `TransportLeg` apenas para deslocamento concreto do plano | Modalidades e condições são opções gerais, não trechos programados. Converter somente deslocamentos definidos no calendário ou necessários à continuidade da rota. | Não gerar trechos sem origem/destino; quando houver trecho, modo e certeza explícitos. | Editorial / depende de definição |
| EG-013 | L1022–1438 | Base Aswan: quatro noites, função e logística | `Place`, `VisitGroup(group_type=base)`, `Stay` | `Place`, `VisitGroup(group_type=base)` e `Stay` cobrem a estrutura. A transformação deve preservar a base única Aswan e não promover Elefantina/Gharb Soheil a bases. | Cardinalidade de base; pernoites e datas coerentes; não criar bases secundárias por menção territorial. | Mapeável — contratos de base e hospedagem disponíveis |
| EG-014 | L1028–1082 | Philae e experiências locais em Aswan | `Place`, `Activity`, `Evidence`, `MediaAsset/MediaUsage` | Separar o sítio físico, a atividade de visita e a ficha editorial. Barco/transfer é serviço ou trecho separado do ingresso; custos e operação precisam de evidências próprias. | Referências válidas; custos e serviços separados; licença e alt da mídia. | Mapeável — Place/Activity/AttractionEditorial |
| EG-015 | L1083–1184 | Abu Simbel desde Aswan; excursão compartilhada preferida, transfer privado, pernoite opcional, voo e ônibus condicionais | `Excursion`, `VisitGroup`, `TransportLeg` para execução definida; `Evidence` para operação e preço | Preservar excursão compartilhada desde Aswan, 3–3,5h por sentido conforme a fonte, zero pernoites e exceção F04. O validador verifica base, zero pernoites, código F04 e visita efetiva mínima; a evidência operacional e o registro de decisão continuam dependentes da fonte e não equivalem a reserva. | Validar o registro da exceção F04 e sua justificativa já aprovada; preservar overnight_count sem criar pernoite; coerência entre noites e rota; nenhuma opção de transporte não confirmada promovida. | Decidido — Excursion/Decision; F04 validado semanticamente |
| EG-016 | L1185–1258 | Edfu e Kom Ombo como paradas no deslocamento Aswan–Luxor | `Place`, `VisitGroup(group_type=passage_stop)`, `RouteStage`/`TransportLeg` | Representar como parada de passagem associada à etapa Aswan–Luxor, não como cidade-base ou bate-volta. `overnight_count` deve ser zero quando explícito. | Regra semântica passage_stop; continuidade do trecho; sem pernoite implícito. | Mapeável — candidato |
| EG-017 | L1259–1370 | Gastronomia e restaurantes de Aswan, incluindo experiência núbia | `FoodExperience`, `Restaurant`, `Place`, `Evidence` | As famílias editoriais estão disponíveis. Separar pratos/experiências de estabelecimentos; a experiência núbia com anfitriões não vira `Restaurant` sem identidade de estabelecimento comprovável. | FoodExperience obrigatório; Restaurant apenas com identidade/localização verificável; evidência para horários e meios de pagamento. | Mapeável em parte — FoodEditorial e RestaurantEditorial |
| EG-018 | L1371–1438 | Bairros, hospedagem e transporte local de Aswan | `Place`, `Stay`, `Decision`, `Evidence`; trechos concretos em `TransportLeg` | Manter centro/Corniche como recomendação territorial e Elefantina/Gharb Soheil como visitas. Não converter táxi/barco genérico em trecho confirmado. | Estado de decisão; Place de bairro/propriedade; horários/custos com evidência; não criar Stay reservado. | Mapeável em parte |
| EG-019 | L1439–1614 | Base Luxor, atrações da margem leste e oeste | `Place`, `VisitGroup(group_type=base)`, `Activity`, `Evidence`, mídia | Os contratos cobrem base, sítios, atividades e fichas de atração. Preservar a margem leste como base e a margem oeste como área de visita; não criar base secundária por região. | Base cardinalidade; referências de atividades; fuso e duração somente se presentes; mídia e fontes vinculadas. | Mapeável — Place/VisitGroup/Activity/AttractionEditorial |
| EG-020 | L1615–1683 | Dendera e alternativa combinada Abydos desde Luxor; opções de transporte | `Excursion`, `Place`, `Evidence` | A lista `Excursion.destinations` já suporta Abydos → Dendera; portanto, destino composto não é mais lacuna de contrato. Permanecem distintas a opção Dendera isolada e a combinação Abydos + Dendera. A duração porta a porta de 5–6h não determina duração por sentido; não dividir aritmeticamente nem escolher cenário por inferência. | Duração por sentido obtida de fonte; regra ≤3h/F04; sequência e destino(s) explícitos; opções condicionais não viram plano-base. | Ambíguo — cenário e duração por sentido ainda precisam de resolução |
| EG-021 | L1684–1812 | Gastronomia e restaurantes de Luxor | `FoodExperience`, `Restaurant`, `Place`, `Evidence` | Aplicar a mesma separação canônica/editorial das outras bases. Horários, pagamentos e alérgenos exigem fonte explícita; não duplicar fatos divergentes. | Ingredientes/alérgenos sem inferência; horários e pagamentos com fonte/data. | Mapeável em parte — FoodExperience/Restaurant e fichas editoriais |
| EG-022 | L1813–1885 | Bairros, hospedagem e transporte local de Luxor | `Place`, `Stay`, `Decision`, `Evidence`; `TransportLeg` para deslocamentos definidos | A ficha de hospedagem tem contrato próprio; manter recomendação territorial, propriedade candidata, decisão e reserva como conceitos distintos. Dados ausentes não podem ser preenchidos por inferência. | Estado e certeza do Stay; datas e preço/moeda quando disponíveis; referências e evidências. | Mapeável em parte — Stay/StayEditorial/Decision/Evidence |
| EG-023 | L1886–1900 | Noite final no Cairo para proteger retorno internacional | `VisitGroup(group_type=independent_overnight)` ou agrupamento de conexão; `Stay`; `TransportLeg` de retorno | Não tratar como base turística. Registrar a função logística e a noite de retorno ao Cairo, sem criar atividades turísticas. O agrupamento deve refletir uma pernoite de conexão/retorno, sem duplicar a base Cairo já definida. | Total de noites; sequência Luxor → Cairo → REC; conexão com margem adequada, sem inventar horário. | Mapeável — pernoite logística, sem nova base turística |
| EG-024 | L1902–1964 | Comparação global de hospedagem, requisitos eliminatórios, distribuição do orçamento e pendências | `Decision`, `Evidence`, `Stay`, `BudgetItem` | Contratos cobrem entidades e faixas monetárias por item. Critérios eliminatórios, teto por bloco, comparação de propriedade e cotação permanecem separados; total agregado não pode ser calculado sem contrato de agregação. | Evidência por cotação e data; estado de Stay; reconciliação de totais sem converter intervalo em valor único. | Mapeável em parte — Stay/StayEditorial/Decision/BudgetItem |

## 4. Matriz de ocorrências — orçamento, transportes, preparação e conteúdo transversal

| ID | Origem na fonte | Ocorrência | Destino/campos candidatos | Transformação e consumidor editorial | Validação proposta | Estado |
|---|---|---|---|---|---|---|
| EG-025 | L1965–2018 | Cesta de ingressos por atração, valores por adulto/casal e divergências entre fontes | `BudgetItem` + `Evidence`; `Place`/`Activity` relacionados | `amount_min`/`amount_max` e moeda estão implementados e validados; valor exato usa limites iguais. Preservar separadamente tarifa publicada, anunciada, divergência e adicionais excluídos; conciliação adulto/casal exige escopo e quantidade explícitos. | Valores numéricos e moeda ISO; quantity positiva; evidência oficial e status; conciliação de subtotal individual/casal; adicionais não somados. | Mapeável — BudgetItem com faixa e Evidence |
| EG-026 | L2019–2147; front matter L1–120 | Mapas e links de rotas | `Place`, `VisitGroup`, `RouteStage`; links e composição visual permanecem editoriais | Os links Google Maps representam grupos e rotas visuais. O catálogo não tem entidade `Map`; não armazenar URL de mapa como trecho de transporte. Pontos devem derivar de Places resolvidos e agrupamentos reais. | Cobertura dos Places; rota em ordem; nenhuma localização inferida sem fonte; link de mapa preservado no consumidor editorial. | Editorial com dados derivados |
| EG-027 | L2037–2147; front matter L1–120 | Voos domésticos, trem Aswan–Luxor, transfer e opções de transporte entre bases | `TransportLeg`, `TransitConnection`, `Evidence` | Distinguir trecho previsto de alternativa comparada. Registrar modo, origem/destino e duração apenas quando sustentados. Horários precisam de offset para instante absoluto; horários locais sem data/offset ficam como informação editorial até completar evidência. | Continuidade de etapas; conexões entre pernas distintas; cronologia; offset; risco e status não promovidos a confirmação. | Mapeável em parte |
| EG-028 | L2148–2163 | Total de orçamento e oito categorias em faixas BRL | `BudgetItem` não suporta intervalo min–max; `Evidence` pode registrar premissas e fonte | `BudgetItem` já suporta `amount_min`/`amount_max` e moeda. As faixas das categorias podem ser representadas por itens, mas o total geral e a soma automática permanecem bloqueados: `budget-total-safe` foi adiado por falta de contrato canônico de agregação, escopo e tratamento de quantidades. | Teste de preservação dos limites; soma coerente das categorias; contingência 10%; nenhum valor médio ou exato inventado. | Mapeável em parte — faixa suportada; total agregado ainda sem contrato |
| EG-029 | L2164–2275 | Comparativo sazonal entre fevereiro–março e outubro–novembro, com clima, lotação, risco, transportes e projeção financeira | `Evidence`, `Decision`, `BudgetItem` (somente se faixa suportada); conteúdo comparativo editorial | Cada afirmação temporal deve manter fonte e período. O comparativo não é decisão de alteração da janela principal. Projeções financeiras permanecem intervalos. | Evidência com data/validade; comparação de escopo equivalente; teste de que alternativa sazonal não substitui a janela principal. | Mapeável em parte; apresentação editorial |
| EG-030 | L2276–2350 | Premissas, orçamento detalhado e decisão sazonal | `BudgetItem`, `Evidence`, `Decision` | Diferenciar estimativa de planejamento, orçamento de referência e decisão de janela. Preservar exclusões e contingência. A decisão sazonal deve ser registrada como decisão apenas se houver ato explícito e status identificável. | Coerência entre totais, escopo, moeda e certeza; histórico de decisões sem apagar versões anteriores. | Ambíguo em alguns campos |
| EG-031 | L2351–2396 | Segurança, cultura, etiqueta, saúde e contingências | `Evidence` por afirmação; conteúdo operacional editorial | Não criar uma evidência genérica para a seção inteira. Cada recomendação/regra material deve ser ligada à fonte, data e validade. Recomendações de comportamento e explicações narrativas continuam editoriais. | Evidência atual; fontes oficiais priorizadas; estado vencido/reconfirmação não pode ser exibido como vigente. | Mapeável em parte |
| EG-032 | L2397–2413 | Contatos úteis e emergência | Sem entidade específica no catálogo atual | `EmergencyContact` possui schema próprio. Contatos oficiais exigem `Evidence` resolvida e vigente e `verification_date`; o validador bloqueia ausência de fonte/data e evidência vencida. Não promover referência informativa a contato oficial. | Critério de aceite futuro: tipo de serviço, país/jurisdição, telefone, canal, disponibilidade, fonte e data de verificação. | Mapeável — EmergencyContact implementado |
| EG-033 | L2414–2465 | Fontes consultadas e itens a reconfirmar | `Evidence` com `claim`, `status`, `certainty`, `observed_at`, `valid_until`, `reconfirm_before`, `sources` | Cada fonte deve sustentar uma ou mais afirmações específicas. URL repetida não significa evidência duplicada; preservar relação claim–source e contexto. | Links acessíveis; afirmação sustentada; data e validade; reconfirmação antes do uso como atual. | Mapeável — candidato |
| EG-034 | L2466–2502 | Pesquisa interna de hospedagem, orçamento e sazonalidade | `Stay`, `Evidence`, `BudgetItem`, `Decision` apenas após resolver política de visibilidade | Para Egito e Marrocos, manter `site_visibility: public` e o mecanismo atual de blocos `PUBLIC`/`INTERNAL`. O bloco interno do Egito permanece excluído do build público. Não ampliar agora para visibilidade genérica por registro; reavaliar somente se a migração introduzir unidades que precisem de política independente. | Testes negativos de publicação; política fail-closed por registro/bloco; nenhum conteúdo interno no HTML público. | Decidido — mecanismo atual suficiente para os roteiros-piloto |
| EG-035 | Front matter L1–15; fichas e includes L540–717, L954–994, L1894–1897; inventário L2504–2540 | Capa, imagens de atração, bairro, hospedagem, gastronomia e restaurantes; créditos, licenças e alt | `MediaAsset` + `MediaUsage`; referência a `Place`, `Activity` ou `Stay` quando o sujeito estiver definido | `TripManifest.media_refs` identifica usos de mídia da viagem sem `subject`; usos específicos mantêm referência tipada. O validador verifica vínculo e requisitos de licença/crédito/origem para publicação. A revisão de cada URI, licença contextual, alt, legenda e visibilidade permanece individual e humana. | URI única; licença e crédito; alt contextual; vínculo com Trip para mídia geral e com entidade tipada para mídia específica; teste de não reutilizar imagem sem licença; teste de visibilidade por uso. | Mapeável — MediaAsset/MediaUsage e media_refs implementados; inventário individual pendente |
| EG-036 | L2504–2540 | Inventário editorial de cobertura fotográfica e pendências de imagens | `MediaAsset`, `MediaUsage`, `Evidence` | O inventário é também controle editorial: “sem imagem reutilizável” e “imagem apenas de referência” não podem ser convertidos em mídia aprovada. Preservar pendência e justificativa. | Testes de licença; asset não aprovado não entra no site; cobertura individual por atração/restaurante. | Mapeável em parte |
| EG-037 | L2541–2567 | Histórico de alterações, decisões substituídas e link de retorno ao Atlas | `Decision` com `supersedes_decision`/status; `Evidence`; link de navegação editorial | `Decision.supersedes_decision` e os estados de decisão têm validação de referência, estado `superseded` e ciclos. A extração de cada evento histórico, data, justificativa e link relativo ainda depende de rastreabilidade editorial; não inferir decisão atual a partir de texto histórico. | Cadeia de supersessão sem ciclos; decisões anteriores mantidas com status `superseded`; links relativos preservados no site. | Mapeável em parte — Decision e supersessão validadas |

## 5. Contratos integrados e lacunas remanescentes

As decisões de contrato abaixo foram formalizadas e integradas nas PRs #397–#399. Esta revisão atualiza a matriz para refletir a implementação real; não autoriza a criação de registros de produção ou a conversão do roteiro.

1. **Conteúdo editorial rico — implementado:** união discriminada `EditorialContent` com `AttractionEditorial`, `FoodEditorial`, `RestaurantEditorial`, `StayEditorial` e `CityEditorial`; fichas tipadas referenciam sujeitos canônicos por `subject_refs`.
2. **Visibilidade — mecanismo preservado:** `site_visibility: public` no manifesto e blocos `PUBLIC`/`INTERNAL` no Markdown; o conteúdo interno do Egito permanece fora do build público.
3. **Contato de emergência — implementado:** entidade `EmergencyContact`; contatos oficiais exigem `Evidence` resolvida e vigente e data de verificação.
4. **Orçamento em faixa — implementado por item:** `BudgetItem.amount_min`, `amount_max` e moeda; valor exato usa limites iguais. Total agregado não está implementado.
5. **Excursões compostas — implementado:** `Excursion.destinations` é lista ordenada de referências a `Place`.
6. **Abu Simbel/F04 — implementado e validado:** excursão compartilhada desde Aswan, sem pernoite, com exceção específica F04; preservar a decisão e não convertê-la em reserva.
7. **Mídia da viagem — implementado:** `TripManifest.media_refs`; `MediaUsage` sem `subject` representa mídia da viagem, sem Place fictício.
8. **Dia a dia — implementado:** `DayPlan.entries` é a sequência cronológica única, intercalando referências a `Activity`, `TransportLeg` e `Excursion`.
9. **Cairo/Gizé — decisão preservada:** uma base Cairo; Gizé é bate-volta.

### Estado dos contratos e lacunas

| Contrato | Estado na main | Consequência para a matriz |
|---|---|---|
| `EditorialContent` | Implementado como união tipada com `subject_refs`. | Fichas ricas são mapeáveis por família; cada ocorrência ainda precisa de sujeito canônico e preservação da estrutura editorial. |
| `BudgetItem` | `amount_min`, `amount_max`, `currency`, `cost_scope` e `quantity`; validadores de faixa/moeda/escopo. | Faixas por item são representáveis. Total agregado permanece bloqueado até existir contrato próprio. |
| `EmergencyContact` | Schema próprio; validador de fonte e data para contato oficial. | Mapeável com classificação correta e evidência atual. |
| `Excursion` | `departure_base` e `destinations` ordenados; validadores de base, duplicidade, F04 e Abu Simbel. | Excursões compostas são representáveis; ambiguidades de duração/seleção permanecem na EG-020. |
| `TripManifest` e mídia | `media_refs`; `MediaUsage` sem `subject` representa mídia da viagem. | Capa/galeria geral não exigem Place fictício; inventário individual de ativos continua pendente. |
| `DayPlan` | `entries` é sequência única de referências a `Activity`, `TransportLeg` e `Excursion`. | A origem `days:` é mapeável; datas, fusos, ordem e pernoites ainda precisam ser conferidos por ocorrência. |
| Vocabulários/visibilidade | `certainty`, `planning_status`, prioridades por família e mecanismo PUBLIC/INTERNAL preservados. | Não colapsar estados; conteúdo interno permanece fail-closed e fora da publicação pública. |

**Limites técnicos conhecidos:** `budget-total-safe` continua adiado; não existe `quantity_unit`; o campo de horário de restaurante não é grade semanal; avaliação contextual/jurídica de licenças não é automatizada; não há entidade `Visa` nem `Map`. A existência de schema não substitui fonte, evidência, identidade ou decisão editorial.

## 6. Regras de transformação e preservação

- Nunca converter alternativa, cotação, sugestão, amostra de voo, hospedagem candidata ou excursão não aprovada em decisão/trecho/reserva confirmada.
- Nunca transformar uma faixa monetária em média, mínimo ou máximo isolado sem regra de contrato.
- Não inferir coordenadas, endereço, horário, fuso, duração por sentido, licença, alérgeno ou disponibilidade.
- Distinguir Place físico, Activity/experiência, Excursion, RouteStage, TransportLeg e TransitConnection.
- Preservar narrativa, cartões, tabelas, HTML, Liquid, classes e ordem editorial em fichas editoriais tipadas e independentes do gerador; vinculá-las por IDs estáveis às entidades canônicas; não achatar o Markdown/HTML em entidades.
- Preservar o bloco interno como interno; ausência de metadado de visibilidade deve resultar em bloqueio, nunca publicação.
- Manter histórico de decisões e referências mesmo quando uma decisão for substituída.
- Cada registro migrado deverá carregar rastreabilidade até esta matriz e a ocorrência exata na fonte.

## 7. Testes de aceitação propostos para a fase de migração

| ID | Teste | Resultado exigido |
|---|---|---|
| T-EG-01 | Manifesto do Egito | REC como origem e retorno; janela e duração coerentes; status continua em pesquisa. |
| T-EG-02 | Circuito principal | Cairo → Aswan → Luxor → Cairo, sequência contínua, sem incluir Abu Simbel como base/etapa principal. |
| T-EG-03 | Noites | 5 + 4 + 3 + 1 = 13 noites; variante de Abu Simbel não aprovada não altera o total. |
| T-EG-04 | Grupos de visita | Cada base tem exatamente um Place; day trips e passage stops respeitam cardinalidade e pai. |
| T-EG-05 | Abu Simbel | Preservar a excursão compartilhada aprovada desde Aswan; registrar a duração longa por sentido e a justificativa como exceção específica. Não converter em pernoite nem reabrir a decisão. |
| T-EG-06 | Edfu/Kom Ombo | Paradas de passagem não criam pernoite nem base. |
| T-EG-07 | Excursões compostas | Saqqara → Mênfis e Abydos → Dendera preservam a sequência ordenada de destinos no contrato Excursion. |
| T-EG-08 | Referências | Todas as referências tipadas resolvem para registro do tipo e escopo corretos. |
| T-EG-09 | Evidências | Tarifas, visto, horários e segurança mantêm fonte, data e estado; evidência vencida não aparece como atual. |
| T-EG-10 | Orçamento | Faixas e contingência preservadas com min/max e moeda, sem média ou escalar inventado; cesta EGP concilia adulto/casal e adicionais excluídos. |
| T-EG-11 | Mídia | URI, crédito, licença, alt, papel e visibilidade preservados; capa/mídia geral ligada à viagem e mídia específica à entidade correta; imagem não licenciada não é publicada. |
| T-EG-12 | Visibilidade | O bloco INTERNAL permanece fora do build público; blocos PUBLIC são os únicos extraídos pelo mecanismo atual. |
| T-EG-13 | Dia a dia | A origem `days:` do front matter é rastreada; datas e horários não são inventados; `DayPlan` referencia Activities/TransportLegs sem duplicar seus dados. |
| T-EG-14 | Editorial | Comparação DOM/visual confirma preservação das fichas editoriais tipadas, tabelas, navegação por cidade, indicadores e ordem das seções; fichas referenciam registros canônicos sem duplicar seus fatos. |
| T-EG-15 | Histórico | Decisões substituídas permanecem ligadas por supersessão, sem ciclos ou perda do histórico. |

## 8. Itens que permanecem sem autorização

- Não criar agregados YAML de produção do Egito.
- Não criar registros canônicos do Egito.
- Não modificar `trips/egito.md`.
- Não alterar Marrocos ou outros roteiros.
- Não alterar componentes, Skills, Jekyll, Astro, workflows de publicação ou GitHub Pages.
- Não publicar preview, não fazer deploy e não efetuar corte tecnológico.
- Não executar limpeza do legado nesta etapa.

## 9. Próximo gate

Os contratos de domínio/editorial já estão integrados. O próximo incremento é fechar a estratégia de IDs e armazenamento, após a revisão desta matriz: identidade estável, escopo `shared`/`trip`, referências, namespaces, versionamento, localização física dos agregados, proveniência e reversibilidade. Em seguida, será ampliado o dry-run sintético para testar o parser híbrido e o relatório de paridade sem tocar no roteiro real. A migração real só poderá ser proposta após aprovação desses gates e autorização explícita; `trips/egito.md` continuará somente leitura até essa autorização.
## 10. Revisão v0.3 — resultado por ocorrência

**Base da revisão:** `main` em `8ce082ca9c7d98e1c9c0b7bae87f2c13bc42eeb2442e60a688482d375cc6c5b1`. A matriz foi comparada com os contratos e validadores integrados nas PRs #397–#399, com o plano de transformação v0.1 e com a fonte legada em SHA `f0d7f82c05b963692a0ca5d91c3297e7267be53ec5e357c5ba234f04a853ff4d`. A fonte permaneceu somente leitura e fora do diff.

### Correções de estado aplicadas

- EG-005: DayPlan não é mais contrato pendente; `entries` é a sequência canônica integrada.
- EG-007, EG-009, EG-010, EG-017, EG-019, EG-021 e EG-022: fichas editoriais tipadas agora existem; a pendência passou a ser a vinculação e a preservação por ocorrência, não a ausência do contrato.
- EG-008 e EG-020: excursões compostas são suportadas por `destinations` ordenados. EG-020 continua ambígua apenas quanto à escolha do cenário e à duração por sentido.
- EG-015: a decisão Abu Simbel permanece aprovada e o validador específico exige Aswan, F04 e zero pernoites; isso não comprova reserva nem substitui evidências operacionais.
- EG-025 e EG-028: faixas monetárias por item são suportadas. O total agregado permanece sem contrato e não pode ser calculado automaticamente.
- EG-032: EmergencyContact deixou de ser lacuna de catálogo; a fonte e a data de verificação de contatos oficiais são bloqueantes.
- EG-035: vínculo de mídia da viagem e requisitos técnicos de publicação estão implementados; auditoria de cada ativo e licença contextual ainda é manual.
- EG-037: supersessão e ciclos de decisões são validados; extração completa do histórico continua dependente de análise individual.

### Lacunas que permanecem transversais

1. **Identidade e armazenamento:** definir IDs estáveis sem derivá-los apenas de nomes, política de escopo compartilhado/viagem, diretórios/agregados, versionamento e referências.
2. **Proveniência por unidade:** cada unidade precisa de localizador preciso, SHA de origem, regra de transformação, destino(s), estado de revisão e evidências; os 37 grupos não substituem essa granularidade.
3. **Parser híbrido:** YAML com detecção de chaves duplicadas, Markdown/HTML/Liquid e preservação de atributos, ordem, links, imagens, tabelas e blocos PUBLIC/INTERNAL.
4. **Paridade editorial:** consumidor e renderização de cada ficha, galeria, tabela, mapa/link de rota, navegação e conteúdo interno precisam de critérios de comparação próprios.
5. **Evidência e atualização:** preços, horários, vistos, segurança e contatos exigem fonte e data; não transformar informação histórica/expirada em atual.
6. **Orçamento agregado:** não somar faixas ou quantidades até existir regra canônica de escopo/moeda/quantidade; `budget-total-safe` segue explicitamente adiado.
7. **Ambiguidades localizadas:** EG-020 (Dendera isolada versus Abydos + Dendera e duração por sentido); demais campos sem suporte factual continuam pendentes, não inferidos.
8. **Revisão de mídia:** confirmar URI, origem, licença, crédito, alt, sujeito e visibilidade individualmente; placeholders ou imagens de referência não são aprovados para publicação.

### Critério de conclusão desta etapa

A revisão v0.3 atualiza os 37 grupos temáticos à luz dos contratos implementados, mas não declara cobertura de 100% das unidades da fonte. O gate só será considerado concluído após a estratégia de IDs/armazenamento e o dry-run sintético demonstrarem rastreabilidade integral, ausência de perda, ausência de inferência e relatório reproduzível. Nenhum dado real foi transformado, nenhum registro de produção foi criado e nenhuma alteração foi feita em `trips/egito.md`.