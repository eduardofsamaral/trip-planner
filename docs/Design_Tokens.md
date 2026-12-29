---
layout: page
title: "Design Tokens — Sistema Visual"
permalink: /metodo/design-tokens/
---

# Design Tokens — Sistema Visual do Site

**Versão:** 3.8  
**Fonte de implementação:** `assets/main.scss`, bloco `:root`. A nomenclatura vigente usa camadas `--ds-primitive-*`, `--ds-semantic-*` e papéis de tema `--theme-*`.  
**Escopo:** tokens semânticos para a interface publicada. Não define a estrutura HTML nem o layout de componentes.

## 1. Princípios

- Tokens representam intenção visual e são compartilhados entre componentes independentes.
- Componentes de domínio mantêm conteúdo, estados e regras próprios. Quando houver uma estrutura visual realmente comum, podem compor um componente visual compartilhado com slots explícitos; isso não transfere semântica de domínio.
- Antes de criar um valor novo, verificar se um token existente atende ao mesmo propósito.
- Não reutilizar classes estruturais de componentes independentes apenas para obter semelhança visual; compartilhar estrutura somente por meio de um componente visual explícito e documentado.
- Não substituir valores distintos por um token genérico quando isso reduzir contraste, hierarquia ou significado.
- Breakpoints ficam documentados nesta página e aplicados diretamente em media queries; custom properties não são válidas como valores de breakpoint em `@media`.

## 2. Arquitetura e nomenclatura

- `--ds-primitive-*` concentra valores-base sem intenção de componente.
- `--ds-semantic-*` define papéis consumidos pelos componentes; é a API visual pública do sistema.
- `--theme-*` fornece valores configuráveis do tema para contextos que precisam refletir a identidade ativa, inclusive elementos consumidos por JavaScript.

**Estado implementado:** a folha atual declara uma única configuração em `:root`. Os papéis `--theme-*` existentes estão concentrados na configuração cromática do mapa Atlas; isso não constitui, por si só, um mecanismo completo de múltiplos temas intercambiáveis. A arquitetura admite temas, mas qualquer segundo tema exige definição explícita de escopo, valores, fallback, integração CSS/JavaScript e testes. Não documentar capacidade futura como recurso já implementado.
- `--ds-component-*` só deve ser criado quando um valor específico de componente for justificado, documentado e reutilizável.
- Valores literais ficam nas definições centrais dos tokens. Componentes e scripts consomem papéis semânticos ou de tema; não mantêm paletas próprias.
- Os nomes `--atlas-*` pertencem à nomenclatura histórica e não devem ser reintroduzidos em novos consumidores. A sequência de migração de tokens aprovada na Issue #228 foi concluída nos Lotes A–E (#238–#242). Referências históricas ou residuais em documentação devem ser tratadas como inconsistências documentais localizadas; não representam, por si só, uma etapa geral ainda aberta da #228.

## 3. Catálogo de tokens

### Compatibilidade e identidade existente

| Token | Valor atual | Intenção |
|---|---|---|
| `--ds-semantic-color-text-primary` | `#24312f` | Texto principal |
| `--ds-semantic-color-text-secondary` | `#65736f` | Texto secundário |
| `--ds-semantic-color-surface-page` | `#f7f6f2` | Fundo geral |
| `--ds-semantic-color-surface-card` | `#fffefa` | Superfície de cards |
| `--ds-semantic-color-border-subtle` | `#e5e2d9` | Borda/divisor discreto |
| `--ds-semantic-color-accent` | `#37685b` | Acento principal |
| `--ds-semantic-color-accent-strong` | `#244b42` | Acento com maior contraste |
| `--ds-primitive-color-map-optional-marker` | `#8a7651` | Primitivo usado pelo papel de marcador opcional no tema Atlas |
| `--ds-semantic-color-surface-sand` | `#e9e1d1` | Superfície temática quente |
| `--ds-semantic-radius-lg` | `18px` | Raio legado de cards |

### Tipografia

A especificação abaixo registra os valores efetivamente declarados em `assets/main.scss`. Esta tabela é a referência documental única para a escala tipográfica compartilhada; não implica que todos os seletores existentes já consumam tokens.

#### Famílias tipográficas

| Papel | Token | Valor efetivo | Aplicação observada |
|---|---|---|---|
| Corpo e interface | `--ds-semantic-font-family-body` | `-apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif` | Texto corrido, interface, métricas e informação operacional. |
| Display editorial | `--ds-semantic-font-family-display` | `"Manrope", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif` | Títulos editoriais e destaques de atrações, pratos, capítulos e páginas. |

Manrope é carregada pelo Google Fonts nos pesos 400, 500, 600, 700 e 800, com `display=swap`. A pilha local sem serifa é o fallback quando a fonte externa não está disponível. O fallback não é uma terceira família semântica: ele integra a definição do papel correspondente.

A distinção de família é intencional. Fichas editoriais de atrações e gastronomia usam display nos títulos; cards comparativos e operacionais — regiões, hospedagem, transporte e orientações práticas — mantêm a família body inclusive nos títulos internos, valores e métricas.

#### Escala de tamanhos implementada

