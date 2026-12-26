# Matriz de migração — Design Tokens

 > **Estado:** matriz aprovada e em execução. A sequência foi aprovada antes da PR #238; os Lotes A–D foram concluídos nas PRs #238–#241, e o Lote E está em revisão nesta branch. A matriz não declara inventário exaustivo de cada declaração SCSS; registra decisões por papel visual e consumidor para orientar a migração sem substituições mecânicas.

## 1. Regras de decisão

1. Componentes consomem tokens semânticos; valores-base ficam restritos à definição central de tokens.
2. Reutilizar token existente quando a semântica coincidir. Não criar aliases redundantes.
3. Criar token semântico novo somente quando houver papel recorrente e identificável em mais de um consumidor.
4. Manter local a geometria que define uma composição específica (proporção de galeria, largura de mídia, grid, breakpoint e dimensões intrínsecas), sem transformar cada medida em token.
5. Uma diferença de domínio não justifica, por si só, uma diferença visual. Os contratos aprovados de `Card`, `ListItemCard`, `HighlightCard`, `Chip` e `Indicator` prevalecem.
6. Migrar em lotes pequenos e testar cada lote; não misturar mudança de semântica, conteúdo e aparência.

## 2. Matriz tipográfica

| Papel/consumidor | Situação observada na base | Destino | Ação |
|---|---|---|---|
| Família editorial/títulos | Manrope já definida em `--ds-semantic-font-family-display` | Token existente | Preservar; remover famílias locais apenas se não forem `inherit` nem fallback intencional |
| Corpo/interface | `--ds-semantic-font-family-body` | Token existente | Aplicar aos componentes que ainda declaram família diretamente |
| Título de capítulo | `--ds-semantic-font-size-heading-chapter` | Token existente | Aplicar fora do piloto do Egito após conferir hierarquia |
| Título de seção | `--ds-semantic-font-size-heading-section` | Token existente | Aplicar aos headings equivalentes |
| Sub-seção | `--ds-semantic-font-size-heading-subsection` | Token existente | Aplicar aos títulos de subseção equivalentes |
| Título de card | `--ds-semantic-font-size-heading-card` | Token existente | Aplicar em `Card`, `ListItemCard` e `HighlightCard` conforme seus contratos |
| Corpo e texto auxiliar | `--ds-semantic-font-size-body`, `-sm`, `-xs` | Tokens existentes, semântica a confirmar | Mapear por legibilidade e função, não pelo tamanho numérico isolado |
| Peso | Literais recorrentes 500–800 | Propor `font-weight-regular/medium/semibold/bold/extrabold` semânticos, após validar consumidores | Criar tokens e migrar em lote |
| Entrelinha | `--ds-semantic-line-height-tight/body` cobre apenas parte dos usos | Manter tight/body e propor `line-height-compact/relaxed` somente se os consumidores justificarem | Mapear títulos, corpo, notas e rótulos |
| Tracking | Literais positivos/negativos associados a caixa alta e títulos | Tokens por papel tipográfico, não uma escala genérica | Propor `letter-spacing-label` e `letter-spacing-heading` apenas se a auditoria confirmar recorrência |

## 3. Matriz de cor e estados

| Papel/consumidor | Destino preferencial | Tratamento |
|---|---|---|
| Texto primário/secundário | `--ds-semantic-color-text-primary/secondary` | Substituir literais equivalentes |
| Superfície de página/card/suave | `--ds-semantic-color-surface-page/card/soft` | Substituir fundos equivalentes |
| Borda sutil/forte/neutra | `--ds-semantic-color-border-subtle/strong/neutral` | Substituir bordas equivalentes |
| Acento | `--ds-semantic-color-accent/accent-strong` | Aplicar conforme hierarquia de ação e destaque |
| Estados informativos | Tokens semanticamente nomeados de neutral/info/success/warning | Completar pares de texto, superfície e borda; verificar estados críticos e cancelados antes de criar token |
| Hero, placeholders e overlays de imagem | Tokens de superfície/overlay a definir se compartilhados | Não manter cores locais recorrentes sem papel; gradientes de composição podem continuar locais se exclusivos |

## 4. Matriz de espaçamento, forma e efeitos

