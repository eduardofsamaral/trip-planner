# Mapa de publicação e transformação editorial — PoC do Egito

**Versão:** 0.5 — migração completa dos cinco blocos PUBLIC, com 31 fichas tipadas e quatro documentos narrativos  
**Data:** 27/12/2026  
**Base:** `main` consultada em 27/12/2026, commit `2c3a3555192df24057722cb2da319923901f66c03170eedfd06ef6af749df93d`  
**Fonte protegida:** `trips/egito.md`, SHA-256 `be5fe739b11bea43da5835f6c39e348c241745233cb6b91d747500f7eb2b4750`  
**Fonte primária:** `trips/egito.md`, SHA-256 `be5fe739b11bea43da5835f6c39e348c241745233cb6b91d747500f7eb2b4750`. `data/trips/egito/editorial-source.md` é snapshot histórico de uma versão anterior e foi mantido apenas para auditoria; não foi usado como fonte principal.  
**Escopo:** somente Egito; fonte legada protegida e sem deploy.

## 1. Objetivo

Este mapa faz a ligação entre os cinco blocos explicitamente marcados como `PUBLIC` na fonte protegida e os 37 grupos temáticos EG-001–EG-037 da matriz de rastreabilidade. Ele identifica, para cada bloco, o que já está representado no dataset canônico, o que deve se tornar ficha editorial tipada e o que deve permanecer narrativa Markdown ou metadado de publicação.

**Um bloco PUBLIC não equivale a uma entidade nem a uma ficha editorial.** Cada bloco contém várias unidades de conteúdo, com naturezas distintas. A conversão será feita por ocorrência e por unidade semântica, nunca copiando o bloco inteiro para um campo genérico.

Este documento registra a transformação executada e sua evidência. `trips/egito.md` permanece somente leitura. Os cinco blocos públicos estão conciliados entre dados canônicos e narrativa editorial elegível; a composição passa a `ready`. Isso não autoriza merge, deploy, reserva ou confirmação da viagem.

## 2. Integridade da origem e limites de publicação

Os cinco pares de marcadores PUBLIC foram confirmados na fonte atual. As linhas abaixo são linhas do arquivo completo `trips/egito.md`, incluindo o front matter. O conteúdo começa na linha seguinte ao marcador inicial e termina antes do marcador final.

| Bloco | Marcadores na fonte | Conteúdo | Extensão aproximada | Tema principal |
|---|---:|---:|---:|---|
| PUBLIC-01 | 520–1900 | 521–1899 | 1.380 linhas | Capítulos de Cairo/Gizé, Aswan e Luxor; atrações, excursões, gastronomia, restaurantes, hospedagem, bairros e transporte local; capítulo logístico da conexão final no Cairo |
| PUBLIC-02 | 1963–2013 | 1964–2012 | 49 linhas | Ingressos e custos de referência, cesta-base por adulto/casal |
| PUBLIC-03 | 2017–2144 | 2018–2143 | 126 linhas | Planejamento, calendário, mapas, voos e deslocamentos entre bases |
| PUBLIC-04 | 2146–2274 | 2147–2273 | 127 linhas | Orçamento global e comparativo sazonal |
| PUBLIC-05 | 2349–2464 | 2350–2463 | 114 linhas | Vistos/documentos, segurança, cultura, saúde, contingências, contatos e fontes |

O sexto par de marcadores é `INTERNAL` e permanece fora da seleção pública. Trechos sem classificação também não são promovidos à publicação. O staging #418 continua sendo a única autoridade de elegibilidade; este mapa não altera marcadores nem visibilidade.

## 3. Mapa bloco → grupos de rastreabilidade → destino

