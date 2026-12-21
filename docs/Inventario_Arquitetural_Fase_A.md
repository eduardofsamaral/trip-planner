---
layout: page
title: "Inventário Arquitetural — Fase A"
permalink: /metodo/inventario-arquitetural-fase-a/
---

# Inventário Arquitetural — Fase A

**Status:** levantamento inicial em andamento; não representa aprovação do modelo de dados nem autorização para migração.  
**Data do levantamento:** 21/12/2026  
**Branch de referência:** `issue-323-contrato-editorial-universal`  
**Escopo:** 16 arquivos em `trips/`, front matter, headings, publicação seletiva, layouts, includes, scripts, testes e workflows identificados nesta rodada.

## 1. Resumo executivo

O repositório não possui ainda um modelo uniforme de dados. Há pelo menos três estágios estruturais coexistindo:

1. **Roteiros com dados estruturados e publicação seletiva:** Egito e Marrocos. Usam campos de front matter para bases, dias, transportes, mapas e resumos; delimitam conteúdo público com marcadores `PUBLIC`.
2. **Roteiros extensos em estrutura editorial anterior:** Adriático, Canadá, China, Coreia do Sul, Dolomitas, Japão e, com diferenças próprias, Aurora Boreal. Mantêm front matter reduzido e concentram a maior parte do conteúdo no Markdown, com headings como estrutura.
3. **Roteiros em estágio inicial ou de pesquisa:** Chile, França/Normandia, México/Yucatán, Patagônia, Peru, São Petersburgo/Moscou e Turquia. Apresentam níveis variados de detalhe, sem o mesmo contrato estruturado de Egito e Marrocos.

A coexistência é relevante para a arquitetura: não se pode tratar o front matter atual como modelo canônico completo, nem supor que todos os fatos estejam nele. Parte dos dados está no Markdown, parte em metadados, parte é derivada por scripts e parte é transformada antes da publicação.

## 2. Inventário dos 16 roteiros

Contagens de caracteres e headings referem-se aos arquivos-fonte consultados nesta branch. “H3+” reúne headings de terceiro a sexto nível.

| Arquivo | Caracteres | Campos no front matter | H1 | H2 | H3+ | Blocos PUBLIC |
|---|---:|---:|---:|---:|---:|---:|
| Egito | 238.452 | 31 | 0 | 6 | 84 | 6 |
| Marrocos | 179.724 | 34 | 0 | 6 | 67 | 3 |
| Adriático | 83.974 | 15 | 1 | 7 | 88 | 0 |
| Aurora Boreal | 30.966 | 13 | 1 | 9 | 10 | 0 |
| Canadá | 74.128 | 15 | 1 | 7 | 76 | 0 |
| Chile | 2.918 | 12 | 1 | 2 | 3 | 0 |
| China | 116.077 | 15 | 1 | 7 | 78 | 0 |
| Coreia do Sul | 61.437 | 15 | 1 | 7 | 73 | 0 |
| Dolomitas e regiões associadas | 98.988 | 14 | 1 | 7 | 79 | 0 |
| França/Normandia | 8.246 | 12 | 1 | 12 | 0 | 0 |
| Japão | 107.659 | 15 | 1 | 7 | 101 | 0 |
| México/Yucatán | 3.176 | 12 | 1 | 2 | 1 | 0 |
| Patagônia | 2.603 | 12 | 1 | 4 | 0 | 0 |
| Peru | 2.531 | 12 | 1 | 4 | 0 | 0 |
| São Petersburgo/Moscou | 3.339 | 7 | 1 | 2 | 2 | 0 |
| Turquia | 20.304 | 12 | 1 | 15 | 11 | 0 |

### 2.1 Campos encontrados

A união dos campos de front matter nos 16 arquivos contém:

`number`, `title`, `region`, `countries`, `status`, `season`, `duration_nights`, `start_city`, `end_city`, `cover_image`, `cover_alt`, `cover_credit`, `cover_source`, `cover_license`, `summary`, `layout`, `editorial_title`, `editorial_subtitle`, `editorial_summary`, `status_label`, `budget_note`, `transport_summary`, `international_flights`, `visa_status`, `facts`, `gallery`, `map`, `day_trip_summaries`, `bases`, `days`, `transfers`, `publication`, `circuit_stages` e `route_stages`.

