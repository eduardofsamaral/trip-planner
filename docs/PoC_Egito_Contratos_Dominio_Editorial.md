# Proposta de contratos — domínio e conteúdo editorial da PoC do Egito

**Versão:** 1.4 — estimativas por categoria e conversão cambial documentada  
**Data:** 26/12/2026  
**Base documental:** matriz v0.2 integrada à `main` pela PR #396; SHA da `main` após o merge: `0ae7c0cb27dadf0cfed241b5c0c1782e3eee42e8dcae18a74a1432e450e66c4e`  
**Matriz de origem:** `docs/PoC_Egito_Matriz_Rastreabilidade.md` v0.2  
**Fonte legada protegida:** `trips/egito.md`, SHA `f0d7f82c05b963692a0ca5d91c3297e7267be53ec5e357c5ba234f04a853ff4d`

## 1. Objetivo e status desta proposta

**Status atualizado em 26/12/2026:** os sete pontos da seção 12 foram aprovados; schemas/fixtures contratuais foram integrados pela PR #398 e validadores semânticos pela PR #399. A PR #400 integrou a fixture sintética isolada de migração e seus testes de rastreabilidade/validação. Nenhum dado real foi convertido.

Definir contratos conceituais e exemplos para as lacunas identificadas na matriz de rastreabilidade. O objetivo é permitir revisão semântica antes de alterar schemas, validadores, componentes ou dados.

**Este documento é uma proposta de contrato, não uma implementação nem uma autorização de migração.** Os nomes e formatos abaixo são candidatos v0.1. A validação desta proposta deve preceder a criação de schemas JSON, tipos TypeScript e fixtures executáveis.

### Fora do escopo

- Criar ou converter registros de produção do Egito.
- Alterar `trips/egito.md`, Marrocos ou qualquer outro roteiro.
- Alterar schemas existentes, componentes, Skills, Jekyll/Astro, workflows ou publicação.
- Decidir novamente rota, bases, noites, excursões, custos ou reservas.
- Fazer deploy, corte tecnológico ou limpeza do legado.

## 2. Princípios estruturais

1. **Domínio canônico e conteúdo editorial são camadas distintas.** O domínio guarda identidade, relações e fatos únicos; a camada editorial guarda a explicação e a experiência apresentadas ao viajante.
2. **Referências estáveis e tipadas.** Fichas editoriais referenciam Place, Activity, Restaurant, Stay, FoodExperience ou Excursion por IDs tipados. Não copiam nome/localização/fatos canônicos como segunda fonte de verdade.
3. **Fichas editoriais tipadas, não um campo genérico de texto.** Atrações, gastronomia, restaurantes, hospedagens e cidades têm estruturas próprias, coerentes com suas funções e componentes.
4. **Preservação de riqueza.** Percurso, observação, acesso e custo, cuidados, integração ao roteiro, ingredientes, alérgenos, horários e demais campos editoriais relevantes não podem ser achatados em um parágrafo genérico.
5. **Renderer independente.** O contrato editorial não deve depender de Liquid, Jekyll, Astro, HTML ou de um componente específico. Adaptadores de apresentação podem transformar os dados, sem se tornarem a fonte de verdade.
6. **Sem promoção indevida de estado.** Sugestão, estimativa, comparação, decisão aprovada, reserva e confirmação são estados diferentes.
7. **Ausência é explícita.** Não inventar coordenadas, preços, horários, licenças, contatos, duração ou evidências para satisfazer campos obrigatórios.
8. **Histórico e proveniência.** Afirmações variáveis e decisões devem manter evidências, datas e relações com a fonte original.

## 3. Relações gerais

```text
TripManifest
 ├── Trip-level MediaUsage ──> MediaAsset
 ├── DayPlan ──> Activity / TransportLeg / Excursion
 ├── BudgetItem ──> (opcional) entidade relacionada
 ├── EmergencyContact
 └── EditorialContent (coleção tipada)
       ├── AttractionEditorial ──> Place + Activity
       ├── FoodEditorial ──> FoodExperience
       ├── RestaurantEditorial ──> Restaurant + Place
       ├── StayEditorial ──> Stay + Place
       └── CityEditorial ──> Place + VisitGroup
```

A relação é de referência, não de cópia. Por exemplo, o nome e a localização do Templo de Philae pertencem a `Place`; a atividade de visita pertence a `Activity`; a ficha editorial explica a experiência e aponta para ambos.

## 4. Contrato editorial tipado — `EditorialContent`

### 4.1 Envelope comum

`EditorialContent` é o nome do conjunto/discriminador, não uma entidade que aceite qualquer estrutura arbitrária. Recomenda-se uma união discriminada de tipos editoriais:

Campos comuns propostos:

| Campo | Tipo/semântica | Regra |
|---|---|---|
| `id` | ID estável | Único no escopo da viagem |
| `type` | discriminador | Um dos tipos editoriais abaixo |
| `title` | texto curto | Título editorial; não substitui o nome canônico |
| `subject_refs` | lista de referências tipadas | Um ou mais registros canônicos relacionados |
| `summary` | síntese curta | Opcional; não deve repetir a ficha |
| `classification` | classificação editorial controlada | Opcional; somente valores definidos pela família correspondente |
| `media_refs` | referências a MediaUsage | Opcional; mídia específica da ficha |
| `evidence_refs` | referências a Evidence | Para afirmações factuais variáveis ou verificáveis |
| `sections` | estrutura tipada específica | Conteúdo principal, sem HTML/Liquid como contrato |

### 4.2 Famílias editoriais

| Tipo proposto | Referência canônica | Conteúdo que deve preservar |
|---|---|---|
| `AttractionEditorial` | Place e, quando aplicável, Activity | Observação; percurso/experiência; acesso e custo; cuidados; integração ao roteiro; duração estimada; quando visitar; prioridade editorial; fontes e mídia |
| `FoodEditorial` | FoodExperience | Contexto cultural; experiência de consumo; ressalvas narrativas. Categoria, ingredientes, alergênicos, período e relações de onde encontrar permanecem em `FoodExperience`. |
| `RestaurantEditorial` | Restaurant e Place | Proposta e contexto; especialidades; faixa de preço; horário; pagamento; localização/acesso; adequação; fontes |
| `StayEditorial` | Stay e Place | Perfil; localização e entorno; quartos/serviços relevantes; vantagens; limitações; preço e condições observadas; classificação de adequação; fontes |
| `CityEditorial` | Place e VisitGroup | Identidade cultural/geográfica; patrimônio; atmosfera; gastronomia; experiências; função na rota sem reduzir a cidade a mero ponto logístico |

A cobertura acima é uma matriz inicial de responsabilidades, não uma substituição das fichas normativas. Na formalização dos campos de cada família, `AttractionEditorial` deve ser conferida com a Skill de Atrações; `FoodEditorial` e `RestaurantEditorial` com a Skill de Gastronomia (mantendo prato e estabelecimento como fichas distintas); `StayEditorial` com a Skill de Hospedagem; e a composição/publicação de todas as famílias com a Skill de Apresentação e o Contrato Editorial. Campos obrigatórios, nomenclaturas e componentes devem ser fechados contra essas fontes antes dos schemas, sem generalizar estruturas específicas nem perder campos existentes.

A ficha de atração não deve ser modelada como descrição longa de `Place`. Uma mesma atração pode ter mais de uma Activity (por exemplo, visita diurna e visita guiada), mas a identidade física do local permanece única. Uma ficha pode referenciar ambas se isso representar uma única narrativa editorial; caso contrário, fichas distintas devem explicitar o foco.

### 4.3 Exemplo — Templo de Philae

Exemplo ilustrativo de relação entre camadas; não é registro aprovado para migração:

```yaml
# Domínio canônico
- id: place:egypt:philae-temple
  type: Place
  scope: shared
  name: Templo de Philae
  place_type: archaeological_site
  country_code: EG
  parent:
    scope: shared
    type: Place
    id: place:egypt:aswan

- id: activity:egypt:visit-philae
  type: Activity
  scope: trip
  title: Visita ao Templo de Philae
  activity_type: sightseeing
  place:
    scope: shared
    type: Place
    id: place:egypt:philae-temple

# Conteúdo editorial rico
- id: editorial:egypt:philae-visit
  type: AttractionEditorial
  scope: trip
  title: Templo de Philae
  subject_refs:
    - scope: shared
      type: Place
      id: place:egypt:philae-temple
    - scope: trip
      type: Activity
      id: activity:egypt:visit-philae
  classification: must_see
  sections:
    observation: "Contexto histórico e características do complexo."
    experience:
      - "Percurso pelo conjunto monumental."
      - "Travessia de barco como parte do acesso."
    access_and_cost:
      access: "Acesso por embarcação; operação e ingresso devem permanecer discriminados."
      cost_refs:
        - scope: trip
          type: BudgetItem
          id: budget:egypt:philae-ticket
    precautions:
      - "Confirmar operação e condições do barco com evidência atual."
    itinerary_integration: "Visita durante a estadia na base de Aswan."
    estimated_duration: null
    best_time: null
  media_refs: []
  evidence_refs: []
```