| Bloco PUBLIC | Grupos da matriz | Unidades e destino proposto | Conteúdo que permanece editorial |
|---|---|---|---|
| PUBLIC-01 — cidades-base e circuitos | EG-006–EG-024; EG-035 | `Place`, `VisitGroup`, `RouteStage`, `Activity`, `Excursion`, `Stay`, `Restaurant`, `FoodExperience`, `Evidence`, `MediaAsset/MediaUsage`; fichas `CityEditorial`, `AttractionEditorial`, `FoodEditorial`, `RestaurantEditorial`, `StayEditorial` com referências tipadas | Contexto histórico/cultural, sínteses territoriais, explicações de percurso e recomendações que não sejam fatos canônicos. Alternativas de transporte e hospedagem não selecionadas não viram trechos, escolhas ou reservas. |
| PUBLIC-02 — ingressos | EG-025 | Um `BudgetItem` por tarifa/escopo que possa ser individualizado sem ambiguidade; `Evidence` por afirmação/tarifa e suas fontes/datas; referências a Place/Activity quando existentes | Explicação da cesta, ressalvas de categoria de visitante, inclusões, divergências e reconfirmação. A tabela é uma composição de apresentação, não uma entidade de domínio. |
| PUBLIC-03 — planejamento e transportes | EG-005, EG-026, EG-027 | `DayPlan.entries` com referências a `Activity`, `TransportLeg` ou `Excursion`; `RouteStage` e trechos domésticos selecionados já canônicos; `Evidence` para alternativas e horários observados | Links de mapas e instruções de contratação/reconfirmação permanecem conteúdo editorial/linkado até haver contrato tipado específico. Não criar entidade Map fictícia. Voos internacionais alternativos e opções não selecionadas continuam comparativos. |
| PUBLIC-04 — orçamento e sazonalidade | EG-028–EG-030 | `BudgetItem` para categorias e valores em faixa, com moeda, escopo, certeza e evidências; referências às entidades relacionadas quando inequívocas | Metodologia sazonal, trade-offs de clima/lotação/risco, justificativa e decisão narrativa. Não calcular total agregado nem comparar cenários por inferência; a apresentação deve preservar premissas e ressalvas. |
| PUBLIC-05 — preparação e informações práticas | EG-004, EG-031–EG-033 | `Evidence` para requisitos, tarifas, regras, afirmações de segurança/saúde e fontes; `EmergencyContact` para contatos oficiais/informativos com canais, jurisdição e verificação | Checklist de documentos, cultura/etiqueta, orientações e contingências permanecem narrativa estruturada/Markdown enquanto não existir contrato específico. Não criar entidade Visa nem transformar toda URL bibliográfica em Evidence sem afirmação sustentada. |

Os grupos EG-001–EG-005 também incluem dados do front matter fora dos cinco blocos: identidade, rota, opções internacionais, regras de visto e calendário. A presença de conteúdo relacionado dentro de PUBLIC-03 ou PUBLIC-05 não muda a origem canônica dos dados do front matter.

## 4. Regras de transformação por família

### 4.1 Cidade, atrações e experiências

- Cada cidade-base mantém identidade em `Place` e função/agrupamento em `VisitGroup`; a ficha `CityEditorial` acrescenta contexto sem copiar nome, localização ou noites.
- Cada atração separa o lugar físico (`Place`), a visita/experiência (`Activity`) e a narrativa (`AttractionEditorial`).
- A ficha de atração preserva observação, experiência/percurso, acesso e custos, cuidados, integração ao itinerário, duração estimada, quando visitar, classificação, mídia e evidências.
- Excursões e paradas de passagem permanecem entidades próprias; não são reclassificadas como atrações locais nem como cidades-base.
- Uma ficha editorial só referencia IDs existentes. Não criar IDs com base em títulos mutáveis ou em busca textual no HTML.

### 4.2 Gastronomia, restaurantes e hospedagem

- Prato/experiência culinária (`FoodExperience`) e sua ficha (`FoodEditorial`) são distintos de estabelecimento (`Restaurant`) e ficha (`RestaurantEditorial`).
- Ingredientes, alérgenos, horário, preço e pagamento só são estruturados quando presentes e sustentados; ausência não recebe valor padrão.
- Hospedagem (`Stay`) não é a mesma coisa que recomendação territorial (`Place`/conteúdo de cidade), comparação (`Decision`/evidência), escolha ou reserva.
- `StayEditorial` preserva vantagens, limitações e justificativas, sem promover candidato a propriedade selecionada ou reserva confirmada.

### 4.3 Ingressos, orçamento e sazonalidade

- `BudgetItem` deve conservar limites mínimo/máximo, moeda, escopo por pessoa/grupo, quantidade explícita, certeza e evidência.
- Valores por adulto e total equivalente para duas pessoas só podem ser separados em registros distintos quando o escopo e a relação forem explícitos na origem.
- Não substituir faixa por média, não converter moedas sem taxa/data explícitas e não inferir quantidade.
- A soma de categorias e o total global não são recalculados nesta etapa. O schema de item não constitui, por si só, contrato de agregação.
- Comparativo sazonal permanece narrativa analítica com evidências; não transformar recomendação ou cenário em fato climático ou reserva.

### 4.4 Preparação, segurança e fontes

- Requisitos de entrada, tarifas, validade documental e regras variáveis exigem Evidence com fonte, data de observação e validade/reconfirmação quando disponível.
- Não existe entidade Visa aprovada. O checklist permanece conteúdo editorial, vinculado às evidências que sustentam cada requisito.
- Contatos oficiais exigem canal, jurisdição e fonte/verificação; contato informativo deve continuar distinguido do serviço oficial.
- Cultura, etiqueta, segurança, saúde e contingências permanecem narrativa contextual, com Evidence nas afirmações verificáveis.
- A bibliografia só gera Evidence quando uma fonte sustenta uma afirmação identificável. Não transformar links genéricos em evidências sem relação explícita.

## 5. Autoridades e limites da implementação

