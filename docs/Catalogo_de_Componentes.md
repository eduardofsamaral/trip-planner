---
layout: page
title: "Catálogo de Componentes do Planejador de Viagens"
permalink: /metodo/catalogo-de-componentes/
---

# Catálogo de Componentes do Planejador de Viagens

**Versão:** 4.11  
**Projeto:** Planejador de Viagens  
**Documento relacionado:** [Skill — Sistema de Design](./Skill_Sistema_de_Design.md)

> Este documento registra os contratos visuais específicos dos componentes e padrões do Planejador de Viagens. A arquitetura, os princípios de tokens, temas, acessibilidade e governança são definidos pela Skill de Sistema de Design. As regras de conteúdo e domínio permanecem nas Skills especializadas.

## 1. Inventário de componentes e padrões

Este catálogo registra os contratos visuais próprios do projeto. É a referência para decisões de apresentação e evolução dos componentes, sem duplicar a implementação Liquid/HTML/SCSS/JavaScript nem substituir as Skills de domínio e a Skill Editorial.

### 1.1 Como interpretar as fichas

Cada ficha registra finalidade, contextos, estrutura e hierarquia, dados/elementos, tokens, estados/variações, responsividade, acessibilidade, relações e implementação de referência.

O catálogo separa três naturezas, que não devem ser confundidas com o estado de implementação nem com o contexto em que o item é usado:

- **Componente visual:** define um contrato de apresentação reutilizável. Pode ter uso atual em apenas um domínio; isso não o transforma em componente de domínio.
- **Componente de domínio:** interpreta dados, regras, estados e conteúdo de uma área do produto. Pode compor componentes visuais sem transferir a eles a lógica do domínio.
- **Padrão de composição:** descreve como elementos são organizados em conjunto. Não implica a existência de include ou componente independente.

O estado de implementação é registrado separadamente: implementado, padrão documentado, candidato ou legado. A classificação descreve a responsabilidade, não a quantidade de usos atuais.

- **Implementado:** existe include, layout ou módulo identificável.
- **Padrão documentado:** contrato descrito, sem componente independente.
- **Candidato:** padrão inline cuja extração ainda precisa ser justificada.
- **Legado:** código existente que ainda não cumpre o contrato vigente. Legado não é uma variante autorizada.

A estrutura descrita é o contrato-alvo. Quando houver divergência conhecida entre contrato e código atual, ela é explicitada para orientar a migração, não para legitimar a divergência.

### 1.1.1 Convenções das APIs semânticas

As APIs dos componentes de domínio seguem o documento normativo [Contratos Semânticos dos Componentes de Domínio](./Contratos_Semanticos_Componentes.md). O sufixo _content é usado quando identifica um bloco editorial/formatado e ajuda a distingui-lo de valores, estados, metadados ou objetos estruturados; não é obrigatório para todo campo textual. Usar _state para estados categóricos, _note para observações curtas, plurais para coleções e _url para endereços web. Slots posicionais não são APIs válidas.

### 1.2 Componentes de conteúdo editorial

#### HighlightCard — contrato visual de destaque editorial
- **Natureza:** componente visual.
- **Estado e referência:** implementado em `_includes/trip/experience-card.html`.
- **Finalidade/contexto:** ficha editorial de monumentos, museus, parques, sítios históricos e experiências.
- **Estrutura e hierarquia:** imagem ou galeria protagonista em largura total, com legenda/crédito; título e prioridade editorial logo abaixo; introdução e essencial; indicadores; detalhes complementares expansíveis. A atração mantém maior destaque editorial que gastronomia, hospedagem e restaurantes.
- **API semântica:** subseções nomeadas `observation_content`, `experience_content`, `access_cost_content`, `opening_hours_content`, `comfort_safety_content` e `itinerary_fit_content`; coleção `indicators` identificada por `duration`, `opening_hours`, `best_time`, `admission`, `access` e `physical_effort`. Não usar slots posicionais `detailN` ou `statN`.
- **Tokens:** tipografia de destaque, superfície de card, texto, borda, raio, espaçamento, prioridade, foco e mídia.
- **Estados/interação:** prioridade editorial não representa confirmação, disponibilidade ou evidência. Disclosure apenas para conteúdo complementar.
- **Responsividade/acessibilidade:** preservar ordem de leitura, proporção/legibilidade da mídia, heading hierárquico e controles expansíveis acessíveis por teclado.
- **Relações:** usa `Indicator`; pode conter `Disclosure`; pode compor `InfoSection` quando houver blocos informativos com cabeçalho, ícone contextual e conteúdo próprio. `InfoSection` não substitui os indicadores estruturados nem deve fragmentar a descrição principal; não deve usar `Chip` para substituir informação estruturada.
- **Observação de migração:** API semântica implementada nos pilotos Egito e Marrocos; manter a ordem editorial e a distinção entre prioridade, estado operacional, evidência e alerta.

#### CardListItem — item editorial de comida ou bebida
- **Estado e referência:** implementação semântica em `_includes/trip/food-card.html`; `CardListItem` é o nome conceitual do item na taxonomia, não o nome do arquivo Liquid nem uma afirmação de que exista um include genérico `card-list-item`.
- **Finalidade/contexto:** apresentar um prato ou bebida, sua identidade, características e contexto gastronômico.
- **Estrutura e hierarquia:** imagem ou fallback; nome e identificação; descrição curta; metadados compactos; conteúdo complementar sobre ingredientes, experiência, onde encontrar e fontes.
- **API semântica:** `composition_content`, `experience_content`, `consumption_content`, `where_to_find_content` e `sources_content`; o renderer controla títulos, ordem e omissão de blocos vazios. Metadados compactos usam a coleção nomeada `metadata`, com IDs `profile`, um entre `consumption_moment` e `experience_context`, e `destination_context`, nessa ordem. A coleção é serializada em captura Liquid no corpo do roteiro; não usar slots posicionais nem mover conteúdo editorial para front matter ou `_data`.
- **Tokens:** tipografia de conteúdo, superfície, borda, raio, espaçamento, `Chip`, alerta, mídia e foco.
- **Estados/interação:** conteúdo complementar pode usar disclosure; alergênicos, restrições e riscos alimentares devem ficar diretamente visíveis no fluxo principal.
- **Responsividade/acessibilidade:** imagem e texto devem reorganizar-se sem perda de conteúdo; fallback deve preservar proporção; chips precisam de nome compreensível e quebra de linha.
- **Relações:** usa `Chip`, `Alert` e, quando necessário, `Disclosure`; pode compor `InfoSection` para agrupar informações complementares que tenham título, ícone contextual e conteúdo próprio, sem converter metadados compactos ou alertas em subseções.
- **Implementação alinhada ao contrato:** `caution` é renderizado fora de `details`, por meio do componente visual `Alert`, mantendo alergênicos, restrições e riscos alimentares diretamente visíveis.

#### RestaurantCard — restaurante
- **Natureza:** componente de domínio.
- **Estado e referência:** implementação própria em `_includes/trip/restaurant-card.html`.
- **Finalidade/contexto:** apresentar estabelecimento gastronômico e apoiar avaliação prática.
- **Estrutura e hierarquia:** imagem/fallback e identidade; área; canais oficiais; resumo; chips de informação; detalhes complementares expansíveis.
- **Dados e variações:** nome, localização, imagem, canais oficiais/menu/reserva, resumo e metadados; subseções por campos semânticos obrigatórios no contrato: `menu_content`, `pricing_content`, `opening_hours_content`, `payment_content`, `contact_content` e `sources_content`. O chamador fornece conteúdo; o componente define títulos, ícones, ordem, hierarquia e omissão de blocos vazios. Campos posicionais (`detail1`…`detailN`) não fazem parte da API.
- **Tokens:** tokens semânticos de tipografia, superfície, borda, raio, espaçamento, `Chip`, mídia e foco.
- **Estados/interação:** links oficiais são links; conteúdo complementar pode ser expansível. Não apresentar disponibilidade ou reserva como confirmada sem evidência.
- **Responsividade/acessibilidade:** preservar identidade e links em telas estreitas; links devem ter rótulos claros; fallback deve manter a mesma proporção da imagem.
- **Relações:** compõe `EntityCard`, `EntityHeader` e `InfoSection`, além de `Chip` quando pertinente. Dados, quantidade, ordem e conteúdo das subseções permanecem específicos do domínio restaurante.

#### StayCard — hospedagem
- **Natureza:** componente de domínio.
- **Estado e referência:** implementação própria em `_includes/trip/stay-card.html`.
- **Finalidade/contexto:** apresentar e comparar opções de hospedagem.
- **Estrutura e hierarquia:** imagem/fallback; nome e área; canais oficiais; classificação de pesquisa; avaliação e adequação; chips de preço/localização/acomodação; fatos e condições; detalhes complementares.
- **Dados e variações:** propriedade, área, fontes, links, avaliação, quantidade/data de avaliações, adequação, prioridade, estados independentes de evidência/cotação/elegibilidade, notas de pesquisa e notas explicativas de preço/localização/acomodação, exibidas fora dos Chips, além de preço, localização, quarto, condições, privacidade e detalhes. A API semântica é definida em `docs/Contratos_Semanticos_Componentes.md`; campos posicionais ou status genérico não são válidos.
- **Tokens:** tokens semânticos de tipografia, superfície, borda, raio, espaçamento, `Chip`, alerta, mídia e foco.
- **Estados/interação:** prioridade de pesquisa não é reserva; condições e restrições permanecem visíveis; detalhes secundários podem ser expansíveis.
- **Responsividade/acessibilidade:** manter nome, condições e informações comparativas legíveis; fallback com proporção equivalente à imagem.
- **Relações:** no Astro, compõe `ComparisonCard` e `InfoSection`; no renderer Liquid legado, preserva `EntityCard` e os padrões existentes. Comparação, preço, acomodação, privacidade e condições permanecem específicos da hospedagem.
- **Migração concluída:** os metadados compactos são compostos por `Chip` (`_includes/components/chip.html`); `StayCard` não usa mais uma variante de `Indicator`.

