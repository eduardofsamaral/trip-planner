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
