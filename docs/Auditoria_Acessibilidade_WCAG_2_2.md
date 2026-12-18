---
layout: page
title: "Auditoria de acessibilidade — WCAG 2.2 AA"
permalink: /metodo/auditoria-acessibilidade/
---

# Auditoria de acessibilidade — WCAG 2.2 AA

## Objetivo e método

Auditoria iniciada pela Issue [#225](https://github.com/eduardofsamaral/trip-planner/issues/225), usando o roteiro do Egito como página de referência. A referência normativa é WCAG 2.2 nível AA.

A avaliação combina inspeção de código, testes automatizados com Playwright/axe-core e verificação manual. Um resultado automatizado sem violações não será tratado como prova de conformidade. Os resultados desta página se referem à versão de código explicitamente identificada; não representam automaticamente os demais roteiros.

**Baseline inspecionada:** `main`, commit `822cc708c22f6d467de9f222ac56c3fcdf1e5091`, em 18/12/2026.  
**Versão corrigida avaliada automaticamente:** branch `audit/issue-225-accessibility`, commit `aad6265420546e2f0e802ec0344a07af56870e58d6c8b02ec421ea01346989c8`, em 18/12/2026.  
**Escopo automatizado:** página do Egito em quatro viewports (desktop, tablet, mobile e mobile-narrow), com Playwright e axe-core.

### Estados

- **Aprovado:** evidência suficiente para o critério e escopo descritos.
- **Parcial:** existe implementação ou teste limitado, mas falta cobertura.
- **Falha confirmada:** comportamento reproduzível que não atende ao requisito.
- **Risco:** sinal de possível problema que depende de validação no navegador ou com tecnologia assistiva.
- **Pendente:** ainda não avaliado.
- **Não aplicável:** critério sem conteúdo ou funcionalidade correspondente na página avaliada.

## Matriz inicial

| Critério WCAG 2.2 | Escopo observado | Estado | Evidência / próximo passo |
|---|---|---|---|
| 1.1.1 Conteúdo não textual | Imagens do roteiro e imagens geradas por componentes | Pendente | Conferir texto alternativo no DOM renderizado, distinguindo imagem informativa e decorativa. |
| 1.3.1 Informações e relações | Títulos, listas, tabelas, abas e regiões | Risco | O conteúdo Markdown usa níveis de título 2–5; componentes podem emitir títulos próprios (inclusive nível 6). Verificar a hierarquia final no DOM, não apenas a fonte Markdown. |
| 1.4.3 Contraste (mínimo) | Texto e fundos da página do Egito | Parcial | A execução axe-core após as correções passou nos quatro viewports, sem violações automatizadas reportadas. Foram escurecidos os textos secundários e neutros herdados; links passaram a ter sublinhado. Ainda falta conferir manualmente combinações e estados que a ferramenta não cobre, inclusive conteúdo gráfico e fundos alternativos. |
| 1.4.10 Reflow | Página em larguras estreitas | Parcial | A suíte responsiva passou nos quatro viewports, incluindo mobile-narrow, e mantém a verificação automatizada de overflow horizontal em 320 px. Isso não substitui teste de zoom/reflow a 400% nem inspeção de rolagem bidimensional localizada. |
| 1.4.11 Contraste não textual | Bordas, ícones e estados de controles | Pendente | Medir componentes e estados relevantes; contraste de texto não cobre este critério. |
| 1.4.12 Espaçamento de texto | Conteúdo após aplicação de espaçamentos definidos pela WCAG | Pendente | Testar line-height, espaçamento de parágrafos/letras/palavras e ausência de clipping. |
| 2.1.1 Teclado | Links, controles nativos, disclosures e abas | Parcial | As abas implementam setas, Home e End e já possuem teste Playwright. Ampliar para o fluxo completo da página. |
| 2.1.2 Sem armadilha de teclado | Navegação pela página | Parcial | O cenário Playwright de navegação por elementos focáveis passou. A validação manual do fluxo completo com teclado físico continua pendente. |
| 2.4.3 Ordem do foco | Sequência de navegação | Pendente | Conferir ordem lógica em desktop e mobile e comparar com a ordem visual. |
| 2.4.7 Foco visível | Links, botões, summaries e abas | Risco | Há regras `:focus-visible` específicas para alguns componentes, mas não foi encontrada regra global de foco no CSS do projeto. Verificar foco nativo e consistência em todos os controles no navegador. |
| 2.4.11 Foco não obscurecido (mínimo) | Cabeçalhos fixos, rolagem e alvos focados | Pendente | Verificar se o elemento focado permanece visível, inclusive ao navegar por âncoras e painéis. |
| 2.5.8 Tamanho do alvo (mínimo) | Alvos interativos | Parcial | Abas têm altura mínima de 46–48 px. Medir links e demais controles; considerar espaçamento entre alvos. |
| 3.3.2 Rótulos ou instruções | Formulários e controles | Pendente | A página de referência não foi validada no DOM renderizado para associação de todos os rótulos. |
| 4.1.2 Nome, função, valor | Abas e componentes interativos | Parcial | As abas declaram tablist/tab, aria-controls, aria-selected e relação inversa nos painéis. Fazer verificação de árvore de acessibilidade e leitor de tela. |
| 4.1.3 Mensagens de estado | Mudanças dinâmicas anunciadas | Pendente | Verificar mensagens de atualização e mudanças de estado que não recebem foco. |

## Achados confirmados e correções

### A11Y-002 — Contraste insuficiente e links sem distinção visual

- **Evidência:** axe identificou texto secundário abaixo de 4,5:1 em superfícies suaves e de areia, além de links com contraste diferencial inferior a 3:1 e sem sublinhado.
- **Correção na PR #268:** escurecimento do token de texto secundário para `#4b5954`, correção do neutro legado `#828282` para `#5b6260` e sublinhado global para links, preservando o acento visual.
- **Estado:** correção validada pela execução axe-core/Playwright em quatro viewports; sem violações automatizadas reportadas nessa execução. A conferência manual de todos os pares e estados continua pendente.

### A11Y-003 — Papéis de lista incompatíveis com elementos article

- **Evidência:** `article[role="listitem"]` foi sinalizado por `aria-allowed-role` em opções de transporte, contatos e cartões de região.
- **Correção na PR #268:** removidos os papéis ARIA conflitantes nos cartões sem alterar o texto editorial; artigos mantêm sua semântica nativa.
- **Estado:** correção validada pela execução axe-core/Playwright em quatro viewports; sem violações automatizadas reportadas nessa execução.

### A11Y-004 — Controles e regiões sem nome/foco

- **Evidência:** checkboxes desabilitados gerados por task lists não tinham nome acessível; a tabela de ingressos tinha rolagem horizontal sem foco por teclado.
- **Correção na PR #268:** nome acessível derivado do texto do item para checkboxes renderizados; região da tabela recebeu `tabindex="0"`, nome acessível e indicador de foco visível.
- **Estado:** implementação validada pela execução axe-core/Playwright em quatro viewports. A navegação manual pela tabela e a experiência com tecnologia assistiva continuam pendentes.

### A11Y-005 — Landmark duplicado em links de hospedagem

- **Evidência:** o bloco de links oficiais de cada hospedagem usava `<nav>` com o mesmo nome acessível.
- **Correção na PR #268:** substituído por `div`, pois é um agrupamento de links dentro do card, não uma região de navegação independente.
- **Estado:** correção validada pela execução axe-core/Playwright em quatro viewports; sem violações automatizadas reportadas nessa execução.

### A11Y-001 — Inclusão repetida do script das abas

- **Componente/local:** `_layouts/trip.html`, loop de `page.bases`.
- **Evidência:** o elemento `script` que carrega `assets/js/tabs.js` estava dentro do loop Liquid das cidades-base, resultando em três inclusões na página do Egito.
- **Impacto:** cada inclusão registra novamente o listener de `DOMContentLoaded`; isso pode inicializar o mesmo conjunto de abas mais de uma vez e duplicar listeners de teclado e clique.
- **Severidade:** média (risco funcional e de navegação por teclado).
- **Correção proposta nesta auditoria:** mover a inclusão para fora do loop e mantê-la condicional à existência de cidades-base.
- **Estado:** corrigido e validado. A asserção Playwright confirmou a inclusão única do script; a suíte responsiva passou.

## Melhorias já existentes que devem ser preservadas

- As abas ficam ocultas até a inicialização JavaScript; sem JavaScript, os painéis permanecem disponíveis.
- As abas implementam navegação por setas, Home e End, seleção e foco móvel.
- Os painéis são expostos na impressão.
- A folha de estilos respeita `prefers-reduced-motion: reduce`, removendo rolagem suave e reduzindo animações/transições.
- Tabelas densas usam contêiner de rolagem horizontal localizado; a experiência de teclado e a indicação de foco desse contêiner precisam ser testadas.

## Resultado da validação automatizada

**Resultado: aprovado nos checks automatizados executados em 18/12/2026 para o commit `aad6265`.**

| Execução | Resultado | Cobertura confirmada |
|---|---|---|
| Playwright responsivo — run [#143](https://github.com/eduardofsamaral/trip-planner/actions/runs/50303966640) | Sucesso | Build de preview, suíte Playwright e axe-core nos quatro viewports: desktop, tablet, mobile e mobile-narrow. |
| Testes dos roteiros — run [#947](https://github.com/eduardofsamaral/trip-planner/actions/runs/50303966730) | Sucesso | 81 testes automatizados e validação dos 14 roteiros e metadados. |
| Build Jekyll/Pages — run [#930](https://github.com/eduardofsamaral/trip-planner/actions/runs/50303966632) | Sucesso | Build Jekyll, validação de DOM e capítulos do Egito e preparação do artefato. A etapa de publicação foi ignorada por se tratar de execução de PR; não houve publicação do site por esse run. |

A suíte axe-core não reportou violações nos quatro viewports após as correções. Isso significa que os problemas detectáveis pela configuração executada não foram encontrados nessa renderização; não equivale a uma declaração de conformidade WCAG.

## Resultado da validação manual

**Status: concluída e aprovada pelo usuário em 18/12/2026.** A confirmação final abrangeu a etapa manual prevista no escopo da auditoria. Não foram fornecidos neste registro detalhes individualizados de dispositivos, versões de leitores de tela, combinações de zoom ou evidências por critério; por isso, este relatório registra a aprovação geral sem atribuir resultados técnicos específicos que não foram documentados.

Com a aprovação manual e os checks automatizados aprovados, a auditoria desta etapa é considerada concluída para o escopo registrado: página do Egito e componentes compartilhados exercitados por ela.

## Limitações e registro de evidências

1. Testar a navegação completa por teclado, ordem do foco, visibilidade e ausência de armadilhas em desktop e mobile.
2. Inspecionar a árvore de acessibilidade e testar abas, disclosures, tabelas e navegação com VoiceOver e/ou NVDA.
3. Conferir contraste de texto, componentes gráficos, estados e fundos alternativos que não estejam cobertos pela execução automatizada.
4. Testar zoom/reflow a 400%, espaçamento de texto e alvos de toque.
5. Verificar textos alternativos, relações semânticas e anúncios de mensagens de estado no contexto real.
6. Registrar evidências e eventuais correções antes de declarar a auditoria concluída.

## Limitações e registro de evidências

Axe-core identifica apenas parte dos problemas verificáveis no DOM. A validação manual aprovada complementa a triagem automatizada para o escopo desta auditoria. Como os detalhes individualizados dos testes manuais não foram transcritos para este registro, não se atribuem versões específicas de dispositivos, leitores de tela ou resultados por critério.

A conclusão documenta a aprovação da auditoria no escopo avaliado; não constitui certificação formal independente de conformidade WCAG para todas as páginas e roteiros do planejador.
