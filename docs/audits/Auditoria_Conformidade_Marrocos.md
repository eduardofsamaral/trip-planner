---
title: Auditoria de conformidade editorial — Marrocos
status: em execução — calendário ampliado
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
| Marrakech | 5 fichas de atração (Bahia, El Badi, Túmulos Saadianos, Ben Youssef, Majorelle), Restaurant Argana, gastronomia local, `RegionCard` e `transport-card` | Medina, souks e Jemaa el-Fna permanecem como experiência urbana resumida; Le Jardin Secret/YSL opcionais | Completar apenas se houver tempo, pesquisa e imagem específica/licenciada |
| Circuito Atlas–Saara | Cabeçalho compartilhado com modificador semântico, lista de etapas, sequência de quatro dias, ficha Erg Chebbi e ficha `transport-card` adicionada nesta rodada | A terceira noite permanece sem local/configuração confirmados; faltam composições mais completas para algumas paradas/experiências | Manter a pendência explícita; não inventar operador, hotel, tenda ou inclusões; revisar apresentação das etapas |
| Fez | Fichas da medina, Museu Al Batha, Bou Inania, Chouara, Meknes e Volubilis; `VisitCard` de bate-volta; gastronomia local, `RegionCard` e `transport-card` | Al-Attarine permanece complementar porque tarifa/horários publicados divergem e não há confirmação oficial suficiente | Reavaliar quando houver informação operacional e imagem específica adequadas |
| Rabat | Fichas da Kasbah, Torre Hassan/Mausoléu e Chellah; gastronomia local, `RegionCard` e `transport-card` | Revisar se o tempo das duas noites comporta o ritmo das três fichas | Reconciliar com cronologia e horários de trem |
| Casablanca | Fichas da Mesquita Hassan II e passeio Art Déco/centro; gastronomia local, `RegionCard` e `transport-card` | Habous e Corniche permanecem como extensões, condicionadas ao tempo disponível | Integrar ao calendário após reconciliar noites e voo de retorno |

## Inventário transversal

| Seção | Conteúdo atual | Tratamento editorial |
|---|---|---|
| Visão geral e decisão | Premissas, atratividade, sazonalidade, viabilidade | Resumo conciso + componentes de decisão; evitar duplicar detalhes que pertencem aos painéis |
| Distribuição de noites | Tabela de bases/circuito, justificativas e total de noites | Mantida como comparação tabular responsiva; 13 noites no destino, com 10 em cidades-base e 3 no circuito. A compatibilidade com o calendário depende do voo de saída de CMN |
| Bate-voltas | Resumo de Meknes + Volubilis imediatamente após a tabela de noites; ficha detalhada `VisitCard` dentro de Fez | A tabela de visão geral não duplica a comparação detalhada; extensões com pernoite e circuito continuam separados |
| Hospedagem | Critérios gerais e checklist transversais; áreas prioritárias em `RegionCard` por cidade-base; sem shortlist verificada | Não criar recomendações de propriedades ou reservas; manter requisitos de quarto e banheiro privativos |
| Rota e duração | Narrativa da sequência geográfica e trechos ferroviários | Preservar como visão de conjunto; distinguir circuito itinerante de deslocamentos entre bases |
| Gastronomia | Referências locais nos painéis; duas `FoodCard` nacionais permanecem transversais; Restaurant Argana no painel de Marrakech | Completar somente com restaurantes e pratos verificados, sem repetir fichas nacionais |
| Matriz de acesso | Classificação operacional e notas de acesso | Auditoria interna ou material de apoio; não deve competir com as fichas publicadas nem duplicar seus dados |
| Roteiro diário | 18 dias estruturados em `page.days`, apresentados por `DailyTimeline`; 13 noites base e 2 dias opcionais de margem | Dia 14 propõe Chellah + transferência para Casablanca; Dia 15 pressupõe voo tardio de CMN para manter 1 noite em Casablanca. Ambos dependem de horários reais e devem ser reconfirmados antes de fixar datas |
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
- [x] Corrigir o cabeçalho compartilhado: circuito usa a estrutura e a escala de CityChapter; modificador semântico restrito a `context="circuit"`.
- [x] Consolidar transporte local de Marrakech, Fez, Rabat e Casablanca dentro dos painéis, reutilizando o padrão existente `transport-card`.
- [x] Mover a comparação Meknes–Volubilis para um `VisitCard` dentro de Fez e adicionar o resumo de bate-volta imediatamente após a tabela de bases/noites, conforme a Skill de planejamento.
- [x] Mover a comparação e as etapas rodoviárias do Atlas–Saara para o painel do circuito; manter no planejamento transversal apenas conexões internacionais e intermunicipais.
- [x] Distribuir referências gastronômicas específicas por agrupamento; manter as duas fichas de pratos nacionais na seção transversal.
- [x] Migrar critérios territoriais de hospedagem para `RegionCard` dentro de cada cidade-base; manter requisitos de privacidade, checklist e ausência de shortlist como premissas transversais.
- [x] Migrar 17 atrações prioritárias para `ExperienceCard`, com imagem específica, alt, legenda, crédito e licença identificados.
- [x] Envolver as 13 tabelas Markdown restantes em `.table-scroll`; substituir a tabela diária por `DailyTimeline` com 18 registros em `page.days`.
- [ ] Revisar atrações complementares ainda em listas; criar fichas somente quando houver pesquisa e imagem contextual/licenciada.
- [ ] Confirmar se Chellah + transferência Rabat–Casablanca no Dia 14 é confortável e se o voo de CMN permite saída tardia no Dia 15. Se não, ajustar noites e orçamento.
- [x] Ajustar os títulos de seção de bases/noites e voos para atender aos critérios de completude do painel; validar presença dos códigos REC, RAK e CMN.
- [ ] Revisar valores, premissas e totais de noites, sazonalidade, orçamento e preparação.
- [ ] Reconciliar créditos, fontes e pendências e verificar que nenhum conteúdo válido foi perdido ou duplicado.
- [ ] Validar DOM, headings, acessibilidade, links, imagens, tabs e quatro viewports no head mais recente.
- [ ] Fazer revisão visual humana do site publicado e aprovação editorial final.

## Critério de encerramento

A auditoria só pode ser fechada quando cada item do inventário estiver marcado como:
- migrado e validado;
- mantido intencionalmente em texto/tabela, com justificativa;
- ou pendente, explicitamente identificado e sem falsa aparência de conclusão.

A aprovação de build, isoladamente, não fecha a auditoria.
