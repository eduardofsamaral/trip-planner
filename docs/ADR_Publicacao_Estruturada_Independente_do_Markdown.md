# ADR — Publicação estruturada independente do Markdown

**Status:** aprovada para implementação  
**Data:** 27/12/2026  
**Escopo:** arquitetura editorial e publicação de todos os roteiros; validação inicial com Egito e Marrocos  
**Branch de trabalho:** `feat/structured-publication-boundary`

## Contexto

A PoC do Egito já separa registros canônicos, fichas editoriais tipadas e renderer Astro. Entretanto, o caminho de publicação ainda depende de `parseHybridSource` e `stageMarkedPublication`, que selecionam blocos por `PUBLIC:START/END` e `INTERNAL:START/END` no Markdown. A composição recebe esse staging e usa a quantidade/faixa dos blocos para decidir se a publicação está completa.

Isso mantém o Markdown como controlador indireto da composição, mesmo quando os registros tipados já existem. Aumentar a migração antes de corrigir essa fronteira ampliaria a dívida e o retrabalho.

## Decisão

A publicação Astro será composta exclusivamente a partir de um **Publication Plan estruturado**, validado junto ao dataset da viagem. O Markdown não será lido pelo caminho de build/publicação para selecionar, ordenar, classificar ou renderizar conteúdo.

A arquitetura terá quatro responsabilidades:

1. **Dados canônicos:** identidade, fatos, relações, estados e evidências em registros tipados.
2. **Conteúdo editorial:** fichas específicas por família e blocos narrativos estruturados quando a informação for genuinamente discursiva. Não achatar fichas em texto genérico.
3. **Publication Plan:** declara unidades publicáveis, organização semântica, ordem, visibilidade, estado de migração e referências tipadas.
4. **Renderer:** transforma o modelo de publicação em componentes de domínio e layout. Não interpreta Markdown, headings, classes, HTML legado ou nomes de arquivos.

## Contrato do Publication Plan

Cada viagem terá um plano de publicação versionado e validado, independente do gerador. O plano deve declarar:

- identidade da viagem e versão do contrato;
- seções semânticas e sua ordem;
- unidades de conteúdo pertencentes a cada seção;
- visibilidade explícita (`public` ou `internal`);
- estado de migração (`migrated`, `pending`, `excluded`);
- referência tipada ao registro que fornece o conteúdo, quando migrado;
- localizador de origem e proveniência para reconciliação, quando aplicável;
- justificativa explícita para exclusões.

Regras:

- Uma unidade pública `migrated` precisa resolver para uma referência tipada válida.
- Uma unidade pública `pending` mantém a publicação em `partial`; não é renderizada como conteúdo vazio nem substituída por placeholder.
- Uma unidade `internal` não é publicada e não entra na contagem de cobertura pública.
- Uma unidade `excluded` exige justificativa e permanece rastreável; não equivale a conteúdo esquecido.
- A publicação só pode ser `ready` quando todas as unidades públicas previstas estiverem migradas, resolvidas e validadas.
- `withheld` continua sendo decisão explícita do manifesto da viagem; `blocked` decorre de inconsistência estrutural, referência inválida ou conflito de publicação.
- Localizadores de origem servem apenas à proveniência e à comparação de paridade. Nunca são seletores de conteúdo do renderer.

O plano organiza conteúdo, mas não contém HTML, Liquid, classes CSS, nomes de componentes visuais ou instruções de layout. O renderer resolve a apresentação a partir do tipo semântico e dos contratos de domínio.

## Markdown durante a transição

- `trips/*.md` permanece preservado como fonte histórica/de planejamento e evidência para migração enquanto houver conteúdo não reconciliado.
- Conteúdo narrativo que precise ser publicado será migrado para uma estrutura narrativa tipada, com blocos semânticos próprios (por exemplo, parágrafos, listas, tabelas e referências), sem transformar fichas de domínio em parágrafos genéricos.
- O Markdown legado não será consultado no build Astro, nem seus marcadores determinarão visibilidade ou cobertura.
- Os marcadores e o pipeline Jekyll/Liquid permanecem intactos enquanto o site atual depender deles. Sua remoção só ocorre no corte definitivo, após paridade e autorização.
- Proveniência pode apontar para caminho, âncora, faixa de linhas e hash da fonte. Esses dados não autorizam copiar ou interpretar o trecho automaticamente.

## Estado dos pilotos

### Egito

O dataset contém registros canônicos e 15 fichas editoriais tipadas: 3 CityEditorial, 9 AttractionEditorial, 1 FoodEditorial, 1 RestaurantEditorial e 1 StayEditorial. As 15 unidades estão migradas e são exibidas individualmente no preview. A cobertura global permanece parcial: PUBLIC-01 ainda contém conteúdo sem conciliação, e PUBLIC-02–05 precisam ser migrados para estruturas tipadas/narrativas. O estado `ready` continua bloqueado até a cobertura integral, sem usar os marcadores Markdown como fonte de seleção.

