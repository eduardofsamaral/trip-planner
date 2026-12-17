---
layout: page
title: "Skill — Sistema de Design"
permalink: /metodo/sistema-de-design/
---

# Skill — Sistema de Design

**Versão:** 1.2  
**Projeto:** Planejador de Viagens  
**Escopo:** governança da linguagem visual, tokens, temas, componentes visuais e validação da interface publicada.

> Esta Skill define como o sistema visual é arquitetado, documentado, evoluído e validado. Não substitui as regras de conteúdo e domínio das Skills especializadas, nem define por si só a composição editorial de cada roteiro.

## 1. Objetivo e princípios

Manter uma linguagem visual coerente, acessível, responsiva e sustentável, reduzindo valores duplicados sem apagar diferenças funcionais entre componentes.

Princípios obrigatórios:

- Uma intenção visual compartilhada deve ter uma definição rastreável.
- Componentes consomem preferencialmente tokens semânticos, não valores primitivos nem cores literais.
- O tema fornece os valores dos papéis semânticos; não é uma camada paralela de estilos.
- Semelhança visual não implica compartilhamento de conteúdo, dados, regras de domínio ou árvore DOM.
- Geometria e layout específicos permanecem locais quando não representam uma intenção reutilizável.
- Tokens específicos de componente são permitidos quando uma necessidade recorrente e comprovada os justificar.
- Acessibilidade, legibilidade e comportamento responsivo são requisitos funcionais.
- Não preservar regras visuais obsoletas apenas para manter roteiros ainda não migrados. O Egito é a referência visual vigente; outros roteiros serão migrados posteriormente.

## 2. Escopo e precedência

Esta Skill governa:

- arquitetura e nomenclatura de tokens;
- relação entre valores primitivos, papéis semânticos e temas;
- contratos visuais compartilhados;
- taxonomia e responsabilidades dos componentes visuais;
- integração de CSS e JavaScript com o tema;
- critérios de acessibilidade, responsividade e interação;
- testes, documentação e processo de migração.

A responsabilidade pelo conteúdo permanece nas Skills de domínio. A Skill Editorial define a composição e a publicação web. O Padrão Visual Compartilhado define princípios transversais de qualidade editorial e visual.

Em caso de conflito:
1. A Skill especializada governa fatos, campos e regras de domínio.
2. A Skill de Planejamento governa decisões e logística da viagem.
3. Esta Skill governa tokens, temas, contratos visuais e validação do sistema de design.
4. A Skill Editorial governa a composição e a implementação da publicação.
5. O Padrão Visual Compartilhado governa princípios transversais de qualidade visual, acessibilidade editorial e atribuição.

Uma regra de domínio não deve ser alterada para acomodar um componente visual. Uma regra de apresentação não deve duplicar a fonte de verdade do conteúdo.

## 3. Arquitetura do sistema visual

A arquitetura possui camadas com responsabilidades distintas:

### 3.1 Tokens primitivos

Representam valores fundamentais, sem carregar intenção de uso.

Categorias possíveis:
- cores-base;
- escala tipográfica;
- escala de espaçamento;
- raios;
- larguras de borda;
- elevação/sombras;
- durações e curvas de movimento.

Primitivos não devem ser consumidos diretamente por componentes quando houver um papel semântico adequado.

### 3.2 Tokens semânticos

Representam a função visual, por exemplo:
- texto principal, secundário e sobre superfície de destaque;
- superfície de página, card, superfície suave e superfície elevada;
- borda discreta, forte e de estado;
- ação primária e secundária;
- estados neutro, informativo, positivo, warning e crítico;
- foco visível;
- papéis de mapa: rota, marcador principal, marcador opcional, preenchimentos e bordas;
- papéis tipográficos e escalas de espaço.

São a interface pública preferencial entre o tema e os componentes. Seus nomes devem expressar intenção, não valor hexadecimal, componente consumidor ou tema específico.

### 3.3 Tema

O tema fornece valores concretos aos tokens semânticos. Deve ser possível trocar o tema sem reescrever regras dos componentes.

- O tema não substitui nem duplica a camada semântica.
- Componentes não devem selecionar cores por nome de tema.
- Não criar paletas independentes dentro de componentes ou scripts.
- A configuração do tema deve ser a fonte única dos valores usados por CSS e JavaScript.
- Valores ausentes devem ter fallback seguro e documentado, sem criar divergência entre renderização CSS e comportamento JS.

### 3.4 Tokens específicos de componente

Podem ser criados quando:
- a necessidade é recorrente;
- não corresponde adequadamente a um token semântico existente;
- pertence de fato ao contrato visual daquele componente;
- a justificativa, os consumidores e a regra de manutenção são documentados.

Não criar token para valor isolado que represente geometria estrutural, como largura exclusiva de imagem, proporção de galeria ou dimensão particular de grid.

### 3.5 Componentes e padrões

Componentes devem consumir tokens semânticos e, quando justificado, tokens próprios. A estrutura, os dados e as regras de domínio continuam independentes quando sua função for diferente.

## 4. Nomenclatura e organização

A nomenclatura proposta para a arquitetura é:

- `--ds-primitive-*` para valores primitivos;
- `--ds-semantic-*` para papéis semânticos;
- `--theme-*` somente para valores de configuração do tema, quando necessário;
- `--ds-component-*` para tokens específicos de componente justificados.

A nomenclatura definitiva deve ser aplicada de forma consistente na implementação e no catálogo. Não manter aliases redundantes indefinidamente. Se uma migração exigir compatibilidade temporária, registrar origem, consumidores e critério de remoção.

Não codificar nomes de temas nos tokens semânticos. Não criar token cujo nome seja apenas uma repetição do seletor CSS que o consome.

## 5. Tipografia

A tipografia deve ser definida por função e hierarquia, não por ajustes arbitrários em cada seletor.

