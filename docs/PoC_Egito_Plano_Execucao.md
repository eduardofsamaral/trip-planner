# PoC isolada — migração do Egito

**Status:** conversor determinístico do Egito integrado; staging de seleção editorial em implementação; não publicado.  
**Branch de trabalho atual:** `feat/egypt-publication-staging`  
**Base:** `main`  
**Roteiro-fonte:** `trips/egito.md`  
**SHA atual da fonte:** `421079cbed7ce19f75d26b74592c49ef1fd4c3d82dd90998a10207203a98943e`

## Objetivo

Validar a arquitetura aprovada por meio da migração experimental do Egito, sem modificar a fonte legada nem afetar Jekyll/GitHub Pages em produção.

## Limites

- A fonte `trips/egito.md` é somente leitura durante a PoC.
- Nenhum workflow de produção, configuração de Pages, domínio ou rota pública será alterado.
- Nenhuma decisão de viagem, preço, data, reserva, destino ou conteúdo será inventada ou alterada silenciosamente.
- Marrocos e os outros 14 roteiros ficam fora da primeira implementação.
- A PoC não autoriza merge, deploy ou corte tecnológico.
- Conteúdo sem evidência ou sem mapeamento suficiente permanece pendente; não preencher por inferência.

## Baseline e rastreabilidade

A migração deve preservar uma matriz origem → destino:
- arquivo, linha/célula/caminho de origem;
- registro/campo canônico de destino;
- transformação/normalização;
- IDs e referências resolvidas;
- consumidor editorial;
- validação/teste associado;
- estado (migrado, parcial, não migrado, pendente de decisão).

SHA da fonte registrada acima. Reconfirmar SHA antes de qualquer etapa que consuma a fonte.

## Sequência de execução

1. Congelar baseline e inventariar a árvore/ambiente da PoC.
2. Definir envelope, IDs e referências com testes unitários.
3. Criar schemas modulares e validador estrutural.
4. Implementar validação semântica independente de Astro.
5. Migrar dados do Egito com rastreabilidade por ocorrência.
6. Migrar narrativa e catálogo de mídia sem perda de conteúdo.
7. Implementar staging de visibilidade público/interno, fail-closed.
8. Integrar preview Astro isolado.
9. Executar fixtures F01–F16, testes negativos e comparação com a fonte Jekyll.
10. Apresentar relatório de aceite, lacunas e recomendação; não fazer merge sem autorização.

## Critérios de parada

Interromper e reportar antes de ampliar escopo se:
- a fonte mudou em relação ao SHA de baseline;
- houver ambiguidade semântica que exija decisão do usuário;
- a migração exigir alterar conteúdo/decisões do roteiro;
- houver risco de atingir workflow ou publicação de produção;
- contratos aprovados forem insuficientes ou contraditórios.

## Estado inicial

A branch é isolada e parte de `main`. Este arquivo registra plano e baseline; não contém dados migrados nem implementa os contratos. Jekyll permanece a publicação oficial.

## Checkpoint de execução — 26/12/2026

### Fundação técnica inicial

