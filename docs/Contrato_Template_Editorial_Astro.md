---
layout: page
title: "Contrato do Template Editorial Compartilhado — Astro"
permalink: /metodo/template-editorial-astro/
---

# Contrato do Template Editorial Compartilhado — Astro

**Versão:** 2.1  
**Status:** normativo para a implementação Astro  
**Escopo:** todos os roteiros atuais e futuros do Planejador de Viagens.

## 1. Objetivo e autoridade

Este documento define a composição de primeiro nível da página de cada roteiro, a ordem interna das etapas de visita e a fronteira de implementação do template compartilhado em Astro.

Ele complementa o [Contrato Editorial dos Roteiros](./Contrato_Editorial_Roteiros.md), a [Skill — Apresentação Editorial de Roteiros](./Skill_Apresentacao_Editorial_de_Roteiros.md), a [Arquitetura de Dados e Migração para Astro](./Arquitetura_Dados_e_Migracao_Astro.md) e a [ADR — Publicação estruturada independente do Markdown](./ADR_Publicacao_Estruturada_Independente_do_Markdown.md).

Em caso de divergência:
- este documento prevalece quanto à **sequência visual da página**, à composição do template compartilhado e à independência dos componentes Astro em relação a Liquid;
- o Contrato Editorial prevalece quanto à semântica, alocação e conteúdo de cada domínio;
- as Skills especializadas prevalecem quanto à pesquisa e à estrutura editorial das respectivas fichas;
- o Design System, seus tokens e contratos vigentes prevalecem quanto à linguagem visual, acessibilidade e comportamento dos componentes.

A sequência abaixo é a ordem de referência. Seções condicionais podem ser omitidas quando não houver conteúdo útil e suficientemente sustentado; não se pode mudar sua posição apenas por conveniência de implementação.

## 2. Princípios invariáveis

1. **Um template compartilhado:** todos os roteiros usam a mesma arquitetura de página. Destinos diferentes fornecem dados e conteúdo diferentes, não layouts paralelos.
2. **Conteúdo preservado:** reorganizar não significa resumir até perder fatos, condições, custos, fontes, ressalvas, alternativas ou decisões.
3. **Dados antes da apresentação:** fatos e relações vêm dos registros canônicos; fichas editoriais tipadas preservam os campos próprios de cada família; narrativa genuína usa blocos narrativos estruturados.
4. **Publication Plan como autoridade:** seleção, ordem, visibilidade, estado de migração e cobertura são declarados no plano validado. O renderer não deduz essas propriedades a partir de Markdown, headings, classes ou HTML.
5. **Uma localização principal por informação:** resumos podem apontar para detalhes, mas não duplicá-los sem uma finalidade editorial distinta.
6. **Ausência não é preenchimento:** conteúdo sem evidência suficiente é omitido ou marcado como pendência conforme sua relevância; nunca substituído por texto genérico ou seção vazia.
7. **Sem exceções por destino:** Egito e Marrocos validam a generalização. Particularidades legítimas são representadas pelo modelo de agrupamento e pelos dados, não por páginas especiais.

## 3. Ordem canônica da página

A ordem prioriza a compreensão da viagem como experiência antes do aprofundamento de decisões e execução. O template compartilhado controla esta sequência; o Publication Plan declara a presença e a disponibilidade dos blocos, sem permitir que o renderer deduza ordem a partir do Markdown.

### 3.1 Abertura

Apresentar, nesta ordem:
1. Título da viagem.
2. Subtítulo editorial, lido de `TripManifest.subtitle`, quando definido; descrição/síntese editorial, lida de `TripManifest.summary`. Ambos são dados canônicos, nunca redação específica hardcoded na página Astro.
3. Exatamente quatro chips simples, sem card ou painel envolvendo o conjunto, nesta ordem: **Período**, **Noites**, **Hospedagens** e **Orçamento**.
4. Galeria principal, preferencialmente com cinco imagens relevantes quando houver mídia pública suficiente; não repetir imagens para completar quantidade.