| Função semântica | Token | Valor efetivo | Consumidores identificados |
|---|---|---:|---|
| Auxiliar mínimo / metadado compacto | `--ds-semantic-font-size-xs` | `.68rem` | Rótulos, chips, badges, notas, créditos, legendas e metadados compactos. |
| Texto secundário compacto | `--ds-semantic-font-size-sm` | `.8rem` | Contextos, descrições curtas, links operacionais e conteúdo auxiliar. |
| Texto funcional intermediário | `--ds-semantic-font-size-md` | `.9rem` | Valores de indicadores, avaliações, campos e conteúdo de apoio. |
| Texto funcional padrão | `--ds-semantic-font-size-lg` | `1rem` | Valores de destaque funcional, títulos operacionais compactos e texto padrão de componentes. |
| Corpo de leitura | `--ds-semantic-font-size-body` | `1rem` | Corpo de leitura em introduções, conteúdo gastronômico e conteúdo prático. |
| Título de capítulo | `--ds-semantic-font-size-heading-chapter` | `clamp(2rem, 3.2vw, 2.35rem)` | Hero da home e capítulo de cidade. |
| Título do Hero de roteiro | `--ds-component-trip-hero-title-size` | `clamp(2.2rem, 5vw, 4rem)` | Título principal da abertura dos roteiros, com escala fluida própria. |
| Resumo do Hero de roteiro | `--ds-component-trip-hero-summary-size` | `clamp(1.05rem, 1.6vw, 1.25rem)` | Texto de apresentação da abertura dos roteiros, preservando a leitura em telas amplas e compactas. |
| Título de seção | `--ds-semantic-font-size-heading-section` | `1.5rem` | Cabeçalho de ExperienceCard, região e perfil de capítulo. |
| Título de subseção | `--ds-semantic-font-size-heading-subsection` | `1.125rem` | Métrica de etapa e headings locais de quinto nível. |
| Título de card | `--ds-semantic-font-size-heading-card` | `1.35rem` | Títulos de ExperienceCard, FoodCard, RestaurantCard, RegionCard e capítulo de visita. |

Os tamanhos são valores CSS em `rem`; a conversão em pixels depende do tamanho-base configurado pelo navegador. A escala compacta não deve ser interpretada como uma escala obrigatória para cada elemento: tamanhos fluidos e dimensões intrínsecas de componentes podem permanecer locais quando sua função e seu contexto justificarem.

#### Entrelinha, peso e espaçamento entre letras

| Papel | Token | Valor efetivo | Uso observado |
|---|---|---:|---|
| Títulos compactos | `--ds-semantic-line-height-tight` | `1.2` | Headings e títulos editoriais. |
| Leitura | `--ds-semantic-line-height-body` | `1.68` | Corpo de texto e conteúdo descritivo. |
| Informação compacta | `--ds-semantic-line-height-compact` | `1.35` | Chips, rótulos, valores e notas funcionais. |
| Regular | `--ds-semantic-font-weight-regular` | `400` | Peso base; uso explícito localizado. |
| Medium | `--ds-semantic-font-weight-medium` | `500` | Ênfase moderada e títulos operacionais. |
| Semibold | `--ds-semantic-font-weight-semibold` | `600` | Ênfase intermediária, títulos e controles. |
| Bold | `--ds-semantic-font-weight-bold` | `700` | Valores, ações e títulos funcionais. |
| Extrabold | `--ds-semantic-font-weight-extrabold` | `800` | Rótulos e metadados de alta ênfase. |
| Rótulo | `--ds-semantic-letter-spacing-label` | `.055em` | Rótulos compactos, frequentemente em caixa alta. |
| Ênfase | `--ds-semantic-letter-spacing-emphasis` | `.06em` | Títulos de subseção e cabeçalhos com intenção de ênfase. |

Os pesos correspondem aos arquivos de fonte carregados para Manrope. A família body depende das famílias disponíveis no sistema operacional; o navegador seleciona o peso correspondente disponível na pilha.

#### Mapa de consumidores por função

O mapeamento abaixo resume os consumidores identificados na folha de estilos atual. Não substitui a inspeção do seletor e da cascata quando uma alteração for proposta.

| Função | Consumidores representativos |
|---|---|
| Display editorial | `.home-hero h1`, `.experience-card h4/h5`, `.experience-region`, `.trip-hero h1`, `.trip-route__heading h2`, `.day-trip-overview__heading h3`, `.trip-visit-chapter h3`, títulos de galeria e de cards de catálogo. |
| Família funcional | `body`, `.trip-hero__subtitle`, valores de `TripFact` e `FinancialIndicator`, métricas de ExperienceCard, Chip e ClassificationBadge, títulos compactos de hospedagem e restaurante. |
| Títulos de capítulo/seção/card | `.home-hero h1`, `.trip-city-chapter h3`, `.experience-card__title`, `.experience-region`, `.food-card__title`, `.restaurant-card__title`, `.region-card__title` e `.trip-visit-chapter h3`. |
| Texto de leitura e apoio | Corpo global, introduções, descrições de cards, conteúdo de InfoSection, notas e textos auxiliares. |
| Metadados e rótulos | `Chip`, `Indicator`, `ClassificationBadge`, rótulos de indicadores financeiros, eyebrows, labels de formulários e notas de fontes. |

#### Valores locais e lacunas identificadas

A auditoria da folha de estilos encontrou declarações tipográficas locais em vários contextos, inclusive valores de tamanho, peso, entrelinha e tracking que não referenciam tokens semânticos. Isso não significa que todas sejam violações: parte delas atende a funções específicas (por exemplo, títulos fluidos do hero, números de destaque, legendas, tabelas, controles e métricas compactas). A existência dessas declarações, porém, impede afirmar que toda a tipografia atual esteja centralizada.

As exceções e os pontos de revisão mais relevantes são:

- **Escalas fluidas e de composição:** títulos do hero da viagem, títulos do catálogo, chamadas e métricas usam `clamp()` ou tamanhos locais. Devem ser avaliados por função e comportamento responsivo, não substituídos automaticamente por um token de tamanho fixo.
- **Elementos de interface e dados densos:** tabelas, abas, estados, rotas, indicadores e controles possuem escalas locais compactas. Confirmar se representam um papel recorrente antes de propor centralização.
- **Pesos locais intermediários:** há valores como `650`, `750` e `750/800` em componentes existentes, enquanto a escala compartilhada oferece 400/500/600/700/800. Não arredondar esses valores sem avaliar a hierarquia e a aparência resultante.
- **Tracking:** a regra vigente para títulos editoriais é `letter-spacing: normal`. As exceções documentadas permanecem restritas ao wordmark `.site-title` e aos dígitos de destaque `.overview-stat strong`; não propagar tracking negativo. Eyebrows e rótulos têm papéis próprios e usam tracking positivo.
- **Tokens de uso mais restrito:** `font-size-heading-subsection` e `font-weight-regular` têm poucos consumidores explícitos. Sua baixa frequência deve ser registrada, não tomada isoladamente como motivo para remoção ou expansão.

O teste `tests/test_design_token_typography.py` verifica a presença e o consumo de parte dos tokens funcionais e contratos específicos. Ele não prova que todas as declarações tipográficas da folha de estilos usem tokens, nem valida por si só a paridade visual de todos os componentes. A fiscalização de novas declarações e a inspeção do legado têm escopos distintos.

#### Regras de evolução

1. Usar esta tabela como referência dos valores compartilhados efetivamente implementados.
2. Mapear consumidores reais antes de propor novo token ou alterar um valor.
3. Distinguir token implementado, recomendação e exceção local; não apresentar propostas como estado vigente.
4. Preservar tamanhos fluidos e decisões locais legítimas quando sua função não for compartilhada.
5. Não criar token para cada combinação de tamanho/peso nem para um único ajuste sem recorrência.
6. Não alterar a hierarquia semântica dos headings para obter aparência visual.
7. Qualquer mudança tipográfica deve revisar quebras, colisões, legibilidade e comportamento em desktop, tablet, mobile e mobile estreito.
8. A consolidação documental não autoriza migração visual em massa. Ajustes de consumidores devem ter justificativa, escopo e validação próprios.

### Cor semântica e estados

| Token | Intenção |
|---|---|
| `--ds-semantic-color-surface-soft` | Superfície suave neutra |
| `--ds-semantic-color-text-on-soft` | Texto legível sobre superfície suave |
| `--ds-semantic-color-circuit` | Fundo roxo próprio dos cabeçalhos de circuito itinerante |
| `--ds-semantic-color-text-on-circuit` | Texto sobre o fundo de circuito itinerante |
| `--ds-semantic-color-border-strong` | Borda de estado informativo/destaque |
| `--ds-semantic-color-border-neutral` | Borda de estado neutro |
| `--ds-semantic-color-surface-neutral` / `--ds-semantic-color-text-neutral` | Estado neutro |
| `--ds-semantic-color-surface-info` / `--ds-semantic-color-text-info` | Estado informativo |
| `--ds-semantic-color-surface-success` / `--ds-semantic-color-text-success` | Estado positivo |
| `--ds-semantic-color-surface-warning` / `--ds-semantic-color-text-warning` | Aviso |
| `--ds-semantic-color-border-warning` / `--ds-semantic-color-text-warning-strong` | Borda e ênfase de aviso |
| `--ds-semantic-color-surface-progress` / `--ds-semantic-color-text-progress` / `--ds-semantic-color-border-progress` | Estado em andamento |
| `--ds-semantic-color-surface-danger` / `--ds-semantic-color-text-danger` / `--ds-semantic-color-border-danger` | Estado cancelado/crítico |

### Espaçamento

Os consumidores mapeiam intervalos recorrentes para a escala por intenção: `2xs` para microgaps, `xs` para espaços compactos, `sm` para separações curtas, `md` para padding/gap médio, `lg` para ritmo padrão e `xl` para separações amplas. Valores de composição que não correspondem à escala permanecem locais quando sua diferença é deliberada.

| Token | Valor | Uso típico |
|---|---:|---|
| `--ds-semantic-space-2xs` | `.2rem` | Microgap |
| `--ds-semantic-space-xs` | `.35rem` | Espaço compacto |
| `--ds-semantic-space-sm` | `.55rem` | Separação curta |
| `--ds-semantic-space-md` | `.75rem` | Padding/gap médio |
| `--ds-semantic-space-lg` | `1rem` | Espaço padrão |
| `--ds-semantic-space-xl` | `1.25rem` | Separação ampla |

### Forma, elevação e interação

A escala de raios semânticos existente (`sm`, `md`, `lg` e `pill`) deve ser consumida conforme a intenção do contorno. `pill` representa elementos cápsula, como chips; os demais raios representam superfícies com cantos progressivamente mais arredondados. A espessura de borda compartilhada usa `--ds-semantic-border-width`.

| Token | Intenção |
|---|---|
| `--ds-semantic-radius-sm/md/lg/pill` | Raios semânticos |
| `--ds-semantic-border-width` | Espessura padrão de borda |
| `--ds-semantic-shadow-card` | Elevação discreta de card |
| `--ds-semantic-focus-width` | Espessura do contorno de foco |
| `--ds-semantic-focus-offset` | Distância do contorno |
| `--ds-semantic-color-accent` | Cor de foco visível |
| `--ds-semantic-motion-fast` | Duração curta de transição |

