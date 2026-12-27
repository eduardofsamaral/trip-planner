---
layout: page
title: "Contrato do Template Editorial Compartilhado — Astro"
permalink: /metodo/template-editorial-astro/
---

# Contrato do Template Editorial Compartilhado — Astro

**Versão:** 1.0  
**Status:** normativo para a implementação Astro  
**Escopo:** todos os roteiros atuais e futuros do Planejador de Viagens.

## 1. Objetivo e autoridade

Este documento define a composição de primeiro nível da página de cada roteiro, a ordem interna dos agrupamentos de visita e a fronteira de implementação do template compartilhado em Astro.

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

### 3.1 Abertura da viagem

A abertura é o primeiro bloco da página e apresenta, nesta ordem:

1. Galeria principal com **cinco imagens** relevantes à identidade e ao percurso da viagem, quando houver mídia pública suficiente. Aplicar fallback documentado quando não houver cinco imagens válidas; não repetir imagens apenas para completar a quantidade.
2. Título da viagem.
3. Subtítulo e descrição editorial concisa, quando disponíveis.
4. Exatamente quatro chips simples, sem card, painel ou contêiner visual envolvendo o conjunto, nesta ordem fixa:
   - **Período:** datas de início e término;
   - **Noites:** total de pernoites efetivamente planejados;
   - **Hospedagens:** quantidade de estadias planejadas;
   - **Orçamento:** faixa ou total estimado, com moeda explícita e escopo do grupo quando necessário.

Os valores devem ser curtos e inequívocos (por exemplo, “13 noites”, “4 hospedagens” e “R$ 37.200–54.000 · casal”). Os dados devem ser derivados de fontes estruturadas e rastreáveis. Não acrescentar nesta faixa duração em dias, cidades-base, origem/retorno, estados de pesquisa ou outros indicadores. Não renderizar TripFacts ou indicadores antigos em paralelo.

A galeria pode ser omitida apenas quando não houver mídia pública válida; os quatro chips continuam sujeitos à disponibilidade real dos dados. Não inventar valores para completar a abertura.

### 3.2 Decisão sazonal

Quando a sazonalidade for relevante e houver comparação suficientemente pesquisada, apresentar a decisão sazonal logo após a abertura:
- janela recomendada e alternativa principal;
- vantagens e desvantagens decisivas;
- recomendação explícita e justificativa;
- riscos, limitações ou dependências que possam alterar a escolha.

Usar o comparativo visual compacto definido pela Skill. Não publicar inventário extenso de critérios nem repetir a decisão em vários pontos da página. Quando a seção não se aplicar ou a evidência for insuficiente, omiti-la sem placeholder.

### 3.3 Percurso e mapa

Apresentar a visão geográfica global antes dos detalhes locais:
- mapa incorporado com os locais e agrupamentos relevantes;
- sequência real do percurso, respeitando a ordem de visita;
- cidades-base, circuitos itinerantes e agrupamentos regionais identificados como tipos distintos;
- resumo visual da rota e das conexões necessárias.

O mapa e a sequência devem refletir os dados estruturados. Não inferir coordenadas, ordem ou duração a partir de texto. O circuito itinerante é uma etapa própria do percurso, não uma cidade-base nem um simples transfer entre bases.

O resumo global de bate-voltas e extensões, quando útil, é panorâmico: origem, destino, retorno, período e estado explícito. A ficha completa, logística, duração porta a porta, custos e alternativas permanecem no agrupamento da cidade-base de origem.

### 3.4 Informações transversais do percurso

Depois do mapa e antes dos detalhes por agrupamento, apresentar os blocos operacionais que atravessam a viagem:
- voos internacionais de ida e retorno;
- transfers e deslocamentos intermunicipais entre agrupamentos;
- resumo consolidado de transporte e conexões;
- avisos transversais de logística que afetem mais de uma etapa.

Não colocar aqui o transporte urbano de uma cidade nem os detalhes de um circuito itinerante: pertencem aos respectivos agrupamentos. O resumo pode sintetizar conexões, mas não duplicar suas fichas completas. Omitir blocos sem conteúdo relevante.

### 3.5 Agrupamentos de visita — cidades-base, circuitos e regiões

Os agrupamentos são apresentados em um único conjunto de tabs de primeiro nível, na ordem real do percurso, quando houver dois ou mais agrupamentos principais. Com apenas um agrupamento, apresentar o conteúdo diretamente, sem criar tabs artificiais.

Tipos possíveis:
- cidade-base;
- circuito itinerante;
- agrupamento regional;
- destino com pernoite independente e autonomia turística real.

Bate-voltas pertencem à cidade-base de origem. Paradas de passagem permanecem associadas à etapa correspondente. Conexões técnicas não se tornam agrupamentos turísticos apenas por envolverem pernoite.

Cada tab possui cabeçalho próprio, com título, descrição/função e metadados compatíveis com seu tipo. Cidade-base e circuito compartilham hierarquia e escala de cabeçalho, mas mantêm identidade visual e conteúdo específicos. O circuito deve ter identidade cromática semântica própria, usando tokens acessíveis.