- `--atlas-font-display` representa Manrope para títulos editoriais e destaques definidos pela hierarquia vigente.
- `--atlas-font-body` representa a família funcional sem serifa para corpo, interface e informação operacional.
- Escalas de tamanho, pesos e entrelinhas devem ser centralizados quando houver intenção recorrente.
- Tamanhos fluidos e dimensões tipográficas intrínsecas de um componente podem permanecer locais quando justificadas.
- Não criar tokens para cada combinação isolada de peso e tamanho.
- Não alterar a hierarquia semântica dos headings apenas para obter aparência visual.
- O padrão do Egito é a referência vigente; não manter exceções antigas de outros roteiros como requisito permanente.

## 6. Taxonomia e contratos visuais

Os nomes e responsabilidades vigentes são:

| Componente | Domínio | Responsabilidade |
|---|---|---|
| `HighlightCard` | Atrações | Ficha editorial de destaque, com descrição, mídia, indicadores e detalhes. |
| `ListItemCard` | Comidas e bebidas | Ficha de item gastronômico, com dados e detalhes próprios. |
| `EntityCard` | Restaurantes e hospedagens | Apresentação visual compartilhada de entidades, preservando dados e regras de domínio próprios. |
| `Chip` | Comidas, restaurantes e hospedagens | Metadado compacto com estrutura, apresentação e comportamento compartilhados. |
| `Indicator` | Atrações | Informação estruturada com rótulo, valor, nota opcional e ícone. |
| `CardList` | Contêiner | Agrupamento/listagem de cards; não é um tipo de card individual. |

### 6.1 EntityCard

Restaurantes e hospedagens compartilham o contrato visual de `EntityCard`, mas não o contrato de conteúdo.

- Campos, evidências, fontes, condicionais e regras de domínio continuam específicos.
- Compartilhar apresentação não autoriza unificar árvores DOM, includes Liquid ou dados.
- Alterações visuais comuns devem ser feitas de forma controlada, sem efeitos colaterais sobre a lógica de cada domínio.

### 6.2 ListItemCard e HighlightCard

- `ListItemCard` atende comidas e bebidas.
- `HighlightCard` atende atrações e mantém maior destaque editorial.
- Não usar esses nomes como sinônimos genéricos de card.
- Não elevar ou reduzir a hierarquia editorial apenas para uniformizar dimensões.

### 6.3 Chip e Indicator são componentes distintos

`Chip` e `Indicator` não são variantes de um componente genérico.

**Chip**
- Metadado compacto.
- Apresentação em linha e formato de cápsula conforme o padrão aprovado.
- Ícone à esquerda quando aplicável.
- Texto e quebras devem permanecer legíveis em telas estreitas.
- Utilizado por comidas/bebidas, restaurantes e hospedagens.

**Indicator**
- Informação estruturada e decisória de atração.
- Rótulo, valor e nota auxiliar opcional na coluna textual.
- Ícone à direita, alinhado ao topo.
- Nota abaixo do valor, alinhada à coluna textual.
- Caixa retangular com cantos arredondados, fundo de card e borda discreta.
- Não deve oferecer uma variante visual chamada `chip`.

A função determina o componente. Não converter um indicador em chip apenas para reduzir espaço, nem usar um chip para representar uma informação que exige rótulo e nota estruturados.


### 6.4 Componentes estruturais e de navegação

Estes componentes organizam a página, a hierarquia e a navegação. Não são cards de conteúdo e não devem ser classificados como variantes de `HighlightCard`, `ListItemCard` ou `EntityCard`.

- **`TripHero`**: abertura editorial da página de viagem, com título, contexto, resumo e estado quando aplicável.
- **`TripGallery`**: composição de imagens da viagem, com legendas, créditos e hierarquia entre imagem principal e complementares.
- **`SiteNavigation`**: navegação global do site.
- **`Breadcrumb`**: orientação hierárquica e retorno à seção superior.
- **`SectionHeader`**: introdução e título de uma seção. Deve manter hierarquia de headings e não ser confundido com um card.

Esses nomes identificam padrões visuais e responsabilidades. Só devem se tornar componentes de código independentes quando houver reutilização real, contrato estável e benefício de manutenção. Uma estrutura única usada apenas pelo layout pode continuar implementada diretamente nele.

### 6.5 Componentes de percurso e organização

- **`TripMap`**: mapa interativo e sua alternativa textual. Consome cores do tema, apresenta apenas os dados fornecidos e não transforma proximidade geográfica em afirmação de facilidade de deslocamento.
- **`TripBase`**: representação de uma cidade-base, incluindo papel no roteiro e noites quando disponíveis.
- **`TripTransfer`**: representação da ligação entre bases, com meio, percurso e estado da informação. Não deve sugerir confirmação quando o deslocamento estiver pendente.
- **`CityChapter`**: abertura de capítulo de cidade-base, contextualizando a seção local.
- **`Timeline`**: sequência cronológica de dias e períodos, preservando a ordem e a relação temporal.
- **`RegionCard`**: comparação de regiões/bairros por fatos de acesso, conveniência e limitações. Os fatos permanecem equivalentes; uma desvantagem não se torna automaticamente alerta.

Mapa, bases, transferências, capítulos e timeline são padrões distintos. Não os fundir em um componente genérico de percurso apenas por compartilharem dados geográficos ou cronológicos.

### 6.6 Componentes informativos e operacionais

- **`FactsGrid`**: agrupamento de fatos essenciais e compactos da viagem, como duração, período, orçamento ou quantidade de bases. Cada fato possui rótulo, valor e nota opcional. Não é um `Indicator`: não representa uma avaliação individual de atração nem herda seu ícone e sua estrutura.
- **`StatusCard`**: painel para uma condição operacional que exige contexto, como preparação de entrada ou situação documental. Deve distinguir status, modalidade, custo, validade, documentos, fonte e necessidade de reconfirmação quando esses dados existirem.
- **`Alert`**: comunicação de risco, restrição ou condição que pode alterar uma decisão. Deve ser visível no fluxo principal quando decisório, sem depender de cor.
- **`Disclosure`**: padrão expansível para conteúdo complementar. Não pode ocultar informação necessária a uma decisão imediata, incluindo alertas, alergênicos e restrições.
- **`DataTable`**: apresentação tabular de dados realmente comparáveis. Deve manter cabeçalhos, associação entre células e alternativa responsiva legível.
- **`CardList`**: contêiner de agrupamento de cards; não altera o contrato dos itens que contém.

