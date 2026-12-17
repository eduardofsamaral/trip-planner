---
layout: page
title: "Validação visual automatizada com Playwright"
permalink: /metodo/validacao-visual-playwright/
---

# Validação visual automatizada com Playwright

## Objetivo

Reduzir o esforço repetitivo de captura e inspeção responsiva, sem tratar testes automatizados como substitutos da revisão visual humana.

## Cenários iniciais

| Página | Desktop | Tablet | Mobile | Mobile estreito |
|---|---:|---:|---:|---:|
| Início/painel | 1440 px | 768 px | 390 px | 320 px |
| Egito (amostra editorial) | 1440 px | 768 px | 390 px | 320 px |

As larguras são viewports de teste, não a declaração dos breakpoints CSS do site. A matriz será ampliada após a primeira execução e a inspeção dos componentes efetivamente presentes em cada página.

## Execução local

Requisitos: Node.js LTS e npm.

```bash
cd tools/visual-tests
npm install
npx playwright install chromium
npm run test:visual
```

Por padrão, os testes usam o site publicado em GitHub Pages. Para testar outra implantação:

```bash
PLAYWRIGHT_BASE_URL=https://exemplo.com npm run test:visual
```

Os screenshots e o relatório HTML são gravados em `test-results/` e `playwright-report/`, ambos artefatos locais e não versionados.

## O que a primeira suíte verifica

- carregamento da página e presença do corpo;
- título do documento;
- família tipográfica computada;
- ausência de overflow horizontal no documento;
- captura de página inteira por viewport.

## Limitações deliberadas

- A captura inicial não constitui baseline visual aprovado.
- Não há comparação pixel a pixel até que as imagens de referência sejam revisadas e aceitas.
- A verificação de overflow não detecta todos os casos de clipping interno, sobreposição, baixa legibilidade ou hierarquia inadequada.
- A fonte computada não comprova que Manrope foi efetivamente baixada; a validação de fonte carregada será tratada em cenário próprio.
- Cada screenshot precisa ser interpretado considerando conteúdo dinâmico, imagens externas, mapas e variações legítimas.

## Fluxo de aprovação

1. Executar a matriz e arquivar capturas por página e viewport.
2. Revisar manualmente a primeira rodada.
3. Corrigir problemas e repetir os cenários afetados.
4. Somente após aprovação humana, estabelecer baselines de comparação visual.
5. Atualizar baselines apenas com justificativa e revisão explícita.

## Custos

Playwright e Chromium são gratuitos e de código aberto. A execução local não gera custo de licença nem consumo de minutos do GitHub Actions. Execuções em CI dependem das cotas gratuitas e limites vigentes da conta/repositório.
