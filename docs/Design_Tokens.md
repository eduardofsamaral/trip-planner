---
layout: page
title: "Design Tokens — Sistema Visual"
permalink: /metodo/design-tokens/
---

# Design Tokens — Sistema Visual do Site

**Versão:** 3.3  
**Fonte de implementação:** `assets/main.scss`, bloco `:root`. A nomenclatura vigente usa camadas `--ds-primitive-*`, `--ds-semantic-*` e papéis de tema `--theme-*`.  
**Escopo:** tokens semânticos para a interface publicada. Não define a estrutura HTML nem o layout de componentes.

## 1. Princípios

- Tokens representam intenção visual e são compartilhados entre componentes independentes.
- Componentes mantêm HTML, classes estruturais, condicionais Liquid e regras de layout próprios.
- Antes de criar um valor novo, verificar se um token existente atende ao mesmo propósito.
- Não reutilizar classes de um componente em outro para obter semelhança visual.
- Não substituir valores distintos por um token genérico quando isso reduzir contraste, hierarquia ou significado.
- Breakpoints ficam documentados nesta página e aplicados diretamente em media queries; custom properties não são válidas como valores de breakpoint em `@media`.

## 2. Arquitetura e nomenclatura

- `--ds-primitive-*` concentra valores-base sem intenção de componente.
- `--ds-semantic-*` define papéis consumidos pelos componentes; é a API visual pública do sistema.
- `--theme-*` fornece valores configuráveis do tema para contextos que precisam refletir a identidade ativa, inclusive elementos consumidos por JavaScript.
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

| Token | Intenção |
|---|---|
| `--ds-semantic-font-family-body` | Família sem serifa para texto e interface |
| `--ds-semantic-font-family-display` | Manrope, sem serifa, para títulos editoriais e destaques tipográficos |
| `--ds-semantic-font-size-xs/sm/md/lg` | Escala compacta de texto |
| `--ds-semantic-line-height-tight` | Entrelinha de títulos |
| `--ds-semantic-line-height-body` (`1.68`) | Entrelinha de leitura |
| `--ds-semantic-line-height-compact` (`1.35`) | Entrelinha compacta de rótulos e valores funcionais |
| `--ds-semantic-font-weight-regular/medium/semibold/bold/extrabold` | Pesos tipográficos funcionais |
| `--ds-semantic-letter-spacing-label` (`.055em`) | Tracking de rótulos compactos |
| `--ds-semantic-letter-spacing-emphasis` (`.06em`) | Tracking de títulos de subseção em caixa alta |

Famílias tipográficas: `--ds-semantic-font-family-body` mantém a pilha sem serifa nativa do sistema para corpo, interface e informação funcional; `--ds-semantic-font-family-display` usa Manrope para títulos editoriais e destaques tipográficos. Manrope é carregada pelo Google Fonts com `display=swap`; a pilha local sem serifa funciona como fallback quando a rede ou o serviço externo não estiver disponível. Os consumidores devem usar os tokens, não repetir as pilhas diretamente. Quando o tamanho corresponde exatamente à escala compacta, usar `--ds-semantic-font-size-xs/sm/md/lg`; valores fluidos (`clamp`) e tamanhos específicos de componentes permanecem explícitos. Títulos com entrelinha de `1.2` usam `--ds-semantic-line-height-tight`. Rótulos e valores compactos usam `--ds-semantic-line-height-compact`; pesos funcionais devem usar os tokens de `font-weight`, e tracking de rótulos/subseções deve usar os papéis `letter-spacing` documentados. A distinção tipográfica é intencional: fichas editoriais de atrações, pratos e restaurantes usam Manrope nos títulos; cards comparativos e operacionais de regiões, hospedagem, transporte e orientações práticas (incluindo segurança, costumes e logística) mantêm a sem serifa em todos os elementos, inclusive títulos internos, valores e métricas, para leitura compacta.

### Cor semântica e estados

| Token | Intenção |
|---|---|
| `--ds-semantic-color-surface-soft` | Superfície suave neutra |
| `--ds-semantic-color-text-on-soft` | Texto legível sobre superfície suave |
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

- Cada componente possui seu próprio HTML, classes estruturais, condicionais Liquid e regras de layout.
- Componentes podem consumir os mesmos tokens e convenções de interação.
- Não compartilhar classes estruturais, seletores de descendência ou árvores DOM apenas porque os componentes têm aparência semelhante.
- Se duas bases visuais precisarem ser idênticas, declarar os estilos em cada componente e compartilhar apenas os valores via tokens.
- Alterar o layout de um componente não pode modificar outro componente incidentalmente.

## 7. Acessibilidade e responsividade

- Foco visível e contraste adequado são requisitos, não decoração opcional.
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
