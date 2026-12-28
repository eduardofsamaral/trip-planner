---
layout: page
title: "Arquitetura de Dados e Migração para Astro"
permalink: /metodo/arquitetura-dados-astro/
---

# Arquitetura de Dados e Migração para Astro

**Status:** arquitetura de domínio e PoC implementadas; migração editorial e consolidação da publicação estruturada em andamento  
**Escopo:** todos os roteiros atuais e futuros do Planejador de Viagens

## 1. Decisão aprovada

O projeto adotará **Astro como tecnologia-alvo para o site**. A adoção será feita em etapas independentes:

1. **Definições arquiteturais:** estabelecer o modelo canônico de dados, os contratos, as relações, as validações, a separação entre dados e narrativa, e os requisitos da camada de apresentação. Esta etapa não substitui Jekyll nem altera o site em produção.
2. **Migração de tecnologia:** somente depois de revisar e aprovar as definições arquiteturais, implementar Astro, migrar componentes e páginas, validar equivalência funcional e visual e realizar a troca controlada da publicação.

Jekyll/Liquid continuará sendo a implementação de publicação durante a primeira etapa e durante a construção/testes da nova implementação. Não haverá duas fontes oficiais de dados: a migração deverá preservar uma única fonte canônica e evitar bifurcação de conteúdo.

## 2. Princípios arquiteturais

- **Dados estruturados são a fonte oficial dos fatos e decisões estruturáveis das viagens.** O Markdown não será mais tratado como banco de dados nem como contrato implícito para a renderização.
- **Markdown permanece disponível para narrativa e conteúdo editorial contextual**, como explicações culturais, contexto histórico, justificativas, observações e textos cuja natureza seja genuinamente discursiva. Não duplicar nele dados que já tenham fonte canônica no modelo.
- **A arquitetura do domínio não depende do gerador de site.** Entidades, identificadores, relações, estados, evidências, regras de planejamento e validações não podem depender de Liquid, Astro, HTML ou CSS.
- **A apresentação consome dados; não os redefine.** Componentes recebem estruturas tipadas e não devem inferir fatos por busca de palavras em textos, convenções frágeis de headings ou parsing de HTML.
- **Separar fato, avaliação e apresentação.** Um fato (ex.: duração, preço, horário) não é a mesma coisa que sua avaliação (ex.: estimado, confirmado, pendente) ou sua representação visual (ex.: indicador, chip, card).
- **Preservar rastreabilidade.** Valores, fontes, URLs, autoria, licença, data de consulta, premissas, grau de confiança e histórico necessário devem permanecer associados à informação relevante.
- **Não apagar durante a migração.** Dados só podem ser removidos de documentos antigos depois de mapeamento, migração, validação de paridade e confirmação de que todos os consumidores usam a fonte nova.


### 2.1 Propriedade dos campos: domínio canônico e conteúdo editorial

Esta regra é normativa para todos os contratos, registros, validadores, Skills e componentes do projeto. Cada fato ou relação deve ter **uma única fonte canônica**. Antes de criar ou manter um campo em um registro editorial, identificar se ele já pertence a uma entidade de domínio ou se pode ser derivado de uma relação tipada.

- **Domínio canônico:** guarda identidade, atributos verificáveis, classificações próprias da entidade, valores operacionais e relações reutilizáveis. Exemplos: categoria de `FoodExperience`, ingredientes e alergênicos; endereço e hierarquia territorial de `Place`; área de `Restaurant`/`Stay` como referência a `Place`; duração de uma atividade concreta em `Activity`.
- **Registro editorial:** guarda contexto, interpretação, experiência, observações, recomendações justificadas, ressalvas e orientação ao viajante. Pode possuir atributos editoriais próprios e estruturados, desde que não sejam cópias de fatos canônicos. Exemplos: duração típica de visita de uma atração e melhor janela de visita.
- **Relações:** referências entre entidades devem ser tipadas e resolvíveis. Não substituir relações por nomes, rótulos ou listas textuais duplicadas. O renderer pode compor rótulos a partir das entidades relacionadas.
- **Sections:** são exclusivamente agrupadores de conteúdo narrativo/editorial com unidade semântica própria. Não são depósito genérico de atributos, classificações, métricas, datas, valores, relações ou campos compactos.
- **Dados derivados:** não devem ser armazenados novamente quando puderem ser calculados de modo determinístico a partir da fonte canônica. Se houver necessidade de snapshot histórico, declarar explicitamente escopo, data e motivo.
- **Evidência e incerteza:** valores factuais devem preservar fonte, escopo, data e estado de evidência. Divergência entre fontes não deve ser resolvida copiando versões concorrentes para domínio e editorial; registrar a evidência e a ressalva apropriadas.