O nome descreve a responsabilidade visual. Não implica que já exista um include independente ou que deva ser criado automaticamente.

### 6.7 Critérios para transformar um padrão em componente de código

Um padrão documentado só deve virar include, macro ou componente independente quando atender à maioria dos critérios:

1. Reaparece em mais de um contexto ou página, ou possui complexidade que justifique isolamento mesmo em uso único.
2. Tem responsabilidade visual única e identificável.
3. Possui entradas e saídas previsíveis, com campos opcionais e obrigatórios documentados.
4. Pode ser alterado sem acoplar regras de domínio diferentes.
5. Reduz duplicação real ou melhora teste, acessibilidade e manutenção.
6. Tem estados, responsividade e fallback que podem ser validados.
7. Não cria uma abstração genérica com condicionais excessivas para acomodar domínios distintos.

Não criar componentes apenas para cada classe CSS, wrapper ou bloco HTML. Não unificar includes independentes só porque compartilham aparência. Quando a reutilização for apenas de valores visuais, compartilhar tokens; quando for de comportamento ou estrutura estável, avaliar componente compartilhado.

### 6.8 Inventário e status

A documentação deve distinguir:
- **Componente implementado**: possui include, layout ou módulo identificável no repositório.
- **Padrão documentado**: contrato visual definido, mas sem componente de código independente.
- **Candidato**: padrão recorrente ou complexo cuja extração ainda precisa ser justificada.
- **Legado**: implementação existente que ainda não foi migrada para o contrato vigente.

A classificação deve ser revisada conforme a implementação evoluir. Não declarar um componente implementado apenas porque seu nome aparece nesta Skill.

## 6.9 Catálogo de componentes do Planejador de Viagens

Este catálogo registra os contratos visuais próprios do projeto. É a referência para decisões de apresentação e evolução dos componentes, sem duplicar a implementação Liquid/HTML/SCSS/JavaScript nem substituir as Skills de domínio e a Skill Editorial.

### 6.9.1 Como interpretar as fichas

Cada ficha registra finalidade, contextos, estrutura e hierarquia, dados/elementos, tokens, estados/variações, responsividade, acessibilidade, relações e implementação de referência. Os nomes de tokens abaixo descrevem papéis semânticos; a nomenclatura técnica definitiva será consolidada na migração da Etapa 5.

- **Implementado:** existe include, layout ou módulo identificável.
- **Padrão documentado:** contrato descrito, sem componente independente.
- **Candidato:** padrão inline cuja extração ainda precisa ser justificada.
- **Legado:** código existente que ainda não cumpre o contrato vigente. Legado não é uma variante autorizada.

A estrutura descrita é o contrato-alvo. Quando houver divergência conhecida entre contrato e código atual, ela é explicitada para orientar a migração, não para legitimar a divergência.

### 6.9.2 Conteúdo editorial

#### HighlightCard — atração
- **Estado e referência:** implementado em `_includes/trip/experience-card.html`.
- **Finalidade/contexto:** ficha editorial de monumentos, museus, parques, sítios históricos e experiências.
- **Estrutura e hierarquia:** título e prioridade editorial; imagem ou galeria; introdução e essencial; indicadores; detalhes complementares expansíveis. A atração mantém maior destaque editorial que gastronomia, hospedagem e restaurantes.
- **Dados e variações:** título, prioridade (imperdível, recomendada ou complementar), mídia, descrição, informação essencial, indicadores e detalhes opcionais. A quantidade de indicadores varia conforme o conteúdo; não criar slots sem valor.
- **Tokens:** tipografia de destaque, superfície de card, texto, borda, raio, espaçamento, prioridade, foco e mídia.
- **Estados/interação:** prioridade editorial não representa confirmação, disponibilidade ou evidência. Disclosure apenas para conteúdo complementar.
- **Responsividade/acessibilidade:** preservar ordem de leitura, proporção/legibilidade da mídia, heading hierárquico e controles expansíveis acessíveis por teclado.
- **Relações:** usa `Indicator`; pode conter `Disclosure`; não deve usar `Chip` para substituir informação estruturada.
- **Observação de migração:** manter a ordem editorial e a distinção entre prioridade, estado operacional e alerta.

#### ListItemCard — comida ou bebida
- **Estado e referência:** implementado em `_includes/trip/food-card.html`.
- **Finalidade/contexto:** apresentar um prato ou bebida, sua identidade, características e contexto gastronômico.
- **Estrutura e hierarquia:** imagem ou fallback; nome e identificação; descrição curta; metadados compactos; conteúdo complementar sobre ingredientes, experiência, onde encontrar e fontes.
- **Dados e variações:** título, imagem/alt, contexto, descrição, até os metadados relevantes, detalhes, localização, fontes e cautelas.
- **Tokens:** tipografia de conteúdo, superfície, borda, raio, espaçamento, `Chip`, alerta, mídia e foco.
- **Estados/interação:** conteúdo complementar pode usar disclosure; alergênicos, restrições e riscos alimentares devem ficar diretamente visíveis no fluxo principal.
- **Responsividade/acessibilidade:** imagem e texto devem reorganizar-se sem perda de conteúdo; fallback deve preservar proporção; chips precisam de nome compreensível e quebra de linha.
- **Relações:** usa `Chip`, `Alert` e, quando necessário, `Disclosure`.
- **Legado identificado:** a implementação consultada coloca `caution` dentro de `details`; isso contraria o contrato e deve ser corrigido na migração de componentes, com teste estrutural de regressão.

