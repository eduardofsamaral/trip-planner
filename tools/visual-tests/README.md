# Testes visuais com Playwright

Subprojeto isolado para automação de navegador e validação responsiva do Planejador de Viagens.

Consulte [a documentação do projeto](../../docs/Validacao_Visual_Playwright.md) para matriz, critérios, limitações e fluxo completo de validação pré-merge.

## Instalação

```bash
npm install
npx playwright install chromium
```

## Execução contra o site publicado

```bash
npm run test:visual
```

## Execução contra uma branch em desenvolvimento

Para validar alterações ainda não mescladas, não use o site publicado como alvo: ele pode continuar servindo a versão de `main`.

1. Faça checkout da branch que deseja validar.
2. Inicie, na raiz do repositório, uma prévia local do site com a configuração do projeto. Ela deve servir o site em `/trip-planner/`; mantenha o servidor ativo.
3. Em outro terminal, execute:

```bash
cd tools/visual-tests
PLAYWRIGHT_BASE_URL=http://127.0.0.1:4000 npm run test:visual
```

Use a porta efetiva do servidor local. Informe somente a origem em `PLAYWRIGHT_BASE_URL`, pois os caminhos `/trip-planner/` e `/trip-planner/trips/egito/` já estão definidos nos testes.

Revise as capturas e o relatório antes de aprovar ou mesclar a pull request. Consulte a documentação principal para os critérios de aprovação.

## Relatório

```bash
npm run test:visual:report
```

O alvo padrão é o site publicado. Para apontar para outra implantação, defina `PLAYWRIGHT_BASE_URL`.
