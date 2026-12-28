# Ownership de campos: domínio e conteúdo editorial

## Regra central

Cada fato tem uma única fonte de verdade. Entidades de domínio guardam identidade, atributos verificáveis e relações. Registros editoriais referenciam essas entidades e guardam interpretação, contexto e experiência. `sections` não é um contêiner genérico: só agrupa conteúdo narrativo que tenha desenvolvimento editorial próprio.

## Matriz de propriedade

| Informação | Fonte canônica | Tratamento editorial |
|---|---|---|
| Ingredientes, alergênicos e período de refeição | `FoodExperience` | Não duplicar em `FoodEditorial.sections` |
| Categoria gastronômica | `FoodExperience.category` | Vocabulário controlado; sem `category_label` |
| Onde encontrar uma comida | `FoodExperience.where_to_find` | Relação com `Restaurant`; não repetir em `FoodEditorial` |
| Área/bairro | `Restaurant.area` / `Stay.area` → `Place` | Sem `area_label`; Place aceita district, neighborhood e locality |
| Endereço físico | `Place.address` | Não embutir como fonte canônica em texto editorial |
| Horários e meios de pagamento | `Restaurant` | A ficha pode explicar ressalvas, não repetir os mesmos valores |
| Nível de preço | `Restaurant.price_level` | Classificação comparativa, não faixa monetária |
| Preços observados | `BudgetItem` | Referenciar por `price_refs`, com moeda, escopo e evidência |
| Duração típica da visita | `AttractionEditorial.typical_visit_duration` | Atributo estruturado fora de `sections`; distinto de `Activity.duration_minutes` |
| Melhor janela de visita | `AttractionEditorial.best_visit_window` | Atributo fora de `sections` |
| Contexto, experiência, cuidados e adequação | Registro editorial | Permanecem em `sections` quando narrativos |

## Contrato por família

- **AttractionEditorial:** observação, experiência, acesso, precauções e integração no roteiro são editoriais. Duração típica, melhor janela e referências de custo são atributos próprios fora de `sections`. `Activity.duration_minutes` continua representando uma atividade concreta planejada.
- **FoodEditorial:** contexto cultural, experiência de consumo e ressalvas são editoriais. Categoria, ingredientes, alergênicos, período e locais onde encontrar pertencem a `FoodExperience`.
- **RestaurantEditorial:** contexto, especialidades, adequação e orientação de acesso podem ser editoriais. Área, endereço, horários, pagamentos e classificação de preço pertencem ao domínio; preços observados são `BudgetItem` referenciados.
- **StayEditorial:** perfil, vantagens, limitações, serviços e adequação são editoriais. Área e preço pertencem a `Stay`/`Place`; não repetir valores em texto.
- **CityEditorial:** identidade, atmosfera, patrimônio, experiências e papel no percurso permanecem editoriais.

## Relações e apresentação

`subject_refs` liga a ficha editorial à entidade canônica. `area`, `where_to_find`, `cost_refs` e `price_refs` são relações/refs, não texto livre. O renderer pode compor rótulos a partir das relações. `PublicationPlan.sections` organiza a publicação e não deve ser confundido com `record.sections`, que contém narrativa editorial.

## Migração

Esta revisão altera contratos e validações. Registros reais de Egito e Marrocos permanecem intocados. A migração deverá mapear cada ocorrência para a entidade canônica, criar Places de bairro/área somente com fonte suficiente, preservar evidências e atualizar consumidores Astro no mesmo lote. Nenhuma área, categoria, duração ou preço deve ser inferido para preencher lacunas.