A distinção é semântica, não baseada apenas no nome ou no formato do campo. Por exemplo, `Activity.duration_minutes` descreve uma atividade planejada; duração típica de visita descreve uma expectativa editorial reutilizável e não é automaticamente duplicação. `Restaurant.price_level` é classificação comparativa; preços observados pertencem a `BudgetItem` com moeda, escopo e evidência. Horários em texto livre não substituem um contrato operacional estruturado.

A matriz de propriedade por família e as regras de migração estão em [Modelo de Domínio e Conteúdo Editorial](./Modelo_Dominio_Editorial.md). Em caso de divergência com documentos de PoC anteriores, esta regra arquitetural e o contrato editorial vigente prevalecem; atualizar o documento de PoC correspondente antes de usá-lo como especificação executável.

## 3. Contratos que compõem a arquitetura

A composição global da página Astro, a ordem das seções e a implementação de componentes próprios — sem reutilização de Liquid — são normatizadas pelo [Contrato do Template Editorial Compartilhado — Astro](./Contrato_Template_Editorial_Astro.md). A Fase C deve seguir esse contrato; a implementação legada serve apenas como referência visual e funcional transitória.

A arquitetura será documentada por contratos complementares:

1. **Contrato Universal de Dados:** entidades, campos, tipos, IDs estáveis, relações, cardinalidade, vocabulários controlados, unidades, estados de evidência, fontes, datas e regras de integridade.
2. **Contrato Editorial Universal:** organização da informação, hierarquia semântica, nomenclatura, ordem funcional, alocação local/regional/transversal e regras de não duplicação.
3. **Contrato de Componentes e Apresentação:** responsabilidade dos componentes de domínio, dados de entrada e saída, estados, acessibilidade, comportamento responsivo e consumo exclusivo dos tokens do Design System.
4. **Contrato de Publicação:** como a aplicação monta páginas, navegação, rotas, metadados, imagens, mapas, conteúdo público e conteúdo interno. Deve ser implementável sem acoplar os contratos de dados ao gerador.

Nenhum desses contratos deve usar CSS, classes, HTML ou sintaxe de template como representação do domínio.

## 3.1 Fronteira de publicação estruturada

A publicação Astro consome um **Publication Plan** validado junto ao dataset da viagem. O plano declara seções semânticas, unidades de conteúdo, ordem, visibilidade, estado de migração e referências tipadas. Ele é independente do Markdown e do gerador de site.

O caminho de build/publicação não pode ler `trips/*.md` para selecionar, ordenar, classificar ou renderizar conteúdo. Marcadores PUBLIC/INTERNAL, headings, classes, includes e HTML legado não são contratos de publicação. Durante a transição, os documentos Markdown permanecem preservados como fonte histórica/de planejamento e evidência de proveniência; localizadores de origem nunca funcionam como seletores do renderer.

O plano distingue unidades públicas migradas, pendentes e explicitamente excluídas, além de unidades internas. A cobertura é calculada sobre essas unidades:
- `ready`: todas as unidades públicas estão migradas, resolvidas e validadas;
- `partial`: há unidades públicas pendentes;
- `withheld`: a viagem foi explicitamente retirada da publicação;
- `blocked`: plano, schema, referência ou regra de visibilidade inválidos.

