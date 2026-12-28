# Astro preview — Egito

Este app é deliberadamente independente do build e deploy Jekyll/GitHub Pages.

## Pré-requisitos

- Node.js 22.23.4 ou superior na linha 22.
- Dependências do pacote de domínio instaladas a partir de `packages/domain/package-lock.json`.
- Chromium instalado para executar Playwright.

## Desenvolvimento

```bash
cd packages/domain
npm ci
cd ../../apps/astro-preview
npm ci
npm run dev
```

Abra `http://localhost:4321/egito/`.

## Validação

```bash
npm test
```

O script executa Astro Check, build estático, testes de browser e axe-core. A aplicação carrega os dados canônicos reais, executa o parser/staging e compõe o preview; não importa o corpo legado como template.

## Formatação

O projeto usa Prettier 3 com `prettier-plugin-astro` para manter consistentes os arquivos Astro, CSS, TypeScript, JavaScript e JSON.

Prettier e `prettier-plugin-astro` são dependências de desenvolvimento e ficam registrados no `package-lock.json`. Execute `npm run format` para formatar os arquivos e `npm run format:check` para verificar a consistência.

Para regenerar o lockfile após alterar dependências, execute manualmente o workflow **Astro isolated preview — independent of Jekyll** pela opção **Run workflow** na branch desta PR. A execução atualiza e envia o `package-lock.json` para a própria branch. O workflow de PR executa `format:check` antes do build e dos testes. Arquivos gerados e diretórios de dependências ficam excluídos pelo `.prettierignore`.