#### EntityCard — moldura visual externa
- **Natureza:** componente visual.
- **Estado e referência:** preservado como moldura visual do renderer Liquid em `_includes/trip/restaurant-card.html` e `_includes/trip/stay-card.html`, com estilos em `assets/main.scss`; no Astro, Restaurant mantém `EntityCard`, enquanto Stay usa `ComparisonCard`.
- **Finalidade/contexto:** fornecer a moldura externa comum dos cards de entidades, sem conhecer o tipo de entidade.
- **Estrutura e hierarquia:** superfície, borda, raio, padding e composição externa. Não define cabeçalho, subseções, campos, estados de pesquisa ou conteúdo.
- **Relações:** pode envolver componentes de domínio distintos, como `RestaurantCard` e `StayCard`, sem os unificar.

#### EntityHeader — padrão visual de cabeçalho
- **Natureza:** padrão de composição, não componente independente.
- **Estado e referência:** padrão documentado e validado nos cabeçalhos de `RestaurantCard` e `StayCard`; extração em include próprio não aprovada nesta etapa.
- **Decisão de arquitetura:** manter a consistência dos papéis visuais (mídia, identidade, localização, canais e metadados) sem forçar uma API única. Os dois domínios têm estruturas e condições próprias: restaurante pode apresentar canais de site/menu/reserva e tag contextual; hospedagem apresenta canais/fontes e prioridade de pesquisa. Uma abstração agora exigiria condicionais de domínio ou slots pouco estáveis, sem benefício funcional demonstrado.
- **Regra de evolução:** compartilhar tokens e princípios de hierarquia; reavaliar extração somente quando surgir um terceiro consumidor real ou uma duplicação estrutural concreta que possa ser removida sem transferir regras de domínio.

### 1.3 Componentes informativos

#### SummaryChips — síntese da viagem
- **Natureza:** composição compacta de quatro chips simples na abertura do roteiro.
- **Finalidade/contexto:** apresentar, imediatamente após a descrição, período, noites efetivamente planejadas, quantidade de estadias e orçamento total estimado.
- **Estrutura e hierarquia:** chips em fluxo horizontal com quebra responsiva; não há card, painel ou superfície envolvendo o conjunto. Cada chip contém apenas o dado e, quando útil, seu rótulo.
- **Ordem fixa:** Período → Noites → Hospedagens → Orçamento.
- **Dados:** período usa início e término; noites somam pernoites dos grupos de estadia; hospedagens conta os grupos de pernoite planejados; orçamento usa o registro canônico de total, com moeda explícita e escopo do grupo.
- **Apresentação:** textos curtos, por exemplo “13 noites”, “4 hospedagens” e “R$ 37.200–54.000 · casal”. Não duplicar TripFact, FinancialIndicator, duração em dias, cidades-base ou origem/retorno nessa faixa.
- **Tokens:** texto, superfície, borda, raio, tipografia, espaçamento e ícone.
- **Responsividade/acessibilidade:** quebra de texto sem clipping; nome acessível com rótulo e valor; ícone decorativo.
- **Relações:** composto pelo TripFacts; não é variante de Indicator.

#### FinancialIndicator — resumo financeiro da viagem
- **Natureza:** componente visual específico do domínio TripFacts.
- **Estado e referência:** implementado em _includes/trip/financial-indicator.html.
- **Finalidade/contexto:** destacar orçamento global, faixa estimada ou estado financeiro principal da viagem.
- **Estrutura e hierarquia:** rótulo de escopo, valor financeiro, nota de premissas e ícone contextual, com a mesma composição compacta e o mesmo peso visual dos fatos gerais; a semântica financeira permanece explícita no rótulo e no conteúdo.
- **Dados e variações:** rótulo e valor obrigatórios; nota e ícone opcionais. Valores devem indicar moeda, escopo e incerteza; não implica cotação ou reserva.
- **Tokens:** os mesmos papéis semânticos de superfície, borda, raio, tipografia, espaçamento e ícone usados por TripFact; não criar destaque visual exclusivo para o orçamento.
- **Responsividade/acessibilidade:** valor com quebra segura e tipografia idêntica à de TripFact; rótulo e nota permanecem disponíveis; ícone decorativo.
- **Relações:** usado apenas para o orçamento global no TripFacts; não substitui BudgetCategory nem Indicator.

#### Budget — painel de orçamento

- **Implementação Astro:** `apps/astro-preview/src/components/Budget/Budget.astro` com folha local `Budget.css`.
- **Contrato visual:** as classes `.trip-budget-*` são escopadas pelo wrapper `.budget` e pertencem à implementação Budget; o componente ainda não foi identificado como consumidor de uma página Astro.
- **Separação do legado:** as regras antigas não escopadas `.trip-budget-*` são mantidas em `assets/main.scss` para Jekyll/Liquid, não em `editorial-contracts.css`.
- **Distinção de domínio:** `TripBudgetSummary` é o resumo agregado usado pela página Astro do Egito e possui classes e CSS próprios (`.trip-budget-summary*`). Não substituir um pelo outro nem confundir seus contratos.

### BudgetCategory — categoria da decomposição financeira
- **Natureza:** componente visual.
- **Estado e referência:** implementado em _includes/trip/budget-category.html.
- **Finalidade/contexto:** detalhar uma categoria de custo com identificação semântica.
- **Estrutura e hierarquia:** ícone e rótulo na linha superior, valor abaixo e nota complementar; card compacto dentro do painel de orçamento.
- **Dados e variações:** rótulo e valor obrigatórios; nota e ícone opcionais. O ícone deve identificar a natureza do custo, não apenas indicar dinheiro.
- **Tokens:** texto, superfície, borda, raio, tipografia, espaçamento e ícone.
- **Responsividade/acessibilidade:** texto quebra sem clipping; ícone decorativo; rótulo sempre visível.
- **Relações:** compõe o painel de orçamento; não é um indicador geral nem substitui FinancialIndicator.

#### Indicator — informação estruturada
- **Natureza:** componente visual.
- **Estado e referência:** implementado em `_includes/components/indicator.html`; contrato exclusivo para informação estruturada. Não possui variante compacta do tipo Chip.
- **Finalidade/contexto:** apresentar um dado relevante para a visita, como duração estimada, funcionamento, quando visitar, ingresso/custo ou esforço físico.
- **Estrutura e hierarquia:** rótulo, valor e nota opcional em coluna textual; ícone à direita, alinhado ao topo; nota abaixo do valor; caixa retangular com fundo `--atlas-card`, borda `--atlas-line` e raio `--atlas-radius-lg` na implementação vigente.
- **Dados e variações:** rótulo e valor são essenciais; nota e ícone são opcionais. Compactação não pode eliminar rótulo ou inverter a hierarquia.
- **Tokens:** texto, superfície de card, borda discreta, raio, espaçamento, ícone e foco.
- **Estados/interação:** informativo, não interativo por padrão; não usar cor isolada para comunicar significado.
- **Responsividade/acessibilidade:** permitir quebra de textos; manter leitura rótulo–valor–nota e nome acessível; ícone decorativo oculto de leitores de tela.
- **Largura em coleção:** um único Indicator ocupa 100% da largura útil; dois Indicators dividem a linha em duas colunas de 50%, preenchendo a largura disponível. Em mobile (até 640px), os dois itens são empilhados e cada um ocupa 100%. Coleções com três ou mais itens preservam a grade responsiva atual.
- **Relações:** usado por `HighlightCard`; não é `Chip`.
- **Contrato:** rótulo, valor e nota opcional à esquerda; ícone decorativo à direita; superfície retangular arredondada. Não usar para metadados em cápsula.

#### ClassificationBadge — rótulo de classificação

- **Estado e referência:** implementado no Astro em `apps/astro-preview/src/components/ClassificationBadge/ClassificationBadge.astro` e no renderer legado em `_includes/components/classification-badge.html`; os dois mantêm a mesma API semântica.
- **Responsabilidade:** apresentar um rótulo curto cuja classificação já foi resolvida pelo componente de domínio. Não interpreta estados de domínio, não gera recomendações, não acrescenta complementos e não escolhe a semântica do texto.
- **API:** `label` obrigatório; `tone` opcional (`neutral`, `positive`, `info`, `warning`, `emphasis`, `muted`); classe contextual opcional (`class` no Liquid, `className` no Astro). Rótulo vazio é omitido; tom ausente ou inválido retorna a `neutral`.
- **Apresentação:** cápsula compacta, tipografia e espaçamento controlados por tokens, sentence case preservado sem transformação automática, quebra de linha permitida e variantes cromáticas acessíveis. A cor não substitui o rótulo.
- **Responsabilidades do domínio:** cada componente mapeia seus próprios estados para um rótulo e um tom visual. A superfície do card é independente da variante do ClassificationBadge.
- **Limites:** não usar para metadados (Chip), informação estruturada (Indicator) ou condições/risco (Alert). Não passar texto explicativo ou complemento funcional; esses dados permanecem no conteúdo do card.
- **Validação:** cobrir label vazio, cada tom, fallback neutro, texto longo, responsividade e uso exclusivo de tokens.

#### Chip — metadado compacto
- **Natureza:** componente visual.
- **Estado e referência:** implementado em `_includes/components/chip.html`; consumido por `FoodCard`, `RestaurantCard` e `StayCard`.
- **Finalidade/contexto:** exibir metadado curto e escaneável em comida/bebida, restaurante e hospedagem.
- **Estrutura e hierarquia:** cápsula compacta em linha; ícone decorativo opcional à esquerda e texto principal obrigatório.
- **Dados e variações:** apenas texto principal e ícone; não aceita nota, descrição, legenda auxiliar, segundo valor ou segunda linha.
- **Tokens:** texto, superfície suave, borda, raio pill, espaçamento, ícone e foco quando interativo.
- **Estados/interação:** não interativo por padrão; se houver ação, deve usar semântica e foco de controle apropriados.
- **Responsividade/acessibilidade:** quebrar o texto principal em múltiplas linhas sem truncar informação; o ícone é decorativo e não substitui o texto acessível.
- **Relações:** usado por `CardListItem`, `RestaurantCard` e `StayCard`; nunca substituir `Indicator`. Explicações, ressalvas e dados complementares permanecem nos campos próprios dos componentes de domínio.

