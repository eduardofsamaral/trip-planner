# Composição editorial de publicação — PoC do Egito

**Versão:** 0.3 — registro histórico da primeira fronteira de composição  
**Status do snapshot:** adaptador e preview Astro isolado integrados pelas PRs #422–#433; o staging por marcadores foi uma fronteira transitória. A direção-alvo foi substituída pela [ADR de Publicação Estruturada](./ADR_Publicacao_Estruturada_Independente_do_Markdown.md). A migração pública do Egito permanece incompleta.  
**Base de referência:** `main` após PR #424, commit `5473ebcc2746a847f6aaab2020793495014987035ed998677824e687d5c36784`.

## Objetivo

Definir a fronteira entre o staging de conteúdo público e a futura apresentação. O adaptador consome exclusivamente o dataset canônico validado e o resultado explícito de `stageMarkedPublication`, produzindo um modelo de página independente de Astro, HTML, CSS e Liquid.

## Autoridades

- Contrato Editorial dos Roteiros v2.7: estrutura semântica e hierarquia editorial.
- Skill — Apresentação Editorial de Roteiros v6.05: seleção e organização do conteúdo público.
- Arquitetura de Dados e Migração para Astro: dados canônicos como fonte dos fatos e apresentação como consumidora.
- Skill — Sistema de Design v3.2, Design Tokens v3.5 e Catálogo de Componentes v4.0: autoridade da futura implementação visual.
- Staging de publicação v0.1: única fronteira para blocos PUBLIC/INTERNAL.

## Modelo de composição

O adaptador organiza dados já tipados em coleções de apresentação:
- identidade e janela da viagem;
- locais;
- cidades-base, bate-voltas e demais VisitGroups;
- etapas de rota ordenadas por `sequence`;
- DayPlans ordenados por `day_number`, com cada entrada `item_ref` resolvida para Activity, TransportLeg ou Excursion tipada (sequência, modalidade, locais, certeza, notas e exceções quando aplicáveis);
- itens de orçamento;
- fichas editoriais tipadas;
- mídia cuja visibilidade é explicitamente `public`, resolvida por MediaUsage → MediaAsset.

A composição não cria identidades, não deduz tipos a partir de headings/classes/texto, não altera valores, não reinterpreta estimativas e não executa código de apresentação.

## Tratamento do legado

Os blocos selecionados pelo staging são representados somente por índice e faixa de origem enquanto não houver uma migração tipada correspondente. O conteúdo original não é copiado para o modelo de publicação.

Construções Liquid, HTML legado, capturas e includes não são executados nem interpretados como templates. Um bloco público ainda não representado por conteúdo editorial tipado mantém a composição em estado `partial`. Isso impede que uma página incompleta seja confundida com publicação equivalente.

## Estados

| Estado | Significado |
|---|---|
| `ready` | Todos os blocos públicos estão representados em dados editoriais tipados; referências necessárias foram resolvidas. |
| `partial` | Há blocos públicos selecionados ainda sem representação editorial tipada. O modelo é útil para preview técnico, não para aceite/publicação. |
| `withheld` | O manifesto ou staging retira a viagem da publicação; nenhuma seção é disponibilizada. |
| `blocked` | Staging inválido, manifesto incompatível ou referências essenciais não resolvidas. |

## Evidência da fonte real — Egito

O dataset persistido contém:
- 7 VisitGroups (3 cidades-base turísticas, 1 conexão de trânsito no Cairo e 3 bate-voltas);
- 3 RouteStages;
- 16 DayPlans;
- 2 TransportLegs;
- 1 Excursion;
- 1 BudgetItem;
- 6 MediaAssets e 6 MediaUsage.

Contém três registros `CityEditorial` (Cairo/Gizé, Aswan e Luxor), com referências resolvidas a `Place` e `VisitGroup`. Não contém ainda registros `AttractionEditorial`, `FoodEditorial`, `RestaurantEditorial` ou `StayEditorial`. As três fichas de cidade representam apenas parte do PUBLIC-01; não tornam o bloco integralmente estruturado. O corpo editorial legado tem cinco blocos PUBLIC selecionados. A inspeção do corpo completo identificou 94 chamadas Liquid `include` em 17 famílias de componentes e 167 blocos `capture`. Portanto, a composição atual deve permanecer `partial`; não há equivalência editorial nem autorização para reutilizar essas chamadas como template.

## Critérios de aceite desta fronteira