A presença não é uniforme. Por exemplo:
- `duration_nights` está ausente em alguns roteiros extensos e em todos os documentos mais iniciais.
- `start_city` e `end_city` nem sempre aparecem em conjunto; há roteiros sem um dos campos.
- `summary` e `editorial_summary` coexistem como conceitos diferentes em parte dos arquivos.
- `bases`, `days`, `transfers`, `route_stages` e `circuit_stages` aparecem apenas em estruturas mais recentes.
- Metadados de imagem de capa são comuns, mas não universais.

A lista é inventário de campos existentes, não proposta de schema. Tipos, obrigatoriedade, semântica, aliases e regras de migração ainda precisam ser determinados.

## 3. Diferenças estruturais entre Egito e Marrocos

### 3.1 Front matter e agrupamentos

Egito declara `bases`, `days`, `transfers`, `map` e `day_trip_summaries`. Marrocos contém esses campos e acrescenta `route_stages` e `circuit_stages`, necessários para representar a combinação de cidades-base e circuito itinerante Atlas–Saara.

O layout atual prioriza `page.route_stages`; quando ausente, percorre `page.bases`. Portanto, a representação do circuito e a representação das bases são caminhos de renderização alternativos, não uma relação de domínio formalmente tipada.

### 3.2 Divergência do título de cidades-base no site

Foi identificada a causa técnica da ausência observada no painel do Egito:

- O arquivo-fonte contém o heading `## Roteiro por cidade-base`.
- Esse heading aparece antes do primeiro marcador `<!-- PUBLIC:START -->`.
- O workflow executa `scripts/prepare_public_content.py`, que, em arquivos com `publication: "marked"`, mantém somente o front matter e o conteúdo entre os marcadores públicos.
- Consequentemente, o heading do Egito é removido do artefato publicado.
- Em Marrocos, `## Cidades-base e circuito` está dentro do bloco público e permanece no site.

Assim, a diferença visual não é explicada apenas pelo texto do heading: decorre também da posição do conteúdo em relação aos delimitadores de publicação. A correção deve ser tratada no mapeamento e na definição do contrato de publicação, sem editar o roteiro nesta fase.

### 3.3 Informação sazonal na visão geral de Marrocos

A visão geral pública de Marrocos contém o bloco:

> Época recomendada — Período principal: outono de 2027, preferencialmente outubro. Alternativa: abril–maio de 2027. Não há vantagem de preço comprovada.

O front matter também contém o campo `season`. É necessário mapear onde esse metadado é consumido (hero, indicadores, catálogo e/ou outros componentes) e avaliar a função da informação sazonal na visão geral. O trecho foi registrado como **candidato a remoção ou realocação**, não como remoção aprovada. A ressalva de preço só deve permanecer se sustentar uma decisão real e não estiver repetida em outra seção.

## 4. Mapa inicial dos consumidores e transformações

| Consumidor | Arquivo | Responsabilidade observada | Dependências / riscos |
|---|---|---|---|
| Página de roteiro | `_layouts/trip.html` | Hero, fatos, visto, mapa, rota, bases, circuito, resumo de bate-voltas e conteúdo Markdown | Acumula lógica de publicação e seleção de estruturas alternativas |
| Cabeçalho de capítulo | `_includes/components/chapter-header.html` | Renderiza cabeçalho de cidade, circuito ou visita conforme variantes | Variantes visuais e semânticas precisam de contrato explícito |
| Capítulo de cidade | `_includes/trip/city-chapter.html` | Localiza base por igualdade textual de `name` em `page.bases` e injeta dados no cabeçalho | Relação baseada em nome exibido, sem ID estável |
| Grupo de visita | `_includes/trip/visit-group-chapter.html` | Encaminha circuito para cabeçalho de circuito e cidade para capítulo de cidade | Discriminação por string `type` e ramificação de template |
| Visão geral de bate-voltas | `_includes/trip/day-trip-overview.html` | Renderiza resumos de visitas fora das bases | Depende de `day_trip_summaries` e de links/identificadores mantidos no conteúdo |
| Navegação de abas | `_includes/trip/city-navigation.html`, `_includes/trip/visit-group-navigation.html` | Produz navegação para grupos de cidade/visita | Convenções de IDs e nomes precisam ser rastreáveis |
| Comportamento de abas | `assets/js/tabs.js` | Alterna painéis, foco por teclado e navegação por hash | Depende da correspondência entre triggers e painéis |
| Filtro de conteúdo público | `scripts/prepare_public_content.py` | Remove conteúdo fora de PUBLIC START/END e normaliza headings no build | A posição dos marcadores altera o DOM publicado sem alterar a fonte |
| Painel de maturidade | `scripts/generate_dashboard.py` | Faz parsing próprio de parte do front matter e avalia critérios no Markdown | Parser parcial, vocabulários próprios e dependência de headings |
| Validação do DOM | `scripts/validate_trip_dom.py` | Verifica estrutura semântica e capítulos publicados do Egito | Validador explicitamente específico do piloto Egito |
| Validação contínua | `.github/workflows/validar-roteiros.yml` | Executa unittest, fiscalização de tokens e dashboard em modo check | Mistura testes de domínio, editorial e Design System |
| Publicação | `.github/workflows/publicar-pages.yml` | Prepara metadados de build, filtra conteúdo e publica Jekyll | Build atual ainda depende de Jekyll/Liquid e valida DOM do Egito |
| Catálogo | `index.md` | Monta catálogo por Liquid, filtrando páginas e consumindo status, região, duração, resumo e conteúdo | Pesquisa textual inclui conteúdo Markdown; aliases legados ainda são considerados |