#### ComparisonCard — base visual de cards comparativos
- **Natureza:** componente visual compartilhado.
- **Implementação Astro:** `apps/astro-preview/src/components/ComparisonCard/ComparisonCard.astro` com CSS próprio em `ComparisonCard.css`.
- **Finalidade/contexto:** fornecer a estrutura visual comum a cards comparativos de entidades territoriais e propriedades de hospedagem, sem interpretar dados ou estados desses domínios.
- **Estrutura:** superfície, borda, raio, dimensão mínima, área de mídia, área de conteúdo e slots semânticos para identificação, título, resumo, conteúdo e detalhes.
- **API:** `className`, `ariaLabel`, `testId` e `dataAttributes`; os slots recebem markup já resolvido pelo componente de domínio.
- **Responsabilidades:** não cria rótulos, não ordena opções, não calcula prioridade, não interpreta disponibilidade e não conhece campos de região ou hospedagem. Não controla o carrossel da coleção.
- **Tokens:** superfície, borda, raio, tipografia e espaçamento semânticos existentes. Dimensões e proporções estruturais permanecem no CSS do componente, sem criar tokens isolados.
- **Responsividade/acessibilidade:** mídia e conteúdo preservam proporção e leitura; o componente de domínio fornece texto alternativo, semântica e controles próprios.
- **Relações:** composto por `RegionCard` e `StayCard`; cada domínio mantém sua própria API, CSS complementar e componente de coleção.

#### RegionCard — comparação de regiões
- **Estado e referência:** legado preservado em `_includes/trip/region-card.html` e `assets/main.scss`; componente de domínio Astro implementado em `RegionCard.astro` e composto por `ComparisonCard`; os estilos específicos permanecem em `RegionCard.css`, sem compartilhar seletores Liquid `.region-card*`.
- **Finalidade/contexto:** comparar regiões ou bairros como possíveis bases ou locais de visita.
- **Estrutura e hierarquia:** identidade e papel da região; imagem opcional; fatos de acesso/posição, conveniência e limitações; detalhes complementares.
- **Dados e variações:** `RegionEditorial` fornece título/nome, área, perfil, resumo, papel, acesso, conveniência, limitações, detalhes e referências tipadas de mídia/evidência. A imagem é opcional e nunca é inventada para preencher o card.
- **Tokens:** tipografia, superfície, borda, raio, espaçamento, mídia e disclosure.
- **Estados/interação:** papel (recomendado, condicional, alternativa, não recomendado ou experiência) descreve adequação; os três fatos comparativos são equivalentes e a limitação não vira automaticamente alerta.
- **Responsividade/acessibilidade:** manter os três fatos legíveis e equivalentes; imagem com texto alternativo; disclosure nativo.
- **Relações:** composto por `RegionSection`, integrado à cidade-base antes de Hospedagem; não é um card de estabelecimento.

#### RegionSection — comparação territorial por cidade-base
- **Estado e referência:** implementado em `apps/astro-preview/src/components/RegionSection/RegionSection.astro` com CSS próprio.
- **Finalidade/contexto:** agrupar os RegionCard pertencentes a uma única cidade-base.
- **Dados e variações:** recebe registros `RegionEditorial` já associados à `VisitGroup`; ordena por papel de recomendação (principal, alternativa, condicional, experiência e não recomendada), preservando a ordem de origem dentro de cada papel.
- **Responsabilidades:** não seleciona hospedagem nem infere recomendação; não agrega regiões de outras cidades-base.
- **Responsividade/acessibilidade:** grid responsivo; cada card mantém título, classificação textual e fatos legíveis.

#### VisaCard — condições de entrada e visto
- **Estado e referência:** implementado em `_includes/trip/visa-card.html`.
- **Finalidade/contexto:** comunicar condições de entrada (visto ou isenção) que exige contexto e reconfirmação.
- **Estrutura e hierarquia:** título/contexto; estado textual; fatos estruturados; fonte e data de consulta; orientação de reconfirmação. Link oficial de procedimento opcional quando houver ação específica, separado da fonte de referência.
- **Composição visual:** usar `InfoSection` para os fatos de modalidade, custo, validade e documentos, com ícones semânticos distintos dentro do mesmo cartão; estado, fonte, data e reconfirmação permanecem em seus blocos próprios.
- **Dados e variações:** modalidade, custo, validade, documentos, fonte, data e reconfirmação, conforme disponibilidade.
- **Tokens:** texto, superfície de estado, borda de estado, tipografia, espaçamento e foco.
- **Estados/interação:** status deve ser textual; fonte e data devem acompanhar afirmações sujeitas a mudança. Não sugerir aprovação/garantia quando houver apenas pesquisa.
- **Responsividade/acessibilidade:** fatos em ordem lógica; links com rótulo descritivo; estado não depende apenas de cor.
- **Relações:** pode conter `Alert`; não substitui a Skill de planejamento nem a fonte oficial.

#### CultureSafety — cultura, etiqueta e segurança
- **Natureza:** componente visual/editorial de preparação, alimentado por registros narrativos tipados.
- **Implementação Astro:** `apps/astro-preview/src/components/CultureSafety/CultureSafety.astro` com folha própria `CultureSafety.css`.
- **Finalidade/contexto:** organizar contexto cultural, etiqueta e orientações de segurança sem misturar diferenças culturais com classificação de risco.
- **Estrutura e hierarquia:** cabeçalho compartilhado `SectionHeading` em nível de subseção; cada cartão inicia com ícone temático decorativo e rótulo textual de categoria, seguidos por título, síntese e orientações práticas em lista; fontes e atualização em bloco próprio, com consulta, situação da fonte e reconfirmação visualmente separadas.
- **Destaque:** somente o tema de segurança ocupa a largura integral da grade e recebe borda de atenção; o `ClassificationBadge` comunica a severidade textual sem substituir o conteúdo.
- **Dados:** `NarrativeBlock` fornece resumo, orientações, severidade quando aplicável, fontes, data de verificação, estado e reconfirmação. O componente não inventa nem reclassifica conteúdo.
- **Tokens:** família tipográfica, escala, superfície, borda, estados, espaçamento e raio semânticos; geometria da grade permanece local.
- **Responsividade/acessibilidade:** grade de duas colunas em telas amplas e coluna única em telas estreitas; títulos hierárquicos, listas semânticas, links descritivos e aviso de reconfirmação identificado por texto.
- **Relações:** usa `SectionHeading` e `ClassificationBadge`; aparece em Preparação e informações práticas, entre VisaCard e EmergencyContacts.

### 1.4 Componentes estruturais, navegação e percurso

- **Implementação Astro disponível:** `apps/astro-preview/src/components/VisaCard/VisaCard.astro` com `VisaCard.css`; a versão Astro mantém classes próprias `astro-visa-card*`. A adoção como consumidora ainda deve ser confirmada na migração editorial do roteiro; a existência do componente não significa que a página já o utiliza.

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
- **Natureza:** componente visual.
- **Estado e referência:** implementado em `apps/astro-preview/src/components/TripGallery/TripGallery.astro`, com estilos externos em `TripGallery.css`.
- **Finalidade/contexto:** apresentar seleção editorial de imagens da viagem na abertura e em seções de paisagens.
- **Estrutura e hierarquia:** coleção ordenada de figuras com imagem, texto alternativo, legenda, crédito e licença; na abertura, a primeira imagem é protagonista.
- **API:** `images` contém objetos com `uri`, `alt`, `caption?`, `credit?` e `license?`; `variant` aceita `opening`, `single` ou `collection`; `label` nomeia o grupo para tecnologias assistivas; `testId` é opcional.
- **Responsabilidades:** preservar ordem e conteúdo recebidos; omitir itens sem URI; não inventar mídia ou metadados; priorizar apenas a primeira imagem da variante `opening`; não interpretar regras de domínio.
- **Tokens e estilo:** espaçamento, superfície, tipografia e cores usam tokens quando há equivalência; proporções e geometria pertencem ao CSS local. Exceções históricas são comentadas.
- **Responsividade/acessibilidade:** altura máxima de 768 px; três colunas no desktop, duas no tablet e uma no mobile para opening/collection; variante single panorâmica; ordem do DOM preservada e texto alternativo obrigatório.
- **Relações:** compõe o `TripHero`; não confundir com a galeria interna de imagens de `HighlightCard`.

#### TripFacts — contrato legado, não usado na abertura atual
- **Estado:** implementação anterior mantida apenas por compatibilidade com páginas e chamadas legadas; não usar no hero dos roteiros migrados.
- **Substituição editorial:** a abertura usa `SummaryChips`, com quatro itens simples e sem painel envolvente: Período → Noites → Hospedagens → Orçamento.
- **Não compor na abertura:** TripFact, FinancialIndicator, grade de seis fatos, duração em dias, cidades-base ou origem/retorno. O orçamento detalhado continua na seção própria do roteiro.
- **Migração:** remover chamadas antigas de TripFacts quando cada roteiro passar ao template estruturado; não manter os fatos antigos em paralelo aos chips.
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

#### InternationalFlights
- **Natureza:** componente visual compartilhado para comparar voos internacionais de ida e volta.
- **Estado e referência:** legado Liquid mantido em `_includes/trip/international-flights.html`; implementação Astro em `apps/astro-preview/src/components/InternationalFlights/InternationalFlights.astro` + CSS local, consumindo `TransportOptionGroup` para ida e retorno.
- **Finalidade/contexto:** organizar em colunas responsivas as opções de ida e retorno na subseção H4 “Voos internacionais”.
- **Dados:** grupos estruturados com origem/destino, códigos IATA, direção, opções e seções complementares tipadas (`supporting_sections`) para aeroportos de chegada, logística e margem do retorno. Cada alternativa preserva rota, escalas, operador, duração, estado, descrição e evidências.
- **Estrutura e hierarquia:** duas colunas editoriais IDA/VOLTA. Cada sentido tem rota visual por códigos IATA e ícones de voo, alternativas em cartões empilhados, duração destacada, descrição e etiqueta de decisão. Aeroportos e notas operacionais são blocos subordinados à coluna correspondente, não colunas de uma tabela.
- **Evidência:** mostrar escalas, tempos e rotas apenas quando pesquisados para aquele roteiro; sem dados, mostrar critérios de emissão, aeroportos a comparar e pontos de atenção sem inferir operação.
- **Tokens e apresentação:** Liquid e `assets/main.scss` permanecem no site legado. A implementação Astro usa somente `InternationalFlights.css` local; critérios operacionais expandidos ficam sob detalhes do cartão de voo.
- **Responsividade/acessibilidade:** duas colunas no desktop e uma no mobile; cada rota tem alternativa em cartão, descrição textual e etiqueta de decisão legível sem depender de cor; blocos auxiliares mantêm a associação ao sentido correspondente.
- **Relações:** integra a seção “Transportes”, complementando `TransportSummary` e os cartões de deslocamentos entre cidades-base.

