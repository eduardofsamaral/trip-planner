# Staging de publicação editorial — PoC do Egito

**Versão:** 0.1  
**Status:** contrato operacional isolado; não é renderer nem publicação.

## Objetivo

Converter a seleção editorial legada em uma fronteira explícita de publicação, sem transferir para a arquitetura futura a responsabilidade de interpretar Liquid ou reproduzir a implementação Jekyll.

## Entradas

- Documento híbrido analisado por `parseHybridSource`, com front matter, nós, comentários e localizadores de origem.
- `publication: "marked"` na fonte, conforme a regra vigente da Skill de Apresentação Editorial.
- `site_visibility` do manifesto canônico (`public` ou `withheld`).

## Regra de seleção

1. Somente o conteúdo entre pares válidos `PUBLIC:START` / `PUBLIC:END` pode ser selecionado para a camada de publicação.
2. Blocos `INTERNAL:START` / `INTERNAL:END` nunca são selecionados.
3. Conteúdo fora de qualquer bloco marcado é não classificado e permanece fora da seleção pública. Não é promovido por proximidade, heading, classe HTML ou texto.
4. Blocos não podem ser aninhados; marcadores ausentes, incompatíveis ou malformados bloqueiam a publicação inteira.
5. A ausência de `publication: "marked"`, erro bloqueante do parser ou viagem sem blocos públicos bloqueia a publicação.
6. Se `site_visibility` for `withheld`, nenhum bloco é disponibilizado, mesmo que existam blocos PUBLIC válidos.

## Preservação e segurança

- O conteúdo selecionado é recortado da fonte original por offsets UTF-8 e preserva o trecho original.
- As faixas não classificadas e a quantidade de blocos internos são reportadas para auditoria; seu conteúdo não é retornado como conteúdo público.
- Marcadores dentro de blocos de código não são interpretados como delimitadores, pois a seleção usa nós de comentário HTML do parser híbrido.
- A seleção não executa Liquid, não renderiza HTML, não sanitiza conteúdo e não produz HTML publicável. Os blocos são entradas para uma etapa futura de composição/renderer.
- Visibilidade de mídia continua governada pelo campo `MediaUsage.visibility`; esta etapa não promove mídia automaticamente nem substitui a validação de créditos, licenças, alt e sujeito.
- O documento-fonte completo continua preservado; esta etapa não apaga nem altera conteúdo legado.

## Estados

| Estado | Significado |
|---|---|
| `ready` | Manifesto público e blocos PUBLIC válidos disponíveis para o próximo adaptador. |
| `withheld` | Viagem marcada como não publicável; nenhum bloco é disponibilizado. |
| `blocked` | Há erro de contrato, parser ou marcação; nenhum bloco é disponibilizado. |

## Limites desta etapa

- Não implementa Astro, layout, componentes, rotas ou deploy.
- Não determina como headings, fichas ou componentes serão compostos.
- Não substitui os contratos editoriais universais.
- Não valida equivalência visual com Jekyll.
- Não autoriza migrar Marrocos ou os outros roteiros.


## Observação encontrada na fonte real

O heading `## Cidades-base` aparece imediatamente antes do primeiro bloco PUBLIC, portanto permanece na faixa não classificada e não é selecionado. O staging não o promove por proximidade. A camada de apresentação futura deverá produzir a hierarquia estrutural a partir do contrato/layout; qualquer alteração no roteiro legado depende de decisão própria e não faz parte desta etapa.