## 4. Breakpoints de referência

Os breakpoints abaixo preservam os pontos já usados na folha de estilos; não devem ser alterados nesta prova de conceito:

- `900px`: grades que precisam reduzir colunas em tablet.
- `720px`: composição principal de cards e galerias.
- `680px`: conteúdo compacto e cards gastronômicos.
- `520px`: ajustes estreitos de linha do tempo.
- `480px` e `420px`: ajustes finos para telas pequenas.

Usar o breakpoint mais próximo da necessidade real do componente. Não criar media query redundante ou quase coincidente sem evidência visual.

## 5. Regras para adicionar tokens

1. Identificar a intenção visual e procurar um token existente com a mesma função.
2. Se não existir, escolher nome semântico independente de componente e categoria coerente.
3. Verificar contraste, tema, estados e uso em telas estreitas.
4. Registrar nome, valor, finalidade e exemplos neste catálogo.
5. Atualizar a implementação em `:root` e migrar os consumidores relevantes na mesma PR.
6. Não criar token para um valor isolado que seja uma decisão estrutural/local (por exemplo, largura específica de uma imagem ou proporção exclusiva de um card).

## 6. Propriedade dos componentes

- Componentes de domínio mantêm markup semântico, dados, estados, condicionais e regras próprias.
- Componentes visuais podem ser compartilhados quando representam uma estrutura comum estável e têm uma API explícita de composição (por exemplo, slots), sem condicionais para distinguir domínios.
- O componente visual compartilhado é proprietário de sua própria árvore estrutural e CSS; os componentes de domínio fornecem os slots e estilos semânticos complementares.
- Não compartilhar classes estruturais, seletores de descendência ou árvores DOM diretamente entre componentes independentes apenas porque parecem semelhantes.
- Quando a duplicação for apenas de valores visuais, compartilhar tokens; quando também houver estrutura comum real, avaliar um componente visual neutro e documentá-lo no Catálogo.
- Alterar o layout da base compartilhada exige validar todos os consumidores reais e não pode modificar regras de domínio incidentalmente.

### Verificação automatizada de contraste

O teste `tests/test_design_token_contrast.py` lê as custom properties de `:root` em `assets/main.scss`, resolve cadeias `var(--...)` entre tokens semânticos e primitivos e calcula a luminância relativa e a razão de contraste pela fórmula WCAG 2.x para sRGB. Não usa razões previamente registradas nem valores de cor duplicados no teste. Uma mudança em qualquer cor envolvida altera o resultado calculado e pode reprovar a verificação.

A matriz cobre pares realmente usados por texto principal e auxiliar, links, chips, indicadores, classificações, prioridades e estados semânticos. Texto normal exige 4,5:1; texto grande exige 3:1. Indicadores de foco são verificados contra superfícies comuns com o critério não textual de 3:1. Bordas decorativas não são tratadas automaticamente como controles. O par `text-on-circuit` sobre `color-circuit` é consumido pelo cabeçalho Astro `ItineraryCircuitHeader` e integra a matriz de texto normal (4,5:1); o mesmo par também sustenta o título de capítulo. Papéis sem consumidor identificado continuam fora da matriz até que exista uso real e seu fundo correspondente seja confirmado.

O parser falha explicitamente diante de token ausente, referência circular, cor não suportada ou transparência sem composição conhecida; não ignora silenciosamente pares sem cálculo confiável.

## 7. Acessibilidade e responsividade

- Foco visível e contraste adequado são requisitos, não decoração opcional.
- Os pares de texto e foco efetivamente cobertos, os limites e o método de cálculo estão documentados na seção **Verificação automatizada de contraste**; o teste resolve as referências semânticas até os valores primitivos de `:root`.
- Estado, prioridade e confirmação devem ter rótulos textuais; cor e ícone são complementares.
- Disclosure deve manter semântica nativa, foco visível e indicador compreensível de aberto/fechado.
- Em telas estreitas, conteúdo deve reordenar sem perda de hierarquia ou rolagem horizontal do documento.
- Não reduzir texto, ocultar alertas ou cortar conteúdo para fazer o componente caber.

## 8. Biblioteca local de ícones SVG

A biblioteca de ícones funcionais do projeto fica em `assets/icons/`. Os arquivos são SVGs locais, sem dependência de CDN, pacote JavaScript ou biblioteca remota.

| Arquivo | Significado | Uso editorial |
|---|---|---|
| `clock.svg` | Horário de funcionamento | Abertura/fechamento e horários publicados |
| `meal-time.svg` | Momento de consumo | Tipo de refeição e momento indicado para consumir pratos/bebidas |
| `timer.svg` | Duração | Tempo estimado de visita ou deslocamento |
| `sunrise.svg` | Janela sazonal / melhor momento | Quando visitar; não usar para horário de funcionamento |
| `ticket.svg` | Ingresso | Entrada, tarifa e bilhete |
| `utensils.svg` | Perfil culinário | Tipo/especialidade de prato ou estabelecimento |
| `map-pin.svg` | Localização | Região, bairro ou relação territorial |
| `price-tag.svg` | Preço | Faixa de preço ou custo geral |
| `star.svg` | Avaliação | Nota/avaliação, sempre acompanhada de contexto textual |
| `calendar-check.svg` | Reserva | Reserva necessária ou canal de agendamento |
| `bed.svg` | Hospedagem | Identificação visual de propriedade |
| `train.svg` | Acesso ferroviário | Acesso por trem ou estação ferroviária |
| `bus.svg` | Excursão rodoviária | Ônibus e excursões rodoviárias compartilhadas |
| `car.svg` | Transfer rodoviário privado | Carro com motorista ou transfer privado |
| `clipboard-check.svg` | Checklist e conferência | Verificações antes de contratar ou executar uma atividade |
| `shopping-bag.svg` | Conveniência | Comércio e serviços cotidianos |
| `footsteps.svg` | Percurso e deslocamentos | Esforço físico em atrações e limitações de percurso em regiões |