Os valores `null` e textos ilustrativos não são dados do roteiro. Na implementação, campo desconhecido deve ser omitido ou marcado como pendente segundo o contrato; não preencher por inferência. O exemplo demonstra que a ficha conserva a estrutura editorial enquanto os fatos de lugar, atividade e orçamento continuam em registros próprios.

### 4.4 Conteúdo estruturado e HTML

O conteúdo editorial deve ser serializável e validável. HTML pode continuar sendo produzido por adaptadores/renderer, mas não deve ser armazenado como único contrato semântico. Para campos com subestrutura, usar objetos/listas tipados; não permitir um array irrestrito de blocos com propriedades arbitrárias. O contrato pode evoluir para blocos editoriais reutilizáveis somente se houver necessidade demonstrada por mais de uma família e sem perda de semântica.

## 5. Orçamento — `BudgetItem` com faixa

### 5.1 Campos propostos

| Campo | Tipo/semântica | Regra |
|---|---|---|
| `id`, `type` | identidade e discriminador | `type: BudgetItem` |
| `label` | texto | Descrição objetiva do item |
| `amount_min` | número ≥ 0 | Limite inferior da faixa |
| `amount_max` | número ≥ 0 | Limite superior da faixa |
| `currency` | ISO 4217 | Obrigatório; não inferir pelo símbolo |
| `cost_scope` | escopo unitário | Manter vocabulário controlado atual |
| `quantity` | número positivo | Opcional; multiplicador somente quando explicitamente definido |
| `certainty` | estado de certeza | Distinguir fato, estimativa, sugestão e confirmação |
| `category` | categoria | Opcional |
| `related_entity` | referência tipada | Opcional |
| `booking_status` | estado de reserva | Independente de certeza e recomendação |
| `evidence_refs` | referências | Sustentação da faixa e data de observação |

**Semântica monetária proposta:** `amount_min` e `amount_max` representam os limites do valor por unidade do `cost_scope` declarado. Quando o valor for exato, `amount_min = amount_max`. `quantity` representa o número de unidades daquele escopo e só pode gerar subtotal derivado quando estiver explícita e semanticamente compatível. Não calcular subtotal com quantidade desconhecida.

Regras:
- `amount_min <= amount_max`.
- Nunca substituir uma faixa por média, ponto médio ou valor único.
- Não somar moedas diferentes sem conversão sustentada por taxa e data explícitas.
- Não incluir extras fora do escopo da cesta.
- Totais mínimo/máximo só podem ser derivados quando todos os itens incluídos tiverem moeda, escopo e quantidade compatíveis e conhecidos.
- Valores observados, estimados e confirmados mantêm certeza/evidência próprias.

### 5.2 Exemplo

```yaml
- id: budget:egypt:philae-ticket
  type: BudgetItem
  scope: trip
  label: Ingresso do Templo de Philae
  amount_min: 750
  amount_max: 822
  currency: EGP
  cost_scope: per_person
  quantity: 2
  certainty: estimate
  category: attractions
  related_entity:
    scope: shared
    type: Place
    id: place:egypt:philae-temple
  booking_status: not_booked
  evidence_refs: []
```

Os números acima são ilustrativos de uma divergência citada na matriz, não uma tarifa validada nem um preço atual. A implementação deve manter cada fonte e sua data; uma faixa não deve ocultar a divergência entre fontes.

### 5.3 Contrato agregado — `TripBudgetSummary`

O total da viagem não é um `BudgetItem`. `BudgetItem` permanece como custo unitário, com faixa, moeda, escopo, quantidade, certeza e evidências. O agregado é um registro próprio `TripBudgetSummary`, referenciado e validado separadamente.

Campos:
- `party_size`, `duration_days` e `duration_nights`: escopo quantitativo do planejamento.
- `base_currency`: moeda em que o total consolidado poderá ser apresentado.
- `status`: `incomplete` ou `complete`.
- `contingency_percent`: contingência prevista, aplicada somente quando a consolidação estiver completa.
- `included_item_refs`: lista explícita de custos incluídos no cenário-base.
- `optional_item_refs`: custos opcionais, separados do subtotal principal.
- `missing_categories`: categorias ainda não modeladas ou sem dados suficientes.
- `exchange_rates`: taxas datadas e sustentadas por Evidence para conversões entre moedas.
- `amount_min`/`amount_max`: total consolidado na moeda-base; obrigatórios somente quando `status: complete`.

