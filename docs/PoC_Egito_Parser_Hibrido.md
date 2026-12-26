# Implementação do parser híbrido — PoC

**Versão:** 0.3 — substituição do scanner artesanal por Unified/remark/rehype  
**Base:** PR #407 (parser artesanal, mantido apenas como histórico nesta branch).

## Pipeline adotada

- `remark-parse`: parsing CommonMark.
- `remark-gfm`: tabelas, listas de tarefas, autolinks e demais extensões GFM.
- `remark-frontmatter`: identificação estrutural do front matter YAML.
- `remark-rehype`: conversão da árvore MDAST para HAST.
- `rehype-raw`: interpretação de HTML embutido por parser HTML5.
- `yaml`: interpretação do conteúdo YAML, com rejeição de chaves duplicadas.

## Contrato preservado

A API continua recebendo uma string e metadados lógicos de origem. O resultado preserva o texto integral, hash SHA-256, front matter bruto/parseado, nós com ordem e localizadores de origem, ancestrais de heading, atributos HTML e issues bloqueantes de front matter. O parser não acessa filesystem, rede, Liquid, scripts ou renderer e não cria entidades, IDs ou envelopes de domínio.

A árvore sintática agora deriva de MDAST/HAST. Tabelas expõem linhas/células e listas materializam itens e sublistas. HTML embutido passa pela normalização HTML5 do rehype-raw; a string original permanece disponível em `raw` e cada nó mantém seu trecho de origem quando o parser fornece posições.

## Validação

O workflow desta PR instala as dependências no GitHub Actions, gera e versiona o lockfile npm, executa `npm ci`, TypeScript e Vitest. Os testes usam somente a fixture sintética e strings criadas em memória. Nenhum roteiro real é carregado. `trips/egito.md` permanece fora do escopo e somente leitura.

## Limitações a verificar

- A normalização HTML5 pode reparar HTML malformado; isso não deve ser confundido com preservação byte a byte da árvore interpretada. A fonte original e os offsets continuam sendo a referência.
- Extensões específicas do renderer do site que não façam parte de CommonMark/GFM/HTML precisam ser inventariadas antes de qualquer fonte real.
- Marcadores de publicação continuam sendo conteúdo/comentários; classificação PUBLIC/INTERNAL não é inferida nesta etapa.
- Nenhum uso em fonte real é autorizado por esta PR. A validação de gramática real continua condicionada à autorização explícita para leitura de `trips/egito.md`.
