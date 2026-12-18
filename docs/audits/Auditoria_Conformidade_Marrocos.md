---
title: Auditoria de conformidade editorial — Marrocos
status: em execução
scope: trips/marrocos.md
branch: editorial/morocco-compliance-audit
date: 2026-12-18
publication: internal
---

# Auditoria de conformidade editorial — Marrocos

## Objetivo e regra de conclusão

Este documento registra a auditoria de conteúdo, estrutura, componentes e publicação do piloto Marrocos. A migração só será considerada concluída quando o conteúdo válido estiver no agrupamento correto, apresentado pelo padrão editorial adequado e validado no HTML publicado em desktop e mobile.

Não é suficiente preservar o conteúdo no Markdown nem obter build verde. Não iniciar a migração de outro roteiro antes do encerramento desta auditoria.

## Diagnóstico inicial

Arquivo auditado: `trips/marrocos.md`, branch `main`, blob `a89083d4764759dbb6e87f0c794c55d1afea3aa674f86228f878a106fe15e1b4`.

- 64 títulos Markdown entre H2 e H6.
- 123 linhas de tabelas Markdown.
- 4 blocos públicos independentes, com 8 marcadores balanceados.
- 5 includes editoriais identificados nos painéis: `experience-card`, `restaurant-card`, `food-card`, `visit-group-navigation` e `visit-group-chapter`.
- Conteúdo importante de transporte, orçamento, noites, sazonalidade e logística continua fora dos painéis das cidades-base.
- As cidades-base ainda misturam listas simples com fichas completas; a presença de alguns cards não representa migração integral.
- Há tabelas transversais que devem permanecer tabelas quando a comparação tabular for a melhor forma, mas precisam de tratamento responsivo e contexto; não devem ser convertidas mecanicamente em cards.

## Inventário por agrupamento

| Agrupamento | Conteúdo atual | Lacunas de apresentação/consolidação | Ação requerida |
|---|---|---|---|
| Marrakech | Lista de atrações; ficha do Palácio Bahia; Restaurant Argana; gastronomia local, `RegionCard` territorial e `transport-card` no painel | Medina, palácios, jardins e souks ainda aparecem como lista sem hierarquia por prioridade/ficha | Completar fichas de atrações prioritárias sem repetir imagens |
| Circuito Atlas–Saara | Cabeçalho compartilhado com modificador semântico, lista de etapas, sequência de quatro dias, ficha Erg Chebbi e ficha `transport-card` adicionada nesta rodada | A terceira noite permanece sem local/configuração confirmados; faltam composições mais completas para algumas paradas/experiências | Manter a pendência explícita; não inventar operador, hotel, tenda ou inclusões; revisar apresentação das etapas |
| Fez | Lista de atrações; ficha da medina; `VisitCard` Meknes–Volubilis; gastronomia local, `RegionCard` territorial e `transport-card` | Atrações específicas (madraças, curtumes e museus) não têm todas fichas individuais | Completar fichas apenas com informação sustentada |
| Rabat | Lista de atrações; ficha de Kasbah dos Oudaias; gastronomia local, `RegionCard` territorial e `transport-card` | Torre Hassan, Mausoléu e Chellah ainda estão em lista simples | Completar fichas e revisar acessos |
| Casablanca | Lista de atrações; ficha da Mesquita Hassan II; gastronomia local, `RegionCard` territorial e `transport-card` | Atrações Art Déco/Habous/Corniche permanecem em lista; ligação ferroviária à CMN ainda está no planejamento intermunicipal | Completar apresentação das experiências urbanas; manter ligação à CMN fora da mobilidade urbana |

## Inventário transversal

| Seção | Conteúdo atual | Tratamento editorial |
|---|---|---|
| Visão geral e decisão | Premissas, atratividade, sazonalidade, viabilidade | Resumo conciso + componentes de decisão; evitar duplicar detalhes que pertencem aos painéis |
| Distribuição de noites | Tabela de bases/circuito, justificativas e total de noites | Manter comparação tabular estruturada e responsiva; relacionar os agrupamentos sem repetir a tabela inteira em cada painel |
| Hospedagem | Critérios por base e checklist, sem shortlist verificada | Apresentar critérios por cidade-base; status de pesquisa explícito; não criar recomendações ou reservas |
| Rota e duração | Narrativa da sequência geográfica e trechos ferroviários | Preservar como visão de conjunto; distinguir circuito itinerante de deslocamentos entre bases |
| Gastronomia | Lista transversal de pratos e fichas de pratos/restaurante | Distribuir conteúdo local por cidade-base; manter referências gastronômicas transversais somente quando realmente gerais |
| Matriz de acesso | Classificação operacional e notas de acesso | Auditoria interna ou material de apoio; não deve competir com as fichas publicadas nem duplicar seus dados |
| Roteiro diário | Cronologia em texto/tabela | Usar a linha do tempo compartilhada se o front matter e o contrato já a suportarem; não manter tabela paralela com os mesmos dias |
| Transporte | REC–Marrocos, circuito, mobilidade Marrakech, Fez/Meknes/Volubilis, trens Fez–Rabat–Casablanca e CMN | Separar: mobilidade local dentro de cada cidade-base; transporte do bate-volta dentro do respectivo bate-volta; etapas do circuito dentro do circuito; conexões entre bases em planejamento intermunicipal |
| Orçamento | Várias tabelas por atração, categorias e total | Preservar rubricas e premissas; tabelas comparativas responsivas; destacar estimativa, data-base e exclusões sem repetir os mesmos valores em vários lugares |
| Preparação | Vistos, documentos, segurança, saúde, contatos, fontes e pendências | Manter checklists e alertas com componentes adequados; preservar fontes, data de consulta e itens a reconfirmar |

