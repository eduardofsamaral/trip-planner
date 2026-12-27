---
layout: page
title: "PoC — Publicação Estruturada de Marrocos"
permalink: /metodo/poc-marrocos-publicacao-estruturada/
---

# PoC — Publicação Estruturada de Marrocos

**Estado:** preview estruturado validado pelo CI; paridade editorial/operacional global ainda pendente  
**Roteiro-fonte:** `trips/marrocos.md`  
**SHA-256 da fonte:** `646a6516833051790c9b213483c4aa32f8cfaafb28eb24b3c9e0bb7db692f710`  
**Main de referência:** `c038bd4b84e7e38732cf2c4fcf429a67f4181713aae40a165a757170cb125d7a`

## Conteúdo estruturado

- Manifesto `morocco-2027`, com Recife como origem e retorno e Marrocos como destino.
- 37 lugares canônicos, incluindo quatro cidades-base, aeroportos, localidades do circuito e 16 atrações.
- 7 grupos de visita: quatro bases, um circuito itinerante e dois bate-voltas (Meknes prioritário e Volubilis opcional).
- 6 etapas de rota (quatro no circuito e duas ligações ferroviárias) e 20 planos diários; 18 dias-base e dois dias opcionais de contingência.
- 20 atividades tipadas, ligadas aos dias por referências estáveis.
- 23 fichas editoriais migradas: 4 cidades (incluindo perfil, chegada/circulação e transporte local), 16 atrações, 2 experiências gastronômicas e 1 restaurante.
- 25 ativos e usos de mídia com texto alternativo, créditos e licenças quando presentes na fonte.
- 21 evidências de visitação e preços e 13 itens de orçamento, incluindo o total preliminar de R$ 31.600–41.500 para duas pessoas.

## Publication Plan

O inventário permanece `incomplete` e a publicação `partial`.

**Migradas:** as 23 fichas tipadas listadas acima, cada uma com referência de domínio e proveniência para a fonte original.

**Pendentes:** uma ficha editorial do bate-volta Meknes/Volubilis e quatro orientações territoriais de hospedagem. Essas orientações descrevem regiões e critérios de localização, não propriedades selecionadas; por isso não foram convertidas artificialmente em `StayEditorial`.

## Lacunas mantidas explícitas

A estrutura editorial ainda não cobre integralmente voos internacionais, visto e entrada, orçamento detalhado e sazonalidade, transporte do circuito e conexões ferroviárias, contatos de emergência, preparação e informações práticas. Esses conteúdos permanecem na fonte legada e no inventário de migração; não foram considerados concluídos nem descartados.

O circuito Atlas–Saara mantém quatro pernoites, com a primeira região de pernoite ainda não individualizada, duas noites previstas em Merzouga e uma em Midelt. Operador, padrão do acampamento, transporte de bagagem e horários continuam pendentes. Meknes é o bate-volta prioritário; Volubilis permanece opcional.

## Preservação e critérios de conclusão

- `trips/marrocos.md` permanece inalterado e continua sendo a fonte de proveniência durante a transição.
- O loader Astro consome somente manifesto, agregados e Publication Plan estruturados.
- Nenhum marcador PUBLIC/INTERNAL, heading, HTML ou Liquid é usado como seletor de publicação.
- A promoção de uma ficha a `migrated` não declara o inventário completo.
- A página só poderá ser considerada equivalente após comparação de conteúdo, fontes, custos, horários, imagens, créditos, licenças, mapas, transportes, responsividade e acessibilidade.

Validação do head atual: 18 arquivos de teste e 183 testes Vitest aprovados; 6 testes Playwright aprovados, incluindo mobile e WCAG 2.1 A/AA. O workflow de Pages concluiu sem deploy no contexto de PR. Esta PoC não autoriza merge, deploy, corte do Jekyll nem remoção de conteúdo legado.