Regras semânticas:
1. No máximo um resumo por viagem.
2. Referências incluídas/opcionais devem apontar para `BudgetItem`, sem duplicidade nem sobreposição.
3. Custos incluídos e opcionais exigem `quantity` explícita; para `per_person`, a quantidade deve corresponder a `party_size`.
4. Moedas distintas não podem ser somadas sem taxa explícita, data e Evidence.
5. Resumo incompleto não publica total consolidado; pode apresentar subtotais separados por moeda.
6. A contingência não transforma estimativas em cotações nem itens opcionais em custos do cenário-base.
7. O renderer consome o resumo e os itens por referência; não seleciona IDs fixos nem interpreta conteúdo legado.

A composição de publicação expõe `budgetSummary`, `includedBudgetItems`, `optionalBudgetItems`, `budgetSubtotals` nativos e `budgetCategoryTotals` convertidos para a moeda-base por taxas datadas sustentadas por Evidence. O preview apenas apresenta os dados compostos, discrimina incluídos/opcionais, preserva moeda e escopo e sinaliza categorias pendentes. Estimativas modeladas por categoria podem compor um resumo completo de planejamento, desde que todas as categorias estejam cobertas e as conversões tenham evidência; isso não significa cotação ou reserva. O total global inclui a contingência declarada.

## 6. Contatos de emergência — `EmergencyContact`

Entidade própria, distinta de Restaurant, Place ou texto editorial.

| Campo | Tipo/semântica | Regra |
|---|---|---|
| `id`, `type` | identidade e discriminador | ID estável; `EmergencyContact` |
| `service_type` | enum controlado | Polícia, ambulância, bombeiros, consulado, assistência, seguradora ou outro |
| `name` | texto | Nome oficial ou designação do serviço |
| `contact_kind` | enum | `official` ou `informational` |
| `phone` | texto | Preservar formato internacional/local como publicado |
| `channels` | lista | Telefone, SMS, app, e-mail, formulário ou outro |
| `jurisdiction` | texto/código | País, região ou jurisdição atendida |
| `locality_refs` | referências Place | Opcional; área de cobertura não deve ser inferida |
| `availability` | texto/estrutura | Horário e condição de atendimento conforme fonte |
| `languages` | lista | Idiomas explicitamente informados |
| `source_refs` | referências Evidence | Fonte, data de consulta e validade |
| `notes` | texto | Limitações e instruções relevantes |

Regras:
- Contato oficial e referência informativa não são equivalentes; o renderer deve distingui-los.
- Não apresentar número sem fonte verificável, jurisdição e data de consulta.
- Não presumir disponibilidade 24h nem idioma.
- Quando houver mais de um canal, preservar a finalidade de cada canal.
- Informação vencida ou sem fonte não pode aparecer como contato oficial vigente.

Exemplo ilustrativo:

```yaml
- id: emergency:egypt:ambulance
  type: EmergencyContact
  scope: trip
  service_type: ambulance
  name: Serviço de ambulância
  contact_kind: official
  phone: "+20 [número a validar]"
  channels:
    - type: phone
      purpose: emergency
  jurisdiction: Egito
  availability:
    status: "requires_verification"
  languages: []
  source_refs: []
  notes: "Exemplo de estrutura; não usar como contato operacional."
```

## 7. Excursões com múltiplos destinos — `Excursion`

### 7.1 Alteração conceitual

Substituir o destino singular por `destinations`, uma lista **ordenada** de referências tipadas a Places. Não manter simultaneamente `destination` e `destinations` como fontes concorrentes após a migração do contrato.

Campos essenciais propostos:
- `departure_base`: referência à base de partida (Place ou VisitGroup, a decidir na formalização do schema; recomendação: Place quando a origem física for a cidade).
- `destinations`: lista ordenada, mínimo de um Place.
- `transport_mode`: modo principal ou modalidade de referência; não implica contratação.
- `travel_hours_each_way`: duração por sentido, somente quando sustentada.
- `effective_visit_hours`: duração efetiva no destino, se conhecida.
- `overnight_count`: número de pernoites efetivamente previstos para a excursão.
- `exception_code` e `exception_justification`: justificativa e código de regra excepcional; não usar como atalho para ignorar a regra geral.
- `certainty`: certeza do plano, independente da decisão editorial.

A ordem dos destinos é semântica: Saqqara → Mênfis e Abydos → Dendera não podem ser convertidos em listas sem ordenação. A excursão é uma entidade; os Places são entidades separadas. Alternativas de transporte não selecionadas não se tornam TransportLegs efetivos.

### 7.2 Exemplo — Abu Simbel

