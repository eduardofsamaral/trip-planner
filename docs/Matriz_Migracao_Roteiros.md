---
layout: page
title: "Matriz de Migração dos Roteiros"
permalink: /metodo/matriz-migracao-roteiros/
---

# Matriz de Migração dos Roteiros

**Base da auditoria:** 18/12/2026  
**Referência editorial:** `trips/egito.md`  
**Escopo:** 16 roteiros individuais do Atlas.

> Esta matriz organiza a migração documental. Não representa aprovação de viagens, não altera decisões de destino e não mede a qualidade do planejamento. O estado de cada viagem permanece no Atlas e no respectivo arquivo.

## Critérios

- **Referência:** roteiro que já segue o modelo editorial vigente e serve de comparação.
- **Piloto:** roteiro escolhido para validar o contrato de migração.
- **Complexo:** roteiro com várias bases, países/regiões, transportes, sazonalidade ou grande volume de conteúdo.
- **Maduro:** documento com pesquisa e conteúdo substanciais que exigem preservação cuidadosa.
- **Inicial:** documento ainda em descoberta; aplicar apenas estrutura proporcional, sem inventar conteúdo.
- **Condicionado:** roteiro que deve aguardar decisão de viabilidade ou aprofundamento antes de receber uma migração completa.

## Inventário e prioridade

| Nº | Roteiro | Situação documental observada | Classe | Onda | Tratamento | Andamento |
|---:|---|---|---|---|---|
| 01 | China | Documento extenso, com rota em pesquisa, várias regiões, mapas e logística ferroviária/aérea | Complexo | 2 | Migrar após validar o piloto; preservar opções e distinguir rota-base | Aguardando |
| 02 | Japão | Documento extenso, múltiplas cidades, bate-voltas, sazonalidade e alternativas primavera/outono | Complexo | 2 | Migrar após validar o piloto; preservar as seis cidades prioritárias e as alternativas sazonais | Aguardando |
| 03 | Alpes, Riviera Italiana e Floresta Negra | Documento extenso, várias regiões e decisões de entrada/saída ainda em estudo | Complexo | 3 | Migrar com reconciliação de duração porta a porta e alternativas de aeroporto | Aguardando |
| 04 | Aurora Boreal | Documento em avaliação, com hubs e agrupamento ainda em comparação | Condicionado | 3 | Primeiro consolidar decisão de agrupamento; depois aplicar o modelo proporcional | Aguardando |
| 05 | Egito | Modelo editorial de referência e piloto de publicação estruturada; 15 fichas tipadas já migradas, com cobertura dos blocos ainda parcial | Referência + piloto técnico | 0 | Completar PUBLIC-01 e migrar PUBLIC-02–05; validar a composição Astro sem alterar o Jekyll vigente | Migração estruturada em andamento |
| 06 | Chile — Atacama | Documento inicial, escopo independente definido | Inicial | 4 | Desenvolver conteúdo primeiro; não fabricar seções vazias | Aguardando |
| 07 | México — Yucatán | Documento inicial, cidades-base candidatas | Inicial | 4 | Desenvolver conteúdo primeiro; preservar o caráter de pesquisa inicial | Aguardando |
| 08 | Canadá | Documento maduro, quatro bases e Niagara como bate-volta | Maduro | 3 | Migrar após piloto; validar indicadores, transporte ferroviário e bate-volta | Aguardando |
| 09 | Rússia — São Petersburgo e Moscou | Documento deliberadamente condicionado à viabilidade futura | Condicionado | 4 | Não desenvolver logística agora; preservar destinos e condição de reavaliação | Aguardando |
| 10 | Marrocos | Segundo piloto estruturado no preview Astro: 4 cidades-base, circuito Atlas–Saara, calendário de 20 dias e 23 fichas editoriais; CI validado, cobertura ainda parcial | Piloto | 1 | Completar ficha Meknes/Volubilis, orientações de hospedagem e blocos operacionais; preservar fontes, mídia e decisões | Preview validado · conteúdo parcial |
| 11 | Turquia | Documento parcial, com rota ampla e transporte ainda a consolidar | Maduro | 3 | Migrar depois do piloto e da revisão da sequência logística | Aguardando |
| 12 | Coreia do Sul | Documento extenso, várias bases e sazonalidade de primavera | Complexo | 2 | Migrar após o piloto; preservar Jeju, Busan, Gyeongju, Daegu e Seul conforme estado atual | Aguardando |
| 13 | França — Normandia e Monte Saint-Michel | Documento inicial, agrupamento e logística a desenvolver | Inicial | 4 | Desenvolver conteúdo primeiro; aplicar estrutura proporcional | Aguardando |
| 14 | Adriático e Bálcãs Ocidentais | Documento extenso, rota contínua e várias fronteiras/transportes | Complexo | 3 | Migrar após a onda de alta complexidade; recalcular porta a porta | Aguardando |
| 15 | Peru | Documento inicial, núcleo Cusco/Vale Sagrado/Machu Picchu | Inicial | 4 | Desenvolver conteúdo primeiro; não transformar o núcleo inicial em roteiro aprovado | Aguardando |
| 16 | Patagônia | Documento inicial, núcleos e escopo ainda em desenvolvimento | Inicial | 4 | Desenvolver conteúdo primeiro; manter independente de Chile e Peru | Aguardando |

