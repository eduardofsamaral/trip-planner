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