#### EntityCard — restaurante
- **Estado e referência:** implementação própria em `_includes/trip/restaurant-card.html`.
- **Finalidade/contexto:** apresentar estabelecimento gastronômico e apoiar avaliação prática.
- **Estrutura e hierarquia:** imagem/fallback e identidade; área; canais oficiais; resumo; chips de informação; detalhes complementares expansíveis.
- **Dados e variações:** nome, localização, imagem, canais oficiais/menu/reserva, resumo, metadados, menu, horários, preço, contato, localização, fontes e informações complementares. Campos são específicos do domínio restaurante.
- **Tokens:** contrato visual compartilhado de `EntityCard`, tipografia, superfície, borda, raio, espaçamento, `Chip`, mídia e foco.
- **Estados/interação:** links oficiais são links; conteúdo complementar pode ser expansível. Não apresentar disponibilidade ou reserva como confirmada sem evidência.
- **Responsividade/acessibilidade:** preservar identidade e links em telas estreitas; links devem ter rótulos claros; fallback deve manter a mesma proporção da imagem.
- **Relações:** compartilha apresentação com hospedagem, mas não seus dados nem sua lógica.

#### EntityCard — hospedagem
- **Estado e referência:** implementação própria em `_includes/trip/stay-card.html`.
- **Finalidade/contexto:** apresentar e comparar opções de hospedagem.
- **Estrutura e hierarquia:** imagem/fallback; nome e área; canais oficiais; classificação de pesquisa; avaliação e adequação; chips de preço/localização/acomodação; fatos e condições; detalhes complementares.
- **Dados e variações:** propriedade, área, fontes, links, avaliação, quantidade/data de avaliações, adequação, preço, localização, quarto, condições, privacidade e detalhes. Campos e regras permanecem específicos de hospedagem.
- **Tokens:** contrato visual compartilhado de `EntityCard`, tipografia, superfície, borda, raio, espaçamento, `Chip`, alerta, mídia e foco.
- **Estados/interação:** prioridade de pesquisa não é reserva; condições e restrições permanecem visíveis; detalhes secundários podem ser expansíveis.
- **Responsividade/acessibilidade:** manter nome, condições e informações comparativas legíveis; fallback com proporção equivalente à imagem.
- **Relações:** compartilha apresentação com restaurante, não dados ou regras de domínio.
- **Legado identificado:** a implementação ainda chama `indicator.html` com `variant="chip"`; migrar para o componente `Chip`, sem preservar essa variante como contrato.

### 6.9.3 Componentes informativos

#### Indicator — informação estruturada de atração
- **Estado e referência:** implementado em `_includes/trip/indicator.html`; o include ainda contém uma variante `chip` legada.
- **Finalidade/contexto:** apresentar um dado relevante para a visita, como duração estimada, funcionamento, quando visitar, ingresso/custo ou esforço físico.
- **Estrutura e hierarquia:** rótulo, valor e nota opcional em coluna textual; ícone à direita, alinhado ao topo; nota abaixo do valor; caixa retangular com fundo `--atlas-card`, borda `--atlas-line` e raio `--atlas-radius-lg` na implementação vigente.
- **Dados e variações:** rótulo e valor são essenciais; nota e ícone são opcionais. Compactação não pode eliminar rótulo ou inverter a hierarquia.
- **Tokens:** texto, superfície de card, borda discreta, raio, espaçamento, ícone e foco.
- **Estados/interação:** informativo, não interativo por padrão; não usar cor isolada para comunicar significado.
- **Responsividade/acessibilidade:** permitir quebra de textos; manter leitura rótulo–valor–nota e nome acessível; ícone decorativo oculto de leitores de tela.
- **Relações:** usado por `HighlightCard`; não é `Chip`.
- **Migração:** remover a variante `chip` do include após migrar restaurantes e hospedagens para `Chip`.

#### Chip — metadado compacto
- **Estado e referência:** contrato visual aprovado; implementações atuais estão embutidas em `food-card.html`, `restaurant-card.html` e chamadas legadas em `stay-card.html`. Extração/normalização de implementação ainda pendente.
- **Finalidade/contexto:** exibir metadado curto e escaneável em comida/bebida, restaurante e hospedagem.
- **Estrutura e hierarquia:** cápsula compacta em linha; ícone à esquerda quando aplicável; texto com quebra legível. Apresentação e comportamento compartilhados entre os três domínios.
- **Dados e variações:** texto curto e ícone opcional; variações semânticas só quando justificadas pelo tipo de informação, não por domínio.
- **Tokens:** texto, superfície suave, borda, raio pill, espaçamento, ícone e foco quando interativo.
- **Estados/interação:** não interativo por padrão; se houver ação, deve usar semântica e foco de controle apropriados.
- **Responsividade/acessibilidade:** quebrar em múltiplas linhas sem truncar informação; rótulos acessíveis não podem depender apenas de tooltip ou ícone.
- **Relações:** usado por `ListItemCard` e `EntityCard`; nunca substituir `Indicator`.

#### RegionCard — comparação de regiões
- **Estado e referência:** implementado em `_includes/trip/region-card.html`.
- **Finalidade/contexto:** comparar regiões ou bairros como possíveis bases ou locais de visita.
- **Estrutura e hierarquia:** identidade e papel da região; imagem opcional; fatos de acesso/posição, conveniência e limitações; detalhes complementares.
- **Dados e variações:** nome, papel, ícone, imagem/crédito, acesso, conveniência, limitações e detalhes.
- **Tokens:** tipografia, superfície, borda, raio, espaçamento, mídia e disclosure.
- **Estados/interação:** papel (recomendado, condicional, alternativa, não recomendado ou experiência) descreve adequação; os três fatos comparativos são equivalentes e a limitação não vira automaticamente alerta.
- **Responsividade/acessibilidade:** manter os três fatos legíveis e equivalentes; imagem com texto alternativo; disclosure nativo.
- **Relações:** pode compor uma comparação/lista; não é `EntityCard`.

