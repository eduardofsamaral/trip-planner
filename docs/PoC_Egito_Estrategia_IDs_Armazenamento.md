# Estratégia de identidade e armazenamento — PoC de migração do Egito

**Versão:** 0.2 — envelopes separados integrados ao loader; sem migração de dados  
**Data:** 26/12/2026  
**Base:** merge da PR #404 `a8a8a62b95711fe1c3ded356da0dcdf04bbb1e2d53cf1e534b17230181545e77`  
**Fonte legada protegida:** `trips/egito.md`  
**SHA de referência:** `f0d7f82c05b963692a0ca5d91c3297e7267be53ec5e357c5ba234f04a853ff4d`

## 1. Objetivo e limites

Definir uma política estável para identificar registros, separar entidades compartilhadas das específicas de uma viagem, organizar os agregados e preservar proveniência e reversibilidade.

Esta estratégia é independente de Jekyll, Astro e do mecanismo de publicação. A PR #405 implementa somente a separação estrutural dos envelopes e a adaptação do loader; não cria registros do Egito, não escolhe dados reais, não escreve em `trips/egito.md` e não autoriza conversão, deploy, corte tecnológico ou limpeza do legado.

## 2. Diagnóstico do contrato atual

A implementação integrada já estabelece:

- IDs como strings namespaced com três segmentos, conforme `packages/domain/schemas/common/id.schema.json`: `namespace:type:stable-key`.
- Referências tipadas com `scope` (`shared` ou `trip`), `type` e `id`, conforme `common/reference.schema.json`.
- `trip_id` próprio no manifesto, distinto dos IDs dos registros.
- Registros compartilhados e registros da viagem em coleções separadas no `DomainDataset`.
- Envelopes YAML distintos: `SharedAggregateEnvelope` (`schema_version` + `records`) e `TripAggregateEnvelope` (`schema_version` + `trip_id` + `records`).
- Carregamento sem I/O em `loadTripDataset`, que recebe manifesto, catálogo shared global e envelopes da viagem.

A PR #405 resolveu a incompatibilidade estrutural: o loader não exige mais `trip_id` no catálogo shared e valida os agregados da viagem contra o `trip_id` do manifesto. O mesmo catálogo global pode ser fornecido a manifests diferentes sem copiar ou reescrever seus envelopes. O loader continua sendo uma função por viagem: a reutilização física/cache do catálogo entre várias chamadas é responsabilidade do chamador e não é implementada nesta etapa.

O resolvedor atual identifica unicidade por `scope + id` e depois confere o tipo. Portanto, IDs duplicados dentro do mesmo escopo são inválidos mesmo que os tipos sejam diferentes. O mesmo texto de ID pode existir em escopos distintos, mas isso deve ser evitado salvo necessidade explícita.

## 3. Estratégia proposta para IDs

### 3.1 Formato canônico

Manter o formato já aceito pelo schema:

`<namespace>:<type-kebab-case>:<stable-key>`

Exemplos exclusivamente ilustrativos:

| Escopo | ID ilustrativo | Interpretação |
|---|---|---|
| shared | `place:city:cairo` | Identidade geográfica reutilizável |
| shared | `place:airport:rec` | Aeroporto compartilhado |
| trip | `egypt:visit-group:cairo-base` | Agrupamento pertencente à viagem |
| trip | `egypt:activity:sample-beta` | Atividade pertencente à viagem |
| trip | `egypt:editorial:sample-beta` | Ficha editorial pertencente à viagem |

O escopo permanece no objeto de referência, não é repetido no ID. O namespace identifica o proprietário do espaço de nomes: namespace de domínio para registros compartilhados; `trip_id` para registros exclusivos de uma viagem.

### 3.2 Regras de identidade

