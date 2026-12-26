# Parser híbrido de origem — PoC de migração do Egito

**Versão:** 0.1 — especificação e fixture sintética; parser ainda não implementado  
**Data:** 26/12/2026  
**Base:** merge da PR #405, commit `dbca03bc09b6c0417645d50e417ee64b0f6fe3ea64155005b8caaaa3271b3db8`  
**Fonte legada protegida:** `trips/egito.md` — não lida, não aberta e não processada  
**Fixture:** `packages/domain/fixtures/migration/hybrid-source-synthetic.md`

## 1. Objetivo e limites

Definir a fronteira de parsing da fonte híbrida antes de qualquer transformação semântica. O parser deve receber o texto em memória e produzir uma representação intermediária (IR) que preserve ordem, estrutura, atributos, conteúdo bruto, localizadores e proveniência.

Este incremento cria somente a especificação e uma fixture artificial. Não implementa o parser, não cria registros canônicos, não altera o loader de datasets e não lê arquivos de viagem reais.

## 2. Fontes normativas consultadas

- `docs/Skill_Apresentacao_Editorial_de_Roteiros.md` — versão 6.05; commit da main: `dbca03bc09b6c0417645d50e417ee64b0f6fe3ea64155005b8caaaa3271b3db8`. Regra aplicada: preservar conteúdo e hierarquia semântica; não confundir estrutura da fonte com apresentação publicada.
- `docs/Contrato_Editorial_Roteiros.md` — versão 2.7; commit da main: `dbca03bc09b6c0417645d50e417ee64b0f6fe3ea64155005b8caaaa3271b3db8`. Regra aplicada: conteúdo editorial rico permanece distinto do domínio canônico; fonte e apresentação não são equivalentes.
- `docs/Protocolo_Obrigatorio_de_Execucao_das_Skills.md` — versão 1.0; commit da main: `dbca03bc09b6c0417645d50e417ee64b0f6fe3ea64155005b8caaaa3271b3db8`. Regra aplicada: consultar fontes vigentes, derivar critérios antes da implementação e registrar testes/evidências.
- `docs/PoC_Egito_Estrategia_IDs_Armazenamento.md` — versão 0.2; commit da main: `dbca03bc09b6c0417645d50e417ee64b0f6fe3ea64155005b8caaaa3271b3db8`. Regra aplicada: proveniência permanece separada dos registros canônicos e não usa título/posição como identidade.
- `docs/PoC_Egito_Plano_Transformacao.md` — versão 0.1; commit da main: `dbca03bc09b6c0417645d50e417ee64b0f6fe3ea64155005b8caaaa3271b3db8`. Regra aplicada: conteúdo não mapeado, ambíguo ou interno não pode ser descartado nem promovido automaticamente.

## 3. Abordagem candidata

Avaliar uma pipeline baseada em Unified:

1. `remark-parse` para a sintaxe Markdown;
2. `remark-gfm` para tabelas e extensões GFM;
3. `remark-frontmatter` para delimitar o front matter YAML;
4. parser YAML já utilizado pelo pacote para interpretar o front matter sem coerção de datas;
5. `remark-rehype` com HTML bruto preservado;
6. `rehype-raw` para interpretar HTML embutido e seus atributos em uma árvore HAST.

A escolha é candidata, não decisão fechada. A implementação deverá justificar versões e dependências, atualizar o lockfile de forma reprodutível e provar com testes que posições e atributos permanecem rastreáveis. Se a pipeline perder informação relevante, a implementação deve ser revista antes de ser aceita.

## 4. Contrato proposto da representação intermediária

A IR deve manter, no mínimo:

- metadados de origem fornecidos pelo chamador: identificador lógico, caminho lógico e SHA-256 do conteúdo;
- front matter bruto e objeto YAML parseado separadamente;
- árvore sintática Markdown/HTML em ordem original;
- unidades de origem para blocos de primeiro nível, sem achatar descendentes;
- para cada unidade: tipo/classificação sintática, ordem, intervalo de bytes, linhas/colunas, caminho estrutural, heading ancestors e trecho bruto exato;
- atributos HTML como pares nome/valor, sem descartar atributos desconhecidos;
- links e imagens como nós com destino, título, alt e atributos preservados;
- marcadores de publicação como unidades explícitas, mantendo conteúdo interno e público na IR;
- issues com código, severidade e localizador para HTML malformado, front matter inválido, nó desconhecido ou posição ausente.

O parser não deve atribuir IDs de domínio, resolver entidades, deduplicar nomes, decidir visibilidade final, converter blocos editoriais ou gerar envelopes YAML. Essas responsabilidades pertencem a etapas posteriores, com contratos e revisão próprios.

## 5. Tratamento obrigatório

| Ocorrência | Comportamento |
|---|---|
| Front matter YAML | Preservar texto bruto, parsear com chaves únicas e reportar erro sem descartar o documento |
| Markdown comum | Preservar árvore, ordem e texto original |
| Tabelas e listas aninhadas | Preservar estrutura, hierarquia e ordem |
| Imagens e links | Preservar URL/destino, título, alt e posição |
| HTML embutido | Construir árvore de elementos e manter todos os atributos |
| Comentários/marcadores | Preservar como nós/unidades; não remover conteúdo |
| HTML em fenced code | Permanecer texto de código, nunca virar elemento HTML |
| Sintaxe desconhecida | Preservar trecho bruto e emitir issue; não descartar silenciosamente |
| HTML malformado | Emitir issue rastreável; não declarar sucesso sem ressalva |
| Front matter inválido | Bloquear interpretação semântica, mantendo o texto bruto disponível |

A fixture usa marcadores sintéticos `PUBLIC:START/END` e `INTERNAL:START/END`. Eles servem apenas para testar preservação de comentários e limites. Não afirmam nem substituem a gramática real dos marcadores dos roteiros.

## 6. Critérios de aceitação para a implementação seguinte

1. Front matter parseado e trecho bruto preservado.
2. Headings, parágrafos, tabelas GFM, listas aninhadas, citações e fenced code reconhecidos.
3. Links e imagens preservados com destino, título, alt e posição.
4. HTML inline e block convertido em árvore com atributos completos.
5. Comentários e marcadores preservados; conteúdo interno não é filtrado nesta etapa.
6. HTML dentro de fenced code não é interpretado como HTML.
7. Ordem e localizadores são determinísticos.
8. Cada unidade possui proveniência até o conteúdo de entrada e intervalo bruto.
9. Erros de front matter/HTML e nós desconhecidos geram issues explícitas.
10. Round-trip de trechos brutos confirma que nenhuma unidade foi silenciosamente omitida.
11. Repetir o parsing da mesma entrada produz IR determinística.
12. Nenhum ID, entidade ou registro canônico é gerado.
13. Testes demonstram que nenhum arquivo real de viagem é aberto ou alterado.

## 7. Limites de segurança e escopo

- A API do parser será de string em memória; sem leitura de arquivos, rede, execução de Liquid, JavaScript ou HTML.
- HTML é dado não confiável. O parser não deve executar scripts, carregar imagens, resolver URLs ou renderizar conteúdo.
- A IR é artefato interno de migração e não será publicada.
- `trips/egito.md` permanece intocado e fora dos testes.
- Não haverá conversão real, deploy, alteração do site, corte tecnológico ou limpeza de legado.

## 8. Próxima etapa após esta especificação

Implementar a pipeline escolhida em módulo isolado, acrescentar dependências e lockfile, criar testes unitários e exercitar somente a fixture sintética. A PR de implementação deverá incluir comparação de preservação, relatório de cobertura das unidades e validação de que o parser não produz registros de domínio.

A revisão desta etapa não autoriza automaticamente a leitura ou conversão do roteiro real.