Os ícones seguem geometria `24 × 24`, traço arredondado de `1.8` e cor derivada do papel semântico de acento do tema. `currentColor` não é usado nos ícones funcionais para evitar variação acidental entre contextos. Ícones são decorativos quando acompanhados por rótulo textual: usar `alt=""` e `aria-hidden="true"`. Nunca depender apenas do pictograma para comunicar preço, horário, prioridade, segurança ou estado de reserva.

A biblioteca é intencionalmente pequena e semântica. `footsteps.svg` é a representação canônica de esforço físico e deslocamentos; `timer.svg`, de duração; `clock.svg`, de horários de funcionamento; `meal-time.svg`, de momento de consumo. Os antigos `footprints.svg`, `stopwatch.svg` e `meal.svg` foram retirados por duplicarem intenções já cobertas; `meal-time.svg` é um novo desenho distinto e aprovado para o conceito específico de refeição. Antes de criar um novo arquivo, verificar se um ícone existente representa a mesma intenção. Não duplicar variantes apenas por preferência estética. Imagens SVG devem usar caminho local com `relative_url`; não carregar bibliotecas externas ou emojis como substitutos de ícones funcionais do sistema.

## 9. Aplicação piloto no Egito

A biblioteca é aplicada aos componentes do piloto sem unificar suas estruturas:

- `experience-card`: `timer.svg` para duração; `clock.svg` para funcionamento; `sunrise.svg` para sazonalidade; `ticket.svg` para ingresso; `footsteps.svg` para o quinto indicador opcional de esforço físico, quando útil.
- `food-card`: `utensils.svg` para perfil culinário; `meal-time.svg` para momento de consumo; `map-pin.svg` para relação territorial.
- `restaurant-card`: `utensils.svg` para especialidade; `map-pin.svg` para localização; `price-tag.svg` para faixa de preço quando houver esse campo. Os três fatos são apresentados como chips compactos com ícone à esquerda; `clock.svg` permanece reservado à linha operacional de funcionamento.
- `region-card`: `train.svg`, `shopping-bag.svg` e `footsteps.svg` para os três fatos equivalentes de acesso, conveniência e limitações/deslocamentos; todos usam o padrão em linha `.region-card__fact`, com ícone à esquerda, título e descrição.
- `stay-card`: `bed.svg` para identificação de hospedagem.
- `restaurant-card`: `credit-card.svg` para a subseção Pagamento.

Os SVGs mantêm o arquivo-fonte em `24 × 24`, mas o tamanho de exibição é contextual: `experience-card` e `restaurant-card` usam `24 × 24 px`; `food-card` usa `16 × 16 px` nos chips compactos; `region-card` usa `1.1rem` nas linhas factuais; `stay-card` usa `1.15rem` dentro do contêiner de identidade de `2rem`. Não ampliar os ícones compactos automaticamente: preservar a hierarquia e o espaço disponível de cada componente.
`food-card` e `restaurant-card` mantêm layouts, classes e contratos independentes. `experience-card` mantém seu destaque visual, ordem de indicadores e disclosure. Ícones sem dado correspondente (por exemplo, avaliação e reserva) não devem ser inseridos apenas para preencher a biblioteca. A migração dos demais roteiros depende de validação própria e não é automática.

---

- **1.0 — 16/12/2026:** catálogo inicial de tokens semânticos e governança; prova de conceito com pratos e restaurantes.
- **1.1 — 16/12/2026:** catálogo da biblioteca local de ícones SVG, vocabulário semântico e regras de acessibilidade; sem dependências externas.
- **1.2 — 16/12/2026:** aplicação semântica dos ícones aos componentes de atrações, pratos e restaurantes no piloto Egito, preservando os contratos e layouts independentes.
- **1.3 — 16/12/2026:** consolidação dos tokens tipográficos e da biblioteca SVG: famílias e entrelinha centralizadas, desenho/cor/traço uniformizados e remoção de três arquivos sem uso que duplicavam significados existentes.
- **1.4 — 16/12/2026:** adoção dos tokens de escala nos tamanhos recorrentes e da entrelinha compacta em títulos, preservando tamanhos fluidos e específicos.
- **1.5 — 16/12/2026:** substituição do ícone ambíguo `meal-time.svg` pelo relógio simples `clock.svg` para momento de consumo no piloto Egito; `utensils.svg` permanece para especialidade culinária.
- **1.6 — 16/12/2026:** `footsteps.svg` passa a identificar o quinto indicador opcional de esforço físico nas fichas de atrações, sem torná-lo obrigatório.
- **1.7 — 16/12/2026:** removidos `meal-time.svg` (substituído por `clock.svg`) e `scale.svg` (substituído por `footsteps.svg` no card de regiões); `calendar-check.svg` e `star.svg` permanecem como recursos sem uso atual, preservados para necessidades futuras semanticamente distintas.
- **1.9 — 16/12/2026:** validação final do isolamento de `food-card` e `restaurant-card`; regras de grade e tipografia passam a ser declaradas separadamente por componente, e estilos legados sem correspondência no HTML do restaurante são removidos.
- **2.0 — 16/12/2026:** adicionado `meal-time.svg` para momento de consumo, separando-o de `clock.svg` (funcionamento) e `utensils.svg` (perfil culinário).
- **2.1 — 16/12/2026:** chips de restaurante alinhados visualmente aos chips gastronômicos, mantendo classes e estrutura próprias; fallback ilustrado minimalista em WebP, discreto e de baixo contraste, proporção 13:8 e largura máxima de 400 px; cabeçalho alinhado à hierarquia de hospedagem.
- **2.2 — 17/12/2026:** adicionados `bus.svg` para modalidade rodoviária e `clipboard-check.svg` para conferência pré-contratação, evitando reutilizar ícones de rota e reserva em significados distintos.