Conteúdo narrativo publicado deve ser representado por blocos narrativos estruturados, com semântica própria. Fichas de atrações, gastronomia, restaurantes, hospedagem e cidades continuam sendo registros editoriais específicos, ligados a entidades canônicas por referências estáveis. O plano não contém HTML, CSS, Liquid ou nomes de componentes visuais.

A decisão detalhada, os estados, as regras de proveniência e os critérios de aceite estão em [ADR — Publicação estruturada independente do Markdown](./ADR_Publicacao_Estruturada_Independente_do_Markdown.md).

## 4. Escopo mínimo do Trip Data Model

O inventário e o modelo deverão avaliar, sem presumir que toda viagem use todas as entidades:

- **Viagem:** identidade estável, título, estado, região, países, período/janelas, duração, origem e retorno.
- **Etapas e agrupamentos:** cidade-base, circuito itinerante, agrupamento regional, destino com pernoite independente, bate-volta e parada de passagem.
- **Locais:** cidades, regiões, estações, aeroportos, atrações e outros pontos geográficos referenciados.
- **Programa:** dias, visitas, atividades, atrações e experiências, com relações explícitas a etapas e locais.
- **Transportes:** trechos, modalidades, origem/destino, duração, frequência, custos, conexões, condições e alternativas.
- **Hospedagem e gastronomia:** opções e informações operacionais associadas à etapa/local correto.
- **Orçamento:** categorias, valores/faixas, moeda, escopo, premissas, contingência, exclusões e estado de estimativa.
- **Preparação:** documentos, entrada, segurança, saúde, acessibilidade, contatos e contingências.
- **Evidências e fontes:** fonte, URL, data de consulta, validade/reconfirmação, autoria/licença quando aplicável, grau de confiança e informação sustentada.
- **Narrativa editorial:** referências a blocos de Markdown ou conteúdo textual, com identificadores e localização explícitos, sem duplicar fatos estruturados.

A lista é um inventário inicial de domínios, não uma decisão de que cada entidade será um arquivo ou tabela independente. O modelo deverá evitar tanto estruturas monolíticas quanto fragmentação excessiva.

## 5. Requisitos de qualidade e integridade

O Contrato Universal de Dados deverá definir e permitir validar:

- identificadores estáveis, únicos e independentes do nome exibido;
- referências válidas entre viagem, etapas, locais, visitas, transportes, custos e fontes;
- tipos explícitos e unidades normalizadas para duração, distância, moeda, datas e horários;
- distinção entre confirmado, estimado, sugerido, pendente, histórico e não encontrado;
- origem/retorno obrigatórios em Recife (REC) e duração máxima de 30 dias corridos porta a porta, incluindo voos e deslocamentos;
- regras de agrupamento e limite de até 3 horas por direção para bate-voltas, salvo exceção justificada;
- integridade de fontes, datas de consulta, licenças e reconfirmação;
- ausência de duplicação contraditória e tratamento explícito de dados ausentes;
- propriedade única de cada atributo e relação, com separação verificável entre domínio, conteúdo editorial, dados derivados e apresentação;
- validação de esquemas, vocabulários, referências, regras de domínio e consistência entre entidades;
- fixtures sintéticas que cubram todos os tipos de agrupamento e casos condicionais, sem depender apenas de Egito e Marrocos.

Os estados de evidência não podem ser inferidos a partir da aparência ou de texto livre. Um valor estimado nunca deve ser apresentado como tarifa disponível ou contratação confirmada.

## 6. Decisões técnicas pendentes da etapa arquitetural

Astro está escolhido como tecnologia-alvo, mas os detalhes de implementação serão definidos após o contrato do domínio. A etapa arquitetural deve decidir:

- formato canônico de armazenamento (por exemplo, YAML ou JSON), considerando legibilidade, validação, relações e manutenção;
- organização dos arquivos e fronteiras entre dados por viagem, entidades compartilhadas e conteúdo narrativo;
- uso de esquemas e validação independente do framework;
- política para conteúdo público e interno, considerando que o repositório é público e não oferece confidencialidade;
- estratégia de imagens, mapas, fontes, links e conteúdo externo;
- geração do catálogo e do Atlas diretamente do modelo;
- estratégia de migração dos componentes existentes e preservação do Design System;
- requisitos de build, testes, preview, acessibilidade, desempenho e publicação no GitHub Pages;
- critérios de equivalência e plano de rollback.

Não fixar caminhos como `_data/trips/` ou `src/content/` antes dessa avaliação. O formato e a localização devem servir ao modelo de domínio e permitir migração sem reescrever os dados.

## 7. Fases de execução

### Fase A — Inventário e diagnóstico (sem alterar o site)

- [ ] Inventariar todos os campos e estruturas dos 16 roteiros.
- [ ] Identificar dados duplicados, dados embutidos no Markdown, front matter, includes, scripts e transformações.
- [ ] Mapear todos os consumidores atuais: Jekyll/Liquid, includes, layouts, scripts Python, testes, Actions, Atlas e catálogo.
- [ ] Classificar cada informação como dado estruturável, narrativa, metadado editorial, dado derivado ou conteúdo interno.
- [ ] Registrar origem, destino proposto, regras de transformação e riscos por campo.

**Registro do levantamento:** consultar [Inventário Arquitetural — Fase A](Inventario_Arquitetural_Fase_A.md). O documento registra a primeira varredura dos 16 roteiros, os consumidores identificados e as divergências de publicação observadas em Egito e Marrocos. O inventário permanece em andamento; suas observações são diagnósticas e não autorizam alterações nos roteiros.

### Fase B — Definição do modelo e dos contratos (entregável da primeira etapa)

**Estado atualizado:** os contratos de domínio, as famílias editoriais e o Publication Plan estruturado já estão implementados e integrados. O foco remanescente é concluir a migração dos conteúdos dos pilotos e validar a cobertura operacional. Não reiniciar o inventário global já realizado.

**Estado após as PRs #434 e #435 integradas e o preview de Marrocos validado:** o Publication Plan e a composição independente do Markdown estão implementados. As 15 fichas editoriais tipadas do Egito são exibidas no preview, mantendo o inventário parcial. Marrocos também está estruturado no preview sobre os mesmos contratos: quatro cidades-base, circuito Atlas–Saara, 20 dias, 23 fichas editoriais, mídia, 21 evidências e 13 itens de orçamento. CI aprovado com 183 testes Vitest e seis testes Playwright. O inventário continua parcial; voos, visto, orçamento detalhado, transportes do circuito e outros blocos operacionais ainda exigem migração. Nenhuma dessas etapas autoriza remover o Markdown nem substituir o Jekyll publicado.

- [ ] Aprovar o Contrato Universal de Dados e seu dicionário de dados.
- [ ] Definir IDs, relações, tipos, unidades, vocabulários e estados de evidência.
- [x] Definir a separação entre dados canônicos, narrativa Markdown e metadados editoriais, incluindo propriedade única de campos e relações;
- [x] Aprovar os contratos Editorial, Componentes/Apresentação e Publicação como camadas independentes.
- [x] Implementar o Publication Plan estruturado como autoridade de seleção, visibilidade, ordem e cobertura; ver ADR.
- [ ] Definir schemas e testes de integridade, com fixtures sintéticas.
- [ ] Escolher formato e organização física dos dados, justificando a decisão.
- [ ] Definir a política de conteúdo público/interno e a preservação do histórico.
- [ ] Validar o modelo contra Egito e Marrocos sem migrar nem apagar conteúdo.
- [ ] Apresentar os documentos e exemplos para revisão antes de iniciar a implementação tecnológica.

**Gate de aprovação:** a etapa de definições só termina quando o modelo, os contratos, o mapeamento e os critérios de aceite forem revisados. A aprovação não autoriza automaticamente a migração de tecnologia.

### Fase C — Preparação da migração tecnológica (Astro)

