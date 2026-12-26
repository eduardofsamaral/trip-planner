# Implementação do parser híbrido — PoC

**Versão:** 0.2 — implementação inicial sobre fixture sintética  
**Base:** merge da PR #406, commit `0cb1d7b38935782987a326f2b26c73c1554dab7469f5b2a1f3b0b612cf4a6861`

## Escopo deste incremento

Implementar uma primeira IR sintática sem dependências novas, usando o parser YAML já existente e scanners isolados para blocos Markdown e HTML. A decisão evita introduzir neste incremento uma cadeia de dependências de parser sem lockfile e sem evidência de preservação na fixture.

O módulo `packages/domain/src/hybrid-source-parser.ts` recebe somente uma string e metadados lógicos de origem. Não acessa filesystem, rede, Liquid, DOM, scripts ou renderer; não cria IDs, entidades, registros canônicos ou envelopes.

## Contrato entregue

- Front matter bruto e objeto YAML parseado com chaves únicas.
- Unidades de primeiro nível com ordem, trecho bruto, linha/coluna, offset UTF-8 e caminho estrutural.
- Headings e ancestrais, parágrafos, links, imagens, tabelas, listas, citações e fenced code.
- HTML embutido em árvore de elementos, atributos como pares nome/valor e comentários explícitos.
- SHA-256 do texto-fonte calculado sobre a string recebida.
- Issues rastreáveis para front matter inválido/incompleto, fence não fechado e tags HTML não correspondentes.
- Conteúdo original completo mantido em `raw` e `bodyRaw`.

## Limitações conhecidas

Esta é uma implementação inicial delimitada pela fixture, não um parser Markdown/HTML completo compatível com CommonMark/GFM/HTML5. A estrutura de listas registra profundidade, mas não materializa ainda todas as relações de sublistas; tabelas preservam células como texto; a gramática de HTML é um scanner conservador, não uma implementação completa de parsing HTML5; marcadores PUBLIC/INTERNAL permanecem comentários individuais, sem atribuição de visibilidade. Nós Markdown não contemplados pelas regras atuais podem permanecer como parágrafo; essa limitação deve ser tratada antes de qualquer uso em fontes reais.

Essas limitações são intencionais e devem ser avaliadas antes de usar o parser em qualquer fonte real. Se a fixture não puder ser preservada sem ambiguidade, a etapa deve ser interrompida e o parser substituído por uma pipeline padronizada.

## Validação

Testes exercitam somente `hybrid-source-synthetic.md` e strings inválidas construídas no teste. Nenhum roteiro real é carregado. `trips/egito.md` permanece fora do escopo e somente leitura.
