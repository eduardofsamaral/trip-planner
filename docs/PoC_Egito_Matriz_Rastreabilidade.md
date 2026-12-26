# Matriz de rastreabilidade — PoC de migração do Egito

**Versão:** 0.1 — análise de origem e destino, sem migração  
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
| EG-001 | Front matter, L1–120; visão geral L413–427 | Identidade, título, status, resumo, janela, viajantes, duração e orçamento resumido | `TripManifest.title`, `planning_status`, `travel_window`, `trip_id`; premissas adicionais em conteúdo editorial | Separar metadados de viagem de resumo narrativo. Datas representativas são janela aprovada de planejamento, não reservas. `site_visibility` precisa refletir política pública/interna sem inferência. | Schema do manifesto; REC origem/retorno; duração porta a porta ≤30 dias; teste de distinção entre planejamento e reserva. | Mapeável — candidato |
| EG-002 | Front matter, L1–120; rota L482–513 | Origem REC, chegada CAI, rota doméstica Cairo → Aswan → Luxor → Cairo e retorno REC | `TripManifest.origin/destination/return`; `Place`; `VisitGroup` do tipo circuito; `RouteStage` | Resolver referências tipadas para aeroportos/cidades. Criar etapas sequenciais somente para o percurso principal; Abu Simbel fica fora do circuito principal. Preservar a noite final do Cairo como bloco de conexão, não nova base turística. | Referências resolvidas; sequência contínua; origem e retorno `place:airport:rec`; noites das etapas somam 13; datas não excedem 30 dias. | Mapeável — candidato |
| EG-003 | Front matter, L1–120 | Alternativas de voo internacional, aeroportos, conexões e amostras de duração | `Evidence`; eventualmente `Decision`; `TransportLeg` somente para trecho selecionado/planejado com status e certeza explícitos | As opções REC–MAD–CAI, REC–LIS–BCN–CAI e equivalentes de retorno são comparativos, não trechos contratados. Não criar um `TransportLeg` para cada opção como se fosse itinerário efetivo. A amostra de data próxima não vira horário confirmado. | Teste que impede promover alternativa a trecho confirmado; evidência com data observada, validade e fonte; revisão de regra de conexão/visto. | Não migrar como registro factual; evidências/editorial |
| EG-004 | Front matter, L1–120; L2355–2366 | Regras de visto, modalidade e-Visa, tarifa, validade de passaporte, documentos e links oficiais | `Evidence` para cada afirmação verificável; checklist como conteúdo editorial | Separar requisito, tarifa, validade e procedimento em afirmações rastreáveis. Não existe entidade `Visa` no catálogo atual. A elegibilidade é específica ao viajante e deve manter escopo e data de consulta. | Evidência com fonte oficial, `observed_at`, `valid_until`/reconfirmação; bloqueio de informação vencida apresentada como atual. | Mapeável via Evidence; sem entidade Visa |
| EG-005 | Front matter, L1–120; L2023–2027 | Linha do tempo diária invocada por `page.days` | `DayPlan`, `Activity`, `TransportLeg` | O include de apresentação não é, por si só, a fonte dos dias. Localizar e rastrear a origem real de `page.days` antes de criar qualquer dia. Não preencher datas/horários ausentes. | Unicidade de número/data; datas dentro da janela; fuso IANA quando informado; referências para atividades/transportes existentes. | Ambíguo — origem dos dados precisa ser localizada |
| EG-006 | L518–1021 | Base Cairo/Gizé: cinco noites, função, localização territorial e logística | `Place` para Cairo/Gizé e `VisitGroup(group_type=base)`; `Stay` para estadia | Um grupo de base deve apontar para exatamente um `Place`. Cairo/Gizé pode exigir decisão sobre granularidade: uma cidade-base editorial ou Places distintos para Cairo e Gizé. Bairros são sublugares, não novas bases. | Cardinalidade de base; referência a Place; soma de noites e alocação por data. | Ambíguo — granularidade Cairo/Gizé |
| EG-007 | L536–717 | Atrações de Gizé e Cairo histórico | `Place` para sítios físicos; `Activity` para visita/experiência; `Evidence`; `MediaAsset/MediaUsage` | Distinguir o monumento/local da atividade de visita. Títulos, descrição longa, percurso, acesso, cuidados, classificação editorial e integração ao roteiro não cabem integralmente nos campos atuais de `Place`/ `Activity`; preservar a ficha narrativa fora do registro de domínio. | Place e Activity com referências válidas; não duplicar o mesmo sítio; fontes e mídia ligadas à ocorrência correta; DOM preserva ficha. | Mapeável em parte; narrativa editorial |
| EG-008 | L718–836 | Excursão Saqqara + Mênfis desde Cairo; opções de motorista, excursão compartilhada, táxi e transporte público | `Excursion`, `VisitGroup(group_type=day_trip)`, `Place`; `Evidence` para opções e custos | Representar destino(s) e base de partida. A excursão combinada contém dois sítios; o schema `Excursion.destination` é singular. Decidir se modelar um destino principal e uma parada vinculada ou se o contrato precisa aceitar sequência de destinos. Opções de transporte são alternativas editoriais, não pernas efetivas. | Duração por sentido ≤3h ou justificativa F04 válida; destino e base resolvidos; não converter opções em transporte contratado. | Ambíguo — destino composto |
| EG-009 | L837–947 | Gastronomia do Cairo: pratos, ingredientes, modo de consumo e onde encontrar | `FoodExperience` | Um registro por experiência/prato, sem confundir ingrediente, refeição e restaurante. Ingredientes e alérgenos só entram quando explicitamente documentados; recomendações de consumo ficam em narrativa se não houver campo adequado. | Campos obrigatórios de FoodExperience; não inferir alérgenos; vínculo de lugar quando houver referência verificável. | Mapeável — candidato |
| EG-010 | L914–947 | Restaurantes do Cairo | `Restaurant` + `Place`; `Evidence`; `MediaAsset/MediaUsage` | Cada estabelecimento é uma entidade distinta. Horários atuais, pagamento e faixa de preço precisam manter fonte/data; o schema oferece apenas `opening_hours_note`, não estrutura semanal. | Referência a Place; certeza; evidência para horário, preço e pagamento; licença de imagem. | Mapeável em parte |
| EG-011 | L948–1021 | Bairros/regiões e comparação de hospedagem do Cairo | `Place` para bairros; `Decision`/`Evidence`; `Stay` para propriedades efetivamente comparadas | Separar recomendação territorial (Downtown/Qasr el-Nil, Zamalek, Garden City etc.) de propriedade específica. Opções e comparadores não significam seleção. Não atribuir endereço ou coordenadas ausentes. | Referências de Place; status de decisão; evidências atuais; teste de não promoção de candidato a reserva. | Mapeável em parte |
| EG-012 | L994–1021 | Alternativas de transporte local no Cairo | `Evidence` e narrativa comparativa; `TransportLeg` apenas para deslocamento concreto do plano | Modalidades e condições são opções gerais, não trechos programados. Converter somente deslocamentos definidos no calendário ou necessários à continuidade da rota. | Não gerar trechos sem origem/destino; quando houver trecho, modo e certeza explícitos. | Editorial / depende de definição |
| EG-013 | L1022–1438 | Base Aswan: quatro noites, função e logística | `Place`, `VisitGroup(group_type=base)`, `Stay` | Uma base única em Aswan; Elefantina e Gharb Soheil são visitas, não bases alternativas na decisão atual. | Cardinalidade de base; pernoites e datas coerentes; não criar bases secundárias por menção territorial. | Mapeável — candidato |
| EG-014 | L1028–1082 | Philae e experiências locais em Aswan | `Place`, `Activity`, `Evidence`, `MediaAsset/MediaUsage` | Separar complexo/ilha de visita e operação de barco. Barco/transfer é transporte/serviço, não parte do ingresso da atração. | Referências válidas; custos e serviços separados; licença e alt da mídia. | Mapeável — candidato |
| EG-015 | L1083–1184 | Abu Simbel desde Aswan; excursão compartilhada preferida, transfer privado, pernoite opcional, voo e ônibus condicionais | `Excursion`, `VisitGroup`, `TransportLeg` para execução definida; `Evidence` para operação e preço | A fonte registra 3–3,5h por trecho e excursão compartilhada de cerca de 10h. Isso excede o limite regular de bate-volta de 3h por sentido. Não aplicar F04 automaticamente: exige justificativa contextual, ≥4h efetivas no destino e acessibilidade/singularidade documentadas; se não atendido, a alternativa com pernoite deve ser avaliada sem alterar a decisão existente. Pernoite continua não aprovada. | Teste F04; revisão humana obrigatória quando `exception_review_required`; coerência entre overnight_count, noites e rota; nenhuma opção não confirmada promovida. | Ambíguo — conflito com regra de bate-volta |
| EG-016 | L1185–1258 | Edfu e Kom Ombo como paradas no deslocamento Aswan–Luxor | `Place`, `VisitGroup(group_type=passage_stop)`, `RouteStage`/`TransportLeg` | Representar como parada de passagem associada à etapa Aswan–Luxor, não como cidade-base ou bate-volta. `overnight_count` deve ser zero quando explícito. | Regra semântica passage_stop; continuidade do trecho; sem pernoite implícito. | Mapeável — candidato |
| EG-017 | L1259–1370 | Gastronomia e restaurantes de Aswan, incluindo experiência núbia | `FoodExperience`, `Restaurant`, `Place`, `Evidence` | Separar pratos/experiências núbias de restaurantes. A visita com anfitriões locais não deve ser representada como restaurante sem evidência de estabelecimento. | FoodExperience obrigatório; Restaurant apenas com identidade/localização verificável; evidência para horários e meios de pagamento. | Mapeável em parte |
| EG-018 | L1371–1438 | Bairros, hospedagem e transporte local de Aswan | `Place`, `Stay`, `Decision`, `Evidence`; trechos concretos em `TransportLeg` | Manter centro/Corniche como recomendação territorial e Elefantina/Gharb Soheil como visitas. Não converter táxi/barco genérico em trecho confirmado. | Estado de decisão; Place de bairro/propriedade; horários/custos com evidência; não criar Stay reservado. | Mapeável em parte |
| EG-019 | L1439–1614 | Base Luxor, atrações da margem leste e oeste | `Place`, `VisitGroup(group_type=base)`, `Activity`, `Evidence`, mídia | Manter a base na margem leste central. Karnak, Templo de Luxor, Vale dos Reis e Hatshepsut são Places distintos; visitas são Activities. Margem oeste é excursão/transfer, não nova base. | Base cardinalidade; referências de atividades; fuso e duração somente se presentes; mídia e fontes vinculadas. | Mapeável — candidato |
| EG-020 | L1615–1683 | Dendera e alternativa combinada Abydos desde Luxor; opções de transporte | `Excursion`, `Place`, `Evidence` | Dendera isolada e circuito Abydos + Dendera são cenários diferentes. O destino composto repete a lacuna de destino singular. Duração 5–6h porta a porta não informa claramente tempo por sentido; não preencher `travel_hours_each_way` por metade aritmética. | Duração por sentido obtida de fonte; regra ≤3h/F04; sequência e destino(s) explícitos; opções condicionais não viram plano-base. | Ambíguo — duração e destino composto |
| EG-021 | L1684–1812 | Gastronomia e restaurantes de Luxor | `FoodExperience`, `Restaurant`, `Place`, `Evidence` | Mesmo contrato semântico das demais bases; manter receitas e contexto regional separados dos estabelecimentos. | Ingredientes/alérgenos sem inferência; horários e pagamentos com fonte/data. | Mapeável em parte |
| EG-022 | L1813–1885 | Bairros, hospedagem e transporte local de Luxor | `Place`, `Stay`, `Decision`, `Evidence`; `TransportLeg` para deslocamentos definidos | Preservar margem leste como base e margem oeste como área de visita. Propriedades candidatas não equivalem a escolha ou reserva. | Estado e certeza do Stay; datas e preço/moeda quando disponíveis; referências e evidências. | Mapeável em parte |
| EG-023 | L1886–1900 | Noite final no Cairo para proteger retorno internacional | `VisitGroup(group_type=independent_overnight)` ou agrupamento de conexão; `Stay`; `TransportLeg` de retorno | Não tratar como base turística. Registrar a função logística e a noite de 08–09/03/2027; evitar criar atividades turísticas. | Total de noites; sequência Luxor → Cairo → REC; conexão com margem adequada, sem inventar horário. | Ambíguo — confirmar tipo de grupo |
| EG-024 | L1902–1964 | Comparação global de hospedagem, requisitos eliminatórios, distribuição do orçamento e pendências | `Decision`, `Evidence`, `Stay`, `BudgetItem` | Separar critérios de escolha, avaliação territorial, propriedades candidatas, teto por bloco e tarifa observada. Comparadores acima do teto podem permanecer como referência, não como opções elegíveis. | Evidência por cotação e data; estado de Stay; reconciliação de totais sem converter intervalo em valor único. | Mapeável em parte |

