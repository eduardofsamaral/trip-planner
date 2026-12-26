# Matriz de rastreabilidade — PoC de migração do Egito

**Versão:** 0.2 — decisões de contrato incorporadas, sem migração  
**Base analisada:** `main` em `091ec2c4101397e5f80630defa8df8b0b24a4f76786c1f082b1c74f867847076`  
**Fonte:** `trips/egito.md`  
**SHA da fonte:** `f0d7f82c05b963692a0ca5d91c3297e7267be53ec5e357c5ba234f04a853ff4d` (idêntico ao baseline)  
**Relatório de impacto relacionado:** `docs/PoC_Egito_Relatorio_Impacto.md`

## 1. Objetivo e limites

Esta matriz detalha ocorrências identificáveis na fonte, propõe destinos dentro dos schemas existentes e registra lacunas. Ela **não cria registros canônicos**, não converte conteúdo e não altera `trips/egito.md`.

A referência de linha é relativa à versão da fonte identificada pelo SHA acima. Os campos de destino são candidatos: a presença de um schema não significa que o registro ou a transformação estejam aprovados.

Estados usados:

- **Mapeável — candidato:** há entidade/campo existente compatível em princípio; ainda requer revisão e implementação.
- **Ambíguo — decisão necessária:** a fonte ou o contrato não permite transformação segura sem escolha explícita.
- **Sem contrato:** não há entidade/campo adequado no catálogo atual.
- **Editorial:** conteúdo de apresentação/narrativa que não deve ser convertido em dado de domínio.
- **Não migrar como registro:** alternativa, cotação, reserva ou fato não confirmado que não pode ser promovido a registro factual.

## 2. Contratos de destino consultados

Schemas presentes em `packages/domain/schemas` na base analisada:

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
- `BudgetItem`: valor numérico, moeda, escopo de custo, quantidade, certeza e estado de reserva.
- `Evidence`: afirmação, estado, certeza, datas de observação/validade/reconfirmação e fontes.
- `MediaAsset` / `MediaUsage`: URI, tipo, crédito, licença, origem, alt, vínculo, papel, legenda e visibilidade.

A matriz não pressupõe campos inexistentes, como descrição rica de atração em `Place`, faixa mínima/máxima em `BudgetItem`, contato de emergência, endereço completo de propriedade, objeto de mapa ou entidade genérica de bloco editorial.

## 3. Matriz de ocorrências — identidade, rota e bases