- [ ] Criar uma implementação isolada de Astro, sem substituir o site publicado.
- [ ] Conectar o modelo canônico aos schemas e validadores aprovados.
- [ ] Implementar primeiro layout, navegação, catálogo e uma página de roteiro piloto.
- [ ] Reimplementar componentes de domínio usando os contratos aprovados e os tokens do Design System.
- [ ] Integrar conteúdo narrativo sem voltar a usar Markdown como banco de dados.
- [ ] Configurar preview e build no GitHub Actions.

### Fase D — Migração e validação progressiva

- [ ] Concluir a migração editorial do Egito sob o Publication Plan estruturado.
- [ ] Concluir a validação de Marrocos como segundo caso, cobrindo cidade-base e circuito itinerante, paridade editorial e cobertura operacional, sem exceções ad hoc.
- [ ] Comparar dados, conteúdo, rotas, navegação, DOM, acessibilidade, responsividade e apresentação com o site atual.
- [ ] Executar testes de integridade, regressão visual e links/fontes.
- [ ] Migrar os demais roteiros em lotes, sem alterar decisões de viagem.
- [ ] Verificar paridade antes de remover conteúdo legado de cada roteiro.

### Fase E — Corte e limpeza

- [ ] Definir janela de corte e plano de rollback.
- [ ] Publicar Astro somente após os critérios de aceite.
- [ ] Retirar Jekyll/Liquid e dependências antigas apenas quando não houver consumidores.
- [ ] Remover parsers e geradores redundantes, atualizar documentação e workflows.
- [ ] Arquivar ou remover o SVG de painel e `generate_dashboard.py` somente após transferir suas validações úteis para validadores independentes e confirmar que nenhuma função necessária foi perdida.

## 8. Tratamento de generate_dashboard.py

O script atual mistura geração de SVG, leitura própria de front matter e avaliação de completude baseada parcialmente em headings e expressões do Markdown. Essa lógica não será transportada para Astro.

- As verificações de integridade dos dados passam a ser responsabilidade do validador do Trip Data Model.
- Os critérios editoriais passam a ser testes dos contratos Editorial e de Publicação.
- O catálogo de viagens será produzido pelo site diretamente a partir do modelo canônico.
- A classificação de maturidade documental e o SVG serão avaliados como funcionalidades separadas. Só serão mantidos se houver necessidade de produto demonstrada.
- O script e seus workflows permanecem ativos até que as funções necessárias tenham substitutos testados. Não remover durante a Fase A ou B.

## 9. Fora de escopo nesta primeira etapa

- substituir o site Jekyll em produção;
- migrar componentes para Astro;
- alterar o Design System ou criar uma nova identidade visual;
- reescrever os 16 roteiros;
- apagar dados, histórico, fontes, imagens ou conteúdo editorial;
- alterar rotas, custos, datas, destinos, reservas ou decisões de viagem;
- mesclar PRs ou publicar uma nova implementação sem revisão e autorização.

## 10. Critérios de aceite da etapa arquitetural

- [ ] Existe um inventário completo e rastreável dos dados e consumidores.
- [ ] Cada informação possui classificação e destino canônico definidos.
- [ ] O modelo define IDs, tipos, relações, unidades, vocabulários e evidências.
- [ ] As regras de planejamento do projeto são validáveis sem depender de Jekyll/Liquid.
- [ ] Dados e narrativa estão separados sem perda de contexto.
- [ ] Contratos Editorial, de Componentes e de Publicação não dependem de tecnologia específica.
- [ ] Egito e Marrocos validam o modelo sem exigir exceções arbitrárias.
- [ ] Testes sintéticos cobrem diferentes agrupamentos e ausência legítima de conteúdo.
- [ ] O papel futuro do dashboard e de cada script está documentado.
- [ ] A organização e o formato de armazenamento foram justificados e aprovados.
- [ ] Nenhuma migração de tecnologia ou remoção de dados ocorreu antes da aprovação.

---

**Regra de governança:** primeiro aprovar a arquitetura; depois migrar a tecnologia. Astro é a direção escolhida, não uma autorização para antecipar a implementação.