A situação de visto para brasileiros deve aparecer próxima aos chips como aviso compacto ou indicador secundário, sem criar um quinto chip nem substituir um dos quatro. A mensagem deve distinguir visto obrigatório, dispensa, autorização eletrônica ou outra modalidade conforme dados estruturados e fontes atuais. Procedimentos, documentos, custos, validade e ressalvas ficam em Preparação e informações práticas. Não inferir nem hardcodear a situação documental no componente; sem registro estruturado confiável, não exibir uma conclusão e manter a lacuna no inventário de migração.

### 3.2 Percurso e mapa

Apresentar a visão geográfica panorâmica antes dos detalhes locais:
- mapa global com os locais e etapas relevantes;
- sequência real do percurso;
- cidades-base, circuitos itinerantes e agrupamentos regionais identificados como tipos distintos;
- resumo de conexões e distribuição de noites apenas quando contribuir para compreender a configuração da viagem.

Esta seção responde por onde a viagem passa e como seus destinos se relacionam. Não é o calendário nem a logística operacional detalhada. O mapa e a sequência devem refletir dados estruturados; não inferir coordenadas, ordem ou duração a partir de texto.

Bate-voltas e extensões podem aparecer em síntese panorâmica quando isso ajudar a entender a rota. A ficha completa, logística, duração porta a porta, custos e alternativas permanecem no agrupamento da cidade-base de origem.

### 3.3 Deslocamentos entre etapas

Apresentar, imediatamente após “Percurso e mapa” e antes das etapas detalhadas, os deslocamentos interurbanos que conectam cidades-base, circuitos itinerantes e regiões. A seção integra a leitura geográfica à progressão do percurso e permite compreender como o viajante passa de uma etapa à seguinte antes de abrir seus detalhes.

- Organizar os trechos na ordem real da viagem, identificando origem, destino, modalidade, percurso e estado da informação.
- Quando um deslocamento fizer parte da experiência de um circuito itinerante, apresentá-lo no contexto do próprio circuito; não duplicá-lo como ligação independente entre etapas.
- Manter excursões, bate-voltas e transporte urbano junto à cidade-base ou etapa de origem.
- Preservar alternativas, duração porta a porta, custo, conforto, frequência, risco de conexão, paradas e ressalvas quando forem relevantes para a decisão.
- Distinguir opções recomendadas, alternativas em avaliação e serviços efetivamente contratados. A apresentação não transforma recomendação em seleção ou reserva.
- Omitir a seção quando não houver ligações interurbanas relevantes; não criar heading vazio.

### 3.4 Etapas da viagem

Apresentar cidades-base, circuitos itinerantes e regiões em um único conjunto de abas de primeiro nível, na ordem real do percurso, quando houver duas ou mais etapas principais. Com apenas uma etapa, apresentar o conteúdo diretamente, sem tabs artificiais.

Tipos possíveis:
- cidade-base;
- circuito itinerante;
- agrupamento regional;
- destino com pernoite independente e autonomia turística real.

Bate-voltas pertencem à cidade-base de origem. Paradas de passagem permanecem associadas à etapa correspondente. Conexões técnicas não se tornam agrupamentos turísticos apenas por envolverem pernoite.

Cada agrupamento mantém conteúdo e composição próprios, conforme seu tipo. A ordem interna dos agrupamentos é definida abaixo e pelos contratos editoriais de domínio; a ordem global não autoriza achatar fichas nem duplicar conteúdo local.

#### Ordem interna da cidade-base

O cabeçalho apresenta perfil, função no roteiro, permanência e logística de chegada/permanência. Os blocos seguem esta ordem:
1. **Atrações e experiências.**
2. **Bate-voltas e excursões**, vinculados à base de origem.
3. **Gastronomia.**
4. **Restaurantes**, como subseção própria e condicional.
5. **Bairros e regiões**, com comparação territorial por RegionCard quando houver pesquisa suficiente.
6. **Hospedagem**, com StayCard e relação explícita com a região correspondente.
7. **Transporte local**, sempre como último bloco da cidade-base, quando houver informação operacional relevante. Usar `LocalTransportEditorial` agrupado por `VisitGroup` e o componente compartilhado `TransportComparison`; não repetir esses cards em Execução → Transportes.

Pratos e experiências culinárias pertencem a Gastronomia; estabelecimentos pesquisados pertencem a Restaurantes. Blocos sem conteúdo útil são omitidos sem alterar a ordem relativa dos demais.

#### Ordem interna do circuito itinerante