| ID | Origem na fonte | Ocorrência | Destino/campos candidatos | Transformação e consumidor editorial | Validação proposta | Estado |
|---|---|---|---|---|---|---|
| EG-001 | Front matter, L1–120; visão geral L413–427 | Identidade, título, status, resumo, janela, viajantes, duração e orçamento resumido | `TripManifest.title`, `planning_status`, `travel_window`, `trip_id`, `site_visibility`; premissas adicionais em conteúdo editorial | Separar metadados da viagem de resumo narrativo. Para Egito e Marrocos, manter `site_visibility: public`; o conteúdo interno do Egito continua delimitado pelos marcadores existentes e excluído do build público. Não introduzir regra nova por registro nesta etapa. Datas são janela de planejamento, não reservas. | Schema do manifesto; REC origem/retorno; duração porta a porta ≤30 dias; teste de distinção entre planejamento e reserva; regressão dos blocos PUBLIC/INTERNAL. | Mapeável — candidato |
| EG-002 | Front matter, L1–120; rota L482–513 | Origem REC, chegada CAI, rota doméstica Cairo → Aswan → Luxor → Cairo e retorno REC | `TripManifest.origin/destination/return`; `Place`; `VisitGroup` do tipo circuito; `RouteStage` | Resolver referências tipadas para aeroportos/cidades. Criar etapas sequenciais somente para o percurso principal; Abu Simbel fica fora do circuito principal. Preservar a noite final do Cairo como bloco de conexão, não nova base turística. | Referências resolvidas; sequência contínua; origem e retorno `place:airport:rec`; noites das etapas somam 13; datas não excedem 30 dias. | Mapeável — candidato |
| EG-003 | Front matter, L1–120 | Alternativas de voo internacional, aeroportos, conexões e amostras de duração | `Evidence`; eventualmente `Decision`; `TransportLeg` somente para trecho selecionado/planejado com status e certeza explícitos | As opções REC–MAD–CAI, REC–LIS–BCN–CAI e equivalentes de retorno são comparativos, não trechos contratados. Não criar um `TransportLeg` para cada opção como se fosse itinerário efetivo. A amostra de data próxima não vira horário confirmado. | Teste que impede promover alternativa a trecho confirmado; evidência com data observada, validade e fonte; revisão de regra de conexão/visto. | Não migrar como registro factual; evidências/editorial |
| EG-004 | Front matter, L1–120; L2355–2366 | Regras de visto, modalidade e-Visa, tarifa, validade de passaporte, documentos e links oficiais | `Evidence` para cada afirmação verificável; checklist como conteúdo editorial | Separar requisito, tarifa, validade e procedimento em afirmações rastreáveis. Não existe entidade `Visa` no catálogo atual. A elegibilidade é específica ao viajante e deve manter escopo e data de consulta. | Evidência com fonte oficial, `observed_at`, `valid_until`/reconfirmação; bloqueio de informação vencida apresentada como atual. | Mapeável via Evidence; sem entidade Visa |
| EG-005 | Front matter, L1–120; L2023–2027 | Linha do tempo diária invocada por `page.days` | `DayPlan`, `Activity`, `TransportLeg` | A origem foi localizada no front matter YAML de `trips/egito.md`, campo `days:`. O include `daily-timeline` recebe `page.days` e apenas consome esses registros. `DayPlan` é candidato de destino; separar o plano diário das referências a Activities e TransportLegs, sem duplicar entidades nem inventar datas/horários. | Unicidade de número/data; datas dentro da janela; fuso IANA quando informado; referências para atividades/transportes existentes. | Mapeável — origem localizada; contrato DayPlan ainda precisa ser detalhado |
| EG-006 | L518–1021 | Base Cairo/Gizé: cinco noites, função, localização territorial e logística | `Place` para Cairo/Gizé e `VisitGroup(group_type=base)`; `Stay` para estadia | A decisão é uma única base Cairo, com Gizé como bate-volta. Cairo e Gizé podem manter Places distintos para identidade/localização, mas o grupo de base e a hospedagem não devem ser duplicados. Bairros são sublugares/áreas de visita, não bases adicionais. | Cardinalidade de base; referência a Place; soma de noites e alocação por data. | Decidido — base única Cairo; Gizé como bate-volta |
| EG-007 | L536–717 | Atrações de Gizé e Cairo histórico | `Place` para sítios físicos; `Activity` para visita/experiência; `Evidence`; `MediaAsset/MediaUsage` | Distinguir o monumento/local da atividade de visita. Títulos, descrição longa, percurso, acesso, cuidados, classificação editorial e integração ao roteiro pertencem a uma ficha editorial tipada e independente, referenciada por IDs estáveis a Place/Activity. Não duplicar fatos canônicos nem achatar a ficha. | Place e Activity com referências válidas; não duplicar o mesmo sítio; fontes e mídia ligadas à ocorrência correta; DOM preserva ficha. | Mapeável em parte; narrativa editorial |
| EG-008 | L718–836 | Excursão Saqqara + Mênfis desde Cairo; opções de motorista, excursão compartilhada, táxi e transporte público | `Excursion`, `VisitGroup(group_type=day_trip)`, `Place`; `Evidence` para opções e custos | Representar base de partida e uma lista ordenada de destinos/paradas. Saqqara + Mênfis é uma excursão composta; não reduzir a um destino singular nem criar uma excursão fictícia por parada. O contrato de `Excursion` deve suportar `destinations` como sequência ordenada. Opções de transporte continuam alternativas editoriais, não pernas efetivas. | Duração por sentido ≤3h ou justificativa F04 válida; destino e base resolvidos; não converter opções em transporte contratado. | Decidido — sequência ordenada de destinos no contrato Excursion |
| EG-009 | L837–947 | Gastronomia do Cairo: pratos, ingredientes, modo de consumo e onde encontrar | `FoodExperience` | Um registro por experiência/prato, sem confundir ingrediente, refeição e restaurante. Ingredientes e alérgenos só entram quando explicitamente documentados; recomendações de consumo ficam em narrativa se não houver campo adequado. | Campos obrigatórios de FoodExperience; não inferir alérgenos; vínculo de lugar quando houver referência verificável. | Mapeável — candidato |
| EG-010 | L914–947 | Restaurantes do Cairo | `Restaurant` + `Place`; `Evidence`; `MediaAsset/MediaUsage` | Cada estabelecimento é uma entidade distinta. Horários atuais, pagamento e faixa de preço precisam manter fonte/data; o schema oferece apenas `opening_hours_note`, não estrutura semanal. | Referência a Place; certeza; evidência para horário, preço e pagamento; licença de imagem. | Mapeável em parte |
| EG-011 | L948–1021 | Bairros/regiões e comparação de hospedagem do Cairo | `Place` para bairros; `Decision`/`Evidence`; `Stay` para propriedades efetivamente comparadas | Separar recomendação territorial (Downtown/Qasr el-Nil, Zamalek, Garden City etc.) de propriedade específica. Opções e comparadores não significam seleção. Não atribuir endereço ou coordenadas ausentes. | Referências de Place; status de decisão; evidências atuais; teste de não promoção de candidato a reserva. | Mapeável em parte |
| EG-012 | L994–1021 | Alternativas de transporte local no Cairo | `Evidence` e narrativa comparativa; `TransportLeg` apenas para deslocamento concreto do plano | Modalidades e condições são opções gerais, não trechos programados. Converter somente deslocamentos definidos no calendário ou necessários à continuidade da rota. | Não gerar trechos sem origem/destino; quando houver trecho, modo e certeza explícitos. | Editorial / depende de definição |
| EG-013 | L1022–1438 | Base Aswan: quatro noites, função e logística | `Place`, `VisitGroup(group_type=base)`, `Stay` | Uma base única em Aswan; Elefantina e Gharb Soheil são visitas, não bases alternativas na decisão atual. | Cardinalidade de base; pernoites e datas coerentes; não criar bases secundárias por menção territorial. | Mapeável — candidato |
| EG-014 | L1028–1082 | Philae e experiências locais em Aswan | `Place`, `Activity`, `Evidence`, `MediaAsset/MediaUsage` | Separar complexo/ilha de visita e operação de barco. Barco/transfer é transporte/serviço, não parte do ingresso da atração. | Referências válidas; custos e serviços separados; licença e alt da mídia. | Mapeável — candidato |
| EG-015 | L1083–1184 | Abu Simbel desde Aswan; excursão compartilhada preferida, transfer privado, pernoite opcional, voo e ônibus condicionais | `Excursion`, `VisitGroup`, `TransportLeg` para execução definida; `Evidence` para operação e preço | A excursão compartilhada de Abu Simbel desde Aswan está previamente aprovada e deve ser preservada como excursão. A duração de 3–3,5h por sentido é uma exceção deliberada à regra ordinária de bate-volta; registrar a justificativa e a duração longa como particularidade do caso. Não reabrir a decisão nem converter em pernoite. As alternativas de transporte permanecem não selecionadas, salvo decisão explícita. | Teste F04; revisão humana obrigatória quando `exception_review_required`; coerência entre overnight_count, noites e rota; nenhuma opção não confirmada promovida. | Decidido — excursão aprovada com exceção documentada |
| EG-016 | L1185–1258 | Edfu e Kom Ombo como paradas no deslocamento Aswan–Luxor | `Place`, `VisitGroup(group_type=passage_stop)`, `RouteStage`/`TransportLeg` | Representar como parada de passagem associada à etapa Aswan–Luxor, não como cidade-base ou bate-volta. `overnight_count` deve ser zero quando explícito. | Regra semântica passage_stop; continuidade do trecho; sem pernoite implícito. | Mapeável — candidato |
| EG-017 | L1259–1370 | Gastronomia e restaurantes de Aswan, incluindo experiência núbia | `FoodExperience`, `Restaurant`, `Place`, `Evidence` | Separar pratos/experiências núbias de restaurantes. A visita com anfitriões locais não deve ser representada como restaurante sem evidência de estabelecimento. | FoodExperience obrigatório; Restaurant apenas com identidade/localização verificável; evidência para horários e meios de pagamento. | Mapeável em parte |
| EG-018 | L1371–1438 | Bairros, hospedagem e transporte local de Aswan | `Place`, `Stay`, `Decision`, `Evidence`; trechos concretos em `TransportLeg` | Manter centro/Corniche como recomendação territorial e Elefantina/Gharb Soheil como visitas. Não converter táxi/barco genérico em trecho confirmado. | Estado de decisão; Place de bairro/propriedade; horários/custos com evidência; não criar Stay reservado. | Mapeável em parte |
| EG-019 | L1439–1614 | Base Luxor, atrações da margem leste e oeste | `Place`, `VisitGroup(group_type=base)`, `Activity`, `Evidence`, mídia | Manter a base na margem leste central. Karnak, Templo de Luxor, Vale dos Reis e Hatshepsut são Places distintos; visitas são Activities. Margem oeste é excursão/transfer, não nova base. | Base cardinalidade; referências de atividades; fuso e duração somente se presentes; mídia e fontes vinculadas. | Mapeável — candidato |
| EG-020 | L1615–1683 | Dendera e alternativa combinada Abydos desde Luxor; opções de transporte | `Excursion`, `Place`, `Evidence` | Dendera isolada e circuito Abydos + Dendera são cenários diferentes. O destino composto repete a lacuna de destino singular. Duração 5–6h porta a porta não informa claramente tempo por sentido; não preencher `travel_hours_each_way` por metade aritmética. | Duração por sentido obtida de fonte; regra ≤3h/F04; sequência e destino(s) explícitos; opções condicionais não viram plano-base. | Ambíguo — duração e destino composto |
| EG-021 | L1684–1812 | Gastronomia e restaurantes de Luxor | `FoodExperience`, `Restaurant`, `Place`, `Evidence` | Mesmo contrato semântico das demais bases; manter receitas e contexto regional separados dos estabelecimentos. | Ingredientes/alérgenos sem inferência; horários e pagamentos com fonte/data. | Mapeável em parte |
| EG-022 | L1813–1885 | Bairros, hospedagem e transporte local de Luxor | `Place`, `Stay`, `Decision`, `Evidence`; `TransportLeg` para deslocamentos definidos | Preservar margem leste como base e margem oeste como área de visita. Propriedades candidatas não equivalem a escolha ou reserva. | Estado e certeza do Stay; datas e preço/moeda quando disponíveis; referências e evidências. | Mapeável em parte |
| EG-023 | L1886–1900 | Noite final no Cairo para proteger retorno internacional | `VisitGroup(group_type=independent_overnight)` ou agrupamento de conexão; `Stay`; `TransportLeg` de retorno | Não tratar como base turística. Registrar a função logística e a noite de retorno ao Cairo, sem criar atividades turísticas. O agrupamento deve refletir uma pernoite de conexão/retorno, sem duplicar a base Cairo já definida. | Total de noites; sequência Luxor → Cairo → REC; conexão com margem adequada, sem inventar horário. | Mapeável — pernoite logística, sem nova base turística |
| EG-024 | L1902–1964 | Comparação global de hospedagem, requisitos eliminatórios, distribuição do orçamento e pendências | `Decision`, `Evidence`, `Stay`, `BudgetItem` | Separar critérios de escolha, avaliação territorial, propriedades candidatas, teto por bloco e tarifa observada. Comparadores acima do teto podem permanecer como referência, não como opções elegíveis. | Evidência por cotação e data; estado de Stay; reconciliação de totais sem converter intervalo em valor único. | Mapeável em parte |