```yaml
- id: excursion:egypt:abu-simbel
  type: Excursion
  scope: trip
  title: Excursão compartilhada a Abu Simbel
  departure_base:
    scope: shared
    type: Place
    id: place:egypt:aswan
  destinations:
    - scope: shared
      type: Place
      id: place:egypt:abu-simbel
  transport_mode: bus
  travel_hours_each_way: 3.5
  overnight_count: 0
  exception_code: F04
  exception_justification: "Exceção de duração longa previamente aprovada para Abu Simbel desde Aswan."
  certainty: estimate  # certeza da duração estimada, não estado da decisão

- id: decision:egypt:abu-simbel-shared-excursion
  type: Decision
  scope: trip
  subject:
    scope: trip
    type: Excursion
    id: excursion:egypt:abu-simbel
  decision: "Manter excursão compartilhada desde Aswan, sem pernoite."
  rationale: "Decisão previamente aprovada; a duração longa é exceção específica F04."
  decided_at: "[data da decisão a recuperar da fonte de histórico]"
  status: active
```

O exemplo separa a certeza da estimativa de duração (`certainty: estimate`) do estado da decisão. A aprovação já existente é representada por um registro `Decision` que aponta para a excursão; a data precisa ser recuperada da fonte de histórico, não inventada. Assim, a excursão compartilhada desde Aswan e sem pernoite permanece aprovada, sem reabrir a escolha nem transformar a exceção em regra geral. A aprovação da decisão não significa reserva ou contratação.

## 8. Mídia vinculada à viagem

### 8.1 Regra proposta

Manter `MediaAsset` como identidade do arquivo e `MediaUsage` como uso contextual. Adicionar ao `TripManifest` uma lista explícita de referências `media_refs` para usos pertencentes à viagem. Para esses usos, `MediaUsage.subject` ausente significa **a própria viagem**, e não um Place fictício. Para imagens de atrações, restaurantes, hospedagens ou cidades, `subject` aponta para a entidade correspondente.

Papéis de capa e galeria usam os valores já existentes (`hero`, `gallery`). A visibilidade continua explícita no `MediaUsage`; não criar uma política nova por registro além do que já existe.

### 8.2 Exemplo

```yaml
# TripManifest (fragmento)
media_refs:
  - scope: trip
    type: MediaUsage
    id: media-usage:egypt:trip-hero

# Registros
- id: media-asset:egypt:hero-nile
  type: MediaAsset
  scope: trip
  uri: /assets/trips/egypt/nile-hero.webp
  media_type: image
  credit: "[crédito]"
  license: "[licença verificada]"
  source_uri: "[origem]"
  alt_default: "Vista do Rio Nilo"

- id: media-usage:egypt:trip-hero
  type: MediaUsage
  scope: trip
  asset:
    scope: trip
    type: MediaAsset
    id: media-asset:egypt:hero-nile
  role: hero
  position: 0
  alt: "Vista do Rio Nilo"
  visibility: public
```

URIs, crédito, licença e texto alternativo acima são placeholders. A ausência de `subject` é deliberada e identifica mídia da viagem. Não publicar sem verificação de origem, relevância contextual, licença e visibilidade.

## 9. Plano diário — `DayPlan`

### 9.1 Responsabilidade

`DayPlan` representa a estrutura editorial/cronológica do dia, não uma segunda cópia das atividades e transportes. A origem atual é `days:` no front matter de `trips/egito.md`; o include `daily-timeline` é consumidor, não origem dos dados.

O schema atual já tem `day_number`, `local_date`, `timezone`, `activity_refs` e `transport_refs`, mas as duas listas independentes não preservam necessariamente a ordem intercalada entre atividade e deslocamento. Propõe-se uma lista única `entries` com sequência explícita.

### 9.2 Campos propostos

- `day_number`: inteiro único e sequencial.
- `local_date`: data local quando conhecida.
- `timezone`: identificador IANA da base/localidade, quando conhecido.
- `base_ref`: referência à base do dia; ausência permitida para dia de trânsito sem base.
- `kind`: categoria do dia (base, transit, excursion, rest ou outro valor controlado).
- `title` e `summary`: síntese editorial curta, preservando conteúdo existente.
- `entries`: lista ordenada de `DayPlanEntry`, cada uma contendo `sequence`, `item_ref` (Activity, TransportLeg ou Excursion) e, se disponível, uma janela temporal.
- `overnight_place`: Place onde a noite ocorre, se explicitamente conhecida.
- `notes`: particularidades do dia.
- `is_rest_day` e `crosses_midnight`: indicadores com semântica explícita.

A entrada do dia não deve copiar duração, preço, origem/destino ou descrição completa da entidade referenciada. Horários locais sem data/offset permanecem horários locais; não convertê-los em instantes absolutos por inferência.