### 4.1 Dependência estrutural importante do layout

No layout atual, o bloco que renderiza rota, cartões de bases/etapas e `day_trip_summaries` está condicionado à existência de `page.map`. Isso acopla a presença do mapa à exibição de outras informações que são conceitualmente independentes. A regra precisa ser avaliada no contrato de publicação: ausência de mapa não deveria, por si só, significar ausência de cidades-base, circuito ou bate-voltas.

### 4.2 Transformações editoriais antes da publicação

`prepare_public_content.py` realiza duas transformações além do filtro:
- remove numeração inicial dos headings;
- renomeia headings de Bloco C e Bloco D para “Roteiro e logística” e “Preparação e informações práticas”.

Essas transformações significam que o Markdown de origem e o DOM publicado não são equivalentes em títulos e conteúdo. Os testes devem distinguir validação da fonte, validação do conteúdo selecionado e validação do DOM final.

## 5. Riscos arquiteturais preliminares

1. **Dados e apresentação acoplados a nomes:** includes procuram bases pelo nome exibido e geram IDs por convenção.
2. **Renderização condicionada por metadado não relacionado:** mapa controla também a renderização de bases, rota e bate-voltas.
3. **Markdown com função dupla:** narrativa e headings são usados como estrutura e como entrada para critérios automatizados.
4. **Publicação seletiva não evidente no arquivo:** blocos fora dos delimitadores desaparecem no build, mesmo que estejam presentes no Markdown.
5. **Parser duplicado e incompleto:** o dashboard interpreta somente subconjunto do YAML e ignora estruturas editoriais.
6. **Assimetria de maturidade:** dois roteiros usam estruturas recentes, enquanto os demais mantêm formatos anteriores ou estão em pesquisa inicial.
7. **Testes não generalizados:** o validador de DOM atual cobre especificamente o Egito e não demonstra paridade dos outros padrões de agrupamento.
8. **Campos opcionais sem contrato:** ausência, nulidade, valores pendentes e dados ainda não pesquisados não estão uniformemente distinguidos no front matter.

## 6. Próximas atividades do inventário

- [ ] Mapear cada campo de front matter por arquivo, tipo real, finalidade, origem e todos os consumidores.
- [ ] Inventariar estruturas YAML aninhadas (`bases`, `route_stages`, `days`, `transfers`, `facts`, `gallery`, `map`, `visa_status`, transportes, custos e fontes).
- [ ] Localizar dados estruturáveis que hoje existem somente no corpo Markdown.
- [ ] Mapear todos os includes, layouts, scripts, CSS/JS, testes, workflows e páginas que consomem cada campo.
- [ ] Identificar IDs e relações implícitas por nome, heading, URL, índice de array ou convenção de slug.
- [ ] Inventariar os marcadores PUBLIC e comparar fonte, conteúdo filtrado e DOM publicado para os dois pilotos.
- [ ] Mapear conteúdo público versus interno e riscos de publicação acidental.
- [ ] Criar matriz de origem → destino conceitual → transformação → consumidor → teste, sem escolher ainda formato ou diretório.
- [ ] Propor fixtures sintéticas para cidade-base, circuito, agrupamento combinado, bate-volta, parada sem pernoite e ausência legítima de seções.