O circuito usa composição própria, sem simular uma cidade-base:
1. perfil, função e duração;
2. sequência de etapas e deslocamentos;
3. atrações e experiências vinculadas à etapa geográfica correta;
4. pernoites e hospedagens;
5. alimentação e serviços incluídos, quando relevantes;
6. transporte, operador, veículo, bagagem, segurança e contingências;
7. integração com os agrupamentos de entrada e saída.

A sequência deve preservar a lógica cronológica e a rastreabilidade.

#### Agrupamento regional

A estrutura reflete a geografia e a lógica de visita reais, identifica localidades, pernoites e origem dos deslocamentos, sem simular uma cidade-base dominante.

### 3.5 Decisão sazonal

Quando houver análise relevante e suficientemente pesquisada, apresentar período recomendado, justificativa, alternativa principal, vantagens, desvantagens, riscos e dependências. Esta seção vem imediatamente depois dos agrupamentos e antes das informações transversais e da execução detalhada. A abertura, o percurso e o conteúdo turístico já terão apresentado o que a viagem oferece.

Se não houver comparação útil ou evidência suficiente, omitir a seção sem placeholder. Não transformar a decisão sazonal em inventário metodológico nem repetir a mesma justificativa em vários pontos.

### 3.6 Informações transversais

Reunir informações que atravessam mais de uma etapa ou afetam a viagem como um todo, desde que não pertençam a uma seção operacional específica. Podem entrar aqui requisitos comuns, decisões transversais e comparações consolidadas não relacionadas ao transporte.

Voos internacionais, deslocamentos entre cidades-base, transporte local e excursões não pertencem a esta seção: suas comparações e condições operacionais ficam reunidas em **Execução detalhada → Transportes**, evitando dispersão e duplicação. Omitir blocos sem conteúdo relevante.

### 3.7 Execução detalhada

Apresentar como realizar a viagem, nesta ordem:
1. **Roteiro diário de referência** — calendário, sequência cronológica e referências às atividades e trechos.
2. **Transportes** — seção operacional própria, semelhante à composição já aprovada no site publicado, com voos internacionais, deslocamentos entre cidades-base, excursões e deslocamentos especiais, conforme a alocação do roteiro. Apresentar alternativas comparadas, duração porta a porta, custo, conforto, frequência, risco de conexão, condições, recomendação e reconfirmação. Não duplicar fichas completas que tenham outro local primário.
3. **Mapas complementares** necessários à execução, quando agregarem orientação prática.

#### Transportes — estrutura interna obrigatória quando houver conteúdo

A seção operacional de transportes integra Execução detalhada e segue esta ordem:
1. **Voos internacionais** — ida e retorno, aeroportos, escalas, duração porta a porta, bilhete único, proteção de conexão, bagagem, custo e documentação de trânsito.
2. **Deslocamentos entre cidades-base** — trechos na ordem real, comparando modalidades, duração, custo, conforto, frequência, conexões, condições de compra e margem operacional.
3. **Excursões e deslocamentos especiais** — somente quando houver transporte transversal à programação diária que mereça comparação própria.
4. **Contratação e reconfirmação** — condições de emissão/compra, cancelamento, confirmação de operadores, horários e pontos de encontro.

O resumo geográfico após o mapa pode identificar as ligações do percurso, mas não substitui nem duplica as comparações completas desta seção. Transporte local permanece no fim da respectiva cidade-base.

Distinguir esta seção do Percurso e mapa: aqui o foco é calendário e operação, não a visão geográfica panorâmica. O calendário referencia atividades, excursões e trechos; não duplica suas fichas editoriais. Quando um detalhe já estiver em um agrupamento, apresentar síntese e referência.

### 3.8 Orçamento detalhado

`TripBudgetSummary` é o componente independente do resumo financeiro da viagem. Recebe o registro agregado e as somatórias por categoria já calculadas pela composição de publicação. Apresenta o total global conforme o estado do resumo e as nove categorias definidas no contrato semântico: voos internacionais, hospedagem, alimentação, transporte interno, excursões, ingressos e atrações, vistos, seguro viagem e outras despesas. As somatórias de categoria são convertidas para a moeda-base somente com taxas datadas e sustentadas por Evidence; os subtotais originais por moeda permanecem disponíveis para auditoria. Itens opcionais não entram nas somatórias do cenário-base. O total global inclui a contingência declarada. A abertura consome o mesmo registro `TripBudgetSummary` pelo indicador financeiro, sem duplicar o painel.