#### TransportSummary
- **Natureza:** componente visual compartilhado de apresentação do percurso principal.
- **Estado e referência:** legado Liquid mantido em `_includes/trip/transport-summary.html`; implementação Astro em `apps/astro-preview/src/components/TransportSummary/TransportSummary.astro` + CSS local.
- **Propriedade CSS:** Astro mantém `TransportSummary.css` local; os estilos Liquid de `assets/main.scss` não são importados pelo preview.
- **Finalidade/contexto:** sintetizar o deslocamento internacional de ida, a sequência entre cidades-base e o retorno internacional, no início da seção transversal “Transportes”.
- **Dados:** objeto `transport_summary` no front matter, com eyebrow, origem e destino de ida, lista ordenada de etapas, origem e destino do retorno e nota opcional. Cada etapa pode informar ícone, rótulo, estado e variante de estado.
- **Estrutura e hierarquia:** identificação do percurso; trecho de ida; etapas intermunicipais; trecho de retorno; nota contextual opcional. Não cria heading próprio nem substitui os cartões detalhados.
- **Ordem na seção Transportes:** é o primeiro elemento visual após eventual introdução curta; depois dele vêm H4 “Voos internacionais” e H4 “Deslocamentos entre cidades-base”, nessa ordem. O grupo H4 “Excursões e deslocamentos especiais” só aparece depois, quando aplicável. Esta sequência segue a Skill de Apresentação Editorial.
- **Estados:** exibir somente modais e estados fornecidos no roteiro; não inferir reserva, horário, conexão ou confirmação. Extensões opcionais ficam fora da sequência principal.
- **Tokens e apresentação:** consome os tokens semânticos do Design System; não definir estilos locais no front matter nem duplicar marcação no arquivo da viagem.
- **Responsividade/acessibilidade:** grupo nomeado, sequência textual legível, ícones decorativos ocultos de leitores de tela, estados compreensíveis sem depender apenas de cor e ordem preservada em telas estreitas.
- **Relações:** complementa os cartões de voos e deslocamentos; não substitui comparação de modais, duração porta a porta, custos ou pontos de atenção.
 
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

#### ItineraryCircuitHeader — cabeçalho do circuito itinerante (Astro)

- **Estado e referência:** componente Astro em `apps/astro-preview/src/components/ItineraryCircuitHeader/`; independente de includes Liquid e do CSS legado.
- **Finalidade/contexto:** abrir exclusivamente um painel `VisitGroup(group_type=itinerary_circuit)`, com identidade visual própria e distinta da cidade-base e dos bate-voltas.
- **Estrutura e hierarquia:** eyebrow ordinal “Agrupamento NN · Circuito itinerante”, metadado de duração (dias/noites ou horas, conforme `duration_label`), título H3 na mesma escala `heading-chapter` da cidade-base, descrição e percurso em cápsula quando presentes.
- **Semântica visual:** fundo `--ds-semantic-color-circuit`, texto `--ds-semantic-color-text-on-circuit` e superfícies de sobreposição semânticas. A cor do circuito é exclusiva, distinta do verde da cidade-base; dimensões e hierarquia tipográfica preservam paridade.
- **Dados:** consome `VisitGroup.description`, `duration_label`, `overnight_count` e `route_label`. `notes` permanece contexto de planejamento/operação e nunca é fallback da descrição. Campos opcionais ausentes são omitidos.
- **Responsividade/acessibilidade:** metadados, título, descrição e percurso quebram em largura estreita sem overflow; H3 e nome do grupo permanecem identificáveis sem depender da cor.
- **Relações:** não renderiza etapas, atrações ou logística; esses conteúdos pertencem ao painel do circuito. Não substitui a sequência geográfica nem o mapa.

#### VisitGroupChapter
- **Estado e referência:** padrão de composição implementado por `_includes/trip/visit-group-chapter.html`, reutilizando `chapter-header.html` e `city-chapter.html`.
- **Finalidade/contexto:** abrir painel de agrupamento de visita, seja cidade-base ou circuito itinerante.
- **Estrutura e hierarquia:** identificação ordinal/tipo, título H3, descrição/função e metadado contextual; cidade-base apresenta noites/perfil/chegada, circuito apresenta duração/etapas/percurso.
- **Dados/variações:** os campos dependem do tipo de agrupamento; não exigir atributos de cidade-base em circuito nem atributos de circuito em cidade-base.
- **Relações:** usado dentro de um painel `Tabs`; não decide quais agrupamentos entram na navegação nem altera dados da rota.

#### RouteStage e ExcursionOverview
- **Estado e referência:** RouteStage é renderizado pelo layout compartilhado _layouts/trip.html a partir de page.route_stages; resumo global legado em _includes/trip/excursion-overview.html. No Astro, o componente reutilizável `ExcursionOverview/ExcursionOverview.astro` apresenta a visão panorâmica após o mapa.
- **Finalidade/contexto:** RouteStage apresenta a sequência geográfica de cidades-base e circuitos itinerantes em “O percurso”. ExcursionOverview oferece visão panorâmica dos bate-voltas, extensões e sugestões fora da rota principal.
- **Estrutura:** ExcursionOverview mostra origem → destino → retorno, duração em chip, síntese, estado explícito e link para o card exato da excursão. `ExcursionCards/ExcursionCards.astro` apresenta os cards de detalhe com título, duração, destinos, estado e âncora estável `day-trip-{VisitGroup.id}`; pode ser usado dentro do painel da cidade-base ou em uma seção própria quando o roteiro não usa abas.
- **Dados/variações:** no Astro, ambos recebem dados derivados de `VisitGroup`; `parent_group` determina a cidade-base, `duration_label` informa a duração e `status_state` aceita `primary`, `optional` ou `suggestion`. O estado nunca é inferido do texto. O componente global recebe `origin`, `destination`, `returnTo`, `durationLabel`, `summary`, `statusState` e `href` opcional; o componente de cards recebe `id`, `title`, `notes`, `destinationNames`, `durationLabel` e `statusState`; o `href` do resumo deve apontar para `#day-trip-{VisitGroup.id}` correspondente.
- **Responsabilidades:** os componentes de visão global não contêm logística detalhada. Fichas, alternativas de transporte, custos, duração porta a porta e cuidados permanecem no painel da cidade-base de origem.
- **Responsividade/acessibilidade:** cartões reorganizam em uma coluna em telas estreitas; duração e estado são textuais, sem depender apenas da cor. Componentes ocultam a seção quando a coleção está vazia.
- **Relações:** ExcursionOverview complementa mapa e sequência da rota; ExcursionCards fornece o destino de navegação exato do resumo, inclusive quando o painel de origem está inicialmente oculto por abas. Ambos são componentes de apresentação independentes do Egito e reutilizáveis nos demais roteiros Astro.

#### VisitCard — logística de visita
- **Estado e referência:** renderer legado em `_includes/trip/visit-card.html`; os pilotos Egito/Marrocos continuam no caminho Liquid até migração editorial própria.
- **Propriedade CSS:** exclusivamente Liquid, com estilos em `assets/main.scss`; `.visit-card*` e `.trip-visit-chapter*` não pertencem a `editorial-contracts.css` nem possuem consumidor Astro atual.
- **Finalidade/contexto:** representar logística de excursões e deslocamentos associados a uma visita, sem confundir a ficha logística com um card de atração.
- **Campos semânticos:** percurso, duração e modalidade de referência são chips nomeados no cabeçalho, junto ao chip de percurso. `duration_label` identifica a dimensão medida e `travel_mode_icon` fornece o ícone da modalidade, sem reutilizar o ícone de percurso. Origem/destino não são indicadores nem campos posicionais. O cabeçalho controla a ordem dos chips.
- **Subseções e ícones:** route, alternatives, operating_conditions, precautions e itinerary_fit são chaves semânticas fixas. Seus ícones são mapeados por chave, nunca pelo texto do título ou posição, e permanecem distintos dentro do card.
- **Alternativas de transporte:** coleção nomeada com ID, modalidade, título, estado, etiqueta e notas; duração, custo/moeda, conforto, frequência, risco de conexão, fonte e data são opcionais e só aparecem quando houver dado. Não converter HTML livre em conteúdo opaco.
- **Responsabilidades:** o componente ordena e apresenta alternativas, mas não infere custos, frequência, conforto ou confirmação. Valores desconhecidos permanecem explicitamente não confirmados ou não informados. A ficha pertence ao contexto de origem e não implica contratação.
- **Responsividade/acessibilidade:** mantém os componentes visuais compartilhados e os detalhes agrupados por subseções; cada alternativa permanece compreensível sem depender apenas da cor.

#### Timeline
- **Estado e referência:** implementado em `_includes/trip/daily-timeline.html`.
- **Finalidade/contexto:** apresentar a sequência diária de um roteiro.
- **Estrutura e hierarquia:** dia/marcador; base e tipo; título; resumo; períodos; transporte; nota e pernoite quando disponíveis.
- **Dados/variações:** lista ordenada de dias e subperíodos; campos opcionais não devem criar lacunas confusas.
- **Tokens:** tipografia, texto, superfície, borda, espaçamento e estado temporal.
- **Estados/interação:** sequência informativa; não implica reserva ou confirmação de transporte.
- **Responsividade/acessibilidade:** ordem cronológica no DOM; não depender apenas da linha ou dos marcadores visuais.
- **Relações:** complementa `CityChapter`, `TripBase` e `TripTransfer`.

