# Auditoria do Modelo de Domínio e da Apresentação — Egito × Marrocos

**Status:** auditoria iniciada; inventário estrutural preliminar, sem migração editorial nesta etapa.
**Issues coordenadas:** #651 (modelo de dados), #641 (componentização da página) e #323 (contratos universais).
**Referência inicial:** main, commit bc8235daed5adc1abefd95a7053f3d33256d50d54a73b93fa4b8f1557778cbd3 (30/12/2026).

## 1. Objetivo e limites

Esta auditoria confronta o modelo realmente carregado, validado e consumido pelos dois pilotos. O Egito é a referência visual atualmente mais madura e será usado como baseline para avaliar hierarquia, densidade, legibilidade, responsividade e consistência. Isso não o torna autoridade automática de domínio: seus dados, contratos, adaptadores e componentes também serão auditados, e melhorias visuais/estruturais poderão ser propostas.

A #651 governa a auditoria do domínio e a separação entre domínio e apresentação. A #641 governa a arquitetura de composição e a evolução dos componentes. A #323 e os contratos vigentes governam semântica editorial. As três frentes devem convergir em uma única arquitetura; não serão criados modelos paralelos.

Esta fase não altera decisões de viagem, conteúdo editorial, custos, rotas ou estados de reserva. Não inicia novas migrações de roteiros. A PR #650 foi integrada à main pelo merge commit `b8f7779c9e6d6e998a2493a827cbe39604893423161aaac2cbbceeef00ae3d82`. A migração de transporte local de Marrocos agora faz parte do baseline, mas não resolve por si só as causas arquiteturais investigadas nesta auditoria.

## 2. Arquitetura-alvo a verificar

```text
YAML / Markdown narrativo
        |
        v
Parsing + validação de schema na fronteira
        |
        v
Modelo de domínio tipado (packages/domain)
        |
        v
Composição de publicação / seleção semântica
        |
        v
Adaptadores domínio -> view models (camada Astro)
        |
        v
Contratos estritos de componentes de apresentação
        |
        v
HTML semântico + CSS / Design System
```

Regras:
- packages/domain não importa Astro, HTML, CSS ou tipos de UI.
- Schemas e tipos devem ter correspondência verificável; a origem dos tipos precisa ser rastreável.
- Dados serializados entram como unknown, são validados na fronteira e não propagam registros genéricos.
- Adaptadores são explícitos, determinísticos, tipados e testados.
- Componentes recebem view models de apresentação, não registros YAML crus nem objetos genéricos.
- Páginas fazem composição declarativa e encaminham dados; não reimplementam HTML, ordenação editorial ou regras visuais.
- Variantes de apresentação são limitadas e nomeadas; variantes não redefinem semântica de domínio.
- Ausência de conteúdo opcional é estado explícito, não coerção para string vazia nem fallback silencioso.

## 3. Inventário inicial de evidências

### 3.1 Dados, schemas e publicação

| Área | Egito — estrutura observada | Marrocos — estrutura observada | Estado inicial |
|---|---|---|---|
| Manifesto | data/trips/egito/manifest.yaml; YAML, título/resumo/subtítulo e referências | data/trips/marrocos/manifest.yaml; JSON, mesma função e referências | Conceito compatível; formato físico divergente. Confirmar parser e normalização. |
| Publication Plan | data/trips/egito/publication.yaml; YAML, schema_version 1.0.0, inventário completo | data/trips/marrocos/publication.yaml; JSON, schema_version 0.1.0, inventário completo | Divergência de versão/formato; validar contra o mesmo schema e loaders. |
| Cidade-base | CityEditorial em editorial/trips/egypt-2027/destinations; exemplo Aswan com about e refs Place + VisitGroup | CityEditorial em editorial/trips/morocco-2027/destinations; exemplo Marrakech com about, summary e sections | Mesmo tipo, distribuição de conteúdo diferente; investigar propriedade e duplicação semântica. |
| Transporte local | Registros LocalTransportEditorial estruturados no inventário do Egito | Na main, texto legado em CityEditorial.sections.local_transport; PR #650 propõe migração ainda não integrada | Divergência confirmada; não considerar corrigida até validação e integração. |
| Atrações | AttractionEditorial ligado a Place/Activity, mídia e evidências | Mesmo schema/tipo e relações tipadas | Contrato nominal compartilhado; comparar campos, cardinalidade e integridade registro a registro. |
| Gastronomia | FoodEditorial + FoodExperience | Mesma família | Alinhamento nominal; comparar campos e cardinalidade. |
| Restaurantes | RestaurantEditorial ligado a Restaurant e Place | Mesmo tipo e relações | Alinhamento nominal; verificar separação de dados operacionais e editoriais. |
| Hospedagem | StayEditorial ligado a Stay e Place | Mesmo tipo e relações | Alinhamento nominal; comparar atributos e conteúdo opcional. |
| Agrupamentos | VisitGroup com enum group_type para base/circuit/day_trip etc. | Mesmo schema compartilhado | Contrato comum; validar relações, grupos-pai e regras de circuito. |
| Transporte entre bases/voos | TransportOptionGroup, TransportLeg, RouteStage e Evidence | Mesma família de schemas | Contrato comum; comparar preenchimento, enums, unidades e projeção. |
| Orçamento | TripBudgetSummary, BudgetItem e categorias | Mesmas famílias | Alinhamento nominal; comparar moedas, totais, câmbio e rastreabilidade. |
| Preparação/documentos | VisaRequirement, NarrativeBlock, EmergencyContact, Evidence | Mesmos tipos/famílias | Alinhamento nominal; verificar conteúdo e relações. |
| Mídia | MediaAsset + MediaUsage, papéis, créditos/licenças/fontes | Mesma família | Alinhamento nominal; auditar integridade e usos distintos. |

“Alinhamento nominal” não equivale a validação completa dos registros.

### 3.2 Loaders, composição e apresentação

| Camada | Evidência observada na main | Divergência/risco | Tratamento |
|---|---|---|---|
| Loader Egito | apps/astro-preview/src/lib/egypt.ts usa loadTripDataset, valida schemas e compõe Publication Document | Loader específico de destino; verificar parsing e transformações | Comparar com Marrocos e extrair apenas responsabilidades comuns. |
| Loader Marrocos | apps/astro-preview/src/lib/morocco.ts usa as mesmas funções, mas mantém leitura editorial recursiva de Markdown | Caminho alternativo para descoberta de registros | Determinar se atende narrativas/proveniência ou duplica o loader canônico. |
| Composição | packages/domain/src/publication-composition.ts projeta registros para Publication*, usando DomainRecord e guards genéricos | Precisão de tipos pode se perder na fronteira | Mapear tipos, coerções e falhas de resolução. |
| Validação | schema-validation.ts, JSON Schemas e testes de domínio | Correspondência schema ↔ TypeScript não comprovada | Definir geração ou teste de equivalência. |
| Template | TripPageTemplate.astro controla abertura, percurso, agrupamentos e orçamento por slots | Template controla só parte da página | Evoluir conforme #641 sem torná-lo dono do domínio. |
| CityBase | CityBase.astro usa Record<string, any>, strings abertas, String(...) e adapta dados inline | Contrato permissivo e acoplamento de seleção com view model | Extrair tipos, view models e mapper explícito. |
| EditorialSections | Recebe Record<string, any> para editorial, mídia, orçamento e domínio | Dispatch e interpretação de muitos tipos | Separar adapters/section renderers com unions discriminadas. |
| Circuito | ItineraryCircuitPresentation.astro usa Record<string, any> | Contrato permissivo | Definir view model de circuito, distinto de CityBase. |
| Transporte | TransportComparison.astro tem props tipadas localmente, sem any evidente no arquivo consultado | Tipos podem estar duplicados e misturar semântica com UI | Centralizar contrato de apresentação e testar adapter. |

## 4. Primeiras divergências confirmadas

1. Formato físico inconsistente: manifesto e Publication Plan do Egito são YAML; os equivalentes de Marrocos são JSON. Aceitar apenas se loaders normalizam e a regra for intencional/documentada.
2. Versão do Publication Plan: Egito declara 1.0.0; Marrocos 0.1.0. Confirmar se são versões do mesmo contrato.
3. Transporte local: a PR #650 foi integrada à main (`b8f7779c9e6d6e998a2493a827cbe39604893423161aaac2cbbceeef00ae3d82`), migrando Marrocos para registros `LocalTransportEditorial`. A auditoria deve verificar a implementação integrada, seus testes e os consumidores; a divergência pontual foi tratada, mas a separação domínio/apresentação e a tipagem forte permanecem em aberto.
4. Cidade editorial: Marrocos usa summary e sections além de about; Egito distribui conteúdo de outra forma. Determinar se as diferenças são conteúdo, propriedade ou duplicação.
5. Fronteira de apresentação: componentes centrais aceitam Record<string, any> e convertem valores em runtime. A separação não é garantida por tipos/compilação.
6. Composição: páginas de Egito e Marrocos têm transformação/composição extensas. #641 será tratada em conjunto, por famílias e adaptadores, não por reescrita indivisível.

## 5. Baseline visual do Egito

O Egito é o baseline visual inicial porque sua página já está implementada e oferece maior cobertura de componentes. A auditoria visual deverá inventariar padrões maduros sem presumir que toda implementação é correta; revisar hierarquia, consistência, densidade, legibilidade, responsividade, acessibilidade e estados vazios; comparar conceitos equivalentes isolando conteúdo de apresentação; e aplicar melhorias compartilhadas quando a regra pertencer ao componente ou Design System. O Egito não será degradado para igualá-lo a uma implementação menos madura.

## 6. Plano de execução integrado

1. Inventário completo de schemas, tipos, registros, Publication Plans, loaders, adaptadores, páginas, componentes, testes, workflows, Skills e PRs/branches abertas.
2. Matriz de conformidade por conceito com arquivos, tipos, consumidores, evidências, impacto e tratamento.
3. Arquitetura e contratos: domínio, view models de apresentação, direção de dependências e estratégia schema ↔ TypeScript.
4. Adaptadores e componentes: vertical slice inicial em CityBase/transporte; depois circuitos, atrações, gastronomia/restaurantes, hospedagem, orçamento e preparação.
5. Composição declarativa: reduzir páginas a carregamento, composição e encaminhamento de dados, conforme #641.
6. Validação transversal dos datasets, referências, Publication Plans, fixtures sintéticas, dependências, anti-any, builds e Playwright.
7. Baseline visual Egito/Marrocos desktop/mobile, com melhorias compartilhadas.
8. Documentação normativa, catálogo de componentes e plano de adoção.

## 7. Critérios observáveis iniciais

- Todo registro dos dois pilotos valida contra schema canônico e todas as referências resolvem.
- Não existe representação paralela para conceito compartilhado sem variante de domínio justificada.
- Tipos de domínio não importam Astro/UI; domínio não depende de CSS/HTML.
- Componentes não recebem Record<string, any> nem registros de domínio crus.
- Adaptadores têm entradas/saídas explícitas e testes unitários.
- Pages não fazem sorting/normalização semântica nem convertem dados arbitrários em view models.
- Conteúdo, proveniência, mídia, créditos/licenças e comportamento dos dois roteiros são preservados.
- Os dois roteiros passam pelos mesmos testes de contrato, inclusive fixtures de variantes legítimas.
- HTML publicado mantém ordem, acessibilidade e responsividade; melhorias visuais do Egito são permitidas e verificadas.

## 8. Fontes normativas consultadas