#### Ordem interna da cidade-base

O cabeçalho da cidade-base apresenta perfil, função no roteiro, permanência e logística de chegada/permanência. Abaixo dele, os blocos seguem esta ordem:

1. **Atrações e experiências.**
2. **Gastronomia.**
3. **Restaurantes**, como subseção própria e condicional.
4. **Bairros e hospedagem.**
5. **Bate-voltas e excursões**, vinculados à base de origem.
6. **Transporte local**, quando houver informação operacional relevante.

Atrações e experiências sempre precedem gastronomia. Pratos e experiências culinárias pertencem a Gastronomia; estabelecimentos pesquisados pertencem a Restaurantes. Hospedagem mantém fichas e critérios comparáveis próprios. Bate-voltas e excursões mantêm sua logística junto à base de origem, sem duplicação na visão global. Blocos sem conteúdo útil são omitidos, sem alterar a ordem relativa dos demais.

#### Ordem interna do circuito itinerante

O circuito usa composição própria, sem simular uma cidade-base:
1. perfil, função e duração total;
2. sequência de etapas e deslocamentos;
3. atrações e experiências vinculadas à etapa geográfica correta;
4. pernoites e hospedagens do percurso;
5. alimentação e serviços incluídos, quando relevantes;
6. transporte, operador, veículo, bagagem, segurança e contingências;
7. integração com os agrupamentos de entrada e saída.

A ordem pode ser ajustada para refletir a sequência operacional real do circuito, desde que preserve a lógica cronológica e a rastreabilidade. Não criar bairros, transporte urbano ou subseções sem pertinência.

#### Agrupamento regional

A estrutura deve refletir a geografia e a lógica de visita reais, identificar localidades, pernoites e origem dos deslocamentos, sem fingir que existe uma cidade-base dominante. Aplicar a precedência de atrações sobre gastronomia quando ambas estiverem presentes.

### 3.6 Execução detalhada da viagem

Depois dos agrupamentos, apresentar as informações consolidadas necessárias para executar o roteiro:
- calendário ou roteiro dia a dia, quando disponível e útil;
- sequência cronológica e referências às atividades e trechos;
- detalhes consolidados de transporte que não pertençam exclusivamente a um agrupamento;
- comparações transversais necessárias à decisão.

O calendário referencia atividades, excursões e trechos tipados; não duplica suas fichas editoriais. Se uma informação já estiver detalhada em um agrupamento, o calendário apresenta apenas a síntese e a referência correspondente.

### 3.7 Orçamento detalhado

Apresentar a consolidação financeira depois da visão de percurso e dos detalhes dos agrupamentos:
- total estimado e escopo do grupo;
- categorias e subtotais;
- moeda, premissas, inclusões e exclusões;
- contingência e custos opcionais separados;
- estados de confirmação, estimativa ou pendência;
- fontes e data de consulta relevantes.

O chip da abertura é apenas uma síntese. Não repetir a mesma faixa como um segundo painel resumido antes da seção detalhada. O orçamento não deve anteceder a apresentação da viagem.

### 3.8 Preparação e informações práticas

Reunir as orientações transversais que ajudam o viajante a preparar e executar a viagem:
- documentos, vistos e regras de entrada;
- saúde e segurança;
- cultura, etiqueta e cuidados locais;
- acessibilidade e necessidades específicas, quando pesquisadas;
- contatos de emergência e assistência consular;
- conectividade, pagamentos e outros serviços práticos, quando relevantes;
- contingências, alertas e pendências acionáveis.

Organizar por tema, com hierarquia clara. Alertas críticos ou condições que alterem uma decisão devem aparecer também junto ao trecho afetado, com referência à informação completa aqui quando necessário. Não presumir ausência de risco, acessibilidade ou exigência documental.

### 3.9 Fontes e pendências

Fontes, proveniência e data de consulta devem acompanhar a informação a que dão suporte e, quando necessário, integrar uma área final de referências. Pendências públicas só aparecem quando tiverem consequência prática para o viajante. Inventários de migração, notas de auditoria, histórico editorial e metadados internos não fazem parte da página pública.

## 4. Regras de alocação e não duplicação

- Informação específica de uma cidade-base pertence à sua tab.
- Informação própria de um circuito pertence à tab do circuito.
- Bate-volta pertence à cidade-base de origem.
- Voos internacionais e transfers entre agrupamentos são transversais.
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
- Componentes de seção organizam conteúdo e navegação de uma função editorial.
- Componentes de domínio apresentam fichas específicas sem apagar seus campos próprios.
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
- [ ] a abertura apresenta galeria, identidade e os quatro chips na ordem e sem painel externo;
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

- **1.0 — 27/12/2026:** consolida a ordem global da página, a ordem interna dos agrupamentos e a proibição de reutilização de componentes Liquid na implementação Astro.