- Schemas iniciais de ID, referência, envelope e manifesto implementados.
- Compilação Draft 2020-12 com Ajv 8 validada.
- TypeScript: `npm run typecheck` aprovado no CI.
- Vitest: `npm test` aprovado no CI.
- `packages/domain/package-lock.json` gerado pelo npm e versionado (lockfile v3).
- Workflow isolado atualizado para `npm ci --no-audit --no-fund`, com cache vinculado ao lockfile.
- Run [51986141376](https://github.com/eduardofsamaral/trip-planner/actions/runs/51986141376) concluído com sucesso: instalação via `npm ci`, typecheck e testes.
- Workflow temporário de geração do lockfile removido; não permanece permissão `contents: write` adicional.
- Skills governance passou após a descrição da PR conter as evidências exigidas.

### Validações complementares

- Testes dos roteiros e painel no contexto da PR: sucesso.
- Build de publicação Jekyll no contexto da PR: sucesso; isso não representa deploy nem alteração de produção.
- Playwright responsivo: ainda precisa de conclusão bem-sucedida e inspeção do resultado; execuções anteriores foram canceladas.
- A validação de domínio com lockfile e `npm ci` está aprovada no run acima.

### Limitações e próximos incrementos

- Os schemas são deliberadamente iniciais e não representam ainda o conjunto completo de entidades/invariantes da V13.
- Não houve migração de dados; `trips/egito.md` permanece somente leitura.
- Não houve merge, deploy ou corte tecnológico.
- Próximo incremento técnico, após o fechamento autorizado desta PR: schemas completos e validação semântica independente de framework, em PR separada.


## Checkpoint — carregamento de datasets e inventário de impacto

- PR #394 foi integrada à main em `ea71943b59ecafc4d5b2f5df8b909cffffe50442830706408354f9d8a76ae697`.
- Nova branch isolada: `feat/egypt-yaml-dataset-impact`.
- Baseline `trips/egito.md` conferida novamente: SHA `f0d7f82c05b963692a0ca5d91c3297e7267be53ec5e357c5ba234f04a853ff4d`, sem alteração.
- Implementado `packages/domain/src/dataset-loader.ts`: parse YAML, validação de manifesto e envelopes, consistência de trip_id, normalização de escopo e execução da validação semântica.
- Criados testes sintéticos para dataset válido, YAML malformado, trip_id divergente, envelope inválido e escopo conflitante.
- Criado `docs/PoC_Egito_Relatorio_Impacto.md` com inventário estrutural da fonte e mapa preliminar de áreas semânticas.
- Nenhum registro do Egito foi convertido; a matriz origem → destino por ocorrência ainda precisa ser detalhada.
- Próximo gate: CI de domínio, regressão de roteiros, build/DOM e Playwright no contexto da PR; depois revisão do relatório e da matriz detalhada.
- Sem merge, migração de dados, alteração de produção ou limpeza do legado nesta etapa.


## Checkpoint — matriz detalhada de rastreabilidade (26/12/2026)

- PR #395 integrada à main; merge commit: `091ec2c4101397e5f80630defa8df8b0b24a4f76786c1f082b1c74f867847076`.
- Fonte `trips/egito.md` relida na main; SHA confirmado: `f0d7f82c05b963692a0ca5d91c3297e7267be53ec5e357c5ba234f04a853ff4d` (2.567 linhas; sem alteração).
- Criada a matriz v0.1 `docs/PoC_Egito_Matriz_Rastreabilidade.md`, com ocorrências, linhas de origem, campos canônicos candidatos, transformações, consumidores, testes propostos e estados.
- Registradas lacunas de contrato: visibilidade por unidade, contatos de emergência, orçamento em faixa, excursões com destinos compostos, F04/Abu Simbel, mídia de capa e origem de `page.days`.
- Nenhum dado canônico foi criado ou convertido; a matriz não autoriza inferência nem migração.
- Próximo gate: revisão das ambiguidades e decisões explícitas antes de qualquer migração experimental.
- `trips/egito.md` permanece somente leitura; demais roteiros, publicação, deploy e limpeza do legado permanecem fora do escopo.

## Checkpoint — decisões da matriz e contrato editorial (26/12/2026)

- Revisão da matriz v0.1 concluída com decisões explícitas para as nove ambiguidades levantadas.
- Aprovada a separação entre domínio canônico e conteúdo editorial rico: Place/Activity mantêm identidade e fatos únicos; fichas editoriais tipadas e independentes do gerador mantêm a apresentação completa e referenciam os registros por IDs estáveis.
- Visibilidade dos roteiros-piloto: manter `site_visibility: public` e os blocos `PUBLIC`/`INTERNAL` existentes; não introduzir agora visibilidade genérica por registro.
- Contratos a desenhar: `EditorialContent` (nome provisório), `BudgetItem` com min/max e moeda, `EmergencyContact` próprio, `Excursion` com destinos ordenados, mídia geral vinculada à viagem e `DayPlan` referenciando atividades/transportes sem duplicá-los.
- Decisões de roteiro preservadas: Cairo é a única base para Cairo/Gizé; Gizé é bate-volta. Abu Simbel permanece como excursão compartilhada aprovada desde Aswan, com exceção de duração longa documentada; não converter em pernoite.
- Origem de `page.days` localizada no front matter YAML de `trips/egito.md`, campo `days:`; `daily-timeline` é consumidor.
- Nenhum schema ou registro de produção foi alterado. `trips/egito.md` permanece somente leitura e os demais roteiros permanecem fora do escopo.
- Próximo gate: apresentar contratos detalhados com exemplos de dados, relações e testes de aceitação; somente após validação poderá ser proposta a migração experimental. Sem merge, deploy, alteração de produção ou limpeza do legado.


## Checkpoint — proposta de contratos de domínio e conteúdo editorial (26/12/2026)

- PR #396 foi integrada à `main` em 26/12/2026. A matriz v0.2 e o checkpoint das decisões aprovadas já fazem parte da base.
- A proposta v0.1 está documentada em `docs/PoC_Egito_Contratos_Dominio_Editorial.md`; ela detalha EditorialContent tipado, BudgetItem com faixa min/max, EmergencyContact, Excursion com destinos ordenados, mídia vinculada à viagem e DayPlan com entries cronológicas.
- Inclui exemplos de Philae e Abu Simbel, regras de validação cruzada, 24 fixtures/casos de aceitação propostos e sete decisões técnicas para revisão.
- A proposta foi confrontada com os schemas atuais de BudgetItem, DayPlan, Excursion, MediaAsset, MediaUsage e TripManifest, o validador semântico e o Contrato Editorial vigente. Nenhum schema, validador ou componente foi alterado.
- Compatibilidades ainda por resolver estão registradas: enum atual de certeza não contém `planned`; Excursion atual tem destino singular; DayPlan atual separa activity_refs/transport_refs; TripManifest ainda não declara media_refs; BudgetItem usa amount escalar.
- Os 24 casos são critérios propostos, não testes automatizados executados.
- PR #397 foi inicialmente criada sobre a branch da PR #396 antes do merge desta última. Após o merge da #396, sua branch foi reconstruída sobre a `main` atual para remover a dependência histórica e preservar somente o escopo documental próprio.
- `trips/egito.md` permanece somente leitura, sem alteração; nenhum registro do Egito foi criado ou convertido. Marrocos e demais roteiros permanecem fora do escopo.
- Próximo gate: revisão e aprovação dos sete pontos da seção 12 da proposta, conferência de cobertura das Skills especializadas e revisão das fixtures. Só depois será aberta uma PR técnica para schemas e testes sintéticos. Sem merge, deploy, alteração de produção ou limpeza do legado.


## Checkpoint — conversor real integrado e staging editorial (27/12/2026)

- PR [#417](https://github.com/eduardofsamaral/trip-planner/pull/417) foi integrada à `main` em `cd4b11873a6c5685bba82e7dd307431209a1db8532ca3600f9200ff81b8e8df7`.
- O conversor determinístico lê `trips/egito.md` somente após conferir SHA-256 `421079cbed7ce19f75d26b74592c49ef1fd4c3d82dd90998a10207203a98943e`; os testes executam `--check`, validam os envelopes pelo loader e exercitam a gravação em diretório temporário.
- O merge não persistiu os arquivos gerados em `data/trips/egito/`: o diff da PR #417 contém somente o comando, o conversor e o teste de integração. Portanto, a geração validada existe, mas os artefatos canônicos ainda não estão versionados na `main`. Esta distinção é um gate explícito antes do preview Astro.
- O workflow pós-merge [52035639952](https://github.com/eduardofsamaral/trip-planner/actions/runs/52035639952) concluiu com sucesso; o job de detecção de roteiros passou e o job de testes/documentação passou. Etapas dependentes de alterações em roteiros foram corretamente ignoradas.
- O próximo incremento implementa a fronteira de staging editorial: somente blocos `PUBLIC` válidos podem ser selecionados; blocos `INTERNAL` e trechos sem classificação ficam fora da seleção; falhas de parser/marcação bloqueiam tudo. O staging não executa Liquid, não renderiza HTML e não constitui publicação.
- A fonte legada permanece intacta. Não houve alteração de Jekyll/Pages, Astro, deploy, Marrocos ou demais roteiros.

### Próximos gates

1. Aprovar os testes e o contrato de staging editorial.
2. Executar e versionar os artefatos canônicos gerados em `data/trips/egito/`, com teste de paridade entre conversor e arquivos comprometidos.
3. Implementar o adaptador de composição editorial e preview Astro isolado, consumindo dados canônicos e seleção editorial sem reutilizar HTML/Liquid como template.
4. Validar paridade funcional, editorial, DOM, acessibilidade e responsividade antes de considerar a PoC aceita.


## Checkpoint — artefatos canônicos persistidos e paridade automatizada (27/12/2026)

- PR [#418](https://github.com/eduardofsamaral/trip-planner/pull/418) integrada à main em `821b6b1b2e1d05e7770b1109f353fe758131e51ad3ba992e71c7fe0d045dc5ab`; o staging fail-closed está disponível em `packages/domain/src/publication-staging.ts`.
- O conversor #417 foi executado no GitHub Actions sobre a fonte aprovada. SHA-256 confirmado: `421079cbed7ce19f75d26b74592c49ef1fd4c3d82dd90998a10207203a98943e`.
- Os cinco arquivos reais gerados foram persistidos em `data/trips/egito/`: `manifest.yaml`, `shared.yaml`, `trip.yaml`, `editorial-source.md` e `traceability.json`. Não houve reconstrução manual nem alteração de `trips/egito.md`.
- A geração foi executada em Actions; o commit de automação escreveu os artefatos em uma branch limpa baseada na main, sem carregar a alteração temporária do workflow.
- Novo teste `packages/domain/tests/egypt-canonical-artifacts.test.ts` compara byte a byte os cinco arquivos versionados com a saída `--check` do conversor e carrega os arquivos persistidos pelo `loadTripDataset`, validando ausência de erros bloqueantes e os 16 DayPlans, dois TransportLegs e um BudgetItem esperados.
- A PR de persistência não deve incluir a automação temporária de exportação; o workflow definitivo não precisa gerar artefatos em cada execução. A paridade fica garantida pelo teste dedicado.
- `editorial-source.md` mantém o corpo legado integral como fonte editorial, não como template do site. O staging continua responsável apenas pela seleção explícita; o renderer futuro continua independente de Liquid/Jekyll.
- Próximo gate: validar a PR de persistência e paridade; após merge, iniciar o adaptador de composição editorial e preview Astro isolado.

