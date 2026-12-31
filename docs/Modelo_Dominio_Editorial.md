# Ownership de campos: domínio e conteúdo editorial

## Regra central

Cada fato tem uma única fonte de verdade. Entidades de domínio guardam identidade, atributos verificáveis e relações. Registros editoriais referenciam essas entidades e guardam interpretação, contexto e experiência. `sections` não é um contêiner genérico: só agrupa conteúdo narrativo que tenha desenvolvimento editorial próprio.

## Matriz de propriedade

| Informação | Fonte canônica | Tratamento editorial |
|---|---|---|
| Ingredientes, alergênicos e período de refeição | `FoodExperience` | Não duplicar em `FoodEditorial.sections` |
| Categoria gastronômica | `FoodExperience.category` | Vocabulário controlado; sem `category_label` |
| Onde encontrar uma comida | `FoodExperience.where_to_find` | Relação com `Restaurant`; não repetir em `FoodEditorial` |
| Área/bairro de restaurante | `Restaurant.area` → `Place` | Sem `area_label` em `RestaurantEditorial.sections`; Place aceita district, neighborhood e locality |
| Área/bairro de hospedagem | `StayEditorial.sections.area_label` | Preservar a localização pesquisada no editorial; não projetar `Stay.area` até contrato e renderer aprovados |
| Endereço físico | `Place.address` | Não embutir como fonte canônica em texto editorial |
| Especialidades do restaurante | `Restaurant.specialties` | Classificação/lista factual; não duplicar em `RestaurantEditorial.sections` |
| Horários e meios de pagamento | `Restaurant.opening_hours_note` / `Restaurant.payment_methods` | A ficha pode explicar divergências e ressalvas, não repetir os valores |
| Nível de preço | `Restaurant.price_level` | Classificação comparativa, não faixa monetária |
| Preços observados de restaurantes | `BudgetItem` + `RestaurantEditorial.price_refs` | Não armazenar faixa monetária em `sections.price_range` |
| Preços observados | `BudgetItem` | Referenciar por `price_refs`, com moeda, escopo e evidência |
| Duração típica da visita | `AttractionEditorial.typical_visit_duration` | Atributo estruturado fora de `sections`; distinto de `Activity.duration_minutes` |
| Melhor janela de visita | `AttractionEditorial.best_visit_window` | Atributo objetivo fora de `sections`; não concatenar justificativa narrativa |
| Justificativa da janela de visita | `AttractionEditorial.best_visit_window_note` | Nota editorial complementar, exibida em hierarquia tipográfica secundária |
| Contexto, experiência, cuidados e adequação | Registro editorial | Permanecem em `sections` quando narrativos |

## Contrato por família

- **AttractionEditorial:** observação, experiência, acesso, precauções e integração no roteiro são editoriais. Duração típica (`typical_visit_duration`), melhor janela (`best_visit_window`) e referências de custo (`cost_refs`) são atributos próprios fora de `sections`. `Activity.duration_minutes` continua representando uma atividade concreta planejada.
- **FoodEditorial:** contexto cultural, experiência de consumo e ressalvas são editoriais. Categoria, ingredientes, alergênicos, período e locais onde encontrar pertencem a `FoodExperience`. A ficha pode também referenciar o `Place` da cidade-base como contexto geográfico, sem copiar atributos da localidade.
- **RestaurantEditorial:** contexto, adequação e orientação de acesso podem ser editoriais. Especialidades, área, endereço, horários, pagamentos e classificação de preço pertencem ao domínio; preços observados são `BudgetItem` referenciados por `price_refs`.
- **StayEditorial:** perfil, área pesquisada, vantagens, limitações, serviços e adequação permanecem editoriais no contrato vigente. Não inferir nem projetar `Stay.area` sem uma migração aprovada de ponta a ponta.
- **CityEditorial:** identidade, atmosfera, patrimônio, experiências e papel no percurso permanecem editoriais.

## Relações e apresentação

`subject_refs` liga a ficha editorial à entidade canônica. `area`, `where_to_find`, `cost_refs` e `price_refs` são relações/refs, não texto livre. O renderer pode compor rótulos a partir das relações. `PublicationPlan.sections` organiza a publicação e não deve ser confundido com `record.sections`, que contém narrativa editorial.

## Excursões, localidades e atrações

A regra é universal: Excursion representa a experiência de deslocamento e visita fora da cidade-base; Place representa cada localidade ou sítio visitado; AttractionEditorial representa cada monumento, museu, sítio ou ponto específico de interesse dentro de um Place. Um bate-volta nunca deve ser modelado como AttractionEditorial.

A relação entre excursão, localidades e atrações deve ser tipada e explícita. A composição pública agrupa as atrações relacionadas sob cada Place de destino dentro do card da excursão. Não inferir relações por título, proximidade textual ou coincidência de nomes.

Atrações de uma excursão não integram a lista de atrações locais da cidade-base. Cada atração aparece uma única vez, no contexto de visita correto. VisitGroup não deve duplicar os atributos canônicos da Excursion; quando necessário para organização editorial, deve referenciá-la, sem manter uma segunda fonte de verdade para título, destinos, duração ou logística.

## Migração

As regras de domínio, modelagem, apresentação, conteúdo e validação são universais e independem do estado de migração de cada roteiro. A migração individual é responsável por adequar integralmente o roteiro legado a todas as regras vigentes.

Não se mantém um padrão legado permanente nem se antecipam alterações transversais nos roteiros ainda não migrados. A adequação de cada legado ocorre no escopo da sua própria migração, preservando conteúdo, fontes, evidências, decisões e estados válidos. Nenhum dado ausente deve ser inferido para preencher lacunas.

Antes da implementação, auditar divergências em cinco dimensões: domínio e relações; atributos versus narrativa editorial; composição e apresentação; integridade e proveniência do conteúdo; validação automatizada. Corrigir as divergências encontradas no mesmo lote da migração e incluir critérios e testes observáveis para cada regra aplicável.


## NarrativeBlock — conteúdo narrativo transversal

Use `NarrativeBlock` para conteúdo discursivo transversal com desenvolvimento próprio, que não pertence a uma ficha de Place, Attraction, City ou outra entidade. A família admite os temas `culture`, `etiquette` e `safety`; cada bloco possui título, resumo, orientações curtas, fontes individualizadas, data de verificação, estado da fonte e instrução de reconfirmação. Blocos de segurança exigem `safety_level`.

O Publication Plan seleciona e ordena os registros. O renderer não lê Markdown para selecionar ou publicar conteúdo. Não duplicar em NarrativeBlock fatos canônicos já mantidos em registros de domínio.