O detalhamento dos `BudgetItem` é outro componente e outra função editorial. Ele apresenta os itens individuais nas seções específicas do orçamento; não repete o resumo global nem substitui as somatórias por categoria.


Apresentar custos consolidados depois da configuração da viagem e da execução:
- total estimado e escopo do grupo;
- categorias e subtotais;
- moeda, premissas, inclusões e exclusões;
- contingência e custos opcionais separados;
- estados de confirmação, estimativa ou pendência;
- fontes e data de consulta relevantes.

O chip da abertura é apenas síntese. A seção detalhada não deve repetir um segundo painel resumido antes da decomposição financeira.

### 3.9 Preparação e informações práticas

A seção de preparação reúne documentos, vistos e procedimentos de entrada, cultura, etiqueta, segurança, saúde, acessibilidade, contatos de emergência, conectividade, pagamentos e contingências, conforme aplicável.

A ordem interna é fixa:
1. **Visto** — modalidade e exigência aplicável aos viajantes, custo, validade do passaporte, documentos, fonte, data de consulta, procedimento oficial e reconfirmação.
2. **Cultura, etiqueta e segurança** — alertas de viagem com severidade, escopo, data e fontes; orientações práticas agrupadas por tema, incluindo cultura/etiqueta, segurança pessoal, saúde e prevenção, acessibilidade e mobilidade, quando houver conteúdo útil.
3. **Contatos úteis e emergência** — sempre por último, distinguindo emergência nacional, apoio turístico/polícia turística, contatos locais e assistência consular. Preservar números, canais, jurisdição, disponibilidade, fontes e data de verificação.

O VisaCard comunica a exigência de entrada por estado explícito (`requirement_state`) e não representa o andamento de solicitação ou emissão individual. O link oficial de procedimento é opcional e não substitui fonte, data ou reconfirmação.

Alertas críticos que alterem uma decisão ou a execução também podem ser contextualizados junto ao trecho afetado, com referência à informação completa. Não presumir ausência de risco ou exigência documental. Não criar headings vazios nem preencher lacunas com conteúdo genérico.

### 3.10 Fontes e pendências

Permanece ao final. As fontes, proveniência e datas de consulta acompanham as informações correspondentes e podem ser consolidadas aqui quando necessário. Pendências públicas só aparecem quando tiverem consequência prática para o viajante. Inventários de migração, histórico editorial e metadados internos não integram a página pública.

## 4. Regras de alocação e não duplicação

- Informação específica de uma cidade-base pertence à sua tab.
- Informação própria de um circuito pertence à tab do circuito.
- Bate-volta pertence à cidade-base de origem.
- O mapa pode resumir as ligações entre etapas; as comparações completas de voos internacionais, deslocamentos entre bases e excursões ficam em Execução detalhada → Transportes. Transporte local permanece na cidade-base.
- Mapa e rota apresentam a visão global; não substituem fichas locais.
- Calendário ordena a execução; não recria as fichas das atividades.
- Orçamento detalha custos; a abertura apenas resume o total.
- Preparação reúne orientações transversais; alertas relevantes também podem ser referenciados no contexto da decisão.
- Toda unidade editorial deve ter um local primário no Publication Plan. Referências cruzadas são permitidas; duplicação de conteúdo completo exige justificativa explícita.

## 5. Fronteira obrigatória de implementação Astro

### 5.1 Componentes Astro próprios

Astro deve possuir sua própria implementação de layout, seções, navegação, tabs, cards, indicadores, chips, galerias, mapas e demais elementos de apresentação necessários.

É permitido estudar o site atual para identificar:
- linguagem visual aprovada;
- hierarquia, espaçamento, tipografia e tokens;
- comportamento e estados observáveis;
- acessibilidade, responsividade e fallbacks;
- padrões de conteúdo e composição que devem ser preservados.

Com base nisso, os componentes devem ser **implementados novamente em Astro**, usando as tecnologias e contratos próprios da nova aplicação.

### 5.2 Proibições explícitas