#### CircuitTimeline — etapas de circuito itinerante
- **Natureza:** componente visual especializado de sequência logística.
- **Estado e referência:** implementado em `_includes/trip/circuit-timeline.html`.
- **Propriedade CSS:** implementação exclusivamente Liquid; estilos legados em `assets/main.scss`. Não há componente/consumidor Astro correspondente, portanto `.circuit-stages` e `.circuit-stage*` não pertencem a `editorial-contracts.css`.
- **Finalidade/contexto:** apresentar travessias itinerantes de vários dias, com etapas consecutivas, deslocamentos relevantes e pernoites intermediários.
- **Estrutura e hierarquia:** lista ordenada de etapas; identificação do dia; percurso; duração/indicador de experiência; descrição operacional; pernoite desejado.
- **Dados/variações:** coleção ordenada `circuit_stages`, com dia, título, métrica, observação da métrica, descrição e pernoite. Não inferir confirmação de operador ou hospedagem.
- **Tokens:** tipografia, texto, superfície, borda, espaçamento, raio e hierarquia de métricas do Design System.
- **Estados/interação:** sequência informativa; não implica contratação, disponibilidade ou confirmação de hospedagem.
- **Responsividade/acessibilidade:** lista ordenada no DOM, duas colunas em telas amplas e uma coluna em telas estreitas; não usar cor isolada para diferenciar etapas.
- **Relações:** componente independente de `DailyTimeline`. Não é uma variante deste: possui contrato e composição próprios para circuitos, enquanto `DailyTimeline` apresenta o calendário integral do roteiro.

### 1.5 Padrões transversais

#### Tabs — navegação por painéis relacionados
- **Natureza:** componente visual funcional; os rótulos, a coleção de painéis e seu conteúdo pertencem ao componente de domínio chamador.
- **Estado e referência:** implementado em `_includes/components/tabs.html`, com comportamento em `assets/js/tabs.js`; aplicado por wrappers de domínio como `CityNavigation` no Egito e `VisitGroupNavigation` em roteiros com cidade-base e circuito itinerante.
- **Contrato de entrada:** `id` estável para compor IDs; `label` acessível para o tablist; `items` no formato `panel-id:Label`. O chamador fornece exatamente um painel `data-tab-panel` para cada acionador `data-tab-trigger`, mantendo IDs únicos e correspondência biunívoca.
- **Responsabilidades:** o componente visual cuida da apresentação e interação genérica. O domínio decide quais agrupamentos são abas, seus rótulos, ordem e conteúdo. Cidade-base e circuito itinerante podem coexistir no mesmo tablist; seus painéis mantêm conteúdo específico, sem forçar a mesma estrutura interna. Não converter conexões técnicas, avisos ou conteúdo que precise permanecer simultaneamente visível em abas.
- **Semântica e acessibilidade:** `tablist`, `tab` e `tabpanel`; cada tab associa `aria-controls` ao painel, e cada painel referencia seu acionador por `aria-labelledby`. Seleção única, `aria-selected`, roving tabindex e foco visível.
- **Teclado:** setas esquerda/direita percorrem e ativam as abas; Home/End ativam primeira/última. Clique também seleciona. Links internos e fragmentos de URL devem revelar o painel que contém o destino.
- **Progressive enhancement:** a lista de abas inicia oculta e só é exibida quando o JavaScript valida que acionadores e painéis correspondem; sem JavaScript, todos os painéis permanecem visíveis. Na impressão, todos os painéis são expostos.
- **Responsividade:** abas ocupam a largura disponível e preservam rótulos legíveis; painéis mantêm ordem e fluxo de leitura.
- **Validação atual:** testes estruturais em `tests/test_tabs_component.py` e testes Playwright em `tools/visual-tests/specs/city-tabs.spec.ts` cobrem seleção, teclado, fragmentos, impressão, fallback sem JavaScript e separação da seção técnica final do Cairo.
- **Limites:** não introduzir carregamento assíncrono, roteamento de página ou regras de viagem no componente visual.

#### Alert — condição, restrição e risco
- **Natureza:** componente visual compartilhado.
- **Estado e referência:** implementado em `_includes/components/alert.html`, com estilos centralizados em `.atlas-alert`.
- **API:** `severity` aceita `neutral` (padrão/fallback), `warning` ou `critical`; `title` é opcional e assume “Atenção”; `content` é obrigatório; `class` é modificador de composição do domínio.
- **Responsabilidade:** o domínio interpreta a condição, escolhe a severidade e fornece título/conteúdo. Alert não infere risco, não altera decisões e não contém regras de viagem.
- **Semântica:** neutral e warning usam `role="note"`; critical usa `role="alert"` com anúncio assertivo. O título nomeia o painel e o conteúdo permanece textual.
- **Tokens:** neutral usa papéis neutros; warning usa tokens semânticos warning; critical usa tokens semânticos danger. Cor não é o único indicador de severidade.
- **Responsividade/acessibilidade:** conteúdo sempre visível, quebra textos longos, título acessível e nenhuma dependência de ícone/cor. Alertas decisórios não podem ficar dentro de disclosures.
- **Consumidores atuais:** `FoodCard`, `RestaurantCard` e `StayCard`; cada domínio mantém a regra que decide quando emitir alerta, sua severidade e sua mensagem.

#### PracticalInfoCard — orientação prática por tema
- **Natureza:** componente de domínio reutilizável.
- **Estado e referência:** implementado em _includes/trip/practical-info-card.html; classe-base .practical-card.
- **Finalidade/contexto:** agrupar orientação prática acionável sobre cultura, segurança, saúde, acessibilidade, leis e contingências.
- **API:** title e content_html obrigatórios; icon opcional e decorativo. O conteúdo é preparado pelo chamador; o componente controla moldura e hierarquia. O título usa heading H4 no nível de seção em que o componente é inserido.
- **Composição:** usar em coleção/grade temática; não fragmentar cada parágrafo em card nem usar para conteúdo de alerta.
- **Acessibilidade/responsividade:** os grupos de deslocamento são apresentados verticalmente, um trecho após o outro, independentemente da largura da tela. Dentro de cada grupo, as alternativas usam carrossel horizontal com cartões de largura controlada, rolagem por gesto/trackpad, foco por teclado, `scroll-snap` e indicação visual de continuidade. A ordem canônica das opções é preservada: a preferencial aparece primeiro e mantém sua superfície diferenciada; as demais seguem como alternativas sem exigir comparação lado a lado. A tabela padrão continua disponível no comparador para o transporte local das cidades-base.

#### EmergencyContact — contato útil ou de emergência
- **Natureza:** contrato de domínio com duas apresentações independentes durante a migração.
- **Legado Jekyll/Liquid:** `_includes/trip/emergency-contact.html`, API `name`, `number`, `coverage`, `icon`, `note`, `url` e `kind`; estilos legados em `assets/main.scss`.
- **Astro:** `EmergencyContacts.astro` com `EmergencyContacts.css`, consumido pela página do Egito. Recebe registros `EmergencyContact` com canais tipados, jurisdição, tipo de serviço e data de verificação; não reutiliza o include Liquid.
- **Responsabilidade:** apresentar serviços locais e assistência consular, com links de telefone, e-mail, portal ou site; exibir data de verificação e orientar reconfirmação antes do embarque.
- **Composição:** agrupar emergência nacional, apoio local e assistência consular; não inventar regras de discagem nem disponibilidade.
- **Acessibilidade/responsividade:** ícones decorativos, títulos associados, links semânticos e grade responsiva até uma coluna em telas estreitas.
- **Propriedade CSS:** a apresentação Astro pertence a `EmergencyContacts.css`; os estilos do include legado permanecem em `assets/main.scss`. Não consolidar as duas folhas nem importar o build Jekyll no Astro.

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
- **Natureza:** padrão de composição.
- **Estado:** padrão documentado de composição/contêiner; não existe, nesta etapa, um componente Liquid independente chamado `CardList`.
- **Finalidade/contexto:** agrupar itens do mesmo contexto editorial.
- **Estrutura:** lista ou grade de itens, com espaçamento e comportamento responsivo consistentes.
- **Tokens:** espaçamento e regras de layout; dimensões estruturais permanecem locais quando não compartilhadas.
- **Responsividade/acessibilidade:** ordem de leitura preservada; usar semântica de lista quando os itens formarem uma coleção.
- **Relações:** contém `HighlightCard`, `CardListItem`, `RestaurantCard` ou `StayCard`; nunca altera o contrato individual desses componentes.

### Contrato transversal de nomenclatura de subseções

`InfoSection` não define o vocabulário do conteúdo. Cada componente de domínio deve manter títulos e ordem estáveis entre todas as entidades de seu tipo. A referência operacional é a tabela “Nomenclatura e ordem de subseções por tipo de entidade” da Skill Editorial; as Skills de Gastronomia, Atrações e Hospedagem definem os detalhes semânticos. É permitido omitir uma subseção sem conteúdo útil, mas não substituí-la por sinônimo, fundir assuntos independentes ou mudar a ordem localmente. Alterações no contrato exigem atualização conjunta da Skill especializada, dos dados consumidores, dos testes e deste catálogo quando afetarem a apresentação.

#### InfoSection — subseção informativa
- **Natureza:** componente visual.
- **Estado e referência:** implementado em `_includes/trip/info-section.html`, utilizado por `RestaurantCard`, `StayCard`, `HighlightCard` e `CardListItem` quando há subseções informativas reais.
- **Finalidade/contexto:** padronizar a apresentação de uma subseção com cabeçalho, ícone contextual, título e conteúdo.
- **API permitida:** `title` e `content_html` obrigatórios; `icon_src` opcional; `title_tag` limitado a `p` ou headings `h2`–`h6`; `content_layout` limitado a `stack` ou `inline`; `variant` limitado a `default` ou `highlight`; `modifier` opcional para composição do domínio.
- **Slots e classes:** `content_html` é slot confiável preparado pelo chamador. O componente não aceita `title_class` ou `content_class`; título e conteúdo usam classes próprias e estilo centralizado. `modifier` é o único ponto de extensão de classe para o contexto do domínio.
- **Hierarquia semântica:** aceita `title_tag="p"` (padrão visual neutro) ou headings validados de `h2` a `h6`. O componente chamador escolhe conforme o nível do título que o contém; um card H5 normalmente usa H6 nas subseções, enquanto um card H6 usa P para rótulos internos.
- **Limites:** controla apresentação, não define nomes, quantidade, ordem, dados ou regras das subseções de cada domínio. `RestaurantCard`, `StayCard`, `HighlightCard` e `CardListItem` podem compor `InfoSection` sem compartilhar campos, semântica ou lógica. Seu uso é adequado para blocos informativos com conteúdo próprio; não deve envolver automaticamente todo campo, indicador, descrição, alerta ou metadado compacto.
- **Variantes visuais:** `variant="default"` (padrão) mantém a subseção em painel neutro; `variant="highlight"` aplica superfície suave e borda lateral de acento para orientações/contextos que merecem ênfase, sem semântica de alerta. Valor desconhecido retorna a `default`. A seleção é feita pelo componente de domínio: usar `highlight` para orientação de busca/localização e integração ao roteiro; manter fatos, operação, contato e fontes em `default`. Alertas e condições decisórias usam Alert.
- **Disposição do conteúdo:** `content_layout="stack"` (padrão) organiza os elementos em coluna; `content_layout="inline"` distribui os elementos em linha com quebra automática. Em telas de até 520 px, o modo inline empilha os elementos para preservar a leitura. A opção afeta somente o conteúdo, não o cabeçalho nem a identidade visual da seção. A variante `highlight` altera apenas a apresentação e não substitui `Alert` para riscos, restrições ou condições decisórias.