## Regras de componente — sem proliferação de variantes

1. Reutilizar componentes existentes e suas composições. Não criar um componente diferente para uma diferença que seja apenas de cor, rótulo ou dado.
2. Cidade-base e circuito usam o mesmo componente de cabeçalho, com estrutura, escala tipográfica e espaçamento compartilhados. A cor do circuito é um modificador semântico do mesmo componente; a identidade da cidade-base permanece verde.
3. A classe de circuito deve ser aplicada somente ao agrupamento `type="circuit"`, nunca a qualquer ficha `variant="visit"`.
4. O componente existente `transport-card` é o padrão para comparações de modalidades. Reutilizar sua estrutura já validada no Egito; não criar `city-transport-card` nem variante paralela.
5. A comparação de transporte local pertence à cidade-base. A comparação de um bate-volta pertence à ficha desse bate-volta. O transporte do circuito pertence ao painel do circuito. O transporte intermunicipal permanece no planejamento de rota.
6. Não transformar toda informação em card. Tabelas continuam adequadas para dados comparáveis em linhas/colunas; texto corrido permanece quando a narrativa ou explicação for mais clara; listas servem para enumerações curtas.
7. Todo conteúdo deve permanecer fiel ao estado da pesquisa: confirmado, estimado, sugerido ou pendente. Não preencher lacunas por inferência.

## Correção técnica identificada: cabeçalho

O include `_includes/components/chapter-header.html` atualmente adiciona `trip-visit-chapter--circuit` para qualquer `variant="visit"`. Isso associa a identidade de circuito a qualquer chamada genérica com essa variante, em vez de associá-la semanticamente ao agrupamento. Além disso, o título usa `heading-card` no estilo genérico e recebe correção específica tardia no CSS.

A correção deve manter um único componente e um único DOM base para cidade-base e circuito:
- mesma escala `heading-chapter`, hierarquia, espaçamento e dimensões;
- classe/modificador de circuito fornecido explicitamente por `type="circuit"`;
- cor exclusiva de circuito em tokens semânticos;
- cidade-base preserva seu verde e ícone de perfil;
- circuito mantém duração e sequência de rota, sem simular uma cidade-base.

## Sequência de execução

- [x] Inventário inicial do arquivo e estrutura de publicação.
- [x] Identificação das lacunas por agrupamento e dos conteúdos transversais.
- [ ] Corrigir o cabeçalho compartilhado e validar a classe semântica.
- [ ] Reorganizar transporte local para cada cidade-base, reutilizando `transport-card`.
- [ ] Reorganizar logística do circuito e comparações do bate-volta nos respectivos agrupamentos.
- [x] Distribuir referências gastronômicas específicas por agrupamento e manter apenas as duas fichas de pratos nacionais na seção transversal.\n- [x] Migrar critérios territoriais de hospedagem para `RegionCard` dentro de cada cidade-base; manter a exigência de privacidade, checklist e ausência de shortlist como premissas transversais.\n- [ ] Migrar listas de atrações para fichas adequadas, sem converter indiscriminadamente em cards.
- [ ] Reorganizar noites, sazonalidade e orçamento com padrões existentes e tabelas responsivas.\n- [ ] Reconciliar a cronologia diária com a distribuição de 13 noites antes de converter a tabela para `DailyTimeline`: a tabela atual distribui dias 12–14 em Rabat e dia 15 em Casablanca, o que não fecha de forma inequívoca com 2 noites em Rabat + 1 em Casablanca.
- [ ] Reconciliar preparação, checklists, fontes e pendências.
- [ ] Verificar que nenhum conteúdo válido foi perdido ou duplicado.
- [ ] Validar DOM, headings, acessibilidade, links, imagens, tabs e quatro viewports.
- [ ] Revisão visual humana do site publicado e aprovação editorial final.

## Critério de encerramento

A auditoria só pode ser fechada quando cada item do inventário estiver marcado como:
- migrado e validado;
- mantido intencionalmente em texto/tabela, com justificativa;
- ou pendente, explicitamente identificado e sem falsa aparência de conclusão.

A aprovação de build, isoladamente, não fecha a auditoria.
