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

## 14. Rastreabilidade de agrupamentos, dias e deslocamentos

### 14.1 Autoridade normativa preservada nesta análise

Esta seção é um inventário descritivo da implementação existente. Ela não substitui, flexibiliza nem reinterpreta as regras já aprovadas no Contrato Editorial, nas Skills e nas decisões do projeto.

Permanecem como restrições obrigatórias para qualquer modelo ou migração:

- Todas as viagens começam e terminam em Recife (REC), respeitando o limite de 30 dias porta a porta, incluindo voos, conexões e deslocamentos.
- Cidade-base, circuito itinerante, agrupamento regional, bate-volta, parada de passagem e conexão são entidades/funções distintas. Não converter uma na outra por conveniência técnica.
- Cidade-base pressupõe pernoite e função real de apoio a visitas; bate-volta pertence à base de origem; circuito é percurso sucessivo sem base única; agrupamento regional não deve simular uma base inexistente.
- A rota deve ser contínua quando viável, sem repetição desnecessária de cidades; exceções precisam de justificativa operacional.
- Deslocamentos e excursões devem ser avaliados por duração porta a porta, custo, conforto, frequência, conexão e risco; bate-voltas não devem exceder três horas por sentido sem avaliar pernoite.
- Informação confirmada, estimada, sugerida, alternativa, pendente e histórica permanece distinguível. Nunca promover hipótese a decisão, sugestão a reserva ou status incerto a confirmação.
- Preservar conteúdo, fontes, datas, valores, moeda, créditos, licenças, ressalvas, alertas, acessibilidade, segurança e condições operacionais. Concisão e normalização não autorizam perda de informação.
- O Contrato Editorial é a autoridade normativa universal; Egito e Marrocos são pilotos de validação, não modelos exclusivos.
- Testes devem validar o contrato vigente, incluindo fixtures sintéticas, e não congelar headings, estruturas ou redações superadas. Classificar falhas como defeito de conteúdo, implementação, teste obsoleto ou ambiguidade contratual antes de corrigir.
- A fase atual é de definições arquiteturais. Jekyll/Liquid continua ativo; Astro só será implementado após aprovação da arquitetura. Não escolher agora diretórios ou formato final de armazenamento.

### 14.2 days: estrutura e consumo

Nos dois pilotos, days é uma lista ordenada e a principal fonte do cronograma diário apresentado pelo include trip/daily-timeline.html.

Campos observados:
- day: número sequencial.
- date: data de calendário opcional; presente em Egito e ausente em Marrocos.
- base: nome textual da cidade-base, circuito ou estado de trânsito.
- kind: classificação textual do dia (chegada, visita, deslocamento, circuito etc.).
- title e summary: título e síntese narrativa do dia.
- periods[]: divisão intradiária opcional, com label e text.
- transport e transport_icon: indicação resumida do meio/logística.
- overnight e night: local e posição da noite, quando aplicáveis.
- note: ressalva ou condição operacional.

O renderer atual usa day, base, kind, title, summary, date, night, overnight, periods, transport, transport_icon e note. Não há referência estável para a atração, visita, deslocamento ou agrupamento relacionado ao dia: a relação é expressa no texto.

Diferenças observadas:
- Egito registra datas de calendário em todos os dias apresentados; Marrocos usa numeração e não preenche date nesta estrutura.
- Ambos usam base como string, mas ela pode assumir “Em trânsito”, nome de cidade ou “Circuito Atlas–Saara”. O campo não é uma referência tipada a uma entidade.
- kind é texto livre e mistura categoria operacional e descrição editorial.
- periods aparece apenas quando há divisão útil de manhã/tarde; não é obrigatório.
- night é texto formatado (por exemplo, “1/5”), não quantidade numérica nem relação com uma entidade de hospedagem.
- Os textos de summary repetem parcialmente descrições e decisões que também aparecem em fichas, transfers ou seções locais; é necessário classificar cada repetição por sua função, não removê-la mecanicamente.

### 14.3 bases: cidades-base

Nos pilotos, bases[] contém:
- name: nome de exibição e chave de associação atual.
- icon e icon_label: identidade visual e texto alternativo.
- nights: número de noites.
- role: função da base no itinerário.
- arrival e arrival_icon: informação de chegada, preenchida em alguns casos.

O include trip/city-chapter.html procura a base por igualdade textual entre base.name e include.name; o número da base deriva da posição na lista. O mesmo nome também é usado em days[].base, no mapa e em outros campos de apresentação.

Consequências:
- Não há ID estável de base; renomear a forma de exibição pode quebrar associações.
- A posição determina numeração e pode ser usada indiretamente como identidade.
- nights e role estão duplicados, em parte, em facts, route_stages, days e cabeçalhos chamados manualmente.
- Cairo/Gizé e Cairo aparecem como bases distintas no Egito por funções diferentes (estadia inicial e noite de conexão); o indicador resume três bases principais. O modelo futuro deve preservar essa distinção de função sem forçar a fusão nem contar incorretamente as bases principais.
- Marrocos lista quatro bases; o circuito Atlas–Saara não é uma base e não deve entrar nessa coleção como cidade.

### 14.4 route_stages e circuit_stages: sequência geográfica e conteúdo do circuito

Marrocos mantém simultaneamente:
- bases[]: quatro cidades-base.
- route_stages[]: sequência pública de cinco etapas, alternando quatro cidades e o circuito itinerante.
- circuit_stages[]: cinco etapas detalhadas do circuito.

route_stages[] usa type (city ou circuit), name, nights ou duration, icon, icon_label, role, route e transfer_after (com icon, label, from, to, status).

circuit_stages[] usa day, title, metric, metric_note, description e overnight. O include trip/circuit-timeline.html apresenta a sequência e as condições resumidas de cada etapa.

O layout dá precedência a route_stages: quando existe, renderiza essa sequência e seus transfer_after; só usa bases[] com transfers[] no caminho alternativo. Portanto, em Marrocos, bases e parte de sua informação estão duplicadas em route_stages, e o array transfers não é a fonte dos conectores exibidos entre as etapas do circuito.

A duplicação não deve ser removida antes de definir a fonte canônica, mapear os consumidores e validar equivalência de conteúdo. A decisão de arquitetura deve manter a diferença semântica entre cidade-base e circuito, ainda que a sequência de navegação seja composta por ambos.

### 14.5 transfers: deslocamentos entre agrupamentos

O contrato atual é posicional e frágil:
- No modo sem route_stages, o layout usa transfers[i] para conectar bases[i] a bases[i+1].
- A relação entre origem e destino é inferida pela posição dos arrays, não declarada no próprio objeto.
- Em Egito, os objetos têm icon, icon_label, label, detail e status; o layout apresenta ícone, rótulo e status, mas não mostra detail.
- Em Marrocos, os objetos de transfers têm somente icon, icon_label, label e status; os conectores publicados são definidos por route_stages[].transfer_after, com from e to explícitos.
- A lista de transfers não é consumida como coleção independente em outros componentes encontrados nesta varredura; seu consumo direto ocorre no layout.

A modelagem futura precisa associar cada deslocamento explicitamente a origem e destino identificáveis, preservar alternativas, modo, duração, custo, frequência, conforto, estado, conexão e riscos quando pesquisados, e permitir que a logística detalhada permaneça junto à excursão ou etapa de origem quando essa for a regra editorial. Não reduzir a logística a um conector decorativo.

### 14.6 day_trip_summaries: resumo e ficha de detalhe

Nos pilotos, cada item contém origin, destination, title, period, status, summary e detail_url. O resumo é apresentado pelo trip/day-trip-overview.html no bloco do mapa global; a ficha detalhada continua no painel da cidade-base e o vínculo é uma âncora textual.

Isso já respeita o princípio editorial de uma camada panorâmica que não substitui a ficha logística da base. Porém, detail_url é uma relação frágil baseada em URL/âncora e não em ID de entidade. O modelo futuro deverá preservar a associação entre resumo e ficha, assim como a origem, a classificação (bate-volta, excursão longa, extensão opcional ou sugestão) e o estado da decisão.

### 14.7 Mapa de dependências observado

| Estrutura | Consumidor direto | Relação atual |
|---|---|---|
| days | trip/daily-timeline.html, chamado no corpo dos dois roteiros | Lista ordenada; relações internas em texto |
| bases | _layouts/trip.html, trip/city-chapter.html, navegação/tabs | Nome textual e posição |
| route_stages | _layouts/trip.html | Sequência tipada por string; precede bases no layout |
| circuit_stages | trip/circuit-timeline.html, chamado no painel do circuito | Lista ordenada por dia |
| transfers | _layouts/trip.html | Associação posicional entre bases adjacentes, apenas quando não há route_stages |
| route_stages[].transfer_after | _layouts/trip.html | Associação explícita por nomes de origem/destino |
| day_trip_summaries | _layouts/trip.html, trip/day-trip-overview.html | URL/âncora para ficha no painel de origem |
| map | _layouts/trip.html, trip/map.html | Condição externa que envolve a apresentação global de mapa, sequência, bases e bate-voltas |

### 14.8 Riscos e decisões em aberto para o modelo canônico

1. **Identidade e rótulos:** criar IDs estáveis para viagem, agrupamento, cidade-base, circuito, etapa, dia, deslocamento, bate-volta e ficha; nome e título permanecem rótulos editáveis.
2. **Sequência:** declarar ordem por relação/posição explícita, sem usar número de dia, índice de array ou heading como identidade.
3. **Tipos:** tipar cidade-base, circuito, agrupamento regional, parada, trânsito/conexão e bate-volta, sem obrigar todos os roteiros a conter todas as entidades.
4. **Pernoite:** representar noites e local de pernoite como dado estruturado relacionado ao agrupamento/etapa, sem tratar night: "1/5" como chave.
5. **Datas:** permitir calendário conhecido, janela estimada ou ausência legítima de data, sem inferir data para Marrocos nem perder as datas de referência do Egito.
6. **Deslocamentos:** explicitar origem/destino e preservar opções e estados. Não fundir transporte entre cidades com transporte local ou logística de excursão.
7. **Conteúdo diário:** relacionar o dia a atrações, experiências e visitas por ID quando houver correspondência; manter narrativa e observações no Markdown enquanto não houver decisão de migração de conteúdo.
8. **Resumo/detalhe:** relacionar panorama de bate-volta à ficha completa por ID, mantendo a apresentação global curta e a logística na base de origem.
9. **Fonte única:** decidir quais campos são canônicos e quais são projeções derivadas (por exemplo, bases versus route_stages, facts, mapa e cabeçalhos). Não remover duplicações até haver paridade automatizada.
10. **Ausência e estado:** distinguir não aplicável, não pesquisado, não encontrado, opcional, sugerido, em avaliação, pendente e confirmado.
11. **Publicação independente:** mapa ausente não deve suprimir cidades-base, circuito ou bate-voltas; cada função editorial deve ter condição própria.
12. **Testes:** criar fixtures sintéticas para roteiro só com bases, só circuito, bases+circuito, agrupamento regional, retorno a uma base, deslocamento não confirmado, datas ausentes, bate-volta opcional e ausência de mapa.

Nenhuma dessas decisões de modelagem foi tomada nesta etapa. São requisitos e perguntas a resolver no desenho do Trip Data Model, subordinados às regras normativas já aprovadas.

## 15. Próxima varredura e controle de não regressão

Antes de avançar para uma proposta de schema:

- Completar o mapa de conteúdo estruturável escondido no corpo Markdown, incluindo voos, orçamento, atrações, hospedagem, restaurantes, segurança, documentos, contatos e fontes.
- Comparar automaticamente a fonte Markdown, o resultado de prepare_public_content.py e o DOM final, registrando o que é ocultado, transformado, duplicado ou perdido.
- Mapear os componentes e seus contratos de entrada/saída, variantes, estados vazios, acessibilidade e tokens consumidos.
- Cruzar cada achado com o Contrato Editorial e as Skills vigentes, marcando explicitamente “regra já aprovada”, “implementação divergente”, “lacuna de contrato” ou “decisão ainda aberta”.
- Não alterar a estrutura, redação, dados, custos, datas, rotas, status ou decisões dos roteiros durante o inventário.
- Não simplificar, apagar ou substituir regras normativas. Se for encontrada contradição, documentar os dois pontos de autoridade e propor resolução separada para aprovação.

## 16. Publicação: fonte Markdown, filtragem, Jekyll e DOM

### 16.1 Pipeline efetivamente executado

O workflow .github/workflows/publicar-pages.yml executa, nesta ordem:

1. checkout da branch/commit;
2. criação de _data/build.json com versão, SHA e metadados de build;
3. execução de scripts/prepare_public_content.py;
4. build do site por actions/jekyll-build-pages@v1;
5. execução de scripts/validate_trip_dom.py;
6. upload do artefato do GitHub Pages;
7. deploy somente na branch main, fora de pull_request, e quando o repositório é público.

O workflow .github/workflows/validar-visual-playwright.yml também executa a preparação seletiva e o build Jekyll antes dos testes responsivos. Portanto, o filtro de publicação é uma etapa real e compartilhada pelos fluxos de publicação e validação visual, não apenas uma ferramenta editorial manual.

