# Incremento — schemas completos e validação semântica do domínio

**Branch:** `feat/domain-schemas-semantic-validation`  
**Base:** `main`  
**Escopo:** pacote `packages/domain`; nenhuma migração de dados ou alteração de publicação.

## Objetivo

Evoluir a fundação técnica mesclada pela PR #390 para cobrir as entidades, relações, vocabulários e invariantes do Contrato Universal de Dados v0.1 e da V13, com JSON Schema Draft 2020-12 e validação semântica em TypeScript puro.

## Limites preservados

- `trips/egito.md` continua somente leitura.
- Não criar nem migrar dados canônicos do Egito neste incremento.
- Não iniciar Marrocos.
- Não criar app Astro, staging, pipeline de publicação ou mudanças em Jekyll/Pages.
- Não alterar decisões dos quatro contratos aprovados.
- Não remover arquivos legados ou temporários da produção nesta etapa.
- Pesquisa incompleta e ausência legítima continuam estados válidos; não inventar valores.
- PR deve permanecer Draft até testes, revisão e inspeção concluídos; nenhum merge sem autorização.

## Catálogo de schemas a completar

Os schemas serão modulares e agrupados por domínio, sem arquivo por entidade:

1. **Comuns:** identidade, referência tipada, envelope, vocabulários, unidades e estados.
2. **Geografia e compartilhados:** Place, Country, Region, Airport/terminal quando necessário e experiências compartilháveis.
3. **Viagem e itinerário:** TripManifest, VisitGroup, RouteStage, DayPlan, Activity, Excursion, PassageStop e TransitConnection.
4. **Operação:** TransportLeg, TransportOption, Stay, Restaurant/FoodExperience e transfer.
5. **Planejamento financeiro:** BudgetItem, moeda, unidade, escopo pessoa/grupo e estado estimado/observado/confirmado.
6. **Evidências e decisões:** Evidence/Claim, validade, confiança quando justificável, reconfirmação e Decision com supersessão.
7. **Mídia e editorial/publicação estruturada:** MediaAsset, MediaUsage, narrativa referenciada por IDs e classificação de visibilidade por unidade.

A partição física final deve continuar moderada. Schemas estruturais não devem tentar converter prosa narrativa livre em campos artificiais.

## Validação semântica independente de framework

Implementar validadores puros para:

- unicidade de IDs por escopo e resolução unívoca de referências com tipo esperado;
- integridade referencial entre agregados;
- cardinalidades condicionais dos tipos de VisitGroup;
- coerência entre bases, circuito e etapas, sem duplicar noites/atrações;
- calendário flexível, dia vazio, atividade sem horário, deslocamento noturno e fusos;
- Recife (REC) como origem e retorno, duração porta a porta de até 30 dias;
- bate-voltas até 3h por direção, com exceção F04 apenas quando os critérios aprovados estiverem justificados;
- unidades, moedas e coerência de orçamento;
- evidências expiradas/reconfirmação e separação entre estimativa e confirmação;
- supersessão de decisões sem apagar histórico/evidência;
- mídia/uso e visibilidade por unidade, com falha fechada para classificação ausente ou inválida.

JSON Schema valida estrutura e restrições locais. Invariantes entre arquivos/entidades permanecem em TypeScript. Regras editoriais/publicação específicas não devem ser absorvidas pelo domínio.

## Fixtures e testes

Adicionar fixtures sintéticas independentes dos pilotos para F01–F16 e negativos complementares, com resultado esperado explícito: válido, aviso, bloqueio ou informativo.

Cobrir especialmente:
- agrupamento regional e pernoite independente;
- bate-volta regular e exceção qualificada;
- parada de passagem e conexão;
- transporte compartilhado;
- circuito incompleto;
- dia sem atividade e atividade sem horário;
- deslocamento noturno e mudança de fuso;
- reuso global com contexto local independente;
- evidência expirada;
- decisão substituída;
- pesquisa incompleta;
- IDs/referências inválidos, noites duplicadas, ausência de REC e duração superior a 30 dias.

Os casos Egito/Marrocos serão usados apenas como referências semânticas documentadas; nenhum dado dos roteiros será migrado aqui.

## CI e reprodutibilidade

- Manter `package-lock.json` versionado e `npm ci`.
- O workflow de PR deve validar a revisão da própria PR, sem checkout hard-coded da antiga branch `poc/egypt-architecture`.
- TypeScript, Ajv Draft 2020-12 e Vitest devem passar.
- Nenhuma permissão de escrita no workflow.

## Critérios de aceite deste incremento