| Propriedade | Situação | Destino/decisão |
|---|---|---|
| `gap` | Escala semântica existente (`2xs` a `2xl`), mas consumidores ainda usam literais | Mapear por função: micro, compacto, padrão, seção e seção ampla; ampliar tokens apenas para valores recorrentes comprovados |
| `padding` | Predominantemente decisões compostas de cada card/painel | Manter local quando parte do contrato de composição; criar token somente para padding compartilhado entre componentes |
| `margin` | Mistura de ritmo editorial, separação entre seções e resets | Não tokenizar resets; mapear ritmo compartilhado para tokens de espaço, incluindo `2xl` para separação ampla de seção |
| Raios | Tokens `sm/md/lg/pill` existentes e muitos literais | Substituir apenas equivalências intencionais; não equiparar automaticamente 9–18px |
| Borda | `--ds-semantic-border-width` existente | Aplicar a espessuras compartilhadas; borda zero/none permanece regra estrutural |
| Sombra | `--ds-semantic-shadow-card` existente | Reutilizar em elevação equivalente; `none` não é token |
| Foco | Tokens de largura e offset existentes | Aplicar a todos os controles/disclosures; verificar contraste e foco visível |
| Movimento | `--ds-semantic-motion-fast` existe, com transições ainda literais | Definir duração/easing semântico apenas após inventariar transições; respeitar `prefers-reduced-motion` |
| Dimensões e breakpoints | Medidas de imagem, grid, ícones e breakpoints variam por composição | Permanecem no contrato/componente quando intrínsecas; padronizar somente dimensões realmente compartilhadas |

## 5. Contratos e consumidores prioritários

| Ordem | Consumidores | Resultado esperado |
|---:|---|---|
| 1 | `Chip` em comida, restaurante e hospedagem | Uma única linguagem visual e tokens tipográficos/geométricos comuns |
| 2 | `Indicator` em atrações | Preservar formato estruturado distinto de Chip, usando tokens semânticos |
| 3 | `Card` de restaurante e hospedagem | Mesmo contrato visual-base, com diferenças de conteúdo sem duplicar valores |
| 4 | `ListItemCard` e `HighlightCard` | Hierarquia tipográfica e superfícies coerentes, preservando suas funções distintas |
| 5 | `InfoSection` | Tokenizar título, texto, borda, superfície e ritmo sem alterar os layouts `stack/inline` |
| 6 | Componentes gerais (hero, catálogo, timeline, transporte, região, alertas, visto e preparação prática) | Consumir papéis semânticos sem confundir status, prioridade, fato e severidade |

## 6. Validação obrigatória por lote

- Testes estruturais: componentes não reintroduzem valores locais quando existe token semântico correspondente.
- Testes de contrato: variantes, conteúdo opcional, hierarquia de headings e estados permanecem válidos.
- Contraste: medir pares reais de texto/fundo, incluindo chips, indicadores, estados, bordas e foco; registrar razão e critério WCAG.
- Responsividade: conferir desktop e larguras representativas de tablet/mobile, além de textos longos e ausência de clipping.
- Tipografia: conferir Manrope carregada e fallback do sistema.
- Movimento: verificar `prefers-reduced-motion`.
- Inspeção visual em navegador deve ser registrada separadamente; CI não substitui essa inspeção.

## 7. Sequência fechada de execução

1. **Lote A — tokens tipográficos funcionais:** completar papéis de peso/entrelinha/tracking aprovados e migrar primeiro Chip, Indicator e InfoSection.
2. **Lote B — forma e ritmo:** aplicar escala semântica de raios e gaps aos mesmos componentes; preservar composição local justificada.
3. **Lote C — cores/estados e contraste:** completar pares semânticos e medir contraste antes de migrar estados gerais.
4. **Lote D — cards de domínio:** migrar Card, ListItemCard e HighlightCard conforme a taxonomia aprovada.
5. **Lote E — componentes gerais e documentação/Skills:** migrar padrões restantes e reconciliar toda a documentação.
6. **Fechamento:** testes de regressão, inspeção visual desktop/mobile e registro de evidências.

Cada lote deve terminar com PR verificável. Não reabrir a auditoria geral a cada lote: só retornar à matriz se surgir conflito concreto, registrando o conflito e sua resolução.

## 8. Limites conhecidos

A triagem sintática feita em `assets/main.scss` encontrou declarações locais relevantes de tamanho/peso/entrelinha, espaçamento, raios, sombras e transições. Como a contagem simples não captura propriedades agrupadas na mesma linha nem todas as regras aninhadas, ela não deve ser apresentada como inventário exaustivo. A migração deve usar busca por propriedade e revisão dos consumidores em cada lote.

**Estado de aprovação:** matriz e sequência aprovadas; alterações estruturais são executadas por lote, em PRs verificáveis. A inspeção visual em navegador e o fechamento dos critérios de validação permanecem etapas obrigatórias.
