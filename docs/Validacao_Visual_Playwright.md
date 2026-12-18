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
| Egito (amostra editorial) | 1440 px | 768 px | 390 px | 320 px |\n| Marrocos (piloto em auditoria) | 1440 px | 768 px | 390 px | 320 px |

As larguras são viewports de teste, não a declaração dos breakpoints CSS do site. A matriz inclui agora Marrocos para validar os componentes específicos do piloto, além do Egito como referência de regressão. A aprovação automatizada continua separada da revisão visual humana.

## Execução local

Requisitos: Node.js LTS, npm e dependências necessárias para executar o site localmente.

Na primeira execução, instale as dependências do Playwright e o Chromium:

```bash
cd tools/visual-tests
npm install
npx playwright install chromium
```

### Testar a versão publicada

O alvo padrão é o site publicado em GitHub Pages:

```bash
npm run test:visual
```

### Testar uma branch antes do merge

**Use este fluxo para validar correções que ainda estão em uma pull request.** Não execute os testes contra GitHub Pages esperando encontrar alterações que ainda não foram mescladas e publicadas: o site publicado pode continuar servindo a versão de `main`.

1. Faça checkout da branch que contém as alterações a validar e atualize-a com os commits mais recentes.
2. Na raiz do repositório, inicie uma prévia local do site usando a configuração de desenvolvimento do projeto. A prévia precisa servir o site no caminho `/trip-planner/`, para corresponder às rotas usadas pelos testes. Mantenha esse terminal aberto.
3. Em outro terminal, entre no diretório dos testes e aponte o Playwright para o servidor local:

```bash
cd tools/visual-tests
PLAYWRIGHT_BASE_URL=http://127.0.0.1:4000 npm run test:visual
```

A porta acima é o exemplo padrão; se a prévia local usar outra porta, informe a origem correspondente. O `baseURL` deve conter somente a origem, pois os cenários já incluem o caminho `/trip-planner/`.

4. Revise os resultados e as capturas geradas antes de aprovar ou mesclar a pull request.

Esse procedimento testa o conteúdo construído a partir da branch em desenvolvimento, sem precisar mesclar ou publicar a correção antecipadamente.

### Testar outra implantação

Para testar uma implantação diferente, informe a origem e mantenha as rotas esperadas pelos cenários:

```bash
PLAYWRIGHT_BASE_URL=https://exemplo.com npm run test:visual
```

Os screenshots e o relatório HTML são gravados em `test-results/` e `playwright-report/`, ambos artefatos locais e não versionados.

## O que a primeira suíte verifica

- carregamento da página e presença do corpo;\n- cobertura de Marrocos e Egito em quatro viewports, com captura individual por página;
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

1. Executar a matriz contra a mesma branch que contém as alterações, preferencialmente por prévia local antes do merge.
2. Revisar manualmente as capturas por página e viewport.
3. Corrigir problemas e repetir os cenários afetados.
4. Somente após aprovação humana, estabelecer baselines de comparação visual.
5. Atualizar baselines apenas com justificativa e revisão explícita.
6. Mesclar a pull request somente depois da validação correspondente ao escopo alterado.

## Custos

Playwright e Chromium são gratuitos e de código aberto. A execução local não gera custo de licença nem consumo de minutos do GitHub Actions. Execuções em CI dependem das cotas gratuitas e limites vigentes da conta/repositório.