1. Todos os schemas planejados para as entidades incluídas estão registrados no catálogo e validados com Ajv.
2. Tipos e vocabulários são rastreáveis ao contrato aprovado.
3. Validadores semânticos são independentes de Astro/Jekyll/HTML.
4. Fixtures positivas e negativas cobrem F01–F16 e negativos pertinentes.
5. Erros têm código, severidade e caminho/contexto suficientes para correção.
6. Typecheck, Ajv e Vitest passam em CI com `npm ci`.
7. O workflow valida a revisão da PR e não referencia branch antiga.
8. Nenhum roteiro, fonte legada, workflow de produção ou publicação foi alterado.

## Fora do escopo e dependências posteriores

- Migração de conteúdo do Egito e matriz origem → destino.
- Narrativa, mídia real e staging de visibilidade.
- Preview Astro e comparação visual com Jekyll.
- Migração de Marrocos e demais roteiros.
- Limpeza/desativação da arquitetura antiga, que permanece gate obrigatório de encerramento após migração validada e autorização explícita.

## Catálogo de fixtures sintéticas F01–F16

Este catálogo é normativo para a suíte. Cada fixture deve declarar entrada, resultado esperado e regra exercitada; os casos abaixo não dependem dos dados reais dos pilotos.

| Fixture | Cenário | Resultado esperado |
|---|---|---|
| F01 | Agrupamento regional independente com múltiplos lugares | Válido |
| F02 | Pernoite independente sem cidade-base implícita | Válido |
| F03 | Bate-volta regular até 3h por direção | Válido |
| F04 | Bate-volta excepcional com excesso pequeno justificado, acesso singular/difícil e ao menos 4h efetivas de visita | Válido com justificativa explícita; limítrofes exigem revisão contextual |
| F05 | Parada de passagem, sem conversão automática em base | Válido |
| F06 | Conexão de trânsito com trechos de chegada e saída distintos | Válido |
| F07 | Transporte compartilhado por múltiplas etapas | Válido, com relações sem duplicar o trecho |
| F08 | Circuito itinerante incompleto ou com etapas sem continuidade | Bloqueio |
| F09 | Dia planejado sem atividades | Válido |
| F10 | Atividade sem horário definido | Válido |
| F11 | Deslocamento noturno atravessando datas locais | Válido, com datas e fusos explícitos |
| F12 | Mudança de fuso entre origem e destino | Válido, preservando horário local de cada lugar |
| F13 | Reutilização de entidade global em viagens distintas, mantendo contexto de planejamento local independente | Válido |
| F14 | Evidência expirada apresentada como atual | Bloqueio |
| F15 | Decisão substituída com vínculo para a decisão anterior e histórico preservado | Válido |
| F16 | Pesquisa incompleta, com lacunas explicitamente representadas | Válido como estado de pesquisa; não pode ser apresentado como confirmado |

### Negativos complementares obrigatórios

- Referência inexistente, ambígua ou com tipo incompatível.
- ID duplicado no mesmo escopo ou ID local usado como global.
- Cardinalidade inválida de VisitGroup.
- Noite alocada mais de uma vez entre base/circuito.
- Bate-volta acima de 3h por direção sem F04 ou com justificativa incompleta.
- Ausência de REC como origem/retorno.
- Viagem acima de 30 dias porta a porta.
- Evidência expirada sustentando afirmação atual.
- Histórico/decisão anterior removido em vez de supersedido.
- Estimativa ou sugestão apresentada como reserva/confirmação.
- Classificação de visibilidade ausente ou inválida em unidade publicável.

## Checkpoint de implementação — segundo incremento

- PR #394 aberta em Draft.
- 21 schemas JSON modulares estão sendo construídos/registrados; a primeira leitura dos arquivos já confirmou sintaxe JSON.
- Registro Ajv passou a descobrir schemas recursivamente e compilá-los por ID.
- Validação semântica inicial cobre referências, unicidade, agrupamentos, calendário, regras REC/30 dias, bate-volta/F04, evidências e supersessão de decisões.
- Uma execução de CI do commit 47e2513 passou em npm ci, TypeScript, Ajv e Vitest (23 testes no total, antes da inclusão dos cinco schemas adicionais de operação/alimentação).
- Cinco schemas adicionais (Excursion, Stay, Restaurant, FoodExperience e TransitConnection) e exemplos estruturais foram adicionados depois; a nova execução correspondente ainda está em andamento.
- A cobertura executável integral F01–F16 e os negativos complementares ainda não estão concluídos. Não declarar os schemas/validadores completos nem iniciar migração de conteúdo.