### 9.3 Exemplo

```yaml
- id: day-plan:egypt:day-04
  type: DayPlan
  scope: trip
  day_number: 4
  local_date: "2027-10-04"
  timezone: Africa/Cairo
  base_ref:
    scope: shared
    type: Place
    id: place:egypt:aswan
  kind: excursion
  title: Abu Simbel
  summary: "Excursão compartilhada previamente aprovada desde Aswan."
  entries:
    - sequence: 1
      item_ref:
        scope: trip
        type: Excursion
        id: excursion:egypt:abu-simbel
  overnight_place:
    scope: shared
    type: Place
    id: place:egypt:aswan
  is_rest_day: false
  crosses_midnight: false
```

Data e número do dia são apenas ilustrativos e não devem ser copiados para o Egito sem conferência da fonte. O exemplo demonstra referência única à excursão e manutenção da noite em Aswan.

## 10. Regras de validação cruzada

Além da validação JSON Schema, o domínio deve validar relações e invariantes:

| Código proposto | Regra | Severidade |
|---|---|---|
| `editorial-subject-type` | Cada tipo editorial só aceita referências dos tipos canônicos permitidos | Bloqueante |
| `editorial-subject-required` | Ficha editorial deve apontar para ao menos um sujeito canônico | Bloqueante |
| `editorial-duplicate-facts` | Fatos canônicos não podem ser divergentes quando repetidos na ficha | Bloqueante ou aviso conforme campo |
| `editorial-classification-valid` | Classificação pertence ao vocabulário da família editorial | Bloqueante |
| `budget-range-order` | `amount_min <= amount_max` | Bloqueante |
| `budget-currency-valid` | Moeda ISO 4217 válida | Bloqueante |
| `budget-quantity-scope` | Quantidade só multiplica unidade compatível | Bloqueante |
| `budget-total-safe` | Total derivado não mistura moeda, escopo ou quantidade desconhecidos | Bloqueante |
| `emergency-source-required` | Contato oficial exige fonte verificável e data de consulta | Bloqueante |
| `emergency-expired-source` | Contato sem validade atual não é apresentado como vigente | Bloqueante |
| `excursion-destination-order` | Destinos são lista ordenada, sem duplicação acidental | Bloqueante |
| `excursion-base-type` | Base de partida resolve para Place/base permitida | Bloqueante |
| `excursion-long-duration-exception` | Duração acima do limite geral exige código e justificativa documentados | Bloqueante |
| `excursion-abu-simbel-preservation` | Fixture de Abu Simbel mantém excursão aprovada, Aswan, zero pernoites e F04 | Bloqueante |
| `trip-media-subject` | Uso sem subject é vinculado à viagem pelo manifesto; não exige Place fictício | Bloqueante |
| `media-license-publication` | Mídia pública exige licença/crédito/origem avaliados segundo política editorial | Bloqueante |
| `day-entry-order` | Entradas do dia têm sequência única e crescente | Bloqueante |
| `day-entry-reference-type` | Entry referencia apenas Activity, TransportLeg ou Excursion | Bloqueante |
| `day-entry-reference-exists` | Todas as referências resolvem | Bloqueante |
| `day-plan-date-window` | Data local não ultrapassa janela da viagem | Bloqueante |
| `day-plan-overnight-consistency` | Pernoite do dia é coerente com a alocação única de noites | Bloqueante |
| `day-plan-no-duplicate-details` | DayPlan não duplica campos de entidades referenciadas | Aviso/bloqueante conforme campo |
| `trip-manifest-media-ref` | Cada media_ref resolve para MediaUsage do escopo correto | Bloqueante |

**Status após a PR #399 — validadores semânticos:**

Implementado em `validateDomain`:
- `editorial-subject-required`, `editorial-subject-type` e `editorial-classification-valid`; as referências são resolvidas pelo validador geral.
- A validação estrutural dos schemas editoriais rejeita atributos canônicos indevidamente colocados em `sections` por meio de `additionalProperties: false`. A antiga regra runtime `editorial-duplicate-facts` foi supersedida; não documentar nem reintroduzir essa regra como mecanismo vigente.
- `budget-range-order`, `budget-currency-valid` (códigos ISO 4217 reconhecidos pelo runtime) e `budget-quantity-scope` (escopo de custo reconhecido).
- `emergency-source-required` e `emergency-expired-source` para contatos oficiais.
- `excursion-base-membership`, `excursion-destination-duplicate`, `excursion-long-duration-exception`, `excursion-f04-insufficient-visit` e `excursion-abu-simbel-preservation`.
- `day-entry-order` e `day-plan-overnight-consistency`; a resolução dos `item_ref` é feita pelo validador geral. A presença de listas legadas junto de `entries` gera aviso `day-plan-no-duplicate-details`.
- `trip-media-subject` e `media-license-publication`; as referências do manifesto e dos ativos são resolvidas pelo validador geral.
- As regras preexistentes de janela de viagem, limite de 30 dias, evidências, IDs, referências e alocação única de pernoites permanecem ativas.

