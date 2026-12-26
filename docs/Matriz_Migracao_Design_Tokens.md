# Matriz de migração — Design Tokens

> **Estado: concluída.** Esta matriz registra as decisões e os resultados da migração de Design Tokens aprovada na issue #228. Os Lotes A–E foram integrados pelas PRs #238–#242. A validação visual responsiva foi concluída separadamente na issue #243; a PR #249 consolidou e validou o consumo de tokens em componentes de viagem. Este documento é registro técnico e referência de governança, não uma lista de tarefas ainda em execução.

A matriz orientou decisões por papel visual e consumidor. Não representa inventário exaustivo de cada declaração SCSS e não deve ser usada como autorização para substituições mecânicas.

## 1. Princípios consolidados

1. Componentes consomem tokens semânticos; valores-base ficam restritos à definição central de tokens.
2. Reutilizar token existente quando a intenção coincidir. Não criar aliases redundantes.
3. Criar token semântico novo somente quando houver papel recorrente, identificável e consumidores que justifiquem sua existência.
4. Manter local a geometria que define uma composição específica, como proporção de galeria, largura de mídia, grid, breakpoint e dimensões intrínsecas.
5. Diferença de domínio não justifica, por si só, diferença visual. Os contratos de `Card`, `ListItemCard`, `HighlightCard`, `Chip` e `Indicator` permanecem distintos conforme suas funções.
6. Migrar e validar em lotes pequenos, sem misturar mudança de semântica, conteúdo e aparência.

## 2. Matriz tipográfica — decisão implementada

| Papel | Token/decisão vigente | Regra de consumo |
|---|---|---|
| Família editorial e destaques | `--ds-semantic-font-family-display` (Manrope) | Títulos editoriais e destaques tipográficos. |
| Corpo e interface | `--ds-semantic-font-family-body` | Texto funcional, interface e informação operacional; mantém fallback sem serifa nativo. |
| Títulos por hierarquia | `--ds-semantic-font-size-heading-chapter/section/subsection/card` | Usar conforme a função semântica do título, sem escolher heading pela aparência. |
| Escala compacta | `--ds-semantic-font-size-xs/sm/md/lg` | Usar quando o tamanho corresponder à escala; valores fluidos e dimensões intrínsecas justificadas podem permanecer explícitos. |
| Pesos | `--ds-semantic-font-weight-regular/medium/semibold/bold/extrabold` | Usar os papéis funcionais existentes; não recriar pesos como literais recorrentes. |
| Entrelinha | `--ds-semantic-line-height-tight/body/compact` | Títulos, leitura e rótulos/valores compactos, respectivamente. |
| Tracking | `--ds-semantic-letter-spacing-label/emphasis` | Papéis documentados de rótulos e ênfase. Não aplicar tracking negativo a títulos editoriais. |

Não há, nesta matriz, proposta pendente para criar tokens de peso, entrelinha ou tracking: esses papéis foram incluídos na implementação dos lotes. A consolidação da escala tipográfica por função e a conferência de seus consumidores reais permanecem uma atividade documental da issue #385, não uma migração de tokens presumida.

## 3. Matriz de cor e estados — decisão implementada

| Papel | Destino vigente | Regra de consumo |
|---|---|---|
| Texto principal/secundário | `--ds-semantic-color-text-primary/secondary` | Aplicar conforme hierarquia e legibilidade. |
| Superfícies | `--ds-semantic-color-surface-page/card/soft` e papéis de estado | Não manter paletas locais equivalentes. |
| Bordas | `--ds-semantic-color-border-subtle/strong/neutral` e papéis de estado | Distinguir borda decorativa de limite funcional. |
| Acento | `--ds-semantic-color-accent/accent-strong` | Usar conforme identidade, ação e ênfase aprovadas. |
| Estados | Pares semânticos neutral, info, success, warning, progress e danger | Texto, superfície e borda devem corresponder ao estado; cor não é o único sinal. |
| Overlay e ênfase | Papéis semânticos específicos já catalogados | Não reintroduzir valores locais recorrentes nem criar aliases redundantes. |

A existência dos pares semânticos e de verificações de contraste não significa que toda combinação efetivamente usada esteja hoje coberta por cálculo automatizado sobre os valores CSS. Essa limitação está explicitada na seção 6 e será tratada na etapa de acessibilidade da issue #385.

## 4. Matriz de espaçamento, forma e efeitos — decisão implementada

| Propriedade | Decisão vigente | Limite |
|---|---|---|
| Espaçamento | Escala semântica de `2xs` a `xl` | Mapear por intenção; não pressupor um token `2xl` nem criar escala paralela. |
| Padding e margin | Usar tokens quando expressarem ritmo compartilhado | Manter composição, resets e espaçamentos intrínsecos locais quando justificados. |
| Raios | `--ds-semantic-radius-sm/md/lg/pill` | Escolher pela intenção do contorno; não equiparar valores apenas por proximidade numérica. |
| Borda | `--ds-semantic-border-width` | Borda zero/ausência de borda continua sendo decisão estrutural. |
| Sombra | `--ds-semantic-shadow-card` | Reutilizar somente em elevação equivalente. |
| Foco | `--ds-semantic-focus-width/offset` e cor semântica de foco | Foco visível, sem clipping e com contraste adequado. |
| Movimento | `--ds-semantic-motion-fast` e regra global de `prefers-reduced-motion` | Novos papéis só quando houver recorrência demonstrada. |
| Dimensões e breakpoints | Contratos locais de composição e breakpoints documentados | Proporções de mídia, grids e dimensões particulares não são tokenizadas automaticamente. |