## Checkpoint — fechamento da primeira camada semântica

A implementação atual foi ampliada para executar os cenários F01–F16:

- F01–F08: agrupamentos regionais e pernoites independentes, bate-volta regular e F04, parada de passagem, conexão de trânsito, trecho compartilhado e continuidade de circuito.
- F09–F10: dia vazio e atividade sem horário permanecem válidos.
- F11–F12: transporte noturno com timestamps com offset e fusos IANA.
- F13: identidade compartilhada referenciada por registros de planejamento locais independentes.
- F14: evidência marcada atual após a validade bloqueia.
- F15: decisão nova referencia a anterior; a anterior permanece com estado superseded.
- F16: pesquisa incompleta é aceita como tal, com aviso de janela ainda não verificável.

Negativos adicionais agora cobrem noites duplicadas, fuso inválido, chegada anterior à partida, histórico decisório ausente, referências com tipo incompatível e referências ambíguas. A validação também verifica continuidade/sequência das etapas, total de pernoites do circuito, local das pernas de conexão e escopos shared/trip.

### Ajustes de aderência aos contratos

- F04 não recebeu teto numérico arbitrário. O excesso deve ser pequeno e justificado conforme a decisão aprovada; casos limítrofes recebem sinalização para revisão contextual humana. A regra exige justificativa concreta e pelo menos quatro horas efetivas de visita.
- Certeza de preço e estado de reserva permanecem dimensões independentes; preço confirmado não é interpretado automaticamente como reserva.
- A supersessão segue a direção aprovada: a decisão nova aponta para a decisão anterior, preservada no histórico.
- Schemas foram ampliados para aceitar os campos de agrupamento, etapa, transporte, pernoite e revisão contextual usados pelos validadores.

A CI do commit `1e23a845` foi disparada após esses ajustes; resultados ainda pendentes neste checkpoint. Não declarar fechamento até a suíte completa passar e os resultados serem inspecionados.


## Checkpoint atualizado — semântica F01–F16 executável

No commit `7cb17e0` a suíte de domínio passou novamente no CI:

- `npm ci --no-audit --no-fund`: aprovado.
- `npm run typecheck`: aprovado.
- Ajv 8 / Draft 2020-12: todos os schemas compilados.
- Vitest: 3 arquivos de teste aprovados; 46 testes semânticos passaram, além dos testes de referência e schema.
- Run: https://github.com/eduardofsamaral/trip-planner/actions/runs/51989004219
- Skills governance: aprovado no mesmo commit.

### Cobertura semântica efetivamente testada

F01–F16 agora têm casos executáveis. A suíte negativa inclui IDs/referências ausentes, ambíguas e incompatíveis; cardinalidades; circuito sem etapas, descontinuidade, sequência e pernoites inconsistentes; alocação duplicada de noite; conexão com topologia incorreta; fuso inválido; transporte com cronologia inválida; validade/reconfirmação vencida; histórico decisório removido ou cíclico; e F04 sem justificativa.

Ajustes importantes de aderência:
- F04 não recebe teto numérico artificial: excesso pequeno é avaliado contextualmente; a exceção exige justificativa concreta e quatro horas efetivas de visita. Casos marcados como limítrofes geram aviso de revisão humana.
- A decisão nova aponta para a decisão anterior, que permanece no histórico com estado `superseded`.
- Certeza de preço e estado de reserva são dimensões independentes.
- Circuitos exigem etapas explicitamente referenciadas, sequenciais, contínuas, restritas aos lugares do circuito e com soma de pernoites coerente.
- A conexão exige trechos distintos, com chegada e partida no local da conexão.
- Datas planejadas e prazos de reconfirmação são confrontados com a janela/ data de validação.

### Limites restantes antes do aceite arquitetural global

A camada semântica coberta nesta PR está executável, mas isso não equivale ao aceite de toda a PoC ou à migração:
- A validação editorial/publicação de visibilidade por unidade permanece em incremento próprio, conforme V12/V13.
- A integração do parser YAML/envelopes, validação em dataset carregado e relatório de impacto ainda deve ser implementada antes de migrar conteúdo real.
- A revisão humana dos casos F04 limítrofes permanece deliberada; o software não substitui essa decisão.
- O Playwright e os gates gerais da PR devem concluir sem cancelamento antes de retirar Draft.

Nenhum conteúdo do Egito foi migrado; `trips/egito.md` permanece somente leitura. Marrocos e os outros 14 roteiros permanecem fora do escopo. Jekyll/Pages e produção não foram alterados.
