# Avaliação de Biblioteca Reutilizável de Componentes Visuais

**Issue:** [#229 — Avalia uma biblioteca reutilizável de componentes visuais](https://github.com/eduardofsamaral/trip-planner/issues/229)  
**Base de análise:** `main`, após a integração da PR #255.  
**Status:** avaliação concluída; evolução da biblioteca interna autorizada pela Issue #257. Distribuição externa permanece fora do escopo.  
**Data:** 18/12/2026

## 1. Decisão arquitetural

A direção recomendada é manter, por enquanto, os contratos visuais e os tokens no repositório do Planejador de Viagens, com fronteiras explícitas entre:

1. **Tokens:** valores e papéis visuais; não carregam estrutura ou lógica de componente.
2. **Tema:** fornece os valores dos papéis semânticos; identidade Atlas não deve ser requisito do componente.
3. **Componente visual:** define apresentação, API, estados e acessibilidade sem interpretar regras de viagem.
4. **Componente de domínio:** interpreta dados e regras do produto e compõe componentes visuais.
5. **Padrão de composição:** descreve uma organização recorrente sem exigir extração de código.

A existência de um componente visual reutilizável dentro do Atlas não significa que ele já seja distribuível fora dele. Os includes atuais usam Liquid/Jekyll, classes CSS globais e, em alguns casos, convenções e assets locais. A extração exigirá uma camada de integração/adaptação para a tecnologia do segundo consumidor ou a escolha explícita de uma tecnologia compartilhada.

**Decisão:** organizar e evoluir uma biblioteca interna neste repositório, com implementação incremental e fronteiras explícitas. Não criar pacote, registry ou repositório independente nesta etapa.

## 2. Inventário e classificação

A classificação abaixo considera a implementação e o catálogo atuais. “Candidato” indica potencial para estudo, não aprovação automática para extração.

| Elemento | Natureza | Implementação/referência atual | Dependências e limites | Avaliação |
|---|---|---|---|---|
| Indicator | Componente visual | `_includes/components/indicator.html` | Liquid; classes `.atlas-indicator*`; tokens DS; ícone opcional via URL; sem lógica de viagem | **Implementado na biblioteca interna**. Contrato exclusivo para informação estruturada; sem variante Chip. |
| Chip | Componente visual | `_includes/components/chip.html` | Liquid; classes `.atlas-chip*`; tokens DS; ícone e nota opcionais; sem lógica de domínio | **Implementado na biblioteca interna**. Composto por FoodCard, RestaurantCard e StayCard, preservando modificadores específicos de cada domínio. |
| Alert / caution | Componente visual com conteúdo de estado | Classes de alerta/caution nos includes de domínio | Tokens de estado; severidade e texto fornecidos pelo domínio; alertas decisórios devem permanecer visíveis | **Candidato condicionado**. Separar apresentação da decisão de severidade e nunca esconder informação essencial. |
| InfoSection | Componente visual de composição | `_includes/trip/info-section.html` | Liquid; slots de conteúdo HTML; ícone local; opções de tag e layout | **Candidato condicionado**. API atual permite classes arbitrárias e tag configurável; precisa de contrato mais restrito e semântica explícita. |
| HighlightCard | Contrato visual editorial | Implementado em `_includes/trip/experience-card.html` | Mídia, prioridade editorial, dados de atrações e composição específica | **Não extrair como está**. A ficha é visualmente reutilizável, mas contém contrato editorial e dados do domínio. Separar casca visual só se um segundo caso real justificar. |
| CardListItem | Contrato visual editorial | Implementação atual em `_includes/trip/food-card.html` | Alimentos, alergênicos, fontes, imagens e conteúdo gastronômico | **Não extrair como está**. A semelhança com cards não elimina regras alimentares. |
| Grids | Padrões de composição | Regras SCSS locais em vários contextos | Geometria, breakpoints e quantidade de colunas dependem do conteúdo | **Padrão, não componente genérico por padrão**. Documentar composição; tokenizar apenas intenções recorrentes. |
| Tabs | Primitiva visual/funcional | `_includes/components/tabs.html` + JavaScript | Liquid; convenção de IDs; atributos ARIA; script de ativação e painéis mantidos pelo chamador | **Candidato condicionado**. Exige contrato completo de teclado, foco, seleção, painel e fallback sem JS. |
| ChapterHeader | Componente de domínio/composição | `_includes/components/chapter-header.html` | Variantes de capítulo de cidade e visita; vocabulário e hierarquia do roteiro | **Não extrair como genérico**. Separar uma primitiva de heading só se houver necessidade comprovada. |
| TripFacts | Componente de domínio | `_includes/trip/trip-facts.html` | Seis fatos de viagem, ordem semântica e ícones específicos | **Excluir da generalização visual genérica**. Permanece no domínio e compõe TripFact para fatos não financeiros e FinancialIndicator para orçamento. |
| Cards de restaurante, hospedagem, região, visita, mapa e gastronomia | Componentes de domínio | `_includes/trip/*-card.html` | Regras, dados e semântica específicos de viagem | **Excluir da generalização nesta etapa**. Compartilhar apresentação não justifica compartilhar domínio. |

### 2.1 Priorização sugerida

1. **Indicator:** primeiro contrato para eventual prova de conceito.
2. **Chip:** segundo candidato, após definir diferença funcional em relação a Indicator.
3. **Alert:** candidato posterior, após estabilizar o modelo de severidade e mensagens.
4. **InfoSection e Tabs:** manter como candidatos condicionados a testes de semântica, interação e API.
5. **Cards especializados, TripFacts e ChapterHeader:** permanecer no produto.

## 3. Contratos mínimos dos candidatos

Esta seção estabelece o que deve ser documentado antes de qualquer extração. Não altera a API Liquid atual.

### 3.1 Indicator

- **Propósito:** apresentar um dado curto e identificável, com rótulo, valor e nota opcional; ícone decorativo opcional.
- **Dados conceituais:** `label` obrigatório; `value` obrigatório; `note` opcional; `icon` opcional; variante limitada e documentada.
- **Estrutura:** conteúdo textual como unidade principal; ícone decorativo complementar. A ordem visual não deve prejudicar a ordem de leitura.
- **Semântica:** não representa automaticamente estado, alerta, prioridade, confirmação ou ação. O consumidor fornece conteúdo já interpretado.
- **Acessibilidade:** texto compreensível sem ícone; ícone decorativo ignorado por tecnologia assistiva; evitar agrupamento ARIA redundante quando o contexto já nomeia o conteúdo.
- **Responsividade:** rótulos e valores longos quebram sem clipping; variantes compactas não podem ocultar conteúdo.
- **Tokens:** cores de texto/superfície/borda, tipografia, espaçamento, raio e foco quando interativo. Não deve conter cores Atlas.
- **Não usar para:** ações, status complexos, alertas decisórios ou conteúdo editorial extenso.

### 3.2 Chip

- **Propósito:** apresentar metadado curto, categoria ou atributo compacto.
- **Dados conceituais:** texto; categoria/variante semântica apenas quando houver taxonomia definida; estado interativo somente se for controle real.
- **Semântica:** texto estático não deve receber papel de botão. Se selecionável, usar controle nativo com estado acessível.
- **Acessibilidade:** significado não depende apenas da cor; quebra de texto e zoom não podem ocultar conteúdo.
- **Não usar para:** substituir indicadores estruturados, alertas ou mensagens longas.

### 3.3 Alert

- **Propósito:** comunicar uma condição que exige atenção, com severidade e mensagem textual.
- **Dados conceituais:** mensagem obrigatória; severidade tipada e limitada; título opcional; ação opcional somente quando houver destino/ação real.
- **Semântica:** escolher `role="status"` ou `role="alert"` conforme urgência e comportamento, não apenas pela cor. Não usar live region indiscriminadamente.
- **Acessibilidade:** severidade expressa em texto ou rótulo; contraste de texto e elementos gráficos; ordem de leitura e foco preservados.
- **Não usar para:** prioridade editorial, evidência da fonte ou estado de reserva sem contrato próprio.

### 3.4 InfoSection

- **Propósito:** agrupar conteúdo relacionado sob um título e, opcionalmente, ícone contextual.
- **Dados conceituais:** título; conteúdo/slot; nível de heading definido pelo contexto semântico; layout apenas entre opções justificadas.
- **Semântica:** não escolher heading por aparência; o consumidor informa a hierarquia correta. Conteúdo do slot permanece responsabilidade do chamador.
- **Acessibilidade:** heading associado ao conteúdo; ícone decorativo oculto; ordem de leitura preservada.
- **Limite:** não transformar qualquer bloco em seção nem aceitar classes arbitrárias como API pública.

### 3.5 Tabs

- **Propósito:** alternar entre painéis relacionados quando a navegação por abas for apropriada.
- **Dados conceituais:** coleção de tabs com IDs estáveis, rótulos e painéis associados; seleção controlada; estado inicial definido.
- **Comportamento obrigatório:** teclado conforme padrão ARIA de tabs (setas, Home/End quando aplicável), foco e seleção coerentes, associação tab/panel, orientação e ativação documentadas.
- **Fallback:** sem JavaScript, conteúdo essencial permanece acessível e a interface não apresenta controles inoperantes.
- **Decisão:** não extrair antes de testes automatizados e manuais de teclado e leitor de tela.

## 4. Separação entre tokens, tema e componentes

O sistema atual já possui uma base útil: `--ds-primitive-*`, `--ds-semantic-*` e `--theme-*`. O consumidor externo deve depender apenas dos papéis semânticos publicados, nunca dos primitivos ou dos valores Atlas.

| Camada | Responsabilidade | Regra para eventual biblioteca |
|---|---|---|
| Primitivos | Valores-base | Pertencem à implementação do tema/design system; não são API de componente. |
| Semânticos | Papéis como texto, superfície, borda, espaço, tipografia, foco e estado | Contrato público consumido pelos componentes. |
| Tema | Mapeia papéis semânticos para identidade do produto | O projeto consumidor fornece tema próprio; componente não seleciona tema por nome. |
| Componente | Estrutura, apresentação e comportamento | Consome tokens semânticos; não contém paleta, fonte ou identidade de marca. |
| Domínio/conteúdo | Significado, regras, dados e mensagens | Permanece no produto consumidor e alimenta os componentes visuais. |

### 4.1 Interoperabilidade DTCG

A especificação DTCG 2025.10 deve ser avaliada como formato de intercâmbio e geração, não como exigência de reescrever imediatamente o CSS.

Antes de adotar exportação:
- mapear tokens primitivos e semânticos para grupos e tipos DTCG;
- definir como aliases/referências entre tokens são representados;
- documentar temas como conjuntos de valores por modo/contexto;
- preservar metadados de descrição, finalidade e status;
- gerar CSS custom properties a partir da fonte de verdade, evitando manter duas fontes editáveis;
- testar round-trip ou validação de schema no pipeline.

Não declarar conformidade DTCG apenas por adotar nomes semelhantes. A adoção deve ser validada contra o schema e a especificação da versão escolhida.

### 4.2 Dependências que impedem portabilidade imediata

- Includes Liquid e convenções Jekyll.
- Classes globais prefixadas `atlas-`.
- Caminhos e filtros de assets via `relative_url`.
- Tokens atualmente definidos no `assets/main.scss` do site.
- JavaScript que localiza controles por atributos `data-*` e IDs definidos pelo chamador.
- Alguns contratos de conteúdo e exemplos acoplados às Skills do Planejador.

Essas dependências não são defeitos no contexto atual; apenas significam que os componentes ainda não são um pacote independente. Uma extração poderá manter o contrato visual e criar adaptadores por tecnologia, sem obrigar todos os consumidores a compartilhar Liquid ou a mesma árvore DOM.

## 5. Acessibilidade, testes e maturidade

### 5.1 Portão de qualidade por componente

Antes de classificar um componente como estável, exigir:
- contrato e exemplos documentados;
- testes unitários/estruturais para API, variantes e estados;
- testes de renderização e responsividade em navegador;
- teclado e foco para qualquer interação;
- verificação de contraste dos pares reais de texto/fundo e elementos gráficos relevantes;
- validação manual com leitor de tela quando a semântica/interação justificar;
- zoom/reflow, conteúdo longo, fallback e ausência de dependências externas;
- registro de limitações e compatibilidade.

Testes estáticos não substituem inspeção visual ou validação manual de acessibilidade.

### 5.2 Estados de maturidade

| Estado | Significado | Critério de avanço |
|---|---|---|
| Experimental | Exploração sem contrato estabilizado | API e propósito definidos; riscos conhecidos. |
| Em validação | Contrato documentado e implementação usada em cenário real | Testes automatizados, responsividade e acessibilidade em avaliação. |
| Estável | Aprovado para consumo por outros projetos | Todos os portões de qualidade cumpridos; compatibilidade e versionamento definidos. |
| Descontinuado | Não recomendado para novos usos | Alternativa e prazo/plano de remoção documentados. |

O estado é atribuído por componente, não à biblioteca inteira. Um componente pode permanecer experimental mesmo que outros estejam estáveis.

## 6. Estratégias de distribuição e manutenção

| Estratégia | Vantagens | Custos/riscos | Quando escolher |
|---|---|---|---|
| Mesmo repositório, fronteiras claras | Menor custo inicial; evolução e testes no mesmo fluxo | Consumidores externos não recebem distribuição independente | **Escolha atual** para a biblioteca interna do Planejador de Viagens. |
| Cópia controlada ou subtree | Integração simples; consumidor controla atualização | Divergência e sincronização manual | Protótipo pequeno ou consumidor com ciclo próprio, se a manutenção for documentada. |
| Pacote versionado | Versionamento, changelog e dependências explícitas | Pipeline, compatibilidade, release e suporte; tecnologia compartilhada necessária | Quando houver dois ou mais consumidores reais e API estável. |
| Repositório independente | Governança e ciclo de release próprios | Mais infraestrutura, permissões, CI, documentação e coordenação | Apenas se a autonomia de manutenção justificar o custo além de um pacote. |

### 6.1 Critério objetivo de extração

A evolução interna não depende de um segundo consumidor. Para organizar e estabilizar componentes neste repositório, exigir:
1. Responsabilidade visual ou de domínio claramente definida.
2. Contrato, API, estados e limites documentados.
3. Separação entre tokens, tema, componente visual, componente de domínio e padrão de composição.
4. Uso demonstrável em um contexto real do próprio Planejador de Viagens.
5. Testes estruturais/funcionais e validação de acessibilidade e responsividade proporcionais ao componente.
6. Documentação e exemplos coerentes com a implementação.

A extração para distribuição externa é uma decisão separada. Pacote, registry ou repositório independente exigem avaliação de consumidores reais, tecnologia de integração, versionamento, compatibilidade, governança e custo de manutenção.

## 7. Prova de conceito futura

**Gatilho:** prioridade e necessidade identificadas no próprio produto; não é necessário segundo consumidor.

**Escopo inicial:** consolidar Indicator e Chip como componentes visuais independentes; em seguida avaliar Alert, InfoSection e Tabs. Componentes de domínio devem compor esses contratos sem transferir regras próprias para a camada visual.

**Plano:**
1. Formalizar contratos, APIs, tokens e responsabilidades.
2. Implementar/migrar um componente por vez, preservando os consumidores e dados existentes.
3. Migrar componentes de domínio para os visuais compartilhados quando houver correspondência semântica real.
4. Adicionar testes de contrato e regressão.
5. Validar responsividade, teclado, foco, contraste e renderização no navegador conforme aplicável.
6. Atualizar Catálogo e Skills junto da implementação.
7. Avaliar distribuição externa somente se surgir necessidade concreta.

## 8. Próximos passos e limites desta issue

- [x] Classificar os componentes e padrões iniciais.
- [x] Identificar dependências de domínio, tema, tokens e tecnologia.
- [x] Definir contratos mínimos para candidatos prioritários.
- [x] Definir critérios de acessibilidade, testes e maturidade.
- [x] Comparar estratégias de distribuição e manutenção.
- [x] Definir critério objetivo de extração e prova de conceito futura.
- [ ] Consolidar a biblioteca interna: acompanhada pela Issue #257.
- [ ] Avaliar distribuição externa: decisão futura, independente da evolução interna.

A evolução estrutural interna está autorizada e será conduzida incrementalmente pela Issue #257, preservando componentes de domínio e a arquitetura aprovada do Design System.

## 9. Referências

- [DTCG — Design Tokens Format Module, 2025.10](https://www.designtokens.org/tr/2025.10/)
- [Adobe Spectrum — Design Tokens](https://spectrum.adobe.com/page/design-tokens/)
- [USWDS — Documentation](https://designsystem.digital.gov/documentation/)
- [USWDS — Accessibility](https://designsystem.digital.gov/documentation/accessibility/)
- [USWDS — Component Lifecycle](https://designsystem.digital.gov/components/lifecycle/)
- [USWDS — Contribute](https://designsystem.digital.gov/about/contribute/)

---

**Histórico**
- **1.1 — 18/12/2026:** remove segundo consumidor como pré-requisito para evolução interna; separa biblioteca interna de distribuição externa e registra a Issue #257 como execução incremental.
- **1.0 — 18/12/2026:** inventário inicial, classificação, contratos mínimos, arquitetura de tokens/tema, maturidade, validação, distribuição e critério de extração para a Issue #229.