## 7. Limites desta rodada

Este documento registra um primeiro levantamento estático da branch indicada. Não foram alterados arquivos de viagem, HTML/CSS/JS de produção, decisões de roteiro, dados, custos, datas, reservas ou a implementação Jekyll. As contagens são métricas de inventário, não indicadores de qualidade editorial.

A etapa de inventário permanece aberta. O próximo entregável será a matriz completa de campos e consumidores, seguida da proposta do Trip Data Model e dos contratos independentes.


## 8. Matriz de campos e distribuição entre roteiros

A segunda varredura confirmou que o front matter tem um núcleo comum e extensões editoriais/operacionais concentradas em Egito e Marrocos. A matriz abaixo descreve presença observada, não obrigatoriedade futura.

| Grupo | Campos | Distribuição observada | Observação arquitetural |
|---|---|---|---|
| Identidade | `number`, `title` | Presentes nos 16 | `number` é identificador ordinal; ainda não substitui um ID estável imutável |
| Classificação | `region`, `countries`, `status` | Presentes nos 16 | Vocabulários e cardinalidade precisam ser formalizados |
| Sazonalidade | `season` | Presente em parte dos roteiros; obrigatório apenas nos mais desenvolvidos | Precisa distinguir janela recomendada, alternativa, flexibilidade e ano |
| Duração e percurso | `duration_nights`, `start_city`, `end_city` | Duração ausente em alguns; origem/retorno presentes nos 16, com assimetrias históricas de preenchimento | Duração em noites não equivale à duração porta a porta |
| Capa e créditos | `cover_image`, `cover_alt`, `cover_credit`, `cover_source`, `cover_license` | Presentes na maioria; ausentes em São Petersburgo/Moscou | Imagem, acessibilidade, proveniência e licença são dimensões diferentes |
| Resumo | `summary` | Presente em roteiros extensos anteriores e parte dos novos | Não é sinônimo automático de `editorial_summary` |
| Apresentação | `layout`, `editorial_title`, `editorial_subtitle`, `editorial_summary`, `status_label`, `budget_note`, `transport_summary` | Concentrados em Egito e Marrocos | Misturam conteúdo, configuração de apresentação e texto derivado; separar responsabilidades |
| Voos e entrada | `international_flights`, `visa_status` | Egito e Marrocos | Dados operacionais aninhados e com evidências próprias |
| Indicadores e mídia | `facts`, `gallery`, `map` | Egito e Marrocos | Os objetos precisam de esquemas próprios; não tratar como campos genéricos sem semântica |
| Estrutura da viagem | `bases`, `days`, `transfers` | Egito e Marrocos | Estruturas centrais para modelar etapas, programa e deslocamentos |
| Agrupamentos | `route_stages`, `circuit_stages` | Marrocos; `route_stages` também é reconhecido pelo layout | Sobreposição semântica com `bases`; requer decisão sobre tipo de etapa e composição |
| Bate-voltas | `day_trip_summaries` | Egito e Marrocos | Resumo de visão global e ficha detalhada devem ter referência explícita comum |
| Publicação | `publication` | Egito e Marrocos | Controla seleção de conteúdo por marcadores; é configuração de publicação, não dado da viagem |

### 8.1 Campos e estruturas aninhadas observados

A leitura dos blocos YAML de Egito e Marrocos identificou subestruturas com vocabulários e propriedades como:

- **Voos internacionais:** `eyebrow`, `departure`, `arrival`, `legs`, `return_origin`, `return_destination`, `note`, `intro`, `callout`; dentro dos trechos aparecem propriedades de rota e detalhes.
- **Visto/entrada:** `requirement`, `modality`, `status`, `status_state`, `cost`, `validity`, `documents`, `source_label`, `source_url`, `checked_at`, `reconfirmation`.
- **Fatos/indicadores:** propriedades de identificação, rótulo, valor, observação e chave de apresentação; o layout atual ainda encaminha fatos ao componente financeiro ou ao componente de fato conforme a chave.
- **Bases e etapas:** `name`, `nights`, `icon`, `icon_label`, `role`, `description`, `sequence`, `route`, `transfer_after`; há variação de propriedades conforme o tipo de agrupamento.
- **Mapa:** `description`, `note`, `points` e informações de rota/localização.
- **Bate-voltas:** `status`, `origin`, `destination`, `period`, `title`, `summary`, `detail_url`.