## 4. Matriz de ocorrências — orçamento, transportes, preparação e conteúdo transversal

| ID | Origem na fonte | Ocorrência | Destino/campos candidatos | Transformação e consumidor editorial | Validação proposta | Estado |
|---|---|---|---|---|---|---|
| EG-025 | L1965–2018 | Cesta de ingressos por atração, valores por adulto/casal e divergências entre fontes | `BudgetItem` + `Evidence`; `Place`/`Activity` relacionados | As dez linhas da cesta são itens individualizáveis, com moeda EGP e quantidade de viajantes. Diferenciar tarifa publicada, tarifa anunciada e divergência (Abu Simbel: portal EGP 822 vs PDF EGP 750; GEM anunciado EGP 1.830 sem preço estático confirmado no checkout). Extras não incluídos ficam fora do subtotal. | Valores numéricos e moeda ISO; quantity positiva; evidência oficial e status; conciliação de subtotal individual/casal; adicionais não somados. | Mapeável — candidato |
| EG-026 | L2019–2147; front matter L1–120 | Mapas e links de rotas | `Place`, `VisitGroup`, `RouteStage`; links e composição visual permanecem editoriais | Os links Google Maps representam grupos e rotas visuais. O catálogo não tem entidade `Map`; não armazenar URL de mapa como trecho de transporte. Pontos devem derivar de Places resolvidos e agrupamentos reais. | Cobertura dos Places; rota em ordem; nenhuma localização inferida sem fonte; link de mapa preservado no consumidor editorial. | Editorial com dados derivados |
| EG-027 | L2037–2147; front matter L1–120 | Voos domésticos, trem Aswan–Luxor, transfer e opções de transporte entre bases | `TransportLeg`, `TransitConnection`, `Evidence` | Distinguir trecho previsto de alternativa comparada. Registrar modo, origem/destino e duração apenas quando sustentados. Horários precisam de offset para instante absoluto; horários locais sem data/offset ficam como informação editorial até completar evidência. | Continuidade de etapas; conexões entre pernas distintas; cronologia; offset; risco e status não promovidos a confirmação. | Mapeável em parte |
| EG-028 | L2148–2163 | Total de orçamento e oito categorias em faixas BRL | `BudgetItem` não suporta intervalo min–max; `Evidence` pode registrar premissas e fonte | A faixa total R$ 37.200–54.000 e as faixas por categoria devem ser preservadas como intervalo explícito, com `min`, `max` e moeda. Recomendação aprovada para o contrato: modelar os limites no mesmo item; valor exato pode ser representado por `min = max`. Não calcular média nem criar dois BudgetItems artificiais. | Teste de preservação dos limites; soma coerente das categorias; contingência 10%; nenhum valor médio ou exato inventado. | Decidido — contrato BudgetItem deve suportar min/max e moeda |
| EG-029 | L2164–2275 | Comparativo sazonal entre fevereiro–março e outubro–novembro, com clima, lotação, risco, transportes e projeção financeira | `Evidence`, `Decision`, `BudgetItem` (somente se faixa suportada); conteúdo comparativo editorial | Cada afirmação temporal deve manter fonte e período. O comparativo não é decisão de alteração da janela principal. Projeções financeiras permanecem intervalos. | Evidência com data/validade; comparação de escopo equivalente; teste de que alternativa sazonal não substitui a janela principal. | Mapeável em parte; apresentação editorial |
| EG-030 | L2276–2350 | Premissas, orçamento detalhado e decisão sazonal | `BudgetItem`, `Evidence`, `Decision` | Diferenciar estimativa de planejamento, orçamento de referência e decisão de janela. Preservar exclusões e contingência. A decisão sazonal deve ser registrada como decisão apenas se houver ato explícito e status identificável. | Coerência entre totais, escopo, moeda e certeza; histórico de decisões sem apagar versões anteriores. | Ambíguo em alguns campos |
| EG-031 | L2351–2396 | Segurança, cultura, etiqueta, saúde e contingências | `Evidence` por afirmação; conteúdo operacional editorial | Não criar uma evidência genérica para a seção inteira. Cada recomendação/regra material deve ser ligada à fonte, data e validade. Recomendações de comportamento e explicações narrativas continuam editoriais. | Evidência atual; fontes oficiais priorizadas; estado vencido/reconfirmação não pode ser exibido como vigente. | Mapeável em parte |
| EG-032 | L2397–2413 | Contatos úteis e emergência | Sem entidade específica no catálogo atual | Criar entidade própria `EmergencyContact`, com tipo de serviço, nome, telefone/canal, jurisdição/localidade, disponibilidade, fonte e observações. Distinguir contatos oficiais de referências informativas. Não forçar Place, Evidence ou Restaurant a representar contato. | Critério de aceite futuro: tipo de serviço, país/jurisdição, telefone, canal, disponibilidade, fonte e data de verificação. | Decidido — entidade EmergencyContact própria |
| EG-033 | L2414–2465 | Fontes consultadas e itens a reconfirmar | `Evidence` com `claim`, `status`, `certainty`, `observed_at`, `valid_until`, `reconfirm_before`, `sources` | Cada fonte deve sustentar uma ou mais afirmações específicas. URL repetida não significa evidência duplicada; preservar relação claim–source e contexto. | Links acessíveis; afirmação sustentada; data e validade; reconfirmação antes do uso como atual. | Mapeável — candidato |
| EG-034 | L2466–2502 | Pesquisa interna de hospedagem, orçamento e sazonalidade | `Stay`, `Evidence`, `BudgetItem`, `Decision` apenas após resolver política de visibilidade | Para Egito e Marrocos, manter `site_visibility: public` e o mecanismo atual de blocos `PUBLIC`/`INTERNAL`. O bloco interno do Egito permanece excluído do build público. Não ampliar agora para visibilidade genérica por registro; reavaliar somente se a migração introduzir unidades que precisem de política independente. | Testes negativos de publicação; política fail-closed por registro/bloco; nenhum conteúdo interno no HTML público. | Decidido — mecanismo atual suficiente para os roteiros-piloto |
| EG-035 | Front matter L1–15; fichas e includes L540–717, L954–994, L1894–1897; inventário L2504–2540 | Capa, imagens de atração, bairro, hospedagem, gastronomia e restaurantes; créditos, licenças e alt | `MediaAsset` + `MediaUsage`; referência a `Place`, `Activity` ou `Stay` quando o sujeito estiver definido | Inventariar cada arquivo/URI individualmente. Separar arquivo, origem, licença, crédito, alt, legenda e uso. As 18 ocorrências de HTML `img` não representam necessariamente todas as fotografias. Capa e imagens gerais pertencem diretamente ao registro da viagem (Trip/manifesto), sem criar Place ou Activity fictício; mídia específica continua vinculada ao Place, Activity ou Stay correspondente. | URI única; licença e crédito; alt contextual; vínculo com Trip para mídia geral e com entidade tipada para mídia específica; teste de não reutilizar imagem sem licença; teste de visibilidade por uso. | Decidido — mídia geral vinculada à viagem; mídia específica vinculada à entidade |
| EG-036 | L2504–2540 | Inventário editorial de cobertura fotográfica e pendências de imagens | `MediaAsset`, `MediaUsage`, `Evidence` | O inventário é também controle editorial: “sem imagem reutilizável” e “imagem apenas de referência” não podem ser convertidos em mídia aprovada. Preservar pendência e justificativa. | Testes de licença; asset não aprovado não entra no site; cobertura individual por atração/restaurante. | Mapeável em parte |
| EG-037 | L2541–2567 | Histórico de alterações, decisões substituídas e link de retorno ao Atlas | `Decision` com `supersedes_decision`/status; `Evidence`; link de navegação editorial | Cada mudança material deve ser separada em decisão, data, justificativa e decisão substituída. Texto histórico não deve ser achatado nem tratado como estado atual. O link relativo ao Atlas pertence à navegação editorial, não ao domínio da viagem. | Cadeia de supersessão sem ciclos; decisões anteriores mantidas com status `superseded`; links relativos preservados no site. | Mapeável em parte; narrativa histórica editorial |

