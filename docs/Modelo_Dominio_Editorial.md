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
| Melhor janela de visita | `AttractionEditorial.best_visit_window` | Atributo fora de `sections` |
| Contexto, experiência, cuidados e adequação | Registro editorial | Permanecem em `sections` quando narrativos |

## Contrato por família

- **AttractionEditorial:** observação, experiência, acesso, precauções e integração no roteiro são editoriais. Duração típica (`typical_visit_duration`), melhor janela (`best_visit_window`) e referências de custo (`cost_refs`) são atributos próprios fora de `sections`. `Activity.duration_minutes` continua representando uma atividade concreta planejada.
- **FoodEditorial:** contexto cultural, experiência de consumo e ressalvas são editoriais. Categoria, ingredientes, alergênicos, período e locais onde encontrar pertencem a `FoodExperience`.
- **RestaurantEditorial:** contexto, adequação e orientação de acesso podem ser editoriais. Especialidades, área, endereço, horários, pagamentos e classificação de preço pertencem ao domínio; preços observados são `BudgetItem` referenciados por `price_refs`.
- **StayEditorial:** perfil, área pesquisada, vantagens, limitações, serviços e adequação permanecem editoriais no contrato vigente. Não inferir nem projetar `Stay.area` sem uma migração aprovada de ponta a ponta.
- **CityEditorial:** identidade, atmosfera, patrimônio, experiências e papel no percurso permanecem editoriais.

## Relações e apresentação

`subject_refs` liga a ficha editorial à entidade canônica. `area`, `where_to_find`, `cost_refs` e `price_refs` são relações/refs, não texto livre. O renderer pode compor rótulos a partir das relações. `PublicationPlan.sections` organiza a publicação e não deve ser confundido com `record.sections`, que contém narrativa editorial.

## Migração

Esta revisão altera contratos e validações. Registros reais de Egito e Marrocos permanecem intocados. A migração deverá mapear cada ocorrência para a entidade canônica, criar Places de bairro/área somente com fonte suficiente, preservar evidências e atualizar consumidores Astro no mesmo lote. Nenhuma área, categoria, duração ou preço deve ser inferido para preencher lacunas.