**Nomenclatura e composição:** `CardListItem` identifica o contrato do item individual; `CardList` identifica o padrão de contêiner/coleção. A relação é conceitual e de composição, não uma dependência de includes com nomes correspondentes. O include atual `food-card.html` permanece com nome orientado ao domínio. Uma eventual renomeação de arquivo ou extração de componente genérico exigirá decisão e migração próprias; não está implícita nesta nomenclatura.

**Regra de manutenção do catálogo:** mudanças em estrutura, hierarquia, tokens, estados ou responsividade de um componente devem atualizar esta ficha e a implementação correspondente na mesma alteração. As Skills de domínio podem detalhar campos e regras de conteúdo, mas não redefinir contratos visuais aqui estabelecidos. A Skill Editorial pode explicar composição e uso em páginas, mas não criar uma segunda versão desses contratos.

## Histórico

- **4.3 — 29/12/2026:** centraliza o alinhamento de listas em InfoSection e uniformiza o intervalo entre subseções editoriais de Attraction, Food e Restaurant.

- **3.3 — 21/12/2026:** documenta a API semântica do FoodCard, sua coleção de metadados e alinha a ficha do Chip ao contrato definitivo de ícone e texto principal.

- **3.2 — 21/12/2026:** documenta a API semântica de VisitCard e sua coleção estruturada de alternativas de transporte.

- **3.1 — 21/12/2026:** documenta a API semântica de ExperienceCard, os identificadores da coleção de indicadores e os campos nomeados de subseções.

- **2.8 — 18/12/2026:** registra VisitGroupChapter como padrão de cabeçalho para painéis de cidade-base e circuito itinerante, com hierarquia H3 e metadados contextuais.
- **2.5 — 18/12/2026:** restringe API de InfoSection a modifier único, slot HTML explícito e classes internas para título/conteúdo.
- **1.8 — 17/12/2026:** extrai `TripFacts` como componente de domínio composto por seis instâncias do `Indicator` compartilhado, com chaves semânticas e grade responsiva.

- **1.7 — 17/12/2026:** adiciona disposição configurável em coluna ou linha ao conteúdo de `InfoSection` e migra contato e fontes de restaurantes para o contrato compartilhado.
- **1.6 — 17/12/2026:** registra o contrato semântico configurável de títulos de `InfoSection` e a migração das subseções de atrações e gastronomia.
- **1.5 — 17/12/2026:** amplia o escopo de composição de `InfoSection` para `HighlightCard` e `CardListItem` quando houver subseções informativas reais; distingue possibilidade documentada de migração implementada.

- **1.2 — 17/12/2026:** esclarece que `CardListItem` é o contrato conceitual do item e `CardList` um padrão de composição, sem pressupor includes correspondentes ou extração de componente.
- **1.1 — 17/12/2026:** renomeia `ListItemCard` (denominação anterior, substituída) para `CardListItem`, alinhando o nome do item à convenção `CardList` sem alterar o include de implementação.
- **1.0 — 17/12/2026:** separação do catálogo específico do projeto da Skill genérica de Sistema de Design. Consolida contratos, referências de implementação e pendências de migração dos componentes atuais.


- **1.3 — 17/12/2026:** separa `RestaurantCard` e `StayCard` como componentes de domínio independentes.
- **1.4 — 17/12/2026:** distingue componentes visuais, componentes de domínio e padrões de composição; aprova `EntityCard` como moldura externa e `InfoSection` como contrato visual de subseção; classifica `HighlightCard` e `CardListItem` como contratos visuais.

## 1.6 Tokens e validação dos componentes gerais

Os componentes gerais (hero, catálogo, fatos, mapa, timeline, transporte, capítulo de cidade, região, alertas, visto e preparação prática) consomem tokens semânticos por intenção. A migração não os transforma em um componente genérico nem altera seus dados ou hierarquia.

- Status do roteiro continua operacional e textual; não é Chip.
- Prioridade editorial, fato descritivo e severidade de alerta continuam contratos distintos.
- Geometria intrínseca de mapa, galeria, grid e mídia permanece local quando não há papel reutilizável.
- Movimento reduzido é aplicado globalmente, preservando conteúdo e estados.

**Histórico:** **1.6 — 17/12/2026:** registra a aplicação dos tokens semânticos e o requisito de movimento reduzido aos componentes gerais.

## 1.7 Contrato visual compartilhado de Chip

**Implementação:** _includes/components/chip.html.

**Consumidores:** FoodCard, RestaurantCard e StayCard.

**Contrato visual:** cápsula compacta com superfície de card, borda sutil, padding semântico 2xs/sm, raio pill, tipografia xs, ícone de 16 px à esquerda quando aplicável e espaçamento semântico entre chips. Valores e notas mantêm a hierarquia tipográfica definida pelo componente. A aparência é centralizada no CSS do componente compartilhado; os consumidores não devem introduzir sobrescritas locais para fundo, borda, raio, padding, tipografia ou ícone.

**Responsabilidade dos domínios:** cada componente de domínio fornece rótulo, valor, ícone, nota, quantidade e ordem segundo suas próprias regras. O nome acessível deve preservar a categoria e o valor, mesmo quando o rótulo não estiver visível. A unificação visual não unifica campos, semântica, dados nem lógica de FoodCard, RestaurantCard e StayCard.

**Distinção de Indicator:** _includes/components/indicator.html é exclusivo para informação estruturada em caixa retangular, com rótulo, valor e nota à esquerda e ícone à direita. Não existe variante compacta de Indicator. Atrações, visitas e TripFacts o utilizam; metadados compactos usam Chip.

**Validação:** testar os três consumidores em desktop e mobile, incluindo textos longos, notas em linha adicional, quebra sem truncamento, alinhamento do ícone e acessibilidade. O teste estrutural deve verificar a reutilização do include e a ausência de estilos locais conflitantes.

**Histórico:** **1.9 — 18/12/2026:** registra o contrato visual unificado de Chip e sua distinção funcional de Indicator.

## 1.8 Contrato definitivo de Chip: ícone e texto principal

**Implementação:** `_includes/components/chip.html`.

**Consumidores:** FoodCard, RestaurantCard e StayCard.

**Conteúdo:** texto principal obrigatório e ícone decorativo opcional. Não há suporte a nota, descrição, legenda auxiliar, segundo valor ou segunda linha. A marcação não aceita parâmetro `note` e não renderiza `atlas-chip__note`.

**Acessibilidade:** o ícone é decorativo (`alt=""`, `aria-hidden="true"`). O texto principal é a informação visível; rótulos de categoria podem integrar o nome acessível e o tooltip sem se tornarem conteúdo visual extra.

**Responsabilidade do domínio:** explicações, ressalvas, condições e dados complementares permanecem nos conteúdos próprios de FoodCard, RestaurantCard e StayCard. Não condensar informação decisória em Chip.

**Validação:** verificar ausência de parâmetros e seletores de nota, alinhamento vertical do ícone e texto, espaçamento consistente entre chips e comportamento responsivo. Indicator continua reservado a informação estruturada com rótulo, valor, nota e ícone contextual.

**Histórico:** **2.0 — 18/12/2026:** elimina texto auxiliar do contrato de Chip e documenta sua composição exclusivamente com ícone e texto principal.

### Alert — painel de condição e severidade

- **Natureza:** componente visual compartilhado.
- **Implementação:** `_includes/components/alert.html`; classe-base `.atlas-alert`.
- **API:** `severity` (`neutral`, `warning`, `critical`), `title`, `content` e classe adicional de composição.
- **Responsabilidade:** apresentação, sem inferir severidade ou decidir se uma condição é impeditiva.
- **Acessibilidade:** título textual, conteúdo visível; critical usa `role="alert"` e anúncio assertivo. Warning/neutro usam `role="note"`.
- **Consumidores:** FoodCard, RestaurantCard e StayCard. Os domínios mantêm texto, severidade e regra editorial.
- **Limites:** nunca ocultar conteúdo decisório em disclosure; não usar cor como único sinal.

### InfoSection — contrato de subseção informativa

**Histórico:** **2.4 — 18/12/2026:** registra Alert como componente visual implementado, seus níveis semânticos e o uso de tokens warning/danger distintos.

**Histórico:** **2.3 — 18/12/2026:** registra que a ordem das subseções segue prioridade decisória e contexto de uso, além da nomenclatura fixa por tipo de entidade.

**Histórico:** **2.2 — 18/12/2026:** estabelece nomenclatura e ordem de subseções por tipo de entidade, separando contrato semântico de domínio do contrato visual de InfoSection.

**Histórico:** **2.1 — 18/12/2026:** registra os usos aprovados de `highlight` para orientação de busca/localização e integração ao roteiro.

- **Natureza:** componente visual compartilhado em `_includes/trip/info-section.html`.
- **API:** título e conteúdo obrigatórios; ícone decorativo opcional; tag do título restrita a `p` ou `h2`–`h6`; layout `stack` (padrão) ou `inline`; variante `default` (padrão) ou `highlight`.
- **Fallbacks:** tag desconhecida vira `p`; layout desconhecido vira `stack`; sem título ou conteúdo o componente não renderiza.
- **Slots:** o conteúdo HTML deve ser preparado pelo chamador e não pode conter dados externos não sanitizados.
- **Limites:** não decide ordem, quantidade, semântica de domínio ou conteúdo; não substitui descrição principal, Indicator, Chip ou Alert.


**Histórico:** **3.4 — 21/12/2026:** formaliza PracticalInfoCard e EmergencyContact como componentes de domínio reutilizáveis, com APIs e hierarquia de composição compartilhadas.