A lista é indicativa: os nomes internos encontrados não constituem ainda um contrato estável, e os blocos dos dois roteiros não são idênticos.

## 9. Matriz de consumidores por campo e estrutura

| Campo/estrutura | Consumidores confirmados | Transformação ou dependência |
|---|---|---|
| Identidade e classificação | `index.md`, dashboard, layout | Catálogo filtra páginas e exibe status/região/países; dashboard valida metadados |
| `season`, `duration_nights`, `summary` | `index.md`, dashboard | Catálogo usa duração ou sazonalidade como metadado auxiliar; resumo alimenta cartão |
| `editorial_title`, `editorial_subtitle`, `editorial_summary`, `status_label` | `_layouts/trip.html` | Alimentam hero e apresentação inicial |
| `gallery`, `facts`, `budget_note` | `_layouts/trip.html`, `trip/trip-facts.html` | Fatos são roteados por chave para indicadores financeiros ou informativos |
| `visa_status` | `_layouts/trip.html`, `trip/visa-card.html` | O componente consome evidência, modalidade, custo, validade, documentos e reconfirmação |
| `international_flights` | Dashboard e include `trip/international-flights.html` | O dashboard reutiliza o include para validar/renderizar conteúdo de voo |
| `map` | `_layouts/trip.html`, `trip/map.html` | Atualmente funciona também como condição externa para rota, bases e bate-voltas |
| `route_stages`, `circuit_stages` | `_layouts/trip.html`, timeline/cabeçalhos e navegação de grupos | Estruturas são selecionadas por precedência e por strings de tipo |
| `bases` | `_layouts/trip.html`, `trip/city-chapter.html`, navegação de cidade | Localização de base por igualdade do nome exibido |
| `days`, `transfers` | Dados presentes nos roteiros e documentação de componentes; consumo direto no layout precisa ser completado no inventário | Não há evidência suficiente nesta varredura para declarar todos os consumidores ou o uso integral dos campos |
| `day_trip_summaries` | `_layouts/trip.html`, `trip/day-trip-overview.html` | Cartão-resumo aponta para ficha detalhada por `detail_url` |
| `publication` e marcadores PUBLIC | `prepare_public_content.py`, workflow de publicação | Filtro altera o conteúdo entregue ao Jekyll e renomeia headings |
| Campos legados `trip_id`, `trip_name` | Dashboard e catálogo | Compatibilidade mantida no catálogo; precisa de plano de descontinuação |

## 10. Inventário de componentes, scripts e automações

### 10.1 Componentes de apresentação identificados

**Página e navegação:** `_layouts/trip.html`, `trip/city-navigation.html`, `trip/visit-group-navigation.html`, `components/tabs.html`, `assets/js/tabs.js`.

**Etapas, cidades e circuito:** `trip/circuit-timeline.html`, `trip/city-chapter.html`, `trip/visit-group-chapter.html`, `components/chapter-header.html`.

**Resumo e informação operacional:** `trip/day-trip-overview.html`, `trip/international-flights.html`, `trip/visa-card.html`, `trip/trip-facts.html`, `trip/trip-fact.html`, `trip/financial-indicator.html`, `trip/map.html`.

**Componentes compartilhados:** `components/chip.html`, `components/indicator.html`, `components/alert.html`; há ainda componentes de hospedagem, gastronomia, restaurantes, experiências, visitas, orçamento e transporte.

O inventário de apresentação deverá registrar para cada componente: responsabilidade, contrato de entrada, variantes, estados vazios, acessibilidade, dependências de CSS/JS e tokens consumidos. A existência de um include não prova que seu contrato esteja desacoplado do formato atual do front matter.

### 10.2 Scripts e responsabilidades

