# Recorte de ocorrências — PUBLIC-01 da PoC do Egito

**Versão:** 0.2 — decisão de identidade aplicada e refinamento dos contratos, sem dry-run  
**Base:** `main` após PR #424, commit `5473ebcc2746a847f6aaab2020793495014987035ed998677824e687d5c36784`  
**Fonte protegida:** `trips/egito.md`, SHA-256 `421079cbed7ce19f75d26b74592c49ef1fd4c3d82dd90998a10207203a98943e`  
**Escopo:** PUBLIC-01; adicionados dois Places canônicos; fonte, renderer e publicação permanecem inalterados.

## 1. Objetivo e limite

Selecionar um recorte pequeno que represente as cinco famílias editoriais já contratadas — cidade, atração, gastronomia, restaurante e hospedagem — e identificar, por ocorrência, os registros canônicos existentes, os destinos editoriais, as lacunas e as condições para um dry-run fiel.

Este documento conclui apenas a seleção/análise inicial do recorte. **Não é conversão, aprovação de conteúdo, persistência ou autorização de publicação.** O próximo passo deve avançar para registros estruturados concretos. O dry-run é uma validação curta de implementação, não uma nova fase de auditoria extensa.

## 2. Ocorrências selecionadas

| Família | Ocorrência-fonte e localizador estável | Destino editorial | Estado do domínio canônico | Pendência/bloqueio |
|---|---|---|---|---|
| Cidade | PUBLIC-01 → Cairo/Gizé → seção de perfil e logística; campos já rastreados nas linhas 532, 544 e 547 | `egypt-2027:editorial:cairo-gize` (`CityEditorial`) | `Place: place:city:cairo-giza` e `VisitGroup: egypt-2027:visit-group:cairo-gize` existem; a ficha foi integrada pela PR #424 | Reutilizar a ficha existente. Ela cobre apenas três campos narrativos e não representa bairros, hospedagem, atrações ou todo o capítulo. |
| Atração | PUBLIC-01 → Cairo/Gizé → Atrações e experiências → Gizé e entorno → card `experience-card` com título “Planalto de Gizé e Esfinge”; captures `attraction_1_intro`, `attraction_1_essential`, `attraction_1_detail_1` a `attraction_1_detail_6` e `experience_egypt_indicators_01` | `AttractionEditorial` ligada a `Place` + `Activity` | Existe `Place: place:attraction:pyramids-giza` e `Activity: egypt-2027:activity:day-03` | O domínio agora distingue `place:attraction:pyramids-giza`, `place:attraction:giza-plateau` e `place:attraction:great-sphinx`, todos filhos da cidade Cairo/Gizé. A visita planejada continua como Activity composta; a ficha editorial poderá referenciar os três Places e a Activity, sem colapsar as identidades. |
| Gastronomia | PUBLIC-01 → Cairo/Gizé → Gastronomia → card “Koshari (كشري)”; captures `food_egypt_koshari_metadata`, `food_egypt_koshari_composition`, `food_egypt_koshari_consumption` e `food_egypt_koshari_where` | `FoodEditorial` ligada a `FoodExperience` | Não existe `FoodExperience` real para Koshari no dataset atual | Refinar o registro `FoodExperience` para nome, descrição culinária, ingredientes documentados, alergênicos sustentados e período de consumo; não inferir contaminação cruzada como alérgeno confirmado. A `FoodEditorial` mantém contexto cultural, experiência de consumo, ressalvas, composição explicativa e instruções de confirmação. O campo `where_to_find` referencia Restaurant somente após o registro do estabelecimento estar resolvido. Não duplicar ingredientes/alérgenos em sections quando já canônicos. |
| Restaurante | PUBLIC-01 → Cairo/Gizé → Restaurantes → card “Koshary Abou Tarek”; captures `aboutarek_hours`, `aboutarek_prices` e `aboutarek_payment`, além dos parâmetros do include | `RestaurantEditorial` ligada a `Restaurant` + `Place` | Existe o Place da cidade Cairo/Gizé; não existe registro Restaurant para o estabelecimento | Refinar `Restaurant` com identidade do estabelecimento, Place da cidade, certeza e somente atributos canônicos estáveis/confirmados. Como o schema não comporta endereço, telefone ou preços detalhados, estes permanecem em Evidence e/ou conteúdo editorial até haver contrato apropriado. `RestaurantEditorial` preserva especialidade da casa, endereço e contato oficial como conteúdo referenciado, divergência de horários (07h–01h vs. 09h–00h), ausência de horário oficial, preços de tamanhos listados por terceiro (EGP 55–110, não faixa geral oficial) e pagamento por cartão não confirmado. Não preencher `price_level` com base em preço de um tamanho de prato. O vínculo com Koshari é relação de onde encontrar, não fusão prato–estabelecimento. |
| Hospedagem | PUBLIC-01 → Aswan → Bairros e hospedagem → Comparação de hospedagens → include `trip/stay-card.html` com `name="Obelisk Nile Hotel"` | `StayEditorial` ligada a `Stay` + `Place` | Existe o Place da cidade Aswan; não existe Place específico nem registro Stay para a propriedade | Refinar `Stay` como propriedade/candidata com `stay_type`, `place`, prioridade e certeza coerentes; não registrar preço/currency como cotação para as datas quando a fonte só oferece tarifa pública por categoria. `StayEditorial` preserva localização, adequação à base, categoria de quarto, comodidades explicitamente confirmadas, limitações, condições e ressalvas. Criar Places próprios apenas quando a identidade/localização da propriedade estiver resolvida. Obelisk Nile Hotel e Obelisk Nile Towers não podem ser fundidos: banheiro privativo e ar-condicionado descritos para categorias do Towers não se transferem ao Hotel. A etiqueta “recommended” permanece classificação editorial, não seleção, disponibilidade ou reserva. |