## 8. Convenção cromática dos títulos e subseções
- `--ds-semantic-color-text-secondary` (`#65736f`) é a cor dos títulos internos de subseções e dos rótulos que organizam detalhes dentro de cards/disclosures.
- `--ds-semantic-color-accent-strong` (`#244b42`) é a cor dos títulos principais de cards, nomes de atrações/restaurantes e valores de maior ênfase.
- `--ds-semantic-color-accent` (`#37685b`) permanece para elementos de identidade e destaque funcional, como bordas e indicadores.
- Não usar `accent-dark` em títulos internos apenas para aumentar sua saliência; isso enfraquece a hierarquia.
- Componentes equivalentes devem respeitar a mesma distinção: títulos principais em `accent-dark`; títulos de detalhamento em `muted`.


## 9. Base visual compartilhada dos indicadores

- Usar exclusivamente `_includes/components/indicator.html` para indicadores informativos.
- Texto à esquerda; ícone à direita, alinhado ao topo; nota auxiliar abaixo do valor, alinhada à coluna textual.
- Fundo `--ds-semantic-color-surface-card`, borda `--ds-semantic-color-border-subtle`, raio `--ds-semantic-radius-lg` e fonte funcional `--ds-semantic-font-family-body`.
- Grades responsivas compartilhadas; textos longos quebram dentro do próprio indicador sem sobrepor vizinhos.
- **1.6 — 16/12/2026:** restauração do padrão visual das caixas de indicadores.


## 10. Hierarquia interna dos indicadores

- O include compartilhado organiza rótulo, valor e nota na coluna textual à esquerda e o ícone na coluna direita.
- Rótulo, valor e nota usam `--ds-semantic-font-family-body`; valor recebe maior peso e contraste.
- Nota auxiliar opcional abaixo do valor, alinhada à coluna textual e em tamanho menor/cor `--ds-semantic-color-text-secondary`; não a alinhar sob o ícone.
- A variante compacta altera apenas padding e escala do valor; não altera estrutura, ordem ou posição do ícone.
- **1.7 — 16/12/2026:** hierarquia consolidada para indicadores com e sem texto auxiliar.


- **1.8 — 16/12/2026:** esclarecido que o padrão de pílula se aplica à caixa; tipografia permanece específica de cada componente.


## 11. Caixa visual dos indicadores — correção de referência

- A forma é retangular com cantos arredondados (`--ds-semantic-radius-lg`), não cápsula (`--ds-semantic-radius-pill`).
- Preservar a borda fina, o fundo `--ds-semantic-color-surface-card`, o padding uniforme e a distribuição responsiva compartilhada.
- A mudança aprovada de tipografia não autoriza alterar fundo, borda, raio, padding ou estrutura.
- Rótulos, valores e notas usam a tipografia funcional sem serifa aprovada; a hierarquia de tamanho e peso continua específica por componente.


## Sistema único de indicadores — vigente
- Estrutura única: `_includes/components/indicator.html`; classes `.atlas-indicator*`.
- Texto (rótulo, valor e nota) à esquerda; ícone à direita, alinhado ao topo. A nota fica abaixo do valor, alinhada à coluna textual.
- Fundo `--ds-semantic-color-surface-card`, borda `--ds-semantic-color-border-subtle`, raio `--ds-semantic-radius-lg`, padding uniforme e fonte funcional `--ds-semantic-font-family-body`.
- A variante `compact` reduz densidade sem alterar a estrutura ou a posição do ícone. Chips decorativos de metadados de pratos não são indicadores decisórios.
- Grades de atrações, indicadores de restaurantes e indicadores de hospedagem usam o mesmo componente e comportamento responsivo. **Os fatos de pratos e bebidas não entram nessa grade:** permanecem como chips decorativos próprios do `food-card`, com ícone à esquerda, texto em linha, formato de cápsula e fundo `--ds-semantic-color-surface-soft`. Não aplicar `.atlas-indicator` nem `components/indicator.html` aos chips gastronômicos.