- `prepare_public_content.py`: extrai front matter, identifica `publication: marked`, seleciona blocos delimitados e normaliza headings antes da publicação.
- `generate_dashboard.py`: mantém parser próprio; exige `number` e `title`, reconhece campos opcionais/legados e exclui explicitamente metadados editoriais do parsing genérico. Também avalia critérios procurando headings no Markdown e gera SVG.
- `validate_trip_dom.py`: valida DOM publicado, mas sua implementação está vinculada ao piloto Egito; precisa ser generalizada por fixtures e contratos, não simplesmente replicada por roteiro.
- `validate_design_tokens.py`: valida regras do Design System e deve permanecer como verificação transversal independente do domínio de viagens.

### 10.3 Workflows e cobertura de validação

| Workflow | Responsabilidade observada | Lacuna/observação |
|---|---|---|
| `validar-roteiros.yml` | Executa `unittest discover` e dashboard em modo `--check` | Suíte combina contratos editoriais, componentes, scripts e tokens |
| `publicar-pages.yml` | Build Jekyll e validação do DOM antes da publicação | Validação DOM atual é específica do Egito |
| `validar-visual-playwright.yml` | Build Jekyll, servidor de preview e testes visuais/responsivos | Testa a saída visual, mas não substitui validação de schema e relações |
| `atualizar-painel.yml` | Atualiza painel SVG a partir do dashboard | Painel é artefato separado do catálogo principal |
| `skills-governance.yml` | Governança das skills | Não substitui testes automatizados dos contratos de dados |

A pasta `tests/` contém testes de dashboard, filtragem de conteúdo público, componentes de abas, cards, indicadores, tokens, hierarquia editorial, semântica de visto, hospedagem, gastronomia e grupos de visita. A cobertura de DOM do Egito não demonstra, por si só, cobertura de todas as famílias de viagem.

## 11. Implicações para o Trip Data Model

A partir do inventário, a proposta de modelo deverá resolver explicitamente:

1. **Identidade:** separar ID imutável de número editorial, slug, nome de exibição e URL.
2. **Etapas:** modelar um tipo comum de etapa com variantes tipadas (cidade-base, circuito itinerante, parada, destino com pernoite), sem obrigar todo roteiro a possuir bases.
3. **Relações:** usar IDs para ligar etapa, local, dia, deslocamento, visita, resumo e ficha detalhada; não usar nomes de exibição ou headings como chaves.
4. **Conteúdo:** separar fatos estruturáveis, narrativa Markdown, configuração de apresentação e publicação.
5. **Evidência:** associar fontes e estados a cada dado mutável (preço, horário, transporte, entrada, voo), sem concentrar toda a evidência em um único objeto genérico.
6. **Ausência:** distinguir não aplicável, não pesquisado, não encontrado, opcional omitido e informação pendente.
7. **Publicação:** selecionar conteúdo por referência explícita e política de visibilidade, não por posição implícita de headings no arquivo.
8. **Testabilidade:** validar o modelo com fixtures de diferentes tipos de viagem, inclusive roteiros sem cidades-base, com circuito, com bate-volta e com múltiplas modalidades de etapa.

## 12. Limites e pendências desta segunda varredura

A varredura ampliou a leitura estática de front matter, includes, scripts, testes e workflows. Ainda não concluiu:
- inspeção de todos os esquemas aninhados e tipos concretos campo a campo;
- rastreamento de cada propriedade de `days` e `transfers` até seus consumidores;
- inventário de dados estruturáveis atualmente escondidos no corpo Markdown;
- comparação automatizada entre Markdown original, conteúdo após PUBLIC e DOM final;
- matriz de tokens consumidos por cada componente.

Esses itens permanecem no checklist da seção 6. Nenhuma migração, correção de roteiro ou alteração de apresentação foi realizada nesta etapa.


## 13. Apresentação de “Atrações e experiências”: texto introdutório redundante

### 13.1 Ocorrência observada em Marrakech

No painel público de Marrakech, imediatamente abaixo do título **“Atrações e experiências”**, existe uma lista introdutória de três itens:

- Medina, souks, Jemaa el-Fna e exterior da Koutoubia: conjunto de orientação urbana e caminhadas pela área central.
- Palácio Bahia, Palácio El Badi, Túmulos Saadianos e Madraça Ben Youssef: fichas individuais abaixo.
- Jardim Majorelle: ficha individual; Le Jardin Secret e Museu Yves Saint Laurent permanecem opcionais e dependem de interesse/tempo.