O script altera os arquivos trips/*.md no checkout efêmero do runner, antes do build. Não há commit dessas transformações: a fonte do repositório permanece inalterada. O HTML do site é construído a partir da versão filtrada naquele ambiente.

### 16.2 Regra de filtragem e cobertura encontrada nos 16 roteiros

O script:
- percorre todos os arquivos .md em trips/;
- identifica apenas os que têm publication: "marked" no front matter;
- preserva integralmente o front matter;
- mantém somente o conteúdo entre pares PUBLIC:START e PUBLIC:END;
- remove os delimitadores;
- exige ao menos um bloco completo para qualquer roteiro marcado;
- rejeita blocos aninhados, fechamento sem abertura, abertura sem fechamento e delimitadores embutidos em linhas;
- aplica transformações editoriais de headings somente ao artefato filtrado.

Na branch analisada, a cobertura encontrada é:

| Roteiro | publication | Blocos públicos | Caracteres na fonte | Caracteres retidos nos blocos (aprox.) |
|---|---|---:|---:|---:|
| Egito | marked | 6 | 238.452 | 176.160 |
| Marrocos | marked | 3 | 179.724 | 134.159 |
| Adriático | ausente | 0 | 83.974 | não filtrado |
| Aurora boreal | ausente | 0 | 30.966 | não filtrado |
| Canadá | ausente | 0 | 74.128 | não filtrado |
| Chile | ausente | 0 | 2.918 | não filtrado |
| China | ausente | 0 | 116.077 | não filtrado |
| Coreia do Sul | ausente | 0 | 61.437 | não filtrado |
| Dolomitas e regiões associadas | ausente | 0 | 98.988 | não filtrado |
| França e Normandia | ausente | 0 | 8.246 | não filtrado |
| Japão | ausente | 0 | 107.659 | não filtrado |
| México e Yucatán | ausente | 0 | 3.176 | não filtrado |
| Patagônia | ausente | 0 | 2.603 | não filtrado |
| Peru | ausente | 0 | 2.531 | não filtrado |
| São Petersburgo e Moscou | ausente | 0 | 3.339 | não filtrado |
| Turquia | ausente | 0 | 20.304 | não filtrado |

Os 14 roteiros sem publication: "marked" também não têm layout: trip no front matter observado. Por isso, não se deve concluir apenas com este levantamento que seus corpos são publicados como páginas completas: o script os deixa intactos, mas a inclusão efetiva no site depende das regras de descoberta, dos layouts/defaults e dos links/canais de navegação. Esse ponto permanece como verificação específica do build e do DOM. O inventário não recomenda marcar ou filtrar esses documentos automaticamente: seus estados incluem ideias, avaliações e roteiros em planejamento, e publicação não pode ser inferida do fato de o arquivo existir.

**Atualização da verificação:** a execução de build descrita na seção 23 confirmou que os 14 arquivos geram páginas HTML e que seus corpos Markdown aparecem no DOM pelo layout geral, sem filtragem `PUBLIC`. Isso comprova a geração no artefato; não comprova que o deploy de produção correspondente ocorreu nem autoriza alterar o status editorial.

### 16.3 Transformações editoriais no artefato publicado

Depois da seleção dos blocos, prepare_editorial_headings aplica três transformações:
- remove numeração inicial de headings (por exemplo, "### 9. Atrações" torna-se "### Atrações");
- substitui o heading "Bloco C — Transformar em roteiro executável" por "Roteiro e logística";
- substitui "Bloco D — Preparar e controlar" por "Preparação e informações práticas".

As transformações não alteram o Markdown versionado. Ainda assim, criam duas representações da mesma fonte (original e artefato preparado), que precisam ser comparadas por conteúdo e semântica. A remoção de numeração pode produzir títulos repetidos ou âncoras diferentes; qualquer normalização de headings deve ser validada também contra links internos, navegação, sumário e referências cruzadas.

### 16.4 Diferença entre conteúdo-fonte, conteúdo selecionado e conteúdo renderizado

Há três camadas que não podem ser confundidas:

1. **Fonte integral:** front matter e corpo Markdown completo, incluindo pesquisa, memória de decisões, fontes e conteúdo interno.
2. **Artefato pré-Jekyll:** front matter mais blocos públicos selecionados e headings transformados; os blocos não públicos deixam de existir nesse artefato.
3. **DOM final:** HTML produzido pelo Jekyll a partir do artefato, do layout trip, dos includes, dos componentes Liquid, CSS e JavaScript. Pode apresentar conteúdo do front matter fora do corpo, transformar Markdown em elementos HTML, omitir campos não consumidos, acrescentar textos fixos, gerar links/IDs e controlar conteúdo por tabs/disclosures.

A preservação de texto na primeira camada não garante sua presença na terceira. Da mesma forma, um campo do front matter pode aparecer em um componente e não no corpo Markdown. A auditoria de paridade deve rastrear unidades semânticas, não comparar apenas contagens de caracteres.

### 16.5 Consumidores e limites do DOM atual

O layout _layouts/trip.html consome diretamente:
- hero: região, países, título, subtítulo, resumo e status;
- galeria: imagens, alt, legendas, créditos, fontes e licenças;
- facts e budget_note;
- visa_status;
- map, route_stages, bases, transfers e day_trip_summaries;
- content, produzido pelo Markdown filtrado;
- tabs.js, quando existem bases.

Os includes observados têm contratos distintos:
- trip-facts.html percorre uma ordem fixa de seis chaves e encaminha o item budget a financial-indicator.html; os demais vão a trip-fact.html. Fatos com outras chaves ou sem label/value não aparecem nesse componente.
- visa-card.html apresenta modalidade, custo, validade, documentos, estado, fonte, data de consulta e reconfirmação.
- map.html serializa page.map em data-map, oferece uma sequência textual de fallback e carrega Leaflet, OpenStreetMap e trip-map.js.
- day-trip-overview.html apresenta resumos e usa detail_url como link para a ficha completa.
- daily-timeline.html apresenta campos selecionados de days; campos não referenciados pelo include não aparecem nesse componente.
- circuit-timeline.html apresenta day, title, metric, metric_note, description e overnight.
- city-chapter.html resolve uma cidade por igualdade textual de name e deriva a numeração da posição de bases.
- visit-group-chapter.html encaminha circuito e cidade para o cabeçalho de capítulo, preservando apresentações distintas.
- international-flights.html percorre legs/options e apresenta rotas, duração, descrição, tag, detalhes e callout.

A presença de um campo em front matter não garante que ele seja renderizado. Cada propriedade precisa de um consumidor identificado ou de uma decisão editorial explícita para permanecer apenas como dado de fonte.

### 16.6 Achados de paridade e riscos concretos

1. **Condicionamento do mapa:** no layout atual, mapa, sequência de agrupamentos, conectores e resumo de bate-voltas estão dentro de if page.map. Se map estiver ausente, esses blocos também deixam de ser renderizados, mesmo que seus dados existam. É divergência da independência funcional exigida pelo Contrato Editorial.
2. **Indicadores:** trip-facts.html só reconhece seis chaves fixas e usa a ordem definida no include. Uma nova chave pode existir na fonte e não ser exibida; ausência de label/value também resulta em omissão silenciosa.
3. **Dados de transferência:** no caminho legado, o campo detail de transfers do Egito não é apresentado pelo layout; somente ícone, label e status são consumidos. A descrição operacional pode, portanto, precisar de outra unidade de conteúdo para chegar ao viajante.
4. **Âncoras:** day_trip_summaries.detail_url depende de ID HTML escrito em outra parte do Markdown. A integridade do vínculo só é garantida se o DOM final contiver o destino.
5. **Tabs e conteúdo oculto:** tabs.js oculta painéis não selecionados com hidden, mas permite ativação por hash e navegação por teclado. O teste precisa verificar que o conteúdo continua presente no DOM, acessível após ativação e com relações aria válidas; captura visual apenas do painel inicial não basta.
6. **Mapa interativo:** o fallback textual é removido apenas quando Leaflet inicializa e pontos válidos existem. Falha de rede, biblioteca ausente ou dados inválidos mantém o fallback. A sequência textual precisa continuar suficiente para compreensão básica.
7. **IDs globais:** componentes que geram IDs fixos (por exemplo, título do mapa, título do resumo de bate-voltas ou trip-map) podem colidir se houver mais de uma instância ou composição futura. IDs devem ser únicos por página e por instância.
8. **Validação de DOM:** validate_trip_dom.py declara explicitamente validar o roteiro-piloto do Egito. Há expectativas fixas para IDs de Cairo/Gizé, Aswan, Luxor e Cairo-conexão, quatro seções de cidade e títulos específicos de seções práticas. É uma validação de regressão do piloto, não uma validação universal dos 16 roteiros nem do contrato de dados.
9. **Cobertura dos workflows:** o workflow de publicação executa validate_trip_dom.py após o build; o workflow de validação documental executa testes Python e generate_dashboard.py --check, mas não executa o mesmo build/DOM. A suíte visual constrói o site e executa Playwright, porém seus cenários devem ser examinados separadamente para saber quais roteiros e estados cobrem.
10. **Seleção editorial:** apenas Egito e Marrocos usam atualmente a publicação seletiva por blocos. A razão editorial e o estado de publicação dos outros 14 arquivos precisam ser inventariados antes de qualquer mudança; não aplicar marcadores em massa nem inferir autorização de publicação.

### 16.7 Matriz obrigatória para auditoria de paridade

Para cada unidade semântica, registrar uma linha com:
- ID temporário do inventário e referência exata na fonte (arquivo, heading, âncora ou campo);
- texto/dado original e estado da informação;
- marcador PUBLIC que a contém, ou indicação de que está fora dos blocos públicos;
- transformação aplicada antes do Jekyll;
- campo/variável Liquid e include/componente consumidor;
- destino no DOM (seletor, heading, ID, atributo ou texto);
- estado final: renderizado, transformado, oculto em tab/disclosure, omitido por condição, sem consumidor ou ainda não verificado;
- justificativa normativa para qualquer omissão;
- teste automatizado que demonstra a preservação.

Não usar igualdade literal de texto como única prova: componentes podem condensar, rotular ou organizar o conteúdo. A prova deve demonstrar que a função, a informação necessária, a precisão, a fonte e o estado decisório foram preservados.

### 16.8 Próximas verificações antes de propor migração

- Executar o pipeline real em ambiente controlado e capturar os artefatos intermediários e o DOM dos dois pilotos.
- Construir a matriz de paridade de Egito e Marrocos, incluindo front matter, blocos públicos, headings, links, tabs, disclosures, indicadores, imagens, mapas e conteúdo de cartões.
- Verificação do build dos 14 documentos sem layout: trip e sem publication: marked concluída; conferir a seção 23. A decisão editorial de manter, filtrar ou retirar essas páginas continua pendente e exige aprovação.
- Expandir a validação DOM por contratos e fixtures sintéticas independentes dos nomes e headings dos pilotos.
- Identificar IDs fixos, âncoras, condições de renderização e dependências externas.
- Mapear o conteúdo de cada componente até os tokens e variantes do Design System; não tratar classes CSS ou snapshots como prova suficiente do contrato visual.
- Manter Jekyll/Liquid e os scripts atuais durante o inventário. Nenhum script, filtro, componente ou conteúdo deve ser removido nesta fase.


## 17. Execução real do pipeline e inspeção do artefato Jekyll

**Execução auditada:** GitHub Actions, commit `b0266ad161636a75d2d4e8cb1c9dc4a54d5dd35d090aaee4c7faf4d33d186f63`, branch `issue-323-contrato-editorial-universal`, em 21/12/2026.  
**Escopo:** pipeline de publicação Jekyll, artefato `github-pages` e inspeção do HTML final de Egito e Marrocos. Nenhum arquivo do site ou roteiro foi alterado durante a auditoria.

### 17.1 Resultado do pipeline real

A execução `Publicar GitHub Pages` (run `50887705311`) concluiu com sucesso o job **Construir site Jekyll**. Os passos de preparação de conteúdo, build Jekyll, validação DOM do Egito e upload do artefato foram concluídos. O job **Publicar site** foi ignorado, conforme esperado para execução originada de pull request; portanto, não houve deploy em produção.

O log confirma:
- imagem `ghcr.io/actions/jekyll-build-pages:v1.0.13`;
- GitHub Pages `github-pages v232`;
- Jekyll `3.10.0`;
- tema Minima `2.5.1`;
- `prepare_public_content.py` selecionou Egito e Marrocos;
- Egito: 6 blocos públicos; 238.416 caracteres na fonte processada e 194.516 no artefato pré-Jekyll;
- Marrocos: 3 blocos públicos; 179.679 caracteres na fonte processada e 159.156 no artefato pré-Jekyll;
- a validação DOM existente do Egito passou.

As contagens diferem ligeiramente das métricas históricas da seção 2 porque esta auditoria usa o conteúdo efetivamente executado no commit indicado. As contagens do log são a referência desta execução.

### 17.2 Artefato e inspeção do DOM final

O artefato `github-pages` foi baixado e inspecionado localmente. Foram encontrados `trips/egito/index.html` e `trips/marrocos/index.html`.

| Verificação | Egito | Marrocos |
|---|---:|---:|
| Página HTML gerada | Sim | Sim |
| `main` | 1 | 1 |
| `article.trip-page` | 1 | 1 |
| `.trip-content` | 1 | 1 |
| `.trip-timeline` | 1 | 1 |
| `[data-tabs]` | 1 | 1 |
| `[data-tab-panel]` | 3 | 5 |
| `.day-trip-overview` | 1 | 1 |
| `.trip-facts` | 1 | 1 |
| `.financial-indicator` | 1 | 1 |
| Marcadores PUBLIC no DOM | 0 | 0 |
| IDs duplicados | 0 | 0 |

A inspeção confirma que ambos os documentos geram página, linha do tempo, navegação por abas, visão geral de bate-voltas e indicadores no DOM final. O número de painéis é diferente e coerente com as estruturas renderizadas de cada piloto; não deve ser convertido em regra universal.

### 17.3 Paridade dos títulos e conteúdo filtrado

- **Egito:** o texto `Roteiro por cidade-base` não aparece no HTML final. A ausência é compatível com a evidência já registrada na seção 3.2: o heading está fora dos blocos PUBLIC e é descartado pelo filtro. O DOM, contudo, contém os capítulos Cairo/Gizé, Aswan, Luxor e Cairo — conexão final, além da visão geral de bate-voltas.
- **Marrocos:** `Cidades-base e circuito` aparece no HTML final, com capítulos de Marrakech, Atlas–Saara, Fez, Meknes/Volubilis, Rabat e Casablanca.
- Ambos os documentos apresentam `Planejamento da viagem`, `Orçamento` e `Preparação e informações práticas` no DOM.
- Não há delimitadores PUBLIC residuais no HTML final.
- Os IDs do HTML final inspecionado não apresentaram duplicidade.

A inspeção confirma a divergência observada, mas não autoriza concluir que todo conteúdo necessário esteja preservado. A verificação semântica completa exige a matriz unidade a unidade (fonte integral → seleção PUBLIC → transformação → consumidor → DOM), incluindo texto, dados, evidências, créditos, estados, links, disclosures e elementos de mídia.

### 17.4 Limites da validação automatizada existente

O passo `Validar DOM e capítulos do Egito` passou, mas o código de `scripts/validate_trip_dom.py` procura explicitamente a página com `cairo-gize-title` e valida IDs, capítulos, ordem de headings, VisitCards, transporte, abas, cards e contatos do Egito. Portanto:
- o sucesso demonstra conformidade com as expectativas codificadas para o piloto Egito;
- não demonstra validação equivalente do DOM de Marrocos;
- não demonstra cobertura universal dos 16 roteiros;
- não substitui a matriz de paridade de fonte para DOM.

A execução visual Playwright associada ao mesmo commit (run `50887705326`) também terminou com sucesso e publicou o artefato `playwright-visual-324`. Esse resultado é evidência de aprovação dos testes visuais automatizados configurados, não de revisão editorial ou semântica integral.

### 17.5 Outros resultados de CI no mesmo commit

- `Testes dos roteiros e do painel` (run `50887705325`): sucesso. Os passos de testes automatizados, fiscalização de Design Tokens nas alterações, inventário legado de declarações visuais e validação dos 16 roteiros concluíram.
- `Skills governance` (run `50887705329`): falha. O gate exige seções e evidências específicas no corpo da PR (skills consultadas com versão e SHA da main, matriz de autoridade, critérios observáveis, testes e comandos). O corpo atual não satisfaz esse formato. A falha é de evidência documental do gate; não indica falha do build Jekyll ou dos testes dos roteiros.

### 17.6 Conclusão e continuidade

**Confirmado:** o pipeline real executa a filtragem dos dois pilotos, constrói o site, valida o DOM do Egito e produz artefato Pages; os dois HTMLs estão presentes e apresentam as estruturas principais observadas acima.

**Ainda não demonstrado:** paridade semântica integral de cada unidade da fonte com o DOM, validação DOM equivalente de Marrocos, destino/publicação efetiva dos outros 14 roteiros e cobertura universal dos componentes e estados editoriais.

**Próximas atividades, sem alteração de roteiros ou migração tecnológica:**
1. Construir a matriz de paridade detalhada para Egito e Marrocos usando o artefato e as fontes do mesmo commit.
2. Conferir headings e âncoras após as transformações, além de links internos, imagens, créditos, licenças, disclosures e conteúdo em abas.
3. Verificar os 14 roteiros restantes no artefato Pages e documentar se são páginas geradas, excluídas ou acessíveis por navegação.
4. Separar os critérios universais dos testes específicos do Egito e desenhar fixtures independentes dos dois pilotos.
5. Tratar a falha do gate de Skills como pendência de evidência da PR, sem alterar contratos ou roteiros para satisfazer artificialmente o teste.

Esta etapa não aprova schema, diretórios, formato de dados nem início da migração Astro. Jekyll/Liquid permanece o pipeline vigente até decisão posterior.


## 18. Matriz de paridade semântica — Egito e Marrocos (versão 1)

**Referência:** build do commit b0266ad161636a75d2d4e8cb1c9dc4a54d5dd35d090aaee4c7faf4d33d186f63. Fontes: trips/egito.md (SHA 12143b82bdb2e19b0f3a3deeee66188ba006f28c3e1a37fa44f84d470df331bb) e trips/marrocos.md (SHA d78d03926ec9ead496ecaec9aa4756560dd81ec29ce98bf2e1bf71c94d826b6d). Destino: HTML do artefato github-pages da execução 50887705311.

### 18.1 Legenda de estado

- **Preservado:** a informação chega ao DOM com a função esperada.
- **Transformado:** chega por template, componente, normalização ou estrutura diferente da fonte.
- **Oculto:** está no DOM, mas dentro de aba, disclosure ou painel não selecionado.
- **Omitido intencionalmente:** está fora dos blocos PUBLIC e é excluído pelo filtro.
- **Condicionado:** depende de campo ou condição específica.
- **Não demonstrado:** a execução não prova correspondência ou preservação integral.

### 18.2 Matriz de publicação e hierarquia editorial

| Unidade semântica | Fonte Egito | DOM Egito | Fonte Marrocos | DOM Marrocos | Estado/evidência |
|---|---|---|---|---|---|
| Visão geral da viagem | H2 fora de PUBLIC | Ausente | H2 dentro de PUBLIC | H2 “Visão geral da viagem” | Egito: omitido pelo filtro. Marrocos: preservado. A diferença decorre da posição dos marcadores, não apenas do título. |
| Época recomendada | Conteúdo sazonal na visão geral privada e metadado season | Sem seção pública equivalente | H3 dentro de PUBLIC | H3 “Época recomendada” | Egito: não demonstrado como seção pública. Marrocos: preservado. Metadado sazonal não substitui automaticamente conteúdo editorial. |
| Agrupamentos geográficos | H2 “Roteiro por cidade-base” fora de PUBLIC | Heading ausente; sequência gerada pelo layout | H2 “Cidades-base e circuito” dentro de PUBLIC | Heading presente | Egito: heading omitido, dados estruturados aparecem. Marrocos: heading e dados aparecem. |
| Capítulos de cidades-base | Subtítulos e conteúdo dentro de PUBLIC | Cairo/Gizé, Aswan, Luxor e Cairo — conexão final | Conteúdo dentro de PUBLIC | Marrakech, Fez, Rabat e Casablanca | Transformado em capítulos e cabeçalhos por includes. |
| Circuito itinerante | Não integra o agrupamento principal | Sem circuito Atlas–Saara | Atlas–Saara em route_stages e conteúdo | Capítulo Atlas–Saara e etapa de circuito | Marrocos: transformado. Circuito não é cidade-base e deve manter tipo próprio. |
| Bate-voltas | Resumos estruturados e fichas públicas | Saqqara/Mênfis, Abu Simbel e Dendera | Resumos estruturados e conteúdo de Meknes/Volubilis | Meknes e Volubilis no resumo e ficha no capítulo Fez | Transformado. Resumo e ficha são representações relacionadas, não duplicação automática. |
| Planejamento da viagem | H2 dentro de PUBLIC | H2 correspondente | H2 dentro de PUBLIC | H2 correspondente | Preservado por Markdown e renderização Jekyll. |
| Linha do tempo diária | H3/H4 PUBLIC e days[] | Timeline com dias, base, períodos, transporte e pernoite | H3/H4 PUBLIC e days[] | Timeline com dias e etapas | Transformado. daily-timeline seleciona campos; não prova consumo de todos os atributos de days[]. |
| Mapas | H3 “Mapas” e map no front matter | Heading, mapa interativo e fallback | H3 “Mapas” e map no front matter | Heading, mapa interativo e fallback | Condicionado. O bloco externo inteiro depende de page.map. |
| Transportes e voos | H3/H4 PUBLIC, international_flights e transfers | Comparação de voos e deslocamentos | Estrutura equivalente | Comparação de voos e conectores | Transformado. Nem todos os campos de transporte têm consumidor comprovado. |
| Orçamento | H2 PUBLIC; orçamento detalhado/memória de cálculo privados | Orçamento e comparativo sazonal públicos | H2 PUBLIC; memória de cálculo privada | Orçamento, comparativo e pontos pendentes | Parte pública preservada; memória interna omitida intencionalmente. |
| Preparação e informações práticas | H2 PUBLIC | H2 correspondente | H2 PUBLIC | H2 correspondente | Preservado. |
| Segurança, contatos e fontes | Conteúdo PUBLIC | Seções, contatos, fontes e reconfirmações | Conteúdo PUBLIC | Seções, fontes e pendências | Preservado estruturalmente; fontes e contatos ainda exigem auditoria item a item. |
| Histórico e decisões internas | Fora de PUBLIC | Ausente | Fora de PUBLIC | Ausente | Omitido intencionalmente; deve permanecer preservado na fonte integral. |

### 18.3 Matriz de dados estruturados e consumidores

| Dado/fonte | Consumidor observado | Representação no DOM | Estado | Limitação |
|---|---|---|---|---|
| editorial_title, editorial_subtitle, editorial_summary, status_label | _layouts/trip.html | Hero, título, subtítulo, resumo e status | Transformado/condicionado | Validar fallback para page.title e não confundir summary com editorial_summary. |
| gallery[] | _layouts/trip.html | Figure com imagem, alt, legenda, crédito e link de origem/licença | Transformado | Cinco itens de galeria por piloto; cada URL, crédito e licença precisa de conferência individual. |
| facts[] | trip-facts.html | Cinco .trip-fact e um .financial-indicator por piloto | Condicionado | Somente seis chaves fixas e ordem fixa; chaves adicionais ou itens sem label/value não aparecem. |
| budget_note | trip-facts.html | Nota abaixo dos indicadores | Condicionado | Confirmar ausência de repetição com ressalvas da seção de orçamento. |
| visa_status | visa-card.html | Estado, modalidade, custo, validade, documentos, fonte, consulta e reconfirmação | Transformado | Template usa rótulos fixos e propriedades específicas; verificar preenchimento e coerência entre status e status_state. |
| map | layout, map.html e trip-map.js | Mapa, fallback e sequência | Condicionado/transformado | ID fixo trip-map e condição externa podem limitar instâncias e ocultar outros blocos quando map falta. |
| route_stages[] | layout | Cartões de etapas e conectores | Condicionado/transformado | Tem precedência sobre bases[]; tipo circuit muda a apresentação. |
| bases[] | layout e city-chapter.html | Sequência, noites, função e cabeçalho de capítulo | Transformado | Associação por igualdade textual de name e posição; identidade frágil. |
| transfers[] | layout | Conectores entre bases no caminho baseado em bases[] | Parcial | label, icon e status aparecem; detail não é consumido. route_stages usa transfer_after com outro conjunto de campos. |
| day_trip_summaries[] | day-trip-overview.html | Origem, destino, período, título, resumo, status e link | Transformado | detail_url depende de URL/âncora manual, não de relação tipada estável. |
| days[] | daily-timeline.html | Dia, base, tipo, título, resumo, períodos, transporte, nota e pernoite | Transformado | Include não consome necessariamente todos os campos de cada dia. |
| circuit_stages[] | circuit-timeline.html quando chamado no conteúdo | Etapas, métrica, descrição e pernoite | Não demonstrado como consumidor universal | Verificar chamadas e evitar duplicação semântica com route_stages[]. |
| international_flights | international-flights.html | Legs, opções, rota, duração, descrição, tags, detalhes e callout | Transformado | Propriedades sem referência explícita no include não chegam ao DOM. |
| Conteúdo de cards em Markdown/Liquid | visit-card, experience-card, food-card, restaurant-card e stay-card | Cards, indicadores, chips, imagens e disclosures | Transformado/oculto | Slots condicionais e limites de detalhes podem deixar propriedades sem saída; confrontar cada chamada com o contrato do componente. |

### 18.4 Contagem observada de componentes no DOM

Contagens do HTML deste commit; não são metas nem critérios universais.

| Componente/seletor | Egito | Marrocos | Leitura |
|---|---:|---:|---|
| .visit-card | 4 | 1 | Fichas logísticas de visitas |
| .experience-card | 9 | 17 | Fichas de experiências/atrações |
| .food-card | 6 | 2 | Fichas gastronômicas |
| .restaurant-card | 3 | 1 | Estabelecimentos |
| .stay-card | 10 | 0 | Egito tem shortlist; Marrocos não gera cartões de hospedagem neste build |
| .trip-fact | 5 | 5 | Indicadores informativos |
| .financial-indicator | 1 | 1 | Indicador financeiro |
| .trip-gallery__item | 5 | 5 | Galeria de abertura |
| .trip-map | 1 | 1 | Mapa |
| .trip-base | 4 | 5 | Sequência de bases/etapas; Marrocos inclui circuito |
| .trip-transfer | 3 | 2 | Conectores |
| .day-trip-overview | 1 | 1 | Visão global de bate-voltas |
| [data-tab-panel] | 3 | 5 | Painéis por agrupamento |

O seletor .day-trip-overview__item não existe no HTML; os cartões usam .day-trip-overview__card. Novos testes devem usar seletores verificados no DOM real.

### 18.5 Âncoras, imagens, abas e disclosures

| Verificação | Egito | Marrocos | Resultado |
|---|---:|---:|---|
| IDs HTML | 89 | 93 | Sem duplicidade observada |
| Links locais com fragmento | 3 | 2 | Todos os fragmentos testados encontram ID correspondente |
| details | 35 | 25 | Conteúdo pode iniciar recolhido |
| Painéis de abas | 3 | 5 | Conteúdo está no DOM; visibilidade, ARIA e teclado exigem teste de interação |
| Imagens na região principal | 329 | 220 | Incluem fotos, placeholders e ícones SVG |
| Itens da galeria de abertura | 5 | 5 | Presente nos dois pilotos |

A contagem bruta de imagens sem alt não é indicador válido de falha: foram identificados numerosos SVGs decorativos. Os templates de fotos de atrações, pratos, restaurantes, hospedagens e galeria definem texto alternativo ou alt vazio para placeholders decorativos. A auditoria de acessibilidade deve classificar imagem informativa versus decorativa.

### 18.6 Lacunas concretas

1. **Assimetria de publicação:** Egito exclui visão geral e heading de cidades-base; Marrocos publica ambos. O contrato deve declarar quais unidades são obrigatórias no site e onde são fornecidas.
2. **Vocabulário fechado de indicadores:** trip-facts.html só renderiza seis chaves e em ordem fixa. Outras chaves podem ficar sem saída e sem alerta.
3. **Campos de transferência não consumidos:** transfers.detail não aparece no conector de bases. Identificar se há informação necessária antes de decidir seu destino.
4. **Resumo/ficha sem relação tipada:** link manual por âncora não garante identidade compartilhada.
5. **Marrocos sem cartões de hospedagem:** fonte pública descreve critérios, bairros e pendências, mas não gera .stay-card. Isso pode refletir ausência legítima de shortlist, que deve permanecer explícita.
6. **Conteúdo interno excluído:** memórias de cálculo, históricos e partes de análise ficam fora de PUBLIC. Ausência no DOM é esperada; preservação na fonte é requisito.
7. **Abas/disclosures:** conteúdo recolhido permanece no DOM. Testar estado inicial, teclado, hash, ARIA e abertura.
8. **Identidade:** ausência de IDs duplicados não resolve dependência de nomes, posições e âncoras manuais.
9. **Slots opcionais:** templates têm limites e propriedades condicionais; é preciso cruzar cada chamada e argumento.
10. **Mapa como condição externa:** ausência de map pode ocultar sequência, bases e resumos que têm semântica independente.

### 18.7 Limites e trabalho restante

Esta versão é uma matriz por unidades semânticas e famílias de componentes, não auditoria linha a linha de cada propriedade YAML, chamada Liquid ou parágrafo Markdown. Não afirma que todos os textos, valores, fontes, créditos, ressalvas, estados e links estejam integralmente preservados.

Para fechar a paridade:
- inventariar cada chamada de card e seus argumentos;
- cruzar cada propriedade do front matter com todos os consumidores e identificar propriedades sem consumidor;
- comparar links e imagens da fonte com destino final, status HTTP, crédito e licença;
- testar cada aba/disclosure por interação e acessibilidade;
- classificar cada trecho fora de PUBLIC como conteúdo interno, duplicação, pendência ou conteúdo que deveria ser público;
- definir unidades obrigatórias da visão geral e do planejamento;
- criar fixtures sintéticas para ausência legítima de mapa, cidade-base, circuito, bate-volta, múltiplos grupos e conteúdo opcional.

Nenhuma decisão de viagem foi modificada. Nenhum conteúdo foi movido entre blocos PUBLIC/privados. Nenhum componente, script, workflow ou schema foi alterado. Esta matriz subsidia a definição dos contratos e do Trip Data Model; não autoriza migração Astro.


---

## 19. Inventário de chamadas de cards e argumentos — rodada 1

> **Nota de atualização:** esta seção e a seção 20 registram a fotografia anterior às migrações semânticas dos componentes. Os achados descrevem a implementação e o DOM daquele estado histórico; não devem ser lidos como diagnóstico atual da `main`. A situação pós-PRs #325, #327, #328, #330 e #331 está revalidada na seção 21. As evidências históricas foram preservadas para rastreabilidade.

**Escopo verificado:** leitura das 16 fontes em `trips/*.md` na branch `issue-323-contrato-editorial-universal`, cruzada com os templates Liquid chamados. A varredura encontrou 53 chamadas das cinco famílias abaixo, concentradas em Egito e Marrocos. Os outros 14 arquivos não apresentaram chamadas dessas cinco famílias nesta varredura. Isso não significa ausência de conteúdo editorial ou de outros componentes nesses roteiros.

### 19.1 Contagem e localização das chamadas

| Componente | Egito | Marrocos | Total |
|---|---:|---:|---:|
| `experience-card` | 9 | 17 | 26 |
| `visit-card` | 4 | 1 | 5 |
| `food-card` | 6 | 2 | 8 |
| `restaurant-card` | 3 | 1 | 4 |
| `stay-card` | 10 | 0 | 10 |
| **Total** | **32** | **21** | **53** |

Localização por arquivo: Egito — `trips/egito.md`, chamadas entre as linhas 572–2001; Marrocos — `trips/marrocos.md`, chamadas entre as linhas 584–1876. As linhas são referências desta versão da branch e devem ser recalculadas após qualquer edição dos roteiros.

### 19.2 Contratos observados por família

#### ExperienceCard — 26 chamadas

**Argumentos efetivamente encontrados:** `heading_level`, `title`, `priority`, `image`, `image_alt`, `image_caption`, `intro`, `essential`, `action_url`, `action_label`, `stat1…stat5` (label, icon, value e note) e `detail1…detail6` (title/content). O template também admite `gallery` e percorre até oito slots de detalhe.

**Consumo observado:**
- título e prioridade são renderizados; prioridades reconhecidas: `must-see`, `recommended`, demais valores caem no rótulo Complementar;
- galeria tem precedência sobre imagem única; imagem única usa `image_alt` ou o título como fallback;
- `image_caption` é renderizado como conteúdo HTML; não é tratado como texto Markdown;
- `intro` e `essential` são convertidos por `markdownify`;
- ação externa depende de `action_url`; `action_label` sozinho não gera link;
- indicadores só aparecem quando o rótulo coincide exatamente com a lista fechada e o valor existe;
- detalhes são renderizados em disclosure, por pares title/content, até o slot 8.

**Lista fechada de rótulos de indicadores:** Duração estimada; Funcionamento; Quando visitar; Ingresso; Ingresso/custo; Esforço físico.

**Achado concreto:** há uma chamada em Marrocos (`trips/marrocos.md:1417`) com `stat1_label="Acesso"` e valor preenchido. O template não reconhece esse rótulo: o valor não aparece como indicador. A contagem das chamadas mostrou 26 ocorrências de Duração estimada, 21 de Funcionamento, 15 de Ingresso, 9 de Esforço físico, 4 de Quando visitar e 1 de Acesso. Portanto, o campo não está vazio: é excluído pela taxonomia fechada do consumidor.

**Risco adicional:** `has_stats` é ativado pela existência de qualquer `statN_value`, mas a saída depende de rótulo reconhecido. Um rótulo não reconhecido pode deixar o contêiner de indicadores sem indicador correspondente. Não converter automaticamente “Acesso” em outro rótulo sem decisão editorial: é necessário definir se será um indicador universal, conteúdo detalhado ou campo específico.

#### VisitCard — 5 chamadas

**Argumentos encontrados:** `id`, `eyebrow`, `badge`, `title`, `description`, `route`, `stat1…stat4` (label, icon, value e, quando fornecido, note), `summary`, `transport_content` e `detail1_title/detail1_content`.

**Consumo observado:**
- `id`, `eyebrow`, `badge`, `title`, `description` e `route` são encaminhados a `components/chapter-header.html` com `variant="visit"`;
- o cabeçalho de visita apresenta eyebrow, badge, título, descrição e rota;
- o template percorre cinco slots de indicadores e só renderiza quando label e value existem;
- `summary` é convertido por `markdownify`;
- `transport_content` é inserido como HTML, sem conversão Markdown;
- os detalhes percorrem até oito slots, mas cada seção exige simultaneamente título e conteúdo.

**Achado:** as cinco chamadas fornecem apenas o slot de detalhe 1. Não foi detectado par título/conteúdo incompleto nessas chamadas. A capacidade de oito slots é limite técnico do template, não recomendação para preencher todos.

#### FoodCard — 8 chamadas

**Argumentos encontrados nas chamadas:** `type`, `heading_level`, `title`, `eyebrow`, `tag`, `tag_style`, `priority`, `image`, `image_alt`, `image_caption_html`, `lead`, `fact1…fact3` (icon, label e value), `detail1…detail2` (title/content), `where_title/where_content`, `caution_label` e `caution`. A varredura inicial confundiu atributos HTML em strings de crédito/conteúdo com argumentos; `href`, `target`, `rel` e `links_html` não são argumentos das chamadas atuais.

**Consumo observado:**
- o template apresenta título, eyebrow, tag, lead, imagem/fallback e crédito;
- os três pares fact são transformados em chips;
- detalhes 1 e 2 e o bloco “onde encontrar” ficam dentro de disclosure;
- `links_html` é inserido como HTML dentro do disclosure;
- `caution` gera alerta warning, se houver conteúdo;
- `heading_level` define o heading; apenas os níveis 4 e 5 ajustam o elemento dos títulos internos.

**Argumento efetivamente fornecido sem consumidor:** `type` (valor `dish` nas oito chamadas). O template ignora esse valor e fixa a classe `food-card food-card--dish`; portanto, o DOM atual continua correto para os oito usos, mas o argumento é redundante e não parametriza o componente. `image_caption_html` é consumido.

#### RestaurantCard — 4 chamadas

**Argumentos encontrados nas chamadas:** `heading_level`, `title`, `eyebrow`, `tag`, `tag_style`, `image`, `image_alt`, `image_caption_html`, `lead`, `fact1…fact2`, `official_url`, `menu_url`, `detail1…detail6`, `where_title/where_content`, `contact_title/contact_content`, `sources_content`, `caution_label` e `caution`. `href/target/rel` e `links_html` não são argumentos das chamadas atuais; foram falsos positivos da extração lexical.

**Consumo observado:**
- título, eyebrow, imagem/fallback, crédito, tag e lead;
- chips de fatos (o template admite quatro pares);
- canais oficiais: `official_url`, `menu_url` e `booking_url`;
- detalhes 1, 2 e 3; bloco de contato (com fallback de `contact_title/content` para `where_title/content`); detalhe 4; fontes; alerta de cautela;
- disclosure abre se houver qualquer um dos campos previstos na condição de abertura.

**Achados concretos:**
1. A chamada de Marrocos em `trips/marrocos.md:868` fornece `detail5_title/content` e `detail6_title/content`. O template não renderiza esses slots e eles também não participam da condição que abre o disclosure. São argumentos sem consumidor: há risco de perda efetiva de conteúdo no DOM.
2. `official_url` e `menu_url` da chamada de Restaurant Argana são consumidos e aparecem como links no DOM. `booking_url` é aceito pelo template, mas não foi fornecido nas quatro chamadas.
3. `links_html` é uma capacidade condicional do template, mas não é fornecido por nenhuma das quatro chamadas atuais; não há perda de conteúdo de `links_html` demonstrada nesta amostra.

**Correção não executada:** preservar e decidir o destino dos slots 5 e 6; não truncar nem reescrever os conteúdos para caber no template sem aprovação.

#### StayCard — 10 chamadas

**Argumentos encontrados nas chamadas:** `name`, `priority`, `image`, `image_alt`, `image_credit_html`, `price_indicator`, `location_indicator`, `room_indicator`, `status`, `area`, `fit`, `price`, `privacy`, `conditions`, `url`, `official_url`, `source_label`, `caution_level`, `rating`, `review_count`, `rating_source` e `rating_date`. `href/target/rel` não são argumentos dessas chamadas; foram falsos positivos por atributos HTML dentro de strings.

**Consumo observado:**
- prioridade é convertida em rótulo (prioridade de pesquisa, alternativa, referência de mercado, não elegível ou candidato em avaliação);
- imagem/fallback, crédito, nome, área, links oficiais/canal consultado, avaliação, adequação e chips de preço/localização/acomodação;
- disclosure de preço/datas e quarto/privacidade;
- alerta de condições e pendências;
- disclosure adicional de `details`, se esse campo for fornecido.

**Achados concretos:**
1. `status` é fornecido nas dez chamadas, mas não é lido nem renderizado pelo template. A situação que as chamadas descrevem pode estar repetida parcialmente em outros campos, mas o argumento `status` em si não chega ao DOM. Não presumir equivalência com `priority` ou `conditions`.
2. Não há `href/target/rel` nas chamadas StayCard atuais. Os links do DOM são construídos com `url` + `source_label`, `official_url` e, se fornecido, `booking_url`.
3. `booking_url` e `details` são aceitos pelo template, mas não foram fornecidos nas dez chamadas.
4. O campo `status` deve ser avaliado antes de qualquer mudança: ele pode conter estado de cotação/validação distinto da prioridade editorial.

### 19.3 Componentes reutilizados e seus argumentos

| Componente reutilizado | Chamado por | Argumentos encaminhados | Observação |
|---|---|---|---|
| `components/indicator.html` | VisitCard e ExperienceCard | label, value, icon, note | VisitCard percorre slots com label/value; ExperienceCard filtra por rótulo fechado. |
| `components/chip.html` | FoodCard, RestaurantCard e StayCard | class, label, value, icon; StayCard também usa hide_label | Chip só exibe label como texto quando não há ícone e hide_label não está ativo; o nome permanece no aria-label/title. |
| `components/alert.html` | FoodCard, RestaurantCard e StayCard | class, severity, title, content | Alerta só é emitido quando title e content existem; severidade aceita warning/critical, demais valores viram neutral. |
| `components/chapter-header.html` | VisitCard | variant, id, eyebrow, badge, title, description, route, route_icon | `variant="visit"` seleciona o cabeçalho de logística de visita. |

Os templates de componentes também chamam `trip/info-section.html` e `trip/section-icon.html` para detalhes. Esses includes são consumidores intermediários e deverão entrar na próxima rodada de rastreamento de slots, estrutura HTML e conteúdo renderizado.

### 19.4 Lacunas e riscos consolidados desta rodada

| ID | Localização/argumento | Estado observado | Consequência |
|---|---|---|---|
| C-01 | Marrocos, ExperienceCard linha 1417, `stat1_label="Acesso"` | Rótulo fora da lista fechada | Indicador omitido do DOM. |
| C-02 | Marrocos, RestaurantCard linha 868, `detail5/6_title/content` | Slots não consumidos | Conteúdo fornecido não é renderizado. |
| C-03 | FoodCard, `type="dish"` | Argumento ignorado; classe `food-card--dish` é fixa | Redundância de API, sem diferença visual atual. |
| C-04 | RestaurantCard, `href/target/rel/links_html` | Falso positivo da extração; não são argumentos nas chamadas atuais | Nenhuma perda de DOM demonstrada nesta amostra. |
| C-05 | StayCard, `status` | Fornecido nas dez chamadas, não consumido | Estado de cotação/validação pode não aparecer no DOM. |
| C-06 | StayCard, `href/target/rel` | Falso positivo da extração; não são argumentos nas chamadas atuais | Links baseados em `url` e `official_url` aparecem corretamente. |
| C-07 | ExperienceCard, estatísticas | Vocabulário de seis rótulos fixos | Evolução editorial pode introduzir omissões silenciosas. |
| C-08 | Slots de detalhes | Condição depende de pares title/content | Campo isolado não é exibido; nenhum par incompleto foi encontrado nas chamadas analisadas. |

### 19.5 Limites desta rodada e continuidade

- O inventário cobriu as 16 fontes de viagem para as cinco famílias de cards; 53 chamadas foram identificadas. A presença das chamadas concentra-se nos dois pilotos.
- O cruzamento foi feito entre argumentos das chamadas e leitura dos templates. Não é ainda uma comparação integral entre cada argumento, conteúdo original, HTML final e DOM de cada instância.
- Não foi feita alteração de código, template, CSS, skill, roteiro ou decisão de viagem.
- A próxima etapa deve rastrear os argumentos sem consumidor até o conteúdo de origem e o DOM real, em especial C-01 a C-06; depois, mapear `info-section`, `section-icon`, chips, indicadores e alertas em cada instância.
- Qualquer mudança nos templates deve ser proposta após classificar cada argumento como: contrato válido; legado sem uso; alias/documentação incorreta; campo omitido por erro; ou conteúdo que pertence a outro componente.
- Os resultados não autorizam apagar argumentos, fundir componentes ou alterar a arquitetura aprovada.

**Preservação:** nenhum roteiro, agrupamento, duração, custo, status de viagem, reserva ou conteúdo-fonte foi modificado nesta rodada.

---

## 20. Rastreamento dos seis achados até a fonte e o DOM

### 20.1 Proveniência do DOM

O HTML inspecionado veio do artefato do workflow Publicar GitHub Pages, run 50887705311, commit b0266ad161636a75d2d4e8cb1c9dc4a54d5dd35d090aaee4c7faf4d33d186f63. O commit atual desta rodada, 7e1643ac03ab6a95e529b5f34b7198655af5334b0b0182532cab74268906bcfe, alterou somente documentação em relação àquele artefato; fontes de viagem e templates permaneceram idênticos. Portanto, o artefato anterior é comparável às chamadas e templates atuais.

O build da PR no commit atual concluiu Jekyll, mas a validação falhou antes do upload do artefato Pages: validate_trip_dom.py encontrou duas páginas HTML do Egito quando esperava uma. O workflow Playwright estava em execução durante a inspeção. Assim, o DOM abaixo é evidência direta do artefato anterior, com fontes e templates idênticos, e não de um novo artefato publicado pelo build mais recente.

### 20.2 C-01 — indicador “Acesso” em Curtumes Chouara

**Fonte:** trips/marrocos.md:1417, ExperienceCard “Curtumes Chouara — Fez”. A chamada fornece stat1_label “Acesso”, stat1_value “Sem tarifa oficial padronizada” e stat1_note “Confirmar eventual valor do terraço antes de subir”; também fornece funcionamento e duração nos slots seguintes.

**Consumidor:** _includes/trip/experience-card.html_ só emite indicadores para seis rótulos literais: Duração estimada, Funcionamento, Quando visitar, Ingresso, Ingresso/custo e Esforço físico. “Acesso” não corresponde a nenhum deles.

**DOM observado:** o card contém somente dois .atlas-indicator: “Duração estimada 30–45 min” e “Funcionamento Confirmar localmente…”. Não há indicador “Acesso”. O disclosure contém a seção “Acesso, ingressos e custo” com o texto sobre ausência de tarifa oficial padronizada e eventual contribuição nos terraços.

**Diagnóstico:** omissão confirmada no resumo de indicadores, não perda total. A explicação longa permanece no DOM; o valor curto e a nota do slot 1 não aparecem como indicador. Não mapear automaticamente para “Ingresso”: o conteúdo diz expressamente que não há tarifa oficial padronizada.

### 20.3 C-02 — detalhes 5 e 6 de Restaurant Argana

**Fonte:** trips/marrocos.md:868, RestaurantCard “Restaurant Argana”. detail5 contém o título “Pagamento” e informa que os meios de pagamento não foram identificados e devem ser confirmados. detail6 contém “Fontes e canais”, registrando menu/site oficial e data da consulta.

**Consumidor:** _includes/trip/restaurant-card.html_ renderiza os pares detail1, detail2 e detail3; contato/localização; detail4; e sources_content. Não percorre detail5 nem detail6.

**DOM observado:** o disclosure “Menu e informações práticas” contém exatamente quatro seções: “Oferta e menu”, “Preços”, “Funcionamento” e “Endereço e contato”. “Pagamento” e “Fontes e canais” não aparecem. Os links “Site oficial” e “Menu oficial” aparecem no cabeçalho porque official_url e menu_url são consumidos; isso não substitui o conteúdo de pagamento nem o registro textual de fontes.

**Diagnóstico:** perda confirmada na apresentação. O estado de pagamento não identificado e a seção de fontes com data/URLs não chegam ao DOM. O disclosure abre normalmente por causa dos detalhes 1–4.

### 20.4 C-03 — argumento type de FoodCard

**Fonte:** oito chamadas em Egito e Marrocos fornecem type="dish".

**Consumidor:** _includes/trip/food-card.html_ não lê include.type; o elemento raiz fixa a classe food-card food-card--dish.

**DOM observado:** os oito elementos têm as classes .food-card e .food-card--dish. A saída atual corresponde ao único valor fornecido, embora o argumento não controle o resultado.

**Diagnóstico:** argumento inerte/redundante, não omissão de conteúdo ou defeito visual atual. Se outros tipos forem introduzidos, o parâmetro não terá efeito. A decisão contratual futura é manter o componente exclusivo para pratos e retirar o argumento redundante, ou implementar variantes reais caso o catálogo precise delas. Nenhuma alteração executada.

### 20.5 C-04 — supostos href/target/rel/links_html em RestaurantCard

**Rechecagem da fonte:** a extração inicial confundiu atributos HTML dentro de strings com argumentos do include. As quatro chamadas RestaurantCard não fornecem href, target, rel nem links_html. Restaurant Argana fornece official_url e menu_url.

**Consumidor e DOM:** o template lê official_url, menu_url e booking_url. No DOM de Argana, os links “Site oficial” e “Menu oficial” estão presentes. links_html existe como capacidade condicional do template, mas nenhuma chamada atual a exercita.

**Diagnóstico:** falso positivo da auditoria inicial; não há falha de link demonstrada nesta amostra. links_html é uma capacidade não exercitada, não conteúdo atualmente perdido.

### 20.6 C-05 — campo status em StayCard

**Fonte:** trips/egito.md, dez chamadas entre as linhas 1017 e 2001. Todas fornecem status com mensagens específicas sobre cotação, categoria, elegibilidade ou validação. Exemplos:
- Steigenberger Hotel El Tahrir Cairo: “Cotações observadas — unidades por validar”;
- Tahrir Plaza Suites: “Categoria dupla documentada — sem cotação para as datas”;
- Aswan Plaza Corniche Hotel: “Preço parcial — sem total para quatro noites”;
- Hapi Hotel: “Cotação observada — opção econômica, não elegível ainda”.

**Consumidor:** _includes/trip/stay-card.html_ não lê stay.status. O cabeçalho apresenta prioridade derivada de priority; os chips usam preço/localização/acomodação; o disclosure apresenta price e privacy; o alerta usa conditions. Nenhum desses campos é substituto automático do status.

**DOM observado:** nos dez cards de hospedagem do Egito, nenhum texto de status fornecido aparece dentro do respectivo .stay-card. A prioridade é apresentada, mas descreve prioridade editorial, não estado da evidência. Preço e condições aparecem em suas próprias áreas sem reproduzir necessariamente a síntese do status.

**Diagnóstico:** omissão confirmada de um campo de estado. É semântica distinta da prioridade e dos alertas. A apresentação deve preservar o estado sem transformar candidato em seleção ou cotação observada em reserva.

### 20.7 C-06 — supostos href/target/rel em StayCard

**Rechecagem da fonte:** as dez chamadas StayCard não fornecem href, target ou rel. A detecção anterior contou atributos de links embutidos em image_credit_html e em conteúdo HTML como se fossem argumentos.

**Consumidor e DOM:** os links efetivos do StayCard são construídos com url + source_label, official_url e, se houver, booking_url. No DOM, links de canal consultado e site oficial aparecem quando esses campos são fornecidos.

**Diagnóstico:** falso positivo da varredura lexical inicial; não há argumento href/target/rel perdido nem ausência de link demonstrada por esse motivo.

### 20.8 Quadro final

| Código | Conteúdo de origem | Evidência no DOM | Diagnóstico |
|---|---|---|---|
| C-01 | Acesso de Chouara no slot de indicador e em detalhe | Indicador ausente; detalhe presente | Omissão do resumo, não perda total |
| C-02 | Pagamento e fontes de Argana nos slots 5 e 6 | Ambos ausentes; disclosure contém só quatro seções | Perda confirmada na apresentação |
| C-03 | type="dish" em FoodCard | Classe dish fixa em todos os cards | Argumento inerte, sem falha atual |
| C-04 | Supostos argumentos de link em RestaurantCard | Links oficiais aparecem corretamente | Falso positivo da extração |
| C-05 | status nas dez StayCards | Nenhum status aparece no card | Omissão confirmada de estado |
| C-06 | Supostos argumentos de link em StayCard | Links baseados em url/official_url aparecem | Falso positivo da extração |

### 20.9 Correção metodológica e próximos passos

A primeira varredura identificou nomes de argumentos com uma expressão regular que também capturava atributos HTML dentro de valores textuais. A rechecagem das chamadas e o confronto com o DOM revelaram falsos positivos em href/target/rel e links_html. A seção 19 foi corrigida nesta atualização.

Para evitar repetição:
- extrair argumentos apenas de posições sintáticas válidas no bloco Liquid, respeitando aspas e blocos de captura;
- validar cada argumento candidato com a leitura do template;
- confirmar a saída no DOM por instância identificada pelo título;
- distinguir argumento não consumido de conteúdo efetivamente omitido;
- preservar evidência da fonte, transformação e DOM para cada afirmação.

**Resultado:** três achados permanecem como problemas efetivos de apresentação (C-01 parcial, C-02 e C-05); um é dívida de contrato sem defeito atual (C-03); dois foram reclassificados como falsos positivos (C-04 e C-06). Nenhum template, CSS, script, workflow ou roteiro foi alterado. Nenhuma decisão de viagem foi modificada.

---

## 21. Revalidação após a migração das APIs semânticas dos cards

**Referência:** `main`, consultada em 21/12/2026.  
**Escopo:** revisão documental do contrato semântico e inspeção dos cinco renderers Liquid atualmente versionados. Esta rodada atualiza o estado dos achados das seções 19–20 após a integração das PRs #325, #327, #328, #330 e #331. Não substitui a auditoria de paridade de cada instância no DOM publicado.

### 21.1 Estado atual dos cinco componentes

| Componente | API/renderer observado na main | Resultado da revalidação |
|---|---|---|
| RestaurantCard | Consome `menu_content`, `pricing_content`, `opening_hours_content`, `payment_content`, `contact_content` e `sources_content`; a abertura do disclosure depende desses campos. | A lacuna histórica de `detail5/detail6` foi endereçada pela API nomeada. Confirmar por instância que pagamento e fontes foram migrados integralmente e aparecem no DOM. |
| StayCard | Consome `evidence_state`, `quote_state`, `eligibility_state`, notas correspondentes e `research_note`, além dos indicadores e conteúdos detalhados. | A omissão histórica de `status` foi substituída por estados semanticamente separados. Verificar que nenhuma mensagem legada ficou sem classificação e que não houve inferência de estado. |
| ExperienceCard | Consome seis campos `*_content` nomeados e a coleção serializada `indicators`, com IDs fechados: duration, opening_hours, best_time, admission, access e physical_effort. | O slot posicional histórico foi substituído por identificadores semânticos; o indicador “Acesso” possui ID próprio. Verificar todos os registros migrados, inclusive notas, estados e ícones. |
| VisitCard | Consome origem, destino, duração, modalidade, resumo, coleção `transport_options` e cinco campos de conteúdo nomeados. | A estrutura posicional de estatísticas/detalhes e o HTML livre de transporte foram substituídos por campos e opções nomeados. Verificar completude dos dados de cada alternativa e preservação de fontes/datas. |
| FoodCard | Consome cinco campos `*_content`, metadados nomeados e alerta visível fora do disclosure. | Os slots `factN/detailN` foram substituídos pela coleção `metadata` e conteúdo nomeado. O tipo permanece fixo como prato/bebida, conforme contrato. |

### 21.2 Reclassificação dos achados históricos

| Achado histórico | Situação após as migrações | Verificação que ainda falta |
|---|---|---|
| C-01 — indicador “Acesso” de Curtumes Chouara | Contrato atual prevê `id=access`; o renderer reconhece esse identificador. A omissão histórica por rótulo livre não descreve mais a API atual. | Confirmar a instância migrada e seu valor/nota no DOM publicado. |
| C-02 — pagamento e fontes do Restaurant Argana | Existem campos semânticos próprios `payment_content` e `sources_content`; o renderer os consome e inclui ambos na condição de abertura. | Confirmar que os conteúdos originais foram transferidos integralmente e aparecem no DOM. |
| C-03 — `type="dish"` redundante em FoodCard | A API atual mantém o componente exclusivamente para prato/bebida; o tipo é fixo no renderer e não integra o contrato. | Nenhuma correção de conteúdo necessária; manter a documentação explícita. |
| C-04 — links no RestaurantCard | A rechecagem histórica havia classificado os argumentos como falso positivo; a varredura atual encontrou `links_html` em duas chamadas reais, sem consumidor no renderer. | Ver seção 22: conteúdo de links não chega ao DOM; decidir destino editorial sem descartar URLs. |
| C-05 — `status` de StayCard não consumido | Substituído por `evidence_state`, `quote_state`, `eligibility_state` e notas; o renderer atual os apresenta separadamente. | Conferir classificação de cada mensagem antiga e paridade de cada instância. |
| C-06 — falsos positivos de links no StayCard | Continua classificado como falso positivo da extração histórica. | Nenhuma ação, salvo nova evidência de perda de links. |

### 21.3 Verificação direta dos renderers na main

A inspeção dos arquivos atuais confirmou:

- `_includes/trip/restaurant-card.html`: os seis campos nomeados do contrato são consumidos individualmente; `payment_content` e `sources_content` participam da condição de abertura do disclosure.
- `_includes/trip/stay-card.html`: os três estados independentes e as quatro notas de pesquisa são consumidos; prioridade continua separada de evidência, cotação e adequação.
- `_includes/trip/experience-card.html`: ordem de subseções e de indicadores é controlada pelo renderer; IDs desconhecidos não recebem rótulo/ícone e não devem ser tratados como extensíveis sem atualização do contrato.
- `_includes/trip/visit-card.html`: alternativas de transporte são percorridas como registros nomeados; a serialização Liquid atual é uma representação de transporte do contrato, não autorização para usar HTML livre como modelo de domínio.
- `_includes/trip/food-card.html`: metadados são ordenados por identificador; alertas são renderizados fora do disclosure; a classe de prato é fixa.

### 21.4 Limites e próxima rodada do inventário

Esta revalidação confirma consumo no código dos renderers, mas não prova sozinha a paridade de cada chamada, conteúdo original e DOM publicado. Permanecem pendentes:

1. Cruzar chamadas e campos dos cinco componentes com os renderers. A cobertura estática inicial foi registrada na seção 22; falta comparar cada conteúdo com o DOM publicado.
2. Comparar, por instância, conteúdo antes/depois da migração e saída no DOM, priorizando Restaurant Argana, Curtumes Chouara e as dez hospedagens do Egito.
3. Verificar que notas, fontes, URLs, datas, créditos, alertas, estados e ressalvas não foram perdidos ou reclassificados incorretamente.
4. O inventário estático inicial de RegionCard e VisaCard foi registrado na seção 22; faltam a decisão de contrato e a conferência da apresentação no DOM, sem migração.
5. Estender a auditoria além dos cards: dados estruturáveis no corpo Markdown, relações implícitas, campos de front matter e consumidores ainda sem rastreabilidade.

**Conclusão:** a seção 10 do Contrato Semântico estava desatualizada e foi corrigida nesta revisão. As seções 19–20 permanecem como registro histórico, agora explicitamente identificadas como fotografia pré-migração. A Fase A do inventário continua aberta; esta atualização fecha apenas a revalidação documental inicial dos cinco renderers, não a auditoria completa de paridade nem o inventário dos 16 roteiros.

---

## 22. Rastreabilidade estática das chamadas atuais — cinco cards, RegionCard e VisaCard

**Referência:** branch desta PR, com fontes e renderers já integrados na main pelas PRs #325, #327, #328, #330 e #331.  
**Método:** extração dos blocos Liquid `include` e das capturas `capture/endcapture`, seguida de confronto dos nomes de argumentos e identificadores com os renderers. A leitura é estática: não prova presença no DOM nem equivalência semântica integral do conteúdo.

**Rastreabilidade da extração:** snapshot da branch no commit `fd28152dba56ce63c31a3dfd8220e04ddcb00b97b8febde46a8dda2d026b60b4`. SHA dos arquivos-fonte e renderers lidos:

| Arquivo | Blob SHA |
|---|---|
| `trips/egito.md` | `366138038c02892af40e6f96544f2add46b89ad583d241f0d3b503bf07208b58` |
| `trips/marrocos.md` | `38676b9e8fb8dc127eea6305519b9a1e6fabf6bca2a5e61a1c9531194508d37e` |
| `_includes/trip/experience-card.html` | `bb362bafa964f403bd8a51356c215bfb54ffac22bca7204d847d19d4844f9a18` |
| `_includes/trip/visit-card.html` | `6d7bce4c2efc9cf35cb9d74f945978ecc3f6ece1e857df09014c548d441d06db` |
| `_includes/trip/food-card.html` | `04064efb8ed76ccfa1281c650e3b9beadfb73e799cbca7a89f9c6ae8612a66b1` |
| `_includes/trip/restaurant-card.html` | `d142e3461f2c96b27136208dbf3a47107bc53c77f5be833496ad641772865408` |
| `_includes/trip/stay-card.html` | `800abd596a6919ab729f4f21071775ebd0cd632713c01cc6451f51345b5433c1` |
| `_includes/trip/region-card.html` | `052177673ebc843b148c327b5e728d214518f56963cbd5db0d7e66eea11de0d8` |
| `_includes/trip/visa-card.html` | `0f790d44aa4ff94c6a01a89ec6ab597984b1a6a0f21dd9899dd9db4f81d9a3b5` |

### 22.1 Cobertura das chamadas nos dois pilotos

| Componente | Egito | Marrocos | Total |
|---|---:|---:|---:|
| ExperienceCard | 9 | 17 | 26 |
| VisitCard | 4 | 1 | 5 |
| FoodCard | 6 | 2 | 8 |
| RestaurantCard | 3 | 1 | 4 |
| StayCard | 10 | 0 | 10 |
| **Cinco famílias semânticas** | **32** | **21** | **53** |
| RegionCard | 13 | 4 | 17 |
| **Total de chamadas verificadas** | **45** | **25** | **70** |

As 70 chamadas encontradas estão concentradas nos dois pilotos. Não foram identificadas chamadas dessas famílias nos outros 14 arquivos nesta extração. Isso não significa ausência de informação equivalente: os demais roteiros podem apresentar conteúdo em Markdown, front matter ou outras estruturas.

### 22.2 ExperienceCard — 26 chamadas e 76 indicadores

- As 26 chamadas usam os campos semânticos reconhecidos pelo renderer: título, prioridade, imagem/crédito, introdução, essencial, ação oficial, subseções nomeadas e coleção `indicators`.
- Foram encontrados 76 registros de indicadores: 35 no Egito e 41 em Marrocos.
- Todos os IDs encontrados pertencem ao vocabulário do contrato: `duration`, `opening_hours`, `best_time`, `admission` e `physical_effort`. Não há IDs duplicados dentro das coleções analisadas.
- O ID `access` está previsto no contrato e no renderer, mas não aparece nas 26 coleções.
- Não foram encontrados campos de indicador `state` nas coleções atuais.
- Curtumes Chouara usa hoje `id=admission`, com o valor “Sem tarifa oficial padronizada” e nota sobre eventual contribuição no terraço. A classificação é reconhecida tecnicamente, mas deve ser revisada editorialmente para confirmar se o dado representa ingresso/custo ou condição de acesso. Não reclassificar automaticamente para `access`.

**Resultado:** nenhum argumento de ExperienceCard sem consumidor foi identificado nesta extração. A validação de conteúdo e DOM por instância continua pendente.

### 22.3 VisitCard — cinco chamadas e 20 alternativas de transporte

As cinco chamadas fornecem os campos logísticos reconhecidos pelo renderer e cinco coleções de alternativas, com 20 registros no total (17 no Egito e 3 em Marrocos).

Todos os 20 registros possuem `id`, `mode`, `title`, `status`, `label` e `notes`. O campo `duration` aparece em apenas oito registros. Nenhum registro fornece atualmente os campos estruturados `cost`, `currency`, `comfort`, `frequency`, `connection_risk`, `source` ou `date`.

A ausência desses campos não demonstra perda: parte das informações pode estar descrita em `notes` ou em outras seções do roteiro. Contudo, impede comparação uniforme por dados estruturados e dificulta verificar custo, conforto, frequência, risco e proveniência entre alternativas. A próxima auditoria deve confrontar as notas e as fontes com os campos estruturados, sem inferir valores ausentes.

### 22.4 FoodCard — oito chamadas e 24 registros de metadados

- As oito chamadas possuem uma captura `metadata` cada.
- Cada captura contém exatamente três registros, totalizando 24.
- Todas seguem a ordem contratual: `profile`; exatamente um entre `consumption_moment` e `experience_context`; `destination_context`.
- Todos os registros têm `value`; o ícone permanece opcional.
- Sete pratos/bebidas usam `consumption_moment`; a refeição núbia associada a uma visita usa `experience_context`.
- `sources_content` aparece em seis das oito chamadas. A ausência nas outras duas precisa ser confrontada com o conteúdo e as referências existentes fora desse campo antes de qualquer conclusão sobre suficiência de fontes.

**Resultado:** a estrutura de metadados estática atende ao contrato nas oito chamadas. A auditoria ainda deve verificar conteúdo, links e alertas no DOM.

### 22.5 RestaurantCard — quatro chamadas e um argumento sem consumidor

As quatro chamadas usam os campos de conteúdo nomeados reconhecidos pelo renderer. Todas ainda fornecem `fact1` e `fact2` como slots compactos, dívida já registrada no contrato e que não deve ser confundida com o modelo semântico final.

**Achado R-01 — `links_html` sem consumidor:**
- O campo aparece em duas chamadas do Egito: Koshary Abou Tarek (linha aproximada 927) e Nubian Dreams Restaurant & Café (linha aproximada 1368).
- O renderer atual não lê `include.links_html`; portanto, o conteúdo desse argumento não é apresentado pelo RestaurantCard.
- Em Koshary Abou Tarek, o campo reúne referências editoriais e um perfil comercial complementar, além de uma observação sobre fotografia não incorporada por licença não identificada. A chamada não fornece `sources_content`.
- Em Nubian Dreams, o campo contém um link para galeria externa, com ressalva de que não foi incorporada por direitos de reutilização não identificados; a chamada também fornece `sources_content` separado.

**Classificação:** o build DOM inspecionado confirma que o conteúdo de `links_html` não aparece dentro dos cards, não se tratando de falso positivo lexical. Em Koshary Abou Tarek, as referências de Egyptian Streets, Yellow Pages e a nota sobre fotografia não aparecem na ficha. Em Nubian Dreams, o rótulo “Consultar galeria externa” não aparece, embora a mesma URL do Tripadvisor esteja presente em `sources_content`; nesse caso há sobreposição de URL, mas não da finalidade/rotulagem. Não remover nem transferir automaticamente: avaliar cada link, finalidade, fonte, licença e duplicação antes de decidir seu destino. O contrato RestaurantCard não inclui `links_html`.

### 22.6 StayCard — dez chamadas e estados de pesquisa

As dez chamadas do Egito fornecem `research_note`, além de prioridade, indicadores compactos, preço, privacidade, condições e canais. Nenhuma das dez fornece `evidence_state`, `quote_state`, `eligibility_state` ou suas notas específicas.

O renderer apresenta `research_note` como observação de pesquisa, separada de prioridade, condições e indicadores. Isso preserva as mensagens sem forçar uma classificação que talvez não seja segura. A ausência dos três estados categóricos não deve ser tratada automaticamente como defeito: cada nota precisa ser avaliada contra a regra do contrato antes de uma classificação. Nenhuma conversão automática é autorizada.

### 22.7 RegionCard — 17 chamadas e campos adicionais

Distribuição de `role` observada: 7 `primary`, 4 `alternative`, 1 `conditional`, 2 `not_recommended` e 3 `experience`. Todos os valores pertencem ao vocabulário documentado. As 17 chamadas fornecem `access`, `convenience` e `tradeoff`; quatro também fornecem `details`.

**Achado R-02 — `tradeoff_level` sem consumidor:** uma chamada do Egito (Centro da margem leste de Luxor) fornece `tradeoff_level="caution"`. O renderer não lê esse campo e o contrato atual não o define. Não há evidência de que ele altere a apresentação. Manter o valor-fonte até decidir se deve ser removido ou formalizado; não criar variante visual por inferência.

O renderer aplica `escape` a `details`, portanto esse campo é apresentado como texto simples, não como Markdown interpretado. As quatro ocorrências atuais são texto; a definição normativa do formato de `details` continua pendente no contrato. O DOM do build inspecionado também confirma que `tradeoff_level="caution"` não gera texto, classe ou indicador adicional na RegionCard de Luxor; somente o conteúdo de `tradeoff` é apresentado.

### 22.8 VisaCard — dois objetos de front matter

Egito e Marrocos fornecem `visa_status` com modalidade, estado, custo, validade, documentos, fonte, URL, data de consulta e reconfirmação. O layout encaminha o objeto inteiro ao VisaCard, e o renderer consome esses campos.

**Achado R-03 — `requirement` sem consumidor:** os dois objetos também fornecem `requirement` (Egito: visto exigido; Marrocos: dispensa de visto), mas o renderer não lê esse campo. A informação pode ser parcialmente inferida de modalidade e estado, mas isso não comprova equivalência nem autoriza descartá-la. Definir se `requirement` é síntese canônica, redundância editorial ou dado que precisa de apresentação própria antes de alterar o contrato.

O renderer atual não condiciona individualmente os quatro fatos nem a fonte/data/reconfirmação: ele constrói as seções diretamente. Os dois pilotos preenchem os campos, portanto não foi observada seção vazia nesta amostra. O DOM do build inspecionado confirma que os textos de `requirement` não aparecem no VisaCard. A regra universal de omissão continua pendente.

### 22.9 Quadro de achados atuais

| ID | Componente/campo | Estado | Consequência / encaminhamento |
|---|---|---|---|
| R-01 | RestaurantCard — `links_html` | Argumento fornecido em duas chamadas, ignorado pelo renderer e ausente dentro dos cards no DOM. | Em uma chamada há links únicos não apresentados; na outra, URL sobreposta a `sources_content` com rótulo/finalidade distintos. Revisar sem apagar URLs. |
| R-02 | RegionCard — `tradeoff_level` | Campo fornecido uma vez, fora do contrato e ausente no DOM. | Não altera a saída atual; decidir formalização ou remoção em revisão própria. |
| R-03 | VisaCard — `requirement` | Campo presente nos dois front matters, sem consumidor e ausente no DOM. | Preservar até definir sua relação com modalidade e estado. |
| R-04 | VisitCard — campos comparativos | 20 opções sem custo, moeda, conforto, frequência, risco, fonte ou data estruturados. | Comparação permanece parcialmente narrativa; classificar dados existentes antes de estruturar. |
| R-05 | ExperienceCard — Chouara | `admission` descreve ausência de tarifa padronizada e possível contribuição. | Revisão semântica editorial; não reclassificar automaticamente. |
| R-06 | StayCard — estados categóricos | Dez chamadas usam `research_note`; nenhum dos três estados categóricos é preenchido. | Preservação conservadora; classificação individual depende de evidência. |
| R-07 | RegionCard — `details` | Quatro ocorrências; renderer escapa o conteúdo como texto simples. | Contrato deve definir formato antes de qualquer migração. |
| R-08 | RestaurantCard — fatos compactos | Quatro chamadas ainda usam `fact1` e `fact2`. | Dívida de contrato já reconhecida; não alterar nesta etapa. |

### 22.10 Limites e próximos passos

1. Confirmar R-01, R-02 e R-03 no DOM do build atual, identificando os elementos por instância e registrando a ausência/presença de cada conteúdo.
2. Comparar os 20 registros de transporte com as notas e fontes das mesmas excursões para separar “não pesquisado”, “não encontrado”, “não aplicável” e informação narrativa existente.
3. Revisar semanticamente o indicador de Chouara e a classificação dos estados de hospedagem, sem alterar valores ou estados sem evidência.
4. Formalizar, em proposta separada, as decisões pendentes de RegionCard e VisaCard; não migrar os componentes nesta rodada.
5. Prosseguir para o inventário de dados estruturáveis escondidos no corpo Markdown e dos consumidores nos outros 14 roteiros.

**Preservação:** esta rodada não modifica conteúdo dos roteiros, chamadas Liquid, templates, CSS, scripts, workflows, custos, datas, rotas, reservas ou decisões de viagem. Os achados são inventário e propostas de validação, não autorização de correção funcional ou migração.

### 22.11 Conferência no DOM publicado pelo build de validação

O artefato `github-pages` da execução `50924569113` foi baixado e inspecionado. Ele foi produzido no commit `fd28152dba56ce63c31a3dfd8220e04ddcb00b97b8febde46a8dda2d026b60b4`; a comparação com o HEAD posterior `a49a37b636f4fee847fe2216e91ef299f35585f30f5f851e952fadc9c7ee3688` mostra que a única alteração intermediária foi neste próprio documento de inventário. Fontes de viagem, includes e renderers permaneceram idênticos.

- Artifact ID: `17491930619`.
- Digest: `sha256:552318a83d34e562780babf27a154623471fdb0321acca3018c8c1ac810e23cd`.
- O passo de build Jekyll e a validação DOM do Egito concluíram com sucesso; o artefato foi enviado. A execução foi posteriormente cancelada e o passo de publicação do site não ocorreu. Portanto, isto comprova o artefato de build, não um deploy em produção.
- A inspeção dos cards confirma R-01, R-02 e R-03: os conteúdos dos campos sem consumidor não aparecem dentro dos componentes correspondentes no DOM.
- Em Nubian Dreams, o link do Tripadvisor está presente por `sources_content`; a ausência no DOM refere-se ao conteúdo adicional/rotulagem de `links_html`, não à ausência absoluta daquela URL na ficha.

---

## 23. Estado transitório dos layouts e cobertura do build Jekyll

**Execução de referência:** workflow `Publicar GitHub Pages`, run `50924569113`, commit `fd28152dba56ce63c31a3dfd8220e04ddcb00b97b8febde46a8dda2d026b60b4`.  
**Artefato:** `github-pages`, ID `17491930619`, digest `sha256:552318a83d34e562780babf27a154623471fdb0321acca3018c8c1ac810e23cd`.

A inspeção do artefato confirma que os **16 roteiros geraram páginas HTML**. Dois já usam o layout `trip` (Egito e Marrocos); os outros 14 permanecem no layout geral porque ainda estão pendentes de migração editorial e visual.

**Interpretação correta:** essa diferença é o estado transitório esperado do projeto, não uma falha de publicação nem uma pendência para decidir individualmente se cada página deve existir. O inventário registra a linha de base técnica dos roteiros que ainda precisam migrar. A ausência de `article.trip-page`, `.trip-content` e delimitadores `PUBLIC` nesses 14 arquivos decorre de ainda não adotarem o fluxo do layout `trip`; não deve ser tratada como defeito isolado nem corrigida com aplicação mecânica de marcadores.

| Grupo | Quantidade | Estrutura DOM observada | Estado da migração |
|---|---:|---|---|
| Egito e Marrocos | 2 | `main`, `article.trip-page` e `.trip-content` | Pilotos no layout `trip`; Marrocos ainda tem revisões residuais a concluir. |
| Demais roteiros | 14 | `main`, layout geral de Markdown | Migração editorial e visual pendente; comportamento atual esperado. |

### 23.1 Inventário dos 14 roteiros ainda não migrados

Os estados abaixo foram lidos do front matter na branch validada. São estados editoriais existentes e não foram alterados por esta inspeção.

| Roteiro | Estado registrado | Dimensão aproximada do arquivo (caracteres) |
|---|---|---:|
| Adriático e Bálcãs Ocidentais | `em_planejamento` | 83.974 |
| Aurora Boreal | `em_avaliacao` | 30.966 |
| Canadá | `planejada` | 74.128 |
| Chile | `ideia` | 2.918 |
| China | `em_planejamento` | 116.077 |
| Coreia do Sul | `em_planejamento` | 61.437 |
| Dolomitas, Cinque Terre, Suíça e Floresta Negra | `em_planejamento` | 98.988 |
| França, Normandia e Monte Saint-Michel | `ideia` | 8.246 |
| Japão | `em_planejamento` | 107.659 |
| México e Yucatán | `em_avaliacao` | 3.176 |
| Patagônia | `ideia` | 2.603 |
| Peru | `ideia` | 2.531 |
| São Petersburgo e Moscou | `ideia` | 3.339 |
| Turquia | `em_planejamento` | 20.304 |

A dimensão e a maturidade variam bastante. Portanto, migração não pode ser uma conversão uniforme de Markdown para cards: deve preservar estágio, identidade, decisões, conteúdo válido e particularidades de cada roteiro.

### 23.2 O que o artefato comprova — e o que não é um achado

- Os 16 arquivos geraram HTML no build inspecionado.
- Egito e Marrocos passaram pelo layout específico; os outros 14 pelo layout geral.
- Nos 14 ainda não migrados, o corpo Markdown foi renderizado pelo layout geral. Isso é consequência do fluxo atual, não evidência de que a migração falhou.
- O build de referência não comprova, por si só, o estado do deploy de produção; nesta execução o artefato foi produzido, mas o passo de publicação não ocorreu.
- A inspeção não avaliou se cada informação de cada roteiro já atende ao futuro contrato editorial; esse é precisamente o trabalho da auditoria e da migração.

**Classificação:** linha de base de migração. O antigo rótulo de “risco de publicação integral” e a recomendação de deliberar individualmente a existência das 14 páginas são retirados deste inventário: não decorrem da diferença entre layouts e não fazem parte do objetivo desta etapa.

### 23.3 Gate para a migração em escala

A sequência deve evitar repetir no conjunto dos roteiros o retrabalho observado no piloto Marrocos. A migração dos 14 não deve começar por conversão de arquivos; depende da consolidação prévia dos contratos e do layout.

1. **Consolidar o padrão universal:** concluir a arquitetura editorial e os contratos de dados, apresentação/componentes e publicação, coordenando as Issues #284 e #323.
2. **Consolidar o layout e os componentes:** definir hierarquia, composição, variantes, regras de conteúdo opcional, estados de pesquisa, responsividade, acessibilidade e comportamento de fallback. Não introduzir novas estruturas locais por roteiro.
3. **Transformar o Marrocos em piloto realmente validado:** resolver e classificar a fila de revisões residuais, separar defeitos do padrão de particularidades legítimas do destino e atualizar Skills/testes a partir das decisões aprovadas.
4. **Validar generalização antes da escala:** testar cenários sintéticos e estruturas distintas — cidade-base, circuito itinerante, agrupamento regional, bate-voltas, conteúdo transversal, pesquisa incompleta e ausência legítima de seções.
5. **Migrar em ondas controladas:** auditar cada roteiro, mapear seu conteúdo ao contrato, migrar, comparar conteúdo e DOM, revisar desktop/mobile e fechar pendências antes de avançar para a onda seguinte.

**Critério de entrada para cada onda:** contrato e layout estabilizados; testes automatizados aprovados; roteiro inventariado; conteúdo e fontes preservados; validação visual e editorial concluída. Uma migração não é considerada concluída apenas porque o arquivo passou a usar `layout: trip`.

### 23.4 Limites e preservação

- Esta seção documenta a diferença entre os layouts como estado esperado da migração gradual.
- Não determina se páginas devem ser públicas ou privadas; essa política é independente do fato de um roteiro já ter ou não sido migrado.
- Não recomenda aplicar `publication: "marked"`, inserir delimitadores `PUBLIC`, remover páginas ou alterar navegação como correção para a ausência do layout `trip`.
- Nenhum arquivo de viagem, status, conteúdo, layout, workflow ou configuração de publicação foi alterado nesta correção documental.

**Conclusão:** os 14 roteiros permanecem deliberadamente no layout anterior enquanto o padrão universal é consolidado. O trabalho correto agora é fechar contratos, layout, componentes, testes e o piloto Marrocos; só então iniciar a migração progressiva, evitando propagar para os demais os problemas ainda em revisão.