## Painéis de atenção, condições e pendências
- Usar o componente visual compartilhado `.atlas-caution` para condições de hospedagem, alertas alimentares e ressalvas de restaurantes. Trade-offs rotineiros de bairros/regiões são o terceiro indicador factual do `region-card`, não um painel de atenção.
- O painel tem fundo preenchido, borda discreta, borda lateral de ênfase, cantos arredondados e padding consistente. Não usar apenas uma barra lateral sobre fundo transparente.
- Estado neutro/compromisso: `--ds-semantic-color-surface-neutral`, borda neutra e ênfase muted.
- Estado de atenção/risco: `--ds-semantic-color-surface-warning`, borda warning e ênfase âmbar. Estado crítico mantém o mesmo fundo de alerta, com borda lateral mais forte.
- O rótulo fica acima do texto; o conteúdo permanece legível, sem excesso de caixa alta. O painel deve adaptar a largura e quebrar texto em mobile.
- A severidade depende do significado: trade-off cotidiano não é automaticamente um alerta; alergênicos, restrições e pendências que possam inviabilizar a decisão recebem destaque warning.

- **2.2 — 16/12/2026:** dimensões responsivas de restaurantes ampliadas para 400 px, com proporção 13:8 e empilhamento mobile.
- **2.4 — 17/12/2026:** introduz camadas primitivas, semânticas e de tema; migra os consumidores SCSS para `--ds-semantic-*` e conecta as cores do mapa aos papéis `--theme-map-*`, compartilhados entre CSS e JavaScript.
- **2.3 — 16/12/2026:** fallback ilustrado WebP simplificado, de baixo contraste; cabeçalho de restaurante alinhado à hierarquia visual de hospedagem.


- **2.5 — 17/12/2026:** adiciona `credit-card.svg` ao vocabulário de ícones para identificar a subseção Pagamento em `restaurant-card`.


- **2.6 — 17/12/2026:** Lote A da Issue #228: centraliza pesos tipográficos funcionais, tracking de rótulos e entrelinha compacta; migra os consumidores de `Indicator`, `InfoSection` e chips existentes sem alterar estrutura, conteúdo ou layout.


- **2.7 — 17/12/2026:** Lote C da Issue #228: centraliza cores de estados em pares semânticos, adiciona papéis progress/danger e migra status de viagem, revisão de transporte e estado de visto para tokens. Razões de contraste dos pares de texto/superfície foram verificadas e registradas nos testes.


- **2.8 — 17/12/2026:** Lote D da Issue #228: migra pesos, tracking e entrelinha recorrentes de `Card`, `ListItemCard` e `HighlightCard` para tokens funcionais; substitui cores neutras e informativas equivalentes nas variantes de prioridade e mantém local a combinação exclusiva de destaque imperdível. Estrutura, conteúdo, geometria e layouts de domínio preservados.

### Variante highlight de InfoSection

**Histórico:** **3.2 — 18/12/2026:** explicita que `highlight` não altera a cor tipográfica do título; mantém `--ds-semantic-color-text-secondary` compartilhada com `default`.

**Histórico:** **3.1 — 18/12/2026:** padroniza o exemplo gastronômico de `InfoSection` como “Onde encontrar”.

**Histórico:** **3.0 — 18/12/2026:** documenta a aplicação da variante a orientação de busca e integração ao roteiro, sem confundi-la com Alert.

`InfoSection` oferece `variant="highlight"` para enfatizar orientações e contexto informativo sem classificar o conteúdo como alerta. A variante altera superfície, borda e espaçamento, mas preserva a cor tipográfica compartilhada do título (`--ds-semantic-color-text-secondary`), igual à variante `default`. Usos aprovados: “Onde encontrar” em FoodCard e “Como encaixar no roteiro” em ExperienceCard. Não aplicar automaticamente a preços, horários, contatos, fontes ou dados comparativos. A variante usa superfície suave, borda lateral de acento e título sem divisor inferior. A composição consome tokens semânticos de superfície, acento, espaçamento, tipografia e raio; não cria paleta nem tokens exclusivos. Usar `Alert` somente quando houver condição, risco ou restrição que demande atenção.

## 10. Consumo nos componentes gerais

O Lote E aplica os papéis semânticos existentes aos componentes gerais quando a equivalência de intenção e valor é exata: raios `sm/md/lg/pill`, espessura padrão de borda, pesos funcionais, espaçamentos recorrentes e duração curta de movimento. Valores de composição (grids, proporções, alturas, dimensões de mídia, offsets e breakpoints) permanecem no contrato local quando não há papel compartilhado equivalente.

O status operacional do catálogo continua distinto de Chip e de prioridade editorial. Alertas mantêm severidade própria; fatos de região permanecem descritivos e não são convertidos automaticamente em Indicator. `prefers-reduced-motion` reduz transições e animações não essenciais sem ocultar conteúdo ou estados.

- **2.9 — 17/12/2026:** documenta o consumo dos tokens semânticos pelos componentes gerais e a regra transversal de movimento reduzido.

### 10.1 Contrato visual compartilhado de Chip — 18/12/2026

Os chips de metadados de FoodCard, RestaurantCard e StayCard usam a mesma apresentação visual do chip de prato: cápsula, superfície de card, borda sutil, padding 2xs/sm, tipografia xs, ícone de 16 px à esquerda e espaçamento xs entre chips. O contrato fica em `.atlas-chip` e consome tokens semânticos. Os domínios preservam apenas conteúdo, quantidade, ordem, notas e composição; não devem sobrescrever tipografia, geometria, cores, ícones ou espaçamento interno dos chips. A diferença de rótulos continua semântica: o nome do fato permanece acessível por `aria-label` e `title`.

### Alert — contrato visual compartilhado

