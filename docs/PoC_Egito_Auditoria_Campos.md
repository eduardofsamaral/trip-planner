# PoC Egito — Auditoria de cobertura campo a campo

**Versão:** 0.1 — auditoria da fixture sintética após cobertura das 22 famílias  
**Referência auditada:** main em `5ca7ba3e937f67ac51da161f18c761224a7da0bd4f385dbb02208bea8bed2a51`  
**Fonte de dados:** exclusivamente `semantic-adapter-complex-synthetic.md` e `semantic-adapter-complex-synthetic.json`. Nenhum roteiro real foi lido.

## 1. Resultado executivo

A fixture contém registros para as **22/22 famílias** declaradas em `schemaByType`, distribuídos em 31 registros (incluindo 7 Places, 2 Decisions, 2 Evidence e 2 TransportLeg).

A auditoria das propriedades de primeiro nível dos 22 schemas encontrou:

- **228 propriedades declaradas** no total, contando `id` e `type`;
- **180 propriedades presentes** em pelo menos um registro sintético da respectiva família;
- **48 propriedades opcionais ausentes** da fixture;
- **65 regras com mapeamentos**, que produzem **68 caminhos de destino distintos** em 20 famílias;
- `VisitGroup` e `TransitConnection` não têm campos mapeados diretamente da fonte: seus registros são montados no plano de migração sintético para testar relações e integridade.

Todos os campos obrigatórios dos schemas estão presentes nos registros correspondentes. As 48 propriedades ausentes são opcionais; a ausência não é, por si só, defeito nem autorização para inventar valores. A fixture não pretende preencher todo campo opcional: ela deve representar somente o que a fonte sintética fornece ou o que o plano de transformação constrói explicitamente.

**Limite importante:** propriedade presente no registro-base não significa que tenha sido extraída do Markdown. Parte do conteúdo é pré-preenchida no plano JSON. A cobertura de tipos e a validação AJV não provam, isoladamente, que cada valor de negócio tenha proveniência na fonte.

## 2. Inventário por família

A coluna “presentes” indica propriedades de primeiro nível presentes em pelo menos um registro daquela família. “Mapeadas” conta caminhos de destino distintos alimentados por regras explícitas da fonte; não conta identidade, referências ou valores apenas pré-preenchidos.

| Família | Registros | Propriedades | Presentes | Mapeadas | Opcionais ausentes |
|---|---:|---:|---:|---:|---|
| Activity | 1 | 12 | 8 | 1 | start_local, end_local, notes, crosses_midnight |
| BudgetItem | 1 | 13 | 10 | 3 | quantity, category, booking_status |
| DayPlan | 1 | 14 | 10 | 1 | summary, is_rest_day, notes, crosses_midnight |
| Decision | 2 | 8 | 8 | 1 | — |
| AttractionEditorial | 1 | 9 | 8 | 2 | summary |
| CityEditorial | 1 | 8 | 6 | 8 | media_refs, evidence_refs |
| FoodEditorial | 1 | 8 | 6 | 6 | media_refs, evidence_refs |
| RestaurantEditorial | 1 | 9 | 7 | 3 | media_refs, evidence_refs |
| StayEditorial | 1 | 9 | 7 | 1 | media_refs, evidence_refs |
| EmergencyContact | 1 | 14 | 11 | 8 | phone, locality_refs, notes |
| Evidence | 2 | 11 | 7 | 2 | observed_at, valid_until, reconfirm_before, notes |
| Excursion | 1 | 12 | 10 | 1 | exception_code, exception_justification |
| FoodExperience | 1 | 8 | 8 | 6 | — |
| MediaAsset | 1 | 9 | 8 | 1 | mime_type |
| MediaUsage | 1 | 9 | 8 | 1 | caption |
| Place | 7 | 8 | 6 | 1 | timezone, coordinates |
| Restaurant | 1 | 8 | 8 | 5 | — |
| RouteStage | 1 | 10 | 6 | 4 | transport, overnights, group, overnight_allocations |
| Stay | 1 | 11 | 11 | 8 | — |
| TransitConnection | 1 | 8 | 8 | 0 | — |
| TransportLeg | 2 | 13 | 10 | 5 | notes, overnight, shared_by |
| VisitGroup | 1 | 17 | 6 | 0 | start_date, end_date, parent_group, notes, stage_refs, travel_hours_each_way, effective_visit_hours, exception_justification, access_difficulty, overnight_allocations, exception_review_required |
| **Total** | **31** | **228** | **180** | **68** | **48** |

## 3. Seções editoriais aninhadas

As propriedades de `sections` são auditadas separadamente, pois contam como um único campo de primeiro nível no inventário anterior.