1. `trips/egito.md` é a fonte protegida de conteúdo e decisões durante esta PoC; sua integridade é verificada por SHA.
2. `data/trips/egito/*.yaml` e schemas/validadores governam fatos e relações já estruturados.
3. Parser híbrido e staging #418 governam localização, classificação e elegibilidade PUBLIC/INTERNAL.
4. O adaptador de composição #421 e as extensões integradas na #422 resolvem relações tipadas; não interpretam conteúdo legado como template.
5. Contrato Editorial v2.7 e Skills especializadas governam a qualidade e a semântica de cada família.
6. Design Tokens/Skill DS/Catálogo governam a futura camada visual; Astro apenas consome os modelos resultantes.

Não se deve executar Liquid, renderizar HTML legado, inferir dados por heading/classe, copiar o bloco integral para um campo de texto, editar a fonte protegida ou alterar Jekyll/GitHub Pages nesta fase.

## 6. Sequência de migração executada

| Etapa | Entrega | Gate de aceite |
|---|---|---|
| A | Matriz por ocorrência e classificação de cada subunidade dos cinco blocos | Cada unidade tem locator, classe, destino(s), estado e pendência explícitos |
| B | Conversão em memória/dry-run de registros tipados, inicialmente PUBLIC-01 | IDs/referências resolvidos, schemas e validação semântica aprovados; sem escrita |
| C | Revisão de conteúdo e proveniência por família | Nenhuma perda de texto, fonte, mídia, crédito, licença, valor, ressalva ou decisão |
| D | Persistência dos registros aprovados em PR separada | Paridade e rastreabilidade automatizadas; fonte legada inalterada |
| E | Composição dos registros editoriais no preview | Cinco blocos cobertos, estado deixa de ser partial somente quando cobertura estiver completa e validada |
| F | Comparação editorial/funcional e inspeção visual | DOM, acessibilidade, responsividade e conteúdo equivalentes; sem deploy nesta PoC |

A migração final reúne 31 fichas tipadas de PUBLIC-01 (3 `CityEditorial`, 9 `AttractionEditorial`, 6 `FoodEditorial`, 3 `RestaurantEditorial` e 10 `StayEditorial`), quatro documentos narrativos (`overview.md`, `transport.md`, `budget.md` e `preparation.md`) e sete `EmergencyContact` com fontes e data de verificação. PUBLIC-01–05 passam a constar como completos na rastreabilidade. Os campos pendentes de voos internacionais e visto foram mapeados para `transport.md` e `preparation.md`; `traceability.json` não mantém pendências.

## 7. Critérios de conclusão deste mapa

- Os cinco blocos PUBLIC estão localizados por delimitadores e linhas da fonte real.
- Os grupos EG-001–EG-037 estão associados aos blocos quando aplicável.
- Cada família foi classificada como dado canônico, ficha editorial tipada, narrativa, evidência ou metadado de publicação.
- Ausências contratuais e limites de agregação foram explicitados; não se introduziu um tipo genérico de conteúdo.
- Fonte legada, dataset canônico, schemas, componentes, site e deploy permanecem inalterados nesta etapa.
- As 31 fichas tipadas de PUBLIC-01 foram conciliadas com entidades, relações, evidências, mídia e proveniência; sete contatos oficiais foram estruturados em `preparation.yaml`. A rastreabilidade distingue os registros de domínio já existentes das narrativas que ainda precisam ser convertidas. O inventário público está completo; a fonte legada continua inalterada. O status da viagem permanece `research` e nenhuma reserva foi criada.


## 7. Conciliação final — 27/12/2026

- **PUBLIC-01:** 31 fichas tipadas e três documentos de cidade, com gastronomia, restaurantes e hospedagens de Cairo/Gizé, Aswan e Luxor conciliados.
- **PUBLIC-02:** orçamento e ingressos preservados em `BudgetItem`/`Evidence`, com metodologia e ressalvas em `budget.md`.
- **PUBLIC-03:** calendário, etapas e deslocamentos canônicos preservados; alternativas internacionais e opções não selecionadas detalhadas em `transport.md`.
- **PUBLIC-04:** resumo de orçamento e premissas sazonais explicados em `overview.md` e `budget.md`.
- **PUBLIC-05:** sete contatos oficiais em `EmergencyContact`; visto, documentos, cultura, segurança, saúde e acessibilidade em `preparation.md`.
- **Campos de front matter remanescentes:** 62 ponteiros de `international_flights` e `visa_status` agora mapeados para os documentos correspondentes; pendências = 0.
- **Validação de publicação:** Publication Plan com inventário completo; rastreabilidade dos cinco blocos como completa; preview Astro renderiza os quatro documentos e os contatos.
- **Limite de governança:** a migração está preparada para revisão; não houve merge nem deploy. A viagem continua em pesquisa, sem reservas.