## 4. Matriz de ocorrências — orçamento, transportes, preparação e conteúdo transversal

| ID | Origem na fonte | Ocorrência | Destino/campos candidatos | Transformação e consumidor editorial | Validação proposta | Estado |
|---|---|---|---|---|---|---|
| EG-025 | L1965–2018 | Cesta de ingressos por atração, valores por adulto/casal e divergências entre fontes | `BudgetItem` + `Evidence`; `Place`/`Activity` relacionados | As dez linhas da cesta são itens individualizáveis, com moeda EGP e quantidade de viajantes. Diferenciar tarifa publicada, tarifa anunciada e divergência (Abu Simbel: portal EGP 822 vs PDF EGP 750; GEM anunciado EGP 1.830 sem preço estático confirmado no checkout). Extras não incluídos ficam fora do subtotal. | Valores numéricos e moeda ISO; quantity positiva; evidência oficial e status; conciliação de subtotal individual/casal; adicionais não somados. | Mapeável — candidato |
| EG-026 | L2019–2147; front matter L1–120 | Mapas e links de rotas | `Place`, `VisitGroup`, `RouteStage`; links e composição visual permanecem editoriais | Os links Google Maps representam grupos e rotas visuais. O catálogo não tem entidade `Map`; não armazenar URL de mapa como trecho de transporte. Pontos devem derivar de Places resolvidos e agrupamentos reais. | Cobertura dos Places; rota em ordem; nenhuma localização inferida sem fonte; link de mapa preservado no consumidor editorial. | Editorial com dados derivados |
| EG-027 | L2037–2147; front matter L1–120 | Voos domésticos, trem Aswan–Luxor, transfer e opções de transporte entre bases | `TransportLeg`, `TransitConnection`, `Evidence` | Distinguir trecho previsto de alternativa comparada. Registrar modo, origem/destino e duração apenas quando sustentados. Horários precisam de offset para instante absoluto; horários locais sem data/offset ficam como informação editorial até completar evidência. | Continuidade de etapas; conexões entre pernas distintas; cronologia; offset; risco e status não promovidos a confirmação. | Mapeável em parte |
| EG-028 | L2148–2163 | Total de orçamento e oito categorias em faixas BRL | `BudgetItem` não suporta intervalo min–max; `Evidence` pode registrar premissas e fonte | A faixa total R$ 37.200–54.000 e as faixas por categoria não podem ser reduzidas a um único `amount` nem convertidas em média. Exige extensão de schema para min/max ou manter painel como bloco editorial derivado até decisão arquitetural. Não duplicar artificialmente dois itens como mínimo e máximo sem contrato. | Teste de preservação dos limites; soma coerente das categorias; contingência 10%; nenhum valor médio ou exato inventado. | Sem contrato para intervalo |
| EG-029 | L2164–2275 | Comparativo sazonal entre fevereiro–março e outubro–novembro, com clima, lotação, risco, transportes e projeção financeira | `Evidence`, `Decision`, `BudgetItem` (somente se faixa suportada); conteúdo comparativo editorial | Cada afirmação temporal deve manter fonte e período. O comparativo não é decisão de alteração da janela principal. Projeções financeiras permanecem intervalos. | Evidência com data/validade; comparação de escopo equivalente; teste de que alternativa sazonal não substitui a janela principal. | Mapeável em parte; apresentação editorial |
| EG-030 | L2276–2350 | Premissas, orçamento detalhado e decisão sazonal | `BudgetItem`, `Evidence`, `Decision` | Diferenciar estimativa de planejamento, orçamento de referência e decisão de janela. Preservar exclusões e contingência. A decisão sazonal deve ser registrada como decisão apenas se houver ato explícito e status identificável. | Coerência entre totais, escopo, moeda e certeza; histórico de decisões sem apagar versões anteriores. | Ambíguo em alguns campos |
| EG-031 | L2351–2396 | Segurança, cultura, etiqueta, saúde e contingências | `Evidence` por afirmação; conteúdo operacional editorial | Não criar uma evidência genérica para a seção inteira. Cada recomendação/regra material deve ser ligada à fonte, data e validade. Recomendações de comportamento e explicações narrativas continuam editoriais. | Evidência atual; fontes oficiais priorizadas; estado vencido/reconfirmação não pode ser exibido como vigente. | Mapeável em parte |
| EG-032 | L2397–2413 | Contatos úteis e emergência | Sem entidade específica no catálogo atual | Não forçar `Place`, `Evidence` ou `Restaurant` para representar telefone, serviço, jurisdição, horário de atendimento e finalidade de contato. É necessário definir contrato/consumidor próprio antes de modelar. | Critério de aceite futuro: tipo de serviço, país/jurisdição, telefone, canal, disponibilidade, fonte e data de verificação. | Sem contrato |
| EG-033 | L2414–2465 | Fontes consultadas e itens a reconfirmar | `Evidence` com `claim`, `status`, `certainty`, `observed_at`, `valid_until`, `reconfirm_before`, `sources` | Cada fonte deve sustentar uma ou mais afirmações específicas. URL repetida não significa evidência duplicada; preservar relação claim–source e contexto. | Links acessíveis; afirmação sustentada; data e validade; reconfirmação antes do uso como atual. | Mapeável — candidato |
| EG-034 | L2466–2502 | Pesquisa interna de hospedagem, orçamento e sazonalidade | `Stay`, `Evidence`, `BudgetItem`, `Decision` apenas após resolver política de visibilidade | Conteúdo é explicitamente interno. A migração deve preservar a classificação por unidade e falhar fechada: nenhum registro interno pode ser publicado por ausência de flag. O schema atual não demonstra política genérica de visibilidade em todo tipo de registro. | Testes negativos de publicação; política fail-closed por registro/bloco; nenhum conteúdo interno no HTML público. | Ambíguo — lacuna de visibilidade |
| EG-035 | Front matter L1–15; fichas e includes L540–717, L954–994, L1894–1897; inventário L2504–2540 | Capa, imagens de atração, bairro, hospedagem, gastronomia e restaurantes; créditos, licenças e alt | `MediaAsset` + `MediaUsage`; referência a `Place`, `Activity` ou `Stay` quando o sujeito estiver definido | Inventariar cada arquivo/URI individualmente. Separar arquivo, origem, licença, crédito, alt, legenda e uso. As 18 ocorrências de HTML `img` no inventário estrutural não representam necessariamente todas as fotografias: várias imagens são passadas por parâmetros de includes e front matter. A capa é mídia da viagem inteira, mas `MediaUsage.subject` exige referência tipada a um registro; falta definir sujeito/escopo da capa. | URI única; licença e crédito; alt contextual; subject/asset resolvidos; teste de não reutilizar imagem sem licença; teste de visibilidade por uso. | Mapeável em parte; capa e visibilidade ambíguas |
| EG-036 | L2504–2540 | Inventário editorial de cobertura fotográfica e pendências de imagens | `MediaAsset`, `MediaUsage`, `Evidence` | O inventário é também controle editorial: “sem imagem reutilizável” e “imagem apenas de referência” não podem ser convertidos em mídia aprovada. Preservar pendência e justificativa. | Testes de licença; asset não aprovado não entra no site; cobertura individual por atração/restaurante. | Mapeável em parte |
| EG-037 | L2541–2567 | Histórico de alterações, decisões substituídas e link de retorno ao Atlas | `Decision` com `supersedes_decision`/status; `Evidence`; link de navegação editorial | Cada mudança material deve ser separada em decisão, data, justificativa e decisão substituída. Texto histórico não deve ser achatado nem tratado como estado atual. O link relativo ao Atlas pertence à navegação editorial, não ao domínio da viagem. | Cadeia de supersessão sem ciclos; decisões anteriores mantidas com status `superseded`; links relativos preservados no site. | Mapeável em parte; narrativa histórica editorial |