**Limites explícitos desta implementação:**
- `editorial-duplicate-facts` compara apenas campos que têm correspondência canônica inequívoca nas estruturas atuais; não infere equivalência entre textos editoriais e campos semanticamente diferentes.
- `budget-quantity-scope` confirma que `cost_scope` é um dos escopos reconhecidos. Não existe `quantity_unit` no contrato atual para validar uma dimensão de quantidade independente.
- `budget-total-safe` permanece adiado: ainda não existe contrato canônico de total agregado que defina escopo, moeda e tratamento de quantidades. Nenhum total é calculado ou inferido.
- A consistência de pernoite compara apenas local e data quando a alocação declara explicitamente um Place; não inventa alocação ausente.
- A validação de mídia pública verifica presença de licença, crédito e origem; a avaliação jurídica/contextual da licença continua sendo revisão editorial, não uma inferência automática.


## 11. Fixtures mínimas para validar os contratos

Antes de converter qualquer dado do Egito, preparar fixtures sintéticas independentes do roteiro real:

1. Ficha editorial válida de atração com Place + Activity.
2. Ficha editorial sem referência canônica (deve falhar).
3. Ficha editorial com tipo de referência incompatível (deve falhar).
4. Ficha editorial com fatos canônicos conflitantes (deve falhar ou emitir aviso definido).
5. BudgetItem exato com min=max (deve passar).
6. BudgetItem em faixa válida (deve passar).
7. BudgetItem com min>max (deve falhar).
8. Soma de orçamento com moedas diferentes (não deve produzir total).
9. EmergencyContact oficial com fonte e data (deve passar).
10. EmergencyContact oficial sem fonte/data (deve falhar).
11. Excursion com um destino (deve passar).
12. Excursion com dois destinos em ordem preservada (deve passar).
13. Excursion longa sem exceção (deve falhar).
14. Excursion Abu Simbel com F04, base Aswan e zero pernoites (deve passar).
15. MediaUsage sem subject referenciado no manifesto (deve ser reconhecido como mídia da viagem).
16. MediaUsage de atração com subject Place (deve passar).
17. Mídia pública sem licença/origem exigida (deve falhar na validação de publicação).
18. DayPlan com Activity e TransportLeg intercalados em entries ordenadas (deve passar).
19. DayPlan com sequência duplicada (deve falhar).
20. DayPlan com referência inexistente ou tipo proibido (deve falhar).
21. DayPlan com data fora da janela (deve falhar).
22. Duas alocações de pernoite para a mesma data (deve falhar).
23. Manifesto com media_ref inexistente (deve falhar).
24. Serialização e leitura round-trip sem perda de ordem, faixa, referências ou conteúdo editorial.

## 12. Decisões técnicas aprovadas

As sete decisões abaixo foram aprovadas em 26/12/2026. São decisões de desenho de contrato e não alteram decisões de viagem:

1. **EditorialContent — aprovado:** união discriminada de `AttractionEditorial`, `FoodEditorial`, `RestaurantEditorial`, `StayEditorial` e `CityEditorial`. Prato e restaurante permanecem distintos; cada família tem schema próprio e referências de sujeito tipadas.
2. **BudgetItem — aprovado:** `amount_min`/`amount_max` representam faixa por unidade de `cost_scope`; valor exato usa min=max; `quantity` é multiplicador explícito. A ordem da faixa e compatibilidade de totais são validações semânticas.
3. **EmergencyContact — aprovado:** entidade própria, tipos de serviço/canal controlados, jurisdição e disponibilidade explícitas. Contato `official` exige referência a Evidence e `verification_date`.
4. **Excursion — aprovado:** `departure_base` referencia `Place`; `destinations` é lista ordenada, não vazia, de `Place`. A pertença à cidade-base e a ausência de duplicação são validações semânticas.
5. **Media — aprovado:** `TripManifest.media_refs` referencia `MediaUsage`; ausência de `subject` identifica mídia da própria viagem, sem Place fictício.
6. **DayPlan — aprovado:** `entries` é a única sequência cronológica, intercalando referências tipadas a `Activity`, `TransportLeg` e `Excursion`. As listas separadas deixam de integrar o contrato canônico.
7. **Vocabulários — aprovado:** manter `certainty` como `fact`, `estimate`, `suggestion` e `confirmed`; `planned` pertence a `planning_status`. Prioridades são específicas por família; hospedagem preserva `recommended`, `alternative`, `less_suitable`, `reference` e `excluded`.