A implementação Astro não pode:
- importar, invocar ou executar includes, layouts, macros, filtros ou templates Liquid;
- encapsular HTML gerado por Liquid em componentes Astro;
- usar componentes Liquid por meio de wrappers, iframes, includes indiretos, endpoints ou qualquer outra ponte;
- copiar e manter o código Liquid como implementação compartilhada ou dependência da nova aplicação;
- ler arquivos Liquid para construir o DOM, selecionar conteúdo, definir ordem, visibilidade ou estado;
- depender de classes, seletores, nomes de includes ou convenções internas do Liquid como contrato de runtime;
- introduzir uma camada de compatibilidade que mantenha os componentes Liquid vivos dentro do Astro.

O código Liquid existente é referência histórica e evidência temporária para a migração, não biblioteca de componentes da aplicação Astro.

### 5.3 Reutilização permitida

A reutilização deve ocorrer nos níveis corretos:
- tokens e decisões do Design System;
- contratos semânticos e schemas independentes de tecnologia;
- dados canônicos, fichas editoriais tipadas e Publication Plan;
- ativos licenciados e referências de mídia;
- padrões visuais e comportamentos aprovados, reimplementados de forma independente.

Não compartilhar implementação Liquid. Não duplicar regras de domínio no componente visual. Componentes Astro recebem dados tipados e aplicam os contratos editoriais e visuais.

### 5.4 Organização e responsabilidade dos componentes

- O layout Astro controla a sequência global da página.
- `TripPageTemplate.astro` controla também a estrutura interna da abertura: recebe os slots `opening-copy` e `opening-gallery` e os renderiza nessa ordem. A cópia contém título, descrição/síntese e os quatro chips; a galeria vem depois. Páginas consumidoras não devem recriar a seção `trip-hero` nem inverter esses slots.
- Componentes de seção organizam conteúdo e navegação de uma função editorial.
- `TripBudgetSummary/TripBudgetSummary.astro` e `TripBudgetSummary.css` formam o componente do resumo financeiro. Recebe `TripBudgetSummary` e somatórias por categoria já compostas na moeda-base; não consulta dados, resolve referências, converte moedas nem recalcula agregados.
- `Budget/Budget.astro` e `Budget.css` formam outro componente, destinado ao detalhamento dos itens individuais em seções específicas. Não repete o resumo nem recalcula somatórias. Nenhuma página de destino mantém markup ou formatação financeira desses componentes.
- Componentes de domínio apresentam fichas específicas sem apagar seus campos próprios.
- `Indicator/Indicator.astro` e `Indicator.css` implementam o indicador visual reutilizável. Recebem label e valor obrigatórios, ícone SVG do conjunto de assets do site e nota opcional, variante compacta opcional e metadados de teste; controlam a estrutura semântica acessível e a apresentação. Indicadores de atrações resumem duração, funcionamento e ingresso: textos extensos, condições sazonais e alternativas completas permanecem nos detalhes da ficha, nunca no valor principal. Componentes de domínio preparam os dados e organizam a coleção, sem repetir o markup interno do indicador.
- Componentes primitivos implementam padrões visuais compartilhados quando houver contrato e reutilização real.
- Componentes não inventam dados, não alteram estados de evidência e não inferem semântica pelo texto.
- Os estilos consomem tokens do Design System; não reproduzem valores arbitrários do CSS legado.

A estrutura deve evitar tanto páginas monolíticas quanto um componente genérico com dezenas de condicionais. Cada componente tem responsabilidade única, API tipada e testes próprios.

## 6. Relação com Liquid e política de remoção

Liquid permanece temporariamente apenas para manter a publicação Jekyll existente enquanto Astro é construído e validado. Essa coexistência é transitória e não autoriza novas dependências entre as duas implementações.

A remoção deve ocorrer de forma verificável:
1. implementar o equivalente Astro independente;
2. migrar todos os dados e conteúdos consumidos pelo componente/arquivo legado;
3. comprovar paridade semântica e editorial, incluindo estados opcionais e conteúdo de fallback;
4. validar DOM, acessibilidade, responsividade, links, mídia e testes;
5. confirmar que nenhum layout, página, workflow ou build Jekyll ainda depende do arquivo;
6. remover o arquivo Liquid e atualizar referências, testes e documentação na mesma mudança coerente.