Referência inicial da auditoria: `bc8235daed5adc1abefd95a7053f3d33256d50d54a73b93fa4b8f1557778cbd3`. Baseline atual confirmado em 30/12/2026: `main` = `b8f7779c9e6d6e998a2493a827cbe39604893423161aaac2cbbceeef00ae3d82` (merge da PR #650). A consulta do protocolo na main atual confirmou versão 1.1; SHA do arquivo `668c97b252c40934c4a86562b3d7ee24187c30352bb4a72c888258ed0211ede5`.

- docs/Protocolo_Obrigatorio_de_Execucao_das_Skills.md — v1.1.
- docs/Arquitetura_Dados_e_Migracao_Astro.md.
- docs/Contrato_Editorial_Roteiros.md — v3.3.
- docs/Contrato_Template_Editorial_Astro.md — v2.1.
- docs/Skill_Apresentacao_Editorial_de_Roteiros.md — v6.32.
- docs/Skill_Sistema_de_Design.md — v3.6.
- packages/domain/schemas/domain/*.schema.json.
- Issues #651, #641 e #323; PR #650 integrada, consultada para confirmar o estado e a alteração de transporte local.

## 9. Limitações desta revisão

Este documento registra inventário inicial baseado em main, não conclusão da auditoria. Faltam validação automatizada de todos os datasets, inventário completo de tipos/imports, comparação campo a campo, inspeção de todas as seções das páginas, catálogo/Design Tokens, comentários e branches/PRs relacionadas, testes de paridade e inspeção visual desktop/mobile. O baseline foi atualizado para a main posterior à integração da PR #650; o inventário restante ainda precisa ser refeito/confirmado sobre esse SHA. Nenhuma migração de dados foi feita nesta fase.

## 10. Evidências adicionais verificadas na main após a PR #650

**Baseline:** `main` em `b8f7779c9e6d6e998a2493a827cbe39604893423161aaac2cbbceeef00ae3d82` (30/12/2026). A árvore contém 30 schemas em `packages/domain/schemas/domain/`, além dos schemas de manifesto, Publication Plan e estruturas comuns.

### 10.1 Dados e Publication Plans
- Manifesto Egito: `data/trips/egito/manifest.yaml`; Marrocos: `data/trips/marrocos/manifest.yaml` em JSON. Ambos declaram `schema_version: 0.1.0`. O loader comum recebe `manifestYaml` e usa parser YAML; JSON é compatível com a sintaxe YAML 1.2. A diferença de formatação/extensão não comprova divergência de contrato por si só.
- Publication Plan Egito declara `1.0.0`; Marrocos declara `0.1.0`. O schema aceita versões semânticas genéricas, sem impor uma versão única. A diferença requer decisão de versionamento e validação de compatibilidade, não normalização automática.
- Inventários declaram 51 fichas editoriais no Egito e 36 no Marrocos. Os totais não são diretamente comparáveis como defeito, pois refletem escopos e conteúdo diferentes; validar cobertura e integridade por seção/unidade.
- Transporte local estruturado em Marrocos foi integrado pela PR #650. Entretanto, `packages/domain/schemas/domain/editorial-city.schema.json` ainda permite `sections.local_transport` como array de strings. O schema mantém uma forma paralela permitida mesmo após a migração dos dados. A remoção só poderá ocorrer após busca de todos os registros e consumidores e confirmação de preservação do conteúdo.

### 10.2 Tipagem e fronteiras
- `packages/domain/src/semantic-validation.ts`: `DomainRecord` mantém index signature `[key: string]: unknown`.
- `packages/domain/src/dataset-loader.ts`: valida envelopes, mas normaliza registros a partir de `id` e `type` e os converte para `DomainRecord`; a saída não é uma união discriminada por schema.
- `packages/domain/src/publication-composition.ts`: composição consome `DomainRecord`, faz guards/coerções em runtime e contém fallback de nome de Place para o ID. Classificar cada fallback como regra semântica legítima ou mascaramento de dado inválido.
- `CityBase.astro`: props incluem `Array<Record<string, any>>`; ordenação e projeção do transporte local ocorrem dentro do componente, incluindo conversões `String(...)`. Confirma necessidade de view model e adapter explícitos.
- As páginas Astro de Egito e Marrocos ainda realizam projeções e associações de dados para circuitos/excursões/transporte, com lógica não idêntica. A matriz deverá separar lógica semântica de composição de view model e apresentação.

### 10.3 Limites desta evidência
Esta inspeção confirma pontos concretos, mas ainda não comprova que todos os registros validam, que todas as referências resolvem, nem que os dois loaders publicam cobertura equivalente. Não foram executados comandos de teste/build nesta etapa; nenhuma alteração de schema/dado foi feita.


## 11. Inventário dos schemas de domínio — cobertura estrutural

A árvore da main foi enumerada e os schemas abaixo foram inspecionados em grupos. Este inventário registra famílias e relações principais; ainda não equivale à comparação campo a campo dos registros reais.

| Família | Schemas identificados | Foco da próxima comparação |
|---|---|---|
| Agrupamentos e itinerário | `visit-group`, `route-stage`, `day-plan`, `activity`, `excursion` | Tipos de agrupamento, continuidade, sequência, base de origem, referências e exceções |
| Lugares e mobilidade | `place`, `transport-leg`, `transit-connection`, `transport-option-group`, `editorial-local-transport` | Referências Place/VisitGroup, modos, duração, custo, estado e evidências |
| Editorial de cidade e experiências | `editorial-city`, `editorial-attraction`, `editorial-food`, `editorial-restaurant`, `editorial-stay`, `editorial-region`, `editorial-content`, `food-experience`, `narrative-block` | Subject refs, conteúdo obrigatório/opcional, seções livres/fechadas e distribuição entre conceitos |
| Orçamento e sazonalidade | `trip-budget-summary`, `budget-item`, `seasonal-comparison` | Escopo de custo, moeda, totais, contingência, evidências e duração |
| Preparação e governança | `visa-requirement`, `emergency-contact`, `decision`, `evidence` | Estados, proveniência, verificação temporal, fontes e decisões |
| Mídia | `media-asset`, `media-usage` | Separação asset/uso, papel, posição, visibilidade, alt, crédito e licença |

Os schemas editoriais compartilham campos como `id`, `type`, `title`, `summary`, `subject_refs`, `media_refs` e `evidence_refs`, mas não todos os campos são obrigatórios nem os tipos de referência são iguais. `editorial-content.schema.json` usa `oneOf` para as famílias editoriais. `additionalProperties: false` é aplicado amplamente, mas `CityEditorial.sections.local_transport` continua permitindo strings, criando sobreposição semântica com `LocalTransportEditorial`.

Outros pontos a validar:
- `LocalTransportEditorial` exige opções, status, limitações e referências de evidência; o modo ainda é string livre, enquanto outros schemas usam enums fechados.
- `RegionEditorial` torna obrigatórios vários campos descritivos e de comparação; verificar se todos os registros dos dois pilotos conseguem representar ausência legítima sem conteúdo artificial.
- `NarrativeBlock` exige fontes, data de verificação, status e reconfirmação, enquanto `Evidence` usa estrutura própria de claim/source/status. Verificar se os vínculos e responsabilidades estão coerentes.
- `MediaAsset` guarda crédito/licença/source URI e `MediaUsage` guarda papel/posição/alt/visibilidade; a auditoria dos registros deve garantir que a projeção não perca os metadados.
- `TripManifest` e `PublicationPlan` aceitam versões semânticas por padrão, sem política explícita de compatibilidade/precedência entre versões.

### Limitação
Os 30 schemas de domínio foram enumerados e os principais contratos estruturais foram inspecionados, mas ainda faltam extração sistemática de todos os campos/enums/required/refs para a matriz, validação dos registros completos e comparação com os tipos TypeScript. Não se considera o inventário de conformidade concluído.


## 12. Extração sistemática dos 30 schemas e rastreamento de tipos

### 12.1 Cobertura estrutural concluída nesta etapa

Os 30 arquivos em `packages/domain/schemas/domain/` foram enumerados e tiveram `required` e propriedades de primeiro nível extraídos. A extração também registrou enums explícitos e referências diretas em propriedades/itens de arrays quando presentes. Isso fecha a cobertura de primeiro nível dos schemas, mas não a auditoria recursiva de todos os sub-schemas, condicionais, `oneOf/anyOf`, limites numéricos e formatos.

Famílias e campos obrigatórios observados:

| Família | Schemas | Campos obrigatórios de destaque |
|---|---|---|
| Itinerário | Activity, DayPlan, Excursion, RouteStage, VisitGroup | `activity_type`; `day_number/entries`; `departure_base/destinations/transport_mode`; `sequence/from/to`; `group_type/title/places` |
| Lugares e mobilidade | Place, TransportLeg, TransitConnection, TransportOptionGroup | `name/place_type`; `mode/from/to`; `place/arrival_leg/departure_leg`; `kind/origin/destination/comparison_date/evidence_refs/options` |
| Editorial | AttractionEditorial, CityEditorial, FoodEditorial, LocalTransportEditorial, RegionEditorial, RestaurantEditorial, StayEditorial | Cidade exige `about`; transporte local exige `options/evidence_refs`; região exige `area/profile/summary/role/access/convenience/tradeoff/evidence_refs`; as demais famílias exigem identidade, título e referências de assunto |
| Entidades e experiências | Restaurant, Stay, FoodExperience | Restaurante exige `name/place`; hospedagem exige `name/place/stay_type`; experiência alimentar exige `name/category` |
| Orçamento | BudgetItem, TripBudgetSummary | Item exige intervalo de valores, moeda, escopo e certeza; resumo exige grupo, duração, moeda-base, status, contingência e referências de itens |
| Governança/preparação | Decision, EmergencyContact, Evidence, NarrativeBlock, VisaRequirement | Decisão exige assunto/decisão/data; contato exige serviço/canais/jurisdição; evidência exige claim/status/sources; narrativa exige kind/guidance/sources/verificação; visto exige destino/nacionalidade/estado/tipo/finalidade/evidências/verificação |
| Mídia e sazonalidade | MediaAsset, MediaUsage, SeasonalComparison | Asset exige URI/tipo de mídia; uso exige asset/role; comparação exige escopo/períodos/decisão/limitações/reconfirmação |

Os enums fechados confirmam vocabulários úteis para tipos discriminados, por exemplo: `VisitGroup.group_type`, `TransportLeg.mode`, `Excursion.transport_mode`, `Place.place_type`, estados de publicação/reserva, classificações editoriais, visibilidade e status de evidência. Não se deve, porém, fechar automaticamente campos que o schema ainda define como texto livre sem primeiro comparar todos os registros e usos.

### 12.2 Tipos TypeScript e fronteira real

A inspeção de `packages/domain/src/semantic-validation.ts` confirma:
- `DomainRecord` estende `IndexedRecord` e declara `[key: string]: unknown`.
- `DomainDataset.records` e `sharedRecords` são coleções de `DomainRecord`, não uma união discriminada por `type`.
- `TripManifest` tem interface própria, mas a fronteira de registros não preserva no tipo estático a especificidade validada por schema.

A inspeção de `packages/domain/src/dataset-loader.ts` confirma:
- Envelopes e registros passam por validação de schema.
- A normalização exige `id` e `type`, injeta `scope` e retorna `DomainRecord`.
- A validação de runtime, portanto, não resulta em tipos específicos de registro disponíveis aos consumidores TypeScript.

A inspeção de `packages/domain/src/publication-composition.ts` confirma:
- A composição recebe `DomainDataset` genérico.
- Vários campos são lidos por guards (`asString`, `asNumber`, `asReference`) e filtros em runtime.
- `toPlace` substitui nome ausente pelo ID; a legitimidade desse fallback precisa ser confrontada com o schema e os dados, pois pode mascarar registro inválido.
- `PublicationDocument` tipa parte da saída, mas mantém `budgetItems`, `budgetSummary`, `editorialItems` e listas relacionadas como `DomainRecord`.

O `semantic-adapter.ts` também define `SemanticAdapterPlan.manifest` como `Record<string, unknown>`, e envelopes com arrays de `Record<string, unknown>`. É um contrato de fronteira/transformação, não prova de que a saída do loader seja fortemente tipada. A existência de mapa `schemaByType` no adapter confirma associação manual entre discriminadores e schemas; é necessário testar sincronização para evitar drift.

### 12.3 Matriz de divergências arquiteturais confirmadas

| Conceito/fronteira | Egito | Marrocos | Contrato/consumidor | Divergência e impacto | Tratamento |
|---|---|---|---|---|---|
| Registros de domínio | Validado e normalizado como DomainRecord | Mesmo caminho | Schemas + dataset-loader + semantic-validation | Tipos estáticos genéricos após validação; consumidores precisam de guards e coerções | Criar união discriminada derivada/validada dos schemas e testar correspondência |
| Transporte local | LocalTransportEditorial | LocalTransportEditorial após PR #650 | editorial-local-transport + CityBase + TransportComparison | Representação de dados agora alinhada; adapter ainda está embutido em CityBase | Extrair mapper/view model e tipar componente |
| Cidade editorial | CityEditorial | CityEditorial | editorial-city + EditorialSections | Schema exige about, mas distribuição interna de sections/conteúdo pode variar; falta comparação integral dos registros | Classificar diferenças de conteúdo versus duplicação de propriedade |
| Região | RegionEditorial | RegionEditorial | editorial-region + RegionSection | Schema exige diversos campos de avaliação; view model Region em CityBase repete parte do contrato e usa campos opcionais adicionais | Definir adapter e confirmar semântica dos campos |
| Orçamento | BudgetItem/TripBudgetSummary | Mesmas famílias | schemas + publication-composition + componentes | Saída pública mantém DomainRecord em itens e resumo | Criar modelos de publicação específicos, preservando referências e certeza |
| Mídia | MediaAsset + MediaUsage | Mesmas famílias | schemas + composePublicationDocument | PublicationMedia preserva URI, alt, caption, credit, license e source_uri; demais consumidores precisam ser rastreados | Testar integridade de metadados em todos os adapters |
| Loader | egypt.ts lê agregados específicos e editorial Markdown | morocco.ts usa mesmas funções com conjunto de agregados distinto | loadTripDataset + composePublicationDocument | Sequência compartilhada, configuração por destino e descoberta editorial repetidas nos dois arquivos | Extrair configuração declarativa apenas após confirmar diferenças legítimas |
| Apresentação CityBase | Componente compartilhado | Componente compartilhado | CityBase.astro | Recebe arrays genéricos e faz seleção/ordenação/projeção local | View models explícitos e adapter testado fora do componente |

### 12.4 Critérios para a próxima fase

1. Extrair recursivamente os contratos referenciados pelos 30 schemas, incluindo condicionais, enums aninhados, formatos e restrições.
2. Comparar todos os registros Egito/Marrocos por tipo e propriedade, sem presumir equivalência apenas pelo nome do schema.
3. Validar Publication Plan: unidades selecionadas, exclusões, pendências, cobertura, referências e ordem.
4. Mapear cada campo de domínio até os consumidores e registrar perdas/coerções/fallbacks.
5. Definir a estratégia de tipos (geração ou equivalência testada) e só então propor a vertical slice CityBase/transporte.
6. Não remover `CityEditorial.sections.local_transport` nem alterar enums/required antes da busca completa de consumidores e registros.

### Limitações atualizadas

A cobertura de extração de propriedades de primeiro nível dos 30 schemas foi concluída. Não foram executados testes/builds nem validação integral dos datasets nesta etapa. A comparação registro a registro, a integridade referencial completa, a matriz de consumidores e a inspeção visual continuam pendentes; a auditoria permanece aberta.


## 13. Mecanismo de aplicação dos contratos — proposta de enforcement

**Objetivo:** fazer com que contratos de domínio, publicação e apresentação sejam verificáveis automaticamente e que violações críticas impeçam a integração. Documentação e revisão humana continuam necessárias, mas deixam de ser o único mecanismo de proteção.

### 13.1 O que já existe e o que ainda não garante

- `.github/workflows/skills-governance.yml` publica o check **Required Skills evidence** e verifica se o corpo da PR contém as seções e evidências exigidas pelo protocolo. Esse workflow fiscaliza a documentação da PR; não valida schemas, dados, tipos TypeScript, view models ou componentes.
- `packages/domain/package.json` já expõe `typecheck` e `test`. É uma base para checks de domínio, mas a existência dos scripts não prova que a CI os execute em todos os caminhos de alteração.
- `apps/astro-preview/package.json` expõe `check`, `build`, `test:e2e` e `test`; o script `test` encadeia check, build e Playwright. A estratégia E2E normativa exige, porém, casos independentes por domínio.
- `apps/astro-preview/tests/egypt-preview.spec.ts` começa com um teste amplo que concentra verificações de vários domínios. `morocco-preview.spec.ts` já contém casos separados para diferentes comportamentos. A cobertura atual precisa ser reorganizada de acordo com a Skill E2E; não se deve usar o teste monolítico como gate suficiente.
- `CityBase.astro` ainda recebe coleções `Record<string, any>`, seleciona e ordena transporte local e cria objetos de opção dentro do componente. Typecheck isolado não impede esse acoplamento enquanto os contratos de entrada continuarem permissivos.

### 13.2 Gates automáticos propostos

| Gate | Verificação obrigatória | Falha que deve bloquear |
|---|---|---|
| Schema e dados | Validar todos os manifestos, envelopes e registros dos roteiros ativos contra schemas; rejeitar propriedades inválidas e discriminadores desconhecidos | Registro inválido, tipo sem schema, envelope inválido |
| Integridade referencial | Resolver todas as referências tipadas por `scope + type + id`; detectar ausentes, ambíguas, incompatíveis e duplicadas | Referência quebrada ou ID duplicado |
| Publication Plan | Validar cada unidade, família editorial, status, visibilidade, exclusão justificada, cobertura e ausência de referências duplicadas | Unidade migrada sem registro, tipo divergente ou inventário inconsistente |
| Schema ↔ TypeScript | Gerar tipos a partir dos schemas ou executar teste de equivalência que detecte drift; validar que todo discriminador possui schema e tipo correspondente | Schema sem tipo, tipo sem schema ou união discriminada incompleta |
| Fronteira de domínio | Typecheck + regras estáticas para impedir `any`, `Record<string, any>`, imports de UI e coerções genéricas nas camadas protegidas | Escape de tipo ou dependência proibida |
| Adapters | Testes unitários para cada mapper domínio → view model, incluindo campos opcionais, estados, referências, mídia, créditos/licenças e ausência explícita | Perda de campo, fallback silencioso ou projeção inválida |
| Componentes | Props estritas, sem registros crus; testes de contrato para variantes, estados vazios, acessibilidade e responsividade | API permissiva ou comportamento divergente |
| E2E | Casos independentes por domínio e roteiro; falha em um domínio não pode suprimir os demais | Regressão funcional, semântica ou de navegação |
| Build e formatação | Typecheck, lint/formatação, build Astro e testes aplicáveis ao conjunto afetado | Erro de compilação, formatação ou build |

Os checks devem ser incrementais por dependência e por caminho alterado, mas o conjunto completo de contratos dos roteiros ativos deve ter uma execução integral periódica e antes de mudanças estruturais de domínio. Otimização de CI não pode permitir que um arquivo de dados seja alterado sem executar seu validador correspondente.

### 13.3 Como impedir merge no GitHub

1. Dar nomes estáveis aos jobs/checks críticos, por exemplo `Domain schemas and references`, `Domain type contracts`, `Publication coverage`, `Astro component contracts`, `Astro E2E` e `Required Skills evidence`.
2. Configurar ruleset ou proteção da branch `main` para exigir PR e todos os checks aplicáveis. Checks de domínio e governança não devem ser opcionais quando os respectivos arquivos forem alterados.
3. Exigir resolução de conversas e aprovações conforme a política de revisão do repositório; mudanças em schemas, Skills e contratos devem ter revisão de responsáveis pelo domínio.
4. Restringir bypass administrativo e force-push conforme a política adotada pelo projeto. Se houver bypass de emergência, exigir registro e revisão posterior.
5. Verificar na configuração efetiva do GitHub que os nomes dos checks estão selecionados como obrigatórios. A existência do workflow ou um check vermelho, isoladamente, não prova que a branch esteja protegida.

**Limitação de evidência:** nesta etapa foi inspecionado o workflow de governança, mas não foi possível confirmar a configuração efetiva de rulesets/proteção da branch `main`. Portanto, não se afirma que os checks atuais bloqueiem merge.

### 13.4 Política para evitar contratos decorativos

- Cada regra normativa deve apontar para pelo menos um teste/check executável ou ser explicitamente classificada como revisão humana.
- Cada check deve apontar para a regra, schema ou contrato que fiscaliza.
- Os checks devem falhar com mensagens que identifiquem arquivo, registro, propriedade e regra violada.
- Não permitir `skip`, `continue-on-error`, tolerância genérica ou redução de expectativa para contornar violação de contrato.
- Exceções temporárias precisam de identificador, justificativa, responsável e critério de remoção; não podem ocultar dados inválidos nem converter ausência obrigatória em fallback.
- Testes sintéticos devem cobrir variantes legítimas e casos inválidos. Não basta validar somente os dois datasets atuais, pois eles não exercitam todos os ramos dos schemas.
- Mudanças em schemas, tipos, adapters e consumidores devem ser integradas com seus testes e documentação na mesma PR, conforme o Protocolo.

### 13.5 Implantação em etapas

1. **Baseline sem bloqueio novo:** medir falhas reais nos dois pilotos e classificar defeitos, exceções legítimas e testes obsoletos. Não apagar nem corrigir conteúdo automaticamente.
2. **Checks informativos:** publicar resultados e inventário de violações sem alterar ainda a política de merge.
3. **Correção dos contratos:** implementar união discriminada, adapters tipados e testes de sincronização schema ↔ TypeScript; dividir testes E2E por domínio.
4. **Enforcement:** tornar os checks estáveis obrigatórios no ruleset da main, após demonstrar que executam corretamente e cobrem os caminhos relevantes.
5. **Prevenção de regressão:** manter fixtures positivas/negativas, cobertura de todos os tipos, validação integral dos roteiros ativos e auditoria periódica de exceções.

A ativação do bloqueio deve ocorrer depois de estabilizar os checks, mas não pode ser esquecida como tarefa futura indefinida. A entrega da arquitetura deve incluir a configuração e a evidência do ruleset, ou registrar explicitamente esse item como bloqueio administrativo ainda pendente.

### 13.6 Evidências adicionais observadas nesta etapa

- Os dois loaders usam `loadTripDataset` e `composePublicationDocument`, mas repetem configuração e sequência de execução em `apps/astro-preview/src/lib/egypt.ts` e `morocco.ts`. A extração de infraestrutura comum deve manter as listas de agregados específicas como configuração declarativa.
- `validateReferences` compara `scope`, `id` e `type`, e `validateDomain` percorre referências aninhadas nos registros. Isso fornece uma base de integridade referencial, mas ainda precisa ser executado contra os dois datasets completos e complementado com testes de cobertura/erros.
- `validatePublicationPlan` já verifica referências, tipo de seção, IDs/sequências e status de unidades. Ainda é necessário testar explicitamente a cobertura integral do inventário e garantir que o resultado seja gate de CI.
- O teste amplo de Egito e os testes mais segmentados de Marrocos não cumprem de forma uniforme a estratégia E2E normativa. A refatoração deverá preservar todas as expectativas válidas e provar independência entre domínios.

### Limitações desta etapa

A proposta de enforcement foi documentada, mas não implementada. Não foram alterados workflows, rulesets, schemas, tipos, dados ou testes. Não foram executados typecheck, testes de domínio, build ou Playwright. A validação registro a registro e a confirmação da proteção efetiva da branch permanecem pendentes.


## 14. Reconciliação dos inventários dos Publication Plans — Egito × Marrocos

**Baseline dos dados:** `main` em `b8f7779c9e6d6e998a2493a827cbe39604893423161aaac2cbbceeef00ae3d82`. Os dois Publication Plans e o teste E2E de Marrocos foram relidos diretamente dessa referência.

### 14.1 Contagem por unidade publicada

A contagem foi feita sobre as unidades efetivas de `sections[].units[]`, e não somando ocorrências de tipos em todos os arquivos agregados (os agregados repetem referências e podem conter registros usados em mais de um contexto).

| Tipo de unidade | Egito | Marrocos |
|---|---:|---:|
| CityEditorial | 3 | 4 |
| AttractionEditorial | 13 | 25 |
| FoodEditorial | 6 | 2 |
| RestaurantEditorial | 3 | 1 |
| RegionEditorial | 13 | 4 |
| StayEditorial | 10 | 0 |
| LocalTransportEditorial | 3 | 4 |
| NarrativeBlock | 3 | 3 |
| **Total de unidades públicas** | **54** | **43** |

### 14.2 Reconciliação com os totais declarados

- **Egito:** o `inventory_note` declara 51 fichas tipadas (3 cidades, 13 atrações, 6 experiências gastronômicas, 3 restaurantes, 13 regiões, 10 hospedagens e 3 comparativos de transporte local). A soma confere em 51. O Publication Plan contém ainda 3 unidades `NarrativeBlock`, totalizando 54 unidades públicas. As 54 unidades estão com status `migrated` e visibilidade `public`.
- **Marrocos:** o `inventory_note` declara 36 fichas editoriais públicas. Esse subtotal corresponde a 4 cidades + 25 atrações + 2 fichas de gastronomia + 1 restaurante + 4 regiões. O plano contém adicionalmente 4 unidades `LocalTransportEditorial` e 3 `NarrativeBlock`, totalizando 43 unidades. O teste `apps/astro-preview/tests/morocco-preview.spec.ts` espera explicitamente “43 unidades públicas previstas” e “0 pendentes”. As 43 unidades do plano estão com status `migrated`.

**Conclusão:** a diferença entre “36 fichas” e “43 unidades” em Marrocos não é, por si só, uma divergência de cobertura: os totais medem subconjuntos diferentes. Do mesmo modo, os 51 registros tipados do Egito não incluem os três NarrativeBlock. A contagem reconciliada elimina a suspeita inicial de inconsistência numérica, mas não prova que cada referência resolva nem que cada registro passe pelo schema.

### 14.3 Consequências para o contrato de publicação

1. O campo `inventory_note` é texto livre e usa subtotais com escopos distintos entre os pilotos. Não deve ser usado como fonte computável de cobertura.
2. A cobertura deve ser calculada a partir de `sections[].units[]`, classificando explicitamente unidades editoriais, transporte local e narrativa; o teste E2E deve comparar a cobertura publicada com esse resultado, não com um número hardcoded independente.
3. A validação deve verificar, além de status/visibilidade, a resolução única da referência `scope + type + id`, a compatibilidade do tipo referenciado e a preservação da ordem/sequência.
4. Os Publication Plans usam convenções de apresentação diferentes (Egito com títulos em YAML e Marrocos em JSON; ambos passam pelo parser YAML conforme a fronteira observada). Essa diferença de serialização não deve ser confundida com diferença semântica.

### 14.4 Evidências e limites

- `data/trips/egito/publication.yaml` — blob SHA `82ecbfb4fd84d7764e2b6656fce8d52aadcddf1469dad9b5f4782ecc131a1eb6`.
- `data/trips/marrocos/publication.yaml` — blob SHA `59485a020739d198b9f742dcd8795b7f98ec06b4026369bd04f32bdb010bda5f`.
- `apps/astro-preview/tests/morocco-preview.spec.ts` — blob SHA `d8385201a92df33b625d6905cb1c2d12e2b6d0793600f2b1977ea42c8da76826`.
- `packages/domain/src/publication-plan.ts` — blob SHA `9815d04e777173d4c6ade8364653463fadf77eb0f97a3d1b029d79672b3cb7b7`. A validação atual expõe contadores de unidades públicas migradas/pendentes/excluídas/internas, mas seus resultados ainda precisam ser executados contra ambos os datasets completos e usados como gate.
- A leitura de `packages/domain/src/references.ts` confirma que a função de resolução detecta referência ausente, ambígua e incompatibilidade de tipo; não foi executada nesta etapa contra o conjunto integral.

Nenhum dado foi alterado. Não foram executados testes, typecheck, build ou Playwright. Esta reconciliação é uma verificação estática de contagens e do teste E2E, não uma validação de integridade referencial.


## 15. Validação executável de referências e Publication Plans — Egito × Marrocos

**Baseline de código e dados:** branch `architecture/domain-presentation-audit`, partindo da main `b8f7779c9e6d6e998a2493a827cbe39604893423161aaac2cbbceeef00ae3d82`. Esta seção complementa e atualiza as limitações registradas nas seções 13.6 e 14.4.

### 15.1 Integridade referencial

O loader `loadTripDataset` chama `validateDomain`, que percorre referências tipadas no manifesto e nos registros dos dois escopos e delega a resolução a `validateReferences`. A suíte de integração foi reforçada para verificar explicitamente, em cada dataset, ausência de ocorrências dos códigos:

- `missing-reference`;
- `ambiguous-reference`;
- `type-mismatch`.

A asserção é executada sobre o resultado completo do loader, que agrega os catálogos compartilhados, agregados da viagem e frontmatter dos arquivos editoriais Markdown. As demais regras blocking do domínio também continuam exigindo resultado vazio.

### 15.2 Publication Plans

Os testes agora chamam diretamente `validatePublicationPlan` para os dois planos, além de verificar a composição final. Critérios observáveis:

| Critério | Egito | Marrocos |
|---|---:|---:|
| Unidades públicas | 54 | 43 |
| Unidades migradas | 54 | 43 |
| Pendentes | 0 | 0 |
| Excluídas | 0 | 0 |
| Internas | 0 | 0 |
| Issues semânticas | 0 | 0 |
| Itens editoriais compostos | 54 | 43 |

A validação também fiscaliza IDs e sequências duplicados, referências repetidas/não resolvidas, incompatibilidade entre tipo de seção e registro, unidades migradas sem referência, inventário completo com unidades pendentes e registros editoriais não listados.

### 15.3 Evidência de execução

- Teste alterado: `packages/domain/tests/structured-trip-data.test.ts`.
- Funções verificadas: `loadTripDataset`, `validateDomain` / `validateReferences`, `parsePublicationPlan`, `validatePublicationPlan` e `composePublicationDocument`.
- Os resultados do workflow `PoC domain validation` no commit `8665e6c7f6eb69ef6911b275c56e797cdac3e15f900e06b2a88324fed80e10d1` foram aprovados; typecheck e Vitest passaram nesse baseline.
- As novas asserções de integridade referencial e cobertura integral ainda precisam ser executadas no novo head desta atualização. Não antecipar resultado de CI.

### 15.4 Limitações remanescentes

Esta execução comprova a integridade referencial segundo o conjunto de campos que `validateDomain` reconhece como referências tipadas e a cobertura semântica segundo as regras atuais de `validatePublicationPlan`. Não comprova equivalência completa entre JSON Schemas e tipos TypeScript, nem que todos os tipos de referência possíveis estejam declarados corretamente nos schemas. A auditoria de matriz schema × tipo × consumidor, a validação de todos os ramos com fixtures positivas/negativas e a confirmação da proteção efetiva da branch permanecem pendentes.


## 16. Matriz schema × TypeScript × consumidores — inventário estrutural

**Referência de código:** branch `architecture/domain-presentation-audit`, head `c4dd7d5a19a62d911b4285e62f5b456e6e53286f80bf1518ee033dcf0ed8d827`. A branch `main` foi consultada novamente e permanece em `b8f7779c9e6d6e998a2493a827cbe39604893423161aaac2cbbceeef00ae3d82`.

### 16.1 Resultado do inventário

Foram inventariados os 30 arquivos de `packages/domain/schemas/domain/`. O resultado distingue o schema editorial agregador dos schemas de registros. A coluna TypeScript descreve o contrato canônico disponível na fronteira do loader, não apenas interfaces de projeção de publicação.

| Schema | Campos obrigatórios principais | Enum/vocabulário explícito | Representação TypeScript canônica no loader |
|---|---|---|---|
| activity | id, type, title, activity_type | activity_type, certainty | DomainRecord genérico |
| budget-item | id, type, label, amount_min, amount_max, currency, cost_scope, certainty | cost_scope, certainty, booking_status | DomainRecord genérico |
| day-plan | id, type, day_number, entries | kind | DomainRecord genérico; projeção PublicationDayPlan posterior |
| decision | id, type, subject, decision, decided_at | status | DomainRecord genérico |
| editorial-attraction | id, type, title, subject_refs | classification | DomainRecord genérico |
| editorial-city | id, type, title, subject_refs, about | — | DomainRecord genérico |
| editorial-content | schema de composição com oneOf | discriminador por tipo | Não é registro; não requer interface de entidade |
| editorial-food | id, type, title, subject_refs | — | DomainRecord genérico |
| editorial-local-transport | id, type, title, subject_refs, options, evidence_refs | vocabulário interno de options | DomainRecord genérico |
| editorial-region | id, type, title, subject_refs, area, profile, summary, role, access, convenience, tradeoff, evidence_refs | role | DomainRecord genérico |
| editorial-restaurant | id, type, title, subject_refs | classification | DomainRecord genérico |
| editorial-stay | id, type, title, subject_refs | classification | DomainRecord genérico |
| emergency-contact | id, type, service_type, name, contact_kind, channels, jurisdiction | service_type, contact_kind | DomainRecord genérico |
| evidence | id, type, claim, status, sources | status, certainty | DomainRecord genérico |
| excursion | id, type, title, departure_base, destinations, transport_mode | transport_mode, exception_code, certainty | DomainRecord genérico; projeção parcial PublicationExcursionEntry |
| food-experience | id, type, name, category | meal_period, category | DomainRecord genérico |
| media-asset | id, type, uri, media_type | media_type | DomainRecord genérico |
| media-usage | id, type, asset, role | role, visibility | DomainRecord genérico; projeção PublicationMedia agrega dados do asset |
| narrative-block | id, type, kind, title, guidance, sources, verification_date, source_status, reconfirmation | kind, safety_level, source_status | DomainRecord genérico |
| place | id, type, name, place_type | place_type | DomainRecord genérico; projeção PublicationPlace |
| restaurant | id, type, name, place | price_level, certainty | DomainRecord genérico |
| route-stage | id, type, sequence, from, to | — | DomainRecord genérico; projeção PublicationRouteStage |
| seasonal-comparison | id, type, title, comparison_scope, periods, decision, limitations, reconfirmation | estruturas internas | DomainRecord genérico |
| stay | id, type, name, place, stay_type | stay_type, certainty, priority | DomainRecord genérico |
| transit-connection | id, type, place, arrival_leg, departure_leg | — | DomainRecord genérico |
| transport-leg | id, type, mode, from, to | mode, duration_scope, certainty, distance_basis, booking_status | DomainRecord genérico; projeção parcial PublicationTransportEntry |
| transport-option-group | id, type, kind, origin, destination, comparison_date, evidence_refs, options | kind, direction | DomainRecord genérico |
| trip-budget-summary | id, type, party_size, duration_days, duration_nights, base_currency, status, contingency_percent, included_item_refs, optional_item_refs, missing_categories | status | DomainRecord genérico |
| visa-requirement | id, type, destination, nationality, requirement_state, visa_type, purpose, entry_count, application, evidence_refs, verification_date, reconfirmation | requirement_state, visa_type, entry_count | DomainRecord genérico |
| visit-group | id, type, group_type, title, places | group_type, exception_justification, status_state | DomainRecord genérico; projeção PublicationVisitGroup |

### 16.2 Interpretação correta da matriz

1. **Não existe uma união discriminada canônica dos registros.** `DomainRecord` é a representação comum aceita pelo loader e pela validação semântica. A presença de JSON Schemas estritos não transforma essa interface em tipos TypeScript equivalentes.
2. **Há tipos de saída, mas eles não fecham a lacuna da entrada.** `publication-composition.ts` define projeções específicas para Place, VisitGroup, RouteStage, DayPlan e entradas de dia; outras coleções continuam como `DomainRecord[]`, inclusive editorial e orçamento. As projeções são parciais e não substituem tipos canônicos por schema.
3. **Há uma união discriminada local para entradas do dia.** `PublicationDayEntry` distingue activity, transport e excursion. Ela é um modelo de publicação derivado, não uma união completa dos 29 tipos de registros.
4. **A enumeração editorial de `EditorialRecordType` em `publication-plan.ts` restringe famílias publicáveis, mas não descreve suas propriedades.** Não deve ser contabilizada como sincronização schema ↔ TypeScript.
5. **O adapter semântico mantém um mapa manual type → schema e trabalha com envelopes/manifests genéricos.** Esse mapa pode divergir dos schemas disponíveis se não houver teste que percorra todos os tipos e prove correspondência bidirecional.

### 16.3 Consumidores e pontos de perda de tipo

| Camada/arquivo | Entrada observada | Responsabilidade atual | Risco contratual |
|---|---|---|---|
| `dataset-loader.ts` | YAML/Markdown como dados não confiáveis | valida envelopes e normaliza registros | converte para DomainRecord genérico após a validação |
| `semantic-validation.ts` | DomainDataset / DomainRecord | valida referências e invariantes por type/guards | index signature e coerções permitem campos sem contrato estático |
| `publication-composition.ts` | DomainDataset / DomainRecord | resolve referências e constrói PublicationDocument | mantém editorial e orçamento genéricos; usa helpers de coerção e fallback de nome para ID em Place |
| `semantic-adapter.ts` | plano/envelopes genéricos | mapeia origem híbrida para registros e valida schemas | mapa manual de schemas e Record<string, unknown> |
| `apps/astro-preview/src/lib/egypt.ts` e `morocco.ts` | PublicationDocument + dataset | carrega e compõe cada viagem | duplicação da infraestrutura de carregamento; devolve domainRecords genéricos |
| `CityBase.astro` | `Array<Record<string, any>>` para editorial, domínio, mídia e orçamento | seleciona famílias, filtra transporte local, ordena status e projeta opções | componente executa semântica e coerção; não recebe view models estritos |

### 16.4 Critérios para a próxima etapa

- Criar uma matriz de tipos discriminados para todos os schemas que representam registros; excluir explicitamente `editorial-content.schema.json`, que é um schema agregador.
- Derivar ou testar sincronização entre `type` do schema, discriminador TypeScript, campos obrigatórios, enums e referências. A matriz deve falhar quando um schema for adicionado/removido sem correspondência.
- Manter o loader como fronteira de validação de `unknown`, mas fazê-lo retornar uma união discriminada validada, sem cast genérico como representação final.
- Refatorar validação semântica e composição para consumir tipos específicos; guards devem estreitar tipos, não substituir a validação de schema.
- Criar adapters explícitos de domínio para view models; preservar proveniência, evidências, créditos/licenças e estados de ausência.
- Retirar seleção por `type`, ordenação semântica e coerções de `CityBase.astro`; essas operações devem ocorrer antes da apresentação.
- Não iniciar migração dos registros nem remover campos/legados nesta etapa. Primeiro adicionar contratos, fixtures positivas/negativas e validar equivalência sem alterar os dados existentes.

### 16.5 Evidências e limites

Arquivos inspecionados diretamente: os 30 schemas em `packages/domain/schemas/domain/`; `semantic-validation.ts`; `dataset-loader.ts`; `publication-composition.ts`; `semantic-adapter.ts`; `publication-plan.ts`; `apps/astro-preview/src/lib/egypt.ts`; `apps/astro-preview/src/lib/morocco.ts`; `apps/astro-preview/src/components/CityBase/CityBase.astro`.

Esta é uma matriz estrutural do contrato disponível e dos pontos de consumo identificados. Ainda não é uma matriz campo a campo de todos os schemas: propriedades aninhadas, required de subobjetos, limites numéricos, padrões, condicionais, referências e enums aninhados precisam de extração automatizada. A busca completa de consumidores por propriedade e a comparação dos adapters de todas as famílias editoriais também permanecem pendentes. Nenhum schema, tipo, registro editorial ou componente foi alterado nesta etapa.


## 17. Matriz de propriedades, estruturas aninhadas e referências

**Escopo desta rodada:** leitura dos 29 schemas que representam registros e do schema agregador editorial; inspeção dos schemas comuns de ID/referência, validação semântica e testes de integração. A matriz abaixo complementa a seção 16 e registra restrições efetivamente presentes no JSON Schema. Não equivale ainda à equivalência executável com tipos TypeScript.

### 17.1 Contrato comum de identidade e referência

- `common/id.schema.json`: string com padrão de identificador namespaced `namespace:type:identifier`.
- `common/reference.schema.json`: objeto fechado (`additionalProperties: false`) com `scope` (`shared | trip`), `type` (string não vazia) e `id` (ID namespaced).
- O campo `type` de uma referência comum é string livre no schema comum. Schemas de propriedades específicas às vezes o restringem com `const` ou enum; outros aceitam a referência genérica e dependem da validação semântica.
- `TypedReference.type` também é string, não união discriminada. `validateReferences` localiza candidatos por `scope + id` e só depois compara `type`; isso detecta incompatibilidade, mas não fornece ao compilador um tipo de destino específico.
- A coleta recursiva de referências em `semantic-validation.ts` reconhece qualquer objeto com propriedades `scope`, `type` e `id`. A validade estrutural desses objetos depende da validação Ajv anterior; a coleta semântica não substitui o schema.

### 17.2 Propriedades aninhadas e restrições relevantes por família

| Família | Estruturas aninhadas/restrições efetivas | Consequência para tipos e adapters |
|---|---|---|
| Activity / DayPlan | Activity tem `activity_type` enum, modos de mobilidade, horários locais, duração inteira não negativa e `crosses_midnight`. DayPlan exige entradas ordenadas; cada entrada tem sequência positiva e `item_ref` com `oneOf` para Activity, TransportLeg ou Excursion; janelas usam formato time. | Criar união discriminada para `item_ref`; não representar entradas como objeto genérico. Testar relação entre `crosses_midnight`, datas e fusos sem apagar campos legados antes da decisão. |
| BudgetItem / TripBudgetSummary | Valores não negativos, moedas, cost_scope, quantidades, categorias textuais e referências de evidência. Resumo inclui contagens, contingência 0–100, referências incluídas/opcionais e taxas com origem, destino, valor, timestamp e Evidence. | Valores monetários precisam de tipos próprios e distinção de escopo; validar moedas/taxas e garantir que referências de orçamento não sejam confundidas com totais calculados. |
| Decision / Evidence | Datas ISO date/date-time; Evidence tem status, certainty, validade, reconfirmação e fontes URI. | Separar status de evidência de certainty e modelar temporalidade como tipos semânticos, sem inferir confirmação a partir de status isolado. |
| Editorial* | Famílias têm seções específicas, referências a mídia/evidência e classificação própria. Attraction inclui duração mínima/máxima/unidade/escopo; Region exige role e campos de comparação; LocalTransport tem opções aninhadas; NarrativeBlock exige fontes, data, estado e reconfirmação. | Não usar uma única interface editorial com todos os campos opcionais. Criar união por discriminador e tipos específicos de sections/options; preservar evidências e referências de mídia. |
| Excursion / VisitGroup / RouteStage | Referências Place e VisitGroup; group_type e transport_mode fechados; F04 aparece como enum; etapas têm sequência e alocação de pernoites por data. | Criar tipos específicos de referências e de exceção. O campo `VisitGroup.exception_justification` está atualmente modelado como enum F04, enquanto Excursion separa `exception_code` enum e `exception_justification` string; confirmar semântica antes de harmonizar. |
| FoodExperience / Restaurant / Stay | Ingredientes/alergênicos e períodos de refeição; restaurante com preço, especialidades, meios de pagamento e Place; hospedagem com datas, preço, moeda, prioridade e Place. | Tipar categorias e referências de localização; não misturar entidades operacionais com conteúdo editorial que as referencia. |
| MediaAsset / MediaUsage | URI, tipo MIME, crédito, licença, origem; uso aponta para asset e pode apontar para subject, com role, posição e visibilidade. | Adapter de mídia precisa preservar proveniência, crédito, licença, alt, posição, subject e visibilidade; ausência não pode ser preenchida por fallback inventado. |
| TransportLeg / TransportOptionGroup | TransportLeg inclui datas/horas, duração por escopo, custo com amount/currency/scope, distância, paradas intermediárias, status de reserva, checklist e evidências. Grupo de opções tem opções aninhadas com duração segment/porta-a-porta/jornada, custo, conforto, frequência, risco, evidências e seções de apoio. | Distinguir duração, custo e estado de reserva por contrato. Não reduzir opções a um único texto de duração/custo no adapter. |
| VisaRequirement / EmergencyContact | Visto inclui nacionalidade, estado, modalidade de aplicação, custo, prazo, validade, documentos e regras de conexão aninhadas. Contato inclui canais, jurisdição, disponibilidade, idiomas e fontes. | Tipos discriminados para estado de requisito, modalidade, canal e disponibilidade; fontes verificáveis e datas devem chegar à apresentação sem perda. |
| Place / SeasonalComparison | Place inclui coordenadas limitadas a latitude −90..90 e longitude −180..180. Comparação sazonal exige escopo, períodos, critérios, decisão, limitações e reconfirmação; duração máxima de 30 dias. | Tipar coordenadas e período/critério; respeitar o limite de duração como invariante de domínio, além do schema. |

### 17.3 Pontos de atenção identificados — sem alteração automática

1. **Referência comum pouco restritiva:** `reference.schema.json` permite qualquer string não vazia em `type`. A restrição real depende do campo consumidor e da validação semântica. Avaliar catálogo de tipos gerado a partir dos schemas, sem duplicar manualmente uma lista.
2. **Polimorfismo explícito apenas em pontos específicos:** DayPlan.entries.item_ref usa `oneOf`; o modelo TS ainda não possui a união correspondente no registro canônico.
3. **Vocabulários próximos, mas não idênticos:** `TransportLeg.booking_status` e `TransportOptionGroup.options[].booking_status` têm conjuntos diferentes; o primeiro inclui `contracted`, o segundo `booked`. Não normalizar sem investigar usos e significado de estado.
4. **Exceções de deslocamento:** Excursion separa código F04 e justificativa textual; VisitGroup tem `exception_justification` como enum F04. O nome e a forma do campo sugerem possível desalinhamento semântico, mas os dados e consumidores precisam ser inspecionados antes de qualquer mudança.
5. **Transporte local editorial:** `options[].mode` e `cost_scope` são strings, enquanto status é enum. Identificar valores reais usados nos dois roteiros antes de decidir se o vocabulário deve ser fechado.
6. **Campos de duração e custo:** existem modelos aninhados e campos legados/derivados em TransportLeg. Não consolidar nem remover propriedades sem provar quais são fontes canônicas e quais são projeções.
7. **Schema editorial agregador:** `editorial-content.schema.json` usa `oneOf` para as oito famílias editoriais; não é uma entidade adicional nem deve gerar um décimo tipo de registro.

### 17.4 Lacunas de teste e sincronização

A suíte de domínio carrega Egito e Marrocos, verifica ausência de issues blocking, referências ausentes/ambíguas/incompatíveis e cobertura dos Publication Plans. O pacote executa `vitest run` e `tsc --noEmit`. Porém, os testes inspecionados não demonstram ainda:
- correspondência automatizada entre todos os `const type` dos schemas e membros de uma união TS;
- igualdade entre `required` do schema e propriedades obrigatórias TypeScript;
- correspondência de enums, formatos, limites numéricos e estruturas aninhadas;
- fixtures negativas específicas para cada família e cada referência tipada;
- preservação integral de todas as propriedades durante cada adapter domínio → view model;
- cobertura de cada renderer/editorial adapter para os oito tipos editoriais.

### 17.5 Critérios técnicos derivados para a etapa de implementação

1. Definir uma fonte única ou um teste de sincronização para o catálogo de schemas e discriminadores; evitar manter listas manuais divergentes.
2. Introduzir tipos de referência parametrizados/discriminados por tipo de entidade, mantendo validação runtime na fronteira.
3. Representar os 29 registros em união discriminada; excluir o schema agregador `EditorialContent` como entidade.
4. Gerar ou testar equivalência de required, tipos primitivos, enum, formatos, limites e propriedades aninhadas.
5. Criar fixtures positivas e negativas por família, incluindo referências com scope/type/id incorretos.
6. Definir contratos específicos de view model e testes de preservação para mídia, evidências, custos, duração e status.
7. Fazer a vertical slice em família de baixo risco após aprovação dos contratos, sem migrar ou reescrever em massa Egito/Marrocos.

### 17.6 Evidência e limites

Schemas consultados: todos os arquivos em `packages/domain/schemas/domain/`, além de `common/reference.schema.json` e `common/id.schema.json`. Código consultado: `semantic-validation.ts`, `references.ts`, `schema-validation.ts`, `publication-composition.ts`, `semantic-adapter.ts`, loaders Egito/Marrocos, `CityBase.astro`, `EditorialSections.astro` e `TransportComparison.astro`. Testes consultados: `structured-trip-data.test.ts` e script do pacote `packages/domain/package.json`.

A extração desta seção foi estrutural, baseada no conteúdo dos schemas. Não foi criada ferramenta automatizada de equivalência nem executada uma análise exaustiva de todas as instâncias de cada propriedade nos dados. Nenhum registro, schema, tipo ou componente foi modificado.

## 18. Auditoria dos adapters e preservação de propriedades

**Referência:** branch `architecture/domain-presentation-audit`, head anterior à inclusão desta seção `fcb8ae34fb91af928987029a370dc99b556fa3b8593494f0b43694f8e578876c`. Foram inspecionados `publication-composition.ts`, `semantic-adapter.ts`, `EditorialSections.astro`, `CityBase.astro` e loaders Egito/Marrocos.

### 18.1 Domínio → PublicationDocument

| Origem | Projeção atual | Campos não expostos ou transformados | Risco/observação |
|---|---|---|---|
| Place | PublicationPlace | address, postal_code, timezone; parent reduzido a parentId | Projeção parcial; confirmar quais consumidores precisam desses campos. |
| VisitGroup | PublicationVisitGroup | start_date, end_date, access_difficulty, exception_justification, exception_review_required, stage_refs, overnight_allocations | Dados de planejamento/revisão não chegam a esse view model. |
| RouteStage | PublicationRouteStage | transport ref e overnight_allocations; group reduzido a groupId | Perde ligação explícita à opção/trecho de transporte e à alocação datada. |
| DayPlan | PublicationDayPlan | timezone, crosses_midnight, is_rest_day e janelas temporais das entries | A timeline não recebe horários individuais por essa projeção. |
| Activity entry | PublicationActivityEntry | start_local, end_local, timezone, duration_minutes, place, crosses_midnight | Pode perder horário, duração e local da atividade. |
| Transport entry | PublicationTransportEntry | departure/arrival, duration, distance, operator, cost, overnight, stops, booking status, luggage, evidence e checklist | Perda substancial de dados do trecho na timeline. |
| Excursion entry | PublicationExcursionEntry | travel_hours_each_way e effective_visit_hours | Projeção parcial. |
| BudgetItem / TripBudgetSummary | DomainRecord preservado | sem adapter estrito; subtotais ignoram itens sem quantity/amount/currency; categoria exige mapeamento e taxa quando moeda difere | Dados crus sobrevivem, mas consumidores continuam responsáveis por coerção. Itens não somados não geram diagnóstico específico. |
| Editorial* | DomainRecord preservado | sem view model discriminado | Fronteira editorial → apresentação continua genérica. |
| MediaUsage + MediaAsset | PublicationMedia | mime_type não exposto; visibility usada como filtro e não preservada; alt pode cair para string vazia | Crédito/licença/origem são preservados quando existem; ausência de alt pode ficar silenciosa. |

### 18.2 Coerções e perda de integridade

- `toPlace` usa ID como fallback de nome; `resolveDayEntry` usa 0 como fallback de sequência e ID como fallback de título. São coerções silenciosas que podem mascarar dados inválidos se o adapter for chamado fora da fronteira validada.
- `RouteStage.transport`, `VisitGroup.stage_refs` e alocações datadas de pernoite não são projetados.
- A composição de Activity, TransportLeg e Excursion é discriminada na saída, mas preserva apenas parte dos campos dos schemas.
- Os subtotais ignoram itens sem campos necessários e conversões sem taxa, sem issue específica que indique subtotal parcial. Confirmar política antes de alterar cálculo.

### 18.3 PublicationDocument → EditorialSections

O componente recebe `Array<Record<string, any>>` para editorial, domínio, mídia e orçamento e executa seleção, ordenação, associação de referências, enriquecimento e construção de props.

- A associação editorial usa `subject_refs`, mas pode recorrer à igualdade entre nome e título (`uniqueDomainRecordByName`), associação textual sem referência canônica.
- `domainRecordFor` tenta scope/type/id e depois volta a procurar apenas por ID, podendo mascarar referência incompatível.
- `mediaFor` procura por ID sem validar scope/type.
- `foodDetailsFor` resolve `where_to_find` corretamente por scope/type/id, mas extrai somente nomes; ingredientes, alergênicos e período são formatados no componente.
- `restaurantDetailsFor` combina Restaurant, BudgetItem e editorial e formata valores monetários localmente.
- `detailEntries`, `plainLines`, `titleFor` e mapas de classificação/categoria/período executam interpretação e apresentação dentro do componente.
- StayEditorial é ordenado localmente por classificação; CityBase seleciona famílias e ordena transporte local. Seleção/ordem estão distribuídas entre Publication Plan e componentes.
- O dispatch específico nomeia AttractionEditorial, FoodEditorial e RestaurantEditorial; CityEditorial e StayEditorial têm ramos especiais. Os demais tipos dependem do caminho genérico e podem não encontrar componente. Cobertura por tipo ainda precisa de testes.

### 18.4 Semantic Adapter

`SemanticAdapterPlan.manifest` é `Record<string, unknown>`; envelopes recebem `Array<Record<string, unknown>>`; registros são `DomainRecord[]`; `schemaByType` é mapa manual. O mapa não apresenta entradas explícitas para todos os tipos existentes nos schemas (por exemplo, RestaurantEditorial, StayEditorial, RegionEditorial, LocalTransportEditorial, TransportLeg e TripBudgetSummary). Alguns tipos editoriais podem ser encaminhados pelo schema agregador `editorial-content`, mas isso precisa ser demonstrado por testes do fluxo completo, não presumido.

### 18.5 Classificação e tratamento

| Achado | Classe | Tratamento |
|---|---|---|
| Campos canônicos não expostos em Publication* | Projeção parcial possivelmente intencional | Definir view models por caso de uso e documentar exclusões. |
| Fallback ID como nome/título e associação por nome | Coerção/associação semântica | Remover após adicionar diagnóstico e testes de referências explícitas. |
| Resolução de mídia/entidade sem scope/type | Risco de integridade | Exigir scope + type + id e testar colisões entre escopos. |
| Ordenação/seleção dentro dos componentes | Responsabilidade deslocada | Mover para adapter/composição tipada, respeitando Publication Plan. |
| Props e records genéricos | Contrato permissivo | Criar unions de domínio e view models estritos. |
| Valores monetários não somados sem diagnóstico | Risco de incompletude | Definir issue/estado de subtotal parcial antes de mudar cálculos. |

Nenhuma perda foi classificada automaticamente como defeito funcional; algumas exclusões podem ser intencionais. Não remover campos de origem nem alterar dados para adequá-los aos adapters.

### 18.6 Vertical slice proposta

A primeira vertical slice recomendada é **Place → PublicationPlace → view model de cidade-base**, por ser dependência comum de VisitGroup, RouteStage, DayPlan e Excursion. Deve introduzir tipos canônicos discriminados, resolução estrita scope/type/id, view model explícito, props estritas em CityBase e testes positivos/negativos de referência e preservação. Comparar Egito e Marrocos sem migrar registros editoriais. Esta proposta ainda não foi implementada.


## 19. Gate de entrada da vertical slice Place → CityBase

**Fontes normativas consultadas na main** (commit `b8f7779c9e6d6e998a2493a827cbe39604893423161aaac2cbbceeef00ae3d82`):
- `docs/Protocolo_Obrigatorio_de_Execucao_das_Skills.md`, v1.1, blob `668c97b252c40934c4a86562b3d7ee24187c30352bb4a72c888258ed0211ede5`: seções 1–7, especialmente consulta de consumidores e critérios prévios.
- `docs/Skill_Apresentacao_Editorial_de_Roteiros.md`, v6.32, blob `42ba93dba2ee8108c25f12cabe44719ee37a122cd121a310871b205f69e33c2b`: Publication Plan governa seleção/ordem/visibilidade; componentes não reinterpretam Markdown.
- `docs/Contrato_Template_Editorial_Astro.md`, v2.1, blob `5dc346504eaf6a986f126a73e26a794236b9d2bdf1410011db3d02d7ebdfa4e5`: composição compartilhada e fronteiras do template.
- `docs/Contratos_Semanticos_Componentes.md`, v3.2, blob `ac99ce0988c0524693f9cd3c0c5b5d9fbf37caec78749f00907fd179f3165ada`: campos semânticos, referências tipadas e ausência de fallbacks entre campos distintos.
- `docs/Skill_Sistema_de_Design.md`, v3.6, blob `10f7b904390d9ba5cbaa557ba7f85e416c15d608077b050ad00c6581eba06650`: componentes de domínio mantêm interpretação; CSS fica no arquivo correspondente; validar todos os consumidores.
- `docs/Design_Tokens.md`, v3.8, blob `ac7d5ac4e3503805c96ce1bc319df2a065971fe87a710f279ff65236086df13e`: consumir tokens semânticos existentes, sem criar tokens para geometria isolada.
- `docs/Catalogo_de_Componentes.md`, v4.11, blob `566fcaba1fe363e4b6c2c927728525a52be29c59c497e232a38919c1421807a3`: taxonomia e contratos de componentes.
- `docs/Avaliacao_Biblioteca_Componentes.md`, blob `dfce5878e1cdcd41a7368a8e2d8b2be71064a39ce338452226f693af34bca6c1`: separar tokens, componentes visuais, componentes de domínio e padrões.
- `docs/Arquitetura_Dados_e_Migracao_Astro.md`, blob `1ce1e58b7516a0da069408db55b6242a0a58458be612347f0953def7e813307b`: propriedade canônica e separação domínio/editorial/apresentação.

### 19.1 Evidência de implementação e consumidores

- `packages/domain/schemas/domain/place.schema.json` exige `id`, `type: Place`, `name` e `place_type`; `coordinates`, `parent`, `country_code`, `timezone`, `address` e `postal_code` são opcionais.
- `PublicationPlace` atualmente projeta somente `id`, `name`, `placeType`, `countryCode`, `parentId` e `coordinates`. Não é um tipo canônico completo de Place.
- `toPlace` aplica fallback `name ?? id`. Como o schema exige nome, esse fallback deve ser removido ou substituído por falha explícita no adapter; não criar fallback de apresentação para ocultar dados inválidos.
- `resolvePlace` usa chave composta scope/type/id, mas `validateReferences` valida primeiro por scope/id e só depois compara type. A chave composta da composição é mais estrita; a validação de referências deve ser alinhada em etapa própria, com testes para colisões e type mismatch.
- `CityBase.astro` recebe `base` e várias coleções como tipos locais/genéricos. Também filtra famílias editoriais, resolve transporte local por subject_refs, ordena opções por status e projeta campos de transporte em strings. Isso ultrapassa a responsabilidade de renderização.
- O arquivo `apps/astro-preview/src/pages/marrocos/index.astro` é o único consumidor direto de `CityBase` encontrado na árvore Astro consultada. Ele constrói props de regiões com `String(...)` e casts locais e fornece arrays genéricos de domínio/mídia/orçamento.
- A página `apps/astro-preview/src/pages/egito/index.astro` não consome `CityBase`; portanto, uma alteração isolada em CityBase não comprovaria paridade Egito/Marrocos nem resolveria a duplicação de composição das cidades-base.
- O schema Place e o PublicationPlace são conhecidos, mas o view model necessário à página precisa refletir as necessidades reais de ambos os pilotos. Não se deve ampliar PublicationPlace com todos os campos do schema sem evidência de uso.

### 19.2 Decisão de escopo antes de codificar

A proposta anterior de vertical slice precisa ser refinada. A primeira implementação deve separar dois resultados:
1. **Adapter de Place/VisitGroup**, responsável por resolver identidade e projetar somente os dados necessários à identidade/cabeçalho de cidade-base.
2. **Adapter de CityBase editorial**, responsável por compor coleções e transporte local a partir do Publication Plan e referências tipadas, sem regras de seleção ou ordenação dentro do Astro component.

O primeiro slice pode substituir o caminho de Marrocos, mas a validação de paridade deve comparar explicitamente a composição equivalente de Egito, que atualmente usa outro componente/caminho. Não declarar componente compartilhado universal até que o consumidor Egito seja mapeado e uma migração coordenada seja aprovada.

### 19.3 Critérios de aceitação prévios

- Adapter rejeita Place sem name/place_type; não usa ID como nome.
- Referências são resolvidas por scope + type + id; IDs coincidentes em escopos diferentes não cruzam.
- View model de cidade-base tem interface própria e campos mínimos comprovados por consumidores.
- Seleção, ordenação e associação de LocalTransportEditorial acontecem fora do componente visual; a ordem de publicação respeita Publication Plan e a ordenação de status respeita o contrato semântico de transporte local.
- CityBase recebe props específicas, sem `Record<string, any>` e sem casts locais para contornar schema.
- Testes incluem dados válidos, referências ausentes/incompatíveis, colisões de ID, ausência de campos obrigatórios e preservação de conteúdo.
- Playwright compara a renderização de Marrocos antes/depois e registra explicitamente que Egito permanece em seu renderer atual até a etapa de paridade coordenada.
- Nenhum dado editorial, Publication Plan, schema ou decisão de viagem é alterado neste slice.

**Status:** gate documental concluído; implementação ainda não iniciada. O consumidor único e a diferença de caminho entre os pilotos tornam inseguro tratar CityBase como componente universal nesta etapa.


## 20. Mapeamento comparativo da composição de cidade-base

A inspeção detalhada dos dois renderers confirmou que a diferença não é apenas o nome do componente. O Egito já possui uma projeção de cidade-base na página, enquanto Marrocos distribui parte da projeção na página e parte em `CityBase.astro`.

### 20.1 Egito — projeção e renderização atuais

Em `apps/astro-preview/src/pages/egito/index.astro`:
- A página seleciona `VisitGroup` de tipo base e constrói `cityBasePanels`.
- Cidade editorial é associada por uma cadeia de fallback: referência a VisitGroup, referência a Place e, por fim, igualdade de título. O último fallback não é uma associação tipada e pode ocultar referências ausentes/ambíguas.
- Regiões são filtradas por referência a VisitGroup e projetadas na página; mídia é resolvida por ID sem validar escopo/tipo.
- Transporte local é selecionado por VisitGroup e ordenado por uma tabela de status duplicada na página.
- Atrações são associadas por relações indiretas com Activity/Place, DayPlan, parent Place e DayTrip. A página também exclui atrações associadas a excursões.
- Gastronomia/restaurantes são associados por Place e, para alguns FoodEditorial, por FoodExperience → Restaurant → RestaurantEditorial; existe fallback por igualdade de nome de FoodExperience.
- A página agrega cidade editorial, atrações, conteúdo gastronômico/restaurantes, regiões, transporte local e bate-voltas num objeto derivado, e depois repete a composição HTML da cidade-base no markup.
- O renderer apresenta cidade, contexto, atrações, bate-voltas, gastronomia, restaurantes, regiões, hospedagem e transporte local. A ordem atual é visível no trecho de renderização da página, mas não está encapsulada em um contrato de view model de cidade-base.

### 20.2 Marrocos — projeção e renderização atuais

Em `apps/astro-preview/src/pages/marrocos/index.astro`:
- A página prepara `cityBasePanels`, regiões e excursões e entrega coleções genéricas ao `CityBase`.
- `CityBase.astro` filtra `editorialItems` por `type`, associa `LocalTransportEditorial` ao VisitGroup, ordena opções por status e converte propriedades para strings.
- O componente recebe `Record<string, any>[]` para editorial, domínio, mídia e orçamento, além de seções com `content_type: string`.
- O componente controla títulos canônicos, ordem de seções, associação de transporte e projeção de campos. Portanto, não é apenas uma camada de markup.
- A página ainda faz projeção de regiões e associação de excursões por `originId`, com casts e conversões locais.

### 20.3 Matriz de responsabilidades observadas

| Responsabilidade | Egito | Marrocos | Fronteira-alvo |
|---|---|---|---|
| Seleção da base | Página | Página | Adapter |
| Identidade/nome da base | PublicationVisitGroup | View model local | Adapter tipado |
| Associação CityEditorial | VisitGroup → Place → título (fallback) | Component filter by type; association prebuilt partly in page | Adapter por referência tipada; sem fallback por título |
| Atrações | Página combina Place, Activity, DayPlan e DayTrip | EditorialItems já preparados parcialmente | Adapter semântico |
| Gastronomia/restaurantes | Página combina Place, FoodExperience e RestaurantEditorial | Filtros por tipo no componente | Adapter semântico |
| Regiões e mídia | Página, referência de mídia por ID | Página mapeia campos; componente recebe Region[] | Adapter com referência tipada e proveniência preservada |
| Transporte local | Página associa e ordena | CityBase associa e ordena | Adapter/selector testado |
| Ordem e títulos editoriais | Markup da página | CityBase | Componente de domínio compartilhado |
| HTML e CSS | Página + componentes filhos | CityBase + componentes filhos | Componente de domínio compartilhado |

### 20.4 Contrato proposto para a extração

A primeira extração não deve copiar os campos atuais de `CityBase` nem mover o código inteiro da página para outro arquivo. O contrato deve separar:
- **Input canônico:** `PublicationDocument`, `PublicationPlan` validado e identificadores da base.
- **Adapter:** associa registros por referências tipadas, resolve mídia e constrói um view model fechado.
- **View model:** identidade da base, contexto editorial, atrações, excursões, gastronomia, restaurantes, regiões, hospedagem e transporte local, cada coleção já tipada e na ordem aprovada.
- **Componente:** recebe somente o view model e compõe componentes filhos. Não recebe `DomainRecord`, `Record<string, any>`, Publication Plan cru nem catálogo completo de mídia/orçamento.

A extração deve preservar as diferenças legítimas dos dados dos dois roteiros. Não deve criar campos obrigatórios artificiais nem usar igualdade de título/nome como substituto de referência. Se o adapter encontrar ausência, ambiguidade ou incompatibilidade, deve retornar diagnóstico tipado e bloquear apenas a projeção afetada conforme a criticidade definida; não descartar silenciosamente registros.

### 20.5 Limites desta evidência

O mapeamento acima foi feito por leitura estática dos dois renderers e dos contratos consultados. Ainda não constitui prova de equivalência visual, de que todas as relações dos dados atuais sejam completas, nem de que o novo view model cubra todos os consumidores de `EditorialSections` e `ExcursionCards`. A próxima etapa é definir tipos fechados a partir dos tipos reais exportados pelo domínio e dos contratos dos componentes filhos, adicionar testes do adapter com fixtures dos dois pilotos e só então substituir a composição duplicada. Não alterar conteúdo editorial ou regras de publicação para facilitar a extração.


## 21. Gate técnico para implementação do adapter compartilhado

A consulta atual da main (SHA `b8f7779c9e6d6e998a2493a827cbe39604893423161aaac2cbbceeef00ae3d82`) e a inspeção da branch confirmam um bloqueio técnico anterior ao adapter: `PublicationDocument.editorialItems` e `PublicationPlanValidation.editorialItems` continuam declarados como `DomainRecord[]`; `DomainRecord` é uma interface aberta derivada de `IndexedRecord`. Logo, um adapter que consuma essas coleções ainda teria que revalidar tipos e fazer narrowing manual em runtime, contrariando a tipagem forte exigida pela #651.

### 21.1 Estado dos contratos e testes de renderização

- `PublicationVisitGroup` e `PublicationPlace` são interfaces projetadas, mas a projeção editorial permanece genérica.
- Os testes E2E já protegem comportamentos importantes nos dois pilotos: ordem dos blocos de cidade-base, conteúdo, quantidade de excursões, regiões, transporte local e distinção entre cidade-base e circuito.
- Marrocos tem testes específicos para `CityBase`; Egito testa a composição equivalente diretamente na página. Esses testes são bons contratos comportamentais de regressão, mas não substituem testes unitários do adapter.
- A matriz de responsabilidades da seção 20 permanece válida; não é seguro implementar o adapter usando `DomainRecord[]` como se fosse um contrato discriminado.

### 21.2 Sequência de implementação obrigatória

1. **Tipagem discriminada editorial:** definir tipos TS confiáveis por família editorial e uma união discriminada que corresponda aos schemas; dados serializados permanecem `unknown` até validação.
2. **Composição de publicação:** projetar `editorialItems` como união discriminada, mantendo o Publication Plan como autoridade de seleção/ordem/visibilidade e preservando proveniência e referências.
3. **Adapter de cidade-base:** criar função pura e testável que recebe documento de publicação validado, plano validado e ID de VisitGroup; resolve referências por escopo/tipo/ID, retorna view model fechado e diagnósticos tipados.
4. **Testes de adapter:** fixtures dos dois pilotos e casos negativos de referência ausente, ambígua, tipo incompatível, colisão de ID e campos obrigatórios ausentes; provar preservação de mídia, crédito/licença, conteúdo opcional e ordenação.
5. **Componente compartilhado:** substituir primeiro o caminho de Marrocos; depois migrar Egito em mudança coordenada, preservando a ordem editorial já coberta pelos E2E.
6. **Validação final:** typecheck, suíte de domínio, E2E Egito/Marrocos, build/publicação e inspeção visual desktop/mobile; comparar conteúdo e estrutura antes/depois.

### 21.3 Critérios de bloqueio e preservação

- Não criar adapter sobre `DomainRecord[]` com guards locais como solução definitiva.
- Não usar igualdade de títulos/nomes como referência substituta.
- Não alterar Publication Plan, schemas ou dados para contornar um adapter incompleto.
- Não remover os caminhos atuais de Egito/Marrocos antes de comprovar paridade do view model e da renderização.
- Não expandir `PublicationPlace` com propriedades que não tenham consumidor demonstrado.
- Cada etapa deve ser uma PR coerente ou uma sequência pequena de commits na PR apropriada, sem merge automático.

**Conclusão:** a próxima implementação deve começar pela união discriminada dos registros editoriais e sua projeção tipada no PublicationDocument. A extração visual de CityBase vem depois; fazê-la antes perpetuaria a fragilidade atual em outra camada.


## 23. Atualização do baseline após as PRs #669–#671 e estado da PR #672

**Baseline da main consultado:** `b50096fd070c0063485656d1bc72d1fd50524dee56300033ba834849fe8c94e6` (após o merge da PR #671). Esta seção registra implementações já integradas; não deve ser interpretada como conclusão da auditoria completa.

### 23.1 Trabalho já integrado

- **PR #669 — compositor de cidade-base do Egito:** introduziu a composição editorial de CityBase do Egito, estabelecendo uma etapa explícita entre os registros editoriais e a apresentação.
- **PR #670 — transporte local compartilhado:** extraiu `composeCityBaseLocalTransport` para reutilizar a projeção de transporte local entre Egito e Marrocos, removendo a duplicação correspondente no compositor do Egito.
- **PR #671 — coleção editorial local canônica de Marrocos:** ampliou `CityBaseEditorialCollections` para incluir `regions`; `composeMoroccoCityBasePanelEditorial` passou a devolver uma coleção única já associada à cidade-base; `CityBase.astro` consome regiões por `editorial.regions`, sem prop paralela; a página de Marrocos entrega `base.editorial` diretamente, sem recompor coleções no call site.

Essas entregas consolidam uma parte relevante da composição compartilhada. Não significam que os dois roteiros já usam integralmente o mesmo componente: Egito ainda não foi migrado para o `CityBase.astro` compartilhado. Também permanecem props genéricas no contrato do componente, incluindo coleções como `domainRecords`, `media` e `budgetItems`; isso deve ser tratado como lacuna de tipagem/apresentação, não como motivo para refazer o trabalho já integrado.

### 23.2 Limites e decisões preservadas

- Excursions continuam em view model próprio, fora da coleção `EditorialRecord`; não devem ser forçadas para dentro de EditorialRecord sem decisão de domínio que justifique essa mudança.
- `FoodEditorial` permanece transversal enquanto não houver associação local comprovada com uma cidade-base.
- As diferenças legítimas de conteúdo e contexto entre Egito e Marrocos devem ser preservadas.
- A implementação do compositor de Egito e a coleção editorial de Marrocos não autorizam migração ampla nem alteração de dados, Publication Plans ou decisões de viagem.

### 23.3 Fronteira runtime dos registros editoriais — PR #672

A PR #672 (`architecture/editorial-record-runtime-boundary`) foi **mesclada** na main em 31/12/2026, merge commit `be32c2f45a8582aa72b48290616f9fc2d4bd72aac60163c9728d5316ff13dcd7`. Ela não refaz o adapter CityBase. Seu escopo é a fronteira serializada do loader:

- tornar `editorialSchemaByType` exaustivo em relação a `EditorialRecord["type"]`;
- validar e converter registros editoriais em uma função localizada após validação Ajv;
- acumular a coleção tipada durante a normalização, em vez de reconstruí-la ao final por filtro e cast;
- testar identidade, discriminante, escopo e ordem nos dois pilotos;
- atualizar testes de loader que ainda pressupunham caminhos absolutos nas wrappers específicas.

A conversão ainda contém uma asserção localizada `as unknown as EditorialRecord` após a validação Ajv. Portanto, esta PR reduz a fragilidade da fronteira, mas não elimina toda coerção nem conclui a tipagem forte de todos os registros de domínio. A integração confirma a entrega de código; os checks associados ao merge commit foram consultados e ainda estavam em execução no momento desta revisão. Não atribuir aprovação final aos workflows sem consultar suas conclusões.

### 23.4 Estado revisado do gate arquitetural

A inspeção da main no SHA acima confirma que etapas antes listadas como pendentes na seção 21 já foram implementadas em grande parte:

1. A união discriminada `EditorialRecord` já existe.
2. `DomainDataset.editorialRecords`, `PublicationPlanValidation.editorialItems` e `PublicationDocument.editorialItems` já usam `EditorialRecord[]`.
3. O Publication Plan resolve registros editoriais por índice tipado e preserva seleção e ordem.
4. A composição de publicação recebe e expõe a coleção editorial tipada.

Assim, o gate da seção 21 deve ser lido com esta atualização: união discriminada e projeção tipada de publicação não são mais trabalho futuro. A lacuna em avaliação é a robustez da conversão serializado → domínio no loader (PR #672), seguida das lacunas remanescentes de view models/props estritas, migração do Egito para a composição compartilhada e validação de equivalência dos dois pilotos.

**Próxima sequência recomendada:** atualizar a matriz de conformidade com evidências atuais de #669–#672 e continuar apenas nas lacunas ainda demonstradas. Não criar outro adapter CityBase em paralelo.

## 22. Vertical slice — fronteira runtime dos registros editoriais

**Baseline consultado:** `main` no commit `b50096fd070c0063485656d1bc72d1fd50524dee56300033ba834849fe8c94e6`, após o merge da PR #671.

### 22.1 Evidência atualizada

A inspeção do baseline confirma que parte do gate da seção 21 já existe:
- `EditorialRecord` é uma união discriminada das oito famílias editoriais.
- `DomainDataset.editorialRecords`, `PublicationPlanValidation.editorialItems` e `PublicationDocument.editorialItems` já expõem essa união.
- `publication-plan.ts` resolve as unidades editoriais por índice tipado e preserva a seleção/ordem do Publication Plan.

A lacuna remanescente está na fronteira serializada:
- `dataset-loader.ts` valida os registros com Ajv, mas guarda os registros gerais como `DomainRecord[]`.
- A coleção editorial era reconstruída no final por filtro do discriminante seguido de `as unknown as EditorialRecord[]`.
- O mapa `editorialSchemaByType` era `Record<string, string>`; portanto, o compilador não garantia correspondência exaustiva entre os oito discriminantes e seus schemas.
- O fluxo não acumulava a união editorial no mesmo ponto em que o payload era validado.

### 22.2 Alteração proposta nesta vertical slice

- Tornar o mapa de schemas exaustivo em relação a `EditorialRecord["type"]`.
- Centralizar a validação e a conversão para a união discriminada em `parseEditorialRecord`, após a validação Ajv do schema selecionado.
- Acumular `editorialRecords` durante a normalização dos agregados e do frontmatter editorial, preservando ordem e escopo.
- Remover o filtro/cast final da coleção editorial.
- Manter `DomainRecord[]` para os registros de domínio que ainda não possuem união discriminada completa; esta fatia não declara resolvida a tipagem geral do domínio nem altera schemas/dados.
- Adicionar teste de paridade de identidade, tipo, escopo e ordem entre registros serializados reconhecidos e a coleção editorial tipada dos dois pilotos.
- Atualizar os testes de loader de Egito e Marrocos para verificar a configuração por `dataDirectory` e a leitura compartilhada de `publication.yaml`, sem exigir caminhos absolutos nas wrappers específicas.

### 22.3 Critérios de aceitação

1. O mapa de schema cobre todos os membros de `EditorialRecord["type"]` em compilação.
2. Nenhum registro editorial inválido entra em `DomainDataset.editorialRecords`.
3. A coleção tipada preserva identidade, discriminante, escopo e ordem dos registros dos dois pilotos.
4. `PublicationDocument.editorialItems` continua tipado e recebe a coleção sem novo narrowing genérico.
5. Nenhum conteúdo, schema, Publication Plan, mídia ou decisão de viagem é alterado.
6. Typecheck, testes de domínio e workflows aplicáveis passam no SHA exato da PR.

**Limite:** a conversão final ainda usa uma única asserção localizada após validação de schema, pois Ajv não fornece narrowing TypeScript a partir de JSON Schema. A correspondência exaustiva do mapa impede ausência silenciosa de schema; uma futura geração de tipos diretamente dos schemas pode eliminar essa asserção, mas não faz parte desta fatia. A união discriminada completa dos registros não editoriais permanece trabalho posterior da auditoria #651.


## 24. Matriz de conformidade atualizada após a PR #672

**Baseline:** `main` no merge commit da PR #672, `be32c2f45a8582aa72b48290616f9fc2d4bd72aac60163c9728d5316ff13dcd7`.

A matriz abaixo registra o que foi comprovado no código vigente. “Parcial” significa que existe uma implementação tipada ou compartilhada, mas ainda há uma fronteira genérica, regra paralela ou consumidor que impede considerar o conceito conforme de ponta a ponta.

| Conceito | Egito — implementação vigente | Marrocos — implementação vigente | Contrato/consumidor canônico | Estado e tratamento |
|---|---|---|---|---|
| Registros editoriais | `EditorialRecord[]` carregado e usado pelo compositor Egito | `EditorialRecord[]` carregado e usado pelo compositor Marrocos | União discriminada em `packages/domain/src/editorial-records.ts`; loader Ajv em `dataset-loader.ts` | **Parcialmente conforme.** #672 tornou o mapa de schemas exaustivo, centralizou parse pós-Ajv e acumula a coleção tipada. Permanece uma asserção localizada após validação. |
| Publicação e ordem | Publication Plan validado e composição de publicação tipada | Mesmo fluxo compartilhado | `PublicationPlanValidation.editorialItems` e `PublicationDocument.editorialItems` | **Conforme no limite editorial publicado.** Seleção e ordem pertencem ao Publication Plan; não devem ser refeitas nos componentes. |
| Cidade-base | `composeEgyptCityBasePanel` produz `editorialItems`, regiões, transporte e day trips; ainda não entrega a coleção diretamente ao `CityBase.astro` compartilhado | `composeMoroccoCityBasePanelEditorial` produz coleção `CityBaseEditorialCollections` e a página entrega `base.editorial` ao componente | `CityBaseEditorialCollections` + `CityBase.astro` | **Parcialmente conforme.** #669–#671 implementaram os compositores; falta migrar Egito ao consumidor compartilhado sem apagar suas regras de associação legítimas. |
| Atrações e experiências | Associação por Place/Activity, planos diários e exclusão de atrações de excursões no compositor Egito | Associação por hierarquia de Place e exclusão de atividades de excursão no compositor Marrocos | `AttractionEditorial`, referências tipadas e view model de atração | **Parcialmente conforme.** Políticas distintas têm justificativa contextual, mas precisam de testes explícitos e contrato de saída estrito. |
| Bate-voltas e excursões | `PublicationVisitGroup[]` filtrado por `parentGroupId` e separado das fichas editoriais | Grupos/etapas do circuito tratados separadamente das fichas editoriais | Modelo de agrupamento/publicação e apresentação de excursões | **Variante de domínio preservada.** Não converter excursões em `EditorialRecord`. O contrato de apresentação ainda usa `Record<string, any>` para atrações aninhadas e precisa ser tipado. |
| Gastronomia | FoodEditorial pode ser associado localmente quando referências a FoodExperience e Restaurant demonstram vínculo com a base | FoodEditorial permanece transversal no compositor de Marrocos | `FoodEditorial` + `FoodExperience` + relações com Restaurant/Place | **Diferença legítima, mas parcialmente tipada.** Preservar a política; não forçar gastronomia transversal para uma base. O adapter atual usa `EditorialLookupRecord` genérico. |
| Restaurantes | Associação local por Place e referências de Restaurant | Associação local por Place e referências de Restaurant | `RestaurantEditorial` + registro de domínio Restaurant | **Parcialmente conforme.** View model existe, mas lookup e budget ainda aceitam registros genéricos e strings abertas. |
| Hospedagem | Associação local por Place/Stay | Associação local por Place/Stay | `StayEditorial` + registro de domínio Stay | **Parcialmente conforme.** View model existe; lookup permanece baseado em `EditorialLookupRecord` e fallback editorial. |
| Regiões/bairros | `RegionEditorial[]` associado ao VisitGroup no compositor Egito | `RegionEditorial[]` associado ao VisitGroup e incluído na coleção Marrocos | `RegionEditorial` + `CityBaseEditorialCollections.regions` + `RegionSection` | **Parcialmente conforme.** Tipos e slot compartilhados existem; validar paridade de projeção e remover apenas fallbacks comprovadamente obsoletos. |
| Transporte local | `composeCityBaseLocalTransport` compartilhado e consumido pelo compositor Egito | Mesmo projetor compartilhado dentro da coleção editorial | `LocalTransportEditorial` e `TransportComparison` | **Compartilhado.** #670 consolidou a projeção; manter evidências de equivalência sem apagar diferenças de conteúdo. |
| Mídia e orçamento | Encaminhados como coleções genéricas para `EditorialSections` e `ExcursionCards` | Mesmo componente compartilhado | `PublicationMedia[]`, registros de orçamento e referências editoriais | **Não conforme na fronteira de apresentação.** `CityBase.astro`, `EditorialSections.astro` e `ExcursionCards.astro` ainda expõem `Record<string, any>[]`/contratos estruturais abertos. |
| Componentes de apresentação | Compositor próprio, mas não usa ainda o `CityBase.astro` comum | Usa `CityBase.astro` compartilhado | Props estritas e view models específicos | **Não conforme de ponta a ponta.** O componente comum ainda declara tipos locais permissivos, inclusive excursões e seções com discriminantes `string`. |

### 24.1 Evidências técnicas e limites

- `CityBase.astro` declara `domainRecords`, `media` e `budgetItems` como `Array<Record<string, any>>`; a interface local de excursão contém `attractions: Array<Record<string, any>>`.
- `EditorialSections.astro` repete `Array<Record<string, any>>` para `items`, `domainRecords`, `media` e `budgetItems`, converte itens em `EditorialLookupRecord` e realiza composição/lookup no próprio componente.
- `ExcursionCards.astro` também usa `Record<string, any>[]` para atrações, mídia, orçamento e registros de domínio.
- `editorial-domain-adapters.ts` define `EditorialLookupRecord` com discriminantes/referências opcionais e strings abertas; `resolveDomainRecord` tenta resolver por ID e, quando faltam discriminantes, aceita fallback por ID único; `resolveRelatedDomainRecord` também admite fallback por nome. Isso é uma fronteira de apresentação permissiva e precisa ser substituída por referências e registros tipados, com ambiguidade/ausência explícita.
- Os view models de Food, Restaurant e Stay existem, mas ainda recebem `EditorialLookupRecord`; sua existência não equivale a contratos estritos.
- O compositor de Egito tem uma regra de associação de FoodEditorial via FoodExperience → Restaurant → Place e fallback por título único. O compositor de Marrocos mantém FoodEditorial transversal. Essas políticas não devem ser colapsadas numa regra única.

### 24.2 Próxima vertical slice recomendada

A próxima PR deve tratar a fronteira **EditorialSections/view models**, não criar outro compositor CityBase:

1. Definir tipos de entrada estritos para registros de domínio efetivamente consultados pelos view models (FoodExperience, Restaurant, Stay, Place e registros de orçamento), derivados dos schemas ou com equivalência schema↔TypeScript testada.
2. Fazer os adapters resolverem apenas referências tipadas com `scope`, `type` e `id`; ausência e ambiguidade devem ser estados explícitos. Não usar título/nome como fallback silencioso.
3. Tipar os view models de Food, Restaurant e Stay e a API de `EditorialSections`, preservando a composição visual atual e os dados.
4. Atualizar testes unitários/contratuais para referência válida, referência ausente, referência ambígua e variantes reais de Egito/Marrocos.
5. Só depois dessa fronteira estar estrita, migrar o compositor do Egito ao `CityBase.astro` compartilhado e tipar o contrato de excursões/mídia/orçamento, em fatias independentes.

**Não incluído nesta etapa:** alteração de conteúdo, schemas, Publication Plans, associações de viagem ou apresentação visual. Nenhuma política de associação deve ser removida até que testes comprovem equivalência e cobertura integral dos dois pilotos.


## 25. Baseline após as PRs #685 e #686 — fronteiras de apresentação

**Baseline consultado:** `main`, commit `e072d2ebd3cd2e26780f99e90923a923cd745e68f54ddcfbdc3388aa0b922e10` (31/12/2026). Esta seção atualiza as evidências anteriores; quando houver divergência, prevalece a inspeção deste baseline.

### 25.1 Correções já integradas

- **PR #685:** a projeção de registros de domínio foi movida para a fronteira das páginas e os componentes `EditorialSections`, `CityBase`, `ExcursionCards` e `ItineraryCircuitPresentation` passaram a receber os contratos discriminados `EditorialDomainRecord` e `BudgetItemRecord`, além de `PublicationMedia`.
- **PR #686:** `CityBase`, `ExcursionCards` e `ItineraryCircuitPresentation` passaram a declarar coleções recebidas como `readonly`; foram removidos casts explícitos de `Astro.props` em `CityBase` e `ItineraryCircuitPresentation`.
- **Composição de cidade-base do Egito:** a página vigente `apps/astro-preview/src/pages/egito/index.astro` importa e renderiza o componente compartilhado `CityBase.astro`. A afirmação da seção 24 de que o Egito ainda não usa esse componente está superada e não deve orientar trabalho futuro.
- **Composição de Marrocos:** continua usando o mesmo `CityBase.astro`, com o compositor de associação próprio do roteiro. A existência de compositores distintos não é, isoladamente, divergência: suas políticas de associação devem permanecer separadas enquanto as regras e os dados justificarem comportamentos diferentes.

### 25.2 Lacunas de mutabilidade ainda demonstradas

A revisão do baseline identificou coleções de apresentação que ainda eram mutáveis, embora seus consumidores apenas as leiam:

- `EditorialSections.astro` declarava `items: EditorialRecord[]` e `cityExcludedSections?: string[]`, enquanto as demais coleções da prop já eram readonly.
- `CityBaseEditorialCollections` expunha arrays mutáveis em todos os slots semânticos, apesar de serem resultado de composição e entrada somente de leitura para `CityBase`.
- `ExcursionPlaceCard.attractions` e `ExcursionCardItem.destinations` eram arrays mutáveis, embora `ExcursionCards` apenas os apresente.
- `EgyptCityBasePanel` expunha `regions`, `editorialItems` e `dayTrips` como arrays mutáveis.
- `ComposedEditorialGroup.entries` era mutável, embora a composição seja consumida como coleção de apresentação.

A vertical slice aberta após a PR #686 restringe esses contratos a coleções readonly e adiciona uma verificação de compilação para impedir mutação dos slots de `CityBaseEditorialCollections`. A mudança não altera seleção, associação, ordem, conteúdo, schemas ou Publication Plans.

### 25.3 Próximas lacunas arquiteturais

A tipagem readonly não encerra a auditoria. Permanecem pendentes, entre outros pontos já demonstrados no código:

1. eliminar a dependência residual de `DomainRecord` genérico em regras de associação do compositor do Egito, após definir contratos discriminados para os registros de domínio efetivamente consultados;
2. substituir a correspondência de `CityEditorial` por título nos compositores de Egito e Marrocos somente após corrigir/provar as referências canônicas dos registros e testar ausência/ambiguidade;
3. revisar a regra de FoodEditorial do Egito, que ainda admite associação por nome de FoodExperience, e preservar sua política contextual sem fallback silencioso;
4. tipar estritamente os contratos internos de excursões, incluindo os view models aninhados e suas referências;
5. auditar casts e coerções restantes nas páginas de Egito e Marrocos, separando os que estão em fronteiras validadas dos que mascaram incompatibilidades;
6. completar a matriz Egito × Marrocos com evidência por família editorial, dados reais, Publication Plan, consumidores e testes; a matriz da seção 24 é um baseline histórico parcial, não o resultado final.

**Direção preservada:** não criar um segundo compositor CityBase nem uniformizar artificialmente as políticas contextuais dos dois roteiros. A próxima etapa deve fechar contratos de domínio e referências nas regras de associação, com testes unitários de casos válidos, ausentes e ambíguos, antes de remover qualquer fallback legado.


## 26. Contrato discriminado na associação editorial do Egito — próxima vertical slice

**Baseline consultado:** `main`, commit `6f99e389c35be7f5392aa1c8b7a1b0e0e67a5a7bc945a01089276f490ae8bd1c` (31/12/2026), após o merge da PR #687.  
**Fontes consultadas:** Protocolo Obrigatório de Execução das Skills v1.1; Skill de Apresentação Editorial v6.34; Contrato do Template Editorial Astro v2.1; Contrato Editorial dos Roteiros v3.3; Skill de Estratégia de Testes E2E v1.1; Guia de Gastronomia Local v3.32.

### 26.1 Estado após a PR #687

A PR #687 foi integrada à main pelo merge commit `6f99e389c35be7f5392aa1c8b7a1b0e0e67a5a7bc945a01089276f490ae8bd1c`. Os contratos de coleções de apresentação foram restringidos a `readonly`, incluindo os slots de `CityBaseEditorialCollections`, as coleções de excursões e os grupos editoriais compostos. O teste de imutabilidade permanece como verificação de compilação e não executa mutações inválidas em runtime.

### 26.2 Alteração desta vertical slice

- `composeEgyptCityBasePanel` deixa de receber `DomainRecord[]` e passa a receber `EditorialDomainRecord[]`, união discriminada já definida no adapter de domínio editorial.
- A página do Egito encaminha `typedDomainRecords`, produzido pela função `editorialDomainRecords`, em vez da coleção genérica.
- A resolução referenciada de `FoodExperience` passa a comparar escopo, tipo e ID. Isso evita que um registro de outro escopo com o mesmo ID seja associado.
- `FoodExperience.where_to_find` é consumido como coleção de referências tipadas; foram removidos os testes estruturais em runtime e o cast de referência para extrair IDs de restaurantes.
- A política contextual de associação gastronômica do Egito e o fallback legado por nome permanecem inalterados nesta fatia. Não foram alterados dados, Publication Plans, schemas, conteúdo ou a política transversal de gastronomia de Marrocos.

### 26.3 Critérios e limites

1. O compositor de cidade-base do Egito não recebe mais `DomainRecord[]` genérico.
2. A associação por referência de FoodExperience considera `scope`, `type` e `id`.
3. As referências `where_to_find` são percorridas com o tipo declarado no contrato.
4. Teste cobre colisão de ID entre escopos e preserva a associação FoodEditorial → FoodExperience → RestaurantEditorial → Place.
5. Typecheck, testes de domínio, E2E Egito/Marrocos e workflows aplicáveis devem passar no SHA exato da PR antes de sua aprovação.

**Limitações preservadas para próximas fatias:** `EditorialDomainRecord` é uma união TypeScript explícita validada por predicate no adapter, mas sua equivalência campo a campo com os JSON Schemas ainda precisa ser demonstrada ou gerada; `editorialDomainRecords` ainda filtra registros não reconhecidos; o fallback por título/nome permanece; outros consumidores das páginas ainda usam `DomainRecord` para famílias fora do escopo desta associação. Portanto, esta alteração fecha somente a fronteira do compositor Egito e não declara concluída a tipagem forte de domínio de ponta a ponta.


## 27. Associação de CityEditorial exclusivamente por referências canônicas

**Baseline consultado:** `main`, commit `5a68e617b3f21902203d764452217444685c98ac93a0a6cdb5db837a99344ad1` (merge da PR #688).

### 27.1 Evidência dos dados reais

A inspeção dos sete registros `CityEditorial` publicados nos dois pilotos confirmou referências canônicas em todos eles:

- Egito: Cairo/Gizé, Aswan e Luxor possuem `subject_refs` para o `Place` compartilhado e para o `VisitGroup` da respectiva base.
- Marrocos: Marrakech, Fez, Rabat e Casablanca possuem as mesmas duas relações tipadas, para `Place` e `VisitGroup`.

A seleção por título não é necessária para os dados vigentes. Além de duplicar uma relação já modelada, ela pode associar uma ficha à base errada quando títulos coincidem ou referências apontam para outro lugar.

### 27.2 Alteração implementada

- Os compositores de Egito e Marrocos selecionam `CityEditorial` somente quando existe referência correspondente ao `VisitGroup` da base ou ao `Place` principal.
- Removido o fallback por igualdade de título nos dois compositores.
- Preservadas as políticas contextuais restantes de cada destino, inclusive a regra gastronômica do Egito e a alocação transversal de gastronomia de Marrocos.
- Testes cobrem associação por referência canônica, rejeição de ficha com título coincidente mas referência não correspondente e ausência de associação quando nenhuma referência resolve.
- Nenhum registro editorial, schema, Publication Plan, conteúdo, mídia ou decisão de viagem foi alterado.

### 27.3 Critérios e limites

1. As sete fichas reais de cidade-base dos pilotos possuem referências a Place e VisitGroup.
2. Compositores não associam CityEditorial por título ou nome.
3. Referência válida a VisitGroup ou Place continua suficiente para associar a ficha à base correspondente.
4. Fichas com título igual, mas referências a outro Place/VisitGroup, não são associadas.
5. Testes e workflows aplicáveis devem passar no SHA exato da PR.

**Limite:** esta fatia não altera a política de associação de FoodEditorial por nome de FoodExperience do Egito, que é uma regra contextual distinta e permanece pendente de análise com os registros reais e cobertura de ambiguidade. Também não altera as associações de outras famílias editoriais.


## 28. Associação gastronômica do Egito exclusivamente por referências canônicas

**Baseline consultado:** `main`, commit `6124c9785c30411445a0d40213d3aaad822d8f4136241df070e194881c97ec03` (merge da PR #689).

### 28.1 Evidência dos registros vigentes

A inspeção dos seis registros `FoodEditorial` do Egito — Koshari, Ful medames e ta’ameya, culinária núbia, karkadeh, molokhia e fatta, e hamam mahshi — confirmou que todos possuem uma referência tipada para `FoodExperience`. Os seis registros correspondentes existem em `data/trips/egito/experiences.yaml`. Não há `FoodEditorial` nos quatro arquivos de cidade-base do Marrocos; a gastronomia marroquina permanece organizada de forma transversal, sem introduzir uma ficha paralela por cidade.

A associação por título/nome não é necessária para os dados atuais. Ela também pode esconder referência ausente, ambígua ou duplicada e selecionar um registro de domínio sem relação explícita.

### 28.2 Alteração implementada

- Removida a busca de `FoodExperience` por igualdade entre `FoodEditorial.title` e `FoodExperience.name`.
- A associação usa `resolveFoodExperience`, exigindo uma única referência tipada e resolvida por escopo, tipo e ID.
- Ausência de referência, múltiplas referências ou identidade duplicada não associam silenciosamente a ficha gastronômica.
- A relação `FoodExperience.where_to_find` → `RestaurantEditorial` agora compara escopo, tipo e ID completos da referência de restaurante, além de exigir a referência ao Place compartilhado da cidade-base.
- Mantida a regra contextual do Egito: FoodEditorial pode ser associado à base por Place direto ou pela cadeia FoodExperience → Restaurant → Place. A política transversal de Marrocos não foi alterada.
- Nenhum registro, conteúdo, imagem, evidência, schema, Publication Plan ou decisão de viagem foi modificado.

### 28.3 Critérios e limites

1. Os seis FoodEditorial reais do Egito possuem referência FoodExperience tipada e resolvível.
2. O compositor não associa FoodEditorial por igualdade de título/nome.
3. A resolução exige referência única e identidade não ambígua por escopo, tipo e ID.
4. A associação a restaurante exige correspondência integral da referência tipada e Place da base.
5. Testes cobrem ausência de referência, múltiplas referências e identidade duplicada, além da cadeia positiva existente.
6. Os workflows aplicáveis devem passar no SHA exato da PR.

**Limite:** esta fatia fecha a associação gastronômica no compositor de cidade-base do Egito. Não declara concluída a equivalência geral schema↔TypeScript, a validação de todos os registros ou a matriz integral de famílias editoriais. A união discriminada e os parsers continuam sob auditoria separada.


## 29. Origem das associações de excursões e destinos aninhados

**Baseline consultado:** `main`, commit `1ebca55d9fda1de7650b548f1be87cad79ce1e1d9281e52aecfb0abada6235ad` (merge da PR #690).

### 29.1 Defeitos identificados na origem

As páginas de Egito e Marrocos montavam `ExcursionCardItem` inline com associações incompletas:
- Egito escolhia a primeira referência de `stage_refs` cujo `type` fosse `Excursion`, sem validar escopo nem unicidade; resolvia o registro por tipo e ID, descartando o escopo.
- A cadeia entre excursões, destinos e fichas de atração comparava apenas `type`/ `id`, ou IDs isolados. Isso permitia colisões entre escopos e relações sem vínculo canônico.
- Marrocos reunia globalmente todas as Activities com `activity_type: excursion` e usava seus IDs para associar atrações, sem limitar a relação à origem e aos destinos da excursão exibida.
- A interface de apresentação recebia destinos sem referência de origem, impossibilitando auditar a associação depois da composição.

### 29.2 Correção da composição

Foi criado `apps/astro-preview/src/lib/excursion-card-composer.ts` como fronteira única de composição para os dois roteiros:
- Resolve VisitGroup, VisitGroup pai, Place e Excursion por referências completas `scope/type/id`, exigindo resolução única.
- No Egito, respeita a referência explícita `VisitGroup.stage_refs → Excursion`; quando um bate-volta não possui `stage_refs`, só infere a excursão quando origem e pelo menos um destino coincidem por referências tipadas completas e a candidata é única.
- Em Marrocos, onde os VisitGroups de bate-volta não têm `stage_refs`, a associação usa a referência canônica do VisitGroup pai, `Excursion.departure_base` e os destinos tipados. Ambiguidade não escolhe a primeira candidata.
- Valida que a base possui um único Place de origem, que a origem da Excursion corresponde a esse Place e que todos os destinos do VisitGroup estão contidos nos destinos canônicos da Excursion. Destinos adicionais da Excursion são preservados (por exemplo, Saqqara e Mênfis, embora o VisitGroup use Saqqara como destino representativo).
- Associa AttractionEditorial somente por referência exata ao Place de destino, sem comparar ID isolado ou título/nome.
- Mantém no view model as referências de VisitGroup, Excursion, origem e cada destino, além dos dados de apresentação.
- Remove das páginas a composição inline anterior; ambas usam o mesmo compositor. Não altera políticas editoriais distintas fora desta fronteira.

### 29.3 Testes e limites

O novo teste `apps/astro-preview/tests/excursion-card-composer.spec.ts` cobre:
1. associação marroquina por VisitGroup pai, origem e destino tipados;
2. associação egípcia por `stage_refs` e preservação de destinos múltiplos;
3. ambiguidade de excursões sem escolha arbitrária;
4. colisão de ID de Place entre escopos, rejeitando associação de atração;
5. origem divergente entre VisitGroup pai e Excursion.

Nenhum dado de viagem, schema, Publication Plan, conteúdo editorial, imagem, custo ou decisão foi alterado. A fatia corrige a origem da composição dos cards e deixa explícitas as referências usadas; não declara concluída a auditoria geral de todas as associações das páginas nem a equivalência integral schema↔TypeScript.


## 30. Contrato uniforme de associação VisitGroup → Excursion

**Baseline consultado:** `main`, commit `f0dd7e0909b0cd70236711c112ba1ce03c5108d92198a4ffb7e806146770e855` (merge da PR #691).

### 30.1 Divergência identificada após a PR #691

A PR #691 centralizou o compositor, mas a relação de domínio continuou assimétrica: Egito usava `VisitGroup.stage_refs` e Marrocos dependia de inferência por base/origem/destinos. Além disso, `stage_refs` misturava duas relações distintas: etapas de `RouteStage` em circuitos e associação de `Excursion` em bate-voltas.

**Contrato Editorial atualizado:** versão 3.4.

### 30.2 Contrato padronizado

- Criado o campo `VisitGroup.excursion_refs`, exclusivo para associação de bate-volta a excursão, com cardinalidade de exatamente uma referência tipada a `Excursion`.
- `VisitGroup.stage_refs` permanece destinado às etapas `RouteStage` dos circuitos itinerantes.
- Egito: Saqqara/Mênfis e Dendera passam a usar `excursion_refs`; Abu Simbel passa a ligar explicitamente seu VisitGroup ao registro Excursion já existente em `itinerary.yaml` e referenciado pelo DayPlan. O registro original permanece intacto: certeza `estimate`, modalidade `bus`, zero pernoites e exceção F04, sem inventar decomposição de duração por sentido ou confirmar operador.
- Marrocos: Meknes e a extensão opcional de Volubilis passam a declarar suas referências explícitas às Excursions já existentes em `experiences.yaml`. Volubilis permanece opcional e não é incorporada ao bate-volta principal de Meknes.
- O compositor compartilhado resolve exclusivamente `scope/type/id`; ausência, múltiplas referências ou inconsistência entre base/destinos produz diagnóstico, sem inferência.
- O conversor canônico `packages/domain/scripts/migrate-egypt.mjs` também emite `excursion_refs` para todos os bate-voltas gerados, preserva `status_state`/duração editorial e reutiliza a Excursion de Abu Simbel já criada a partir do DayPlan; para os demais resumos, cria somente o registro estrutural mínimo com transporte não especificado quando a fonte não informa modalidade.

### 30.3 Testes e preservação

- Testes de domínio cobrem ausência, cardinalidade múltipla e referência explícita válida.
- Testes do compositor cobrem resolução explícita nos dois roteiros, ausência de referência mesmo quando há candidata compatível, referências múltiplas, colisão de escopo, origem divergente e destinos incompletos.
- Nenhuma noite, data, destino, preço, imagem, plano de publicação ou decisão de viagem foi alterado. A alteração de Abu Simbel é apenas a ligação explícita ao registro canônico já existente; seus dados originais foram preservados.


## 31. Matriz de conformidade Egito × Marrocos — inventário transversal

**Baseline consultado:** `main`, commit `6ab449dc86447916420d133145fb386d7ffc345b8de4922ecd0dc08cc005a37e` (merge da PR #693, 01/01/2027).  
**Fontes normativas consultadas:** Protocolo Obrigatório de Execução das Skills v1.1; Skill de Apresentação Editorial v6.34; Contrato Editorial dos Roteiros v3.4; Contrato do Template Editorial Astro v2.1; Skill de Estratégia de Testes E2E v1.1.  
**Escopo desta matriz:** estrutura efetivamente encontrada nos agregados dos dois pilotos, schemas compartilhados, projeção de publicação e consumidores Astro. A matriz registra conformidade estrutural observável e lacunas de investigação; não equivale à validação campo a campo de todos os registros nem encerra a issue #651.

### 31.1 Matriz por família

| Conceito | Egito — estrutura efetiva | Marrocos — estrutura efetiva | Contrato canônico | Consumidor principal | Divergência/impacto observado | Tratamento |
|---|---|---|---|---|---|---|
| Viagem e janela | `manifest.yaml`: TripManifest, origem/destino/retorno e janela | `manifest.yaml`: mesma entidade e referências | `trip-manifest.schema.json`, `TripManifest` | `dataset-loader.ts`, `publication-composition.ts`, páginas Astro | Mesma estrutura; campos editoriais opcionais podem variar por conteúdo | Conforme; manter campos opcionais sem fallback hardcoded |
| Lugares | Referências a Place compartilhado em todos os agregados | Referências a Place compartilhado em todos os agregados | `place.schema.json`, referência `scope/type/id` | Loader, composição de publicação, compositores de base/circuito | Sem estrutura paralela observada; integridade depende de resolução completa da referência | Conforme no contrato; manter testes de colisão de escopo |
| Cidades-base e agrupamentos | `trip.yaml`: VisitGroup base, circuito e conexão | `trip.yaml`: VisitGroup base, circuito e day trips | `visit-group.schema.json` | `composeVisitGroupCollections`, `CityBase`, páginas de cada piloto | Tipos de agrupamento distintos representam contextos legítimos; não devem ser achatados em um único formato de visita | Conforme após validação das variantes; testar cardinalidades por tipo |
| Etapas de circuito | `RouteStage` e `VisitGroup.stage_refs` no circuito Aswan–Luxor | `RouteStage` e `VisitGroup.stage_refs` no circuito Atlas–Saara | `route-stage.schema.json` + `visit-group.schema.json` | `ItineraryCircuitPresentation`, `ItineraryCircuitPanel`, composição de rota | Mesma semântica; número de etapas e paradas difere por conteúdo | Conforme; `stage_refs` reservado a RouteStage |
| Bate-voltas e excursões | Saqqara/Mênfis, Abu Simbel e Dendera em VisitGroups com `excursion_refs` | Meknes e Volubilis em VisitGroups com `excursion_refs` | `excursion.schema.json`, `visit-group.schema.json` e Contrato Editorial v3.4 | `excursion-card-composer.ts`, `ExcursionCards` | Assimetria anterior eliminada na PR #693; nenhuma inferência por origem/destino permanece no compositor | Conforme no contrato; preservar estado primary/optional/suggestion |
| Atividades e calendário | `Activity` + `DayPlan` em `itinerary.yaml` | `Activity` + `DayPlan` em `itinerary.yaml` | `activity.schema.json`, `day-plan.schema.json` | `publication-composition.ts`, `DailyTimeline` | Conteúdo e sequência distintos, mas mesma modelagem | Conforme estruturalmente; auditar integridade de cada item_ref |
| Atrações | Fichas `AttractionEditorial` e atividades/Places de domínio; inventário declarado no Publication Plan | Fichas `AttractionEditorial` e atividades/Places de domínio; parte das fichas está no agregado `experiences.yaml` | `editorial-attraction.schema.json` e `activity.schema.json` | Adaptadores de domínio editorial, compositores de cidade/circuito e cartões de atração | A localização física dos registros entre agregados não é uniforme; não é divergência semântica por si só, pois o loader agrega os arquivos | Preservar organização quando válida; verificar cada subject_ref e Publication Plan |
| Gastronomia | `FoodExperience` em `experiences.yaml`, `FoodEditorial` e restaurantes em agregados próprios | `FoodExperience` e `FoodEditorial` em `experiences.yaml`, restaurantes em `stays-and-food.yaml` | `food-experience.schema.json`, `editorial-food.schema.json`, `restaurant.schema.json` | `editorial-domain-adapters.ts`, associação gastronômica e `EditorialSections` | Conteúdo e distribuição de arquivos diferem; não foi identificada estrutura paralela para o conceito | Conforme no modelo; verificar cadeias FoodExperience → Restaurant → Place |
| Restaurantes | `Restaurant` em `stays-and-food.yaml` e fichas editoriais correspondentes | `Restaurant` em `stays-and-food.yaml` e fichas editoriais correspondentes | `restaurant.schema.json`, `editorial-restaurant.schema.json` | Adaptador de domínio, `EditorialSections` | Mesmo contrato; inventários diferentes são legítimos | Conforme estruturalmente; validar referências e proveniência |
| Hospedagem | `Stay` em `stays-and-food.yaml` e `StayEditorial` | `Stay` em `stays-and-food.yaml` e `StayEditorial` | `stay.schema.json`, `editorial-stay.schema.json` | Adaptador de domínio, `EditorialSections` | Mesmo contrato; propriedades e recomendações distintas | Conforme estruturalmente; validar Place, área e estado de pesquisa |
| Regiões e áreas de hospedagem | `RegionEditorial` em `regions.yaml` | `RegionEditorial` em `stays-and-food.yaml` | `editorial-region.schema.json` | Composição de regiões e cartões de hospedagem | Mesmo tipo, arquivos de origem diferentes; isso não deve produzir componente ou schema específico por destino | Conforme estruturalmente; confirmar todas as subject_refs e media_refs |
| Transporte local | Registros `LocalTransportEditorial` em `local-transport.yaml`, com opções, estado e evidências | Não foi encontrado registro `LocalTransportEditorial` nem campo `local_transport` nos agregados atuais `trip.yaml`, `experiences.yaml`, `stays-and-food.yaml` e `transport.yaml` | `editorial-local-transport.schema.json`; adicionalmente, `editorial-city.schema.json` e `CityEditorial.sections.local_transport?: string[]` ainda permitem uma representação textual paralela | `CityBase`/seções editoriais e componentes de transporte | Não há uso atual de `local_transport` nos agregados de Marrocos examinados, mas o contrato de CityEditorial ainda permite a forma antiga como lista de strings. Isso mantém uma porta para reintroduzir a divergência entre ficha estruturada e texto livre | Auditar consumidores e proveniência do campo legado; remover a propriedade do schema/tipo somente após comprovar ausência de registros e consumidores e preservar conteúdo válido |
| Deslocamentos entre bases e opções de transporte | `TransportLeg` e `TransportOptionGroup` em arquivos de transporte | `TransportOptionGroup` e `TransportLeg` em arquivos de transporte | `transport-leg.schema.json`, `transport-option-group.schema.json` | `IntercityRoute`, `TransportExecutionSection`, composição de publicação | Organização e cobertura de alternativas diferem; comparar por tipo de trecho, não por igualdade de contagem | Conforme no modelo; auditar todos os trechos e alternativas |
| Voos internacionais | Evidências e opções em `transport-options.yaml`, com relações ao percurso | Conteúdo de voo em agregados de transporte e evidências | Contratos de transporte e Evidence | Seção transversal de transporte e preparação | A presença/organização de comparativos não é simétrica; requer confronto de cobertura e fontes, não novo tipo por destino | Investigar completude, origem REC, escalas, bagagem e status; não presumir reserva |
| Orçamento | `TripBudgetSummary` e `BudgetItem` em `budget.yaml` | Mesmos tipos em `budget.yaml` | `trip-budget-summary.schema.json`, `budget-item.schema.json` | `TripBudgetSummary`, composição de publicação e adaptador de BudgetItem | Mesma estrutura e moeda-base BRL; valores/categorias diferem legitimamente | Conforme estruturalmente; verificar referências incluídas/opcionais e somatórios |
| Vistos, documentos e contatos | `VisaRequirement`, `EmergencyContact` e narrativas em `preparation.yaml` | Mesmos tipos em `preparation.yaml` | `visa-requirement.schema.json`, `emergency-contact.schema.json`, `narrative-block.schema.json` | `VisaCard`, `EmergencyContacts`, `CultureSafety` | Estados de visto e contatos diferem por país; diferenças de conteúdo justificadas | Conforme estruturalmente; verificar atualidade e reconfirmação das evidências |
| Cultura, etiqueta e segurança | NarrativeBlock e documentos narrativos migrados | NarrativeBlock em `preparation.yaml` | `narrative-block.schema.json` | `CultureSafety` | Conteúdo específico por destino; mesma família narrativa | Conforme estruturalmente; manter fontes, data e estado de reconfirmação |
| Mídia e créditos | `MediaAsset` + `MediaUsage` em `media.yaml` | Mesma estrutura em `media.yaml` | `media-asset.schema.json`, `media-usage.schema.json` | Loader de mídia, galeria, cards e template | Papéis, quantidade e imagens diferem; preservar URI, crédito, licença, alt e relação com assunto | Conforme estruturalmente; validar integridade e não reutilização indevida |
| Evidências e proveniência | `Evidence`, `traceability.json` e Publication Plan | `Evidence`, Publication Plan e `editorial-traceability.json` | `evidence.schema.json`, schema de Publication Plan e contratos de rastreabilidade | Validação de domínio/publicação e documentação de auditoria | Arquivos auxiliares de rastreabilidade não têm nomenclatura simétrica; verificar se cobrem o mesmo conjunto de relações | Investigar equivalência e cobertura; não unificar nomes sem necessidade |
| Seleção e publicação | `publication.yaml`, inventário declarado como completo | `publication.yaml`, inventário declarado como completo | `publication-plan.schema.json`, `PublicationPlan` | `validatePublicationPlan`, `composePublicationDocument`, template Astro | Ambos usam o schema compartilhado; `schema_version` declarado é 1.0.0 no Egito e 0.1.0 em Marrocos. O schema aceita qualquer versão semântica, então não há falha de validação demonstrada, mas há inconsistência de convenção/versionamento a esclarecer | Investigar origem e autoridade da versão; não alterar até identificar política de versionamento |
| Página e composição | `egito/index.astro` usa CityBase, compositores de grupos/excursões e componentes transversais | `marrocos/index.astro` usa o mesmo CityBase, compositores de grupos/excursões e componentes transversais | Contrato Template Astro v2.1 e view models compartilhados | Componentes Astro compartilhados e adaptadores de domínio → apresentação | As páginas ainda mantêm composição local e seleções específicas; diferenças podem ser legítimas, mas a responsabilidade editorial deve migrar para compositores compartilhados | Investigar cada bloco local; não duplicar CityBase nem uniformizar políticas contextuais sem justificativa |

### 31.2 Constatações que alteram a ordem das próximas fatias

1. **Associação de excursões padronizada:** a PR #693 foi integrada no commit `6ab449dc86447916420d133145fb386d7ffc345b8de4922ecd0dc08cc005a37e`. O contrato vigente é `excursion_refs`; a seção 29 descreve a fase anterior e deve ser lida como histórico, não como comportamento atual.
2. **Transporte local ainda tem contrato permissivo residual:** embora os agregados atuais de Marrocos não usem `local_transport`, `editorial-city.schema.json` e `CityEditorial.sections` ainda permitem `sections.local_transport` como lista de strings. Isso é uma segunda representação potencial ao lado de `LocalTransportEditorial`; precisa ser auditada e descontinuada com prova de ausência de consumidores/dados antes de remoção. A ausência atual de ficha marroquina não autoriza criar conteúdo artificial nem tratar TransportOptionGroup intermunicipal como substituto.
3. **Arquivos de agregação não são contratos:** registros de uma mesma família aparecem em arquivos físicos diferentes entre os pilotos. O loader agrega os envelopes e valida cada registro pelo schema da família; a localização do arquivo só deve ser padronizada se houver benefício operacional demonstrado.
4. **Publication Plan:** ambos os pilotos usam o mesmo schema e validador, mas declaram versões diferentes em `schema_version`. O schema atual aceita qualquer versão semântica; a diferença deve ser resolvida pela política normativa, não por edição isolada dos dados.
5. **A matriz ainda não prova tipagem forte de ponta a ponta:** `DomainRecord` permanece aberto com index signature `[key: string]: unknown`; `TypedReference.type` continua string; `parseEditorialRecord` faz assertion após validação Ajv; `editorialDomainRecords` filtra famílias reconhecidas para uma união parcial. Esses limites exigem trabalho de contrato/tipagem separado e testes de equivalência schema↔TypeScript.
6. **A validação da publicação não substitui a auditoria dos campos:** Publication Plan confirma seleção e cobertura editorial, mas não demonstra sozinho integridade de cada relação interna, consistência de campos ou paridade de dados entre famílias.

### 31.3 Próximas fatias propostas

| Ordem | Fatia | Resultado verificável |
|---|---|---|
| 1 | Fechar contratos discriminados para os registros de domínio usados por compositores e adaptadores | Tipos específicos derivados/validados contra schemas; remoção progressiva de `DomainRecord` genérico apenas nos limites cobertos; testes de tipos e parsing |
| 2 | Provar equivalência schema ↔ TypeScript e eliminar descarte silencioso de registros não reconhecidos | Parser reporta tipos desconhecidos/incompatíveis; fixtures cobrem cada família e campos obrigatórios |
| 3 | Auditar contratos internos de view models e casts nas páginas | Adaptadores explícitos e tipados; nenhuma coerção permissiva mascara dados ausentes |
| 4 | Concluir auditoria campo a campo dos registros, referências e Publication Plans | Matriz preenchida com contagens, IDs, consumidores e evidência por família; diferenças classificadas como legítimas ou defeitos |
| 5 | Implementar guardas transversais de regressão e executar validação integral | Testes detectam divergência entre os pilotos, validam todos os registros e comprovam dependência domínio → apresentação |

**Limite desta etapa:** a matriz consolida o inventário estrutural e prioriza lacunas comprovadas. Não declara a auditoria #651 concluída, não altera dados de viagem e não autoriza novas migrações de roteiros. As próximas alterações de código devem ser fatias independentes com baseline, contratos, testes e evidência de CI próprios.