A lista antecede as fichas individuais. Duas linhas funcionam como índice textual das fichas que aparecem logo depois, sem acrescentar informação de visita. A terceira mistura referência à ficha de Majorelle com uma decisão de opcionalidade de outras atrações, que deveria ser comunicada na própria ficha, na priorização ou no planejamento diário — não em uma introdução genérica da seção.

A primeira linha descreve uma experiência urbana real, mas de forma vaga. Ela não é equivalente às fichas individuais e deve ser avaliada separadamente: ou recebe tratamento editorial proporcional ao seu valor como experiência, ou permanece integrada à orientação/itinerário urbano sem ocupar uma lista redundante no topo da seção. Esta rodada não decide sua remoção nem cria uma nova ficha.

### 13.2 Comparação com Egito

Na seção equivalente de Egito, o título **“Atrações e experiências”** é seguido diretamente por agrupamentos e fichas (por exemplo, “Gizé e entorno” e o card do Planalto de Gizé). Não existe uma lista introdutória enumerando as fichas abaixo. A diferença indica uma divergência de composição editorial entre roteiros, embora ambos usem o mesmo include `trip/experience-card.html`.

### 13.3 Causa e cobertura atual das regras

A Skill de Atrações define a descrição e a síntese dentro de cada ExperienceCard, exige que as seções acrescentem informação útil e proíbe repetição entre descrição, “O essencial” e “O que observar”. A Skill Editorial também determina evitar redundância entre resumo, indicadores, comparativos, fichas e painéis, além de definir a ordem das subseções por tipo de entidade.

Entretanto, os contratos consultados não proíbem de modo explícito uma lista-resumo imediatamente antes das fichas que ela apenas anuncia. Os testes `test_entity_subsection_contracts.py` verificam títulos e ordem interna dos cards, mas não verificam redundância ou conteúdo introdutório entre o título da seção e a primeira ficha. Portanto, a causa não está no HTML do ExperienceCard: está na ausência de uma regra editorial e de uma validação para a composição da seção.

### 13.4 Regra candidata para o contrato editorial

Registrar para avaliação na consolidação dos contratos:

1. **Não inserir uma lista introdutória que enumere, resuma ou anuncie ExperienceCards apresentados logo abaixo.** A própria sequência de cards já cumpre a função de catálogo visual.
2. **Iniciar a seção com os agrupamentos necessários** (cidade, bairro, região ou conjunto patrimonial), sem parágrafo ou lista que repita títulos, descrições ou prioridades dos cards.
3. **Manter orientação urbana somente quando acrescentar valor próprio**, como explicar uma área sem ficha individual, um percurso livre, uma relação espacial ou uma experiência difusa que não se beneficie de um card. O texto deve ser conciso e não funcionar como legenda genérica.
4. **Registrar opcionalidade no local responsável pela decisão:** prioridade do card, alternativa do roteiro ou programação diária. Não repetir “opcional” em uma lista de abertura e novamente na ficha.
5. **Não eliminar informação útil por aplicação mecânica da regra.** Se um agrupamento não tiver card próprio, verificar se a orientação é necessária para compreender a cidade ou a experiência antes de removê-la.

### 13.5 Consequências para dados, componentes e testes

- O ExperienceCard não deve receber uma nova camada de descrição externa apenas para organizar cards; agrupamentos e relações devem ser responsabilidade da seção/painel.
- O futuro modelo deve distinguir uma atração com ficha própria de uma experiência urbana difusa, de um agrupamento geográfico e de uma simples referência de roteiro.
- Criar teste editorial que detecte listas introdutórias com expressões como “ficha individual abaixo” ou itens que repetem os títulos dos cards seguintes. O teste deve validar o padrão sem proibir texto contextual legítimo.
- Incluir ao menos dois fixtures: seção composta somente por cards; seção com orientação urbana breve e cards. Ambos devem ser válidos.
- Comparar Marrakech e Cairo/Gizé na matriz de publicação para garantir que a hierarquia seja consistente entre cidades, sem impor que todas tenham a mesma quantidade ou tipo de atração.

O exemplo de Marrakech fica registrado como **inconsistência de apresentação a corrigir após aprovação do contrato**, não como autorização para editar o roteiro nesta etapa.