#### StatusCard — situação documental/operacional
- **Estado e referência:** implementado em `_includes/trip/visa-status-card.html`.
- **Finalidade/contexto:** comunicar preparação de entrada ou outra condição operacional que exige contexto e reconfirmação.
- **Estrutura e hierarquia:** título/contexto; estado textual; fatos estruturados; fonte e data de consulta; orientação de reconfirmação.
- **Dados e variações:** modalidade, custo, validade, documentos, fonte, data e reconfirmação, conforme disponibilidade.
- **Tokens:** texto, superfície de estado, borda de estado, tipografia, espaçamento e foco.
- **Estados/interação:** status deve ser textual; fonte e data devem acompanhar afirmações sujeitas a mudança. Não sugerir aprovação/garantia quando houver apenas pesquisa.
- **Responsividade/acessibilidade:** fatos em ordem lógica; links com rótulo descritivo; estado não depende apenas de cor.
- **Relações:** pode conter `Alert`; não substitui a Skill de planejamento nem a fonte oficial.

### 6.9.4 Estrutura, navegação e percurso

#### SiteNavigation
- **Estado e referência:** implementado em `_includes/header.html`.
- **Finalidade/contexto:** navegação global entre início, roteiros, Atlas e método.
- **Estrutura e hierarquia:** marca do site e conjunto de links primários.
- **Dados/estados:** URLs do site e indicação semântica da página/seção atual.
- **Tokens:** tipografia de interface, superfície, texto, espaçamento, foco e estado atual.
- **Responsividade/acessibilidade:** landmark `nav` nomeado, links por teclado, foco visível e indicação atual por `aria-current`; eventual adaptação mobile não pode ocultar destinos.
- **Relações:** navegação global, distinta do breadcrumb da viagem.

#### Breadcrumb
- **Estado e referência:** padrão inline em `_layouts/trip.html`.
- **Finalidade/contexto:** indicar posição hierárquica e oferecer retorno ao Atlas.
- **Estrutura e hierarquia:** navegação nomeada com caminho/retorno curto, anterior ao conteúdo principal da viagem.
- **Tokens:** tipografia de interface, texto/ação, espaçamento e foco.
- **Responsividade/acessibilidade:** nome acessível, link real e foco visível; não depender apenas de seta.
- **Relações:** complementar a `SiteNavigation`, sem duplicá-la.

#### TripHero
- **Estado e referência:** padrão inline em `_layouts/trip.html`; não é include independente.
- **Finalidade/contexto:** abertura editorial e identificação da viagem.
- **Estrutura e hierarquia:** região/países; título principal; subtítulo e resumo; status do roteiro quando informado; galeria quando disponível.
- **Dados/variações:** textos editoriais, estado e mídia são opcionais conforme conteúdo.
- **Tokens:** tipografia de display, texto, superfície, espaçamento, status e mídia.
- **Responsividade/acessibilidade:** um único `h1`; ordem linear em mobile; texto não sobreposto à mídia; status compreensível sem cor.
- **Relações:** contém ou antecede `TripGallery`; introduz conteúdo e não substitui fatos essenciais.

#### TripGallery
- **Estado e referência:** padrão inline em `_layouts/trip.html`; não é include independente.
- **Finalidade/contexto:** apresentar seleção editorial de imagens da viagem.
- **Estrutura e hierarquia:** imagem principal e imagens complementares, cada uma com legenda, crédito e origem/licença.
- **Dados/variações:** lista de imagens com src, alt, legenda, crédito e fonte.
- **Tokens:** espaçamento, borda/raio quando aplicável e foco para links de origem; proporções e geometria podem permanecer estruturais.
- **Responsividade/acessibilidade:** preservar ordem e recorte; texto alternativo contextual; crédito e origem acessíveis; carregamento prioritário apenas para imagem principal quando justificado.
- **Relações:** parte do `TripHero`; não confundir com galerias internas de `HighlightCard`.

#### FactsGrid
- **Estado e referência:** padrão inline em `_layouts/trip.html` (`trip-facts`); candidato à extração, não componente independente.
- **Finalidade/contexto:** resumir fatos gerais da viagem, como duração, período, orçamento e quantidade de bases.
- **Estrutura e hierarquia:** grade de fatos compactos, cada um com rótulo, valor e nota opcional; observação orçamentária pode vir após a grade.
- **Dados/variações:** lista de fatos; quantidade flexível conforme relevância.
- **Tokens:** tipografia de interface, texto, superfície, espaçamento e borda quando necessária.
- **Estados/interação:** informativo e não interativo; estimativas devem ser identificadas como tais.
- **Responsividade/acessibilidade:** grade adapta colunas sem inverter ordem de leitura nem truncar valores.
- **Relações:** não é `Indicator`; resume a viagem, não uma atração.

#### SectionHeader
- **Estado e referência:** padrão documentado; títulos e introduções de seção aparecem em layouts e conteúdo.
- **Finalidade/contexto:** introduzir uma seção e organizar hierarquia de leitura.
- **Estrutura e hierarquia:** eyebrow opcional, heading semântico e texto introdutório opcional.
- **Tokens:** tipografia por nível semântico, texto, espaçamento.
- **Responsividade/acessibilidade:** heading correto sem saltos hierárquicos; não usar apenas aparência para determinar nível.
- **Relações:** precede listas, mapas, tabelas ou cards; não é card.

#### TripMap
- **Estado e referência:** implementado em `_includes/trip/map.html` e `assets/js/trip-map.js`.
- **Finalidade/contexto:** visualizar bases e sequência geográfica do roteiro.
- **Estrutura e hierarquia:** mapa interativo, rota, marcadores e alternativa textual/fallback.
- **Dados/variações:** pontos, coordenadas, rota, nomes, notas e condição opcional; apresentar apenas dados fornecidos.
- **Tokens:** papéis semânticos do tema para rota, marcador principal/opcional, preenchimentos e bordas.
- **Estados/interação:** deve funcionar com tema selecionado; ausência de JS/cartografia mantém sequência textual; não confundir proximidade no mapa com duração ou facilidade de deslocamento.
- **Responsividade/acessibilidade:** controles do mapa operáveis, contraste adequado, altura útil em telas estreitas e alternativa textual equivalente.
- **Relações:** representa bases e percurso; não substitui análise logística de `TripTransfer`.
- **Migração:** cores hardcoded em JavaScript são legado a eliminar; JS deve ler os valores publicados pelo tema em CSS custom properties, com fallback coerente.

