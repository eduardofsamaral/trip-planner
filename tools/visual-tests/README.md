# Testes visuais com Playwright

Subprojeto isolado para automação de navegador e validação responsiva do Planejador de Viagens.

Consulte [a documentação do projeto](../../docs/Validacao_Visual_Playwright.md) para matriz, critérios e limitações.

## Execução

```bash
npm install
npx playwright install chromium
npm run test:visual
```

O alvo padrão é o site publicado. Para apontar para outra implantação, defina `PLAYWRIGHT_BASE_URL`.
