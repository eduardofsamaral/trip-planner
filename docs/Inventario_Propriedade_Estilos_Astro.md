# Inventário de propriedade dos estilos Astro

> Issue de referência: [#496 — Migrar e consolidar estilos globais nos componentes Astro](https://github.com/eduardofsamaral/trip-planner/issues/496)  
> Estado deste inventário: migração incremental. Os lotes registrados nas seções 9.10–9.35 foram integrados em `main`, incluindo BaseLayout, componentes de domínio, composição de página, contratos compartilhados, RegionCard, DailyTimeline, EmergencyContacts, VisaCard, TransportComparison, Budget, orientação prática, voos internacionais, auditorias de transporte/circuitos/preços, ClassificationBadge, landing Astro, VisitCard Liquid, homepage/catálogo Jekyll, contratos editoriais legados e estilos residuais de página. A seção 9.36 registra a remoção adicional dos estilos do shell Minima e dos auxiliares do catálogo Jekyll da folha global Astro.

## 1. Escopo e fronteira

A aplicação Astro está isolada em `apps/astro-preview`. O layout `src/layouts/BaseLayout.astro` importa `src/styles/global.css` e sua folha própria `src/layouts/BaseLayout.css`. A folha global importa os tokens gerados e `editorial-contracts.css`. A folha `preview-components.css` foi removida após transferir os estilos da landing para `pages/index.css`. A PR #566 removeu os contratos residuais de navegação documental, breadcrumb e chips de abertura; esta PR remove os estilos restantes identificados como exclusivos do shell Minima/Jekyll e dos auxiliares do catálogo.

A coexistência com Jekyll/Liquid é intencional durante a migração: arquivos em `assets/main.scss`, `_sass/` e `_includes/` continuam atendendo o site publicado e não podem ser removidos enquanto houver consumidores legados. **Isso não autoriza dependência do Astro sobre o build Jekyll.** A decisão arquitetural registrada na seção 10 determina que o Astro não consuma nenhum artefato produzido pelo build Jekyll. A extração atual de tokens a partir de `assets/main.scss` é uma dependência transitória a eliminar; a migração para fonte e pipeline próprios do Astro ocorrerá após concluir a migração dos componentes.

## 2. Inventário das folhas carregadas globalmente

| Folha | Evidência na versão consultada | Responsabilidade atual observada | Destino pretendido |
|---|---:|---|---|
| `styles/global.css` | 1,663 caracteres; regras-base de runtime e entrada global | Imports, fonte Manrope, reset/box-sizing, base de html/body, links, foco, controles, imagens, headings e seleção | Permanecer como entrada global mínima; remover imports de estilos de componentes após migração |
| `styles/design-tokens.generated.css` | Gerada por `scripts/extract-design-tokens.mjs` antes de check/build/dev | Tokens derivados do bloco `:root` de `assets/main.scss`; não é artefato versionado na árvore consultada | Continuar global, com geração determinística; não duplicar tokens em folhas locais |
| `styles/editorial-contracts.css` | 3,062 caracteres após a consolidação do lote 9.36 | Contratos visuais compartilhados e regras editoriais ativas; sem tokens ou reset/base duplicados | Manter apenas contratos transversais com consumidores Astro comprovados |
| `styles/preview-components.css` | Removida nesta etapa | Estilos específicos da landing (`.landing`, `.eyebrow`, `h1`, `.link-card`) | [x] Transferidos para `pages/index.css`; a folha deixou de ser importada globalmente e foi removida |

Os números de seletores são uma contagem sintática inicial de blocos de regra, não uma contagem de seletores CSS atômicos: grupos separados por vírgula contam como um bloco. Regras aninhadas, `@media`, pseudo-estados e seletores compostos precisam ser preservados na análise de migração.

## 3. Proprietários Astro já existentes

| Componente / domínio | Folha própria | Contrato de apresentação observado | Próxima ação |
|---|---|---|---|
| BaseLayout | `layouts/BaseLayout.css` | Cabeçalho, navegação, rodapé e container do shell | [x] Propriedade local; desktop/mobile validados na PR #504 |
| Attraction | `components/Attraction/Attraction.css` | `.experience-card*`, galeria, prioridade, detalhes e indicadores | [x] Propriedade local; estilos duplicados removidos das folhas globais Astro; Liquid preservado |
| Budget | `components/Budget/Budget.css` | Detalhamento de itens e categorias | Separar do resumo financeiro; verificar regras compartilhadas com composição da página |
| City | `components/City/City.css` | `.trip-city-chapter*` e variantes de circuito | [x] Propriedade local; wrappers de composição migrados para `TripPageTemplate.css` |
| DailyTimeline | `components/DailyTimeline/DailyTimeline.css` | Linha do tempo diária, entradas, logística e variante circuito | Manter como propriedade do componente |
| ExcursionOverview | `components/ExcursionOverview/ExcursionOverview.css` | Resumo/grade de bate-voltas, rota, período e estado | Manter como propriedade do componente |
| ExcursionCards | `components/ExcursionCards/ExcursionCards.css` | Cards e destinos de excursões | [x] Folha externa criada; contratos globais removidos; tokens semânticos aplicados |
| Food | `components/Food/Food.css` | Fichas gastronômicas, detalhes e carrossel | Identificar estilos compartilhados de chip/info-section sem duplicá-los |
| Indicator | `components/Indicator/Indicator.css` | `.atlas-indicator*` | Manter como propriedade do primitivo; conferir estilos residuais e contratos de atração |
| IntercityRoute | `components/IntercityRoute/IntercityRoute.css` | Painel sequencial no Egito; carrossel preservado para consumidores ainda não migrados | [x] Contrato local; estilos sem consumidor Astro removidos apenas das folhas Astro; Liquid preservado |
| Restaurant | `components/Restaurant/Restaurant.css` | `.restaurant-card*`, detalhes e variantes compactas | Extrair apenas padrões realmente compartilhados com Stay para módulo comum |
| Stay | `components/Stay/Stay.css` | `.stay-card*`, adequação, indicadores, fontes e detalhes | Extrair apenas padrões realmente compartilhados com Restaurant para módulo comum |
| TripBudgetSummary | `components/TripBudgetSummary/TripBudgetSummary.css` | Resumo financeiro e categorias agregadas | Manter distinto do componente Budget |
| TripGallery | `components/TripGallery/TripGallery.css` | Figuras editoriais, legendas, créditos, licenças e variantes opening/single/collection | [x] Extraído do template; consumido por Egito e Marrocos |\n| TripPageTemplate | `components/TripPageTemplate.css` | Abertura, fatos, percurso, mapa, hierarquia editorial, navegação entre bases e slots | [x] Composição migrada; não é proprietário da galeria |
| EmergencyContacts | `components/EmergencyContacts.css` | Contatos de emergência e canais | Manter como propriedade do componente |

Componentes Astro sem folha própria identificada nesta amostra: `EditorialSections` e `DayTripCards`. Isso não prova ausência de estilo: parte da apresentação pode estar em folhas globais ou herdada de contratos compartilhados. O inventário de consumidores precisa fechar essa lacuna antes de qualquer remoção.

## 4. Mapa inicial de responsabilidade das regras globais

| Grupo de seletores / classes | Consumidor ou contexto Astro identificado | Proprietário proposto | Observação / risco |
|---|---|---|---|
| `.site-header`, `.site-title`, `.site-nav__links`, `.site-footer`, `.footer-*`, `.wrapper` | `BaseLayout.astro` | `layouts/BaseLayout.css` | [x] Extraído das duas folhas globais Astro |
| `.site-nav .page-link`, `.page-content`, `.page-content > p > img` | Shell do tema Minima/Jekyll; não emitidos pelo `BaseLayout.astro` nem pelas páginas Astro | `assets/main.scss` (legado) | [x] Removidos de `editorial-contracts.css`; preservados no SCSS legado |
| `.catalog-empty`, `.catalog-empty[hidden]`, `.catalog-note` | `index.md` (homepage/catálogo Jekyll) | `assets/main.scss` (legado) | [x] Auxiliares exclusivos do catálogo; removidos da folha global Astro e preservados no SCSS |
| `.section-eyebrow` | `_layouts/trip.html`, includes Liquid e `index.md`; sem emissão em arquivos Astro | `assets/main.scss` (legado) | [x] Removido da folha global Astro; preservado para os consumidores Jekyll |
| `.trip-page--egypt .trip-content` | `_layouts/trip.html`; a página Astro tem `trip-page--egypt`, mas não emite o descendente `.trip-content` | `assets/main.scss` (legado) | [x] Seletor não correspondia ao markup Astro; removido da folha global e preservado no SCSS |
| `.landing`, `.landing .eyebrow`, `.landing h1`, `.landing .link-card*` | `pages/index.astro` | `pages/index.css` | [x] Folha importada exclusivamente pela página; seletores de título e eyebrow escopados ao landing |
| `.trip-page`, `.trip-content`, `.trip-gallery*`, `.trip-facts*`, `.trip-route*`, `.trip-map*`, `.trip-city-section`, `.trip-city-navigation`, `.catalog-heading` | `TripPageTemplate.astro` e slots de Egito/Marrocos | `components/TripPageTemplate.css` | [x] Composição migrada; `.trip-page--egypt` permanece como exceção de página e será tratada com o CSS específico do destino |
| `.experience-card*` | `Attraction.astro` | Attraction | Regras equivalentes já existem em `Attraction.css`; há duplicação/precedência a resolver |
| `.trip-city-chapter*` | `City.astro` | City | Regras também aparecem em `City.css` e nas folhas globais |
| `.trip-bases--route`, `.trip-base__transfer*` | `IntercityRoute.astro` | IntercityRoute | [x] Contratos de etapa migrados; wrappers e regras sem consumidor Astro tratados separadamente |
| `.financial-indicator*`, `.trip-fact*` | Abertura e síntese da página de roteiro | `components/TripPageTemplate.css` | [x] Apresentação uniforme movida; sem unificar contratos semânticos nem absorver `.atlas-indicator` |
| `.atlas-chip*`, `.info-section*`, `.entity-card*` | Food, Restaurant, Stay e demais fichas | Módulos compartilhados Astro explícitos | Candidatos a `styles/shared/`; confirmar markup e variações reais antes de extrair |
| `.excursion-list*`, `.excursion-card*`, `.excursion-place*` | ExcursionCards e composição de roteiro | ExcursionCards | A folha global não deve continuar como proprietária se o componente tem API própria |
| `.home-hero*`, `.trip-overview`, `.overview-stat*`, `.atlas-button`, `.atlas-text-link`, `.catalog-*`, `.trip-card*`, `.status-pill`, `.status--*` | Homepage e catálogo Jekyll (`index.md`) | `assets/main.scss` (legado) | [x] Consumidor exclusivo Jekyll confirmado; removidas de `editorial-contracts.css`, preservadas no SCSS legado. `.section-eyebrow` permanece por ter consumidor Astro |
| `.project-navigation` | Navegação documental em `index.md` (Jekyll) | `assets/main.scss` (legado) | [x] Removido da folha global Astro; preservado no SCSS legado |
| `.trip-breadcrumb` | Navegação estrutural em `_layouts/trip.html` (Jekyll) | `assets/main.scss` (legado) | [x] Removido da folha global Astro; preservado no SCSS legado |
| `.experience-region` | Nenhum consumidor Astro ou markup Liquid/Markdown identificado na busca | `assets/main.scss` (legado, preservado) | [x] Removido da folha global Astro por ausência de consumidor na camada Astro; não remover do legado nesta etapa |
| `.trip-summary-chips` | Abertura do roteiro Egito em `pages/egito/index.astro` | `components/TripPageTemplate.css` | [x] Movido da folha global para a folha do template, que envolve o slot `opening-copy`; regra Liquid equivalente preservada no SCSS |
| `.ticket-reference*`, `.ticket-status*`, `.table-scroll` | Tabelas e referências de ingressos em `trips/egito.md` e `trips/marrocos.md` | `assets/main.scss` (legado) | [x] Removidos da folha global Astro; preservados no SCSS e no conteúdo Jekyll |
| `.trip-section-subtitle` | Subtítulos editoriais nos roteiros Markdown legados | `assets/main.scss` (legado) | [x] Sem emissão Astro; removido da folha global e preservado no SCSS |
| `.atlas-alert*` | `_includes/components/alert.html` | `assets/main.scss` (legado) | [x] Include Liquid confirmado; removido apenas da folha global Astro |
| `.seasonal-comparison*` | `_includes/trip/seasonal-comparison.html` e conteúdo dos roteiros | `assets/main.scss` (legado); Astro usa `.astro-seasonal-comparison*` | [x] Contratos distintos; removido somente o contrato Liquid da folha global |
| `.trip-summary-grid`, `.trip-summary-card*`, `.trip-summary-total`, `.trip-summary-callout*`, `.trip-excursion-facts*`, `.flight-comparison` | Estilos de síntese/voos legados; sem markup Astro atual identificado | `assets/main.scss` (legado) | [x] Removidos da folha global Astro; estilos legados preservados |

A matriz distingue contratos já migrados de candidatos ainda em diagnóstico. Os itens marcados [x] têm proprietário local confirmado; os demais não autorizam remoção até concluir o inventário de consumidores.

## 5. Sobreposições e riscos confirmados

1. `global.css` importa `editorial-contracts.css`, que mantém contratos compartilhados ainda não migrados. Os estilos da landing foram extraídos para `pages/index.css`; a folha `preview-components.css` foi removida. O shell e a composição dos roteiros já foram retirados das folhas globais.
2. Os contratos `.experience-card*`, `.trip-city-chapter*`, `.trip-bases--route*` e `.excursion-card*` já têm proprietários locais; a fiscalização estrutural impede retorno dos seletores removidos às folhas globais.
3. A composição de página (`.trip-page`, galeria, fatos, percurso, mapa, headings e tabs) agora pertence a `TripPageTemplate.css`; `.trip-page--egypt` permanece como exceção explícita.
4. `editorial-contracts.css` ainda reúne contratos compartilhados candidatos a extração (`.atlas-chip*`, `.info-section*`, `.entity-card*`) e regras de páginas não migradas.
5. `preview-components.css` foi removida. A landing possui `pages/index.css`, importada somente por `pages/index.astro`; `.landing h1` e `.landing .eyebrow` evitam efeitos globais sobre os títulos e demais conteúdos das páginas de roteiro.
6. `editorial-contracts.css` ainda é carregada globalmente; os próximos lotes devem extrair contratos compartilhados reais para módulos Astro explícitos e manter a compatibilidade com Liquid.
7. `design-tokens.generated.css` é gerada em `predev`, `precheck` e `prebuild`; não editar manualmente nem confundir sua ausência no Git com ausência de tokens em runtime.

## 6. Plano de migração e validação

1. Fechar a matriz seletor → folha atual → consumidor Astro → consumidor legado → proprietário → destino. Incluir regras dentro de media queries, estados, pseudo-elementos e breakpoints. A família da landing foi concluída na seção 9.31; VisitCard legado e cabeçalho de visita foram tratados na seção 9.32.
2. [x] Separar o shell do BaseLayout em folha local; a composição de página e as fichas de domínio continuam pendentes. Cada componente mantém seu CSS local; padrões usados por mais de um componente ficam em módulos compartilhados explícitos.
3. Migrar em lotes funcionais: (a) shell/landing/template; (b) Attraction/City/IntercityRoute; (c) Food/Restaurant/Stay e primitivos compartilhados; (d) orçamento, linha do tempo, excursões, contatos e mapa.
4. Para cada lote, comparar DOM e aparência antes/depois em Egito e Marrocos, desktop e mobile, estados abertos/fechados, foco por teclado e ausência de conteúdo opcional.
5. Remover regras antigas somente após confirmar que os consumidores Jekyll continuam cobertos pelo CSS legado apropriado e que nenhum componente Astro depende da regra removida.
6. Adicionar verificação automatizada que impeça componentes/páginas Astro de dependerem das folhas globais de apresentação ou de seletores legados já migrados. A verificação deve usar allowlist explícita para reset, tokens e contratos compartilhados aprovados.
7. Rodar `npm run format:check`, `npm run check`, `npm run build` e `npm run test:e2e` em `apps/astro-preview`; executar também a suíte estrutural pertinente e as verificações visuais de Egito/Marrocos. Falhas devem ser diagnosticadas por domínio, sem reduzir expectativas.
8. Atualizar este inventário a cada lote, documentando exceções e a evidência de ausência de consumidores antes da remoção.

## 7. Fora do escopo desta etapa

- Não redesenhar componentes nem alterar conteúdo editorial.
- Não antecipar a migração de roteiros que ainda não foram migrados para Astro.
- Não remover estilos usados pelo site Jekyll publicado.
- Não substituir tokens ou criar tokens numéricos sem necessidade semântica.
- Não fazer merge ou deploy sem autorização explícita.

## 8. Estado da execução

- [x] Consultada a issue e a versão atual da `main`.
- [x] Identificadas as folhas globais, seus imports e a ordem de carregamento.
- [x] Identificados componentes Astro com folhas próprias.
- [x] Registradas sobreposições conhecidas e riscos de precedência.
- [x] Inventário inicial de consumidores Liquid para os contratos de componentes principais; falta concluir a busca exaustiva de todos os seletores, templates e consumidores indiretos.
- [x] Primeiro lote de propriedade CSS: shell do `BaseLayout` extraído para `layouts/BaseLayout.css` e integrado à `main` pela PR #504.
- [x] Testes Playwright independentes adicionados para o shell em desktop e mobile.
- [x] Segundo lote: estilos de Attraction e City consolidados nas folhas locais; CSS de composição de página preservado.
- [x] Migração de IntercityRoute e ExcursionCards; composição compartilhada de página transferida para TripPageTemplate.
- [ ] Migração dos contratos compartilhados de Food/Restaurant/Stay (chips, InfoSection e EntityCard), orçamento, timeline, contatos, mapa e landing.
- [x] Verificação automatizada de propriedade para BaseLayout, Attraction e City; ampliar a fiscalização para os demais componentes conforme migração.
- [x] Executar testes, build Astro e validação visual desktop/mobile para o lote BaseLayout (PR #504).
- [x] Executar CI e validação visual para Attraction, City, IntercityRoute e ExcursionCards (PR #505).
- [x] CI do lote TripPageTemplate aprovada (build, 15 testes Playwright, WCAG, fiscalização de tokens, testes estruturais e governança); revisão manual comparativa dos screenshots ainda pendente.
- [x] Atualizar a documentação do lote e registrar evidências da CI.
- [ ] Concluir os demais lotes e a issue.


## 9. Cruzamento com consumidores Jekyll/Liquid

### 9.1 Carregamento legado confirmado

- `_includes/head.html` carrega `/assets/main.css` e `/assets/transport-comparison.css` para o site Jekyll.
- `assets/main.scss` é a fonte de `assets/main.css` e contém, nesta revisão, 702 blocos de regras e 406 nomes de classes distintos (extração sintática por nomes de classe).
- `assets/transport-comparison.scss` importa `_sass/components/_transport-comparison.scss`; essa folha permanece ligada à página Jekyll pelo segundo stylesheet de `_includes/head.html`.
- `_layouts/trip.html` ainda emite `.trip-page`, `.trip-hero`, `.trip-gallery*`, `.trip-route`, `.trip-bases*` e demais estruturas de roteiro. `_includes/header.html` e `footer.html` emitem o shell compartilhado.
- Logo, a folha legada não pode ser removida ou esvaziada nesta issue: ela continua sendo a implementação visual do site publicado.

### 9.2 Classes legadas com consumidor Liquid confirmado

| Classes / contrato | Consumidor Liquid verificado | Situação para a migração |
|---|---|---|
| `.experience-card*`, `.atlas-indicator*` | `_includes/trip/experience-card.html` inclui `components/indicator.html`; o componente emite os elementos `.atlas-indicator*` | Manter em `assets/main.scss` até a troca controlada do renderer Jekyll. A folha Astro local não substitui o CSS legado |
| `.trip-city-chapter*` | `_includes/components/chapter-header.html`, chamado por `trip/city-chapter.html` e `trip/visit-group-chapter.html` | Manter no legado; há implementação Astro em `City.css` |
| `.trip-timeline*` | `_includes/trip/daily-timeline.html` | Não confundir com `.daily-timeline*` de Astro; são contratos de markup diferentes |
| `.emergency-contact*` | `_includes/trip/emergency-contact.html` | Não confundir com `.emergency-contact-card*` do componente Astro |
| `.financial-indicator*`, `.trip-fact*`, `.trip-facts*` | `_includes/trip/trip-facts.html` inclui `financial-indicator.html` e `trip-fact.html` | Manter no legado; são componentes diferentes de `Indicator` e `TripBudgetSummary` |
| `.info-section*` | `_includes/trip/info-section.html`, usado por ExperienceCard, RestaurantCard, StayCard e outros includes | Manter no legado até migrar todos os consumidores Jekyll; avaliar contrato compartilhado Astro separadamente |
| `.atlas-chip*` | `_includes/components/chip.html`, composto por FoodCard, RestaurantCard e StayCard | Manter no legado; o Chip Astro ainda não tem primitivo compartilhado identificado nesta amostra |
| `.food-card--dish*` | `_includes/trip/food-card.html` | Manter no legado; também há implementação Astro em `Food.css` |
| `.restaurant-card*` | `_includes/trip/restaurant-card.html` | Manter no legado; também há implementação Astro em `Restaurant.css` |
| `.stay-card*` | `_includes/trip/stay-card.html` | Manter no legado; também há implementação Astro em `Stay.css` |
| `.trip-map*` | `_includes/trip/map.html`, chamado pelo layout de roteiro | O mapa Astro deve ter CSS próprio; não remover o estilo Jekyll |
| `.visit-card*`, `.trip-visit-chapter*` | `_includes/trip/visit-card.html` e `components/chapter-header.html` | Não presumir equivalência com ExcursionOverview Astro; markup e API precisam ser comparados |

A lista acima registra consumidores encontrados, não necessariamente todos os consumidores de cada seletor. Classes dinâmicas Liquid, includes indiretos e conteúdo Markdown podem ampliar a lista. A confirmação final de ausência de consumidores requer busca no repositório completo, não apenas nos templates mais evidentes.

### 9.3 Sobreposição de nomes entre as implementações

A comparação de nomes de classes encontrou sobreposição entre folhas locais Astro e `assets/main.scss`. Exemplos: Attraction (25 nomes), City (11), Food (24), Indicator (7), IntercityRoute (5), Restaurant (25) e Stay (30). Esses números representam nomes de classe coincidentes, não provam que todas as declarações sejam iguais ou que haja colisão de cascata entre os renderers: o Astro não importa `assets/main.scss`; Jekyll não importa as folhas locais Astro.

A sobreposição relevante para a issue está dentro da aplicação Astro: `editorial-contracts.css` compartilha nomes de classes com Attraction (24), City (11), Food (25), Restaurant (27), Stay (30) e IntercityRoute (5). `preview-components.css` também compartilha nomes com Attraction (9), City (5) e IntercityRoute (2). Esses totais são nomes de classe distintos encontrados em ambos os arquivos; cada par ainda exige comparação de blocos, especificidade, media queries, ordem e estado antes da migração.

Não converter automaticamente nomes coincidentes em um componente compartilhado. Um seletor pode ter semântica histórica igual e estrutura visual diferente nos dois renderers; o contrato compartilhado só deve existir quando a API e a apresentação Astro forem realmente comuns.

### 9.4 Testes e contratos que condicionam a migração

- `tests/test_astro_attraction_indicators.py` exige que Indicator tenha markup e CSS próprios e que os estilos de `.atlas-indicator*` não sejam duplicados em `editorial-contracts.css`. Também atribui o layout da coleção de indicadores ao CSS de Attraction.
- `tests/test_astro_recommended_stay_and_restaurant_spacing.py` verifica regras diretamente em `Stay.css` e `Restaurant.css`, incluindo espaçamento, superfície neutra e classificação.
- Testes legados, como `tests/test_design_token_typography.py`, `tests/test_design_token_contrast.py`, `tests/test_shared_chip_component.py`, `tests/test_experience_card_semantic_api.py` e `tests/test_stay_card_layout.py`, leem `assets/main.scss` e/ou includes Liquid. Eles são evidência de contratos do renderer publicado e não devem ser reescritos para aceitar regressões durante esta issue.
- Os testes E2E Astro verificam o DOM renderizado e os estilos locais de componentes. Devem continuar independentes dos testes estruturais Jekyll.

### 9.5 Critério para mover cada regra

Antes de mover/remover uma regra de `editorial-contracts.css` ou `preview-components.css`:
1. identificar o componente Astro que emite o seletor e todos os seus usos;
2. localizar regras concorrentes em ambas as folhas globais e na folha local;
3. comparar declarações completas e contexto de breakpoint/estado;
4. mover somente a responsabilidade Astro para a folha local ou para um módulo compartilhado Astro com mais de um consumidor real;
5. manter a regra correspondente em `assets/main.scss` enquanto o template Liquid que a consome permanecer ativo;
6. atualizar testes que validam o proprietário da regra e executar os testes estruturais e E2E correspondentes;
7. verificar visualmente Egito e Marrocos em desktop e mobile antes de remover o bloco global.

A coexistência de seletores homônimos nos dois renderers é esperada durante a migração e não é motivo para criar dependência entre eles.


### 9.6 Comparação preliminar de blocos entre CSS Astro

Foi feita uma comparação sintática de regras simples entre cada folha de componente e as duas folhas globais Astro. A contagem abaixo considera correspondências exatas de seletor + corpo de declaração e colisões de seletor com corpo diferente. É um filtro para orientar revisão, não uma substituição de parser CSS: regras aninhadas, grupos de seletores, comentários e contexto de media query exigem conferência no arquivo original.

| Folha de componente | Regras idênticas encontradas nas globais | Colisões de seletor com declarações diferentes | Leitura |
|---|---:|---:|---|
| Attraction | 58 | 28 | Duplicação e divergência em `.experience-card*`; requer consolidar a propriedade e preservar breakpoints/estados |
| City | 22 | 25 | Regras repetidas e variantes responsivas concorrentes em `.trip-city-chapter*` |
| IntercityRoute | 0 | 0 | Não apareceu correspondência exata nessa comparação; nomes compartilhados não significam que o bloco seja duplicado |
| Food | 72 | 40 | Duplicação relevante, mas há diferenças de layout, imagem e detalhes; não remover blocos globais em lote cego |
| Restaurant | 64 | 117 | Muitas colisões, inclusive variantes responsivas e regras de cabeçalho; risco alto de regressão |
| Stay | 92 | 133 | Muitas colisões, incluindo estrutura de foto, topo, detalhes e notas de pesquisa; risco alto de regressão |

A ordem atual em `global.css` importa `editorial-contracts.css` antes de `preview-components.css`. Os CSS locais são importados pelos componentes Astro. Como existem declarações repetidas e divergentes, a migração precisa registrar o estilo efetivo renderizado antes de retirar regras. Não basta comparar nomes de classe nem copiar um bloco isolado.

**Ordem sugerida de execução após o inventário:** começar por um domínio de escopo fechado com consumidor Astro inequívoco; tratar Food, Restaurant e Stay em lote coordenado, porque compartilham Chip/InfoSection e têm grande quantidade de colisões; tratar City e Attraction com snapshots/validação visual próprios; não mexer na implementação Liquid nessa etapa.


## 9.7 Auditoria complementar dos proprietários atuais (28/12/2026)

A inspeção direta dos componentes, folhas locais e testes existentes refinou a seleção do primeiro lote:

- **Indicator já possui propriedade local consolidada.** `Indicator.astro` importa `Indicator.css`; `tests/test_astro_attraction_indicators.py` verifica a API, acessibilidade e estilos locais e exige ausência dos seletores `.atlas-indicator*` em `editorial-contracts.css`. Portanto, Indicator não deve ser tratado como migração pendente. A implementação homônima em `assets/main.scss` continua necessária ao renderer Liquid e não deve ser removida.
- **Attraction permanece duplicada em três camadas Astro.** Foram encontrados blocos `.experience-card*` em `editorial-contracts.css`, `preview-components.css` e `components/Attraction/Attraction.css`. Os blocos não são equivalentes: variam padding, dimensão e ajuste das imagens, hierarquia dos títulos, variantes de prioridade, disclosure e breakpoints. `global.css` importa primeiro `editorial-contracts.css` e depois `preview-components.css`; a folha local do componente também participa da cascata.
- **City também possui sobreposição não equivalente.** `.trip-city-chapter*` aparece nas folhas globais e em `components/City/City.css`. A folha local inclui contratos não reproduzidos integralmente nas globais, como topline, perfil, chegada, variante de circuito e breakpoint específico de 520px.
- **A fronteira de renderer foi confirmada:** `editorial-contracts.css` e `preview-components.css` são importados pelo `global.css` da aplicação Astro. `assets/main.scss` alimenta o site Jekyll e continua atendendo includes Liquid. Não se deve usar a existência de seletores homônimos no SCSS legado como justificativa para preservar duplicações nas folhas globais Astro.

### Consequência para a execução

Indicator está consolidado e sai da fila de migração. Attraction e City seguem como candidatos, mas não é seguro remover blocos por comparação textual simples: as diferenças de declarações, contexto responsivo e ordem de importação podem alterar o resultado visual. Antes de remover regras, comparar o estilo efetivamente renderizado, transferir apenas responsabilidades comprovadamente equivalentes, atualizar testes de propriedade e validar Egito e Marrocos em desktop e mobile.

Esta auditoria foi estática e remota. Nenhuma regra CSS foi movida/removida e nenhum teste/build foi executado nesta etapa. O próximo lote de código deve ocorrer em ambiente capaz de executar as suítes e capturar a validação visual, sem tocar em `assets/main.scss` ou nos templates Liquid.


## 9.8 Fronteira de composição de página versus componente (28/12/2026)

A leitura do markup das páginas Astro mostrou que nem todo seletor relacionado a City deve ser movido para `City.css`:

- `.trip-city-chapter` é markup emitido por `City.astro` e sua apresentação deve ser propriedade local do componente. O componente já importa `City.css`, que implementa a versão mais completa do capítulo, inclusive variante `--circuit` e breakpoint de 520px.
- `.trip-city-section` e `.trip-city-navigation` são wrappers/áreas de composição das páginas (tabs/painéis), não elementos emitidos pelo componente `City`. Em Egito e Marrocos, os painéis são montados nas próprias páginas Astro; o estilo desses wrappers deve pertencer a um módulo de composição de página/tabs, não ser acoplado artificialmente a `City.css`.
- `.trip-content > ... > h4` e regras relacionadas à hierarquia de títulos Markdown têm contrato de conteúdo editorial mais amplo. Não devem ser removidas junto com os estilos de capítulo sem identificar todos os nós gerados por Markdown e os testes que verificam H4/H5.
- `.trip-city-chapter--circuit` é uma variante do mesmo componente City, não uma segunda implementação independente; sua propriedade deve permanecer junto de `City.css` após a consolidação.

**Implicação:** a migração de City deve ser dividida em duas responsabilidades: (1) estilos do markup de City, centralizados em `City.css`; (2) estilos dos wrappers e navegação de abas, mantidos num contrato de composição Astro até existir um módulo explícito de composição/tabs. Não mover wrappers para a folha do componente apenas para reduzir o tamanho do CSS global.

### Limite operacional desta rodada

A integração GitHub disponível nesta execução permite consultar e versionar arquivos, mas não oferece um ambiente local de build/browser para executar as suítes Astro, E2E e capturas de tela. Como o lote de Attraction/City tem risco de regressão visual e a cascata contém blocos divergentes, não foi feita remoção de CSS sem validação. A próxima etapa segura é disponibilizar execução de testes/preview (CI já configurada ou ambiente de desenvolvimento) e então migrar um subconjunto fechado, comparando desktop/mobile. Esta limitação não é evidência de que os testes passam.


## 9.9 Diagnóstico da validação automatizada disponível (28/12/2026)

A workflow `.github/workflows/astro-preview.yml` está ativa e contempla formatação, `npm run check`, build Astro, Playwright e verificações responsivas/acessibilidade. Entretanto, sua execução para esta branch depende de `workflow_dispatch` ou de um evento `pull_request` para `main`. A consulta das execuções associadas à branch não encontrou runs. A integração disponível nesta sessão permite consultar workflows e execuções, mas não expõe a ação de disparo manual; criar PR apenas para disparar CI contrariaria a decisão de não abrir PR sem autorização.

**Resultado verificável:** não há evidência de build/testes passando nesta branch. A migração de CSS continua bloqueada pela necessidade de validar o resultado renderizado. Próximo passo operacional: executar manualmente a workflow no GitHub para esta branch, ou autorizar a abertura de PR (preferencialmente draft) para habilitar a validação por evento, antes de remover blocos globais.


## 9.10 Primeiro lote de propriedade CSS — BaseLayout (28/12/2026)

A primeira extração foi delimitada ao shell efetivamente emitido por `src/layouts/BaseLayout.astro`. A busca de código no escopo `apps/astro-preview/src` confirmou que `.wrapper`, `.site-header`, `.site-title`, `.site-nav__links`, `.site-footer`, `.footer-heading`, `.footer-col-wrapper` e `.site-version` são usados pelo próprio layout e estavam declarados nas duas folhas globais Astro.

**Alteração na branch `refactor/issue-496-shell-css-ownership`:**
- Criada `src/layouts/BaseLayout.css`, importada pelo layout depois de `global.css`.
- Transferidos para a folha local os estilos do container do shell, cabeçalho, navegação, rodapé e metadados de versão, consolidando a cascata efetiva das duas folhas globais. Os breakpoints foram mantidos; declarações de tipografia, espaçamento e borda passaram a consumir tokens semânticos existentes quando havia correspondência.
- Removidos esses seletores das folhas globais Astro. A regra de cor de `blockquote` foi preservada separadamente; `.site-nav .page-link` permaneceu porque não é emitido pelo BaseLayout Astro. O título do site passou a usar `--ds-semantic-font-size-heading-subsection` (1,125rem), em vez do valor local de 1,15rem; os pequenos espaçamentos de navegação foram alinhados aos tokens `space-sm` e `space-2xs`.
- Criado `apps/astro-preview/tests/shell-layout.spec.ts` com testes Playwright independentes para presença do shell em desktop e adaptação/overflow de navegação em viewport estreita.
- Criado `tests/test_astro_base_layout_css_ownership.py` para impedir que os seletores do shell retornem às folhas globais e exigir a importação da folha externa pelo layout.

**Critérios de aceitação:** o shell não deve depender das folhas globais de apresentação; os estilos computados de layout e navegação devem permanecer funcionais em desktop e mobile; o rodapé deve continuar visível; nenhum CSS Liquid/Jekyll ou conteúdo de roteiro deve ser alterado.

**Validação concluída na PR #504 (merge commit `a15866b9f1fd958d73ddddb963af90e35ab4a631c20c0f1b6106625659e672f0`; commit de código validado `37be62519ac8cf39538541e6fb2b28ce8862e8b74eabf929ae589a99215d93cc`):** a workflow Astro passou em formatação, typecheck, build, verificação de stylesheet autossuficiente e Playwright de acessibilidade/responsividade. A suíte Python executou 160 testes (`OK`, 17 skipped), incluindo os três testes estruturais `BaseLayoutCssOwnershipTests`; a governança de Skills passou; a construção Jekyll/Pages concluiu com sucesso e a etapa de publicação foi ignorada por ser evento de PR. Os screenshots do artefato foram inspecionados em desktop e mobile para Egito e Marrocos: cabeçalho, navegação e quebra responsiva permaneceram legíveis, sem overflow horizontal observado. Artefato `egypt-astro-preview` do run Astro 52343574319. A PR #504 foi mesclada em 28/12/2026; não houve deploy.

## 9.11 Segundo lote de propriedade CSS — Attraction e City (28/12/2026)

**Base consultada:** `main` no commit `a15866b9f1fd958d73ddddb963af90e35ab4a631c20c0f1b6106625659e672f0`, após a integração da PR #504.

**Fontes normativas consultadas antes da implementação:**

| Fonte | Versão | SHA do arquivo na main |
|---|---:|---|
| `docs/Skill_Sistema_de_Design.md` | 3.4 | `155b1d76ddda779f5e1839ebd88cfe10564776954190cc7a8fe6edf7ecc24681` |
| `docs/Design_Tokens.md` | 3.6 | `786a1573ef2ece17507d2cbf5386237c0c4bc0193b2369321fc68612b1c7b76d` |
| `docs/Catalogo_de_Componentes.md` | 4.0 | `0780ce2cd8933d6bea8430ac1b87afb45170ecff2727e363da1c764c48c8ce3f` |
| `docs/Skill_Apresentacao_Editorial_de_Roteiros.md` | 6.18 | `1648ef74f8bd65ccd62fe78ee62110dddf117bbbbb584ae4f5cbda7755f66cdd` |
| `docs/Contrato_Editorial_Roteiros.md` | 3.3 | `e0663d22044ad0ae6ffcefbbc5ca016db09551291a9cca707ad096f44e8e5d4e` |
| `docs/Contrato_Template_Editorial_Astro.md` | 2.1 | `da957470c080ae4a86e33245db75dc4e275cc0718def8794dbb5c59f1d012e74` |
| `docs/Skill_Estrategia_de_Testes_E2E_de_Roteiros.md` | 1.0 | `feb3dd6d648bd07c7b757096fc4c170a5fe23c53792ff97b9cdfeff380effce1` |
| `docs/Protocolo_Obrigatorio_de_Execucao_das_Skills.md` | 1.0 | `303046f26ef97c2d0193e373ea35bc9678dd7fcc989b6f5ce8d5390a7b7d6094` |

### Attraction

A auditoria confirmou que `Attraction.astro` importa `Attraction.css` e emite os elementos `.experience-card*`. A folha local já contém os contratos de card, prioridade, imagem, galeria, indicadores, disclosure e detalhes. Os blocos equivalentes nas folhas globais Astro criavam uma segunda fonte de apresentação e dependência da ordem de importação.

- Removidas as regras específicas `.experience-card*` de `editorial-contracts.css` e `preview-components.css`.
- O estilo `.experience-card__official-action` não é emitido por `Attraction.astro`; por isso, foi removido das folhas Astro, sem recriá-lo no componente. O contrato legado permanece em `assets/main.scss` para o include Liquid.
- O contrato de link oficial de restaurante foi mantido em `editorial-contracts.css`; não foi absorvido por Attraction.
- Os contratos Jekyll/Liquid em `assets/main.scss` e includes legados permanecem inalterados.

A comparação dos screenshots de Egito/Marrocos da PR #504 (antes) com a primeira execução da PR #505 (depois) revelou diferenças de apresentação em placeholders de imagens de Attraction. A auditoria da cascata identificou declarações efetivas que existiam apenas no CSS global e não na folha local: `min-width: 0` do card, `line-height` do título, `display/width` da figura e `overflow`, `border-radius` e fundo neutro da imagem protagonista. Essas propriedades foram incorporadas a `Attraction.css` para preservar o resultado visual anterior, sem restaurar os seletores globais. Os valores locais que já prevaleciam pela cascata foram mantidos.

### City e composição de página

A auditoria confirmou que `City.astro` importa `City.css` e emite `.trip-city-chapter*`. A folha local possui o capítulo completo, incluindo topline, identidade, perfil, chegada, variante `--circuit` e regras responsivas.

- Removidas as regras específicas `.trip-city-chapter*` das duas folhas globais Astro.
- Preservados `.trip-city-section` e `.trip-city-navigation` em `preview-components.css`: são wrappers de composição/tabs emitidos pelas páginas, não pelo componente City.
- Preservados os seletores de hierarquia Markdown sob `.trip-content`; eles não pertencem ao CSS do capítulo.
- Nenhum template Jekyll/Liquid ou conteúdo de roteiro foi alterado.

### Testes e critérios de aceitação

Foi criado `tests/test_astro_domain_component_css_ownership.py` com testes `unittest` para:
1. exigir que Attraction importe sua folha externa e seja o único proprietário dos seletores `.experience-card*`;
2. exigir que City importe sua folha externa e seja o único proprietário dos seletores `.trip-city-chapter*`;
3. garantir que o estilo legado de ação oficial permaneça em `assets/main.scss` e não seja tratado como markup do componente Astro;
4. garantir que os wrappers de composição permaneçam no CSS de página e o estilo compartilhado de links oficiais de restaurante permaneça disponível.

**Atualização da validação — 28/12/2026:**

- No head anterior ao ajuste de preservação visual: suíte Python — **164 testes OK, 17 skipped**, incluindo os quatro testes `DomainComponentCssOwnershipTests`; execução #52346852132.
- Fiscalização de Design Tokens: passou na execução #52346852132.
- Governança de Skills: **Required Skills evidence passou** na execução #52346900593.
- Build Astro, verificação de stylesheet autossuficiente e Playwright: passaram na execução #52346852050; **15 testes E2E aprovados**, incluindo desktop/mobile de Egito e Marrocos e auditorias WCAG 2.1 A/AA.
- Build Jekyll/Pages: passou na execução #52346852081; etapa de publicação foi ignorada por ser evento de PR, sem deploy.
- Os screenshots de baseline da PR #504 e da PR #505 foram comparados. A diferença dos placeholders de Attraction foi corrigida no commit seguinte com as propriedades globais efetivas que faltavam na folha local. Esse ajuste final aguarda nova CI e nova inspeção visual; não declarar equivalência até a nova evidência.


## 9.12 Terceiro lote de propriedade CSS — composição compartilhada da página (28/12/2026)

**Base original do lote:** `main` no commit `14bc13624a8e97256ff4d6b692562c0bcf6f44bcd5515b4a7d29d1997671734b`, após merge da PR #505. A branch foi atualizada com o commit de documentação da decisão arquitetural em `main` (`408914d8bb7c065aa1ba67467506049b9c674c573381755585405e516753cd63`).

**Fontes normativas consultadas:**
- `docs/Skill_Sistema_de_Design.md` — versão 3.4, SHA `155b1d76ddda779f5e1839ebd88cfe10564776954190cc7a8fe6edf7ecc24681`.
- `docs/Design_Tokens.md` — versão 3.6, SHA `786a1573ef2ece17507d2cbf5386237c0c4bc0193b2369321fc68612b1c7b76d`.
- `docs/Contrato_Template_Editorial_Astro.md` — versão 2.1, SHA `da957470c080ae4a86e33245db75dc4e275cc0718def8794dbb5c59f1d012e74`.
- `docs/Skill_Estrategia_de_Testes_E2E_de_Roteiros.md` — versão 1.0, SHA `feb3dd6d648bd07c7b757096fc4c170a5fe23c53792ff97b9cdfeff380effce1`.
- `docs/Protocolo_Obrigatorio_de_Execucao_das_Skills.md` — versão 1.0, SHA `303046f26ef97c2d0193e373ea35bc9678dd7fcc989b6f5ce8d5390a7b7d6094`.

### Propriedade consolidada

A leitura do template confirmou que `TripPageTemplate.astro` é importado pelos dois roteiros e envolve os slots de abertura, percurso, agrupamentos e seções transversais. Sua folha local já existia, portanto foi ampliada para assumir os contratos de composição que eram carregados globalmente.

- Transferidos de `editorial-contracts.css` e `preview-components.css` para `TripPageTemplate.css` os estilos de `.trip-page`, `.trip-gallery*`, `.trip-facts*`, `.trip-route*`, `.trip-content*`, `.trip-city-section`, `.trip-city-navigation`, `.trip-map*`, `.catalog-heading`, `.trip-fact*` e `.financial-indicator*`.
- Foram preservadas as regras, declarações, media queries e a ordem relativa de precedência dos dois arquivos de origem; a migração não redesenhou os componentes nem alterou conteúdo.
- A folha local é carregada pelo próprio `TripPageTemplate.astro`, sem adicionar import redundante às páginas consumidoras.
- Permanecem em `preview-components.css` os estilos de landing (`.landing`, `.link-card`) e o eyebrow genérico. Permanecem em `editorial-contracts.css` os contratos compartilhados ainda não migrados, incluindo `.atlas-chip*`, `.info-section*` e `.entity-card*`.
- O seletor específico `.trip-page--egypt .trip-content` não foi absorvido pelo template compartilhado: continua identificado como exceção de página para uma etapa própria. Nenhum arquivo Jekyll/Liquid, `assets/main.scss`, dado ou conteúdo de roteiro foi alterado.

### Testes e validação

- Atualizado `tests/test_astro_domain_component_css_ownership.py`: o teste de City agora exige os wrappers de página na folha do template; novo teste exige os seletores de composição na folha local e impede que voltem às duas folhas globais.
- CI no head `6098fd4f5af8bae5630e653dda2fc0baff2420f011cee6589b266369c6779a73`: formatação, typecheck, build Astro, stylesheet autossuficiente, preview no base path, 15 testes Playwright (Egito/Marrocos desktop/mobile), WCAG 2.1 A/AA, suíte Python (167 testes, 17 skipped), fiscalização de Design Tokens e governança de Skills passaram.
- Workflows: Astro #52369268310; testes e tokens #52369268433; Skills #52369268280; GitHub Pages/Jekyll #52369268272. Publicação ignorada por ser evento de PR; nenhum deploy realizado.
- Screenshots de Egito e Marrocos foram gerados nos artefatos da CI. A comparação visual manual contra a baseline ainda precisa ser feita; não declarar equivalência visual antes dessa revisão.
- O teste de imagem principal do Egito foi ajustado para rolar a imagem `loading="lazy"` até a viewport antes de verificar `complete` e `naturalWidth`; isso preserva a exigência de carregamento real e evita depender do carregamento antecipado de mídia fora da viewport.
- As alterações estão na PR #506, aberta e não mesclada. A branch está sincronizada com `main`; nenhum merge ou deploy foi realizado.

### Exceções temporárias de preservação — TripPageTemplate (PR #506)

A transferência de composição para `TripPageTemplate.css` é uma migração de propriedade, não uma revisão visual. As declarações marcadas com `design-token-exception:` preservam valores efetivos da cascata anterior: placeholder e fundo do mapa, raio e transição da galeria, overlay fotográfico, contraste das legendas e escalas tipográficas contextuais. Os tokens atuais não oferecem equivalência comprovada para todos esses papéis; substituir por aproximação nesta etapa mudaria a apresentação sem baseline visual validado. As exceções são locais, explícitas e fiscalizadas pelo validador; não autorizam novos usos desses valores em componentes. Revisar cada exceção em lote visual próprio, com screenshots de Egito e Marrocos em desktop/mobile, antes de removê-la ou propor token compartilhado.

## 10. Decisão arquitetural: independência do Jekyll e migração futura dos tokens

**Decisão registrada em 28/12/2026:** a aplicação Astro deve ser totalmente independente do build Jekyll. O Astro não deve consumir nenhum artefato produzido por esse build, direta ou indiretamente: CSS, tokens gerados, arquivos intermediários, templates, scripts de geração ou dependências de execução/build.

A situação atual descrita neste inventário — em que `design-tokens.generated.css` é gerado a partir de `assets/main.scss` — representa uma dependência transitória que precisa ser eliminada. A documentação anterior que tratava `assets/main.scss` como fonte oficial também para o Astro fica superada por esta decisão. Essa fonte permanece válida para o legado Jekyll enquanto houver consumidores Liquid, mas não é a arquitetura-alvo do Astro.

### Sequência aprovada

1. **Etapa atual — migração dos componentes:** concluir a migração de componentes e estilos Astro sem ampliar dependências do build Jekyll. Preservar os arquivos e o pipeline Jekyll necessários aos consumidores ainda não migrados.
2. **Etapa futura — tokens próprios do Astro:** somente depois de concluir a migração dos componentes, estabelecer uma fonte normativa de tokens e um pipeline de geração/validação próprios do Astro. Planejar a transição sem quebrar o legado Jekyll, que continuará usando sua própria fonte durante a coexistência.
3. **Etapa de descontinuação — remoção do Jekyll:** remover build, scripts e artefatos Jekyll apenas quando não houver consumidores legados e os testes demonstrarem que Astro funciona integralmente sem eles.

### Regras de implementação durante a transição

- Não adicionar imports Astro de arquivos gerados pelo build Jekyll nem comandos Astro que executem scripts pertencentes ao pipeline Jekyll.
- Não tratar `assets/main.scss` como fonte de tokens do Astro na arquitetura-alvo.
- Não duplicar ou migrar prematuramente todo o catálogo de tokens nesta etapa; a migração tem sequência própria após os componentes.
- Ao tocar na configuração de build, imports globais ou tokens, verificar e testar a origem de cada artefato consumido pelo Astro.
- Manter explícita a dependência transitória existente até sua substituição, sem confundi-la com uma dependência arquitetural aceitável.
- A remoção de arquivos Jekyll continua condicionada à ausência comprovada de consumidores Liquid; independência do Astro não autoriza quebrar o site legado.

**Critério de conclusão:** o build, preview, testes e runtime Astro devem gerar e consumir seus próprios estilos/tokens sem executar, importar ou ler qualquer saída do build Jekyll. Essa independência deve ser demonstrada por testes automatizados antes da remoção do Jekyll.

## 9.13 Remoção do componente obsoleto DayTripCards e próximo lote

A busca de referências no repositório confirmou que `DayTripCards` não possui import ou consumidor em páginas Astro, testes ou outros componentes. As páginas atuais de Egito e Marrocos utilizam `ExcursionOverview` para o resumo e `ExcursionCards` para as fichas completas dos bate-voltas/excursões.

- Removido `apps/astro-preview/src/components/DayTripCards/DayTripCards.astro` por estar obsoleto e sem consumidores.
- Não foi removido `DayTripOverview`: a busca indica referência em teste de compatibilidade do fluxo Liquid legado, portanto sua exclusão exige auditoria distinta.
- Adicionada verificação estrutural em `tests/test_astro_domain_component_css_ownership.py` para impedir a reintrodução do componente obsoleto e exigir que os componentes atuais importem suas folhas CSS próprias.
- Próximo lote de propriedade CSS: `Food`, `Restaurant` e `Stay`. Os três já importam folhas locais, mas ainda coexistem com blocos de mesmo domínio em `editorial-contracts.css`. A migração deve consolidar a cascata efetiva nas folhas locais, preservando contratos realmente compartilhados (como `.atlas-chip*` e `.info-section*`) e removendo somente seletores cuja propriedade local esteja comprovada.

A migração CSS de Food/Restaurant/Stay ainda não foi aplicada nesta revisão; este inventário não a declara concluída.

## 9.14 Quarto lote de propriedade CSS — Food, Restaurant e Stay (28/12/2026)

**Base:** `main` no commit `267006edd619a50f480710db2ed8c709a2eb05774379fb60a96ffa64c636d622`, após integração da PR #520.

**Fontes normativas consultadas:**
- `docs/Skill_Sistema_de_Design.md` — versão 3.4, SHA `155b1d76ddda779f5e1839ebd88cfe10564776954190cc7a8fe6edf7ecc24681`.
- `docs/Design_Tokens.md` — versão 3.6, SHA `786a1573ef2ece17507d2cbf5386237c0c4bc0193b2369321fc68612b1c7b76d`.
- `docs/Catalogo_de_Componentes.md` — versão 4.0, SHA `0780ce2cd8933d6bea8430ac1b87afb45170ecff2727e363da1c764c48c8ce3f`.
- `docs/Skill_Apresentacao_Editorial_de_Roteiros.md` — versão 6.18, SHA `1648ef74f8bd65ccd62fe78ee62110dddf117bbbbb584ae4f5cbda7755f66cdd`.
- `docs/Contrato_Template_Editorial_Astro.md` — versão 2.1, SHA `da957470c080ae4a86e33245db75dc4e275cc0718def8794dbb5c59f1d012e74`.
- `docs/Protocolo_Obrigatorio_de_Execucao_das_Skills.md` — versão 1.0, SHA `303046f26ef97c2d0193e373ea35bc9678dd7fcc989b6f5ce8d5390a7b7d6094`.

### Propriedade consolidada

- Regras específicas de `.food-card*` foram movidas de `styles/editorial-contracts.css` para `components/Food/Food.css`.
- Regras específicas de `.restaurant-card*` foram movidas para `components/Restaurant/Restaurant.css`.
- Regras específicas de `.stay-card*` foram movidas para `components/Stay/Stay.css`.
- Regras combinadas entre domínios foram divididas por seletor: a parte Restaurant fica em Restaurant.css, a parte Stay em Stay.css e os seletores `.region-card*` permanecem no contrato global até a migração de seu consumidor.
- Foram preservadas declarações, media queries, variantes, estados, regras de fallback e a ordem relativa das regras transferidas. O CSS migrado foi posicionado antes das regras locais existentes, mantendo os overrides específicos que já compunham a cascata.
- As 35 declarações visuais sem token exato identificadas pela fiscalização foram marcadas individualmente como exceções temporárias de preservação, sem mudar seus valores. Cada comentário registra que a revisão visual/tokenização deve ocorrer em lote próprio; o validador não foi alterado nem enfraquecido.
- `global.css` continua importando `editorial-contracts.css`, pois ainda contém contratos compartilhados Astro (`.atlas-chip*`, `.info-section*`, `.entity-card*`) e estilos de domínios ainda não migrados. Nenhum import global foi removido.
- Nenhum arquivo Liquid/Jekyll, `assets/main.scss`, token, dado ou conteúdo de roteiro foi alterado. Não foi criada uma abstração visual unificada entre Food, Restaurant e Stay.

### Testes e validação

- Adicionado teste estrutural que verifica os imports locais, a existência de estilos em cada folha, a ausência dos três grupos de seletores no CSS global e a preservação dos contratos compartilhados e de RegionCard.
- A tabela de colisões da auditoria inicial permanece como registro histórico; este lote substitui sua conclusão de que a migração ainda precisava ser feita em lote cego.
- Build Astro, testes Python, fiscalização de tokens, Playwright desktop/mobile e validação de acessibilidade devem passar no CI desta PR. Screenshots ainda precisam de revisão visual comparativa antes de declarar equivalência visual.

### Estado

Alterações propostas na PR deste lote, sem merge ou deploy. A migração de `.atlas-chip*`, `.info-section*` e `.entity-card*` permanece fora do escopo: são contratos compartilhados ainda utilizados por outros domínios.

## 9.15 Correção da responsividade da galeria editorial (28/12/2026)

A inspeção visual do preview do Egito mostrou a galeria de abertura empilhada em uma única coluna em viewport desktop. A causa foi a presença de dois overrides finais de `.trip-gallery` sem `@media`: o override de duas colunas e, por último, o de uma coluna. A última declaração prevalecia em todas as larguras, anulando a composição desktop de três colunas definida anteriormente.

**Correção proposta:** manter a composição de três colunas no desktop; aplicar duas colunas e destaque da primeira imagem até 900px; aplicar uma coluna e remover o destaque de largura total até 640px. Não altera markup, imagens, legendas ou conteúdo.

**Regressão coberta:** o Playwright verifica três colunas no viewport desktop de 1440px e uma coluna no viewport mobile de 390px. A faixa intermediária recebe duas colunas por regra explícita.

Esta correção é separada da migração de propriedade CSS Food/Restaurant/Stay da PR #521, já integrada. A falha estava no CSS compartilhado do template e não foi introduzida pelo lote Food/Restaurant/Stay; é uma correção de responsividade da migração anterior do template.


## 9.16 Extração do componente TripGallery (28/12/2026)

A galeria editorial passou de markup inline das páginas para componente Astro próprio, com CSS externo e contrato registrado no Catálogo de Componentes.

- `TripGallery.astro` recebe uma coleção ordenada de mídias com URI, texto alternativo, legenda, crédito e licença; não contém dados específicos de destino.
- As variantes `opening`, `single` e `collection` cobrem a galeria protagonista da abertura, a imagem única de abertura e galerias secundárias de paisagens.
- A primeira imagem recebe carregamento prioritário apenas na variante `opening`; imagens complementares e coleções usam carregamento lazy.
- Egito e Marrocos consomem o mesmo componente na abertura e na seção secundária de paisagens.
- A propriedade dos seletores `.trip-gallery*` e respectivos breakpoints passou de `TripPageTemplate.css` para `TripGallery.css`. O template mantém apenas a composição dos slots da página.
- Nenhum registro de mídia, arquivo de imagem, legenda, crédito, licença ou ordem editorial foi alterado.


## 9.17 Componentização dos contratos InfoSection e EntityCard

**Branch:** `refactor/issue-496-shared-astro-components`.

### InfoSection

- Criado `components/InfoSection/InfoSection.astro` com CSS externo `InfoSection.css`.
- A API explicita título, nível semântico do título, layout, variante e classe contextual; o conteúdo é fornecido por slot.
- Attraction, Food, Restaurant e Stay passaram a consumir o componente, removendo a repetição de markup da subseção.
- Os estilos base, título, conteúdo, variante highlight e layout inline foram transferidos de `styles/editorial-contracts.css` para a folha do componente.
- A regra contextual específica de cada domínio não foi generalizada para dentro do componente.

### EntityCard

- Criado `components/EntityCard/EntityCard.astro` com CSS externo `EntityCard.css`.
- Restaurant e Stay passaram a compor suas fichas por slot, mantendo integralmente os respectivos componentes e estilos internos de domínio.
- A moldura base e seus dois breakpoints históricos foram transferidos para a folha do componente, preservando os limites de 680px e 36rem.
- Nenhum contrato Liquid ou arquivo Jekyll foi alterado.

### Verificações

- Atualizado `tests/test_astro_domain_component_css_ownership.py` para exigir os componentes, imports locais, consumidores e ausência das regras base no CSS global.
- `.atlas-chip*` e `.region-card*` permanecem fora deste lote. Chip ainda tem consumidores globais Astro e será migrado em lote próprio; os seletores legados de RegionCard exigem auditoria de consumidores antes de serem removidos.
- A migração não altera dados, textos editoriais, hierarquia de conteúdo, tokens, `assets/main.scss` ou pipeline Jekyll.
- Build, formatação, typecheck, suíte Python, Playwright e inspeção visual ainda dependem da CI e da revisão dos artefatos desta PR.


## 9.18 Extração do componente Chip Astro

**Branch:** `refactor/issue-496-chip-component`.

- Criado `components/Chip/Chip.astro` com CSS externo `Chip.css`; a API recebe valor, rótulo opcional, ícone decorativo, nome acessível e metadados de composição.
- Food e Restaurant passaram a consumir Chip em seus fatos compactos; a abertura do Egito passou a compor os quatro chips de resumo pelo mesmo componente.
- Os estilos-base `.atlas-chip*` foram removidos de `styles/editorial-contracts.css` e passaram para `Chip.css`. Regras de composição da página e ajustes específicos de domínio não foram absorvidos pelo componente.
- O include Liquid `_includes/components/chip.html` e `assets/main.scss` não foram alterados; continuam servindo consumidores Jekyll até a migração dos roteiros legados.
- Não foram alterados tokens, pipeline Jekyll, dados ou conteúdo editorial.
- Teste estrutural atualizado para exigir a importação/uso real do componente e ausência do seletor-base na folha global Astro.
- Build, formatação, typecheck, suíte Python, fiscalização de tokens, Playwright desktop/mobile, acessibilidade e inspeção visual dependem da CI desta PR; não declarar equivalência visual antes da revisão dos artefatos.


## 9.19 Consolidação do contrato RegionCard Astro e remoção de CSS global obsoleto

**Branch:** `refactor/issue-496-region-card-css`.

- Auditoria dos consumidores identificou `RegionSection` como compositor Astro de `RegionCard`, utilizado na página Astro do Egito para as regiões associadas a cada cidade-base.
- `RegionCard.astro` já importa `RegionCard.css` e utiliza exclusivamente a família `.astro-region-card*`; `RegionSection.astro` já importa `RegionSection.css` e é responsável pelo grid, ordenação e composição.
- Os seletores antigos `.region-card*` em `styles/editorial-contracts.css` não eram consumidos pelos componentes Astro. Referem-se ao markup Liquid de `_includes/trip/region-card.html`, cujo consumidor atual é o roteiro legado `trips/egito.md`.
- Removidas somente as regras obsoletas `.region-card*` da folha global Astro `editorial-contracts.css`. Nenhuma regra de apresentação foi movida para RegionCard.css porque o componente já possui folha própria e os seletores removidos pertenciam ao markup Liquid, não ao Astro.
- Preservados integralmente `assets/main.scss`, o include Liquid, o conteúdo de `trips/egito.md` e `data/trips/egito/editorial-source.md`. Os estilos Jekyll continuam atendendo o consumidor legado.
- Atualizado o teste estrutural para exigir a propriedade local de RegionCard/RegionSection, ausência dos seletores legados na folha Astro e preservação das regras em `assets/main.scss`.
- Atualizado o Catálogo de Componentes para distinguir os contratos Astro e Liquid.
- Build, typecheck, testes Python, Playwright, acessibilidade e inspeção visual dependem da CI desta PR; não declarar validação final antes dos resultados.


## 9.20 Consolidação de DailyTimeline como componente compartilhado Astro

**Branch:** `refactor/issue-496-daily-timeline-css`.

- Auditoria confirmou que o Egito já consumia `DailyTimeline.astro` com `DailyTimeline.css`, enquanto Marrocos ainda mantinha markup próprio com seletores globais `.trip-timeline*`.
- Marrocos passou a consumir o componente compartilhado. O adaptador de página preserva os dados de `dayPlans`, entradas, resumos, datas, tipos de dia e pernoites; as funções de data e modalidade de transporte continuam fornecidas pelo consumidor.
- DailyTimeline passou a suportar explicitamente dias de margem/adaptação e rótulo de pernoite, sem transferir regras de domínio para o componente.
- Removidas 181 linhas do contrato `.trip-timeline*` de `styles/editorial-contracts.css`; estilos de apresentação do calendário são proprietários de `DailyTimeline.css`.
- Atualizado teste estrutural para exigir CSS local, uso compartilhado pelas páginas Astro de Egito e Marrocos e ausência das famílias antigas/novas de timeline na folha global.
- Não foram alterados tokens, `assets/main.scss`, includes Liquid, dados de viagem, modelo DayPlan ou conteúdo editorial.
- Build, typecheck, suíte Python, Playwright, acessibilidade e inspeção visual comparativa dependem da CI desta PR. A equivalência visual ainda precisa ser confirmada pelos screenshots de Egito e Marrocos em desktop e mobile.


## 9.21 Isolamento de estilos de EmergencyContacts

**Branch:** `refactor/issue-496-emergency-contacts-css`.

- Auditoria confirmou que a página Astro do Egito consome `EmergencyContacts.astro`, que importa `EmergencyContacts.css` e usa as famílias `.emergency-contacts*` e `.emergency-contact-card*`.
- `editorial-contracts.css` ainda continha estilos antigos `.emergency-grid` e `.emergency-contact*`, originados do contrato editorial legado. Havia também colisão direta em `.emergency-contacts`: o seletor global definia o contêiner como grid de duas colunas enquanto o componente define o contêiner como bloco com grid interno próprio.
- Removidas somente as regras de apresentação de contatos de emergência da folha global Astro, inclusive referências em grupos responsivos compartilhados. Nenhum estilo de outros domínios foi removido.
- Preservados integralmente os seletores legados em `assets/main.scss`, que continuam atendendo os documentos Jekyll/Liquid. Não houve alteração no markup, dados, conteúdo editorial ou CSS local do componente.
- Teste estrutural verifica import local, famílias CSS do componente, ausência dos seletores antigos em `editorial-contracts.css` e preservação em `assets/main.scss`.
- Build, typecheck, testes Python, Playwright, acessibilidade e inspeção visual dependem da CI desta PR.


## 9.22 Isolamento do contrato legado de VisaCard

**Branch:** `refactor/issue-496-visa-card-css`.

- A auditoria encontrou a implementação Astro `VisaCard/VisaCard.astro` com folha local `VisaCard.css`, usando classes próprias `.astro-visa-card*`. A busca de consumidores não encontrou página Astro importando ou renderizando esse componente; portanto, esta alteração não afirma que VisaCard já esteja integrado ao roteiro.
- `editorial-contracts.css` continha a antiga família `.visa-card*`, correspondente ao include Liquid `_includes/trip/visa-card.html`, não ao markup `.astro-visa-card*`.
- Removidas da folha global Astro somente as regras antigas `.visa-card*`, incluindo o bloco responsivo e o estilo do link de procedimento.
- Preservados os estilos antigos em `assets/main.scss`, pois o include Liquid continua sendo consumidor.
- Adicionado teste estrutural que confirma a folha local Astro, a ausência da família legada na folha global Astro e sua preservação em `main.scss`.
- Nenhum conteúdo, markup, dado, token ou componente de domínio foi alterado. A integração da implementação Astro VisaCard permanece pendente de migração de consumidor.


## 9.23 Isolamento de TransportComparison

**Branch:** `refactor/issue-496-transport-comparison-css`.

- Auditoria confirmou consumidor real: `apps/astro-preview/src/pages/egito/index.astro` importa e renderiza `TransportComparison.astro` na seção de transporte local.
- O componente importa `TransportComparison.css` e usa exclusivamente classes `.astro-transport-comparison*` e `.astro-transport-option*`.
- `editorial-contracts.css` ainda continha as famílias antigas `.transport-card*`, `.transport-options` e `.transport-option*`, que não correspondem ao markup Astro; eram contratos legados ainda mantidos em `assets/main.scss`.
- Removidas somente as regras antigas dessas famílias da folha global Astro, incluindo breakpoints e o seletor combinado `.transport-summary__status, .transport-card__status` ajustado para preservar `.transport-summary__status`.
- Preservadas as regras equivalentes em `assets/main.scss`. Nenhum dado, markup, conteúdo, token, componente ou CSS local foi alterado.
- Adicionado teste Playwright estrutural que confirma o consumidor Egito, a ausência dos seletores legados na folha global Astro e sua preservação em `main.scss`.
- A comparação visual e a suíte completa dependem da CI desta PR.


## 9.24 Separação dos contratos de orçamento

**Branch:** `refactor/issue-496-budget-css`.

- A auditoria distinguiu três contratos: `Budget.astro` com `Budget.css` (painel detalhado; sem consumidor de página Astro identificado), `TripBudgetSummary.astro` com `TripBudgetSummary.css` (resumo agregado usado no Egito) e os includes Liquid legados.
- `TripBudgetSummary` usa a família independente `.trip-budget-summary*`; não depende de `.trip-budget-panel`, `.trip-budget-total`, `.trip-budget-grid` ou `.trip-budget-category*`.
- A folha global Astro ainda continha estilos antigos e não escopados para `.trip-budget-panel`, `.trip-budget-total`, `.trip-budget-grid` e `.trip-budget-category*`, correspondentes ao painel Liquid. Removidas essas regras, inclusive referências em grupos de seletores e no breakpoint mobile.
- Preservados os estilos e contratos em `assets/main.scss`. Nenhum token, dado, markup, conteúdo ou CSS local foi alterado.
- O CSS de Budget Astro continua local e escopado por `.budget`; a implementação ainda não foi integrada a uma página Astro. Não se declara migração de consumidor.
- Adicionado teste Playwright estrutural que distingue os dois componentes, verifica os imports CSS locais, a ausência das famílias antigas na folha global Astro e sua preservação no SCSS legado.
- Build, testes e screenshots de regressão dependem da CI da PR.


## 9.25 Isolamento do inventário de evidências de hospedagem

**Branch:** `refactor/issue-496-stay-evidence-css`.

- Auditoria identificou `.stay-evidence*` e `.stay-territory-sources` na folha global Astro, mas os seletores são usados pelo inventário de evidências do conteúdo legado `trips/egito.md`; não aparecem no markup `Stay.astro` nem em `Stay.css`.
- Removidas essas regras exclusivamente de `editorial-contracts.css`.
- Preservadas as regras em `assets/main.scss`, que atende o conteúdo Jekyll/Liquid legado. Nenhum conteúdo do inventário, dado, markup, componente, token ou CSS local foi alterado.
- Adicionado teste estrutural que verifica a ausência dessas famílias no componente/folha global Astro e a preservação em `main.scss`.
- `Stay.astro` mantém sua apresentação local independente; esta mudança não migra o include `StayCard` nem altera a apresentação de hospedagens.
- Validação visual e suítes completas aguardam CI.


## 9.26 Isolamento dos estilos de orientação prática legada

**Branch:** `refactor/issue-496-practical-guidance-css`.

- A auditoria encontrou `.practical-grid`, `.practical-card*` e `.practical-safety` na folha global Astro, mas os consumidores identificados são o include Liquid `_includes/trip/practical-info-card.html` e o conteúdo legado dos roteiros Egito/Marrocos.
- As páginas Astro publicadas dos dois roteiros não contêm essas classes nem renderizam o include. Não há implementação Astro de PracticalInfoCard identificada.
- Removidas as regras de orientação prática da folha global Astro, incluindo breakpoint mobile.
- Preservadas as regras em `assets/main.scss`, os includes e o conteúdo dos roteiros. Nenhum componente Astro, markup, dado, conteúdo editorial ou token foi alterado.
- Adicionado teste estrutural para verificar a ausência na folha global e nas páginas Astro, e a preservação do include e dos estilos legados.
- A migração do domínio de preparação e dos componentes de orientação prática permanece futura; esta alteração apenas evita que o CSS global Astro carregue apresentação exclusiva do legado.


## 9.27 Propriedade independente de EmergencyContacts

**Branch:** `refactor/issue-496-emergency-contacts-ownership`.

- Auditoria confirmou que `EmergencyContacts.astro` já é consumido pela página Astro do Egito e importa `EmergencyContacts.css`.
- O componente Astro apresenta registros tipados com canais (telefone, e-mail, portal e site), jurisdição e data de verificação; sua folha local contém os estilos de `.emergency-contacts*` e `.emergency-contact-card*`.
- O include Liquid `_includes/trip/emergency-contact.html` tem API e markup próprios (`.emergency-contact*`) e permanece estilizado por `assets/main.scss`.
- `editorial-contracts.css` não contém seletores dessas famílias; não havia CSS global Astro indevido para remover. Portanto, esta etapa não altera CSS de produção.
- Atualizado o Catálogo para distinguir explicitamente os contratos Astro e Liquid. Adicionado teste estrutural para garantir consumidor, import local e ausência de dependência da folha global/build Jekyll.
- Não foi extraído um componente filho adicional: os cards são composição interna de um único consumidor; não há segundo uso independente que justifique fragmentação.
- Nenhum dado, conteúdo editorial, markup, token, include ou CSS foi alterado.


## 9.28 Isolamento dos estilos de voos internacionais legados

**Branch:** `refactor/issue-496-flight-comparison-css`.

- Auditoria confirmou que `.flight-comparison`, `.flight-leg*` e `.flight-option*` são classes emitidas pelo include Liquid `_includes/trip/international-flights.html`; as páginas Astro Egito e Marrocos não usam esse markup.
- O componente semântico `InternationalFlights` do Catálogo atualmente aponta para o include Liquid. Não há implementação nem consumidor Astro identificado.
- Removidas essas regras de `editorial-contracts.css`, inclusive a referência responsiva a `.flight-comparison` e o seletor de detalhe compartilhado `.flight-leg__heading > span`; preservados os estilos de `.circuit-stage__day` e `.trip-price-card__city`.
- Também removida da folha global Astro a família `.trip-excursion-facts`, sem consumidor Astro identificado. Sua ocorrência no SCSS legado foi preservada.
- Preservados integralmente `assets/main.scss`, include Liquid, dados, conteúdo editorial e tokens. Não foi criado componente Astro artificial nem antecipada a migração do conteúdo de voos.
- Adicionado teste estrutural que verifica o include Liquid, ausência das famílias na folha global e nas páginas Astro, e preservação no SCSS legado.

## 9.29 Auditoria conjunta — TransportSummary, CircuitTimeline e trip-price-card

**Branch:** `refactor/issue-496-transport-circuit-pricing-audit`.

### TransportSummary
- Consumidor identificado: include Liquid `_includes/trip/transport-summary.html`, invocado nos roteiros legados Egito e Marrocos.
- Não há markup/consumidor nas páginas Astro Egito e Marrocos.
- Removidas da folha global Astro as regras `.transport-summary*` e o breakpoint mobile específico; removido também um bloco `@media` vazio remanescente.
- Preservados os estilos no `assets/main.scss` e o include Liquid.

### CircuitTimeline
- Consumidor identificado: include Liquid `_includes/trip/circuit-timeline.html`; não há markup correspondente nas páginas Astro atuais.
- Removidas da folha global Astro as regras `.circuit-stages` e `.circuit-stage*), inclusive a referência no grupo responsivo. Os seletores de voo/preço que não pertencem a esta família foram tratados separadamente e não foram alterados nesta auditoria.
- Preservados os estilos em `assets/main.scss` e o include Liquid.

### trip-price-card
- Nenhum consumidor foi encontrado nas páginas Astro atuais; o teste existente `tests/test_visit_group_tabs.py` também verifica que o markup `trip-price-card` não está presente no roteiro Marrocos.
- A família estava misturada a grupos de seletores de `trip-summary-card` em `editorial-contracts.css`. Removidas apenas as referências e regras exclusivas de `.trip-price-card*` e `.trip-price-grid`, preservando integralmente `.trip-summary-card*`.
- Não foi encontrado consumidor ativo Liquid para a família; ainda assim, os estilos existentes em `assets/main.scss` foram preservados nesta etapa para evitar limpeza destrutiva do legado sem uma migração/remoção autorizada.

### Testes e preservação
- Adicionado teste estrutural Playwright verificando os includes Liquid, ausência das três famílias na folha global Astro e nas páginas Astro atuais, e preservação dos estilos legados em `assets/main.scss`.
- Atualizado o Catálogo para registrar TransportSummary e CircuitTimeline como implementações Liquid, sem compartilhamento com Astro.
- Nenhum dado, conteúdo editorial, markup, componente Astro, token ou include foi alterado.
- Build, testes, acessibilidade e screenshots aguardam CI da PR.


## 9.30 Extração do ClassificationBadge como componente compartilhado Astro

**Branch:** `refactor/issue-496-classification-badge-astro`.

- Auditoria confirmou consumidores Astro reais em `Food.astro`, `Restaurant.astro` e `Stay.astro`; os três emitiam diretamente a família `.atlas-classification-badge*`.
- O Catálogo já definia ClassificationBadge como componente visual compartilhado, mas a implementação referenciada era apenas o include Liquid. A camada Astro não tinha componente próprio e mantinha o CSS-base em `editorial-contracts.css`.
- Reutilizado o componente Astro existente `components/ClassificationBadge/ClassificationBadge.astro`, que já era consumido por RegionCard, VisaCard, CultureSafety e SeasonalComparison. Sua API foi ampliada para aceitar `className` contextual e os tons canônicos `emphasis` e `muted`; Food, Restaurant e Stay passaram a consumir o mesmo componente.
- A API Astro agora recebe `label`, `tone` opcional e `className`; rótulo vazio é omitido e tom ausente/desconhecido retorna a `neutral`. O componente não interpreta classificação nem modifica o texto.
- Removida de `editorial-contracts.css` somente a família-base `.atlas-classification-badge*`; `assets/main.scss` e o include Liquid foram preservados para os consumidores legados.
- A regra editorial vigente exige sentence case e preservação do texto fornecido pelo domínio. A transformação automática `text-transform: capitalize` do CSS antigo foi retirada do renderer Astro; o rótulo permanece sob responsabilidade do domínio.
- Teste estrutural adicionado para verificar a importação/uso compartilhado pelos consumidores Astro, propriedade CSS local, ausência da família na folha global Astro e preservação do contrato Liquid.
- Nenhum dado, conteúdo editorial, modelo de domínio, token ou arquivo Jekyll/Liquid foi alterado.
- Formatação, typecheck, build Astro, suíte Python, Playwright, acessibilidade e inspeção visual ainda dependem da CI e da revisão dos screenshots desta PR.


## 9.31 Extração dos estilos da landing para folha de página

- Auditoria confirmou que `.landing`, `.eyebrow`, `h1` e `.link-card*` da `preview-components.css` eram consumidos exclusivamente por `src/pages/index.astro`; não eram contratos globais compartilhados.
- A folha continha duas definições idênticas de `.eyebrow` em sequência, com cores diferentes; a segunda prevalecia. A duplicação foi eliminada na extração.
- A regra `h1` estava sem escopo e alterava o tamanho/largura de todos os títulos de primeiro nível das páginas Astro. Foi restringida a `.landing h1`, preservando a intenção visual apenas na página de entrada.
- Criada `src/pages/index.css`, importada diretamente por `index.astro`, com `.landing`, `.landing .eyebrow`, `.landing h1` e `.landing .link-card*`.
- Removido o import global de `preview-components.css` e excluída a folha após confirmar que nenhum outro componente/página Astro a consumia.
- `global.css` permanece com os estilos transversais e o import de `editorial-contracts.css`; os contratos residuais dessa folha não foram alterados nesta etapa.
- Atualizados os testes de ownership para não dependerem da folha removida e para fiscalizar a landing como proprietária local. Nenhum arquivo Jekyll/Liquid, `assets/main.scss`, dado, conteúdo editorial ou token foi alterado.
- Próximo lote desta frente: matriz seletor → consumidores reais Astro/Liquid → proprietário → destino para os contratos remanescentes de `editorial-contracts.css`, sem remoção até comprovar os consumidores.


## 9.32 Remoção dos estilos Liquid de VisitCard da folha global Astro

- A auditoria confirmou que `.visit-card*` é emitida pelo include Liquid `_includes/trip/visit-card.html` e `.trip-visit-chapter*` pelo include `_includes/components/chapter-header.html`.
- A busca de consumidores confirmou que as páginas Astro Egito e Marrocos não emitem essas famílias. As referências em `tools/visual-tests`, `trips/*.md` e testes de DOM pertencem à publicação Jekyll/Liquid, não ao preview Astro.
- Removido de `apps/astro-preview/src/styles/editorial-contracts.css` somente o bloco `.trip-visit-chapter*`, `.visit-card*` e seu breakpoint mobile contextual. Nenhuma regra de abas, tabelas ou outros contratos foi alterada.
- Preservados integralmente os estilos correspondentes em `assets/main.scss`, os includes Liquid, o markup e o conteúdo dos roteiros Egito e Marrocos.
- Adicionado teste Playwright de ownership que verifica os dois includes legados, a ausência dos seletores na folha global Astro e nas páginas Astro, e a preservação dos estilos Jekyll.
- O Catálogo registra explicitamente que a implementação VisitCard permanece Liquid e que sua propriedade CSS é `assets/main.scss`; não foi criado componente Astro artificial.
- Nenhum dado, conteúdo editorial, token, componente Astro ou regra de domínio foi alterado.
- Esta etapa não migra VisitCard para Astro: apenas impede que o preview Astro carregue estilos exclusivos do renderer legado.

## 9.33 Remoção dos estilos exclusivos da homepage e do catálogo Jekyll

- Auditoria confirmou que `.home-hero*`, `.atlas-button`, `.atlas-text-link`, `.trip-overview`, `.overview-stat*`, `.catalog-*`, `.trip-card*`, `.status-pill` e `.status--*` são emitidos pela homepage Jekyll em `index.md` e não possuem consumidores nas páginas Astro.
- A landing do preview Astro é uma composição distinta, com classes próprias `.landing`, `.eyebrow` e `.link-card*`, cuja folha local `pages/index.css` foi extraída na PR #554. Não há equivalência de markup entre as duas páginas.
- Removidas de `editorial-contracts.css` apenas as regras das famílias exclusivas da homepage/catálogo Jekyll, incluindo regras duplicadas, estados hover e breakpoints responsivos.
- Preservada a regra compartilhada `.section-eyebrow`, que também atende markup de componentes Astro; removida somente sua associação anterior com `.home-hero__eyebrow`.
- Preservados integralmente `assets/main.scss`, `index.md`, o catálogo Liquid e `assets/js/trip-catalog.js`. Nenhum conteúdo, dado, comportamento de filtro ou regra de domínio foi alterado.
- Adicionado teste estrutural Playwright que verifica a emissão das classes no índice legado, ausência nas páginas Astro e na folha global Astro, preservação no SCSS e manutenção do contrato compartilhado `.section-eyebrow`.
- Não houve alteração no Catálogo de Componentes: as famílias removidas são estilos de página Jekyll, não componentes Astro nem novos contratos reutilizáveis.

## 9.34 Isolamento de contratos editoriais legados e tabelas

- A auditoria confirmou consumidores Liquid/Markdown para `.ticket-reference*`, `.ticket-status*`, `.table-scroll`, `.trip-section-subtitle`, `.atlas-alert*` e `.seasonal-comparison*`; os includes de alerta e comparativo sazonal permanecem como renderers Jekyll.
- As páginas Astro não emitem essas famílias. O comparativo sazonal Astro usa o contrato independente `.astro-seasonal-comparison*`; a classe não foi confundida com `.seasonal-comparison*` do include Liquid.
- Removidas de `editorial-contracts.css` as regras exclusivas dessas famílias, incluindo estados de foco e breakpoints das tabelas. Preservados integralmente `assets/main.scss`, os includes e os arquivos Markdown de Egito e Marrocos.
- Removidos também os resíduos `.trip-summary-grid`, `.trip-summary-card*`, `.trip-summary-total`, `.trip-summary-callout*` e `.trip-excursion-facts*`, sem consumidor Astro identificado; as declarações correspondentes permanecem em `assets/main.scss` para o renderer legado.
- Corrigido o resíduo responsivo `.flight-comparison` e a família `.trip-excursion-facts` que ainda constavam na folha global, embora a decisão de removê-los já estivesse registrada na seção 9.28. Os demais seletores do breakpoint foram preservados.
- Preservados `.trip-page--egypt .trip-content`, `.tabs__list` e `.trip-status-tag`, pois a composição Astro Egito/Marrocos ainda utiliza esses contratos.
- Adicionado teste estrutural Playwright que verifica consumidores legados, ausência das famílias na folha global e no markup Astro, e preservação das regras em `assets/main.scss`.
- Removidos comentários órfãos e históricos associados às regras excluídas; mantidos somente comentários que identificam estruturas e contratos ainda presentes. A folha foi reduzida para 12.227 caracteres.
- Nenhum dado, conteúdo editorial, componente Astro, token, regra de domínio ou comportamento foi alterado. O Catálogo de Componentes não foi alterado porque este lote remove apenas contratos de renderização legada.


## 9.35 Remoção de contratos de página residual e propriedade dos chips de abertura

- A busca confirmou `.project-navigation` apenas na homepage documental Jekyll (`index.md`) e `.trip-breadcrumb` no layout Liquid `_layouts/trip.html`; ambos foram removidos de `editorial-contracts.css`, mantendo as regras originais em `assets/main.scss`.
- `.experience-region` não tem consumidor Astro nem emissão Liquid/Markdown identificada na busca do repositório. Removido somente da folha global Astro; sua regra foi preservada em `assets/main.scss`, sem limpeza destrutiva do legado.
- `.trip-summary-chips` é emitido na abertura do Egito dentro do slot `opening-copy` de `TripPageTemplate`. Suas regras foram movidas para `TripPageTemplate.css`, proprietário da composição de abertura; a apresentação legada correspondente em `assets/main.scss` foi preservada.
- `.trip-status-tag` foi mantido porque tem consumidor real no preview Astro de Marrocos e também no layout Liquid.
- Adicionado teste estrutural para verificar consumidores, propriedade local, ausência na folha global e preservação das regras legadas.
- Nenhum markup, conteúdo editorial, dado, token ou regra de domínio foi alterado.

## 9.36 Remoção dos estilos residuais do shell Minima e dos auxiliares do catálogo Jekyll

- A revisão da folha global encontrou contratos que não haviam sido abrangidos pelos lotes anteriores: `.site-nav .page-link`, `.page-content`, `.page-content > p > img`, `.catalog-empty`, `.catalog-empty[hidden]`, `.catalog-note`, `.section-eyebrow` e `.trip-page--egypt .trip-content`.
- `.site-nav .page-link` e `.page-content*` pertencem ao shell/markup padrão do tema Minima/Jekyll; não são emitidos pelo `BaseLayout.astro` nem pelas páginas Astro.
- `.catalog-empty*` e `.catalog-note` são emitidos exclusivamente por `index.md`, na homepage/catálogo Jekyll.
- `.section-eyebrow` é usado pelo layout e por includes Jekyll, mas não aparece em arquivos Astro. `.trip-page--egypt .trip-content` pertence ao conteúdo legado: a página Astro do Egito aplica `trip-page--egypt`, porém não renderiza o descendente `.trip-content`.
- Removidas essas regras de `editorial-contracts.css`, incluindo o ajuste mobile de `.page-content`. Preservados todos os estilos correspondentes em `assets/main.scss`, sem alterar a homepage, o tema, os includes ou o conteúdo legado.
- O bloco `:root` de tokens em `editorial-contracts.css` duplicava 126 definições já geradas por `design-tokens.generated.css`, importada antes da folha de contratos. A comparação confirmou que todas as 126 definições duplicadas existem na fonte SCSS usada pelo gerador; as duas definições adicionais da fonte também permanecem disponíveis no arquivo gerado. Removida apenas a cópia redundante, sem alterar a fonte, o script de extração, os valores ou a etapa futura de migração dos tokens para pipeline próprio do Astro.
- Adicionado teste para garantir que `global.css` importe o arquivo gerado antes dos contratos e que `editorial-contracts.css` não volte a declarar tokens. A folha passa a conter somente regras de apresentação, sem uma segunda fonte de valores.
- Regras-base duplicadas de `html`, `body`, links e headings foram consolidadas em `global.css`; o offset de sublinhado efetivo (`0.18em`) foi preservado. Em `editorial-contracts.css`, permaneceram apenas `h4`/`h5` (não cobertos pelo reset global) e a regra específica de `h2`.
- A revisão do markup confirmou que `TripPageTemplate.astro`, as páginas e os componentes não emitem `.trip-content` nem `.section-eyebrow`. Removidas as regras antigas correspondentes também de `TripPageTemplate.css`, mantendo as regras de `.trip-city-section` sem o ancestral legado e preservando os contratos no SCSS Jekyll. O seletor `.catalog-heading p:not(.section-eyebrow)` foi simplificado para `.catalog-heading p`, preservando a apresentação dos parágrafos efetivamente emitidos.
- A media query redundante de movimento reduzido foi removida; a segunda já abrangia todas as declarações da primeira. O comentário de contraste de `blockquote` foi corrigido para não atribuir ao Astro uma herança do tema Minima.
- Adicionado teste Playwright que varre recursivamente os arquivos Astro, verifica a ausência dos seletores na folha global e no markup Astro, e confirma a preservação no SCSS e a emissão dos auxiliares no índice Jekyll.
- Nenhum componente, markup, conteúdo editorial, dado, token ou regra de domínio foi alterado.