| Família editorial | Campos presentes ou mapeados | Campos ainda ausentes |
|---|---|---|
| AttractionEditorial | observation (mapeado) | experience, access_and_cost, opening_hours, precautions, itinerary_integration, estimated_duration, when_to_visit |
| CityEditorial | cultural_identity, heritage, atmosphere, gastronomy, experiences, route_role (mapeados) | — |
| FoodEditorial | context (pré-preenchido); ingredients, allergens, where_to_find, meal_period (mapeados) | consumption, caveats |
| RestaurantEditorial | context, specialties (pré-preenchidos); opening_hours, payment_methods (mapeados) | price_range, location_access, suitability |
| StayEditorial | profile, advantages, limitations (pré-preenchidos) | location_and_surroundings, rooms_and_services, price_and_conditions, suitability |

Não se deve converter os campos pré-preenchidos em evidência de extração. Em particular, StayEditorial ainda só recebe o título por mapeamento; resumo e seções estão no registro-base da fixture.

## 4. Interpretação das lacunas

As lacunas pertencem a categorias diferentes:

1. **Campos condicionais:** por exemplo `Activity.start_local/end_local`, `DayPlan.is_rest_day`, `TransportLeg.overnight` e `VisitGroup.access_difficulty`. Só devem ser preenchidos quando a fonte realmente os expressar ou quando uma regra derivada aprovada os calcular.
2. **Dados geográficos opcionais:** `Place.timezone/coordinates`. Não inferir coordenadas nem fuso apenas pelo nome.
3. **Dados de validade de evidência:** `Evidence.observed_at/valid_until/reconfirm_before`. Não inventar datas de validade ou observação.
4. **Condições excepcionais:** `Excursion.exception_code/exception_justification`. Devem existir apenas quando a condição correspondente se aplicar; F04 já tem regra de domínio específica.
5. **Campos editoriais opcionais:** seções de atrações, gastronomia, restaurantes e hospedagem. A ausência deve permanecer explícita até que a fonte forneça conteúdo.
6. **Relações e identidade:** campos como IDs, `scope`, referências entre registros e estruturas de ligação podem ser produzidos pelo plano de transformação, mas precisam de regra e rastreabilidade próprias; não são texto editorial extraído.

## 5. Riscos e ações necessárias antes da fonte real

- Separar no relatório de migração os campos extraídos, pré-existentes no plano, derivados por regra, referenciados e ausentes.
- Não aceitar um registro-base pré-preenchido como prova de que o parser/adaptador preservou o valor da fonte.
- Adicionar testes sintéticos direcionados para os ramos condicionais com consequência semântica: quantidades e unidade de custo, evidência com validade, excursões com exceção, cronologia com horários/fuso, alocações de pernoite, campos de mídia/licença e dados de contato/localidade.
- Testar arrays e objetos aninhados com proveniência por elemento, não apenas pelo caminho-pai.
- Revisar os campos editoriais ausentes contra a gramática real somente depois da autorização para ler a fonte.
- Não preencher os 48 campos ausentes apenas para aumentar cobertura. A meta é provar comportamento correto quando o campo existe, quando não existe e quando é obrigatório por uma condição.

## 6. Próximo gate

**Gate em andamento:** ampliar testes sintéticos por condição e demonstrar a distinção entre extração, pré-preenchimento, derivação e ausência.

**Ainda bloqueado:** leitura de `trips/egito.md`, comparação da gramática real e conversão de registros reais. Exige autorização explícita.

**Ainda não iniciado:** integração editorial no site, equivalência funcional/visual, corte tecnológico, publicação e limpeza de legado.

## 7. Metodologia e limites de contagem

A contagem de propriedades usa a lista `properties` de cada schema de domínio e compara a presença das chaves de primeiro nível nos registros da fixture daquela família. Para famílias com vários registros, “presentes” é a união das chaves entre esses registros. Os campos `id` e `type` entram na contagem; `scope` não entra porque é metadado do envelope/fixture, não propriedade do schema de domínio.

“Mapeadas” conta caminhos de destino de regras com `target.kind = record`, deduplicados por família e JSON Pointer. Um mesmo valor de origem pode alimentar mais de um destino (por exemplo, nome e título editorial), e um campo aninhado conta como caminho próprio. A contagem não é uma taxa de cobertura nem mede qualidade semântica.

As propriedades de `sections` são contabilizadas na seção 3, fora do total de propriedades de primeiro nível. Campos derivados, referências, identidade e valores pré-preenchidos devem ser distinguidos da extração textual em relatórios de migração futuros.

A auditoria foi realizada sobre a fixture complexa sintética e os schemas presentes no commit de referência indicado no cabeçalho. Ela não inspeciona ocorrências, frequência, gramática ou conteúdo de qualquer roteiro real.