### Comparação de transporte — padrão de composição

- **Natureza:** padrão reutilizável de comparação de alternativas para bate-voltas, circuitos e deslocamentos entre cidades-base; sua posição depende do contexto de domínio.
- **Estrutura:** no bate-volta, renderizar o comparativo dentro do VisitCard, após a síntese logística e antes dos detalhes expansíveis. Reutilizar a composição visual de Transporte do circuito sem criar uma seção irmã.
- **Critérios:** duração, custo, conforto, frequência e risco/conexões aparecem somente quando houver valor concreto. Não renderizar rótulos sem valor nem criar indicadores artificiais.
- **Etiquetas de recomendação:** preferred (positivo), reference (informativo), alternative (neutro), conditional/unconfirmed (atenção) e not_recommended/not_approved (restritivo). A tag recebe cor própria, texto obrigatório e contraste acessível. Apenas a opção preferred mantém superfície de card diferenciada; as demais permanecem neutras. Cor não é sinal único.
- **Estado operacional do trecho:** independente da recomendação; usar rótulos textuais e variantes próprias para referência, em avaliação ou pendente.
- **Fontes e consulta:** preservar no Markdown e consolidar no local de fontes do roteiro; não repetir rodapés vazios ou a mesma data em cada alternativa.


### TransportComparison — comparação local e transversal

- **Estado e referência:** componente Astro implementado em `apps/astro-preview/src/components/TransportComparison/TransportComparison.astro` com CSS próprio; reutilizado em bate-voltas e transporte local.
- **API:** `title`, `titleLevel` (`h3` por padrão; `h4` em subseções de cidade-base), `context`, `options` e `ariaLabel`. Cada opção inclui modalidade, estado/recomendação, rótulo, quando usar, descrição, critérios comparáveis opcionais e limitações.
- **Responsabilidades:** apresenta alternativas já ordenadas e não calcula tarifas, não infere disponibilidade nem escolhe serviços. `LocalTransportEditorial` é resolvido por cidade-base antes de chegar ao componente.
- **Apresentação:** tabela comparativa com modalidades simultaneamente visíveis, critérios padronizados e estado/recomendação junto ao nome. Descrição, conexões e limitações ficam em disclosure por modalidade. Em telas estreitas, cada linha se reorganiza em bloco legível sem ocultar opções. Custos mantêm moeda e escopo explícitos; avisos gerais não ocupam o cabeçalho.
- **Propriedade CSS Astro:** `TransportComparison.css` é a única proprietária das classes `.astro-transport-*`. As antigas famílias `.transport-card*`, `.transport-options` e `.transport-option*` são exclusivas do markup Liquid e permanecem em `assets/main.scss`; não devem voltar a `editorial-contracts.css`.


- **Circuitos itinerantes:** quando associados a uma RouteStage, são agrupamentos independentes das cidades-base e ocupam uma aba própria no mesmo tablist. A ordem das abas e dos painéis deve derivar da mesma sequência geográfica; o painel do circuito não deve ser renderizado dentro do loop ou da estrutura de uma cidade-base. Kom Ombo e Edfu, neste roteiro, são paradas de visita e não bases/pernoites.

- **Atualização 4.5 — 29/12/2026:** grupos verticais por trecho e carrossel horizontal de opções, mantendo a ordenação canônica e o destaque da opção preferencial.

### IntercityRoute — cartões do percurso geográfico