1. **Imutabilidade:** depois de publicado em uma referência canônica, o ID não muda por alteração de título, tradução, grafia editorial, categoria de apresentação ou localização do arquivo.
2. **Sem IDs posicionais:** não usar número de linha, índice de lista, posição no roteiro, ordem de aparição ou heading como identidade.
3. **Sem geração automática a partir do título:** o slug pode ser legível, mas é uma chave atribuída uma única vez após revisão de identidade. Renomear o título não renomeia o ID.
4. **Chave estável e única no escopo:** o registro de IDs deve impedir colisões de `scope + id`, inclusive entre tipos diferentes.
5. **Tipo explícito:** o segmento central deve corresponder ao tipo canônico em kebab-case; a referência repete o tipo em formato de contrato e o validador confere a igualdade.
6. **Sem reutilização:** IDs aposentados não voltam a ser atribuídos a outra entidade.
7. **Sem deduplicação por semelhança textual:** nomes iguais ou parecidos não provam identidade. Unificação exige evidência de que se trata da mesma entidade.
8. **Separação de identidade e ocorrência:** um Place compartilhado pode ser referenciado por várias viagens; uma Activity, escolha, avaliação ou ficha editorial ligada ao planejamento de uma viagem permanece no escopo daquela viagem, salvo contrato explícito em contrário.
9. **Sem promoção automática a shared:** a reutilização potencial não basta. A identidade precisa ser estável, inequívoca e útil fora da viagem de origem.
10. **Histórico de identidade:** correções de identidade devem preservar o ID anterior como redirecionamento/alias auditável ou registro aposentado; nunca fazer substituição silenciosa de referências.

### 3.3 Registro de IDs

Manter um índice verificável de identidades como artefato de governança, não como fonte paralela dos fatos. Para cada ID, registrar:

- ID e escopo;
- tipo;
- estado (`active`, `retired` ou `redirected`);
- ID sucessor, somente quando houver substituição comprovada;
- data e justificativa da criação/alteração;
- referência ao registro canônico;
- evidência de identidade quando houver ambiguidade geográfica ou deduplicação.

O índice deve ser derivado/verificado contra os registros canônicos e não pode se tornar um segundo cadastro editado independentemente. A forma física do índice será definida no dry-run; pode ser um arquivo de manifesto de IDs ou uma validação automatizada do conjunto de agregados.

## 4. Estratégia de escopo e propriedade

| Tipo de informação | Escopo padrão proposto | Regra |
|---|---|---|
| Place geográfico inequívoco e reutilizável | shared | Uma identidade por lugar; relações territoriais explícitas |
| Airport, station ou outro Place reutilizável | shared | Não duplicar por viagem |
| Activity planejada, VisitGroup, DayPlan, Excursion | trip | Pertence ao contexto/planejamento da viagem |
| Decision, comparação, orçamento e evidência específica da viagem | trip | Preserva premissas, período e contexto |
| Ficha editorial de uma viagem | trip | Pode referenciar Place/Activity compartilhados sem duplicar fatos |
| Restaurant/Stay/FoodExperience | avaliar caso a caso | Só shared se identidade e informação forem reutilizáveis e não dependerem da pesquisa/decisão daquela viagem |
| MediaAsset | avaliar caso a caso | O ativo pode ser compartilhado; MediaUsage é contextual e mantém seu próprio escopo |
| Evidence | acompanhar o fato/contexto que sustenta | Não compartilhar apenas porque a URL é igual; a afirmação, data e validade fazem parte da evidência |

A decisão de escopo é independente da localização física do arquivo. Um registro compartilhado não deve ser copiado para o agregado da viagem apenas para facilitar o carregamento.

## 5. Estratégia de armazenamento proposta

### 5.1 Formato

**Recomendação: YAML para os manifestos e agregados canônicos**, mantendo JSON para fixtures de intercâmbio/testes quando conveniente.

Motivos:
- o loader atual já recebe YAML e rejeita chaves duplicadas;
- os dados são revisados manualmente em PRs;
- YAML permite comentários e estrutura legível sem exigir banco de dados;
- os schemas JSON existentes podem validar os objetos parseados;
- Git fornece histórico, diff, revisão e rollback.