## 5. Decisões de contrato e lacunas remanescentes

As decisões abaixo foram confirmadas na revisão da matriz em 26/12/2026. Elas orientam o desenho dos contratos; não autorizam, por si só, a criação de registros de produção ou a conversão do roteiro.

1. **Conteúdo editorial rico — aprovado:** separar domínio canônico de conteúdo editorial. Os registros canônicos guardam identidade e fatos únicos (por exemplo, Place e Activity); fichas editoriais independentes guardam observação, percurso/experiência, acesso e custo, cuidados, integração ao roteiro, classificação, imagens e demais campos próprios de cada tipo editorial. A ficha referencia entidades canônicas por IDs estáveis. Não duplicar fatos canônicos na ficha, não achatar fichas em parágrafos genéricos e não fazer o componente visual depender de dados duplicados. A solução pode ser YAML ou outro formato estruturado, desde que o conteúdo seja independente do gerador do site e preserve o contrato editorial vigente.
2. **Visibilidade:** manter para os roteiros-piloto o mecanismo atual: `site_visibility: public` no manifesto e blocos `PUBLIC`/`INTERNAL` no Markdown. O conteúdo interno do Egito permanece fora do build público. Não criar nesta etapa uma política genérica por registro; qualquer ampliação futura exige caso concreto e testes fail-closed.
3. **Contato de emergência:** criar entidade própria `EmergencyContact`, contemplando tipo de serviço, nome, telefone/canal, jurisdição/localidade, disponibilidade, fonte, data de verificação e observações. Diferenciar contato oficial de referência informativa.
4. **Orçamento em faixa:** `BudgetItem` deve suportar `min`, `max` e moeda no mesmo item. Um valor exato pode ser representado com `min = max`; não calcular média nem duplicar artificialmente os itens.
5. **Excursões compostas:** `Excursion` deve aceitar uma lista ordenada de destinos/paradas, preservando a sequência real (por exemplo, Saqqara → Mênfis e Abydos → Dendera).
6. **Abu Simbel/F04:** preservar a excursão compartilhada desde Aswan já aprovada. Registrar a duração longa por sentido e a justificativa como exceção específica; não reabrir a decisão nem converter a excursão em pernoite.
7. **Mídia da viagem:** capa e imagens gerais pertencem diretamente ao registro da viagem. Não criar Place/Activity fictício para satisfazer `MediaUsage.subject`. Mídia de atração, atividade ou hospedagem continua ligada à entidade correspondente.
8. **Dia a dia:** a origem foi localizada no front matter YAML de `trips/egito.md`, campo `days:`; o include `daily-timeline` é consumidor. `DayPlan` é destino candidato, mas seu contrato deve separar o plano diário das referências a Activities e TransportLegs, sem duplicação.
9. **Cairo/Gizé:** uma única base Cairo; Gizé é bate-volta. Places distintos podem representar a identidade territorial, mas não devem gerar bases ou hospedagens duplicadas.

