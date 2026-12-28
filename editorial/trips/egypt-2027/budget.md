---
schema_version: 0.1.0
trip_id: egypt-2027
records: []
---

## Orçamento e premissas

O orçamento é um modelo para **duas pessoas, 16 dias e 13 noites**, com moeda-base BRL e contingência de 10%. O total e as categorias são calculados pelos registros canônicos `TripBudgetSummary` e `BudgetItem`; a faixa exibida no resumo é uma estimativa de planejamento, não uma cotação, limite aprovado ou compromisso de gasto.

## O que está contemplado

A cesta principal considera:

- Passagens internacionais Recife–Cairo–Recife para duas pessoas.
- Treze noites em quarto duplo, distribuídas entre Cairo/Gizé, Aswan, Luxor e a noite final no Cairo.
- Voos domésticos Cairo–Aswan e Luxor–Cairo, deslocamento Aswan–Luxor por trem ou transfer, traslados e mobilidade local.
- Alimentação regular, água e bebidas não alcoólicas.
- Ingressos das principais atrações, excursões e serviços guiados previstos, incluindo a provisão para Abu Simbel compartilhado.
- Dois e-Visas de entrada única, seguro-viagem, conectividade, gorjetas e pequenas despesas.
- Margem de contingência de 10% para câmbio, reajustes e imprevistos.

O resumo está marcado como cálculo completo porque as categorias previstas estão contempladas. Isso não significa que os preços estejam confirmados ou que os serviços estejam disponíveis.

## Hospedagem

A referência de planejamento é quarto duplo confortável, com banheiro privativo e climatização, sem quarto ou banheiro compartilhado. O teto de comparação usado na pesquisa é de até US$ 200 por noite e aproximadamente US$ 2.600 para o bloco de hospedagem, sujeito à localização, impostos, taxas e categoria efetivamente disponível.

A distribuição de 13 noites é 5 em Cairo/Gizé, 4 em Aswan, 3 em Luxor e 1 no Cairo final. A cotação precisa considerar o bloco completo, dois adultos, um quarto, tarifa total, cancelamento, cama, ruído e eventuais requisitos da propriedade. Preços parciais de três noites não devem ser extrapolados para quatro.

## Ingressos e itens opcionais

Os ingressos estão modelados em EGP nos registros `BudgetItem`, com distinção entre valores factuais publicados e estimativas que precisam de reconfirmação. O valor do GEM permanece referência anunciada até que o checkout oficial apresente o total final. Para Abu Simbel, o orçamento considera ingresso e provisão de excursão compartilhada, sujeitos às inclusões do operador.

O interior da Pirâmide de Quéops está classificado como opcional e não integra a cesta principal. Tumbas especiais, cruzeiro pelo Nilo, pernoite adicional em Abu Simbel e excursões fora do roteiro-base também não devem ser considerados incluídos sem revisão explícita.

## Comparação sazonal

Fevereiro–março de 2027 continua como período principal, conforme a decisão já registrada. Outubro–novembro de 2027 permanece apenas como alternativa direcional.

A comparação anterior indicava maior provisão de passagens e hospedagem para outubro–novembro. Recalculando os acréscimos de referência de passagens e hospedagem sobre o resumo atualizado em 27/12/2026, com a mesma contingência de 10%, a alternativa fica aproximadamente na faixa de **R$ 38,1 mil a R$ 55,5 mil para o casal**. É um cenário derivado, não uma cotação nem um novo orçamento canônico.

Novembro tende a ser climaticamente mais confortável para Luxor, Aswan e Abu Simbel. A amostra de hotéis consultada sugere pressão sazonal sobre hospedagem, mas não prova que a viagem será substancialmente mais cara ou barata. Manter fevereiro–março como base e reavaliar apenas quando houver tarifas aplicáveis.

## Câmbio e atualização

O modelo de 27/12/2026 utiliza as referências EGP/BRL 0,104848 e USD/BRL 5,6492, ligadas à evidência de câmbio correspondente. Não são taxas garantidas de cartão, banco ou casa de câmbio. Recalcular quando passagens e hospedagens forem cotadas e antes de qualquer pagamento.

## Limites da estimativa

- Voos e hotéis não foram cotados para todas as datas exatas do roteiro.
- Tarifas de atrações podem mudar e alguns valores são apenas referências anunciadas.
- A tarifa de e-Visa e a conversão cambial devem ser reconfirmadas.
- O custo de transfer, bagagem, gorjetas, taxas locais e cancelamento depende do fornecedor.
- Nenhuma passagem, hospedagem, excursão ou ingresso está reservado.

Fontes e valores específicos permanecem vinculados aos registros `BudgetItem` e `Evidence`; consultar as fontes oficiais e reconfirmar os valores no momento da compra.