## 5. Lacunas de contrato que exigem decisão antes da migração

1. **Conteúdo editorial rico:** `Place` e `Activity` não substituem as fichas narrativas completas (observação, percurso, acesso/custo, cuidados, integração ao roteiro, tags e apresentação). Definir como o catálogo editorial referencia entidades sem duplicar a verdade de domínio.
2. **Visibilidade por unidade:** o conteúdo interno está delimitado no Markdown, mas não há campo de visibilidade genérico em todas as entidades/agregados. `MediaUsage.visibility` não resolve visibilidade de Stay, Evidence, Decision, BudgetItem ou blocos editoriais. Definir contrato fail-closed antes de migrar ou publicar.
3. **Contato de emergência:** não há entidade/campos próprios.
4. **Orçamento em faixa:** `BudgetItem.amount` é escalar; o documento contém intervalos e totais de categoria. Definir min/max e semântica de contingência, ou manter a faixa como projeção editorial não canônica.
5. **Excursões com destinos compostos:** Saqqara + Mênfis e Abydos + Dendera exigem sequência ou relação de destinos; `Excursion.destination` é singular.
6. **Bate-volta Abu Simbel:** 3–3,5h por sentido ultrapassa o limite normal. A exceção F04 não pode ser inferida pelo fato de a fonte chamar a atividade de excursão preferida. Necessária decisão explícita com evidência, tempo efetivo, acesso e impacto de conforto; considerar pernoite sem alterar o plano atual.
7. **Capa da viagem e mídia sem sujeito:** definir como `MediaUsage.subject` representa mídia da viagem como um todo, sem inventar um Place/Activity artificial.
8. **Dia a dia:** localizar a fonte efetiva de `page.days`; o include `daily-timeline` é consumidor, não prova de que os dados estão no front matter.
9. **Granularidade Cairo/Gizé:** decidir se é uma única base editorial com Places separados ou duas bases canônicas. A decisão precisa preservar a contagem de noites e não duplicar estadias.