## 3. Regras de alocação do recorte

### 3.1 Cidade e atração

- A ficha Cairo/Gizé existente mantém somente narrativa editorial; nome, localização e noites continuam nos registros Place/VisitGroup.
- A atração deve manter separados lugar físico, atividade de visita e ficha narrativa.
- Pirâmides, Planalto e Esfinge são Places independentes. O Planalto representa o sítio/território arqueológico; as Pirâmides representam os monumentos funerários; a Grande Esfinge representa o monumento escultórico. A Activity do dia continua representando a experiência combinada e não substitui os três Places.
- Duração (3–5 h), horário (07h–17h), ingresso geral (EGP 700) e adicional de Quéops (EGP 1.000) permanecem afirmações com escopo e fonte próprios. Não copiar os valores para a ficha como fatos canônicos nem associá-los ao único BudgetItem geral sem relação comprovada.
- A imagem do card tem alt, crédito e licença declarada no próprio bloco de legenda (CC BY-SA 4.0). A migração deve criar MediaAsset/MediaUsage com URI, origem, crédito, licença, alt, sujeito e visibilidade; não inferir que a licença da imagem de capa da viagem se aplica a esta imagem.

### 3.2 Gastronomia e restaurante

- Koshari é a experiência/prato; Koshary Abou Tarek é o estabelecimento. Permanecem registros e fichas distintos.
- Ingredientes documentados no card: arroz, lentilhas, massa, grão-de-bico, molho de tomate, cebola frita, alho e vinagre. O alerta de glúten decorre da massa indicada; variações e contaminação cruzada continuam ressalvas, não garantia de segurança alimentar.
- O campo “onde encontrar” pode referenciar Koshary Abou Tarek após a criação e validação do registro Restaurant. Não converter a indicação em prova de disponibilidade de menu atual.
- Horários divergentes, preços de tamanhos específicos e cartão não confirmado precisam de Evidence próprias, com fonte e data. Não preencher campos canônicos com a média ou com a opção mais conveniente.

### 3.3 Hospedagem

- A recomendação territorial “Centro/Corniche” é distinta da propriedade Obelisk Nile Hotel.
- `Stay` representa a propriedade/candidata; `Place` representa sua identidade/localização; `StayEditorial` conserva perfil, vantagens, limitações, condições e adequação.
- A etiqueta editorial “recommended” da fonte não equivale a elegibilidade, seleção, disponibilidade ou reserva. A propriedade permanece não elegível até confirmar a unidade e as condições do quarto.
- Não transferir comodidades entre Obelisk Nile Hotel e Obelisk Nile Towers; não transformar tarifa pública por categoria em cotação para 01–05/03/2027.

## 4. Bloqueio técnico para o dry-run

O parser híbrido atual analisa Markdown/HTML e a política PUBLIC/INTERNAL, mas não expõe `{% capture %}` e `{% include %}` como unidades semânticas. O adaptador atual aceita extratores `value`, `text`, `raw` e `attribute`; nenhum deles resolve, por si só, a relação entre uma variável capture e o parâmetro correspondente de um include.

Extrair o parágrafo bruto produziria texto com sintaxe Liquid/HTML e perderia a semântica dos campos; executar Liquid violaria a fronteira da PoC. Portanto, antes do dry-run real, é necessário:

1. Adicionar um scanner **não executável** e sensível a offsets para blocos `capture` e chamadas `include`, preservando texto bruto, nome, argumentos, posição e bloco PUBLIC/INTERNAL.
2. Emitir unidades de origem rastreáveis para cada capture e include, sem avaliar filtros, includes, layouts ou templates.
3. Resolver explicitamente argumentos do include que referenciam captures, sem inferir relações por título ou classe CSS.
4. Definir extratores explícitos para conteúdo de capture e atributos/argumentos de include; preservar HTML interno como conteúdo estruturado ou narrativa segura, sem achatamento.
5. Exigir seletores únicos e produzir proveniência por campo com SHA e intervalo de bytes/linhas.
6. Testar marcadores PUBLIC/INTERNAL, captures repetidos, includes com parâmetros literais e variáveis, captures sem uso, includes sem capture, tags malformadas e conteúdo INTERNAL não exposto.

Este scanner não deve se tornar um renderer Liquid nem alterar o HTML de apresentação. O renderer permanece fora do contrato de domínio.

## 5. Estado de cobertura e elegibilidade

- PUBLIC-01: parcialmente estruturado — três CityEditorial persistidas; demais ocorrências continuam sem composição tipada.
- PUBLIC-02, PUBLIC-03, PUBLIC-04 e PUBLIC-05: sem representação editorial completa.
- INTERNAL: excluído da seleção pública.
- Publicação: `partial`; elegibilidade: `false`.
- Nenhuma ficha deste recorte recebe elegibilidade de publicação isolada. A elegibilidade depende da composição completa dos blocos, referências resolvidas, evidências e mídia elegíveis e validação final.

## 6. Próxima sequência de trabalho

1. Implementar e testar o scanner não executável de Liquid, preservando a fonte.
2. Criar o plano de adaptação explícito para as cinco ocorrências selecionadas, com registros canônicos candidatos somente em memória.
3. Executar dry-run com validação de schemas, relações, proveniência e exclusão de INTERNAL.
4. Revisar conteúdo, valores, evidências e mídia contra as ocorrências-fonte.
5. Somente após aprovação da paridade, propor persistência em PR separada.

Nenhuma alteração em `trips/egito.md`, renderer Jekyll, publicação, GitHub Pages ou deploy está autorizada por este recorte.