### Marrocos

Será o segundo piloto para validar agrupamentos distintos, incluindo cidade-base e circuito itinerante. Não copiar a estrutura específica do Egito nem criar exceções por destino.

## Sequência de implementação

1. Definir schema e tipos do Publication Plan e seus estados.
2. Implementar validação de referências, visibilidade, cobertura e proveniência.
3. Migrar a composição para receber `DomainDataset + PublicationPlan`; retirar `PublicationStage` da API de composição.
4. Criar o plano do Egito com unidades já migradas e pendências explícitas, sem promover conteúdo incompleto.
5. Atualizar o preview Astro para consumir somente o modelo estruturado.
6. Completar a migração do conteúdo do Egito por famílias, preservando relações e proveniência.
7. Validar Marrocos com o mesmo contrato e corrigir lacunas universais, não com exceções locais.
8. Só depois estabilizar contratos, escalar a migração dos demais roteiros em lotes.

## Critérios de aceite

- O build Astro não lê `trips/*.md` nem importa parser/staging Markdown.
- A composição recebe dataset e Publication Plan validados.
- Nenhum marcador textual, heading, classe ou HTML legado controla seleção, visibilidade, ordem ou cobertura.
- Cobertura pública é calculada pelas unidades declaradas no plano.
- Conteúdo pendente mantém o estado parcial e não é descartado.
- Conteúdo interno não aparece no modelo público.
- Referências tipadas, mídia, evidências e proveniência permanecem resolvidas.
- Egito e Marrocos passam pelo mesmo contrato, sem exceções ad hoc.
- O renderer continua independente de Liquid/Jekyll e consome contratos editoriais específicos.
- Testes verificam estados ready/partial/withheld/blocked, visibilidade, cobertura e referências inválidas.

## Fora de escopo desta decisão

- alterar ou remover o site Jekyll publicado;
- apagar ou reescrever os documentos Markdown legados;
- declarar paridade antes da migração completa;
- alterar fatos, decisões, valores, fontes, datas ou reservas das viagens;
- fazer merge ou deploy sem autorização explícita.

## Histórico

Esta ADR substitui, como direção-alvo da nova publicação, a dependência transitória de staging por marcadores descrita na PoC de composição v0.3. O staging permanece apenas como ferramenta histórica de inspeção durante a transição; não é contrato de publicação futuro.


## Estado da implementação — PR #434

A primeira fatia implementa o contrato de publicação editorial sem antecipar o corte do site:

- `packages/domain/schemas/publication-plan.schema.json` define o schema versionado; `scope: editorial` explicita o escopo da cobertura v1.
- `packages/domain/src/publication-plan.ts` faz parsing/schema validation e valida IDs, sequências, referências tipadas, famílias, visibilidade, duplicações, exclusões e completude do inventário.
- `composePublicationDocument` recebe `DomainDataset + PublicationPlan`; `PublicationStage` deixa de fazer parte da API de composição.
- O loader Astro do Egito lê os agregados canônicos/editoriais e `data/trips/egito/publication.yaml`; não lê `trips/egito.md` nem importa parser/staging Markdown.
- O plano inicial declara as 15 fichas editoriais já conhecidas, todas como `pending`, porque a conciliação integral ainda não foi aprovada. O inventário permanece `incomplete`; não há promoção automática para publicação.
- O preview técnico pode inspecionar fichas pendentes em uma área identificada como não publicável. A coleção `editorialItems` contém somente unidades `migrated`.
- O renderer recebe a ordem e os títulos dos grupos editoriais do plano, em vez de reconstruí-los localmente.

**Limite explícito desta fatia:** o Publication Plan v1 governa as famílias editoriais. Rota, cidades-base, calendário, orçamento e mídia continuam compostos a partir dos registros canônicos e das regras de visibilidade existentes. A cobertura desses dados operacionais deve ser incorporada/validada antes do corte público definitivo; portanto, esta PR não declara a arquitetura de publicação completa.

**Pilotos:** o plano do Egito está criado e permanece parcial. O plano de Marrocos, a migração narrativa restante, a paridade integral e a validação de CI continuam pendentes.


## Primeira integração de NarrativeBlock — Cultura, etiqueta e segurança

A seção de preparação do Egito usa três registros `NarrativeBlock` publicados pelo Publication Plan: contexto cultural, etiqueta/fotografia e segurança pessoal. A família mantém fontes por tópico, data de consulta, estado da fonte e instrução de reconfirmação; tópicos de segurança declaram nível de atenção. A integração reutiliza o componente Astro `CultureSafety` já entregue na PR #523, sem criar um renderer paralelo. Esta implementação inicial limita os registros ao Egito, já migrado; não antecipa a migração de Marrocos.