#### TripBase e TripTransfer
- **Estado e referência:** padrões inline/candidatos em `_layouts/trip.html`.
- **Finalidade/contexto:** representar, respectivamente, cidades-base e ligações entre elas.
- **Estrutura e hierarquia:** base com nome, noites, papel e ícone opcional; transferência entre duas bases com meio, percurso e estado.
- **Dados/variações:** dados de cada base e transferência são independentes; transferência ausente deve aparecer como pendente, nunca presumida.
- **Tokens:** texto, superfície, borda, espaçamento, ícone e estados.
- **Responsividade/acessibilidade:** sequência preservada em mobile; estados expressos por texto; ícones decorativos ocultos quando redundantes.
- **Relações:** compõem o bloco de percurso; não inferem tempo, custo ou confirmação.

#### CityChapter
- **Estado e referência:** implementado em `_includes/trip/city-chapter.html`.
- **Finalidade/contexto:** abrir capítulo de uma cidade-base dentro do roteiro.
- **Estrutura e hierarquia:** identificação ordinal/eyebrow, noites, título, papel da base e chegada quando houver.
- **Dados/variações:** associa a cidade informada à base correspondente no front matter; informações de chegada e perfil são opcionais.
- **Tokens:** tipografia de seção, texto, espaçamento e superfície.
- **Responsividade/acessibilidade:** heading com nível fornecido de forma coerente; não omitir nome/noites em telas estreitas.
- **Relações:** contextualiza conteúdo local; não substitui `TripBase`.

#### Timeline
- **Estado e referência:** implementado em `_includes/trip/daily-timeline.html`.
- **Finalidade/contexto:** apresentar a sequência diária de um roteiro.
- **Estrutura e hierarquia:** dia/marcador; base e tipo; título; resumo; períodos; transporte; nota e pernoite quando disponíveis.
- **Dados/variações:** lista ordenada de dias e subperíodos; campos opcionais não devem criar lacunas confusas.
- **Tokens:** tipografia, texto, superfície, borda, espaçamento e estado temporal.
- **Estados/interação:** sequência informativa; não implica reserva ou confirmação de transporte.
- **Responsividade/acessibilidade:** ordem cronológica no DOM; não depender apenas da linha ou dos marcadores visuais.
- **Relações:** complementa `CityChapter`, `TripBase` e `TripTransfer`.

### 6.9.5 Padrões transversais

#### Alert
- **Estado:** padrão documentado, aplicado por classes em componentes.
- **Finalidade/contexto:** comunicar risco, restrição ou condição capaz de alterar uma decisão.
- **Estrutura:** mensagem explícita, contexto e nível quando relevante; ícone/cor apenas como reforço.
- **Tokens:** superfície, texto e borda semânticos por estado, espaçamento e foco se interativo.
- **Responsividade/acessibilidade:** mensagem permanece visível, legível e identificável sem cor; conteúdo decisório não pode ser recolhido.
- **Relações:** pode aparecer em `ListItemCard`, `EntityCard`, `StatusCard` e outros contextos; não é prioridade editorial.

#### Disclosure
- **Estado:** padrão documentado baseado em `details/summary` nativos; não requer include genérico por padrão.
- **Finalidade/contexto:** recolher conteúdo complementar e não decisório.
- **Estrutura:** summary que descreve o conteúdo e painel expansível.
- **Tokens:** texto, borda, superfície, espaçamento e foco.
- **Responsividade/acessibilidade:** semântica nativa, acionamento por teclado e estado compreensível; conteúdo essencial/alertas não podem ficar ocultos.
- **Relações:** usado em cards e fatos complementares.

#### DataTable
- **Estado:** padrão documentado; extração não aprovada automaticamente.
- **Finalidade/contexto:** comparar dados com dimensões e unidades equivalentes.
- **Estrutura:** cabeçalho, linhas e células associadas; unidades e notas explícitas.
- **Tokens:** tipografia, texto, borda, superfície e espaçamento.
- **Responsividade/acessibilidade:** cabeçalhos semânticos; em mobile, permitir rolagem controlada ou apresentação alternativa sem perder associação entre rótulo e valor.
- **Relações:** pode compor comparações, custos e logística; não substituir cards quando a leitura narrativa for prioritária.

#### CardList
- **Estado:** padrão documentado/contêiner.
- **Finalidade/contexto:** agrupar itens do mesmo contexto editorial.
- **Estrutura:** lista ou grade de itens, com espaçamento e comportamento responsivo consistentes.
- **Tokens:** espaçamento e regras de layout; dimensões estruturais permanecem locais quando não compartilhadas.
- **Responsividade/acessibilidade:** ordem de leitura preservada; usar semântica de lista quando os itens formarem uma coleção.
- **Relações:** contém `HighlightCard`, `ListItemCard` ou `EntityCard`; nunca altera o contrato individual desses componentes.

**Regra de manutenção do catálogo:** mudanças em estrutura, hierarquia, tokens, estados ou responsividade de um componente devem atualizar esta ficha e a implementação correspondente na mesma alteração. As Skills de domínio podem detalhar campos e regras de conteúdo, mas não redefinir contratos visuais aqui estabelecidos. A Skill Editorial pode explicar composição e uso em páginas, mas não criar uma segunda versão desses contratos.

## 7. Estados, prioridade e alertas

Manter separados os seguintes conceitos:

- **Prioridade editorial:** classificação como imperdível, recomendada ou complementar.
- **Estado operacional:** situação de confirmação, disponibilidade, pendência ou execução.
- **Evidência:** qualidade, origem ou recência da informação.
- **Alerta/condição:** risco, restrição, limitação ou fator que afeta uma decisão.

Não reutilizar a mesma paleta ou componente apenas porque os conceitos podem ter níveis ou cores parecidos. Toda comunicação de estado deve incluir texto; cor e ícone são complementares.

Alertas que possam alterar uma decisão devem ficar diretamente visíveis. Não esconder alergênicos, restrições, riscos ou condições decisórias dentro de disclosures. Conteúdo complementar pode permanecer expansível.

## 8. Tema e integração com JavaScript

CSS e JavaScript devem consumir a mesma configuração de tema.

Para componentes JavaScript:
- Preferir leitura de propriedades customizadas calculadas no elemento ou em seu contexto de tema.
- Não manter cópias literais de cores que também existam no CSS.
- Não inferir o tema por classes com paletas codificadas no script.
- Definir fallback para ausência de propriedade e validar valores antes de passá-los à biblioteca visual.
- A atualização do tema deve atualizar os elementos JS sem exigir uma paleta paralela.

### 8.1 Mapa

O mapa deve respeitar o tema selecionado. A configuração cromática deve contemplar:
- linha da rota;
- marcador principal;
- marcador opcional;
- preenchimentos;
- bordas;
- estados adicionais que venham a ser introduzidos.

A solução deve evitar divergência entre o mapa, os componentes HTML e os tokens semânticos. Não fixar cores de rota ou marcadores em JavaScript.

## 9. Regras para decidir o que tokenizar

Antes de criar ou migrar um valor:

1. Identificar a intenção visual e todos os consumidores.
2. Verificar se já existe token semântico com a mesma função.
3. Comparar valores e contextos; não agrupar valores apenas por serem numericamente iguais.
4. Avaliar tema, contraste, estados e comportamento responsivo.
5. Distinguir intenção compartilhada de geometria intrínseca do componente.
6. Criar token específico de componente apenas quando houver justificativa recorrente.
7. Registrar nome, finalidade, valor por tema, consumidores e exemplos.
8. Migrar consumidores relacionados de forma coerente.
9. Remover tokens antigos somente após busca global e validação de ausência de uso.
10. Atualizar testes e documentação na mesma mudança.

Não tokenizar automaticamente todos os valores literais. Não substituir cores diferentes por um token genérico se isso reduzir contraste ou alterar o significado. Não transformar dimensões estruturais em tokens sem uma necessidade real de compartilhamento.

## 10. Acessibilidade e interação

- Texto normal deve atender ao contraste WCAG AA (4,5:1); texto grande, 3:1.
- Componentes gráficos e limites de controles necessários à compreensão devem atender aos critérios aplicáveis de contraste não textual.
- Bordas decorativas não devem ser classificadas automaticamente como controles funcionais; avaliar sua função.
- Prioridade, estado, preço, segurança e confirmação não podem depender exclusivamente de cor ou ícone.
- Ícones decorativos acompanhados de texto devem ser ocultados das tecnologias assistivas; ícones informativos precisam de nome acessível.
- Links, botões, disclosures e controles devem ser operáveis por teclado e ter foco visível.
- O foco deve manter contraste e não ser cortado por contêineres.
- Disclosures devem preservar semântica nativa e indicar claramente seu estado.
- Respeitar `prefers-reduced-motion`.
- Não reduzir texto, ocultar alertas ou cortar conteúdo para caber em telas estreitas.

## 10.1 Estados e interação

Os estados de interface são distintos de prioridade editorial, estado do planejamento, evidência e alerta de domínio.

Estados visuais a considerar conforme a função do controle:
- padrão;
- hover (somente como reforço em dispositivos que o suportem);
- foco por teclado, claramente visível;
- pressionado/ativo;
- selecionado ou atual;
- desabilitado;
- carregando;
- sucesso e erro, quando houver operação ou validação.

Regras:
- Links navegam; botões executam ações. Não simular um botão com texto ou elemento não interativo.
- O estado atual de navegação deve ser expresso semanticamente, por exemplo com `aria-current`, além da apresentação visual.
- Controles desabilitados precisam comunicar a condição sem depender apenas de baixa opacidade.
- Estados de carregamento e erro devem preservar contexto e oferecer mensagem compreensível; não substituir silenciosamente conteúdo por uma área vazia.
- Foco não pode ser removido sem alternativa equivalente, nem ficar cortado por `overflow`, contêineres ou camadas.
- Áreas clicáveis devem ter dimensão e espaçamento suficientes para uso por toque.
- Não usar hover como única forma de revelar informação ou ação.
- Interações devem manter comportamento previsível com teclado, toque e leitor de tela.

## 11. Responsividade e composição

A responsividade deve ser validada nos componentes e páginas reais, não apenas inferida da existência de media queries.

- Preservar a ordem lógica de leitura.
- Evitar rolagem horizontal da página.
- Permitir quebra de textos longos sem sobreposição.
- Preservar proporções e conteúdo essencial das imagens.
- Reorganizar grids conforme o espaço disponível.
- Não introduzir breakpoints quase coincidentes sem evidência.
- Manter geometria local quando ela expressar uma necessidade específica do componente.

Os breakpoints são decisões de implementação documentadas no catálogo técnico. Custom properties não devem ser usadas como valores de breakpoint em media queries.

### 11.1 Mídia, ícones e degradação