## 6. Regras de transformação e preservação

- Nunca converter alternativa, cotação, sugestão, amostra de voo, hospedagem candidata ou excursão não aprovada em decisão/trecho/reserva confirmada.
- Nunca transformar uma faixa monetária em média, mínimo ou máximo isolado sem regra de contrato.
- Não inferir coordenadas, endereço, horário, fuso, duração por sentido, licença, alérgeno ou disponibilidade.
- Distinguir Place físico, Activity/experiência, Excursion, RouteStage, TransportLeg e TransitConnection.
- Preservar narrativa, cartões, tabelas, HTML, Liquid, classes e ordem editorial no catálogo/apresentação; não achatar o Markdown/HTML em entidades.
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
| T-EG-05 | Abu Simbel | Caso >3h por sentido não passa como bate-volta regular; F04 exige todos os campos e revisão humana aplicável. |
| T-EG-06 | Edfu/Kom Ombo | Paradas de passagem não criam pernoite nem base. |
| T-EG-07 | Excursões compostas | Saqqara/Mênfis e Abydos/Dendera não perdem a sequência de destinos. |
| T-EG-08 | Referências | Todas as referências tipadas resolvem para registro do tipo e escopo corretos. |
| T-EG-09 | Evidências | Tarifas, visto, horários e segurança mantêm fonte, data e estado; evidência vencida não aparece como atual. |
| T-EG-10 | Orçamento | Faixas e contingência preservadas sem média ou escalar inventado; cesta EGP concilia adulto/casal e adicionais excluídos. |
| T-EG-11 | Mídia | URI, crédito, licença, alt, subject, papel e visibilidade preservados por uso; imagem não licenciada não é publicada. |
| T-EG-12 | Visibilidade | Conteúdo interno nunca aparece em build público; falta de flag bloqueia publicação. |
| T-EG-13 | Dia a dia | Datas e horários não são inventados; `DayPlan` referencia apenas atividades/transportes existentes. |
| T-EG-14 | Editorial | Comparação DOM/visual confirma preservação das fichas, tabelas, navegação por cidade, indicadores e ordem das seções. |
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

A matriz v0.1 está pronta para revisão. Antes de implementar qualquer conversão, devem ser resolvidas as lacunas da seção 5, sobretudo visibilidade por unidade, orçamento em faixa, contatos de emergência, destinos compostos, Abu Simbel/F04, mídia da capa e origem de `page.days`.

Após revisão e autorização, o próximo incremento poderá ser uma **migração experimental limitada e rastreável**, em branch/PR isolada, com comparação contra a fonte e sem alterar o Markdown original.