## Ondas de execução

### Onda 0 — Referência
- Egito (05): manter como referência editorial e concluir a migração estruturada dos cinco blocos públicos. As 15 fichas existentes já são publicadas no preview; não declarar paridade global até cobrir narrativa, ingressos, calendário, orçamento, preparação e fontes.

### Onda 1 — Piloto
- Marrocos (10): migração completa e comparação editorial com Egito.
- A aprovação do piloto exige validação de conteúdo, publicação, desktop e mobile.

### Onda 2 — Alta complexidade
- China (01), Japão (02) e Coreia do Sul (12).
- Migrar individualmente, sem agrupar os três em uma única PR.

### Onda 3 — Documentos maduros e complexos restantes
- Alpes/Riviera/Floresta Negra (03), Canadá (08), Turquia (11), Adriático/Bálcãs (14) e Aurora Boreal (04), respeitando as dependências de decisão indicadas na tabela.

### Onda 4 — Documentos iniciais ou condicionados
- Chile (06), México (07), França (13), Peru (15), Patagônia (16) e Rússia (09).
- Aplicar estrutura proporcional ao conteúdo disponível. Rússia permanece condicionada à reavaliação futura de viabilidade.

## Critérios de conclusão por roteiro

- [ ] Inventário semântico registra cada unidade relevante, sua função para o viajante, estado, localização e destino editorial.
- [ ] Mapa conteúdo → apresentação define e justifica narrativa, lista, tabela, timeline, indicador, card, Alert, disclosure ou conteúdo interno para cada unidade.
- [ ] Densidade textual, escaneabilidade e variedade funcional revisadas; não há prosa excessiva para conteúdo comparável nem fragmentação artificial em cards.
- [ ] Estrutura reorganizada segundo o [Contrato Editorial](./Contrato_Editorial_Roteiros.md).
- [ ] Conteúdo, fontes, valores, imagens e ressalvas preservados.
- [ ] Atrações, bate-voltas, gastronomia, hospedagem e transportes seguem as Skills específicas.
- [ ] Front matter, indicadores, bases, calendário e mapas reconciliados.
- [ ] Publicação Jekyll validada.
- [ ] Desktop e mobile validados.
- [ ] Atlas atualizado somente se houver mudança estrutural aprovada.
- [ ] PR revisada; nenhuma mesclagem sem autorização explícita.

## Histórico

- **18/12/2026:** inventário inicial dos 16 documentos e definição do Marrocos como piloto. O Egito permanece como referência e não será reescrito nesta etapa.
- **18/12/2026:** primeira migração do Marrocos integrada; auditoria posterior identificou lacunas de galeria, mapa integrado, redundâncias e exposição de matrizes internas. A conclusão do piloto foi reaberta para revisão editorial em PR independente.
- **18/12/2026:** revisão do método após constatação de que a migração preservava conteúdo, mas não exigia classificação semântica nem decisão de apresentação por unidade. Marrocos permanece piloto não aprovado até concluir inventário semântico, mapa conteúdo → apresentação e auditoria de densidade visual.\n- **27/12/2026:** o Publication Plan do Egito passa a declarar as 15 fichas editoriais tipadas existentes como `migrated`; o preview exibe as fichas e mantém o estado `partial` porque o inventário dos cinco blocos ainda não está completo.


## Regra universal aplicada durante cada migração

As regras de domínio, modelagem, apresentação, conteúdo e validação são universais para os 16 roteiros e não dependem do estado de migração. A migração de cada roteiro deve adequá-lo integralmente às regras vigentes. Não haverá um padrão legado permanente, nem alterações transversais antecipadas nos roteiros ainda não migrados. A adequação ocorre no lote da migração individual, preservando conteúdo, fontes, decisões e estados válidos.

### Auditoria obrigatória na migração

- [ ] Domínio: cada fato possui entidade canônica e fonte única de verdade.
- [ ] Modelagem: atributos e relações estruturadas não foram mantidos como texto ou sections por conveniência.
- [ ] Excursões: Excursion representa o bate-volta; Place, cada localidade; AttractionEditorial, cada ponto específico visitado.
- [ ] Apresentação: atrações da excursão aparecem agrupadas por localidade dentro do card da excursão, não na cidade-base.
- [ ] Integridade: cada atração aparece uma única vez; conteúdo, mídias, licenças, custos e fontes foram preservados.
- [ ] Estados: sugestões, alternativas, pendências e confirmações mantêm seu estado original.
- [ ] Validação: schemas, composição, testes de domínio e preview cobrem as regras aplicáveis em desktop e mobile.

A regra não autoriza migrar antecipadamente roteiros fora da onda ou do escopo aprovado. Ela define o critério obrigatório a ser aplicado quando cada roteiro entrar em migração.
