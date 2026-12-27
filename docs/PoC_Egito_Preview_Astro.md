# Preview Astro isolado — PoC do Egito

**Versão:** 0.1  
**Status:** implementação inicial em PR; sem publicação e sem troca do site atual. CI usa runner Ubuntu 24.04 para compatibilidade com Playwright 1.57.  
**Roteiro:** `egypt-2027`.

## Objetivo e isolamento

Criar um ambiente de inspeção da composição editorial do Egito em Astro, separado do site Jekyll/GitHub Pages. O preview é uma ferramenta de validação arquitetural; não é uma nova publicação oficial, não substitui a implementação atual e não autoriza migração dos demais roteiros.

- Aplicação isolada em `apps/astro-preview/`.
- Build estático em `apps/astro-preview/dist/`, sem integração ao workflow de deploy atual.
- Dados lidos de `data/trips/egito/`; fonte editorial legada lida somente para parser e staging.
- Consome `loadTripDataset`, `parseHybridSource`, `stageMarkedPublication` e `composePublicationDocument`.
- Não executa Liquid, não renderiza o corpo HTML legado e não copia blocos PUBLIC para a página.
- Metadados `noindex,nofollow`; não há rota de publicação ou configuração de domínio no deploy atual.

## Design System

Os tokens CSS não são copiados manualmente. Antes de check, dev e build, `scripts/extract-design-tokens.mjs` extrai o bloco `:root` de `assets/main.scss`, registra SHA-256 da origem e gera um arquivo ignorado pelo Git. Assim, a implementação visual consome a fonte atual de tokens sem criar uma segunda fonte de verdade.

A tipografia, cores, superfícies, bordas, raios e hierarquia usam os tokens existentes. A geometria específica do preview permanece na camada visual Astro.

## Conteúdo apresentado

- Identidade, janela e mídia de capa explicitamente pública.
- Etapas de rota, bases turísticas, conexão final de trânsito e bate-voltas como grupos distintos.
- Calendário de 16 dias ordenado pelo modelo canônico, com as 16 entradas tipadas resolvidas (13 Activities, 2 TransportLegs e 1 Excursion), incluindo modalidade, locais, certeza, observações e exceção F04.
- Orçamento como estimativa para o grupo, sem sugerir cotação/reserva.
- Cobertura editorial: cinco blocos públicos ainda sem representação tipada; nenhuma ficha editorial tipada presente no dataset atual.
- Blocos internos e trechos não classificados não são expostos.

O preview não tenta reproduzir a página legada integral. A ausência de fichas de atração, gastronomia, restaurantes, hospedagem e conteúdo editorial é explicitada em vez de preenchida por inferência.

## Execução local

A instalação do domínio e do preview ocorre em diretórios independentes, cada um com lockfile versionado:

```bash
cd packages/domain
npm ci
cd ../../apps/astro-preview
npm ci
npm run dev
```

Abrir `http://localhost:4321/egito/`.

Verificações:

```bash
npm test
```

O comando executa Astro Check, build estático, Playwright/Chromium, verificações de responsividade e axe-core (WCAG 2.1 A/AA).

## Critérios de aceite

1. Build Astro isolado e reproduzível no ambiente CI.
2. Fonte real validada pelos schemas e pelo staging fail-closed.
3. Estado `partial` visível e impossível de confundir com publicação concluída.
4. Três cidades-base turísticas, uma conexão de trânsito, três bate-voltas, três etapas e 16 dias apresentados conforme o modelo.
5. Orçamento permanece identificado como estimativa para duas pessoas.
6. Nenhum trecho Liquid/HTML legado executado ou apresentado.
7. Tokens gerados diretamente de `assets/main.scss`, sem duplicação manual.
8. Verificação automatizada de headings, conteúdo, links, acessibilidade WCAG 2.1 A/AA e ausência de overflow em viewport móvel.
9. Build/artefato sem conexão com deploy do GitHub Pages.
10. Inspeção visual humana em desktop e mobile antes de qualquer decisão de equivalência.

## Limitações conhecidas

- A página é parcial e não representa equivalência editorial ou funcional com o site atual.
- A mídia remota depende da disponibilidade da origem externa.
- O relatório de axe e os testes de viewport são evidência automatizada, não substituem inspeção visual.
- A aplicação ainda não migra fichas editoriais tipadas nem outros roteiros.