### Contratos a desenhar na próxima etapa

- `EditorialContent` (ou nome equivalente): ficha editorial tipada, independente do gerador, com referência(s) a entidade(s) canônicas e campos específicos por tipo de ficha.
- `BudgetItem`: intervalo monetário `min`/`max` + moeda, preservando certeza, escopo, quantidade e estado de reserva.
- `EmergencyContact`: entidade autônoma com campos operacionais e fonte.
- `Excursion`: sequência ordenada de destinos.
- `Trip`/`TripManifest` e mídia: relação direta da capa e mídia geral com a viagem.
- `DayPlan`: estrutura diária que referencia atividades e trechos sem replicar seus dados.
- Preservar o mecanismo atual de visibilidade e os componentes editoriais existentes.

A matriz não define ainda todos os campos desses contratos. O próximo gate é apresentar e validar os contratos (incluindo exemplos e testes de aceitação) antes de alterar schemas ou migrar dados.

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

As decisões de rastreabilidade foram incorporadas. O próximo incremento é desenhar e validar os contratos descritos na seção 5, com exemplos de fichas editoriais, referências canônicas e testes de aceitação. Só depois desse gate poderá ser proposta uma migração experimental limitada e rastreável, em branch/PR isolada, com comparação contra a fonte e sem alterar o Markdown original.