**Imagens**
- O componente define proporção, dimensão máxima, comportamento de recorte e alinhamento conforme sua função; não impor uma proporção universal a todas as imagens.
- Usar `object-fit` e ponto de corte que preservem o elemento relevante. Não cortar informação essencial para preencher uma caixa.
- Imagens informativas precisam de texto alternativo adequado; imagens decorativas devem usar alternativa vazia e ser ignoradas por tecnologias assistivas.
- Créditos e licenças seguem o Padrão Visual Compartilhado. Esta Skill governa apenas a apresentação desses créditos.
- Quando a imagem não existir ou falhar, usar fallback coerente com o tipo de conteúdo, sem imagem enganosa nem quebra de layout.
- Reservar espaço para mídia antes do carregamento para reduzir deslocamento de layout. Carregamento prioritário deve ser reservado à mídia principal visível; imagens fora da primeira área podem usar carregamento tardio.
- Não usar a imagem como única fonte de informação sobre preço, horário, acesso, ingredientes, segurança ou disponibilidade.

**Ícones**
- Preferir a biblioteca SVG local aprovada. Não substituir ícones funcionais por emojis, nem introduzir arquivos duplicados com o mesmo significado.
- Tamanho e alinhamento devem seguir o papel do elemento: ícone junto ao rótulo, ícone de ação, ícone decorativo ou ícone de estado.
- Ícones decorativos acompanhados de texto devem ser ocultados das tecnologias assistivas. Ícones que comunicam informação sem texto equivalente precisam de nome acessível.
- A cor deve vir do token semântico adequado, exceto quando o ativo tiver uma regra explícita de identidade aprovada e documentada.

**Fallback e degradação**
- Ausência de imagem, JavaScript, biblioteca externa ou serviço de mapas não pode tornar o conteúdo essencial inacessível.
- Mapas devem manter alternativa textual útil; controles dependentes de JavaScript não devem aparentar funcionar quando a dependência não carregou.
- Fallbacks devem preservar hierarquia, dimensões razoáveis e contexto do conteúdo.
- Erros de carregamento devem ser distinguíveis de ausência intencional de dado.
- Dependências externas devem ter fallback ou mensagem de indisponibilidade e não podem ser tratadas como garantidas.

## 12. Testes e critérios de aceitação

A validação deve combinar camadas complementares:

### 12.1 Testes de tokens e temas
- Verificar definição e consumo dos tokens.
- Detectar valores literais recorrentes não justificados.
- Verificar ausência de referências a tokens removidos.
- Testar troca de tema e fallback.
- Confirmar que CSS e JavaScript recebem os mesmos valores semânticos.

### 12.2 Testes de contrato dos componentes
- Confirmar a taxonomia e os usos permitidos.
- Verificar que `Chip` e `Indicator` não compartilham variante ou contrato genérico.
- Confirmar que restaurantes e hospedagens compartilham apresentação de `EntityCard`, sem perder seus campos e regras próprios.
- Confirmar a hierarquia e posição do conteúdo de `Indicator`.
- Garantir que alertas decisórios estejam fora de disclosures.

### 12.3 Testes estruturais e de acessibilidade
- Verificar semântica HTML, nomes acessíveis, imagens alternativas e hierarquia de headings.
- Testar foco, teclado e disclosures.
- Testar alertas e estados sem depender apenas de cor.
- Verificar redução de movimento.

### 12.4 Testes em navegador
- Validar desktop, tablet e mobile em viewports representativos.
- Capturar screenshots de referência para componentes principais e estados.
- Verificar clipping, sobreposição, quebras, contraste computado e legibilidade.
- Testar troca de tema com mapa carregado.
- Testes estáticos de strings e HTML não substituem validação real em navegador.

A aprovação de uma migração deve registrar testes executados, resultados, limitações e evidências visuais. Não declarar validação visual se apenas testes estáticos foram executados.

## 13. Processo de migração e governança

Cada migração deve seguir esta sequência:

1. Consultar a versão mais recente dos arquivos envolvidos.
2. Identificar consumidores, variantes, regras de domínio e testes existentes.
3. Registrar a matriz de origem, token atual, destino, escopo e justificativa.
4. Aprovar alterações arquiteturais ou estruturais antes de implementá-las.
5. Migrar tokens e consumidores sem alterar conteúdo de domínio indevidamente.
6. Atualizar documentação e Skills relacionadas, eliminando instruções contraditórias.
7. Executar testes estruturais, de contrato, acessibilidade e navegador aplicáveis.
8. Conferir visualmente os componentes e páginas de referência.
9. Revisar os arquivos modificados e informar precisamente o que mudou.

O Egito é a referência visual vigente. Roteiros ainda não migrados devem ser identificados como legado pendente, não usados para perpetuar regras conflitantes no Design System. A migração de outros roteiros deve ocorrer em trabalho próprio, após o sistema-base estar validado.

Não mesclar PR nem alterar a estrutura do Atlas mestre como consequência automática de uma migração visual. Preservar decisões de conteúdo e planejamento.

## 14. Documentação relacionada

- [Design Tokens — Sistema Visual](./Design_Tokens.md): catálogo e valores implementados.
- [Padrão Visual Compartilhado](./Padrao_Visual_Compartilhado.md): princípios visuais e editoriais transversais.
- [Skill — Apresentação Editorial de Roteiros](./Skill_Apresentacao_Editorial_de_Roteiros.md): composição e publicação web.
- [Skill — Guia de Atrações por Cidade](./Skill_Guia_de_Atracoes_por_Cidade.md): conteúdo e dados de atrações.
- [Skill — Guia de Gastronomia Local](./Skill_Guia_de_Gastronomia_Local.md): pratos, bebidas e restaurantes.
- [Skill — Guia de Hospedagem por Cidade](./Skill_Guia_de_Hospedagem_por_Cidade.md): pesquisa e dados de hospedagem.

---

- **1.1 — 16/12/2026:** amplia a taxonomia para componentes estruturais, navegação, percurso e informação operacional; distingue componentes implementados, padrões documentados, candidatos e legado; acrescenta critérios de extração, estados de interação, mídia, ícones e degradação progressiva.
- **1.0 — 16/12/2026:** criação da Skill de Sistema de Design após aprovação da arquitetura e da matriz da Issue #228. Estabelece camadas de tokens, temas, contratos visuais, integração CSS/JavaScript, acessibilidade, testes e governança de migração.