- **Finalidade:** apresentar, em Percurso e mapa após o mapa, a sequência real de cidades-base, circuitos e conexões, com noites, ícones e informação logística resumida entre as bases.
- **Componente Astro:** `apps/astro-preview/src/components/IntercityRoute/IntercityRoute.astro`, com CSS próprio em `IntercityRoute.css`. Oferece exclusivamente carrossel horizontal navegável, padrão aprovado para a #546 e usado pelos roteiros Astro. Cada cartão possui cabeçalho fotográfico 16:5 com alt, crédito e link da fonte quando houver MediaUsage público; sem imagem, usa fallback neutro. Deslocamentos comuns ficam no cartão de destino. Circuitos itinerantes associados a RouteStage são cartões próprios entre as bases e incorporam o TransportLeg correspondente, sem duplicação. Controles do carrossel permanecem acessíveis; não é a seção operacional de transportes.
- **Dados e associação:** RouteStage determina sequência e origem/destino; VisitGroup fornece identidade, noites e ícone; TransportLeg fornece modalidade e fatos operacionais. Associar RouteStage e TransportLeg por correspondência única dos IDs explícitos de origem/destino, nunca por posição de array. Ausência ou ambiguidade mantém a rota e omite os detalhes.
- **Informações:** modalidade e certeza podem ser exibidas quando estruturadas. Operador, duração porta a porta/trecho, distância com natureza identificada e alerta curto são opcionais e só aparecem com Evidence resolvida e publicável; Evidence em `needs_reconfirmation` exige aviso textual de reconfirmação.
- **Apresentação e não redundância:** cartões-base mostram nome, noites e ícone, sem parágrafo narrativo; a descrição permanece no painel da cidade. O componente recebe fatos já resolvidos e apenas apresenta o view model. Texto livre de `RouteStage.notes` e `TransportLeg.notes` não é renderizado.
- **Limites:** não apresentar preços detalhados, horários específicos, endereços de hospedagem, explicações de atrações ou instruções extensas. Não inferir dados, estado de reserva ou disponibilidade.
- **Comparações:** IntercityRoute não compara alternativas. Alternativas, custos e condições detalhadas permanecem em Execução → Transportes e usam TransportComparison (#513), conforme a #516.
- **Responsividade/acessibilidade:** preservar a sequência geográfica no carrossel horizontal, com rolagem por toque/trackpad/teclado, controles nomeados e foco visível. Em telas estreitas, permitir a navegação horizontal sem clipping dos fatos dentro dos cartões; campos ausentes não geram rótulos vazios.

### ItineraryCircuitPanel, CircuitStop e CircuitTransportDetails — apresentação de circuitos com paradas

- **Responsabilidade:** compor o painel de um circuito itinerante com sequência geográfica, paradas de passagem e serviço de transporte entre hospedagens.
- **ItineraryCircuitPanel:** apresenta a trilha do dia (origem, paradas e destino), as fichas das paradas e, em bloco separado, os detalhes do transporte.
- **CircuitStop:** identifica a parada, duração estimada e ausência de pernoite; apresenta fichas `AttractionEditorial` com imagens, indicadores, detalhes de visita, custo, cuidados e fontes.
- **CircuitTransportDetails:** apresenta modalidade, certeza, reserva/contratação, faixa de duração com visitas, retirada, desembarque, bagagem, operador/cotação, alerta operacional e checklist. Fontes e evidências ficam acessíveis em expansão.
- **Associação de dados:** a ordem vem de `TransportLeg.intermediate_stops.sequence`; cada `visit_group_ref` resolve um `VisitGroup(group_type=passage_stop)` que precisa apontar para o circuito pai. A ficha de atração é resolvida pelo `Place` em `AttractionEditorial.subject_refs`. Não associar por posição de arrays nem inferir parada a partir de texto livre.
- **Hierarquia de conteúdo:** modalidade, tempo de voo/condução, distância e duração total com paradas são os fatos centrais do cartão. Em circuitos, mostrar também as paradas em ordem.
- **O que não exibir:** badge “Sugestão”, “Reconfirmar antes da viagem”, alertas de última entrada, checklist de contratação e estado de evidência não pertencem ao resumo geográfico; permanecem nos dados/fichas de execução e preparação.
- **Limites:** paradas não criam tabs, cidades-base ou pernoites. Não duplicar mapa/IntercityRoute. Operador, preço, guia e contratação ausentes não são inferidos. Métricas ausentes são omitidas, nunca estimadas pelo renderer.
- **CSS e responsividade:** cada componente mantém folha local. Trilha, paradas e transporte empilham em mobile; painéis externos usam superfície suave e conteúdo interno usa superfície de cartão conforme os tokens.

### IntercityTransportSection — comparativos de deslocamentos entre cidades-base

- **Implementação Astro:** `apps/astro-preview/src/components/IntercityTransportSection/IntercityTransportSection.astro`.
- **Estilos:** `IntercityTransportSection.css`, importado pelo próprio componente.
- **Responsabilidade:** apresentar grupos canônicos `TransportOptionGroup` vinculados a `RouteStage`, com as alternativas relevantes para cada ligação entre bases. A associação usa a referência explícita da etapa, nunca a posição de array.
- **Dados apresentados:** modalidade/serviço, operador, rota, duração do trecho/porta a porta/jornada, custo e escopo, resumo da alternativa, estado de reserva e detalhes operacionais/evidências em expansão.
- **Duração:** opções usam intervalos estruturados e campos distintos (`segment_duration`, `door_to_door_duration`, `journey_duration`). Nunca derivar uma medida da outra.
- **Limites:** não estima duração, distância, tarifa ou disponibilidade; não escolhe serviço; não infere reserva ou frequência; não transforma `RouteStage.notes` em alternativas. Grupos são preparados no domínio e comparados com `TransportComparison`.
- **Estado do piloto Egito:** `transport-options.yaml` fornece grupos de voos internacionais REC–CAI/CAI–REC, Cairo–Aswan, Aswan–Luxor e Luxor–Cairo. As opções não estão reservadas e as amostras precisam de reconfirmação. O cruzeiro Aswan–Luxor é condicional e exige rever noites e orçamento; não equivale a um transfer.
- **Acessibilidade/responsividade:** os deslocamentos formam uma linha de três cartões de trecho em telas largas; cada cartão contém alternativas compactas empilhadas. A composição passa a duas colunas em tablet e uma em mobile. A tabela padrão continua disponível no comparador para o transporte local das cidades-base.

### TransportExecutionSection e TransportOptionGroup — composição transversal

- **Composição:** \`TransportExecutionSection.astro\` controla o H3 “Transportes” e a ordem canônica: resumo do percurso, H4 “Voos internacionais” e H4 “Deslocamentos entre cidades-base”.
- **Dados:** \`TransportOptionGroup\` agrega alternativas para um sentido de voo internacional ou uma ligação vinculada por \`RouteStage\`. Cada opção distingue recomendação, certeza e estado de reserva, preservando evidências e data de consulta.
- **Responsabilidades:** \`TransportSummary\` apresenta a sequência Recife–destinos–Recife; \`InternationalFlights\` apresenta ida/retorno e aeroportos; \`IntercityTransportSection\` compara alternativas entre as bases.
- **Separação de domínios:** \`IntercityRoute\` permanece responsável pelo percurso geográfico e mapa. Não duplicar narrativas das cidades-base. Circuitos com visitas e cruzeiros que exigem mais noites são explicitamente qualificados.
- **CSS:** \`TransportExecutionSection.css\`, \`TransportSummary.css\` e \`InternationalFlights.css\` são folhas locais. Nenhum componente Astro reutiliza markup ou estilos Liquid.


### VisitCard e comparação de transporte integrada

- VisitCard recebe a coleção `transport_options` e os metadados de contexto, modalidade de referência e estado operacional; delega a renderização das alternativas ao include `transport-comparison.html`.
- `_includes/trip/transport-comparison.html` renderiza o comparativo dentro do VisitCard, seguindo a composição visual de Transporte do circuito.
- O cabeçalho do VisitCard já apresenta o percurso completo; não repetir indicadores de origem e destino. Manter duração e modalidade de referência nos indicadores.
- A tag comunica a recomendação com variante cromática semântica; somente a alternativa preferencial recebe fundo de card destacado. Todas as demais superfícies são neutras.


### 3.9 — 22/12/2026: largura responsiva para um ou dois Indicators

- Regra original, posteriormente revisada pela seção 3.10: largura máxima de 25% em desktop, 50% em tablet e 100% em mobile.

### 3.10 — 30/12/2026: uso integral da largura para um ou dois Indicators

- Um único Indicator ocupa 100% da largura útil da coleção.
- Dois Indicators dividem a largura disponível em duas colunas iguais; em viewports até 640px, são empilhados e cada item ocupa 100%.
- Coleções com três ou mais itens preservam a distribuição responsiva existente.


## Implementações Astro — contratos compartilhados

### InfoSection

- **Implementação Astro:** `apps/astro-preview/src/components/InfoSection/InfoSection.astro`.
- **Estilos:** `InfoSection.css`, importado pelo próprio componente.
- **API:** `title` obrigatório; `titleTag` (`p`, `h2`–`h6`, padrão `h6`); `layout` (`stack` ou `inline`); `variant` (`default` ou `highlight`); `className` para composição contextual.
- **Slot:** conteúdo da subseção preparado pelo componente de domínio chamador.
- **Apresentação compartilhada:** listas ordenadas e não ordenadas usam o mesmo recuo de início, alinhamento textual e espaçamento entre itens em Attraction, Food, Restaurant e Stay. O estilo pertence a `InfoSection.css`, evitando regras divergentes nos componentes consumidores.
- **Ritmo entre subseções:** os grids de detalhes de Attraction, Food e Restaurant usam o token semântico `--ds-semantic-space-lg` como intervalo entre painéis.
- **Consumidores migrados:** Attraction, Food, Restaurant e Stay.
- **Limites:** não define ordem editorial, conteúdo ou semântica de domínio; não substitui Indicator, Chip ou Alert. Ajustes de composição permanecem no componente consumidor.

### EntityCard

- **Implementação Astro:** `apps/astro-preview/src/components/EntityCard/EntityCard.astro`.
- **Estilos:** `EntityCard.css`, importado pelo próprio componente.
- **API:** `className`, `ariaLabel`, `testId` e `classification`; o conteúdo é fornecido por slot.
- **Responsabilidade:** moldura externa compartilhada para fichas de entidades, sem assumir layout interno, conteúdo ou regras de domínio.
- **Consumidores migrados:** Restaurant e Stay.
- **Limites:** não substitui os componentes de domínio nem unifica seus contratos internos. Não deve ser aplicado a cards de outras famílias apenas por semelhança visual.


### Chip — componente visual compartilhado Astro

- **Implementação Astro:** `apps/astro-preview/src/components/Chip/Chip.astro`.
- **Estilos:** `Chip.css`, importado pelo próprio componente.
- **Responsabilidade:** apresentar um único valor compacto, com rótulo opcional e ícone decorativo opcional. Não interpreta dados nem regras de domínio.
- **API:** `value` obrigatório; `label`, `icon`, `ariaLabel`, `title`, `className`, `testId` e `summaryKind` opcionais.
- **Acessibilidade:** o ícone é sempre decorativo (`alt=""`, `aria-hidden="true"`); o nome acessível é explícito por `ariaLabel` ou derivado de rótulo e valor. Não depender somente de ícone ou cor.
- **Consumidores Astro migrados:** Food, Restaurant e resumo de abertura do Egito.
- **Limites:** não substitui Indicator, ClassificationBadge ou Alert; não contém lógica de orçamento, período, hospedagem ou domínio. A composição e a ordem dos chips permanecem com o consumidor.
- **Legado:** o include Liquid `_includes/components/chip.html` e os estilos Jekyll em `assets/main.scss` permanecem inalterados enquanto houver consumidores Liquid. O componente Astro não importa nem consome arquivos gerados pelo build Jekyll.


### EmergencyContacts — contatos de emergência

- **Implementação Astro:** `apps/astro-preview/src/components/EmergencyContacts.astro`.
- **Estilos:** `EmergencyContacts.css`, importado pelo componente.
- **Responsabilidade:** apresentar contatos oficiais, canais de atendimento, notas e estado de verificação fornecidos pela composição de publicação.
- **Consumidor:** página Astro do Egito.
- **Contrato visual:** usa as famílias `.emergency-contacts*` e `.emergency-contact-card*`; não reutiliza os seletores legados `.emergency-grid` e `.emergency-contact*`.
- **Isolamento:** regras Liquid/Jekyll permanecem em `assets/main.scss`; não podem competir com o componente na folha global Astro.

### DailyTimeline — calendário diário do roteiro

- **Implementação Astro:** `apps/astro-preview/src/components/DailyTimeline/DailyTimeline.astro`.
- **Estilos:** `DailyTimeline.css`, importado pelo componente.
- **Responsabilidade:** apresentar dias em sequência, com marcador numerado, tipo de dia, título, data, resumo, pernoite, entradas editoriais e legenda logística.
- **API:** `days` recebe planos diários; `formatDate` e `transportModeLabel` são funções fornecidas pelo consumidor para manter formatação e vocabulário sob controle da página.
- **Consumidores:** páginas Astro do Egito e de Marrocos. O consumidor fornece os dados e adaptações de domínio; o componente não importa dados nem regras de viagem.
- **Semântica:** lista ordenada com rótulo acessível; datas usam `time` e `datetime`; o marcador numérico identifica o dia.
- **Responsividade:** trilha e cartões possuem regras locais com breakpoints em 720px e 520px.
- **Limites:** não substitui CircuitStages, que apresenta sequência geográfica de cidades-base e deslocamentos; não altera o modelo de DayPlan nem o conteúdo do calendário.


### IntercityRoute — breadcrumb de circuito

No cartão de item `kind="circuit"`, apresentar `VisitGroup.route_label` em uma linha de percurso própria, abaixo da descrição e separada por divisor sutil. O texto mantém a ordem canônica origem → paradas → destino. Omitir quando ausente; não reconstruir nem exibir em cidade-base.


### IntercityRoute — apresentação única

O componente oferece somente o carrossel horizontal navegável; não há prop `presentation` nem variante vertical/sequence. O breadcrumb do circuito é apresentado dentro do cartão do circuito, abaixo da descrição.

### CityBase — apresentação da cidade-base

- **Implementação Astro:** `apps/astro-preview/src/components/CityBase/CityBase.astro`.
- **Estilos:** `CityBase.css`, importado pelo próprio componente.
- **Responsabilidade:** apresentar um `VisitGroup(group_type=base)` dentro do painel de navegação de etapas, controlando a identidade da cidade-base e a ordem dos blocos editoriais locais.
- **Ordem obrigatória:** cabeçalho da base; introdução `CityEditorial` (“Sobre a Cidade”); atrações e experiências; bate-voltas e excursões; gastronomia; restaurantes; bairros e regiões; hospedagem; transporte local.
- **API:** recebe a cidade-base e as fichas editoriais já alocadas, regiões, excursões e os registros necessários à composição de `EditorialSections`. Não consulta fontes nem resolve relações por título.
- **Semântica:** `about` é a apresentação curta da cidade; `profile` descreve o papel da base e a organização da estadia; não são intercambiáveis. Transporte local é apresentado no final, mesmo quando sua informação canônica está em `CityEditorial.sections.local_transport`.
- **Limites:** não decide a sequência global das etapas, não apresenta conteúdo de circuito e não altera dados, estados de recomendação ou reservas. O componente de navegação externo mantém a ordem geográfica de cidades-base e circuitos.
- **Responsividade:** composição vertical com espaçamento por tokens semânticos; estilos permanecem locais ao componente.

### ItineraryCircuitPresentation — conteúdo do circuito itinerante

- **Implementação Astro:** `apps/astro-preview/src/components/ItineraryCircuitPresentation/ItineraryCircuitPresentation.astro`.
- **Estilos:** `ItineraryCircuitPresentation.css`, importado pelo próprio componente.
- **Responsabilidade:** apresentar a sequência geográfica e as paradas de um `VisitGroup(group_type=itinerary_circuit)` abaixo do `ItineraryCircuitHeader`. O cabeçalho permanece separado e é o único responsável pela identidade, descrição e percurso resumido do agrupamento.
- **API:** recebe os Places ordenados do circuito, IDs de Places que pertencem a cidades-base, fichas editoriais já alocadas ao circuito e os registros necessários à renderização de `EditorialSections`.
- **Alocação:** Places que também pertencem a cidades-base são exibidos apenas como extremos na trilha; os demais são apresentados como paradas. Fichas editoriais são associadas às paradas por `subject_refs` tipado de Place, sem associação por título ou heurística visual.
- **Limites:** não cria cidade-base, não presume ausência de pernoite, não inventa logística nem renderiza comparativo de transporte sem dados operacionais associados. A sequência apresentada respeita a ordem recebida do modelo canônico.
- **Responsividade:** trilha e lista de paradas reorganizam-se em coluna em telas estreitas. A folha CSS é local ao componente; não adicionar estilos desta família à página nem ao CSS global.