No corte definitivo, remover os layouts, includes, estilos, scripts, parsers, workflows e dependências Liquid/Jekyll que tenham sido substituídos. Não manter cópias “por garantia” sem consumidor identificado. Não apagar arquivos ainda necessários ao site publicado antes da troca controlada para Astro e do plano de rollback aprovado.

## 7. Critérios de aceite do template

A implementação só atende a este contrato quando:

- [ ] existe um único layout compartilhado para todos os roteiros;
- [ ] a sequência global de seções corresponde à seção 3, respeitando omissões condicionais;
- [ ] a abertura apresenta título, descrição/síntese, os quatro chips e galeria nessa ordem, sem painel externo;
- [ ] mapa e rota representam os agrupamentos e a sequência geográfica corretos;
- [ ] informações transversais estão fora das tabs locais;
- [ ] tabs seguem a ordem real do percurso e têm fallback acessível sem JavaScript;
- [ ] cada tipo de agrupamento apresenta seu próprio conteúdo, sem simular uma cidade-base onde ela não existe;
- [ ] a ordem interna das cidades-base é validada no DOM;
- [ ] fichas editoriais preservam campos, fontes, imagens, estados, condições e relações;
- [ ] dados resumidos e detalhes não estão duplicados sem finalidade distinta;
- [ ] o build Astro não importa, executa, encapsula nem depende de componentes Liquid;
- [ ] testes comprovam a independência do renderer e a ausência de referências Liquid no grafo de dependências Astro;
- [ ] desktop, tablet e mobile foram inspecionados, com acessibilidade, teclado, foco e fallback verificados;
- [ ] Egito e Marrocos passam pelo mesmo template, sem exceções locais;
- [ ] fixtures sintéticas cobrem cidade-base única, múltiplas bases, circuito itinerante, agrupamento regional, bate-voltas, conteúdo parcial e ausência legítima de seções.

Snapshots isolados, compilação bem-sucedida ou presença de headings não comprovam conformidade. A validação precisa cobrir conteúdo, ordem, DOM, comportamento e apresentação renderizada.

## 8. Estratégia de execução e controle de escopo

A implementação deve avançar em incrementos coerentes, não em sucessivas correções locais desconectadas:

1. consolidar o contrato e os testes estruturais;
2. implementar o layout compartilhado e os componentes Astro próprios;
3. integrar o Egito como piloto completo, sem descartar conteúdo pendente;
4. validar Marrocos como segundo caso, incluindo circuito itinerante;
5. corrigir lacunas universais no template e nos contratos, não com exceções por destino;
6. migrar os demais roteiros em lotes coerentes;
7. executar o corte, remover Liquid/Jekyll substituídos e limpar código/workflows temporários.

Cada incremento deve ter escopo fechado, critérios observáveis e testes executados antes de ser considerado concluído. A primeira implementação funcional deve entregar a composição compartilhada de ponta a ponta, não apenas componentes isolados sem integração ao template. Agrupar layout, navegação, seções e componentes necessários em entregas coerentes. Não abrir PRs fragmentadas para mudanças que pertencem ao mesmo fluxo funcional. Não fazer merge ou deploy sem autorização explícita.

---

## Histórico

- **1.7 — 28/12/2026:** fixa a abertura como título, descrição/síntese, quatro chips e galeria; `TripPageTemplate` controla essa ordem por slots separados, impedindo inversão acidental.
- **1.5 — 28/12/2026:** define `Indicator` como componente Astro reutilizável, com API tipada, estilos próprios e responsabilidade semântica independente dos componentes de domínio.

- **1.4 — 27/12/2026:** posiciona “Deslocamentos entre etapas” imediatamente após “Percurso e mapa”, antes das etapas detalhadas; renomeia a seção de agrupamentos para “Etapas da viagem” e restringe Informações transversais ao conteúdo que não pertence à nova seção.
- **1.1 — 27/12/2026:** alinha a ordem global à decisão registrada na [issue #441](https://github.com/eduardofsamaral/trip-planner/issues/441) e preserva a ordem interna de cidade-base definida no Contrato Editorial.
- **1.0 — 27/12/2026:** consolida a ordem global da página, a ordem interna dos agrupamentos e a proibição de reutilização de componentes Liquid na implementação Astro.