- A apresentação compartilhada usa `.atlas-alert`, implementada em `_includes/components/alert.html`.
- O domínio fornece severidade (`neutral`, `warning` ou `critical`), título e conteúdo; o componente visual não interpreta risco, elegibilidade ou decisão.
- Neutro usa superfície e borda neutras; warning e critical usam a superfície semântica warning. Critical recebe ênfase lateral mais forte e semântica de anúncio assertivo.
- O título é textual e explícito. O conteúdo permanece integralmente visível, fora de disclosures.
- Consumidores podem acrescentar classe de composição, mas não sobrescrever cores, tipografia, borda ou geometria do contrato compartilhado.
- Não depender apenas de cor para comunicar severidade. O título e o texto devem explicar a condição.



- **3.3 — 26/12/2026:** reconcilia o estado da migração com os Lotes A–E concluídos e esclarece que a Issue #228 não permanece aberta para uma migração geral de referências históricas.
- **3.4 — 26/12/2026:** documenta a verificação automatizada de contraste calculada a partir dos tokens CSS efetivos, cobrindo texto normal/grande, estados semânticos, componentes informativos e foco.
- **3.5 — 26/12/2026:** consolida a governança de valores locais, diferencia a arquitetura de temas do estado efetivamente implementado e registra os limites da fiscalização automatizada.
- **3.6 — 28/12/2026:** adiciona tokens de tipografia exclusivos para o título e o resumo do Hero de roteiro, preservando a escala fluida anterior sem alterar a escala compartilhada de títulos.
- **3.7 — 29/12/2026:** registra o consumo do par de contraste do cabeçalho de circuito itinerante na matriz WCAG, preservando a paleta semântica já existente.


## 9. Governança de valores locais e evolução

A existência de tokens não significa que toda declaração visual do repositório esteja centralizada. A folha `assets/main.scss` contém regras locais legadas e decisões específicas de composição. A fiscalização automatizada protege novas alterações no escopo configurado; o inventário completo em modo `--report` é diagnóstico, não certificação de conformidade nem autorização para migrar todo o legado.

Classificar cada valor local antes de alterá-lo:

| Classe | Tratamento | Exemplos e critério |
|---|---|---|
| Estrutura e geometria | Pode permanecer local | Grid, proporção de imagem, largura/altura intrínseca, recorte, posicionamento, overflow, breakpoint, dimensão de toque e alinhamento específico. Não criar token sem intenção compartilhada. |
| Composição contextual | Pode permanecer local com justificativa | Padding, margin, gap, offset ou dimensão que define uma composição única. Se o mesmo papel visual se repetir em contextos independentes, avaliar token semântico existente antes de criar outro. |
| Linguagem visual compartilhada | Deve consumir token | Cor de texto/superfície/estado, tipografia recorrente, raio, borda, foco, sombra e movimento com intenção compartilhada. Valor literal novo exige justificativa explícita e revisão de escopo. |
| Exceção visual localizada | Exige registro | Gradiente, overlay, cor de imagem/legenda, efeito ou valor específico que não corresponda a papel semântico existente. Registrar seletor, finalidade, consumidores e motivo para não tokenizar. |

A fiscalização de tokens não substitui revisão de arquitetura: verifica declarações visuais no escopo de arquivos e propriedades que o script reconhece, e o modo `--changed-only` limita a avaliação às linhas adicionadas no diff. Mudanças em scripts, dados de tema, seletores não cobertos ou propriedades fora da lista fiscalizada exigem revisão própria. O modo `--report` deve ser usado para triagem do legado, agrupando ocorrências por intenção e consumidor; contagem sintática isolada não determina violação.

Critérios obrigatórios para uma exceção nova:
1. Identificar seletor, consumidor e intenção visual.
2. Demonstrar por que nenhum token semântico existente representa corretamente essa intenção.
3. Explicar por que a diferença não é apenas duplicação de um papel compartilhado.
4. Registrar a exceção na documentação ou no catálogo do componente quando for parte de seu contrato.
5. Definir como validar contraste, estados e responsividade quando aplicável.
6. Reavaliar a exceção quando surgir um segundo consumidor com a mesma intenção.


### 9.1 Critério operacional da fiscalização CSS

A fiscalização automatizada distingue identidade visual de composição local:

- **Exigir tokens:** cores e superfícies, tipografia recorrente, bordas e raios compartilhados, sombras, foco e movimento.
- **Permitir valores locais:** margens, paddings, gaps e demais dimensões/alinhamentos de composição. A repetição de uma mesma intenção em componentes independentes deve motivar avaliação de token, não tokenização automática.
- **Permitir propriedades funcionais/ornamentais locais:** decoração textual e opacidade pontual, desde que não estejam implementando um papel visual compartilhado.
- **Permitir resets neutros:** por exemplo, borda/contorno removidos e valores geométricos zero. Esses resets não definem uma linguagem visual.
- **Manter bloqueio para valores visuais literais:** uma cor, família/tamanho/peso tipográfico, borda colorida, raio, sombra ou estado visual novo sem token continua sendo ocorrência a corrigir ou justificar formalmente.

O script de validação deve aplicar a mesma função de classificação a declarações terminadas por ponto e vírgula e a declarações sem ponto e vírgula. Testes devem cobrir resultados positivos e negativos para cada classe. A classificação automatizada não substitui a revisão humana da intenção visual nem autoriza exceções genéricas para propriedades de identidade visual.

A arquitetura de tokens é independente do formato de autoria e do mecanismo de publicação. HTML, Liquid, Markdown, Astro ou outro renderer não são fonte normativa dos valores visuais: a implementação visual e os contratos do Design System devem poder ser preservados quando a camada de publicação mudar.