Cuidados obrigatórios:
- chaves YAML únicas;
- strings e datas sem coerção ambígua;
- ordenação explícita apenas onde a ordem tem significado;
- nenhum dado derivado ou duplicado apenas para facilitar renderização;
- serialização determinística nos testes de round-trip.

### 5.2 Organização lógica

Separar três camadas:

1. **Catálogo compartilhado:** entidades realmente reutilizáveis, sem propriedade de uma viagem.
2. **Dados da viagem:** manifesto e agregados com registros exclusivos do planejamento.
3. **Proveniência e migração:** mapa de origem-destino, regras aplicadas, issues e relatórios de dry-run; não misturar esses metadados operacionais com os fatos do domínio.

Narrativa Markdown e apresentação continuam separadas dos registros estruturados. A fonte legada permanece intacta até aceite de paridade e autorização específica.

### 5.3 Organização física candidata

A seguinte estrutura é uma proposta para validar com fixtures e loader; não deve ser criada nesta PR:

```text
data/
  shared/
    places.yaml
    entities/
      <domain-aggregate>.yaml
  trips/
    <trip_id>/
      manifest.yaml
      aggregates/
        itinerary.yaml
        logistics.yaml
        editorial.yaml
        budget.yaml
        evidence.yaml
        media.yaml
      provenance/
        source-map.json
        dry-run-report.json
```

Regras:
- um arquivo por agregado/domínio coeso, não um arquivo por registro;
- evitar um único YAML monolítico por viagem;
- evitar fragmentação excessiva em arquivos minúsculos;
- os nomes dos arquivos são endereços de armazenamento, nunca parte da identidade;
- a divisão de agregados deve seguir coesão e dependências, não a ordem visual das seções;
- artefatos de proveniência/dry-run podem ser temporários ou versionados conforme decisão posterior; não publicar conteúdo interno por incluí-los no diretório de dados públicos.

### 5.4 Contratos de envelope integrados na PR #405

A separação foi implementada com dois schemas explícitos:

- **SharedAggregateEnvelope:** `schema_version` + `records` + metadados opcionais; sem `trip_id`.
- **TripAggregateEnvelope:** `schema_version` + `trip_id` + `records` + metadados opcionais.

O loader agora:
- aceita catálogo shared sem vínculo a manifesto;
- valida `trip_id` somente nos envelopes trip;
- rejeita `trip_id` indevido no envelope shared;
- rejeita registro com escopo declarado incompatível com o envelope;
- normaliza o escopo de cada registro a partir do envelope.

O schema genérico anterior permanece registrado durante a transição, mas não é mais usado por `loadTripDataset`. A API continua carregando um manifesto por chamada; cache ou carregamento único do catálogo para várias viagens fica fora deste incremento.

## 6. Versionamento, alterações e exclusões

- Versionar schemas e envelopes separadamente: `schema_version` identifica o contrato; o histórico Git identifica a revisão dos dados.
- Não atribuir versão individual a cada registro sem necessidade demonstrada.
- Mudanças incompatíveis de estrutura exigem nova versão de schema e migração explícita das fixtures.
- Alterações factuais devem preservar Evidence, datas, certeza e histórico de Decision.
- Remoção física de registro referenciado é proibida; primeiro resolver referências e registrar aposentadoria.
- ID aposentado não pode ser reutilizado.
- Mudança de escopo (`trip` ↔ `shared`) é uma migração de identidade/referências, não uma simples edição de campo.
- Rollback deve restaurar o commit/dataset anterior integralmente, sem reconstruir IDs por heurística.

## 7. Proveniência e rastreabilidade

O mapa de proveniência permanece separado dos agregados de domínio. Cada unidade de origem deve registrar:

- arquivo e SHA exato da origem;
- localizador estrutural (JSON Pointer, heading, linhas e/ou posição DOM);
- classificação;
- regra de transformação versionada;
- zero, uma ou várias referências de destino;
- estado de revisão;
- evidências e issues.

A relação deve ser bidirecionalmente auditável: da ocorrência original aos registros criados e de cada registro migrado à ocorrência que o sustenta. Uma unidade pode gerar múltiplos registros; um registro pode reunir ocorrências somente quando a equivalência estiver demonstrada. Não usar nome/título como chave de junção.

## 8. Alternativas avaliadas

| Alternativa | Vantagens | Limitações | Avaliação |
|---|---|---|---|
| YAML por agregado com catálogo shared separado | Legível, revisável, compatível com loader e schemas existentes; fronteiras explícitas | Exige ajuste do envelope/loader para shared global | **Recomendada para a PoC** |
| Um único YAML por viagem incluindo registros shared copiados | Simples para carregar isoladamente | Duplica entidades compartilhadas, cria divergência e dificulta reutilização | Não recomendada |
| Um arquivo por registro | Diff pequeno e granular | Excesso de arquivos, manutenção e carregamento mais complexos | Não recomendada |
| JSON por agregado | Parsing estrito e formato interoperável | Menos confortável para edição manual; não aproveita a legibilidade do fluxo atual | Alternativa válida, sem benefício suficiente nesta PoC |
| Banco de dados | Consultas e escrita concorrente mais adequadas em outra escala | Infraestrutura, operação e sincronização desnecessárias para o repositório estático atual | Fora do escopo desta PoC |

## 9. Riscos e decisões que o dry-run deve provar

1. IDs repetidos entre tipos no mesmo escopo são detectados.
2. O mesmo ID em escopos diferentes não causa resolução ambígua.
3. O tipo declarado em uma referência sempre corresponde ao registro encontrado.
4. Shared records são carregados uma vez e podem ser referenciados por mais de uma viagem.
5. Trip records não vazam para outro manifesto.
6. Alterar título, idioma, heading ou caminho de arquivo não altera IDs.
7. Mover um arquivo não quebra referências.
8. Repetir a transformação com a mesma origem e as mesmas regras produz IDs e saída determinísticos.
9. Duplicatas geográficas incertas são reportadas para revisão, sem merge automático.
10. A aposentadoria/substituição de um ID preserva histórico e não deixa referências órfãs.
11. A proveniência cobre 100% das unidades sintéticas.
12. O catálogo shared não incorpora dados cuja validade dependa de uma viagem específica.

## 10. Critérios de aceite desta estratégia

- [x] Formato de ID compatível com o schema atual e com unicidade por escopo.
- [x] Política explícita de imutabilidade, atribuição, aposentadoria e não reutilização.
- [x] Critérios verificáveis para classificar registros como shared ou trip.
- [x] Formato YAML justificado e separado da narrativa.
- [x] Organização física candidata sem acoplamento ao gerador de site.
- [x] Diferença entre envelope compartilhado global e envelope de viagem implementada e testada na PR #405.
- [x] Proveniência separada dos fatos canônicos e ligada por referências tipadas.
- [x] Riscos de envelope convertidos em testes de schema e loader.
- [x] Nenhuma fonte real ou roteiro alterado.

## 11. Próximo gate

O próximo incremento deve validar um parser híbrido Markdown/HTML sobre uma cópia sintética representativa da estrutura do roteiro, sem abrir `trips/egito.md`. Deve cobrir front matter, Markdown, HTML embutido, tabelas, listas, imagens, links, atributos, blocos editoriais e marcadores de publicação, gerando uma representação intermediária com localizadores e proveniência. A escolha da biblioteca/parser deve ser justificada por testes de preservação e não pode gerar nem gravar registros canônicos reais.

A migração real continuará não autorizada até revisão do parser, cobertura de proveniência, paridade, ambiguidades e autorização explícita.