1. A função é independente do renderer e não importa Astro, Liquid, HTML, CSS ou filesystem.
2. Apenas dados do dataset e blocos explicitamente selecionados pelo staging podem participar da composição.
3. Ordenação de rota, calendário e atividades usa campos tipados (`sequence`, `day_number`).\n4. Referências de Activity, TransportLeg ou Excursion não resolvidas bloqueiam a composição.
4. Referências de Place e ativos de mídia não resolvidas bloqueiam a composição.
5. Mídia interna/retida não é incluída.
6. Blocos PUBLIC sem representação tipada aparecem na cobertura e mantêm estado `partial`; o conteúdo legado não é copiado.
7. `withheld` não expõe dados de página.
8. Testes sintéticos cobrem ordenação, referências, visibilidade e ausência de cópia do legado; teste de integração valida o dataset real do Egito.

## Implementação integrada — PR #422

O preview Astro isolado está em `apps/astro-preview/` e consome o modelo de composição. O calendário resolve `DayPlan.entries[].item_ref` para Activity, TransportLeg e Excursion, sem copiar fatos para o DayPlan. O preview continua explicitamente `partial`: os cinco blocos PUBLIC ainda têm conteúdo não composto; o PUBLIC-01 contém somente a camada parcial de cidades-base, e os PUBLIC-02–05 ainda não têm representação tipada. O estado parcial não é paridade nem autorização para migrar Marrocos/outros roteiros.

## Próximo gate

A PR #424 integrou apenas três fichas `CityEditorial`; a rastreabilidade precisa distinguir bloco parcialmente estruturado de bloco integralmente estruturado. O próximo recorte de PUBLIC-01 deve mapear ocorrências de atração, gastronomia, restaurante e hospedagem, além de reutilizar a ficha de cidade existente. Antes do dry-run, o parser/adaptador precisa reconhecer de forma não executável e rastreável os blocos Liquid `{% capture %}` e as chamadas `{% include %}`; não usar texto bruto nem executar templates como substituto. A conversão deve ocorrer em memória, com IDs canônicos resolvidos, proveniência por campo e validação de schemas/relações. Só depois da revisão de paridade poderá ser proposta persistência em PR separada. Não alterar a fonte legada, o site Jekyll/GitHub Pages ou o deploy.


## Decisão arquitetural posterior — Publication Plan estruturado

A partir da ADR [Publicação estruturada independente do Markdown](./ADR_Publicacao_Estruturada_Independente_do_Markdown.md), o modelo descrito neste snapshot deixa de ser a direção-alvo para seleção e cobertura. A composição Astro deverá receber `DomainDataset + PublicationPlan`, sem `PublicationStage`.

O staging por marcadores permanece documentado apenas para explicar a implementação transitória e o site Jekyll legado. Ele não será expandido como mecanismo da nova publicação. As próximas entregas devem:

1. definir e validar o schema do Publication Plan;
2. declarar unidades públicas por ocorrência, com estado migrado/pendente e referências tipadas;
3. calcular cobertura pelo plano, não pela quantidade ou faixa de blocos Markdown;
4. migrar o loader e o renderer Astro para consumir somente o modelo estruturado;
5. preservar os marcadores do site legado até o corte autorizado.

Os números e estados registrados acima descrevem a implementação no momento deste snapshot; não devem ser reutilizados como inventário atual sem consultar o dataset e o plano vigentes.


## Implementação posterior — PR #434

A implementação transitória descrita neste snapshot foi substituída no preview Astro pela composição `DomainDataset + PublicationPlan`.

- O plano editorial está em `data/trips/egito/publication.yaml`.
- O schema e o validador semântico garantem IDs únicos, referências tipadas, correspondência de família, estados de visibilidade e cobertura declarada.
- As 15 fichas editoriais atualmente conhecidas permanecem `pending`; o inventário está explicitamente `incomplete`.
- O preview mostra fichas pendentes somente para inspeção técnica. Elas não entram em `editorialItems`, reservado às unidades migradas.
- `apps/astro-preview/src/lib/egypt.ts` não lê mais `trips/egito.md`, não executa parser híbrido e não chama staging por marcadores.

O escopo do Publication Plan v1 é editorial. Os dados canônicos de rota, bases, calendário, orçamento e mídia continuam sendo compostos diretamente do dataset; sua inclusão no controle integral de publicação ainda precisa ser concluída antes de qualquer corte público. Esta implementação não altera o Jekyll, os marcadores legados ou o conteúdo Markdown.