## 13. Gate de aceite

O aceite dos sete pontos foi concedido. Para esta etapa, o gate exige schemas JSON Schema draft 2020-12, testes sintéticos cobrindo os 24 cenários, compatibilidade com os schemas existentes e preservação da fonte original. Os cenários entre registros foram implementados na PR #399, com testes sintéticos. Os limites ainda não cobertos estão discriminados na seção 10; em particular, totais orçamentários agregados e avaliação jurídica/contextual de licenças não são inferidos.

A execução aprovada está dividida em PRs pequenas: contratos/schemas e testes sintéticos (PR #398, mesclada); validadores semânticos (PR #399, mesclada); fixture sintética isolada de migração (PR #400, mesclada). A especificação do processo de transformação está documentada em `docs/PoC_Egito_Plano_Transformacao.md`; a revisão da matriz por ocorrência é o próximo gate. Nenhuma fixture extraída do roteiro real foi criada. Nenhuma conversão de registros reais, alteração do roteiro, publicação ou limpeza do legado está autorizada nesta etapa. Nenhuma PR será mesclada sem autorização explícita.

## 14. Referências internas consultadas

- `docs/PoC_Egito_Matriz_Rastreabilidade.md` v0.2, integrada à `main` pela PR #396.
- `docs/Contrato_Editorial_Roteiros.md` (contrato editorial vigente).
- `packages/domain/schemas/domain/budget-item.schema.json`.
- `packages/domain/schemas/domain/day-plan.schema.json`.
- `packages/domain/schemas/domain/excursion.schema.json`.
- `packages/domain/schemas/domain/media-asset.schema.json` e `media-usage.schema.json`.
- `packages/domain/schemas/trip-manifest.schema.json`.
- `packages/domain/src/semantic-validation.ts`.

Os schemas atuais foram consultados como baseline e permanecem inalterados nesta proposta.


## 15. Fixtures sintéticas de migração isoladas — PR #400 (mesclada)

A fixture `packages/domain/fixtures/migration/egypt-synthetic.json` é um cenário artificial de origem e destino, criado exclusivamente para testar o contrato de migração. Os nomes, descrições, contatos, valores e ativos são dados fictícios; não foram extraídos de `trips/egito.md` nem de outro roteiro.

A fixture contém:
- um snapshot de origem sintético, com estrutura mínima representativa;
- uma matriz explícita de JSON Pointers de origem para referências tipadas de destino;
- um agregado esperado com manifesto, catálogo compartilhado e registros de viagem;
- relações entre Place, VisitGroup, Activity, Excursion, DayPlan, AttractionEditorial, BudgetItem, Evidence, EmergencyContact, MediaAsset e MediaUsage.

Os testes `packages/domain/tests/migration-fixtures.test.ts` verificam:
1. identificação explícita da fixture como sintética;
2. resolução dos caminhos de origem e das referências de destino;
3. validação de cada registro e do manifesto contra os schemas canônicos;
4. ausência de problemas semânticos bloqueantes no conjunto relacionado;
5. preservação da ordem cronológica, semântica de valor exato/faixa e propriedade de mídia da viagem.

**Limite importante:** esta etapa não implementa um conversor, não afirma que o mapeamento sintético seja suficiente para o roteiro real e não autoriza inferência de dados ausentes. A fixture serve como contrato executável para uma etapa posterior de desenho/revisão do processo de transformação. `trips/egito.md` permanece somente leitura e fora do diff.


## 16. Plano de transformação — especificação de processo

A PR #400 foi mesclada com CI completo: 109 testes aprovados; Playwright responsivo aprovou 88 verificações em quatro viewports (desktop, tablet, mobile e mobile estreito), sem falhas ou itens ignorados. O build Jekyll e as validações de DOM também passaram. A publicação foi ignorada.

A especificação do processo de transformação foi iniciada em `docs/PoC_Egito_Plano_Transformacao.md`. O documento define proveniência por unidade, classificação de conteúdo, pipeline em memória, regras de transformação, tratamento de ambiguidades, validação, dry-run, paridade e gates de autorização.

**Limite desta etapa:** o plano não implementa conversor e não autoriza a conversão real. O próximo gate é a revisão da matriz origem → destino por ocorrência, atualizando os estados à luz dos schemas e validadores já integrados. `trips/egito.md` continua somente leitura, sem alterações.
