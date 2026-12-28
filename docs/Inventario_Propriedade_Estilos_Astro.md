# Inventário de propriedade dos estilos Astro

> Issue de referência: [#496 — Migrar e consolidar estilos globais nos componentes Astro](https://github.com/eduardofsamaral/trip-planner/issues/496)  
> Estado deste inventário: diagnóstico inicial da `main` em 28/12/2026. Nenhuma regra foi removida ou movida nesta etapa.

## 1. Escopo e fronteira

A aplicação Astro está isolada em `apps/astro-preview`. O layout `src/layouts/BaseLayout.astro` importa somente `src/styles/global.css`; essa folha, por sua vez, importa os tokens gerados, `editorial-contracts.css` e `preview-components.css`. Portanto, todas as páginas Astro recebem hoje as três folhas globais, mesmo quando não usam os componentes correspondentes.

A coexistência com Jekyll/Liquid é intencional durante a migração. Arquivos em `assets/main.scss`, `_sass/` e `_includes/` continuam atendendo o site publicado e não podem ser alterados/removidos por esta issue apenas porque existe um componente Astro equivalente. A extração de tokens também continua tendo `assets/main.scss` como fonte oficial até decisão arquitetural separada.

## 2. Inventário das folhas carregadas globalmente

| Folha | Evidência na versão consultada | Responsabilidade atual observada | Destino pretendido |
|---|---:|---|---|
| `styles/global.css` | 1.668 caracteres; 11 grupos de seletores | Imports, fonte Manrope, reset/box-sizing, base de html/body, links, foco, controles, imagens, headings e seleção | Permanecer como entrada global mínima; remover imports de estilos de componentes após migração |
| `styles/design-tokens.generated.css` | Gerada por `scripts/extract-design-tokens.mjs` antes de check/build/dev | Tokens derivados do bloco `:root` de `assets/main.scss`; não é artefato versionado na árvore consultada | Continuar global, com geração determinística; não duplicar tokens em folhas locais |
| `styles/editorial-contracts.css` | 158.907 caracteres; 658 grupos de seletores | Mistura estilos de componentes Astro, contratos compartilhados, composição de página e regras do site Jekyll | Decompor por propriedade: componentes Astro, compartilhados Astro explícitos e legado ainda necessário |
| `styles/preview-components.css` | 12.931 caracteres; 73 grupos de seletores | Shell, landing, composição da página/rota, mapa, cartões editoriais e excursões; há sobreposição com outras folhas | Separar shell/layout Astro, composição de página e estilos de componentes; não manter como folha agregadora genérica |

Os números de seletores são uma contagem sintática inicial de blocos de regra, não uma contagem de seletores CSS atômicos: grupos separados por vírgula contam como um bloco. Regras aninhadas, `@media`, pseudo-estados e seletores compostos precisam ser preservados na análise de migração.

## 3. Proprietários Astro já existentes

| Componente / domínio | Folha própria | Contrato de apresentação observado | Próxima ação |
|---|---|---|---|
| Attraction | `components/Attraction/Attraction.css` | `.experience-card*`, galeria, prioridade, detalhes e indicadores | Comparar e retirar duplicatas globais somente após verificar todos os consumidores Astro e Jekyll |
| Budget | `components/Budget/Budget.css` | Detalhamento de itens e categorias | Separar do resumo financeiro; verificar regras compartilhadas com composição da página |
| City | `components/City/City.css` | `.trip-city-chapter*` e variantes de circuito | Resolver sobreposição com `preview-components.css` e `editorial-contracts.css` |
| DailyTimeline | `components/DailyTimeline/DailyTimeline.css` | Linha do tempo diária, entradas, logística e variante circuito | Manter como propriedade do componente |
| ExcursionOverview | `components/ExcursionOverview/ExcursionOverview.css` | Resumo/grade de bate-voltas, rota, período e estado | Manter como propriedade do componente |
| Food | `components/Food/Food.css` | Fichas gastronômicas, detalhes e carrossel | Identificar estilos compartilhados de chip/info-section sem duplicá-los |
| Indicator | `components/Indicator/Indicator.css` | `.atlas-indicator*` | Manter como propriedade do primitivo; conferir estilos residuais e contratos de atração |
| IntercityRoute | `components/IntercityRoute/IntercityRoute.css` | Rota horizontal, bases, transferências e controles | Resolver sobreposição com estilos globais de percurso |
| Restaurant | `components/Restaurant/Restaurant.css` | `.restaurant-card*`, detalhes e variantes compactas | Extrair apenas padrões realmente compartilhados com Stay para módulo comum |
| Stay | `components/Stay/Stay.css` | `.stay-card*`, adequação, indicadores, fontes e detalhes | Extrair apenas padrões realmente compartilhados com Restaurant para módulo comum |
| TripBudgetSummary | `components/TripBudgetSummary/TripBudgetSummary.css` | Resumo financeiro e categorias agregadas | Manter distinto do componente Budget |
| TripPageTemplate | `components/TripPageTemplate.css` | Conteúdo da abertura do roteiro | Definir propriedade da composição da abertura sem movê-la para reset/global |
| EmergencyContacts | `components/EmergencyContacts.css` | Contatos de emergência e canais | Manter como propriedade do componente |

Componentes Astro sem folha própria identificada nesta amostra: `EditorialSections`, `DayTripCards` e `ExcursionCards`. Isso não prova ausência de estilo: parte da apresentação pode estar em folhas globais ou herdada de contratos compartilhados. O inventário de consumidores precisa fechar essa lacuna antes de qualquer remoção.

## 4. Mapa inicial de responsabilidade das regras globais

| Grupo de seletores / classes | Consumidor ou contexto Astro identificado | Proprietário proposto | Observação / risco |
|---|---|---|---|
| `.site-header`, `.site-title`, `.site-nav__links`, `.site-footer`, `.footer-*` | `BaseLayout.astro` | Shell Astro compartilhado (folha do layout) | Não é estilo de componente de domínio; não deve ficar misturado com cards |
| `.landing`, `.link-card`, `.eyebrow` | `pages/index.astro` | Landing Astro | Não é contrato global; pode ser folha da página |
| `.trip-page`, `.trip-content`, `.trip-gallery*`, `.trip-facts*`, `.trip-route*`, `.trip-bases*`, `.trip-map*` | Páginas de roteiro e template | Composição de página ou componente correspondente | Exige leitura de todos os consumidores e estados antes de dividir |
| `.experience-card*` | `Attraction.astro` | Attraction | Regras equivalentes já existem em `Attraction.css`; há duplicação/precedência a resolver |
| `.trip-city-chapter*` | `City.astro` | City | Regras também aparecem em `City.css` e nas folhas globais |
| `.trip-bases--route`, `.trip-base__transfer*` | `IntercityRoute.astro` | IntercityRoute | Há regras específicas em `IntercityRoute.css`; separar regras genéricas de rota |
| `.financial-indicator`, `.trip-fact` | Template e componentes de síntese | Primitivo compartilhado de indicador/fato, se confirmado por múltiplos consumidores | Não confundir com `.atlas-indicator`, API própria de Indicator |
| `.atlas-chip*`, `.info-section*`, `.entity-card*` | Food, Restaurant, Stay e demais fichas | Módulos compartilhados Astro explícitos | Candidatos a `styles/shared/`; confirmar markup e variações reais antes de extrair |
| `.excursion-list*`, `.excursion-card*`, `.excursion-place*` | ExcursionCards e composição de roteiro | ExcursionCards | A folha global não deve continuar como proprietária se o componente tem API própria |
| `.home-hero*`, `.trip-card*`, `.catalog-controls*`, `.status-pill`, estilos de catálogos e outras páginas publicadas | Site Jekyll e/ou páginas não presentes no preview Astro | CSS legado/Jekyll | Não migrar nem apagar nesta issue sem identificar a dependência legada e o momento de corte |

A matriz é deliberadamente conservadora: “proprietário proposto” não significa que a regra já foi movida nem autoriza remover o seletor da folha atual.

## 5. Sobreposições e riscos confirmados

1. `global.css` importa as duas folhas extensas de estilos de apresentação, fazendo com que todos os roteiros Astro recebam regras de landing, catálogos e componentes não utilizados naquela página.
2. `Attraction.css` contém regras de `.experience-card*` que também aparecem nas folhas globais. Remover uma das versões sem comparar especificidade, ordem de importação, media queries e estados pode alterar a aparência.
3. `City.css` e `IntercityRoute.css` já implementam contratos locais para classes que também aparecem nas folhas globais.
4. `preview-components.css` e `editorial-contracts.css` compartilham responsabilidades de composição de roteiro, galeria, fatos, rota e cartões editoriais.
5. `editorial-contracts.css` não é uma folha puramente “compartilhada Astro”: contém grupos de classes de páginas e componentes que não são importados por componentes Astro identificados nesta primeira passagem.
6. `global.css` carrega o CSS de todos os domínios por importação transitiva. A migração deve remover a dependência global, não apenas adicionar imports locais que coexistam com as regras antigas.
7. `design-tokens.generated.css` é gerada em `predev`, `precheck` e `prebuild`; não editar manualmente nem confundir sua ausência no Git com ausência de tokens em runtime.

## 6. Plano de migração e validação

1. Fechar a matriz seletor → folha atual → consumidor Astro → consumidor legado → proprietário → destino. Incluir regras dentro de media queries, estados, pseudo-elementos e breakpoints.
2. Separar a composição de shell/página das fichas de domínio. O shell fica no layout; cada componente mantém seu CSS local; padrões usados por mais de um componente ficam em módulos compartilhados explícitos.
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
- [ ] Inventário exaustivo de seletores/consumidores, incluindo CSS legado e todos os templates Astro.
- [ ] Migração dos lotes.
- [ ] Verificação automatizada contra dependências globais indevidas.
- [ ] Testes e validação visual desktop/mobile.
- [ ] Atualização final da documentação e conclusão da issue.