## 5. Consumidores migrados

| Grupo | Resultado registrado |
|---|---|
| `Chip` | Contrato visual compartilhado e tokens semânticos; conteúdo e regras de domínio permanecem nos consumidores. |
| `Indicator` | Contrato distinto de Chip, com estrutura informativa própria e tokens semânticos. |
| `InfoSection` | Tipografia, superfície, borda e ritmo alinhados aos tokens, preservando variantes e composição. |
| Cards de domínio | `Card`, `ListItemCard` e `HighlightCard` migrados conforme responsabilidades distintas. |
| Componentes gerais | Padrões gerais e componentes de viagem migrados nos lotes A–E; a PR #249 fez consolidação adicional de consumidores. |

A migração não autoriza unificar estruturas HTML, conteúdo ou regras de domínio apenas porque componentes compartilham valores visuais.

## 6. Validação e evidências

- **Migração por lotes:** PRs #238–#242 integraram os Lotes A–E. O Lote E não está em revisão; está concluído.
- **Validação visual responsiva:** issue #243 encerrada após infraestrutura Playwright na PR #244, com oito cenários em desktop, tablet, mobile e mobile estreito, sem falhas reportadas, e revisão visual humana aprovada.
- **Consolidação posterior:** PR #249 registrou 24 testes aprovados e nenhuma falha nos viewports cobertos (desktop, tablet, mobile e mobile estreito), além de evidências visuais.
- **Fiscalização de tokens:** `scripts/validate_design_tokens.py` e seus testes verificam novas declarações e consumo de tokens no escopo coberto pela CI. O inventário em modo `--report` é diagnóstico do legado, não aprovação automática.
- **Contraste:** a PR #388 substituiu a verificação baseada em razões fixas por cálculo WCAG 2.x sobre os valores efetivos dos tokens em `:root`, resolvendo aliases semânticos e cobrindo os pares documentados para texto normal/grande, estados, componentes informativos e foco. A matriz é intencionalmente limitada aos pares e consumidores identificados; novos papéis ou fundos devem ser adicionados quando introduzidos. O teste falha para tokens ausentes, aliases circulares, transparência sem composição conhecida e formatos não suportados.
- **Governança da fiscalização:** `scripts/validate_design_tokens.py` fiscaliza propriedades visuais reconhecidas no escopo de `assets`, `_includes` e `_layouts`; `--changed-only` verifica linhas adicionadas no diff e `--report` inventaria o legado sem certificar conformidade. Valores estruturais e geométricos podem permanecer locais; papéis visuais recorrentes devem consumir tokens semânticos. Ocorrências legadas devem ser avaliadas por intenção e consumidor, não por contagem sintática.
- **Estado dos temas:** a implementação atual mantém tokens em `:root` e papéis `--theme-*` principalmente para o mapa Atlas. Isso não equivale a um sistema completo de múltiplos temas; a arquitetura futura deve ser documentada como tal até haver implementação e testes.
- **Independência da publicação:** a especificação do Design System governa tokens e contratos visuais e não depende de Markdown, Liquid, Jekyll ou Astro. Autoria e publicação permanecem nas frentes próprias.
- **Regressões futuras:** qualquer alteração posterior de tokens ou componentes deve ser validada no escopo afetado, incluindo navegador e revisão visual quando houver impacto perceptível. Isso não reabre a validação inicial concluída na #243.

## 7. Sequência executada

| Lote | Escopo | Registro |
|---|---|---|
| A | Papéis tipográficos funcionais | PR #238 |
| B | Forma e ritmo | PR #239 |
| C | Cores, estados e verificações de contraste existentes | PR #240 |
| D | Cards de domínio | PR #241 |
| E | Componentes gerais, documentação e Skills | PR #242 |
| Validação responsiva | Cenários Playwright e revisão visual humana | PR #244 / issue #243 |
| Consolidação de consumidores | Auditoria e validação adicional de componentes | PR #249 |

**Estado da sequência: concluída.** Não reabrir a migração geral da #228 nem repetir lotes sem conflito concreto ou regressão demonstrada.

## 8. Limites e uso futuro desta matriz

A triagem sintática original de `assets/main.scss` não foi um inventário exaustivo: contagens simples não capturam todas as propriedades agrupadas na mesma linha nem todas as regras aninhadas. A matriz registra decisões e resultados da migração, não certifica ausência absoluta de valores locais no repositório.

Para novas mudanças, usar esta matriz como referência histórica e consultar o catálogo vigente em [Design Tokens — Sistema Visual](./Design_Tokens.md), a [Skill — Sistema de Design](./Skill_Sistema_de_Design.md) e os contratos dos componentes. Uma ocorrência residual deve ser avaliada no seu contexto; não presumir que toda geometria local é uma violação nem que a existência de uma referência antiga exige uma nova migração geral.

---

**Histórico**
- **Conclusão — 26/12/2026:** reconciliado o estado da matriz com os Lotes A–E integrados, a validação responsiva concluída na #243 e a consolidação da PR #249. Naquele registro, a medição automatizada de contraste a partir dos valores CSS efetivos permanecia pendente; foi concluída posteriormente pela PR #388.
- **Versão inicial:** matriz de decisão aprovada para orientar a migração de tokens executada nas PRs #238–#242.

- **Governança — 26/12/2026:** a PR #388 concluiu o cálculo dinâmico de contraste. A revisão da issue #385 documenta limites da fiscalização, tratamento de exceções locais e distinção entre arquitetura de temas e estado implementado.
