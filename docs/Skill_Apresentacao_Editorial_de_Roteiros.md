---
layout: page
title: "Skill — Apresentação Editorial de Roteiros"
permalink: /metodo/apresentacao-editorial/
---

# Skill — Apresentação Editorial de Roteiros

**Versão:** 6.34

## Diretriz de migração para a publicação estruturada

A arquitetura-alvo de Astro usa o Publication Plan validado como autoridade de seleção, ordem, visibilidade e cobertura. O caminho de build não lê Markdown para decidir o que publicar. Esta regra prevalece sobre instruções históricas desta Skill que descrevem Jekyll/Liquid, front matter legado ou marcadores PUBLIC/INTERNAL.

Durante a migração:
- o Markdown legado permanece preservado como fonte histórica/de planejamento e evidência de proveniência;
- os localizadores do Markdown servem apenas para rastrear e comparar conteúdo, nunca para selecionar ou renderizar unidades;
- fatos e relações vão para registros canônicos; fichas ricas permanecem tipadas por família; narrativa genuína vai para blocos narrativos estruturados;
- o Publication Plan declara cada unidade pública, interna, pendente ou explicitamente excluída;
- nenhuma unidade pública pendente pode desaparecer silenciosamente; ela mantém a publicação em estado parcial;
- o renderer consome o modelo de publicação e os contratos semânticos, sem interpretar headings, classes, HTML, Liquid ou texto livre;
- os marcadores existentes continuam intactos enquanto o Jekyll publicado depender deles. Não removê-los durante a migração do conteúdo.

As seções desta Skill que descrevem includes, Liquid, HTML híbrido e marcadores são regras de manutenção do site legado, não a arquitetura-alvo. Em caso de conflito, prevalecem o Contrato Editorial atualizado e a [ADR de Publicação Estruturada](./ADR_Publicacao_Estruturada_Independente_do_Markdown.md).

## Abertura Astro: fonte canônica e prevenção de conteúdo hardcoded

Na publicação Astro, título, subtítulo e síntese da abertura pertencem ao `TripManifest`, não ao arquivo de página, ao Markdown legado nem a um cast local criado no consumidor. A fonte canônica é `data/trips/<slug>/manifest.yaml`; os campos são `title`, `subtitle` e `summary`, conforme `packages/domain/schemas/trip-manifest.schema.json` e a interface `TripManifest` em `packages/domain/src/semantic-validation.ts`.

Fluxo obrigatório:
1. Declarar ou revisar `title`, `subtitle` e `summary` no manifesto estruturado da viagem. `subtitle` e `summary` são opcionais no schema; se a abertura exigir um deles, preencher a fonte canônica, não criar fallback editorial hardcoded.
2. O `loadTripDataset` valida o manifesto; `composePublicationDocument` projeta os campos em `document.trip`. O loader da viagem deve preservar esse fluxo e não ler `trips/*.md` para obter conteúdo da abertura.
3. A página Astro consome diretamente `trip.title`, `trip.subtitle` e `trip.summary`. Não duplicar a redação em JSX/HTML, constantes locais, props default ou componentes específicos do destino.
4. O Markdown legado pode continuar contendo conteúdo equivalente enquanto o site legado depender dele, mas não é a fonte do renderer Astro. Registrar a distinção na PR e evitar sincronização manual como mecanismo de publicação.
5. Ao migrar ou alterar a abertura, verificar Egito e Marrocos como casos de paridade, sem inferir que um deles define exceção para os demais roteiros.

Critérios de revisão e teste:
- confirmar que o manifesto contém os campos editoriais usados e passa pelo schema vigente;
- confirmar que `TripManifest` e `PublicationDocument.trip` tipam os campos sem casts ad hoc;
- confirmar que a página não contém a redação do resumo/subtítulo e lê os campos projetados;
- testar o conteúdo renderizado para os dois roteiros, incluindo ausência de campo opcional quando aplicável;
- falhar a validação quando uma abertura Astro reintroduzir texto editorial duplicado fora do manifesto;
- não alterar o schema para tornar obrigatórios campos que o domínio mantém opcionais, nem inventar um segundo registro editorial para substituir o manifesto.

Qualquer mudança no contrato de propriedade desses campos deve atualizar, na mesma PR, schema, tipos, composição, loaders, páginas, testes e esta Skill. A alteração de redação isolada atualiza o manifesto e os testes de conteúdo; não exige mudança de schema.

## Política de imagens por contexto editorial

A galeria de abertura, os cards de percurso/deslocamento e as fichas de atrações cumprem funções distintas e devem usar conjuntos de imagens próprios.

- **Critério obrigatório de atrativo turístico:** toda imagem publicada deve apresentar um atrativo turístico real e identificável, ou uma experiência/paisagem que seja, por si, parte relevante da visita. Priorizar monumentos, arquitetura emblemática, sítios históricos, paisagens naturais marcantes, mercados tradicionais, manifestações culturais e experiências reconhecíveis do destino. A imagem precisa despertar interesse e comunicar por que aquele lugar merece ser visitado; não basta ser apenas uma fotografia diferente, bonita, documental ou geograficamente relacionada à cidade.
- **Galeria de abertura:** apresenta a identidade e a variedade da viagem com imagens de atrativos e experiências representativos; não deve ser reutilizada nos cards das cidades-base ou circuitos.
- **Percurso e etapas:** cada cidade-base ou circuito itinerante deve ter imagem própria, escolhida por seu apelo turístico e por representar um atrativo, paisagem ou experiência característica daquele agrupamento. Não repetir a mesma imagem entre agrupamentos diferentes. Evitar cenas genéricas de ruas, fachadas sem relevância, áreas portuárias/industriais ou vistas sem elemento de interesse claro, salvo quando forem atrações ou experiências intencionais do roteiro.
- **Atrações:** usar imagens específicas da atração, que mostrem o elemento que justifica a visita, distintas da galeria de abertura e das imagens-resumo das etapas.
- **Deslocamentos:** quando houver imagem associada a um trecho ou etapa, priorizar uma paisagem, marco ou experiência visualmente marcante do trajeto. Fotografias do meio de transporte só devem ser usadas quando o próprio transporte for parte relevante da experiência; não usar fotografia genérica da cidade ou infraestrutura sem apelo turístico.
- **Sem imagem adequada:** omitir a imagem ou manter o fallback visual previsto pelo componente; não reutilizar outra fotografia apenas para preencher o espaço.
- **Dados e proveniência:** registrar cada arquivo como `MediaAsset` e cada aplicação contextual como `MediaUsage`, com sujeito tipado, texto alternativo, crédito, licença e origem verificáveis. Não duplicar o arquivo sob outro ID para contornar a regra de não reutilização.

A validação deve comparar os ativos efetivamente renderizados: imagens da galeria não podem aparecer no percurso; imagens de etapas devem ser distintas entre si e das imagens das atrações; imagens de deslocamento devem ter pertinência visual para o trecho representado. A regra vale para os 16 roteiros, não apenas para os pilotos.

## Contrato universal — aplicação obrigatória em todos os roteiros

A sequência visual de referência e a fronteira de implementação da nova aplicação estão consolidadas no [Contrato do Template Editorial Compartilhado — Astro](./Contrato_Template_Editorial_Astro.md). As instruções históricas desta Skill que descrevem includes e componentes Liquid aplicam-se exclusivamente à manutenção do site legado; não autorizam sua reutilização, adaptação ou encapsulamento no Astro.

O [Contrato Editorial dos Roteiros](./Contrato_Editorial_Roteiros.md) é a autoridade normativa para arquitetura da informação, semântica, nomenclatura, ordem e alocação do conteúdo. Esta Skill não cria uma estrutura concorrente: transforma o contrato em requisitos de publicação e apresentação. As regras se aplicam aos 16 roteiros existentes e a qualquer novo roteiro, independentemente de destino, maturidade ou complexidade.

Antes de publicar, migrar ou revisar um roteiro:
- classificar unidades editoriais como obrigatórias (função), condicionais, específicas do destino ou internas;
- distinguir cidade-base, circuito itinerante, agrupamento regional, destino com pernoite independente, bate-volta e parada de passagem;
- A navegação por abas de agrupamentos deve incluir cidades-base e circuitos itinerantes quando ambos existirem no roteiro. A aba do circuito mantém identidade própria (percurso, etapas, paradas, transporte e duração), não recebe semântica de cidade-base e não cria hospedagem ou pernoite para paradas intermediárias.
- aplicar os títulos canônicos e a ordem funcional definidos no Contrato; não copiar integralmente a estrutura do Egito ou de Marrocos;
- localizar conteúdo conforme seu alcance operacional: local, agrupamento ou transversal;
- manter cada informação em um local primário e permitir apenas sínteses/referências cruzadas com função distinta;
- omitir blocos condicionais sem conteúdo relevante, sem placeholders ou headings vazios;
- preservar lacunas de evidência como pendências, sem inferir que ausência de informação significa ausência de risco;
- separar conteúdo público de inventários, históricos e metadados editoriais internos.

A arquitetura de primeiro nível está definida no Contrato do Template Editorial Compartilhado — Astro e registrada na issue #441. Os contratos internos de cidade-base, circuito e agrupamento regional continuam definidos na seção 3.5 do Contrato Editorial. Em divergência entre exemplo histórico desta Skill e regra normativa dos contratos, prevalece a fonte responsável por cada camada. Toda exceção estrutural deve ser justificada no inventário conteúdo → apresentação e validada antes da migração.

Os testes devem derivar do Contrato e cobrir fixtures sintéticas de diferentes tipos de agrupamento, conteúdo condicional ausente, pesquisa incompleta e comparações transversais. Não considerar suficiente validar apenas os headings atuais de Egito e Marrocos. Conferir também DOM publicado, semântica, componentes, tokens, acessibilidade e responsividade.

## Comparativos de deslocamentos entre cidades-base

Na seção Execução → Transportes, apresentar cada ligação entre cidades-base em um grupo vertical independente, na sequência geográfica do roteiro. Não distribuir os trechos lado a lado em colunas: a leitura deve avançar cidade após cidade, mantendo o contexto do trecho visível e evitando comprimir títulos e justificativas.

Dentro de cada grupo, apresentar as opções em carrossel horizontal. A ordenação canônica já comunica a hierarquia: a opção preferencial vem primeiro e conserva o destaque de superfície; alternativas e condições vêm depois. Não criar controles ou rótulos redundantes de “comparação” para compensar a ordenação. O carrossel deve permitir rolagem por gesto/trackpad e teclado, manter foco visível, usar alinhamento/snap previsível e deixar parte do próximo cartão perceptível quando houver espaço, sem esconder conteúdo essencial. Em mobile, preservar cartões legíveis e rolagem horizontal; não converter a coleção em coluna vertical.

A ordem dos grupos e das opções deve vir dos dados canônicos, nunca ser inferida no renderer. Não alterar recomendações, estados, evidências, custos ou reservas como efeito da mudança de apresentação. A tabela comparativa de transporte local permanece com seu contrato próprio; esta regra aplica-se aos comparativos interurbanos em Execução.

## Cards comparativos de bairros e hospedagem no Astro

Os cards de bairros/regiões e propriedades de hospedagem compartilham a base visual `ComparisonCard`, sem compartilhar semântica de domínio.

- `RegionCard` mantém o papel territorial, a área, o perfil, o acesso, a conveniência e as limitações.
- `StayCard` mantém a propriedade, a localização, a prioridade de pesquisa, a adequação e os detalhes de preço/condições.
- A base visual fornece mídia, superfície, dimensões, hierarquia externa e slots. Não interpreta estados, não cria conteúdo e não ordena registros.
- Cada domínio mantém componente e CSS semânticos próprios. `RegionSection` e `StaySection` controlam suas respectivas coleções.
- A coleção de hospedagens por cidade-base usa carrossel horizontal com comportamento de navegação equivalente ao de regiões, mantendo controles acessíveis quando houver conteúdo fora da área visível e cartões legíveis em desktop e mobile.
- A ordenação e os estados permanecem determinados pelos dados canônicos. A mudança de apresentação não autoriza alterar recomendação, cotação, disponibilidade, elegibilidade ou reserva.
- Validar dimensões compartilhadas, conteúdo integral, disclosure, teclado, acessibilidade e ausência de overflow nos dois domínios.

## Princípio transversal: apresentação antes de extensão textual

A página pública deve priorizar **compreensão rápida, hierarquia visual e informação acionável**. O documento-fonte continua completo; a publicação seleciona e organiza o que ajuda o viajante a entender, decidir e executar o roteiro.

- Preferir indicadores, cards de domínio, comparativos, listas curtas, mapas e sínteses visuais quando esses formatos comunicarem melhor a informação do que parágrafos longos.
- Cada bloco público deve responder a uma finalidade clara. Começar pelo dado ou conclusão útil; deixar explicações, justificativas e contexto complementar em notas breves, sem repetir informações já mostradas em indicadores, cards, mapas ou seções próximas.
- Não publicar por padrão inventários de pesquisa, histórico de alterações, longas premissas administrativas, transcrições de fontes, memória de cotações, cálculos intermediários ou explicações metodológicas. Preservá-los integralmente no Markdown-fonte, fora dos blocos públicos, salvo quando um detalhe específico for necessário para uma decisão ou ação do viajante.
- Manter na página pública os dados operacionais indispensáveis: valores e inclusões relevantes, duração, horários, condições, limitações, documentos, alertas de segurança/saúde/acessibilidade, restrições e pendências que possam alterar custo, viabilidade ou execução. Concisão não autoriza ocultar riscos, ressalvas ou condições decisórias.
- Para informação extensa mas necessária, apresentar primeiro uma síntese escaneável e usar estrutura progressiva já suportada pelo projeto (seções temáticas, tabelas compactas, cards ou disclosures acessíveis). Não criar um bloco longo apenas para preservar a forma original do Markdown.
- Não transformar cada frase em card nem fragmentar contexto que dependa de leitura contínua. Usar narrativa curta quando houver encadeamento, justificativa ou trade-off que não possa ser representado adequadamente por indicadores.
- Evitar redundância entre resumo, indicadores, comparativos, fichas de atrações, painéis por cidade-base, orçamento e preparação. Escolher um local principal para cada informação e usar referência cruzada quando necessário.
- Preservar fatos, fontes, datas de consulta, valores, moedas, incertezas e estados na fonte. A publicação pode resumir a apresentação, mas não alterar significado, precisão, escopo ou grau de confiança.
- A ausência de dado não deve ser preenchida com texto genérico: omitir o componente sem utilidade ou exibir estado explícito como “A cotar”, “A confirmar” ou “Não encontrado”, conforme a evidência.
- A revisão editorial deve avaliar densidade e escaneabilidade em desktop e mobile: localizar rapidamente custos, etapas, comparações, decisões e alertas; eliminar prosa extensa que apenas repita conteúdo; confirmar que a síntese não suprimiu informação necessária à viagem.


## Pré-validação editorial obrigatória antes de publicar ou migrar

Esta etapa é um gate de qualidade, não uma recomendação opcional. Deve ser concluída antes de abrir a PR de implementação. A existência de uma regra nesta Skill ou de um componente no repositório não prova que o roteiro os esteja utilizando corretamente.

### 1. Ordem e arquitetura da informação

Usar a progressão editorial comum como referência, adaptando-a apenas quando a função do conteúdo justificar:

1. Abertura: título, subtítulo lido de TripManifest.subtitle e descrição/síntese lida de TripManifest.summary (sem hardcode na página Astro), quatro chips e galeria, nessa ordem; incluir sinalização compacta de visto quando houver dado estruturado confiável.
2. Percurso e mapa: visão geográfica panorâmica e sequência dos destinos.
3. Deslocamentos entre etapas: ligações entre cidades-base, circuitos e regiões, apresentadas imediatamente após o mapa e antes do detalhamento das etapas.
4. Etapas da viagem: cidades-base, circuitos itinerantes e regiões, na ordem real do percurso.
5. Comparativo sazonal: comparação e justificativa quando houver análise relevante, imediatamente após as etapas e antes da execução.
6. Informações transversais: requisitos e decisões comuns que não pertençam a uma seção operacional específica.
7. Execução detalhada: roteiro diário seguido da seção operacional de Transportes, com voos internacionais, deslocamentos entre cidades-base, excursões/deslocamentos especiais e contratação/reconfirmação.
8. Orçamento detalhado.
9. Preparação e informações práticas: Visto → Cultura, etiqueta e segurança → Contatos úteis e emergência.
10. Fontes e pendências.

A seção “Deslocamentos entre etapas” é parte fixa da arquitetura quando houver ligações interurbanas relevantes: vem logo após “Percurso e mapa” e antes de “Etapas da viagem”. Não a relegar a Informações transversais nem a colocá-la dentro de uma etapa local. A seção pode ser omitida apenas quando não houver deslocamento interurbano pertinente. Qualquer outra variação da ordem exige justificativa explícita no inventário conteúdo → apresentação e deve manter a mesma lógica entre roteiros comparáveis. Não deslocar atrações para depois de gastronomia: dentro de cada cidade-base, atrações e experiências vêm antes de gastronomia; bairros e hospedagem vêm depois de restaurantes; transporte local é sempre o último bloco local. O comparativo sazonal vem depois das cidades-base e antes da execução. A execução apresenta o roteiro diário e, em seguida, a seção operacional de Transportes. Em Preparação, a ordem é Visto, Cultura, etiqueta e segurança, e Contatos úteis e emergência por último.

Antes da edição, produzir uma matriz de ordem com: seção, posição atual, posição esperada, ação (manter/mover/condensar/retirar da publicação) e justificativa. A PR deve registrar a ordem final e os desvios aceitos.

### 2. Fonte única e controle de redundância

Manter um mapa de informação → local principal de apresentação. Cada fato deve ter um único local primário na página. Repetição só é permitida quando a segunda ocorrência tiver função diferente e agregar contexto indispensável; nesse caso, usar referência cruzada ou síntese, não reproduzir o mesmo texto.

Verificar especialmente:
- duração, dias, noites, número de viajantes, bases e origem/retorno: painel de informações essenciais; não repetir no orçamento ou em introduções locais sem necessidade operacional;
- orçamento: estado resumido no indicador essencial e detalhamento financeiro em uma única seção; não repetir “A recalcular”, a faixa histórica ou a mesma ressalva em comparativo sazonal, texto introdutório e painel;
- época: decisão e alternativa no comparativo sazonal; não duplicar a mesma análise em premissas ou resumo;
- sequência geográfica: mapa/rota; não reescrever a sequência inteira em vários parágrafos, tabelas e cronogramas;
- atrações, restaurantes e hospedagens: ficha principal no agrupamento correto; outras seções devem referenciar, não copiar a ficha.

Se o dado estiver desatualizado, histórico ou pendente, preservar o estado explícito no local primário e acrescentar uma segunda ressalva apenas se houver risco real de interpretação equivocada.

### 3. Contrato obrigatório dos indicadores

- Usar components/indicator.html exclusivamente para informação estruturada dos cards de domínio, como atrações, visitas e outros contextos que adotem explicitamente esse contrato. Não o usar como componente universal de toda informação numérica.
- TripFacts é um componente de domínio e compõe dois componentes semânticos distintos: trip/trip-fact.html para fatos gerais da viagem e trip/financial-indicator.html para o orçamento global. O orçamento não é uma variante de Indicator, mas também não recebe destaque visual exclusivo: compartilha com TripFact superfície, borda, tipografia, peso, espaçamento e alinhamento. Escopo e ressalvas são comunicados pelo conteúdo, não por tamanho de fonte ou fundo diferente.
- BudgetCategory (trip/budget-category.html) é o componente visual para a decomposição de custos. Não reutilizar FinancialIndicator para categorias nem Indicator para o total financeiro.
- Cada componente é responsável por separar rótulo, valor e nota, posicionar o ícone e aplicar seu contrato visual por tokens do Design System. Não inserir rótulo e valor em uma mesma string nem depender de espaços, entidades HTML ou quebras manuais.
- Grade, quantidade de colunas e comportamento responsivo pertencem ao componente/contêiner compartilhado do domínio. Não improvisar uma grade de indicadores com marcação inline.
- No preview baseado na arquitetura de domínio, o orçamento agregado deve vir de `TripBudgetSummary`, nunca de um `BudgetItem` ou de um valor copiado do Markdown legado. A composição de publicação resolve `included_item_refs` e `optional_item_refs`, calcula subtotais nativos por moeda e agrega as nove categorias na moeda-base usando somente taxas datadas sustentadas por `Evidence`; o renderer apenas apresenta os dados compostos e não seleciona IDs fixos, converte moedas nem refaz cálculos. Cada item mantém moeda, escopo, quantidade, certeza e evidências.
- Exibir subtotais separados por moeda quando houver dados suficientes. Só apresentar faixa consolidada na moeda-base quando `TripBudgetSummary.status` for `complete`, todas as categorias estiverem cobertas e cada conversão necessária tiver taxa datada sustentada por `Evidence`. Enquanto incompleto, mostrar “Não consolidado”, subtotais conhecidos e categorias pendentes; não estimar câmbio implicitamente.
- O chip de orçamento da abertura e a seção detalhada devem consumir o mesmo `TripBudgetSummary`. Custos opcionais não entram no subtotal principal nem no total-base.
- `TripBudgetSummary` é o componente do resumo financeiro: `apps/astro-preview/src/components/TripBudgetSummary/TripBudgetSummary.astro` + `TripBudgetSummary.css`. Recebe `TripBudgetSummary` e as somatórias por categoria já calculadas na moeda-base pela composição; apresenta o total global e as nove categorias canônicas, sem resolver referências, converter moedas nem recalcular valores.
- `Budget` é outro componente, reservado ao detalhamento de `BudgetItem` em seções específicas. Não repete o total global nem substitui as somatórias do resumo por cartões de itens individuais.
- Ambos são reutilizáveis entre roteiros, não dependem de seletores de destino e mantêm seus estilos no CSS próprio, sem CSS global.
- Não usar indicadores como cartões de categoria sem valor. Quando houver base defensável, o orçamento de planejamento pode e deve apresentar **estimativas modeladas por categoria**, mesmo sem cotações emitidas para datas específicas. Exibir faixas, identificar explicitamente “estimativa preliminar/de planejamento”, registrar data e premissas de referência e informar contingência e exclusões relevantes. Não apresentar estimativas como tarifas disponíveis, preços confirmados ou reservas. Para categorias sem base suficiente, usar “A cotar” ou “A confirmar” somente naquela categoria; não bloquear as demais estimativas nem substituir um orçamento parcialmente estimável por “A recalcular”. Se não houver dados suficientes para uma faixa global defensável, apresentar os valores conhecidos e identificar o que permanece sem estimativa, sem fabricar total.
- Não duplicar o mesmo estado em vários componentes. Escolher o local principal e deixar notas em outros lugares somente quando mudarem uma decisão ou ação.
- Em comparativos de transporte, custo, conforto, frequência e risco devem ser incorporados ao texto da própria alternativa, com rótulos claros e valores autossuficientes. Não usar chips, ícones ou uma linha paralela de indicadores para esses critérios. Manter a leitura fluida, separando os critérios por pontuação discreta; omitir os campos sem informação útil. Preferir “Confortável”, “Razoável”, “Desconfortável”, “Baixo risco” ou “Horários dependem das conexões”, evitando escalas vagas como “Alto”, “Médio” ou “Baixo”. As tags de recomendação das alternativas mantêm seu tratamento visual próprio.
- Os seis fatos gerais da viagem mantêm a ordem e os ícones semânticos mapeados por chave no include trip/trip-facts.html. As cinco chaves não financeiras usam TripFact; a chave budget usa FinancialIndicator. Os seis itens devem ter tratamento visual uniforme, inclusive superfície, borda, tipografia, peso, espaçamento e alinhamento. Validar no DOM e visualmente que cada imagem carrega, é visível e permanece alinhada ao conteúdo.
- As categorias do painel de orçamento devem usar o include compartilhado `trip/budget-category.html`, com ícone SVG local coerente com a natureza do custo, rótulo, valor e nota separados. Usar ícone de circuito/rota para circuito itinerante, ícone de excursão/localização para bate-volta, trem para transporte ferroviário, cama para hospedagem, talheres para alimentação, ingresso para atrações, escudo para seguro, documento para visto e telefone para conectividade. Não usar o mesmo ícone genérico de preço em todas as categorias. Ícones são decorativos (`alt=""`, `aria-hidden="true"`); o rótulo textual continua obrigatório.

## Hierarquia semântica dos títulos de seções transversais

- “Contratação e reconfirmação” é subseção operacional e usa `h4` quando subordinada ao bloco de transportes; manter o mesmo nível e tratamento nos roteiros comparáveis.
- “Orçamento” é seção transversal de primeiro nível e usa `h2` em todos os roteiros.
- “Comparativo sazonal”, quando inserido dentro de Orçamento, usa `h3`; nunca usar `h4` em um roteiro e `h3` em outro para a mesma função.
- A hierarquia semântica determina o estilo. Não compensar nível incorreto com CSS local, classe de tamanho ou texto em caixa alta. Validar a estrutura real de headings no HTML publicado, além da aparência lado a lado.

## Contrato estrutural de “Planejamento da viagem”

- Egito e Marrocos devem usar a mesma hierarquia e a mesma nomenclatura para as unidades editoriais equivalentes. A sequência-base é: H2 “Planejamento da viagem”; H3 “Roteiro diário de referência”; H4 “Linha do tempo diária”; H3 “Mapas”; H3 “Transportes”; H4 “Voos internacionais”; H4 “Deslocamentos entre cidades-base”; H4 “Excursões e deslocamentos especiais” somente quando houver conteúdo transversal pertinente; H4 “Contratação e reconfirmação”.
- Os títulos acima são rótulos editoriais estáveis. Não acrescentar numeração, duração, contagem de dias, qualificadores ou descrições ao texto do heading. Duração e escopo permanecem nos indicadores, no conteúdo introdutório ou no próprio componente.
- A seção “Planejamento da viagem” pode usar uma linha auxiliar com a classe `.trip-section-subtitle`; quando usada em roteiros comparáveis, manter o mesmo texto funcional e a mesma posição imediatamente após o H2. Não transformar a linha auxiliar em heading.
- Em “Transportes”, preservar a sequência canônica: introdução curta quando necessária; TransportSummary; H4 “Voos internacionais”; H4 “Deslocamentos entre cidades-base”; H4 “Excursões e deslocamentos especiais” apenas se necessário; H4 “Contratação e reconfirmação”. Não inserir heading entre o resumo do percurso e o grupo de voos.
- A numeração sequencial não deve ser embutida nos headings desta seção, nem depender de uma transformação posterior para desaparecer. A numeração dos dias pertence ao componente Linha do tempo diária, não ao título do componente.
- Validar em teste estrutural os textos e níveis exatos dos headings nos arquivos-fonte de Egito e Marrocos e no DOM publicado. A comparação deve falhar quando houver prefixo numérico, duração no título, mudança de nível, duplicação ou inversão da ordem canônica.

## Contrato dos deslocamentos entre cidades-base

Os cartões do percurso geográfico em **Percurso e mapa**, imediatamente após o mapa, identificam a sequência e o ritmo das bases e comunicam, de forma compacta, o esforço logístico dos deslocamentos. Este contrato orienta o componente Astro IntercityRoute; não rege a seção operacional Execução → Transportes, que possui contrato e implementação próprios na #516. Aplicar a regra universalmente, mas alterar a apresentação somente em roteiros migrados, durante sua migração correspondente.

- **Composição visual:** apresentar a sequência geográfica em cartões horizontais navegáveis por carrossel, com cabeçalho fotográfico uniforme (proporção aproximada 16:5), imagem pública licenciada, texto alternativo e crédito/link da fonte. Cada cartão de cidade-base mostra nome, número de noites e ícone; o deslocamento comum de chegada fica dentro do cartão de destino, com modalidade/serviço e duração sustentada em destaque. Circuitos itinerantes associados a RouteStage recebem cartão próprio entre as cidades-base, com imagem representativa, identificação do circuito, percurso, paradas e fatos logísticos sustentados; não duplicar a mesma travessia na cidade de destino. A ausência de imagem usa fallback visual neutro sem remover o cartão. Os controles do carrossel devem ser acessíveis por teclado e possuir nomes claros; o trilho deve permitir rolagem horizontal por toque, trackpad e teclado. A descrição narrativa da cidade pertence exclusivamente ao painel da cidade-base; nunca a repetir no cartão do percurso. A apresentação é exclusivamente o carrossel horizontal; não há variante vertical no componente Astro.
- **Prioridade informativa:** modalidade e operador/serviço identificado; duração; distância; condição operacional relevante. Modalidade e duração são primárias. Distância e alerta são secundários e opcionais.
- **Duração:** distinguir inequivocamente duração do trecho, duração porta a porta e duração estimada de um serviço com paradas intermediárias. Para a última, usar faixa mínima/máxima rotulada “com paradas”; não a apresentar como tempo de condução nem como duração porta a porta se os componentes de acesso/espera não estiverem discriminados. Paradas devem ser estruturadas no TransportLeg e sustentadas por Evidence. Distinguir inequivocamente duração do trecho e duração porta a porta. Preferir porta a porta somente quando o cálculo incluir acesso ao ponto de partida, espera, conexões e deslocamento até a hospedagem. Não chamar de porta a porta um cálculo parcial. Quando ambas estiverem disponíveis, identificá-las separadamente e dar precedência visual à porta a porta; a duração isolada do trecho é secundária.
- **Distância:** apresentar somente quando houver fonte e critério comparável; sempre em quilômetros e com a natureza da medida identificada quando necessário (rodoviária, ferroviária, aérea, aquática, rota ou linha reta). Nunca comparar bases distintas sem critério equivalente nem usar distância como substituto de duração.
- **Operador e alertas:** exibir companhia/serviço somente quando identificado. Condições operacionais devem ser curtas, acionáveis e capazes de alterar planejamento ou execução (reserva antecipada, frequência limitada, conexão, transferência entre terminais/estações ou restrição relevante).
- **Evidência:** cada métrica, operador ou alerta apresentado deve manter Evidence rastreável, com fonte, data de observação e estado de validade/reconfirmação. A certeza do TransportLeg distingue fato, estimativa, sugestão e confirmação; não confundir sugestão ou recomendação com contratação, reserva ou disponibilidade confirmada.
- **Omissão:** campos opcionais sem evidência ou sem utilidade são omitidos. Não preencher lacunas para simetria visual, não inferir operadores, durações, distâncias ou alertas e não usar texto genérico como substituto.
- **Sequência e associação:** ordenar RouteStage por `sequence` e compor a sequência de VisitGroups a partir dos IDs explícitos de origem/destino. Quando uma localidade se repetir (por exemplo, retorno à cidade de chegada), preservar cada VisitGroup como etapa distinta e consumir cada grupo uma única vez. Associar TransportLeg somente por correspondência única dos mesmos IDs; nunca usar índices coincidentes de arrays. Se a associação for ausente ou ambígua, manter a sequência geográfica e omitir os detalhes do trecho.
- **Estado e proveniência na interface:** modalidade e certeza estruturadas podem ser apresentadas como referência do planejamento; operador, durações, distância e alertas exigem Evidence resolvida e publicável. Evidence em `needs_reconfirmation` deve deixar a reconfirmação explícita. Duração legada só aparece com `duration_scope`; sem escopo, omitir. `RouteStage.notes` e `TransportLeg.notes` não são conteúdo de cartão.
- **Limites editoriais:** não incluir preço detalhado, horário específico de partida, endereço de hospedagem, explicação de atração ou instrução extensa. Esses dados permanecem nos seus contextos operacionais próprios.
- **Comparação:** IntercityRoute apresenta a sequência geográfica e uma modalidade de referência por trecho; não incorpora comparação de alternativas. Alternativas, tarifas e critérios comparáveis permanecem em Execução → Transportes (#516), usando `TransportComparison` (#513). Não criar uma segunda API/componente de comparação.
- **Responsabilidade:** RouteStage determina sequência e relação entre bases; TransportLeg fornece modalidade e fatos operacionais; Evidence sustenta fatos variáveis; composição resolve referências e dados derivados; componente apresenta sem inferir nem recalcular.

A aplicação imediata fica limitada aos roteiros já migrados. Não antecipar a migração nem alterar apresentação de roteiros legados; incorporar a regra durante a migração de cada roteiro.


### 4. Ordem dos indicadores por domínio

- Fatos gerais da viagem seguem a sequência semântica fixa do include trip/trip-facts.html: duração, hospedagem/noites, cidades-base, período, origem/retorno e orçamento. Os cinco primeiros são TripFact; orçamento é FinancialIndicator. Os componentes são semanticamente distintos, mas visualmente uniformes. Omitir campos sem dado útil sem reordenar os restantes.
- Indicadores de atrações seguem a ordem relativa: **Duração estimada → Funcionamento → Quando visitar → Ingresso/custo → Esforço físico**. Os quatro primeiros são opcionais conforme evidência; esforço físico é opcional e fica por último. Nunca ordenar por conveniência da chamada Liquid nem pela ordem casual dos parâmetros no Markdown.
- VisitCard não usa Indicator para duração ou modalidade. O cabeçalho apresenta chips nomeados de percurso, duração e modalidade de referência; o renderer controla sua ordem. Os campos são identificados por semântica, nunca por posição, e a modalidade recebe ícone próprio informado pelo domínio.
- Chips de gastronomia, etiquetas de prioridade e estados não são indicadores. Não os converter para o include de indicador quando o contrato de domínio determinar chips ou selos.

### 5. Critérios de conclusão e evidência

A validação deve incluir casos sintéticos que não reproduzam apenas os roteiros existentes: cidade-base sem circuito; cidade-base com bate-voltas; circuito itinerante; combinação de bases e circuito; agrupamento regional; ausência legítima de subseções condicionais; pesquisa incompleta; e comparação transversal. Os testes devem verificar regras do Contrato Editorial, headings e níveis no DOM, localização do conteúdo, ausência de seções vazias, componentes e tokens, acessibilidade e responsividade. Um teste que apenas confirma a estrutura atual dos pilotos não comprova generalização.

Antes de considerar a página migrada:
- conferir a ordem real das seções no HTML publicado, não apenas no Markdown;
- conferir a ordem e a estrutura de cada família de indicadores no DOM;
- confirmar que rótulo, valor, nota e ícone são elementos separados e acessíveis;
- procurar fatos repetidos entre visão geral, agrupamentos, comparativo, transportes, orçamento e preparação;
- verificar que a síntese pública não expõe metodologia, histórico, referências em bloco ou notas administrativas;
- confirmar que conteúdo, fontes, valores, incertezas, estados e decisões continuam preservados no Markdown-fonte;
- inspecionar desktop, tablet e mobile estreito, incluindo quebra de rótulos e associação entre indicador e valor.

A PR deve anexar a matriz de ordem e o mapa de redundância (podem estar no corpo da PR ou em artefato interno versionado, nunca na página turística), indicar quais verificações foram automatizadas e quais foram visuais e listar as exceções. Teste de presença de classes ou de compilação não substitui inspeção da apresentação renderizada.

## Comparativo sazonal — contrato de apresentação

- Usar o include compartilhado `trip/seasonal-comparison.html` para apresentar dois períodos em cards paralelos, mantendo os mesmos critérios e a mesma ordem em ambos.
- Usar exatamente o título de seção **“Comparativo sazonal”**, sem acrescentar no título a descrição “período principal x alternativo” nem repetir datas/janelas. A distinção entre período principal e alternativa, assim como as respectivas datas, deve aparecer nos cabeçalhos e rótulos dos próprios cards.
- O documento de viagem continua sendo a fonte de verdade dos textos, critérios, datas e decisão. O include controla apenas a estrutura comum dos dois cards e a conclusão.
- Cada critério deve ter ícone SVG local decorativo, cabeçalho, síntese e, quando acrescentar informação, um estado textual curto em tag acessível. Não repetir a conclusão da descrição em uma tag.
- Vocabulário visual das tags: `positive` para “Melhor” quando houver vantagem demonstrável; `alternative` para alternativa viável; `warning` com o texto exato “Reconfirmar” quando existir pendência operacional ou de cotação; `neutral` para estados informativos sem vantagem comparativa.
- Não exibir “Sem vantagem comprovada” como tag repetitiva. Quando essa ausência for relevante para a decisão (por exemplo, custo), registrá-la uma única vez na descrição ou na conclusão.
- O rótulo de orçamento deve ser neutro quanto ao tamanho/composição do grupo: usar **“Previsão de orçamento”**. O escopo (quantidade de pessoas, duração, noites e contingência) permanece na descrição; a natureza estimada não deve ser repetida na tag.
- “Reconfirmar” é o único texto da tag de atenção; não combinar com “estimativa”, “pendente” ou outra explicação. A descrição preserva o que precisa ser reconfirmado.
- Destacar com superfície positiva somente quando houver vantagem demonstrável naquele critério; não destacar empate, incerteza ou ausência de cotação. A cor nunca substitui o rótulo textual.
- Não inferir um vencedor geral pela quantidade de critérios destacados. Preservar a decisão sazonal já aprovada e indicar condições e incertezas.
- Em mobile, empilhar os cards mantendo a ordem dos critérios. Toda aparência deve consumir tokens do Design System; geometria responsiva pode permanecer no contrato do componente.

## 1. Princípio arquitetural: conteúdo e apresentação separados

O projeto separa responsabilidades em quatro camadas:

| Camada | Responsabilidade |
|---|---|
| Dados canônicos | Identidade, fatos, relações, decisões estruturáveis, estados e evidências |
| Conteúdo editorial | Fichas tipadas por família e narrativa contextual estruturada |
| Publication Plan | Seleção semântica, ordem, visibilidade, estado de migração e referências publicáveis |
| Renderer | Hierarquia visual, componentes, navegação, mapas e experiência responsiva |

O Markdown em `trips/*.md` permanece preservado durante a transição como fonte histórica/de planejamento e evidência de proveniência. Ele não é autoridade do build Astro nem controlador indireto da apresentação. Fatos migrados passam a ser governados pelos registros canônicos; fichas e narrativas publicadas passam a ser governadas pelos registros editoriais/narrativos e pelo Publication Plan.

O HTML/CSS não determina como os dados são escritos. A ordem dos títulos, listas, tabelas ou blocos do Markdown não obriga a página publicada a repetir a mesma organização visual.

### 1.1 Fonte única e transformação

- Cada roteiro mantém um único documento de planejamento em Markdown.
- Metadados editoriais necessários à publicação podem ser estruturados no front matter, desde que sejam dados específicos da viagem e não uma segunda versão do planejamento.
- O layout Jekyll e os includes compartilhados transformam esses dados em componentes HTML.
- Na arquitetura-alvo, a seleção pública é declarada pelo Publication Plan estruturado. Os marcadores `PUBLIC:START/END` e `INTERNAL:START/END` são mantidos somente para o site Jekyll legado até o corte autorizado; não podem controlar a composição Astro.
- Usar blocos públicos separados para visão geral, agrupamentos, planejamento operacional e preparação prática. Incluir o título de seção dentro do bloco correspondente; não criar blocos aninhados.
- Inventários editoriais, auditorias internas, matrizes de triagem e notas de implementação permanecem fora dos blocos públicos, salvo quando forem convertidos em informação útil ao viajante. Preservar esses dados na fonte Markdown, sem expô-los na página.
- O processamento de publicação pode transformar títulos, remover identificadores técnicos e reorganizar a apresentação sem modificar o arquivo Markdown original.
- Não manter arquivos HTML completos e independentes por viagem quando um layout e componentes compartilhados puderem produzir o mesmo resultado.
- Não duplicar manualmente no HTML textos, valores, noites ou decisões já registrados no Markdown. Quando a duplicação temporária for inevitável, documentar a origem e eliminar a duplicação na etapa seguinte da migração.
- O front matter editorial não é uma segunda fonte de verdade: deve conter apenas metadados de publicação, referências a conteúdo existente ou dados cuja manutenção editorial esteja explicitamente atribuída a ele.
- Campos que repetem fatos do roteiro (duração, noites, bases, orçamento, período e sequência) são dívida de sincronização enquanto não forem derivados ou validados automaticamente contra a fonte de planejamento. Não os tratar como confirmados apenas porque aparecem no front matter.

## 1.2 Contrato de entrada da publicação

O layout recebe três grupos de informação, que não devem ser confundidos:

| Grupo | Origem | Regra |
|---|---|---|
| Conteúdo narrativo publicado | Blocos delimitados por `PUBLIC:START` e `PUBLIC:END` no corpo do Markdown | É o conteúdo editorial selecionado. Deve preservar ressalvas, fontes e informações necessárias à execução. |
| Metadados de apresentação | Front matter editorial | Configuram título visível, resumo, estado exibido, galeria e textos de apoio. Não podem contradizer o corpo do roteiro. |
| Dados operacionais resumidos | Planejamento estruturado e/ou front matter legado | Duração, noites, bases, rota e orçamento precisam ter origem rastreável. Até existir derivação automática, devem ser tratados como campos duplicados sujeitos a conferência. |

### Campos editoriais e critérios

- `editorial_title`: título público, sem numeração interna.
- `editorial_summary`: resumo fiel ao percurso e às decisões vigentes; não introduz destinos nem transforma opções em decisões.
- `status_label` e `status`: estado explícito do planejamento. O rótulo visível deve corresponder ao estado real; nunca usar linguagem que sugira reserva sem confirmação.
- `gallery`: lista de imagens com `src`, `alt`, `caption`, `credit` e `source`. A origem deve permitir conferir autoria e licença; imagem sem validação não entra na galeria publicada.
- `facts`: indicadores curtos com `label`, `value` e, quando necessário, `note`. Cada valor deve ter correspondência identificável no planejamento e data/base de referência quando for variável.
- O resumo é renderizado por trip/trip-facts.html, composto por seis fatos na ordem fixa: duration, accommodation, base-cities, period, origin-return, budget. Cada fato declara chave estável; o ícone é resolvido pela chave, nunca pelo rótulo nem pela posição. Os cinco fatos não financeiros usam trip/trip-fact.html; o fato budget usa trip/financial-indicator.html. A grade é responsabilidade de TripFacts; não criar estilos locais. A nota geral do orçamento permanece fora da grade.
- `budget_note`: ressalva obrigatória quando o orçamento for estimado, histórico, incompleto ou ainda não reconciliado.
- `map`: descrição, sequência e geometria da rota. A sequência deve refletir somente o percurso representado; extensões opcionais devem ser diferenciadas e não incorporadas silenciosamente à rota principal.
- `bases`: cidades efetivamente usadas como base, com noites e função. Bate-voltas, paradas de passagem e excursões não são bases.

A ausência de um campo opcional deve resultar na omissão do componente correspondente, não em conteúdo inventado ou preenchimento genérico. Campos essenciais ausentes devem produzir fallback claro ou apontamento de validação, nunca inferência silenciosa.

### Limites de transformação

A camada de publicação pode:
- reorganizar seções e conteúdo selecionado para melhorar a leitura;
- transformar títulos numerados em títulos editoriais;
- ocultar deliberações internas que não pertençam aos blocos públicos;
- compor componentes visuais a partir de metadados estruturados;
- apresentar mapas, galeria, indicadores e navegação sem duplicar o texto-fonte.

A camada de publicação não pode:
- alterar fatos, custos, duração, noites, destinos ou decisões;
- converter alternativas, hipóteses ou extensões opcionais em percurso aprovado;
- remover alertas, ressalvas, condições de transporte, segurança ou documentos necessários;
- corrigir contradições por conta própria. Deve sinalizar a inconsistência para revisão do planejamento;
- usar valores antigos como atuais ou converter estimativas em preços confirmados.

### Responsabilidades de manutenção

- O autor do planejamento mantém fatos, decisões, custos e logística no documento-fonte.
- A camada editorial mantém a composição visual e os componentes.
- Quando um fato for repetido no front matter por limitação técnica, a alteração deve atualizar as duas ocorrências na mesma revisão e incluir conferência de consistência.
- A evolução desejada é reduzir duplicações: derivar indicadores e bases de dados estruturados do planejamento, em vez de manter cópias manuais independentes.
- Alterações de schema devem ser documentadas nesta Skill e aplicadas de modo compatível aos roteiros existentes antes de remover campos antigos.

### 1.2.2 Nomenclatura e ordem de subseções por tipo de entidade

A consistência editorial é obrigatória **entre entidades do mesmo tipo**, não pela imposição de um vocabulário único a todos os domínios. Cada tipo de card possui um contrato próprio de títulos e ordem, definido pela Skill especializada e resumido abaixo. Os títulos são identificadores editoriais estáveis: não criar sinônimos, combinar assuntos independentes em um título genérico ou renomear conforme a cidade. Blocos podem ser omitidos quando não houver conteúdo útil, mas a ordem relativa dos blocos presentes permanece fixa.

| Tipo de entidade | Subseções canônicas, na ordem |
|---|---|
| **FoodCard — prato/bebida** | Composição → Consumo e experiência → Onde encontrar |
| **RestaurantCard** | Oferta e menu → Preços → Funcionamento → Endereço e contato → Pagamento → Fontes e canais |
| **ExperienceCard — atração/experiência** | O que observar → Percurso e experiências → Acesso, ingressos e custo → Horário de funcionamento → Conforto e cuidados → Como encaixar no roteiro |
| **VisitCard — bate-volta/excursão** | Percurso, alternativas e condições |
| **StayCard — hospedagem** | Preço e datas → Quarto e privacidade; condições e pendências usam Alert |
| **VisaCard — entrada/visto** | Modalidade de entrada → Custo do visto → Validade do passaporte → Documentos de entrada |
| **RegionCard — bairro/região** | Acesso e posição no roteiro → Limitações e deslocamentos → Conveniência cotidiana |

Os contratos de dados continuam específicos dos componentes de domínio. `InfoSection` compartilha apenas a apresentação de título, ícone e conteúdo; não escolhe, traduz, infere ou altera os nomes das subseções. O Catálogo de Componentes registra o contrato visual, enquanto as Skills especializadas definem a semântica e os campos de cada tipo.

### 1.2.1 Variante de InfoSection por intenção editorial

- `variant="default"` é o padrão para subseções descritivas, factuais ou de referência: observação, percurso, acesso/ingressos, funcionamento, menu, preços, pagamento, contato, fontes, preço/datas e acomodação.
- `variant="highlight"` é reservado a uma orientação contextual que ajuda o leitor a decidir como procurar, combinar ou integrar uma visita. Aplicar em “Onde encontrar” de FoodCard e em “Como encaixar no roteiro” (ou título semanticamente equivalente) de ExperienceCard.
- O componente de domínio identifica a intenção e fornece a variante; InfoSection apenas apresenta a escolha. Não inferir destaque pela presença de palavras como “custo”, “alternativas”, “cuidados” ou “recomendação” sem avaliar o significado do bloco.
- Não usar `highlight` para riscos, restrições, alertas alimentares, impedimentos ou condições decisórias. Esses conteúdos usam Alert e permanecem visíveis fora de disclosures.
- Não destacar automaticamente contato, fontes, indicadores ou metadados compactos. Não aplicar a variante a VisitCard ou StayCard sem uma subseção de orientação contextual equivalente.

### 1.2.3 Comparativo transversal de ingressos e custos de visita

- Quando o roteiro tiver múltiplas atrações pagas e dados comparáveis, apresentar uma única tabela consolidada, agrupada por cidade/região.
- A tabela deve distinguir atração, valor por adulto, total para o grupo de viajantes, situação da tarifa (publicada, anunciada, estimada ou a confirmar) e observações relevantes.
- Subtotais podem ser apresentados por cidade/região e o total geral deve explicitar quais visitas inclui. Opcionais ficam separados e não entram automaticamente na cesta-base.
- Transporte, guia, barco, estacionamento, excursão e outros serviços devem permanecer separados dos ingressos, mesmo quando forem necessários para visitar a atração.
- Não duplicar os preços em cards/resumos por cidade nem nas fichas individuais. As fichas individuais mantêm condições de acesso, inclusões, horários, cuidados e link oficial; a tabela serve à comparação e ao orçamento.
- Aplicar a seção condicionalmente: não criar tabela vazia ou pouco útil quando houver poucas atrações pagas ou dados não comparáveis.
- Informar moeda, público tarifário, data de consulta e necessidade de reconfirmação.

### 1.3 Fichas de atrações: conteúdo Markdown e estrutura HTML híbrida

#### Síntese local e não duplicação de atrações

- Manter o heading canônico **“Atrações e experiências”** em cada cidade-base, circuito ou agrupamento em que essa seção faça parte da estrutura editorial, mesmo quando não houver texto introdutório ou lista-resumo. A ausência de síntese não autoriza remover, renomear ou rebaixar o heading.
- Não criar listas, inventários ou parágrafos introdutórios que apenas antecipem atrações já apresentadas em fichas individuais no mesmo agrupamento. Quando a ficha detalhada existe, ela é o local principal da informação; a síntese repetitiva deve ser removida da apresentação.
- A regra vale para todos os destinos e agrupamentos, não apenas para os roteiros-piloto. Antes de editar, comparar o conteúdo introdutório com todas as fichas da respectiva cidade/região e confirmar a equivalência semântica; não remover por simples semelhança de palavras.
- Não manter atrações ou experiências relevantes sem ficha própria como frases soltas, listas ou observações introdutórias. Desenvolver cada item que permaneça no roteiro — inclusive opções complementares, como uma visita adicional considerada para a cidade — em ficha própria, proporcional à sua prioridade e à evidência disponível, seguindo o contrato de atrações. A ficha deve concentrar descrição, experiência, acesso, custo, funcionamento, cuidados, integração ao roteiro e fontes, conforme aplicável.
- Quando faltarem dados para completar uma ficha, pesquisar e preencher o que tiver suporte; identificar explicitamente tarifas, horários ou condições ainda não confirmados, sem inventar informações. Se ainda não houver evidência suficiente para sustentar a inclusão, manter o item como pendência interna de pesquisa, fora da apresentação pública, em vez de preservá-lo como texto introdutório genérico.
- Não citar nem resumir bate-voltas em “Atrações e experiências”: eles possuem fichas próprias e já são apresentados na seção da respectiva cidade-base. Também não repetir ali logística de acesso ou condições que já estejam registradas na ficha do bate-volta ou na apresentação da cidade-base.
- Manter em texto corrido nessa seção apenas contexto de orientação que não represente uma atração/experiência individual e que não esteja coberto por outra unidade editorial; qualquer informação operacional deve permanecer no local primário correspondente.
- Não remover fichas individuais, seus detalhes, fontes, preços, horários, cuidados, prioridades ou condições de visita como consequência da limpeza da síntese. A alteração deve atingir somente o conteúdo redundante.
- Se uma atração for mencionada na síntese e também tiver ficha, manter a ficha como fonte principal. Se a menção introdutória acrescentar uma condição decisória ou operacional não presente na ficha, transferir apenas essa informação única para o local editorial apropriado antes de retirar a repetição.
- Validar no Markdown e no HTML publicado: heading canônico preservado; fichas individuais presentes; nenhuma lista-resumo duplicando as fichas; conteúdo complementar e operacional preservado. Registrar no inventário conteúdo → apresentação quais menções foram removidas, mantidas ou realocadas e por quê.

- A ficha completa permanece no corpo do arquivo `trips/*.md`, como fonte editorial legível. Não transferir descrições, prioridades, indicadores, créditos, detalhes ou fontes para front matter ou arquivos `_data`.
- Usar Markdown para texto corrido, listas, tabelas simples e ênfases sempre que isso não comprometer a composição visual.
- **HTML estrutural é permitido e recomendado** nos cards cuja identidade visual dependa de elementos específicos: cabeçalho com título e selo de prioridade; `figure` com imagem, legenda e crédito; blocos de indicadores com ícones; contêineres de seções temáticas; classes CSS e atributos de acessibilidade.
- Não converter automaticamente esses elementos em Markdown genérico. Uma tabela Markdown não substitui quatro indicadores visuais; um parágrafo com imagem não substitui uma figura com legenda; um título e uma citação não substituem cabeçalho e selo.
- O HTML no roteiro deve ser semântico, enxuto e restrito à estrutura necessária. O texto interno pode continuar em Markdown quando o Kramdown aceitar a combinação sem alterar a árvore do DOM. Usar `markdown="1"` nos contêineres apropriados, conforme o padrão já validado no projeto.
- Includes Liquid e CSS compartilhado devem cuidar de padrões realmente comuns, sem impor um template genérico que elimine diferenças editoriais legítimas entre atrações. Não encapsular o conteúdo em `capture` + `markdownify` quando isso destruir a estrutura interna ou seus atributos.
- O componente compartilhado não pode alterar, resumir ou omitir fatos, ressalvas, estimativas, fontes, créditos ou condições presentes na ficha.
- A migração é gradual: comparar a estrutura HTML gerada e a aparência com o card de referência, em desktop e mobile. Não migrar outros cards até a aprovação visual do piloto.
- Mudanças de apresentação devem preservar os elementos estruturais necessários; mudanças factuais e editoriais devem ser feitas no próprio roteiro. Não duplicar o mesmo dado em front matter e corpo do roteiro.
- O padrão é híbrido, não HTML para tudo nem Markdown puro obrigatório. A escolha deve preservar legibilidade da fonte, semântica, acessibilidade e fidelidade visual.


### 1.4 Imagem única nas fichas de atrações

- Cada ficha de atração deve apresentar **uma única imagem**. Não usar galerias, miniaturas, mosaicos ou imagens secundárias dentro do card.
- A imagem deve ser representativa do principal elemento descrito e ocupar a largura do card, seguindo o padrão visual validado no card do Planalto de Gizé.
- Quando a ficha abranger mais de um monumento ou área, escolher a imagem que melhor represente o eixo principal da visita. A legenda deve identificar com precisão o elemento efetivamente fotografado, sem sugerir que a fotografia mostra todo o conjunto.
- Manter a imagem em um único elemento semântico `figure`, com texto alternativo descritivo, legenda, autoria, licença e link para a página de origem.
- Não adicionar imagens apenas para representar todos os componentes do conjunto. A seleção editorial privilegia uma fotografia forte e informativa, não cobertura exaustiva.
- Se não houver imagem com origem, autoria e licença verificáveis, não substituir por fotografia sem autorização: manter o card sem imagem ou sinalizar a pendência para pesquisa.
- Esta regra se aplica às fichas de atrações no corpo de `trips/*.md`. **Não altera a galeria de abertura da página da viagem**, que continua sujeita às regras da seção 2.2.
- Ao migrar ou revisar cards existentes, preservar integralmente o conteúdo textual, prioridade, indicadores, seções temáticas e decisões do roteiro. A alteração de imagem não autoriza mudanças factuais.

### 1.5 Links oficiais de ação nas fichas de atração e restaurante

- A ficha de atração pode exibir um link de ação oficial opcional (`action_url` e `action_label`) junto ao resumo da visita. Usar rótulo explícito, como “Ingressos oficiais” ou “Visitação oficial”, conforme o destino real do link.
- O link deve apontar para o canal oficial da atração ou autoridade responsável. Não usar agregadores, blogs ou páginas de terceiros com rótulo de canal oficial.
- A ficha de restaurante pode distinguir `official_url`, `menu_url` e `booking_url`, exibindo somente os canais efetivamente verificados. Omitir campos sem fonte oficial confirmada.
- Links de ação complementam o conteúdo detalhado e não substituem fontes, condições, preços, datas de consulta ou avisos de reconfirmação.

### 1.6 Tabelas editoriais de ingressos e custos de visita

- Seções de ingressos devem funcionar como instrumentos de consulta e comparação, não como fichas de atração. Manter uma tabela única quando os itens puderem ser comparados diretamente.
- A tabela deve distinguir visualmente valores com referência publicada daqueles que ainda precisam ser reconfirmados. Não usar cor como único indicador: manter os rótulos textuais “Publicado” e “A reconfirmar”.
- Dar hierarquia clara ao preço por adulto, mantendo observações, condições, inclusões e cobranças adicionais legíveis e associadas à linha correta.
- Em telas estreitas, permitir rolagem horizontal contida na própria tabela, sem alargar a página inteira nem cortar silenciosamente colunas.
- Agrupar os avisos de orçamento em um bloco destacado, preservando o texto completo, a razão da pendência, os itens não incluídos e a condição necessária para fechar a cesta.
- Apresentar fontes oficiais em links descritivos, identificando a entidade ou o serviço responsável. Não remover URLs nem substituir fontes prioritárias por páginas agregadoras.
- A apresentação visual não valida tarifas. Preservar valores, datas de consulta, moeda, público tarifário, condições e ressalvas exatamente como registrados na fonte de planejamento.
- Não somar automaticamente valores publicados e pendentes, nem apresentar uma cesta parcial como total confirmado.
- A tabela e o aviso devem permanecer acessíveis sem depender de cor, ícones, hover ou JavaScript. Em desktop, priorizar leitura tabular; em celular, preservar todas as colunas por rolagem local.
- Aplicar classes específicas da seção, sem reutilizar classes de fichas de atrações nem alterar a galeria de abertura da viagem.


### 3.1 Contrato semântico dos títulos dos componentes

- O nível de heading de um componente depende do ponto em que ele é inserido; não escolher níveis apenas pela aparência visual.
- No roteiro-piloto do Egito, a linha do tempo diária fica sob o título H4 “Linha do tempo diária”. Portanto, cada título de dia usa H5. Não usar H3 dentro desse componente, pois isso sobe artificialmente na hierarquia e quebra a sequência do capítulo.
- Cards de atração e gastronomia inseridos sob subseções locais usam H5 para o título principal e H6 para detalhamentos internos. Não inserir H1–H4 dentro desses cards.
- O CSS deve estilizar as classes do componente e o nível semântico correspondente, sem depender de um título incorreto para obter tamanho ou peso visual.
- A validação deve inspecionar o HTML gerado pelo Jekyll e confirmar os níveis dos títulos, a quantidade de cards e a associação dos títulos aos componentes. A ordem textual dos nós deve preservar o intercalamento entre texto direto e elementos filhos.


### 3.2 Títulos de cards conforme o contexto

- Componentes que exibem títulos internos devem aceitar nível semântico configurável pelo contexto de inserção; o padrão é H5 quando o card está diretamente sob uma subseção H4.
- Quando houver um agrupamento regional ou uma subseção H5 (por exemplo, “Margem leste”, “Bairros e regiões” ou “Restaurantes”), os cards subordinados usam H6.
- Um card cujo título principal é H6 não deve criar novos títulos H6 concorrentes para seus detalhes. Os rótulos internos devem ser apresentados como texto forte/labels, sem inventar um nível H7.
- Quando o título do card for H6, os agrupamentos de detalhamento sem heading próprio devem usar contêiner neutro (`div`), não `section`. Reservar `section` para unidades temáticas com título H6 real; não criar seções sem nome acessível apenas para estilização.
- Os estilos devem depender de classes do componente, não de um nível de heading fixo.
- Agrupamentos regionais só devem ser criados quando melhorarem a leitura geográfica. Não duplicar uma excursão como atração local e como bate-volta: a ficha completa deve ficar na seção correspondente à sua função no roteiro.


### 3.3 Seção transversal de transportes e títulos dos cards

- O título da seção transversal deve ser apenas **“Transportes”** (H3), de forma padronizada entre todos os roteiros. Não usar títulos compostos como “Transportes internacionais e internos” nem criar uma subseção abrangente redundante como “Conexões internacionais e transporte intermunicipal”.
- A ordem visual é obrigatória e única em todos os roteiros: **(1) TransportSummary / Percurso principal; (2) H4 “Voos internacionais”; (3) H4 “Deslocamentos entre cidades-base”; (4) H4 “Excursões e deslocamentos especiais”, somente quando houver deslocamentos transversais que justifiquem esse grupo.** Não inverter os grupos nem inserir deslocamentos entre cidades-base antes dos voos internacionais. O título do grupo de voos deve ser exatamente **“Voos internacionais”**; não acrescentar qualificadores, numeração ou subtítulos equivalentes. Não criar heading intermediário para repetir o escopo.
- No Astro, a seção é composta por `TransportExecutionSection.astro` + CSS local; os voos usam `InternationalFlights.astro` + CSS próprio e grupos canônicos `TransportOptionGroup` (`kind=international_flight`, `direction=outbound|return`). Os includes Liquid e o front matter permanecem exclusivos do site legado; não podem ser lidos pelo renderer Astro.
- O componente organiza ida e volta em colunas responsivas, cada uma com origem/destino, alternativas e informações disponíveis. Uma alternativa pode exibir rota por aeroportos, duração aérea somada, título, explicação, etiqueta de decisão e variante visual. Rota e duração são opcionais: quando não houver pesquisa suficiente, apresentar critérios e ressalvas sem inventar escalas, horários ou tempos.
- Conteúdo específico de chegada (por exemplo, aeroportos alternativos, logística de chegada) deve ficar subordinado ao cartão de ida; margens e cuidados antes do embarque de retorno ficam subordinados ao cartão de volta. O componente aceita esses blocos como conteúdo opcional, sem mudar a estrutura principal.
- Preservar as diferenças de evidência entre viagens: rotas pesquisadas podem trazer aeroportos de conexão, tempos publicados, fontes e data de consulta; viagens ainda sem pesquisa de malha devem apresentar apenas critérios de contratação e pontos a verificar. Nunca copiar estimativas ou alternativas de um destino para outro.
- A comparação prática pode ser apresentada em destaque comum após as duas colunas. Fontes, regras de conexão, interpretação de tempos e tarifa permanecem junto à seção, fora do include quando forem conteúdo editorial extenso ou específico da viagem.
- Validar que Egito e Marrocos invocam o mesmo include, mantêm `international_flights` no front matter, não contêm cartões de voo duplicados inline e usam o heading exato “Voos internacionais”.
- A introdução, quando necessária, deve ser um único parágrafo curto que explique o escopo e as ressalvas operacionais pertinentes. Não repetir a mesma explicação em um rótulo “Escopo transversal” e em outro parágrafo. Informar que tempos, modalidades, horários e custos são referências ou pendências somente quando isso acrescentar contexto útil.
- A mobilidade urbana deve ficar nas fichas das respectivas cidades-base. Não repetir na seção transversal tabelas ou cartões de transporte local já apresentados nesses painéis. Exceções pontuais, como o acesso da cidade-base ao aeroporto de saída, podem ser mencionadas no contexto local correspondente ou no grupo intermunicipal quando forem essenciais à logística.
- Excursões de um dia e deslocamentos especiais devem permanecer no painel da cidade-base de origem quando forem parte da logística local dessa base; só devem ganhar grupo transversal quando conectarem bases ou exigirem planejamento independente.
- Cada card de trecho de transporte é subordinado ao respectivo grupo e, portanto, usa H5. Não usar H4 dentro desses cards.
- A validação do DOM deve confirmar que cada card tem exatamente um título H5 e não introduz heading de nível superior ao grupo; também deve impedir títulos redundantes para a seção transversal.
- O primeiro elemento visual após eventual introdução curta é o componente **TransportSummary** (“Percurso principal”). Ele é a síntese visual da rota, não um heading H4 nem um card detalhado de trecho; não recebe heading próprio. Em seguida vêm os grupos detalhados na ordem acima.
- `TransportSummary` deve ser um padrão único e reutilizável em todos os roteiros, implementado em `_includes/trip/transport-summary.html` e alimentado pelo objeto estruturado `transport_summary` no front matter de cada viagem. Não duplicar sua marcação HTML em cada arquivo de roteiro nem criar variações locais de estrutura ou CSS.
- Estrutura obrigatória: identificação curta do percurso; trecho internacional de ida com cidade e código IATA de origem/destino; sequência ordenada dos deslocamentos entre cidades-base, com ícone de modal, origem/destino e estado textual quando informado; trecho internacional de retorno com cidade e código IATA; nota contextual opcional para excursões ou extensões que não integram a rota principal.
- A origem e o retorno devem refletir a rota real da viagem. O padrão do projeto é Recife (REC), mas o componente deve consumir os dados do roteiro e não fixar aeroportos ou cidades de chegada/saída.
- Exibir apenas etapas existentes no planejamento. Não inventar conexões, modais, códigos IATA, horários, reservas ou estados. Diferenciar claramente modal preferencial, em avaliação e a confirmar; o resumo não pode transformar uma sugestão em decisão ou reserva.
- A sequência do resumo deve corresponder à ordem geográfica do roteiro e aos cartões detalhados abaixo. Excursões opcionais e extensões não devem ser inseridas na linha principal; podem ser mencionadas na nota contextual.
- O componente oferece visão sintética e não substitui os cards detalhados de voos e deslocamentos, que continuam responsáveis por alternativas, duração porta a porta, custos, riscos e recomendações.
- Usar os tokens do Design System para cores, tipografia, bordas, superfícies e espaçamento. Ícones são decorativos quando acompanhados de rótulos textuais; estados devem ser compreensíveis sem depender apenas de cor. Em mobile, preservar ordem, legibilidade e associação entre cada trecho e seu estado.
- O resumo visual da rota não deve criar headings artificiais. A validação deve verificar a presença única do componente em cada seção “Transportes”, a sequência Recife/partida → etapas → retorno/Recife quando aplicável, os códigos e rótulos acessíveis, e a ausência de duplicação da marcação inline nos arquivos de roteiro.

## 2. Hierarquia editorial da página individual

A página publicada deve apresentar primeiro a viagem como experiência e depois as informações práticas. A arquitetura e os componentes são globais: todos os roteiros usam o mesmo sistema de hierarquia, tipografia, cartões, indicadores, navegação e densidade. Diferenças de destino justificam conteúdo e variantes semânticas, não uma estrutura visual independente.

Progressão editorial recomendada: abertura e síntese; comparativo sazonal quando aplicável; mapa e rota; agrupamentos de visita; execução e custos quando pesquisados; preparação prática. Não transformar essa progressão em uma lista obrigatória de seções. Cada seção só aparece quando acrescenta informação relevante ao viajante. Ausência de conteúdo não deve ser preenchida com explicações genéricas, metodologia ou listas de pendências extensas.

Não exibir o identificador numérico da viagem como parte do título ou da abertura. O identificador permanece nos metadados, nomes de arquivos e mecanismos internos.

### 2.1 Título e resumo

- O título visível deve identificar o destino de forma direta, sem prefixos como “Viagem 5”. Quando o destino for suficiente, usar apenas seu nome como título principal (por exemplo, “Egito”).
- O subtítulo deve aparecer em linha própria e complementar o título com uma frase curta que comunique o eixo/experiência da viagem (por exemplo, “Entre as pirâmides e o Vale do Nilo”).
- Título e subtítulo devem ter estilos tipográficos claramente diferentes para estabelecer hierarquia sem competição: o título é o foco dominante, em Manrope e corpo significativamente maior; o subtítulo usa fonte sem serifa, corpo menor, peso médio e cor mais suave. O subtítulo não deve se aproximar do título em tamanho, peso ou contraste.
- Não fundir título e subtítulo em uma única frase ou campo visual. O título identifica o destino; o subtítulo apresenta o conceito da viagem. O resumo descritivo, quando houver, fica em terceiro nível, menor e mais discreto que o subtítulo.
- O resumo descritivo, quando necessário, permanece como um terceiro nível, em corpo menor, explicando percurso e caráter da viagem sem repetir literalmente o subtítulo.
- O resumo deve refletir a rota vigente e distinguir claramente extensões opcionais de etapas principais. Não inventar decisões, destinos, atrações ou experiências.
- Resumo executivo e ficha de decisão **não são componentes obrigatórios** da visão geral. Só devem existir quando houver uma necessidade decisória real que não seja atendida pelos indicadores, pelo mapa, pelo comparativo sazonal ou pelo conteúdo dos agrupamentos. Não criar nem replicar essa seção automaticamente entre roteiros.
- Antes de incluir qualquer síntese, verificar se cada informação já está apresentada em outro componente. Duração, noites, cidades-base, período, origem/retorno e orçamento pertencem aos indicadores da viagem; sequência geográfica e relação entre destinos pertencem ao mapa da rota; experiências e atrações pertencem às fichas dos respectivos agrupamentos.
- Não criar na visão geral blocos narrativos de “Resumo executivo”, “Atratividade e experiências prioritárias” ou “Viabilidade, rota e duração” quando eles apenas reescreverem informações já disponíveis nos indicadores, mapa ou cartas do percurso. Remover duplicações em vez de produzir uma segunda explicação.
- Atrações e experiências devem ser apresentadas nas fichas de domínio correspondentes, associadas à cidade-base, circuito itinerante ou etapa geográfica correta. Não manter uma lista transversal na visão geral como substituto ou repetição dessas fichas.
- O comparativo sazonal pode permanecer na visão geral quando houver duas janelas reais e relevantes para a decisão. Deve acrescentar uma comparação que não esteja contida nos indicadores, ser compacto e distinguir período principal, alternativa, vantagens, limitações e recomendação. Se não houver dados suficientes ou alternativa real, omitir.
- Uma síntese decisória excepcional deve acrescentar somente o que não está registrado em outro lugar: trade-offs específicos, condições que podem alterar a escolha e ações necessárias antes de avançar. Não repetir premissas administrativas, indicadores, itinerário, lista de atrações ou orçamento detalhado.
- Usar dados já sustentados no roteiro; não inventar orçamento, vantagem sazonal, reserva, disponibilidade ou confirmação. Se o orçamento estiver suspenso ou desatualizado, manter essa condição no indicador e nos detalhes operacionais pertinentes, sem criar uma seção redundante apenas para repeti-la.
- A visão geral deve funcionar como orientação de leitura, não como relatório paralelo do roteiro. Na dúvida, priorizar os componentes específicos e omitir a síntese.
- A visão geral não exige um H2 próprio em todos os roteiros. Manter esse heading somente quando houver um conjunto real de conteúdo de orientação/decisão; se houver apenas uma frase de período, integrá-la à abertura sem criar uma seção isolada.
- Não criar o subtítulo “Decidir se vale a pena” como contêiner genérico. Quando houver conteúdo decisório válido, usar headings diretamente nomeados pela função (por exemplo, “Resumo executivo e ficha de decisão”, “Época recomendada e comparativo sazonal” e “Viabilidade, rota e duração”), todos no mesmo nível hierárquico abaixo da visão geral.
- A navegação de agrupamentos deve ter um heading próprio quando necessário, com nomenclatura consistente e semanticamente fiel: “Cidades-base” quando a rota principal tiver apenas cidades-base; “Cidades-base e circuito” quando combinar cidades-base e circuito itinerante. Não usar “Roteiro por cidade-base” como variante concorrente. Não impor a expressão “e circuito” quando não houver circuito, nem acrescentar heading apenas para simetria.
- Região, países e estado podem aparecer como metadados discretos, sem competir com o título.
- O estado deve ser explícito em um único selo independente. Aplicar ao próprio selo o tratamento visual destacado do antigo contêiner “Status do roteiro” (fundo azul-claro, borda fina, borda esquerda de destaque e cantos arredondados). O texto “Status do roteiro” e o valor devem ficar juntos no mesmo elemento; não aninhar uma tag em outro contêiner nem duplicar o rótulo. Pesquisa ou planejamento não pode parecer reserva confirmada.

### 2.2 Galeria de abertura

- Integrar as imagens à abertura, sem criar uma seção redundante chamada “Apresentação visual”.
- Cada imagem deve ter texto alternativo descritivo, legenda útil e crédito/licença com link para a origem. Não criar seção agregada de créditos ao final do roteiro quando a atribuição já estiver junto de cada imagem.
- **Relevância contextual é requisito de aprovação, não preferência estética.** A fotografia precisa comunicar um lugar, atração, paisagem ou atividade reconhecível que pertença à rota-base vigente. Ser uma fotografia bonita do país ou da região não basta.
- A correspondência entre imagem e destino deve ser específica e verificável: conferir o que aparece de fato na fotografia, a localização/identificação do local e a relação com o roteiro. Não atribuir a uma cidade, monumento ou região uma imagem apenas porque o arquivo foi encontrado por uma busca com esse nome.
- Para cada destino, priorizar marcos visuais distintivos e ambientes que ajudem a diferenciá-lo dos demais. Evitar fotografias intercambiáveis de medinas, montanhas, praias, desertos, edifícios ou ruas sem identificação contextual suficiente.
- A galeria deve contar a história geográfica da viagem: distribuir as imagens entre destinos e experiências relevantes da rota-base, em vez de concentrar todas em paisagens genéricas ou em um único tipo de atração. A imagem protagonista deve sintetizar o diferencial do percurso; as complementares devem acrescentar contexto distinto.
- Em roteiros maduros com material visual validado, a galeria de abertura deve conter **exatamente cinco imagens**: uma protagonista e quatro complementares, cobrindo destinos, paisagens e experiências efetivamente presentes na rota-base. Cada item exige `src`, `alt`, `caption`, `credit` e `source` verificáveis.
- Se não houver cinco imagens com relevância contextual e licença verificáveis, não preencher a galeria com imagens genéricas ou repetidas: registrar a pendência e manter apenas as imagens validadas até resolver a seleção.
- Não repetir imagem, enquadramento ou assunto apenas para preencher espaços; imagens diferentes devem acrescentar informação visual diferente.
- Antes de aprovar a galeria, fazer uma revisão de correspondência imagem–destino: (1) o assunto é identificável? (2) o local pertence à rota-base? (3) a legenda descreve exatamente o que aparece? (4) a seleção diferencia os destinos e comunica o caráter da viagem? (5) autoria, origem e licença foram verificadas?
- A galeria deve ser gerada pelo layout a partir de dados estruturados; não inserir estruturas HTML completas de galeria no Markdown.
- Se não houver imagens contextualmente adequadas e validadas, omitir a galeria ou usar fallback neutro, sem fotografia genérica enganosa.


### 2.2.1 Capa do catálogo de viagens

A capa do card do catálogo é uma imagem editorial independente da galeria de abertura. Sua função é comunicar rapidamente a identidade da viagem em um espaço horizontal pequeno; não precisa representar todos os destinos nem substituir a apresentação visual completa do roteiro.

**Regra central de relevância:** a fotografia deve representar um destino, uma atração, uma paisagem ou uma experiência que esteja efetivamente incluída na rota-base vigente. A associação deve ser verificável no documento da viagem. Uma fotografia bonita do país, mas sem ligação reconhecível com o percurso, não é suficiente.

**Hierarquia de seleção, em ordem obrigatória:**
1. Atração emblemática que esteja incluída na rota-base e seja central para a viagem.
2. Paisagem ou experiência distintiva efetivamente prevista no percurso.
3. Cidade-base relevante, desde que a imagem mostre um elemento reconhecível e coerente com a experiência planejada.
4. Composição que represente mais de um destino, somente quando continuar legível em tamanho reduzido e não parecer uma colagem genérica.
5. Imagem ampla do país ou região apenas como último recurso; evitar quando não comunicar o caráter específico do roteiro.

**Critérios de aprovação:**
- Fidelidade ao roteiro tem precedência sobre beleza ou popularidade da fotografia. Não usar como capa um destino que esteja apenas em alternativa, extensão não aprovada ou possibilidade futura.
- A imagem deve ter identidade visual reconhecível, assunto principal claro e boa leitura no recorte horizontal do card.
- Preferir fotografia nítida, resolução suficiente para telas de alta densidade e composição que tolere recortes responsivos sem eliminar o elemento que torna a imagem relevante.
- Evitar panoramas urbanos genéricos, imagens turísticas clichês sem ligação com a rota, imagens excessivamente fechadas sem contexto, baixa resolução, marca d'água, duplicatas e imagens promocionais sem licença clara.
- Em viagens multicidades ou multinacionais, escolher o elemento que melhor sintetize o diferencial do itinerário, não necessariamente a capital, o primeiro destino ou o país mais conhecido.
- Não escolher a capa apenas pela disponibilidade de licença: entre imagens igualmente relevantes, preferir a de melhor qualidade e atribuição mais clara. Se a licença não permitir reprodução, procurar alternativa; não flexibilizar direitos autorais.

**Fontes, direitos e metadados:**
- Priorizar páginas oficiais de destinos/atrações, acervos institucionais e repositórios com licença explícita, como Wikimedia Commons. Bancos de imagem só podem ser usados quando a licença permitir claramente a incorporação no site.
- Registrar autor/criador, página específica do arquivo, licença exata e texto alternativo que descreva o conteúdo visível. Não usar apenas a página inicial do repositório como fonte.
- O alt text descreve a imagem concreta, sem repetir palavras-chave, prometer experiências ou inferir fatos que a fotografia não comprova. A legenda/atribuição pode acrescentar contexto, mas não substitui o alt.
- Confirmar que a página de origem e a licença correspondem exatamente ao arquivo incorporado. Licenças ambíguas, múltiplas ou condicionais exigem conferência antes da publicação; não registrar uma licença genérica ou presumida.

**Imagem provisória:**
- É permitido usar uma capa provisória para eliminar a ausência visual do card, desde que ela já cumpra a regra central de relevância e tenha direitos, origem e atribuição verificados.
- Identificar a condição provisória de forma visível no catálogo e manter a origem/licença junto ao crédito. Não apresentar uma imagem provisória como curadoria final.
- Provisória significa pendente de refinamento editorial, não licença pendente, imagem não verificada ou fotografia sem relação com a viagem.
- Se nenhuma imagem adequada e licenciável estiver disponível, manter fallback neutro; nunca preencher o espaço com fotografia enganosa.

**Relação com a galeria de abertura:**
- A capa pode ser reutilizada na galeria apenas se cumprir função editorial própria e não gerar repetição desnecessária.
- A galeria deve ampliar o contexto, mostrando outros ambientes, destinos ou experiências relevantes; não deve ser uma sequência de cópias da mesma ideia visual.
- A capa não substitui a galeria nem obriga a galeria a repetir o mesmo assunto.

**Migração e preservação:**
- Auditar cada capa existente contra estes critérios; não presumir que uma capa atual é válida apenas por já estar publicada.
- Na migração, alterar somente imagem, alt text, crédito, origem, licença e metadados estritamente necessários. Preservar rota, cidades, noites, decisões, status e conteúdo do roteiro.
- Se a rota ainda estiver em avaliação, selecionar uma imagem que represente apenas a configuração-base atual e marcar a capa como provisória quando houver incerteza relevante.
- A prioridade de migração deve considerar primeiro roteiros sem capa, depois capas com baixa aderência ao roteiro e, por último, capas adequadas que apenas precisem de refinamento.

### 2.2.1 Ficha visual de decisão sazonal

Quando houver duas janelas principais plausíveis, apresentar um comparativo compacto e visual, preferencialmente em dois cards paralelos. Cada janela contém somente:
- nome da estação/período e meses de referência;
- até três vantagens concretas;
- até três desvantagens ou limitações concretas;
- indicação visual clara de janela recomendada ou alternativa.

Abaixo dos dois cards, uma conclusão de uma ou duas frases declara a recomendação e a condição que poderia tornar a alternativa preferível. Não incluir listas extensas de critérios, premissas gerais, riscos já apresentados em outro lugar, fontes em bloco ou orçamento detalhado. Não usar pontuação decorativa nem sugerir precisão inexistente. Se não houver duas janelas comparáveis com evidência suficiente, apresentar a melhor janela conhecida e registrar a lacuna de forma breve, sem fabricar um comparativo.

### 2.3 Painel de informações essenciais

Usar indicadores visuais para apresentar somente informações relevantes e sustentadas pelo roteiro, por exemplo:

- duração total porta a porta;
- número de noites;
- cidades-base principais;
- período ou janela de viagem;
- origem e retorno;
- estado do planejamento;
- orçamento de referência, com número de viajantes e ressalva de estimativa.

Diferenciar dias corridos, noites, dias de visita e dias de deslocamento. Não apresentar valores antigos como cotações atuais. Quando o orçamento estiver pendente de reconciliação, isso deve ser visível junto ao indicador.

Evitar listas longas em que todos os dados recebem o mesmo peso. Indicadores não são decoração: cada valor deve ser rastreável ao planejamento.

### 2.4 Mapa e cidades-base

- Incorporar o mapa diretamente na página quando a geografia ajudar a compreender a rota.
- Usar o título comum **“Mapa da rota”** em todos os roteiros. Não criar títulos locais como “As cidades-base no mapa” ou “Rota e agrupamentos”; adaptar somente a descrição e os dados do mapa.
- O mapa não deve ser apenas um link externo nem uma imagem estática quando houver suporte técnico para mapa interativo.
- Mostrar as cidades-base efetivas e a sequência geográfica da rota.
- Diferenciar bases principais, retornos operacionais e extensões opcionais.
- Não representar bate-voltas ou excursões como cidades-base.
- Associar o mapa à sequência geográfica das etapas, com noites e função exibidas nas cartas da rota. O resumo de bate-voltas aparece depois dessa sequência quando houver conteúdo relevante; não repetir a distribuição de noites em uma seção independente.
- Se o mapa interativo não carregar, manter uma alternativa textual legível com a sequência e as cidades.
- Não desenhar uma rota como confirmada quando o transporte ou o trecho ainda estiver em avaliação.

## 3. Organização do conteúdo publicado

### 3.0 Arquitetura editorial global por agrupamentos de visita

O padrão definido nesta Skill aplica-se a todos os roteiros e deve ser implementado por componentes compartilhados. Nenhum destino mantém uma arquitetura visual própria. Uma exceção só é válida quando melhora a compreensão de uma necessidade real do destino; deve ser documentada como variante reutilizável, não como estilo local isolado.

A redução de texto longo é requisito de qualidade. Preferir sínteses, indicadores, listas curtas, tabelas comparativas e componentes de domínio quando ajudam a decidir. Não repetir a mesma rota no mapa, em parágrafo, em tabela e no calendário sem que cada representação tenha função distinta. Não converter cada frase em card: a concisão deve preservar contexto e encadeamento necessários.

A unidade principal de navegação do roteiro é o **agrupamento de visita**. Cidade-base e circuito itinerante são tipos diferentes de agrupamento, apresentados no mesmo nível de navegação por tabs quando a rota-base possuir dois ou mais agrupamentos principais.

#### Tabs de primeiro nível

- Reunir as cidades-base turísticas e os circuitos itinerantes da rota-base em um único tablist, seguindo a ordem geográfica real da viagem.
- Cada tab abre um painel independente, com ID estável, título acessível e relação bidirecional entre acionador e painel.
- Usar o componente visual genérico `Tabs`; o domínio do roteiro define os rótulos, a ordem e o conteúdo dos painéis. Não criar uma implementação visual de tabs específica para cidade ou circuito.
- Não criar tabs aninhadas para atrações, gastronomia, hospedagem ou etapas internas. Essas categorias permanecem dentro do painel do agrupamento correspondente.
- Não incluir paradas de passagem, bate-voltas ou noites técnicas de conexão como tabs independentes apenas por serem localidades geográficas.
- Se houver apenas um agrupamento principal, apresentar seu conteúdo sem uma navegação de tabs artificial.
- A lista de tabs deve usar progressive enhancement: sem JavaScript, todos os painéis permanecem visíveis em sequência; com JavaScript, a navegação seleciona um painel por vez; na impressão, todos os painéis são expostos.
- Preservar navegação por teclado, foco visível, fragmentos/âncoras, correspondência biunívoca entre tabs e painéis e rótulos acessíveis. Links internos para conteúdo em painel inativo devem ativar o painel correspondente.
- A navegação deve continuar compreensível em telas estreitas, sem truncar rótulos nem depender de hover.

#### Cabeçalho compartilhado e dados específicos

### Subtítulo do cabeçalho de cidade-base e narrativa “Sobre a cidade”

O cabeçalho da cidade-base possui um campo próprio `VisitGroup.subtitle`, obrigatório e não vazio para toda cidade-base publicada. Esse texto é curto, complementar ao título e comunica o caráter/recorte turístico da base. Não é o resumo desenvolvido da cidade nem substitui `CityEditorial.about`.

`CityEditorial.about` permanece como conteúdo narrativo independente, em um único parágrafo, apresentado na seção “Sobre a cidade”. Não copiar o subtítulo para `about`, não derivar um campo do outro e não usar `VisitGroup.notes` como substituto. `notes` continua disponível para observações de outros tipos de VisitGroup e não deve ser renomeado ou descartado em circuitos, bate-voltas, conexões ou paradas.

A composição de publicação valida a presença de `subtitle` em todo `VisitGroup` com `group_type: base`, emitindo erro/issue de domínio quando ausente ou vazio. O componente compartilhado de cidade-base recebe o subtítulo como propriedade obrigatória e o renderiza no cabeçalho; páginas não devem introduzir fallback textual específico do destino. Egito e Marrocos usam o mesmo contrato. Circuitos itinerantes e agrupamentos regionais mantêm seus próprios campos e composição, sem receber semântica de cidade-base.

Critérios de validação:
- toda cidade-base publicada tem `subtitle` explícito e não vazio no dado canônico;
- `CityBase` recebe e apresenta `subtitle` sem cast ou fallback editorial local;
- `CityEditorial.about` continua presente e independente quando houver ficha de cidade;
- `notes` de agrupamentos não-base é preservado;
- testes verificam a estrutura compartilhada e a separação dos dois textos nos pilotos e em fixtures sintéticas.

Cidade-base e circuito itinerante compartilham a mesma identidade de capítulo: número/posição no percurso, título, descrição/função e um metadado de permanência ou percurso. O padrão de cabeçalho é visualmente semelhante, mas não exige os mesmos campos.

**Paridade visual obrigatória:** o cabeçalho do circuito usa a mesma escala tipográfica do título da cidade-base (token `heading-chapter`), o mesmo nível hierárquico, e dimensões/padding equivalentes. Não reduzir o título do circuito à escala de card ou subtítulo. A distinção entre tipos de visita deve ser cromática e semântica: cidade-base mantém a identidade verde; circuito itinerante recebe cor exclusiva própria, diferente também da identidade dos bate-voltas. A cor deve ter contraste suficiente para texto, metadados e rota, com tokens semânticos — nunca valores locais espalhados pelo componente. A estrutura e a informação continuam específicas de cada tipo.

- **Cidade-base:** o cabeçalho identifica a cidade, número de noites, função como base e chegada quando relevante. O perfil/iconografia continua associado à função da cidade no roteiro.
- **Circuito itinerante:** o cabeçalho identifica o nome do percurso, duração em dias e/ou noites (ou horas, quando for circuito de um dia), função na rota e síntese da sequência ou dos extremos do trajeto. Não exibir “cidade-base”, nem exigir ícone de perfil urbano. No Astro, consumir `VisitGroup.description`, `duration_label` e `route_label`; `notes` permanece operacional e não substitui a descrição pública.
- Não converter duração do circuito em noites de cidade-base. Distinguir noites no circuito, noites em bases e duração porta a porta da viagem.
- A apresentação compartilhada não significa conteúdo idêntico: cada painel seleciona apenas subseções adequadas à sua natureza e à maturidade da pesquisa.

#### Conteúdo da cidade-base

A sequência local de referência é:
1. **Sobre a cidade:** descritivo obrigatório `CityEditorial.about`, em um único parágrafo objetivo e conciso sobre a importância histórica, cultural, geográfica ou urbana da cidade. É um campo descritivo do registro, não uma seção interna em `sections`; o renderer o apresenta diretamente sob o título “Sobre a cidade”. Não repetir monumentos/experiências descritos nas fichas de atrações. O cabeçalho já informa função e quantidade de noites; não duplicar isso em um texto de perfil. Logística de chegada/localização só aparece quando acrescentar informação prática relevante.
2. **Atrações e experiências:** maior destaque editorial, com fichas completas e prioridade. Usar exatamente esse título nos painéis de cidade-base, preservando a mesma nomenclatura entre roteiros. Dentro de cada grupo de atrações, ordenar os cards por grau de recomendação: **imperdível** primeiro (must-see), depois **recomendada** (recommended) e, por fim, **complementar** (complementary). Preservar a ordem atual entre cards da mesma classe. Não misturar atrações locais com bate-voltas, gastronomia ou hospedagem apenas para produzir uma ordenação global; cada conjunto mantém sua própria sequência editorial.
3. **Bate-voltas e excursões:** destinos vinculados à base, com duração porta a porta, transporte, esforço, custos e impacto no calendário.
4. **Gastronomia:** pratos e experiências culinárias em apresentação mais compacta; Restaurantes como subseção.
5. **Bairros e hospedagem:** áreas, critérios e propriedades pesquisadas, distinguindo referências, opções, pendências, escolhas e reservas.
6. **Transporte local:** somente quando houver informação operacional relevante.

A ordem pode variar quando a logística justificar, sem duplicar conteúdo em blocos globais.

#### Resumo global de bate-voltas e extensões

- O componente compartilhado `trip/excursion-overview.html` aparece em “O percurso”, imediatamente depois da sequência geográfica das bases/circuitos, quando houver bate-voltas, extensões ou sugestões úteis à leitura global.
- O componente é apenas um índice visual panorâmico. Cada item identifica origem → destino → retorno, período em chip à direita, título, síntese curta, estado e link para a ficha detalhada quando ela existir.
- Estados obrigatórios via `status_state`: `primary` → “Roteiro principal”; `optional` → “Extensão opcional”; `suggestion` → “Sugestão”. O estado determina rótulo e variante; nunca inferir apresentação pelo texto. Sugestões não podem ser apresentadas como decisões aprovadas ou compromissos do calendário.
- Não incluir no resumo global comparações de transporte, custos detalhados, cuidados, itinerários internos ou instruções operacionais. Esses dados pertencem à ficha completa dentro da cidade-base de origem.
- Não duplicar o resumo dentro da cidade-base: a seção local mantém a ficha detalhada e pode ter sua própria subseção “Bate-voltas e excursões”.
- Se não houver item relevante, omitir o componente inteiro. Não criar cards vazios ou sugestões genéricas apenas para preencher a seção.

#### Apresentação de circuitos com paradas de passagem

Quando um circuito incluir paradas de passagem sem pernoite:
- apresentar uma trilha visual sequencial com origem, cada parada e destino, na ordem operacional do percurso;
- dar a cada parada um bloco próprio, com nome, função no percurso, tempo estimado de visita e indicação explícita de ausência de pernoite;
- ligar as atrações à parada correta e apresentar fichas próprias com o que observar, percurso/experiência, acesso e custo, horários, cuidados, integração e fontes;
- agrupar várias atrações sob a parada correspondente, mantendo a hierarquia de cada ficha;
- separar os detalhes do serviço de transporte das atrações: modalidade, duração incluindo visitas, retirada/desembarque, bagagem, operador/cotação, estado de contratação e checklist operacional;
- distinguir informação confirmada, estimativa, preferência e pendência; não transformar preferência em reserva nem estimativa em horário/tarifa contratados;
- manter evidências e data de consulta disponíveis em detalhes, com aviso quando a informação exigir reconfirmação.

As paradas continuam associadas ao trecho e não recebem tab própria, cidade-base ou pernoite implícito. A composição não substitui mapa/IntercityRoute, responsável pelo percurso geográfico.

#### Conteúdo do circuito itinerante

O painel de circuito deve refletir o encadeamento real da experiência. Pode incluir:
- perfil, duração e papel do circuito na rota;
- sequência das etapas, deslocamentos, tempos, paradas e condições;
- atrações e experiências vinculadas à etapa geográfica correta;
- pernoites sucessivos e hospedagens integrantes do circuito;
- alimentação e serviços incluídos ou a confirmar;
- transporte, operador, veículo, bagagem, segurança, clima, estradas e contingências;
- integração com a cidade-base de origem e a cidade-base de chegada.

Não exigir bairros, transporte urbano ou subseções de cidade-base em um circuito. Não transformar cada parada em capítulo/tab independente, salvo quando se tornar efetivamente um agrupamento autônomo na rota.

#### Gastronomia: localização e não duplicação

- **Regra padrão:** organizar pratos, bebidas e restaurantes dentro do painel da cidade-base ou circuito em que a experiência pode ser vivida. Não criar seção transversal obrigatória.
- **FoodCard:** pertence ao agrupamento geográfico pertinente. Identificar se o item é especialidade da cidade, regional, culinária nacional ou apenas popular no local; a localização do card não prova origem local.
- **RestaurantCard:** pertence à cidade/agrupamento onde o estabelecimento está localizado. Não duplicar a ficha em painéis de outras cidades, mesmo que sirva um prato citado neles.
- **Experiência transversal:** admitir síntese regional/nacional quando atravessar de fato vários agrupamentos e acrescentar valor cultural ou operacional. Manter as fichas detalhadas nos locais principais e usar referências cruzadas.
- **Prato repetido:** manter uma ficha principal e referenciar a partir de outros painéis. Criar outra ficha somente para variação local relevante, com informação e fontes próprias.
- **Evidência:** distinguir menu confirmado, oferta indicada não confirmada, especialista na culinária sem prato confirmado e não encontrado. Não inferir oferta pelo tipo ou reputação do restaurante.
- **Lacunas:** não criar card vazio, restaurante hipotético ou seção de preenchimento. Texto curto de pistas gastronômicas é aceitável quando a pesquisa ainda não sustenta fichas completas.
- **Hierarquia:** gastronomia continua visualmente secundária às atrações; alertas alimentares e evidências importantes permanecem visíveis.

A Skill de Gastronomia mantém autoridade sobre pesquisa, campos, conteúdo e evidência dos cards. Esta Skill determina sua localização editorial e apresentação na página.

#### Bate-voltas, passagens e conteúdo transversal

- **Bate-volta:** a ficha completa permanece no painel da cidade-base de origem, com tempos de ida e volta e comparação de transporte dentro da própria excursão. É permitido um resumo panorâmico global em “O percurso”, sem repetir logística; quando o circuito itinerante originar uma visita sem pernoite, a ficha completa fica no painel do próprio circuito.
- **Excursão longa:** permanece associada à base quando parte e retorna a ela; se for um circuito com pernoites e progressão para outra localidade, deve ser avaliada como circuito itinerante.
- **Parada de passagem:** fica vinculada à etapa/trecho em que ocorre; não recebe tab própria.
- **Conexão técnica:** permanece fora das tabs turísticas quando sua função é apenas proteger voo ou deslocamento.
- **Conteúdo transversal:** somente informações realmente compartilhadas por vários agrupamentos ou por toda a viagem — por exemplo, voos internacionais, transportes entre bases, calendário consolidado, orçamento global, documentos, segurança geral, contatos e fontes comuns — permanecem fora dos painéis locais.
- A rota geral e as cidades-base não devem ser repetidas em longos blocos textuais quando já estiverem representadas pelo mapa, pela sequência visual e pelos indicadores. Acrescentar texto apenas para explicar uma decisão, restrição ou detalhe não comunicado visualmente.
- Uma comparação de transporte específica de um bate-volta ou etapa itinerante permanece junto à unidade correspondente.

#### Hierarquia semântica e preservação

- O título da viagem é H1; a seção de roteiro é H2; cada painel de agrupamento começa com H3; subseções locais e do circuito usam H4; fichas usam H5; detalhamentos internos usam H6 somente quando houver conteúdo subordinado real.
- O tablist é navegação, não substitui a hierarquia de headings. Cada painel deve continuar semanticamente compreensível quando todos estiverem visíveis.
- Antes de mover conteúdo, mapear cada bloco para cidade-base, circuito itinerante, bate-volta, parada de passagem ou conteúdo transversal.
- Não duplicar fichas entre painéis. Usar referência cruzada quando a mesma experiência tiver relação com mais de uma etapa.
- Preservar texto, IDs/âncoras úteis, links, fontes, datas de consulta, créditos, licenças, alertas, estimativas e estados.
- Validar o HTML efetivamente gerado pelo Jekyll, incluindo árvore DOM, tabs, âncoras, teclado, fallback sem JavaScript, impressão, responsividade e acessibilidade.

### 3.1 Títulos

- Os títulos principais de seção no conteúdo da viagem (elementos `h3` diretamente dentro de `.trip-content`, normalmente originados de `###` no Markdown) devem usar o mesmo tratamento visual do rótulo “O percurso” do mapa: caixa alta, corpo pequeno, peso forte, espaçamento ampliado entre letras e cor de destaque definida por `--atlas-accent`.
- Preservar o nível semântico `h3`; a transformação é exclusivamente visual, feita no CSS compartilhado. Não converter o título em texto decorativo nem inserir rótulos duplicados.
- O texto explicativo que vier imediatamente depois do título permanece em tipografia normal, com contraste e corpo de leitura. Subtítulos internos (`h4` e níveis inferiores), títulos de cards e títulos de cidades-base não recebem esse tratamento automaticamente.
- Manter espaçamento superior suficiente para separar as seções e aproximação visual entre o título e o parágrafo introdutório.


- Títulos visíveis não devem incluir numeração sequencial como “9. Atrações por cidade ou região”.
- O identificador e a numeração podem permanecer no Markdown-fonte quando forem úteis à organização do planejamento.
- A camada de publicação remove a numeração dos títulos sem modificar a fonte.
- Preferir títulos curtos, descritivos e orientados ao assunto.
- Evitar expor rótulos metodológicos como “Bloco A — Decidir se vale a pena” quando um título editorial direto comunicar melhor o conteúdo.


### 3.1.1 Contrato semântico de títulos

A hierarquia deve representar a estrutura real do conteúdo, não ser escolhida pelo tamanho visual desejado. O CSS pode dar aparência editorial própria a cada nível, mas não deve corrigir uma árvore semântica incoerente.

| Nível | Função na página de viagem | Exemplos |
|---|---|---|
| H1 | Identificação única da viagem | Egito |
| H2 | Seção principal da página ou do conteúdo da viagem | Visão geral; Roteiro e logística; Preparação e informações práticas |
| H3 | Cidade-base ou agrupamento transversal dentro de uma seção H2 | Cairo/Gizé; Aswan; Luxor; Documentos; Contatos de emergência |
| H4 | Subseção temática/local dentro de uma cidade-base ou subdivisão de um agrupamento transversal | Atrações; Bate-voltas e excursões; Gastronomia (com Restaurantes como subseção); Bairros e hospedagem; Transporte local |
| H5 | Unidade editorial independente dentro da subseção: ficha, card ou item consultável | Planalto de Gizé; Museu Egípcio; Koshari; Restaurante X; Excursão a Abu Simbel |
| H6 | Painel ou subdivisão interna de uma unidade H5, somente quando houver conteúdo subordinado real | O que observar; Percurso e experiência; Acesso e custos; Horário de funcionamento; Cuidados |

A hierarquia de referência para roteiros organizados por cidade-base é, portanto: **H2 (seção da página) → H3 (cidade-base) → H4 (subseção local) → H5 (ficha/card) → H6 (detalhamento da ficha)**. O agrupamento transversal segue a mesma lógica semântica: H3 identifica o agrupamento, H4 organiza suas subdivisões e H5 identifica unidades consultáveis, quando existirem.

Regras de aplicação:

- Não saltar níveis para obter um tamanho de fonte específico. Não usar H4 diretamente após H2 quando a estrutura intermediária H3 for necessária, nem usar H5 diretamente após H3 quando houver uma subseção H4.
- Em páginas organizadas por cidade-base, as cidades com função efetiva de base são H3. As categorias de conteúdo local — Atrações, Bate-voltas e excursões, Gastronomia, Bairros e hospedagem e Transporte local — são H4 dentro da cidade correspondente. Restaurantes é uma subseção visual e semanticamente subordinada a Gastronomia; seus estabelecimentos permanecem fichas consultáveis subordinadas a essa subseção.
- Cada atração, prato, restaurante, hospedagem ou excursão que tenha ficha própria é H5 dentro da subseção pertinente. Não elevar fichas ao mesmo nível da cidade-base nem transformar cada item em seção principal da página.
- Os detalhamentos internos de uma ficha são H6 apenas quando introduzem conteúdo subordinado identificável. Rótulos de indicadores, legendas, campos curtos e textos de apoio não devem virar títulos apenas para receber estilo.
- Em seções transversais, aplicar os mesmos princípios sem forçar a existência de cidades-base: H3 identifica um agrupamento real; H4, suas subdivisões; H5, unidades editoriais independentes; H6, detalhamentos internos.
- Uma cidade de passagem, destino de bate-volta ou excursão não se torna H3 apenas por ser um lugar geográfico. Sua posição na hierarquia depende da função que exerce no roteiro: bate-voltas e excursões permanecem subordinados à cidade-base de origem; paradas de passagem permanecem associadas ao trecho pertinente.
- O mapa, os indicadores e os demais blocos estruturais do layout devem respeitar a mesma árvore de títulos do conteúdo, sem criar níveis fictícios para elementos que não são seções.
- Rótulos curtos que não introduzem conteúdo subordinado devem ser parágrafos ou elementos span com classe apropriada, não títulos HTML.
- O nível do título de um componente reutilizável deve ser contextual e consistente. Quando o mesmo include for usado em diferentes profundidades, aceitar um parâmetro explícito de nível validado ou separar a composição em componentes semanticamente adequados; não fixar H5/H6 por conveniência.
- Contratos visuais que apresentam cabeçalhos internos (como `InfoSection`) devem permitir texto visual sem heading (`p`) ou um heading semântico validado (`h2`–`h6`). A escolha depende da hierarquia real: um card H5 pode ter subseções H6; um card H6 deve usar rótulos neutros, sem criar outro H6. Não escolher a tag apenas pela aparência.
- CSS define escala, família tipográfica, peso, cor e espaçamento; HTML define a hierarquia.
- Não aplicar caixa alta, serifas ou cor de destaque a todos os títulos de mesmo nível automaticamente. A função editorial e o contexto determinam o tratamento visual.
- A hierarquia semântica deve ser validada no HTML/DOM gerado, não apenas pela aparência do Markdown ou pelo tamanho visual dos títulos.
- A migração da hierarquia existente será gradual, começando pelo Egito. Não alterar fatos nem conteúdo-fonte apenas para ajustar a aparência; corrigir a transformação ou o componente responsável.

### 3.1.2 Sistema tipográfico e consistência visual

- **Tipografia editorial:** Manrope, sem serifa, para títulos de destino e títulos de cards quando reforçarem o caráter editorial.
- **Tipografia funcional:** sans-serif do sistema para corpo, navegação, indicadores, metadados, fontes, legendas e controles.
- **Texto de leitura:** manter corpo, entrelinha, largura de linha e contraste consistentes; não usar caixa alta em parágrafos.
- **Rótulos:** caixa alta e tracking são permitidos apenas em rótulos curtos, como eyebrow, categoria e legenda de indicador.
- Não usar tamanho, peso ou cor isoladamente para indicar estado, prioridade, confirmação ou risco. Associar sempre um rótulo textual.
- Evitar regras CSS concorrentes para o mesmo seletor e evitar que a aparência de um título dependa de sua posição acidental no Markdown.
- Componentes devem usar tokens e variáveis compartilhadas de cor, borda, raio e espaçamento. Valores locais só são permitidos quando documentarem uma necessidade específica do componente.

### 3.1.3 Padrão de fontes factuais e referências

Toda afirmação operacional ou variável deve permitir identificar a fonte que a sustenta. A referência deve ficar próxima da informação; uma bibliografia geral não substitui a atribuição contextual.

Cada referência deve registrar, sempre que aplicável:

- entidade responsável ou publicador;
- título da página/documento;
- link direto para a informação, não apenas para a página inicial;
- natureza da fonte: oficial/primária, institucional, operadora ou secundária;
- data de consulta;
- informação ou afirmação que a fonte sustenta;
- estado de confiabilidade: confirmado na fonte, confirmação cruzada, estimativa ou a reconfirmar.

Critérios:

- Priorizar órgãos governamentais, gestores oficiais, atrações, operadores de transporte e estabelecimentos para informações sob sua responsabilidade.
- Usar fontes secundárias para contexto, comparação ou quando a fonte primária não publicar o dado; identificá-las como secundárias.
- Não usar agregadores como única comprovação de visto, regras de entrada, horários oficiais, tarifas, segurança ou condições de transporte quando houver fonte responsável disponível.
- Diferenciar a data de consulta da data de validade/publicação da informação. Uma página acessada hoje não torna atual um dado antigo.
- Quando fontes divergirem, registrar a divergência e evitar escolher silenciosamente uma versão.
- Associar cada link ao dado correspondente. Não agrupar links sem explicar o que comprovam.
- Links devem ter rótulos descritivos e abrir a página específica; evitar “clique aqui”, URLs cruas e âncoras HTML visíveis.
- A camada visual pode agrupar e estilizar fontes, mas não pode apagar sua natureza, data, ressalvas ou relação com a afirmação.
- A padronização visual não equivale a uma nova pesquisa: dados não revalidados devem permanecer identificados como estimativas ou a reconfirmar.

### 3.2 Sumários e índices

- Não publicar sumário textual extenso como elemento obrigatório.
- Não publicar índice local que repita links para cidades, atrações ou gastronomia já organizadas no corpo da página.
- Não criar links para seções ausentes da versão publicada.
- Se uma página excepcionalmente longa exigir navegação rápida, usar navegação compacta, funcional e gerada a partir das seções realmente publicadas.
- A ausência de sumário não autoriza remover informações úteis do planejamento-fonte.

### 3.3 Conteúdo e seleção editorial

- A página pública deve comunicar o resultado do planejamento, não reproduzir todo o processo de deliberação.

#### Inventário semântico e decisão de apresentação

A migração editorial deve partir de um inventário semântico e de um mapa conteúdo → apresentação, conforme o [Contrato Editorial dos Roteiros](./Contrato_Editorial_Roteiros.md). A simples transferência de todos os parágrafos para novos painéis, mantendo a mesma prosa contínua, não é uma migração editorial satisfatória.

Para cada unidade relevante, identificar sua natureza e a tarefa do leitor antes de escolher a forma visual:
- contexto, justificativa ou narrativa → texto corrido em parágrafos curtos e subtítulos temáticos;
- entidade pesquisada (atração, prato, restaurante, hospedagem, região) → card específico do domínio;
- comparação de alternativas → tabela ou conjunto de opções comparáveis, mantendo critérios e unidades comuns;
- sequência temporal ou operacional → linha do tempo, etapas numeradas ou sequência conectada;
- dado compacto de decisão → indicador/chip com rótulo e unidade claros;
- risco, restrição ou condição decisória → Alert visível junto ao contexto;
- detalhe secundário, metodologia e fontes → disclosure ou bloco de referência, sem esconder conteúdo essencial;
- inventário de auditoria, nota de implementação ou deliberação interna → não publicar; converter apenas a conclusão útil ao viajante, sem expor o processo interno.

A escolha do formato precisa ser justificada pela função da informação, não pela disponibilidade de um componente. Não transformar todo parágrafo em card, nem manter em prosa longa conteúdo naturalmente comparativo, sequencial ou consultável. Não usar tabelas como formato universal. O roteiro deve combinar formatos quando a natureza do conteúdo exigir.

A revisão de densidade deve procurar:
- parágrafos que misturam assuntos, cidades, decisões ou condições diferentes;
- comparações escondidas em texto corrido;
- números e estados importantes sem destaque localizável;
- sequências de deslocamento que não permitem compreender etapas e pernoites rapidamente;
- alertas e pendências diluídos em texto extenso;
- excesso de cards sem função ou repetição da mesma informação em texto, indicador e tabela.

Não impor limites mecânicos de palavras ou parágrafos. A pergunta de validação é se o leitor consegue compreender o contexto, localizar os dados relevantes, comparar opções e executar o roteiro sem reler repetidamente blocos extensos. A apresentação deve ser variada, mas não fragmentada artificialmente.
- Manter distinção clara entre decisões aprovadas, alternativas, estimativas e pendências.
- Selecionar conteúdo sem ocultar ressalvas essenciais para a segurança ou execução.
- A ordem pode variar conforme o destino, mas a identidade visual e os componentes compartilhados devem permanecer consistentes.
- Não publicar conteúdo interno, dados pessoais, notas privadas ou informações que não tenham sido selecionadas explicitamente.

## 4. Componentes e implementação

### 4.1 Estrutura compartilhada

Usar os recursos nativos do Jekyll:

- `_layouts/trip.html` para a estrutura editorial comum das páginas de viagem;
- `_includes/trip/` para componentes reutilizáveis;
- `assets/main.scss` para identidade visual e responsividade;
- `assets/js/` para interações estritamente necessárias;
- front matter para metadados estruturados específicos da viagem.

Não criar um arquivo HTML completo por roteiro quando os dados e componentes compartilhados forem suficientes.


### 4.1.1 Arquitetura de componentes reutilizáveis

A página deve ser composta por componentes reutilizáveis sempre que isso reduzir duplicação, preservar consistência e facilitar manutenção. A reutilização é uma decisão arquitetural, não uma obrigação de transformar todo parágrafo ou seção em include.

**Critérios para criar ou extrair um componente**

Criar um include quando uma ou mais condições forem verdadeiras:

- a mesma estrutura visual e semântica aparece em dois ou mais lugares ou tem aplicação prevista em outros roteiros;
- o bloco tem estrutura complexa, estados, campos opcionais ou comportamento responsivo que seria difícil manter duplicado;
- a estrutura precisa de correção centralizada para garantir acessibilidade, links, fontes ou comportamento consistente;
- o padrão é específico e recorrente o suficiente para justificar um contrato próprio.

Manter o conteúdo diretamente em Markdown quando:

- for texto narrativo ou explicação única, sem estrutura visual recorrente;
- a abstração exigir muitos parâmetros condicionais e tornar o uso mais difícil que a marcação original;
- o conteúdo tiver diferenças editoriais substanciais que um componente genérico apagaria;
- a extração criar dependência ou complexidade sem benefício concreto.

**Princípios de desenho**

- Um componente deve ter responsabilidade única e nome que descreva sua função editorial.
- Preferir componentes específicos e pequenos a um “card universal” com dezenas de parâmetros e ramificações.
- Separar dados e conteúdo (Markdown/front matter) da estrutura (include), da aparência (SCSS) e do comportamento (JavaScript).
- Não duplicar no include fatos específicos de uma viagem, textos, preços, horários, nomes de cidades ou recomendações.
- Definir parâmetros explícitos, documentados e com nomes consistentes. Campos opcionais devem ser omitidos de forma segura quando ausentes.
- Escapar texto por padrão. Renderizar HTML somente em parâmetros destinados explicitamente a conteúdo confiável e estruturado, como slots de links ou Markdown processado; nunca deixar que uma string arbitrária produza marcação acidental.
- Não aceitar estilos inline ou classes arbitrárias como substituto de um contrato de componente.
- Preservar semântica HTML, hierarquia de títulos, acessibilidade por teclado, rótulos ARIA, textos alternativos, links, créditos e fallback sem JavaScript.
- O componente deve funcionar em desktop e mobile sem impor altura fixa, cortar conteúdo ou exigir rolagem horizontal da página.
- A composição pode combinar componentes menores. Um componente de seção pode organizar cards, sem absorver a responsabilidade factual dos cards.
- Classes e estilos devem ficar no SCSS compartilhado, com escopo por componente e tokens comuns; não duplicar regras CSS em arquivos ou páginas de viagem.
- Não criar abstrações apenas para eliminar poucas linhas. O ganho de manutenção e consistência deve superar o custo de parâmetros, documentação e testes.

**Matriz inicial de responsabilidades**

| Camada | Responsabilidade | Exemplos atuais ou candidatos |
|---|---|---|
| Layout de página | Estrutura global e ordem dos grandes blocos | _layouts/trip.html |
| Componente de seção | Agrupar conteúdo por função ou cidade, com título e navegação quando recorrente | Agrupamento regional de atrações; bloco de preparação |
| Card especializado | Apresentar uma unidade comparável com estrutura própria | trip/experience-card.html; trip/food-card.html; futuro card de hospedagem |
| Bloco informativo | Apresentar informação operacional com estados e campos padronizados | Futuro resumo de visto; alertas e fontes |
| Componente de dados | Renderizar coleções estruturadas sem duplicar marcação | Cidades-base, conectores e linha do tempo |
| Estilo compartilhado | Tokens, tipografia, espaçamento, responsividade e estados visuais | assets/main.scss |
| Comportamento | Interação indispensável e progressiva | assets/js/ |

A tabela é uma arquitetura de referência, não uma autorização para criar todos os componentes de uma vez. A necessidade de cada candidato será validada no ciclo correspondente.

### 4.1.2 Apresentação de bairros e hospedagens

Bairros e hospedagens são decisões relacionadas, mas pertencem a níveis diferentes. A apresentação deve separar a recomendação territorial da avaliação de propriedades; um hotel não determina sozinho qual bairro é mais adequado.

**Regiões e bairros — componente `trip/region-card.html`**
- O card pode receber uma fotografia contextual opcional (`image`, `image_alt`, `image_credit`). Priorizar paisagem urbana, rua, praça ou vista que ajude a reconhecer o caráter da região; não usar imagem de atração isolada como substituto do bairro.
- A imagem deve ter origem, autoria e licença verificáveis, crédito com link para a página da fonte e texto alternativo descritivo. Sem imagem adequada ou licença clara, omitir o campo; não usar imagem genérica.
- A fotografia é complementar: não substitui nome, classificação, acesso, conveniência cotidiana nem compromissos. Manter uma única imagem por card, em proporção horizontal e apresentação responsiva.
- Apresentar primeiro uma região recomendada, quando houver evidência suficiente, e depois alternativas realmente distintas.
- Cada região deve ter nome, classificação textual e até três indicadores factuais: acesso e posição no roteiro, conveniência cotidiana e limitações e deslocamentos. Omitir campos sem evidência.
- Usar iconografia funcional e acompanhada de rótulos textuais: localização, transporte, caminhabilidade/conveniência e compromissos. Ícones nunca substituem texto nem são o único indicador de estado.
- Estados territoriais permitidos: recomendada, alternativa, alternativa condicional, experiência/visita e não recomendada como base. Não confundir “não recomendada como base” com destino descartado.
- Destacar visualmente apenas a recomendação principal com reforço discreto e inequívoco (por exemplo, borda lateral mais espessa e fundo levemente diferenciado). Não depender apenas de mudança sutil de cor; alternativas permanecem neutras e comparáveis, sem sombras ou decoração excessiva.
- Não usar nota, ranking ou selo de segurança absoluta. Explicitar micro-localização, limites e trade-offs.

**Propriedades — componente `trip/stay-card.html`**
- Separar dois eixos independentes: **prioridade editorial** (prioridade de pesquisa, alternativa, referência de mercado, não elegível) e **estado de validação** (cotação observada, unidade por validar, pendente, elegível, não selecionada, reservada).
- A prioridade editorial não confirma elegibilidade, seleção ou reserva. “Reservada” só pode aparecer após confirmação expressa de reserva efetiva.
- Cada card apresenta nome, região/micro-localização, adequação ao roteiro, preço e datas, quarto/privacidade, condições/pendências e fonte direta.
- Aplicar obrigatoriamente três critérios de leitura: **(1)** dados essenciais de comparação sempre visíveis; **(2)** explicações extensas em disclosure nativo `<details>/<summary>`, inicialmente fechado; **(3)** alertas, restrições, riscos e condições importantes sempre visíveis, fora do disclosure.
- Em `region-card`, manter visíveis nome/classificação e os três fatos equivalentes: acesso/posição, conveniência e limitações/deslocamentos. Todos usam o mesmo padrão em linha, com ícone à esquerda, título e descrição. O campo `tradeoff` usa `footsteps.svg`; não usar `components/indicator.html` nem painel `.atlas-caution`. Reservar `details` para contexto complementar.
- Em `stay-card`, manter visíveis nome/micro-localização e apenas o selo de prioridade no cabeçalho; o estado de validação permanece no conteúdo-fonte e nas pendências, sem renderização como texto auxiliar, subtítulo, chip ou segundo selo. Exibir avaliação quando disponível, adequação resumida, preço/datas e quarto/privacidade. O campo `conditions` permanece sempre visível como alerta/pendência; usar `details` apenas para contexto adicional que não seja necessário à decisão imediata.
- O disclosure deve usar semântica nativa, funcionar por teclado, ter foco visível e não depender de JavaScript. Ausência de `details` não deve gerar controle vazio.
- O card prioritário pode receber destaque discreto; alternativas e referências não devem parecer aprovadas. Não usar cores como único meio de comunicar os estados.
- Agrupar a leitura em candidatos prioritários e alternativas/referências quando isso reduzir ambiguidade. Não criar cards para preencher quantidade.
- Não repetir o mesmo catálogo em cards e tabelas extensas sem função complementar. Quando a tabela for inventário de evidências, identificá-la como triagem e manter nos cards apenas propriedades com ação concreta (cotação prioritária ou referência de mercado). Explicitar por que comparadores mantidos somente na tabela não aparecem na síntese visual.
- Em tabelas de evidências, evitar células com parágrafos longos e ressalvas repetidas. Concentrar requisitos comuns em nota introdutória e deixar cada linha com evidência específica, link direto e pendência decisiva; preservar rastreabilidade.
- Os componentes devem ter altura natural, ordem de leitura lógica, responsividade e funcionar sem hover ou JavaScript.
- A hierarquia dos cabeçalhos Markdown deve cobrir tanto os títulos filhos diretos de `.trip-content` quanto os títulos filhos diretos de `.trip-city-section`.
- Em seções transversais de nível principal, usar títulos curtos e funcionais; quando necessário, colocar o escopo do conteúdo em uma linha secundária com a classe `.trip-section-subtitle`, sem competir com o título nem alterar o nível hierárquico. Não depender apenas de seletores como `.trip-content > h4` após a introdução de wrappers de cidade-base; os títulos internos de cards e componentes devem manter seus estilos próprios.

**Ordem editorial da subseção local**
1. Síntese da estratégia de hospedagem (datas, noites, ocupação e teto).
2. Bairros e regiões: recomendação principal e alternativas.
3. Conclusão territorial curta e fontes da análise, imediatamente após os cards de região.
4. Comparação de propriedades: introdução concisa com datas, ocupação, teto e critérios eliminatórios.
5. Cards de prioridade de pesquisa e alternativas, sem aparência de seleção ou reserva.
6. Leitura comparativa e pendências, sem transformar candidatos em escolhas.
7. Inventário integral de evidências em disclosure nativo, depois dos cards e da leitura comparativa. O disclosure deve ter apresentação visual perceptível como painel complementar, com título e linha auxiliar que antecipem seu conteúdo. Não o colocar antes dos cards nem deixá-lo como link isolado entre parágrafos.

A tabela de inventário complementa os cards: conserva candidatos de triagem, fontes, evidências específicas e pendências; não deve repetir em detalhe os dados já visíveis nos cards sem função adicional.

**Inventário inicial do repositório**

| Recurso | Situação atual | Diretriz para esta rodada |
|---|---|---|
| Layout trip | `_layouts/trip.html` concentra abertura, indicadores, mapa geral, cidades-base, conectores e conteúdo | Manter como composição da página; avaliar extração somente quando um bloco tiver contrato próprio e uso independente |
| Card de atração | `_includes/trip/experience-card.html` | Preservar como família especializada; revisar nível semântico do título e slots HTML na etapa de atrações |
| Card gastronômico | `_includes/trip/food-card.html` | Preservar como família especializada; revisar escaping, links e conteúdo rico na etapa de gastronomia |
| Linha do tempo diária | `_includes/trip/daily-timeline.html` | Manter como componente de coleção para o calendário integral; não duplicar sua marcação |
| Timeline de circuito | `_includes/trip/circuit-timeline.html` | Usar componente próprio para etapas de travessia itinerante; não criar variante de `DailyTimeline` quando a composição e os dados forem distintos |
| Mapa | `_includes/trip/map.html` | Manter como componente espacial; avaliar posição e redundância no ciclo de mapas |
| Regiões e bairros | `_includes/trip/region-card.html` | Usar para recomendação territorial e alternativas, com acesso, conveniência e compromissos; não confundir região com propriedade |
| Hospedagem | `_includes/trip/stay-card.html` | Manter família especializada com prioridade editorial separada do estado de validação; não equivale a seleção ou reserva |
| Visto e preparação | Conteúdo atualmente organizado no roteiro, sem componente específico identificado | Avaliar bloco informativo de visto e componentes menores para documentos/alertas, sem criar um card universal |
| Fontes | Apresentadas em estruturas locais e seção de fontes do roteiro | Avaliar padrão de referência contextual e eventual include de fontes quando houver repetição estrutural comprovada |

Este inventário descreve o estado observado no início do Ciclo 1. A existência de um candidato não significa que sua extração já esteja aprovada. Cada componente novo deverá ser justificado por repetição, complexidade, consistência ou necessidade de acessibilidade e terá seu contrato validado no ciclo correspondente.

**Contrato mínimo de cada componente**

Antes de implementar ou refatorar um include, documentar:

1. finalidade editorial e casos de uso;
2. dados de entrada obrigatórios e opcionais;
3. estrutura HTML e nível de título esperado;
4. campos que aceitam Markdown ou HTML confiável;
5. comportamento quando faltarem dados;
6. estados visuais (por exemplo: confirmado, estimado, pendente);
7. regras de acessibilidade e responsividade;
8. exemplos reais de uso no roteiro-piloto;
9. testes ou verificações que comprovam a renderização.

**Inventário e evolução**

- Manter inventário dos componentes existentes, sua responsabilidade e seus consumidores.
- Antes de criar um novo, procurar um componente existente que possa ser estendido sem comprometer sua responsabilidade.
- Não alterar o contrato de um componente em uso sem revisar todos os consumidores.
- Quando houver mudança incompatível, migrar os usos no piloto e validar o resultado antes de remover a versão anterior.
- Componentes compartilhados devem ser testados com conteúdo completo, conteúdo mínimo, campos ausentes, links, caracteres especiais e telas estreitas.
- O Egito é o piloto desta rodada. Só generalizar um padrão para outros roteiros depois da validação.

### 4.2 HTML estrutural no Markdown-fonte

O Markdown é o formato principal do conteúdo editorial, mas não é uma proibição de HTML. Em cards de atrações, a estrutura visual pode fazer parte do próprio documento-fonte.

- Manter HTML estrutural quando ele for necessário para cabeçalhos com selos, figuras com legendas/créditos, indicadores em blocos, seções com classes específicas e outros elementos que definam a identidade do card.
- Usar Markdown dentro e ao redor dessa estrutura para texto, listas, tabelas e ênfases sempre que a conversão Kramdown preservar a estrutura e a hierarquia visual.
- Não remover HTML existente apenas para alcançar “Markdown puro”. Antes de qualquer refatoração, identificar quais classes, elementos e atributos sustentam o desenho e a acessibilidade.
- Não substituir componentes ricos por Markdown genérico se isso reduzir a informação visual ou a legibilidade. O caso deve ser avaliado pelo HTML efetivamente gerado, não pela aparência do texto-fonte isolado.
- Includes compartilhados são apropriados para estruturas comprovadamente comuns; não devem forçar todos os cards a uma composição idêntica nem apagar particularidades relevantes.
- Não usar HTML para espaçamento arbitrário, cores inline ou formatação tipográfica simples que pertença ao CSS/Markdown.
- Não criar um arquivo HTML independente por viagem quando a estrutura pode permanecer no Markdown e compartilhar estilos e pequenos componentes.
- Preservar atributos `alt`, `loading`, rótulos ARIA, créditos, links e semântica. A saída deve continuar acessível e responsiva.
- Qualquer refatoração deve comparar DOM/HTML gerado, conteúdo, links, imagens, créditos e aparência em desktop e mobile antes de ser considerada concluída.

### 4.2.1 Fichas de gastronomia

As fichas gastronômicas têm identidade própria e não devem ser cópias reduzidas dos cards de atração.

- Separar visualmente **pratos/bebidas** de **restaurantes/mercados**. O prato comunica cultura, composição e experiência; o estabelecimento comunica localização, oferta e condições práticas.
- Para pratos e bebidas, usar cabeçalho com nome e classificação, uma fotografia protagonista, frase curta de contexto, indicadores compactos e blocos de composição/como pedir/onde encontrar.
- Para estabelecimentos, usar o include independente `trip/restaurant-card.html`, com cabeçalho próprio, estado da evidência de menu, fotografia do próprio local quando licenciada ou imagem ilustrada de referência aprovada, proporção 13:8 e largura máxima de 400 px quando ausente, descrição e informações práticas. Pratos/bebidas usam exclusivamente `trip/food-card.html`; não compartilhar árvore DOM, classes estruturais ou condicionais entre esses componentes.
- `RestaurantCard` e `StayCard` são componentes de domínio distintos, com dados, regras, estados e composições próprios. Ambos podem compor os contratos visuais `EntityCard` (moldura externa), `EntityHeader` (identificação/cabeçalho) e `InfoSection` (subseções com ícone, título e conteúdo), além de `Chip` quando pertinente. Compartilhar esses contratos não autoriza compartilhar campos, lógica, condicionais Liquid ou semântica de domínio. A hospedagem mantém seus campos (preço/datas, quarto/privacidade) e condições sempre visíveis conforme sua regra específica.
- Os fatos compactos visíveis após a descrição são **especialidade/menu**, **localização** e **faixa de preço**, nesta ordem; funcionamento permanece como linha operacional nos detalhes ou alerta externo. Omitir apenas o indicador para o qual não exista informação sustentada; não substituir lacunas por suposições.
- Localização no indicador significa bairro/região e conveniência em relação ao roteiro. Endereço completo, telefone, canais oficiais e link de navegação pertencem à subseção própria “Endereço e contato”, evitando duplicidade.
- Funcionamento deve informar dias e horários quando publicados; divergências ou ausência de confirmação devem ser explicitadas (“Horário divergente”, “Não confirmado” ou “Não encontrado”). Não esconder alertas operacionais decisórios apenas no conteúdo expansível.
- Faixa de preço é uma classificação comparativa, não exige valor exato: escala de um a quatro cifrões — econômico, moderado, elevado e premium — com critério coerente entre estabelecimentos da mesma cidade/mercado. A classificação exige evidência suficiente em cardápios, preços publicados ou fontes confiáveis; sem base, usar “Não identificado”. Não inferir faixa a partir de um único item isolado. Quando disponíveis, valores concretos, moeda, base de comparação, data e fonte ficam nos detalhes.
- Uma única imagem por ficha. Preservar alt, legenda, autoria, licença e link de origem. Não incorporar imagem sem licença reutilizável clara; link externo de consulta não é autorização.
- Não tratar fotografia de prato como prova de que um restaurante o serve, nem fotografia antiga como retrato atual da fachada.
- Priorizar leitura rápida e hierarquia informacional; não converter a ficha em longa lista de campos. A informação completa e as ressalvas relevantes devem continuar acessíveis.
- Validar o piloto em desktop e mobile, incluindo imagem, legenda, indicadores, links, ordem de leitura e acessibilidade, antes de aplicar aos demais itens.

### 4.3 Acessibilidade e responsividade

- Garantir hierarquia correta de títulos e ordem de leitura do DOM.
- Fornecer texto alternativo para imagens informativas e rótulos acessíveis para mapas e controles.
- Não depender exclusivamente de cor, ícone ou interação por mouse para transmitir informação.
- Garantir funcionamento em desktop, tablet e celular.
- Preservar uma alternativa textual quando JavaScript, mapas externos ou imagens não carregarem.
- Usar links descritivos e foco de teclado visível.

### 4.4 Desempenho e dependências

- Carregar imagens não protagonistas de forma tardia.
- Evitar bibliotecas e scripts quando HTML/CSS resolverem o problema.
- Carregar bibliotecas de mapas apenas nas páginas que realmente exibem mapas.
- Se um serviço externo for necessário, informar atribuição e manter fallback funcional.
- Não comprometer a leitura principal por falha de um recurso externo.

## 5. Processo de migração e validação

A migração deve ser gradual, com um roteiro-piloto antes de alterar os demais.

1. Consultar a versão mais recente do Markdown, CSS, scripts, workflow, Contrato Editorial e Skills de domínio.
2. Ler integralmente o roteiro e produzir inventário semântico de cada unidade relevante: localização na fonte, função para o viajante, tipo de informação, estado, destino editorial, dependências e visibilidade pública/interna.
3. Elaborar e revisar o mapa conteúdo → apresentação: definir para cada unidade se será narrativa, lista, tabela comparativa, etapa/timeline, indicador, card de domínio, bloco de transporte, Alert, disclosure ou conteúdo interno. Justificar escolhas atípicas e registrar ambiguidades sem resolvê-las por inferência.
4. Só depois do plano aprovado, reorganizar os agrupamentos e implementar layout/componentes compartilhados; preservar o conteúdo válido e a distinção entre decisões, alternativas, estimativas e pendências.
5. Remover ou substituir estruturas antigas somente quando a nova apresentação tiver assumido integralmente sua função e os dados continuarem rastreáveis.
6. Executar testes automatizados e build do Jekyll.
7. Verificar a página gerada e revisar a experiência como leitor: hierarquia, densidade textual, variedade funcional de formatos, escaneabilidade, comparações, sequência de etapas, alertas, links, âncoras, imagens, créditos, mapas e responsividade.
8. Comparar fonte, inventário, mapa de apresentação e publicação para comprovar que cada unidade foi preservada, consolidada com justificativa ou mantida internamente por não ser conteúdo público.
9. Só então aprovar o piloto e aplicar a arquitetura aos demais roteiros.

A validação deve confirmar:
- nenhum identificador numérico indevido no título;
- resumo e galeria corretos;
- textos alternativos, créditos e licenças preservados;
- indicadores coerentes com a fonte;
- mapa e sequência geográfica corretos;
- cidades-base e noites sem inferências;
- títulos sem numeração na publicação;
- ausência de sumário e índice redundantes;
- conteúdo público preservado e rastreável ao inventário semântico;
- cada unidade relevante tem forma de apresentação coerente com sua função;
- comparações, etapas, dados de decisão e alertas não permanecem escondidos em prosa longa;
- densidade textual e escaneabilidade revisadas em desktop e mobile;
- variedade de formatos sem fragmentação artificial ou uso indiscriminado de cards/tabelas;
- ausência de HTML de apresentação desnecessário no Markdown migrado.

## 6. Relação com as demais referências

O [Contrato Editorial dos Roteiros](./Contrato_Editorial_Roteiros.md) é a autoridade normativa universal para estrutura, semântica, nomenclatura, ordem e alocação do conteúdo. Esta Skill determina como o conteúdo selecionado é transformado e apresentado na publicação. A Skill de Planejamento determina pesquisa, decisões e integridade factual; a Skill do Sistema de Design determina tokens e execução visual. Exemplos e registros históricos desta Skill não podem contrariar o Contrato Editorial.

- A Skill de Planejamento Inteligente de Viagens é autoridade sobre decisões, logística, custos, duração, transporte, hospedagem e conteúdo operacional do roteiro.
- A Skill de Atrações é autoridade sobre pesquisa, seleção e dados factuais das atrações.
- A Skill de Gastronomia é autoridade sobre pesquisa culinária, pratos e estabelecimentos.
- O Padrão Visual Compartilhado define princípios transversais de qualidade visual, fotografia, acessibilidade, créditos e consistência, sem prescrever a arquitetura das páginas.
- Esta Skill é autoridade sobre a publicação web: hierarquia, composição, componentes, navegação, mapas, transformação editorial e experiência responsiva.

Precedência:
1. Fatos de atrações e estabelecimentos: Skills especializadas e fontes verificáveis.
2. Decisões, logística e demais fatos da viagem: Skill de Planejamento e documento-fonte.
3. Princípios visuais transversais: Padrão Visual Compartilhado.
4. Composição da página pública: esta Skill.

A camada editorial pode decidir como apresentar o conteúdo, mas não pode modificar o que foi decidido ou pesquisado. Em caso de contradição factual, interromper a transformação daquele dado e encaminhar para correção na fonte competente.


## 1.4 Regras consolidadas para indicadores e detalhamentos

As fichas de atrações (`experience-card`) e gastronômicas (`food-card`) usam componentes reutilizáveis próprios (`trip/experience-card.html` e `trip/food-card.html`). Cada include centraliza a estrutura de sua família; os documentos de viagem fornecem os dados e textos editoriais. As duas famílias compartilham o padrão visual de indicadores e títulos de detalhamento, mas preservam composição, campos opcionais e densidade de conteúdo específicos.

### Indicadores
- Usar o mesmo fundo (`var(--atlas-card)`), borda (`var(--atlas-accent)`), raio de 12px e padding vertical de `.65rem` nas duas famílias de cards.
- Não definir altura mínima nos painéis de indicadores. A altura deve acompanhar o conteúdo; não usar altura artificial para alinhar cartões.
- Manter ícone à direita do rótulo, com dimensão visual de 24px. O rótulo permanece textual e legível; o ícone é complementar.
- Manter valores e descrições abaixo do rótulo conforme a hierarquia própria de cada ficha. A tipografia dos valores pode diferir quando isso reforçar a identidade editorial do conteúdo, sem alterar o padrão estrutural do painel.
- Em telas estreitas, preservar a ordem de leitura e evitar que ícones ou rótulos sejam comprimidos ou sobrepostos.

### Títulos dos painéis de detalhamento
- Usar o mesmo tratamento nas duas famílias: fonte sem serifa herdada, caixa alta, peso semibold, corpo aproximado de `.7rem`, espaçamento entre letras e cor secundária (`var(--atlas-muted)`).
- Aplicar divisor inferior discreto (`1px solid var(--atlas-line)`) e espaçamento inferior consistente.
- Não usar títulos serifados grandes, cor de destaque forte ou linhas espessas nesses painéis. A hierarquia deve vir da organização e do conteúdo, não de estilos concorrentes.

### Diferenças preservadas
- Atrações podem manter descrições de visita e painéis de observação/experiência mais extensos.
- Gastronomia mantém sua composição clean, blocos compactos, alertas alimentares e fichas separadas para pratos e estabelecimentos.
- Não impor alturas iguais nem densidade textual igual entre os dois tipos. Compartilhar o padrão de indicadores e títulos não significa tornar as fichas idênticas.
- A escala cromática dos selos de prioridade gastronômica permanece compartilhada com as atrações; etiquetas operacionais de restaurantes continuam distintas.

Essas regras substituem orientações anteriores conflitantes sobre altura mínima, padding e estilo dos títulos.

## Regra operacional obrigatória — horários das atrações

- Toda ficha de atração aberta ao público deve informar **horário de funcionamento por dia da semana**, quando publicado, e **última entrada/fechamento da bilheteria** separadamente, quando a fonte os distinguir.
- Registrar fuso local do destino e data da consulta. Em destinos com horários sazonais, Ramadan, feriados ou dias especiais, indicar a variação e não generalizar um horário único.
- Priorizar páginas oficiais da atração, do órgão gestor ou bilheteria oficial. Se a página oficial estiver incompleta, usar fonte secundária identificada como tal e procurar confirmação cruzada.
- Se fontes oficiais divergirem, apresentar a divergência e não escolher silenciosamente um horário. Se não houver horário confiável, escrever “não confirmado — consultar antes da visita”.
- Nunca confundir horário de abertura/fechamento com última entrada. Se a fonte não publicar última entrada, declarar “última entrada não informada”.
- Inserir um bloco explícito “Horário de funcionamento” em cada card de atração, próximo a acesso/ingressos, com fonte clicável. Não deixar o horário apenas em nota geral ou no texto de transporte.
- Planejar chegada com margem antes do fechamento; a margem sugerida é recomendação logística, não horário oficial.
- Reconfirmar horários e eventuais fechamentos extraordinários 24–72 horas antes da visita e novamente no dia quando houver deslocamento longo ou ingresso com horário marcado.


## Apresentação dos horários nos indicadores

- Além do detalhamento com fonte, toda ficha de atração deve trazer um indicador-resumo **Funcionamento** na faixa de indicadores, com ícone de relógio.
- O valor do indicador deve ser compacto: dias de operação + faixa de horário. Usar “varia por dia” quando houver grades diferentes e “não confirmado” quando não houver dado confiável.
- Abaixo do valor, usar nota curta para última entrada, divergência relevante ou necessidade de reconfirmação. Não tentar colocar fontes extensas no indicador; mantê-las no painel de detalhamento.
- O indicador-resumo não substitui o bloco “Horário de funcionamento”, que mantém fontes, data da consulta, última entrada, exceções e divergências.
- O indicador Funcionamento deve ocupar uma célula comum da mesma grade responsiva dos demais indicadores, sem linha exclusiva ou largura total. A grade distribui os cinco cartões conforme o espaço disponível; manter largura e hierarquia visual equivalentes, sem comprimir o conteúdo.


## 2.5 Cards de cidades-base: noites e perfil da cidade

- Cada card de cidade-base deve apresentar a quantidade de noites no canto superior esquerdo e um ícone representativo no canto superior direito.
- O ícone representa a **função predominante da base dentro daquele roteiro**, não o meio de transporte usado para chegar ou sair dela. Exemplos: patrimônio histórico/arqueológico, natureza e rio, praia, metrópole ou conexão.
- O perfil deve ser definido no front matter de cada roteiro, junto ao item correspondente de `bases`, por meio de `icon` e, quando necessário, `icon_label`. Não inferir o perfil apenas pelo nome da cidade.
- Usar um conjunto pequeno e consistente de símbolos, com significado claro e sem repetir ícones diferentes para a mesma função sem necessidade. Se uma cidade tiver vários atributos, escolher o que melhor explica sua função como base naquele roteiro.
- A cidade repetida por motivo operacional pode receber ícone diferente quando sua função no percurso mudar (por exemplo, base turística na chegada e pernoite de conexão no retorno).
- O ícone deve ter dimensão contida, fundo discreto e alinhamento no topo à direita. Não competir com o nome da cidade nem com a quantidade de noites.
- Manter o nome da cidade como título principal e a descrição da função como texto de apoio. Não substituir texto por ícone e não depender apenas da cor ou do símbolo para comunicar significado.
- O meio de transporte e a duração dos deslocamentos pertencem à representação do percurso entre as bases, não ao ícone do card. Não inserir meio de transporte no card sem que o dado esteja ligado a um deslocamento específico e validado.
- O piloto inicial é o roteiro do Egito. Validar legibilidade, consistência e responsividade em desktop e celular antes de aplicar o padrão aos demais roteiros.

## 2.6 Conectores de transporte entre cidades-base

- Quando houver deslocamentos entre cidades-base, apresentá-los como conectores visuais **entre** os cards, nunca como atributo da cidade de origem ou destino.
- Os conectores devem seguir a ordem real de `bases`. Cada item de `transfers` representa exclusivamente o trecho entre uma base e a próxima; não criar conector após a última base.
- Definir os dados no front matter do roteiro: `icon`, `icon_label`, `label` e, quando pertinente, `status`. O campo `detail` pode ser mantido como anotação complementar da fonte de planejamento, mas não deve ser exibido no conector visual.
- O conector publicado deve conter somente quatro elementos, nesta ordem: ícone do meio de transporte, rótulo da modalidade (`label`), origem → destino e situação (`status`). O percurso já é identificado pelo par de cidades; não repetir rota ou explicações em texto auxiliar.
- A situação deve ser curta e inequívoca, por exemplo “A confirmar” ou “Em avaliação”. Não usar o selo para sugerir compra, reserva ou operação confirmada sem evidência.
- Informações complementares — duração, frequência, custo, horários, justificativa da alternativa ou condições operacionais — permanecem no documento de planejamento e nas seções detalhadas pertinentes. Não as duplicar no conector visual.
- Um meio de transporte previsto no desenho da rota não equivale a passagem comprada ou operação confirmada. Não usar linguagem de reserva ou confirmação sem evidência.
- Em desktop e telas estreitas, apresentar cidades e conectores em uma única sequência vertical, centralizada e na ordem real do percurso. Cada conector fica imediatamente entre a cidade de origem e a próxima cidade.
- Todos os cards de cidades-base devem ter exatamente a mesma largura dentro da página, independentemente da quantidade de noites, extensão do texto, posição na sequência ou quantidade total de bases. Usar largura responsiva com limite máximo compartilhado de **480px**, sem variar a largura por card.
- A altura dos cards deve ser automática, determinada pelo conteúdo de cada cidade. Descrições mais longas podem fazer o card crescer verticalmente; cards com pouco texto permanecem naturalmente mais baixos. Não impor altura fixa, altura mínima artificial ou preenchimento para igualar a altura entre cards.
- Os conectores devem ocupar a mesma largura máxima dos cards, mas manter conteúdo compacto e centralizado; não devem formar colunas laterais nem deslocar os cards.
- Em telas estreitas, cards e conectores usam a largura disponível do contêiner, preservando a igualdade entre cards e a sequência vertical. Não converter conectores em faixas horizontais laterais.
- Para N cidades-base consecutivas, existem N−1 posições de conectores. O último card nunca recebe conector de saída.
- Quando uma posição intermediária não tiver item correspondente em `transfers`, apresentar um conector textual neutro “Deslocamento a definir”, com origem e destino. Não inferir ícone, modalidade, duração, custo ou estado.
- Se houver apenas uma cidade-base, apresentar somente o card, sem gerar colunas ou conectores adicionais.
- O piloto inicial é o roteiro do Egito. Validar sequências com duas, três, quatro, cinco e mais de cinco bases, além de trecho sem dados de transporte, em desktop e celular antes de aplicar o padrão aos demais roteiros.


## 2.7 Linha do tempo do roteiro diário

- Apresentar o calendário diário como uma linha do tempo vertical, cronológica, com um marcador numerado por dia e um card de conteúdo associado.
- Usar dados estruturados no front matter do roteiro (days) e o include compartilhado trip/daily-timeline.html. Não manter uma tabela paralela com os mesmos dias na publicação.
- Cada dia deve identificar claramente: número, cidade/base ou situação de trânsito, tipo de jornada e atividade principal.
- O título do card deve resumir a atividade ou deslocamento; a descrição deve preservar as decisões e ressalvas existentes no documento-fonte.
- Quando a divisão por períodos estiver definida, apresentar manhã/tarde/noite em blocos compactos. Não inventar horários exatos nem dividir todos os dias artificialmente.
- Exibir a noite associada ao dia em selo discreto, com cidade e contagem (por exemplo, “Noite 2/5”). Dias sem pernoite no destino — voos, trânsito ou chegada final — recebem identificação de dia, sem inventar hospedagem.
- Apresentar modalidade de transporte com ícone e texto somente quando houver um deslocamento definido no planejamento. O ícone é complementar e não substitui a descrição textual.
- A modalidade deve vir de dados canônicos tipados: `Activity.mobility_modes` para mobilidades associadas a uma atividade, `TransportLeg.mode` para trechos e `Excursion.transport_mode` para excursões. `mobility_modes` registra somente modalidades efetivamente previstas, não alternativas ainda em aberto.
- `DailyTimeline` não interpreta `notes`, títulos ou rótulos para inferir modalidade. Notas operacionais permanecem intactas e não substituem os campos estruturados.
- Destacar notas operacionais relevantes, como excursões longas, margem de recuperação, dependência de horário ou transporte ainda em avaliação, sem transformar sugestões em decisões confirmadas.
- Distinguir visualmente dias de chegada, visitas, excursões, deslocamentos e recuperação por meio de rótulos textuais; não depender apenas de cor.
- A linha vertical deve conectar os marcadores, permanecer atrás deles e não atravessar os cards. Os cards devem ter altura natural conforme o conteúdo.
- Em desktop e celular, preservar a ordem cronológica, alinhamento dos marcadores, leitura confortável, contraste e ausência de rolagem horizontal. Em telas estreitas, empilhar períodos e permitir que o cabeçalho se reorganize.
- Não adicionar imagens a todos os dias por padrão. Reservar fotografias para casos em que agreguem valor e não repitam a galeria ou os cards de atrações.
- O piloto é o Egito. Validar todos os 16 dias, a contagem das 13 noites, os dias sem pernoite e os dias de deslocamento antes de replicar o componente em outros roteiros.


## 2.8 Seção de transportes

- O título editorial da seção é **“Transportes”**. Não separar o título principal em “internacionais e internos”; a organização interna deve distinguir voos internacionais, deslocamentos entre cidades-base, transporte local e excursões/deslocamentos especiais.
- Abrir a seção com um **resumo compacto do percurso**, antes das fichas. O resumo deve mostrar apenas a sequência principal de deslocamentos entre origem, cidades-base e retorno, com ícones de modalidade, origem/destino e situação curta. Excursões opcionais não entram na linha principal; podem ser identificadas à parte.
- O resumo é uma síntese de leitura rápida, não substitui os conectores entre cidades-base nem as informações detalhadas. Evitar repetir descrições, tempos e alertas no resumo.
- Em seguida, apresentar **fichas de transporte** agrupadas por função: voos internacionais; deslocamentos entre bases; excursões e deslocamentos especiais; prioridades de contratação/reconfirmação. Não repetir transporte local nesta seção transversal: ele pertence à cidade-base correspondente.
- Quando houver circuito itinerante entre cidades-base, manter a comparação de operador, veículo, etapas, pernoites e condições no painel do próprio circuito, sob o heading funcional “Transporte do circuito”. O `TransportSummary` pode sintetizar essa travessia na sequência principal.
- A subseção transversal “Deslocamentos entre cidades-base” deve conter apenas ligações interurbanas entre bases. Não duplicar nela a ficha de transporte do circuito, mesmo quando o circuito conecte a cidade de saída à cidade de chegada.
- Transporte urbano e bate-voltas de uma base permanecem nos painéis da cidade de origem. Não criar parágrafo transversal apenas para explicar essa alocação; a introdução de “Transportes” deve ser concisa e comum aos pilotos.
- “Contratação e reconfirmação” mantém o mesmo título e nível nos roteiros. O checklist é específico ao destino e consolida ações pendentes de voos, transportes interurbanos, circuitos, operadores e serviços locais; não repete a comparação de modais nem transforma hipóteses em reservas.
- Cada ficha deve identificar claramente o trecho ou área, modalidade, situação e recomendação quando sustentada. Incluir duração e custo somente quando pesquisados; distinguir tempo embarcado de tempo porta a porta.
- Comparar alternativas em tabela compacta apenas quando houver opções reais e relevantes. Usar critérios pertinentes ao trecho: duração total, custo, conforto, frequência, bagagem, terminais, flexibilidade e risco de conexão. Não criar comparações artificiais.
- Para trechos com várias modalidades, usar blocos comparativos empilhados: modalidade em destaque, duração em evidência tipográfica, avaliação curta e tag discreta apenas na alternativa preferencial. A recomendação deve ser justificada no próprio bloco ou em nota imediatamente abaixo.
- No cabeçalho da ficha de deslocamento, manter ícone, rota e subtítulo funcional. Não repetir ali o status da modalidade quando a preferência já estiver marcada no bloco comparativo; em especial, não usar tags como “Preferencial: voo” no cabeçalho e “Preferencial” novamente na alternativa.
- Manter alternativas em blocos visualmente neutros; reservar o tratamento suave de destaque para a opção recomendada. Não transformar os blocos em botões nem depender apenas da cor para indicar preferência.
- Não inserir tabelas Markdown dentro de `<div class="transport-card" markdown="1">` quando o conversor não as processar corretamente. Se a tabela aparecer como texto literal (por exemplo, barras verticais), substituir por estrutura HTML semântica ou componente compartilhado; não contornar o problema com caracteres ou parágrafos corridos.
- Transporte local deve ser organizado dentro da cidade-base correspondente e indicar modalidades úteis, acesso às atrações, quando transfer/motorista/guia é mais prático e quais condições precisam ser confirmadas. A publicação estruturada usa `LocalTransportEditorial` com exatamente uma referência de cidade-base por registro; cada alternativa mantém modalidade, papel de recomendação, quando usar, custo/escopo, duração, frequência, conforto, limitações e Evidence. A seção é o último bloco local, usa `TransportComparison` e não se repete em Execução → Transportes. Só criar a subseção quando houver conteúdo relevante; não manter uma lista global de transporte urbano nem cabeçalho sem conteúdo.
- Excursões longas e deslocamentos especiais devem ter ficha própria quando afetarem o calendário, o descanso, a contratação ou a segurança. Explicitar duração, ponto de partida/retorno, inclusões e dependências operacionais.
- Alertas e recomendações devem ficar junto ao trecho a que se referem. Evitar repetir a mesma advertência em parágrafos consecutivos ou em blocos diferentes; preservar a informação mais completa uma única vez.
- As tags das alternativas de transporte usam quatro categorias semânticas explícitas, definidas por classe no HTML e nunca inferidas pelo texto: `preferred` (preferencial/modal-base recomendada), `alternative` (alternativa viável), `conditional` (alternativa condicionada, não validada ou ainda em avaliação) e `informational` (característica operacional sem recomendação). Cada categoria tem tratamento visual próprio — verde, azul, âmbar e neutro, respectivamente — com contraste legível e rótulo textual sempre presente.
- O card recebe `transport-option--preferred` somente quando a alternativa é efetivamente a recomendação principal; a tag correspondente recebe `transport-option__tag--preferred`. As demais categorias não recebem o fundo de card preferencial. Não classificar como preferencial uma descrição meramente factual, como “rede estruturante” ou “rede pública integrada”. Não sugerir compra, reserva ou operação confirmada sem evidência.
- **Texto das tags — vocabulário controlado obrigatório:** toda tag começa por um prefixo fixo correspondente à classe semântica: “Opção principal” (`preferred`), “Alternativa viável” (`alternative`), “Uso condicionado” (`conditional`) ou “Informativo” (`informational`). Quando acrescentar valor, completar com “ · ” e uma função, vantagem ou condição factual curta.
- Não usar rótulos vagos ou promocionais (“mais prático”, “essencial”, “boa opção”, “recomendado no centro histórico”, “premissa econômica”, “modal-base”) sem explicitar a função/condição. A justificativa completa permanece no texto do card; não criar justificativas que não estejam sustentadas no roteiro.
- Se não houver complemento objetivo, publicar somente o prefixo fixo. A classe HTML define a categoria; o texto não a substitui. Manter o rótulo curto, com estrutura e vocabulário comparáveis entre Egito e Marrocos.
- Fichas usam o sistema visual compartilhado: fundo de card, borda discreta, cantos arredondados, espaçamento consistente, ícones contidos e tags suaves. Não usar sombras, fundos saturados, botões falsos ou cards de altura fixa.
- Em desktop e celular, fichas devem manter altura natural, leitura confortável e ausência de rolagem horizontal. Tabelas devem ser compactas; em telas estreitas, permitir leitura sem cortar conteúdo.
- A seção deve preservar links e fontes operacionais, com indicação de que horários, preços, regras e disponibilidade precisam ser reconfirmados antes da reserva.
- O piloto é o Egito. Validar resumo, fichas, tabelas, alertas e responsividade antes de replicar a apresentação nos demais roteiros.



- **5.6 — 15/12/2026:** definido contrato semântico de títulos H1–H6, papéis tipográficos e padrão de atribuição de fontes factuais; formalizada a arquitetura de componentes reutilizáveis, com critérios de extração, responsabilidades, contrato mínimo, acessibilidade e evolução gradual usando o Egito como piloto. Mantidos componentes específicos em vez de um card universal.

- **5.7 — 15/12/2026:** definida a arquitetura editorial centrada nas cidades-base: conteúdo local reunido por base, regras para pernoites/bate-voltas/paradas, conteúdo transversal, hierarquia visual e semântica, estados de pesquisa e preservação durante migração. O Egito permanece como piloto; replicação depende de revisão e aprovação.

- **5.8 — 15/12/2026:** corrigido e detalhado o contrato semântico H1–H6 para refletir a arquitetura por cidade-base: H3 para bases/agrupamentos, H4 para subseções, H5 para fichas e H6 para detalhamentos reais. Incluídas regras para agrupamentos transversais, bate-voltas, excursões, paradas de passagem e validação no DOM.


- **5.9 — 15/12/2026:** transporte local consolidado dentro de cada cidade-base e removido da seção transversal de Transportes. A subseção local passa a ser condicional: omitir integralmente quando não houver orientação operacional relevante; manter no transversal apenas deslocamentos internacionais/intermunicipais, conexões e excursões especiais.


- **5.10 — 15/12/2026:** definido padrão editorial próprio para bairros/regiões e hospedagens: card territorial com recomendação principal e alternativas; card de propriedade com prioridade editorial independente do estado de validação; iconografia funcional sempre acompanhada de rótulos; aplicado como piloto no Egito.

- **5.11 — 16/12/2026:** refinada a apresentação de bairros e hospedagens após revisão visual do Egito: destaque territorial mais perceptível sem excesso decorativo; escopo da síntese visual explicitado; tabelas mais concisas sem perda de evidência; cotações separadas por bloco identificadas no card; separação visual entre hospedagem e bate-voltas.

- **5.12 — 16/12/2026:** corrigida a cobertura dos estilos de cabeçalhos Markdown após a introdução dos wrappers `.trip-city-section`; os estilos de H4/H5 agora alcançam os títulos locais dentro das seções sem sobrescrever cabeçalhos internos de componentes.

- **5.13 — 16/12/2026:** padronizada a apresentação de seções transversais: títulos principais concisos e linhas secundárias explicativas discretas, sem competir com a hierarquia dos capítulos.

#

## 3.5 Sistema de design tokens e propriedade dos componentes

- A camada de tokens de implementação está catalogada em [Design Tokens — sistema visual do site](./Design_Tokens.md) e centralizada em `:root` de `assets/main.scss`.
- Usar nomes semânticos por intenção (texto principal/secundário, superfície, estado, espaço, forma, foco e movimento), nunca nomes vinculados a um componente.
- Antes de criar um valor visual, procurar token existente. Se não houver correspondência semântica adequada, propor um token global e documentar finalidade, valor, contraste/uso e compatibilidade; não criar aliases redundantes apenas para evitar uma decisão de design.
- Tokens globais podem ser compartilhados. HTML, classes estruturais, condicionais Liquid e regras de layout permanecem exclusivos de cada componente. Não selecionar ou estilizar um componente por meio das classes estruturais de outro.
- Similaridade visual não justifica compartilhar DOM ou classes. Repetições intencionais de declarações de base são preferíveis a acoplar componentes independentes.
- Breakpoints são convenções documentadas, não custom properties CSS usadas em media queries (CSS não permite usar variáveis comuns nesse contexto). Preservar os pontos de quebra já validados, salvo revisão visual explícita.
- Estados interativos devem ter foco visível, contraste suficiente, rótulo textual e comportamento por teclado. Não depender exclusivamente de cor, hover ou animação.
- A migração inicial de `food-card` e `restaurant-card` é uma prova de conceito: preservar os dois layouts, os parâmetros Liquid, a hierarquia e os comportamentos existentes; substituir valores comuns por tokens semânticos e remover seletores estruturais compartilhados.
- Validar o HTML renderizado e a aparência em desktop e mobile, incluindo fallback horizontal 13:8 e chips de restaurante após a descrição. Uma alteração no componente de pratos não pode modificar o card de restaurante, e vice-versa.

## 3.4 Painel de situação de visto

- O painel de visto é um componente especializado de preparação, exibido após os indicadores essenciais da viagem e antes do mapa geral.
- Deve distinguir requisito de entrada, modalidade aplicável à nacionalidade, estado da solicitação, custo, validade do passaporte, documentos exigidos, fonte oficial, data da consulta e ação de reconfirmação.
- Aplicar o painel também quando houver isenção de visto: indicar explicitamente a dispensa e o limite de permanência, sem sugerir solicitação ou emissão. Para isenção, o campo de custo deve dizer “Não se aplica — entrada isenta de visto”, nunca “grátis” como se fosse uma tarifa de visto.
- O estado “disponível para solicitação” não significa visto solicitado, emitido ou aprovação garantida. Não apresentar tarifa como custo pago ou reserva.
- Usar fonte oficial do país de destino para elegibilidade, modalidade, tarifa e documentos. Registrar a data de consulta e orientar reconfirmação antes da solicitação e do embarque.
- O painel resume a situação; a seção de preparação mantém instruções e checklist completos. Não remover nem duplicar desnecessariamente os detalhes.
- O componente deve usar um aside nomeado, links descritivos, texto legível sem depender de cor/ícones e grade responsiva com uma coluna em telas estreitas.
- O VisaCard pode exibir procedure_url + procedure_label como link de ação oficial opcional; não substituir fonte, data, estado ou reconfirmação e não repetir o procedimento em prosa quando o link e o painel já o comunicarem.

### Informações práticas e contatos de emergência
- Agrupar orientações em PracticalInfoCard por tema (cultura, segurança, saúde, acessibilidade, leis e contingências) quando isso melhorar a consulta. Não fragmentar cada parágrafo em card; manter listas longas separadas por assunto e preservar conteúdo específico.
- **Densidade e utilidade:** a seção deve funcionar como consulta rápida durante a viagem, não como manual exaustivo ou checklist de preparação. Priorizar de 3 a 4 cards complementares, com até 3 ou 4 recomendações curtas por card; usar parágrafo curto quando a informação não exigir lista. Não é uma cota rígida: conteúdo legal, sanitário ou de segurança indispensável deve ser preservado, mas resumido sem perder condições ou riscos.
- Selecionar recomendações acionáveis e específicas do destino. Eliminar conselhos genéricos, redundâncias, explicações metodológicas e itens que o viajante dificilmente lembrará ou consultará. Não separar automaticamente instruções por gênero; mencionar riscos específicos quando houver evidência, em linguagem objetiva e sem transferir responsabilidade à pessoa exposta.
- Colocar cada orientação no contexto em que será usada: contratação e requisitos de excursão junto ao circuito/operador; cuidados de deslocamento junto ao transporte; requisitos de acesso junto à atração ou hospedagem; documentos junto à entrada; números junto aos contatos. A seção prática mantém apenas a síntese e os lembretes transversais.
- Usar um único contêiner practical-grid contínuo por seção e ordenar os cards para preencher a grade sem criar linhas isoladas entre grupos. Não abrir grades independentes para cada tema.
- Alertas de viagem que afetem o roteiro usam Alert com severidade, escopo geográfico, data de verificação e fonte. Cautela elevada deve ser warning, não critical, salvo evidência de risco imediato/impeditivo. Não exibir nota genérica como alerta.
- Usar EmergencyContact nos dois pilotos e em roteiros futuros com contatos operacionais. Agrupar emergência nacional, contatos locais por cidade e assistência consular; associar cada número à cobertura e observações confirmadas.
- Se fontes divergirem em números de emergência, registrar a divergência explicitamente. Não atribuir diferença a celular/fixo, rede ou telefone estrangeiro sem confirmação primária; orientar reconfirmação local e alternativa de acionamento pelo hotel/operador.
- Não criar checklist de segurança universal. Manter checklist separado apenas quando cada item for ação verificável, não redundante e não tiver melhor localização junto ao documento, excursão, transporte ou contato correspondente.

- Agrupar orientações em PracticalInfoCard por tema (cultura, segurança, saúde, acessibilidade, leis e contingências) quando isso melhorar a consulta. Não fragmentar cada parágrafo em card; manter listas longas separadas por assunto e preservar conteúdo específico.
- Alertas de viagem que afetem o roteiro usam Alert com severidade, escopo geográfico, data de verificação e fonte. Cautela elevada deve ser warning, não critical, salvo evidência de risco imediato/impeditivo. Não exibir nota genérica como alerta.
- Usar EmergencyContact nos dois pilotos e em roteiros futuros com contatos operacionais. Agrupar emergência nacional, contatos locais por cidade e assistência consular; associar cada número à cobertura e observações confirmadas.
- Se fontes divergirem em números de emergência, registrar a divergência explicitamente. Não atribuir diferença a celular/fixo, rede ou telefone estrangeiro sem confirmação primária; orientar reconfirmação local e alternativa de acionamento pelo hotel/operador.
- Não criar checklist de segurança universal. Manter checklist separado apenas quando cada item for ação verificável, não redundante e não tiver melhor localização junto ao documento, excursão, transporte ou contato correspondente.


- **5.17 — 16/12/2026:** definido o cabeçalho horizontal dos cards de orientação prática: ícone à esquerda do título, alinhamento vertical, descrição abaixo e manutenção do padrão em telas estreitas. Regra aplicada aos cards de cultura, etiqueta e segurança do piloto Egito; não altera os contratos visuais de atrações, gastronomia ou hospedagem.

### Cards de orientação prática com iconografia

Para cards informativos curtos, como cultura, etiqueta, segurança e recomendações locais:
- Compor o cabeçalho em uma linha: ícone à esquerda e título imediatamente ao lado, alinhados verticalmente ao centro.
- Manter o ícone em área fixa e discreta (aproximadamente 40–44 px), com fundo suave e sem competir com o título.
- Posicionar a descrição abaixo do cabeçalho, ocupando toda a largura interna do card.
- Preservar o cabeçalho horizontal também em telas estreitas; permitir quebra natural do título sem deslocar o ícone para uma linha independente.
- Manter borda, fundo, raio e espaçamento coerentes com os demais cards do roteiro.
- Não aplicar automaticamente esse padrão a cards de atrações, culinária ou hospedagem, que seguem seus próprios componentes e contratos visuais.

## Contratos editoriais consolidados — piloto Egito (5.18)

Os componentes mantêm identidades próprias e pesos visuais distintos. Esta regra complementa os contratos existentes; não autoriza uma migração automática dos demais roteiros.

### Atrações — componente de destaque
- Manter o card de atração em largura integral, com imagem protagonista, prioridade, síntese, indicadores úteis e detalhamento condicional. Não converter a lista em colunas nesta rodada: o contrato vigente exige largura integral e uma coluna de detalhes.
- Priorizar os indicadores úteis e sustentados, nesta ordem: **Duração estimada → Funcionamento → Quando visitar → Ingresso/custo → Esforço físico**. Os quatro primeiros são os indicadores principais; esforço físico é um **quinto indicador opcional**, exibido somente quando acrescentar informação prática para decidir ou preparar a visita. Omitir campos sem informação confiável.
- Quando exibido, esforço físico usa `footsteps.svg` e o componente compartilhado `components/indicator.html`, com rótulo, valor e nota auxiliar. A caixa mantém o mesmo fundo, borda, raio, tipografia, alinhamento do ícone à direita e comportamento responsivo dos demais indicadores.
- Informar caminhada, escadas, inclinações, tipo de piso, exposição climática e acessibilidade na nota do indicador ou nas informações complementares. Não usar avaliação genérica sem base; quando a intensidade não puder ser estimada, preferir descrição objetiva do percurso.
- Não repetir no disclosure o valor e a nota já apresentados no indicador. Detalhes adicionais sobre percurso, barreiras e acessibilidade podem permanecer nas subseções quando acrescentarem contexto relevante.
- Distinguir duração da visita, horário de funcionamento e janela sazonal. Não usar ícones visualmente equivalentes para conceitos diferentes.
- **Quando visitar:** apresentar `best_visit_window` como valor principal, curto e objetivo (período sazonal ou momento recomendado). Quando houver justificativa, nuance ou orientação subjetiva, armazená-la separadamente em `best_visit_window_note` e apresentá-la como nota complementar em tipografia menor. Não concatenar período e narrativa no valor principal, não inferir um período a partir de texto livre e não inventar período quando a fonte não o sustentar. Se o registro ainda não tiver complemento, exibir apenas o valor objetivo; registros com narrativa sem período objetivo devem ser revisados na fonte editorial, não resolvidos por heurística no renderer.
- Links de operação devem ser identificados com precisão: “Site oficial”, “Ingressos oficiais” ou “Visitação oficial”. Não chamar agregador, diretório ou OTA de fonte oficial.

### Gastronomia — pratos e bebidas compactos
- Manter peso visual inferior ao das atrações: imagem menor, descrição curta e poucos indicadores.
- Ordem dos fatos: **Perfil/tipo → Momento de consumo → Relação com destino/região**. Detalhes devem priorizar ingredientes/preparo, modo de consumo e onde encontrar, sem repetir integralmente a ficha do estabelecimento.
- Alertas de alergênicos e restrições relevantes permanecem visíveis; compactação não autoriza remover ressalvas.

### Restaurantes — variante própria, não card de prato
- Restaurante permanece como subseção de Gastronomia, mas sua ficha deve ser visualmente mais compacta que a atração e estruturalmente distinta da ficha de prato.
- Ordem principal: **Especialidade/menu → Localização → Faixa de preço**, somente quando houver evidência. Horários, pagamento, reserva e observações operacionais ficam em linha prática secundária, conforme relevância.
- Faixa geral do estabelecimento não se confunde com preço de um prato. Informar moeda, base (por pessoa, prato ou refeição), data e fonte; não inferir faixa por um único item.
- Consolidar “Oferta e menu” e “Antes de ir” em um bloco conciso de “Menu e informações práticas”, preservando divergências e ressalvas que afetem a visita.
- Links devem distinguir “Site oficial”, “Menu oficial” e “Reservas oficiais”. Canais de terceiros devem ser identificados como tais. Link não significa disponibilidade nem reserva confirmada.

### Hospedagem — comparação escaneável
- Separar a análise territorial de bairros/regiões dos dados de cada propriedade.
- Ordem de leitura do card: **Nome + região → selo de prioridade editorial → avaliação (nota, volume, plataforma e data) → unidade/privacidade → preço total e datas → condições e pendências**. O estado de validação não aparece no cabeçalho; permanece nos metadados e nas pendências.
- Prioridade editorial, elegibilidade, seleção e reserva são estados diferentes e não podem ser fundidos.
- Distinguir “Site oficial”, “Reservas oficiais” e canal de terceiro. Não rotular OTA como canal oficial da propriedade.

### Iconografia semântica
- Usar um vocabulário consistente: duração (cronômetro), funcionamento (relógio/calendário), sazonalidade (sol/nascer do sol ou calendário sazonal), ingresso (ticket), esforço físico (pegadas), gastronomia/especialidade (talheres), localização (pin), preço (etiqueta/moeda), avaliação (estrela) e reserva (calendário/reserva).
- O rótulo textual permanece obrigatório. Ícone é apoio, não substituto da informação.
- Antes de adotar biblioteca externa, priorizar correção dos SVGs próprios e eliminar duplicações visuais/semânticas; só propor dependência quando houver benefício demonstrável de cobertura, consistência ou manutenção.
- A validação deve conferir ícone, rótulo, tamanho, alinhamento e comportamento em desktop/mobile.



### 5.19 — Detalhamento recolhível nas fichas de atrações

- Nas fichas de atrações, manter cabeçalho, imagem, introdução, bloco “O essencial” e indicadores sempre visíveis.
- Reunir todas as subseções editoriais posteriores aos indicadores em um único disclosure nativo `<details>`, inicialmente fechado, com o resumo “Detalhes da visita e contexto”.
- Dentro do disclosure, preservar a ordem, os títulos e todo o conteúdo das subseções existentes; não resumir, apagar ou reescrever conteúdo factual durante a migração.
- O disclosure é único por atração. Não criar um controle independente para cada subseção.
- Informações essenciais para decidir ou executar a visita — alertas críticos de segurança, restrições de acesso, indisponibilidade, condições que possam inviabilizar a visita e ressalvas relevantes de custo/funcionamento — devem permanecer visíveis na introdução/indicadores ou ser sinalizadas também fora do disclosure. Não esconder alertas críticos exclusivamente no conteúdo recolhido.
- Usar o elemento nativo `details/summary` para interação por teclado e leitores de tela; manter foco visível, indicação visual de expandido/recolhido e comportamento responsivo.
- Aplicação inicial: piloto Egito. Não migrar outros roteiros sem revisão e aprovação.


### 5.20 — Sinal visual unificado dos toggles

- Todos os disclosures de componentes editoriais usam o mesmo affordance: **“+” no estado fechado e “−” no estado aberto**, posicionado à direita do rótulo.
- O marcador nativo do navegador deve ser ocultado para evitar duplicidade; o texto do resumo continua identificando o conteúdo.
- Preservar semântica nativa `details/summary`, foco visível e interação por teclado. O sinal gráfico não substitui o rótulo acessível.
- Aplicar aos componentes de atrações, pratos/bebidas e restaurantes; não alterar o conteúdo que cada toggle agrupa.


### 5.22 — Imagens contextuais de regiões e links oficiais de ação

- `region-card.html` aceita imagem contextual opcional com origem, autoria, licença e texto alternativo; não usar imagem genérica nem imagem de atração isolada para representar um bairro.
- Fichas de atrações aceitam link de ação oficial opcional, com rótulo explícito. Omitir quando não houver canal oficial verificado.
- Fichas de restaurantes distinguem site oficial, menu oficial e reservas oficiais por campos próprios; não rotular diretórios ou agregadores como canais oficiais.
- O piloto no Egito usa fotografia licenciada do centro do Cairo no card de Downtown/Qasr el-Nil. Outras regiões permanecem sem imagem até haver fotografia pertinente com licença verificada.
- Corrigido o SVG de esforço físico para representar pegadas; mantida a biblioteca SVG própria, sem dependência externa.


### 5.24 — 16/12/2026: biblioteca local de ícones

- A biblioteca funcional de ícones fica em `assets/icons/` e é documentada em [Design Tokens — Sistema Visual](./Design_Tokens.md), seção 7.
- Usar os SVGs locais para duração, funcionamento, sazonalidade, ingresso, esforço físico, culinária, momento de consumo, localização, preço, avaliação, reserva, hospedagem, transporte, conveniência e compromissos.
- Não adicionar dependência externa para iconografia enquanto a biblioteca local atender ao vocabulário necessário.
- Preservar o mesmo desenho-base (viewBox 24 × 24, traço arredondado e cor de acento); imagens decorativas usam `alt=""` e `aria-hidden="true"` e nunca substituem o rótulo textual.
- O esforço físico é um quinto indicador opcional na grade de atrações, depois de ingresso/custo; exibi-lo apenas quando acrescentar informação prática.
- O piloto substitui os emojis funcionais nos cards de regiões e hospedagem por SVGs locais, sem alterar conteúdo, dados ou decisões do roteiro.


### 5.25 — 16/12/2026: aplicação dos ícones semânticos no piloto Egito

- Aplicar `timer.svg` à duração estimada das atrações; manter `clock.svg` para funcionamento, `sunrise.svg` para janela sazonal e `ticket.svg` para ingresso.
- Aplicar `footsteps.svg` ao quinto indicador opcional de esforço físico, quando houver informação útil. Manter detalhes adicionais de percurso no disclosure sem repetir valor e nota do indicador.
- Nos cards de pratos e bebidas, usar `meal-time.svg` para momento de consumo; manter `utensils.svg` para perfil culinário e `map-pin.svg` para relação/localização territorial.
- Nos cards de restaurantes, usar `price-tag.svg` para faixa de preço; manter os ícones de especialidade, localização e funcionamento conforme seus significados. Não inserir ícone de avaliação ou reserva sem dado/campo correspondente.
- Em `region-card`, usar `train.svg`, `shopping-bag.svg` e `footsteps.svg` nos três fatos equivalentes de acesso, conveniência e limitações/deslocamentos; todos usam o padrão `.region-card__fact`, com ícone à esquerda, título e descrição. Não usar `components/indicator.html` nesse card. Não usar `.atlas-caution` para trade-offs rotineiros de região. Em `stay-card`, usar `bed.svg` como identificação da propriedade. Para a subseção de pagamento dos restaurantes, usar `credit-card.svg`; os quatro títulos de subseção devem ter ícone contextual, inclusive Pagamento. Não inserir ícones de avaliação ou reserva sem dado correspondente.
- Preservar o tamanho de exibição por componente: 24 px em `experience-card` e `restaurant-card`, 16 px nos chips de `food-card`, 1.1 rem nos fatos de `region-card` e 1.15 rem no ícone de `stay-card`. O viewBox continua `24 × 24` em todos os arquivos.
- Todo ícone permanece decorativo (`alt=""`, `aria-hidden="true"`) e acompanhado do rótulo textual. Não alterar valores, fontes, ressalvas, ordem dos fatos, classes, HTML estrutural ou contratos independentes de `experience-card`, `food-card`, `restaurant-card`, `region-card` e `stay-card`.
- O piloto cobre fichas de atrações, pratos/bebidas, restaurantes, regiões e hospedagem no arquivo Egito. Validar os caminhos locais, HTML renderizado, testes automatizados, build e responsividade antes de replicar em outros roteiros.

### 5.26 — 16/12/2026: consolidação de tipografia e biblioteca SVG

- Consumir `--atlas-font-body` para corpo, interface, controles e texto funcional; consumir `--atlas-font-display` para títulos editoriais e valores destacados. Não repetir pilhas de fontes diretamente nos seletores.
- Consumir `--atlas-line-height-body` para a entrelinha global de leitura. O valor do token deve refletir a apresentação validada existente; não alterar ritmo tipográfico incidentalmente durante a tokenização.
- Manter Manrope nos títulos editoriais e a pilha sem serifa do sistema no corpo. A consolidação centraliza a implementação sem redesenhar a identidade visual.
- Consolidar regras duplicadas de seletores preservando o resultado efetivo da cascata. Antes de remover uma declaração posterior, incorporar seus valores finais à regra canônica.
- A biblioteca funcional usa SVGs locais com viewBox `0 0 24 24`, traço arredondado de `1.8` e cor de acento `#37685b`. Os rótulos textuais permanecem obrigatórios.
- Arquivos canônicos para duração, esforço físico e momento de consumo: `timer.svg`, `footsteps.svg` e `meal-time.svg`. `clock.svg` fica reservado a horários de funcionamento. Não recriar variantes semanticamente equivalentes (`stopwatch.svg`, `footprints.svg`, `meal.svg`).
- Ícones sem adoção no piloto, mas com semântica distinta e documentada — avaliação, reserva e compromissos — permanecem disponíveis; ausência de uso não é, por si só, motivo para remoção.
- Validar referências locais, SVGs, build e comportamento visual em desktop/mobile. Não alterar a estrutura, os dados ou os contratos independentes de `experience-card`, `food-card`, `restaurant-card`, `stay-card` e `region-card`.

### 5.27 — 16/12/2026: aplicação da escala tipográfica

- Usar `--atlas-font-size-xs/sm/md/lg` quando o tamanho pretendido corresponder exatamente aos valores da escala semântica; não manter valores literais repetidos sem necessidade.
- Preservar tamanhos fluidos (`clamp()`) e medidas específicas de componentes quando representarem uma hierarquia própria, sem forçá-los a um token aproximado.
- Usar `--atlas-line-height-tight` para títulos e valores destacados com entrelinha compacta; manter `--atlas-line-height-body` como referência global de leitura.
- A adoção dos tokens deve preservar os valores computados e não pode alterar a hierarquia visual ou o comportamento responsivo.


## Clareza dos indicadores de momento de consumo
- Para indicar **momento/tipo de refeição** em cards gastronômicos, utilizar `assets/icons/meal-time.svg`, com relógio circular e talheres integrados.
- Reservar `clock.svg` exclusivamente para horário de funcionamento; reservar `utensils.svg` para perfil/especialidade culinária.
- A composição aprovada de relógio com talheres distingue visualmente o momento da refeição do horário operacional do estabelecimento.
- Não confundir momento de consumo com horário de funcionamento; cada conceito deve manter rótulo e ícone próprios.

### 5.29 — 16/12/2026: leitura progressiva dos cards de bairros e hospedagem

- Aplicados os três critérios de comparação: dados essenciais sempre visíveis; explicações extensas em disclosure nativo recolhível; alertas, restrições e condições importantes sempre visíveis.
- `region-card` mantém acesso, conveniência e limitações/deslocamentos como indicadores equivalentes na leitura principal; `stay-card` mantém preço/datas, quarto/privacidade, estado e pendências expostos. Detalhes adicionais são opcionais e não escondem ressalvas.

### 5.28 — 16/12/2026: convenção cromática dos títulos de subseção

- Usar `var(--atlas-muted)` nos títulos internos de subseções e nos rótulos que organizam conteúdo dentro de cards e disclosures, incluindo atrações, gastronomia e restaurantes.
- Reservar `var(--atlas-accent-dark)` para títulos principais de cards, nomes de atrações/restaurantes, valores destacados e outros elementos que devam receber maior ênfase visual.
- Usar `var(--atlas-accent)` em elementos de identidade e destaque funcional, como bordas, indicadores e componentes de ação, conforme o contrato de cada componente.
- A distinção é hierárquica: `muted` identifica informação subordinada; `accent-dark` sinaliza conteúdo de maior importância. Não trocar as cores apenas para intensificar um título interno.
- Manter a mesma convenção entre componentes equivalentes. Os títulos internos de `experience-card`, `food-card` e `restaurant-card` devem usar `var(--atlas-muted)`, salvo exceção editorial documentada e aprovada.
- Preservar tipografia, peso, espaçamento, bordas e estrutura ao corrigir apenas a cor. Validar desktop e mobile e conferir o CSS efetivamente aplicado no componente.
- Para momento/tipo de refeição, usar `meal-time.svg`; `clock.svg` identifica funcionamento e `utensils.svg` identifica especialidade/perfil culinário.


### 5.30 — 16/12/2026: refinamento comparativo de bairros, hospedagem e restaurantes

- Em cards de bairros, classificar ressalvas como **compromissos da região** (padrão neutro e compacto), **pontos de atenção** (destaque moderado) ou **atenção importante** (aviso mais evidente). A classificação deve refletir a gravidade real; não tratar todo trade-off como risco.
- O texto de ressalva permanece sempre visível. Não esconder distância, ruído, dependência de transporte, restrições ou riscos em disclosures.
- Em hospedagem, adotar composição comparativa com imagem lateral opcional, selo de prioridade editorial no cabeçalho, avaliação contextualizada e indicadores compactos de preço, localização e acomodação. O estado de validação permanece como metadado/pendência, sem texto auxiliar visível no cabeçalho. A imagem deve ocupar uma fração do card, nunca a largura total no desktop; em mobile, pode passar para a faixa superior.
- Imagens de propriedades só podem ser usadas quando a propriedade estiver identificada corretamente e a origem, autorização/licença e crédito forem verificáveis. Sem imagem adequada, omitir o campo e preservar o layout sem espaço vazio.
- Indicadores são atalhos de leitura, não substituem os dados completos de preço/datas e quarto/privacidade. Não inferir centralidade, categoria, cama, banheiro, serviços, preço ou elegibilidade sem evidência; marcar explicitamente o que precisa de confirmação.
- Em restaurantes, ampliar moderadamente a fotografia lateral (referência desktop: 280–320 px de largura e 175–190 px de altura), mantendo texto ao lado. Em telas estreitas, empilhar imagem e texto sem rolagem horizontal.
- Manter contratos, classes e estilos específicos de cada componente. Compartilhar apenas tokens e princípios de hierarquia; não unificar DOM ou classes estruturais.


### 5.31 — 16/12/2026: padronização dos indicadores e subseções de hospedagem

- Todos os cards de hospedagem exibem três indicadores na mesma ordem: preço, localização e acomodação. Cada indicador reutiliza `components/indicator.html`, com texto à esquerda e ícone à direita; fundo `--atlas-card`, borda `--atlas-line` e raio `--atlas-radius-lg`.
- Quando a evidência não sustentar um valor, explicitar “sem total confirmado”, “endereço a confirmar”, “categoria a confirmar” ou formulação equivalente. Não inferir centralidade, categoria de quarto ou elegibilidade.
- As subseções “Preço e datas” e “Quarto e privacidade” permanecem visíveis, em painéis discretos com fundo neutro, título e ícone à esquerda. São dados essenciais e não devem ser ocultados em disclosures.
- Reservar details/summary para descrição complementar, comodidades, contexto de propriedade e metodologia extensa. Condições, restrições, pendências e alertas permanecem visíveis.
- Indicadores de atrações e restaurantes reutilizam `components/indicator.html`, com texto à esquerda e ícone à direita. **Pratos e bebidas preservam os chips gastronômicos próprios**: ícone à esquerda, texto em linha, cápsula e fundo `--atlas-soft`; não os converter em indicadores informativos. Usar tipografia funcional sem serifa nos indicadores compartilhados; a grade deve quebrar em telas estreitas sem sobreposição ou rolagem horizontal.
- Reduzir a altura das imagens dos cards de bairros para proporção mais panorâmica e altura máxima de 230 px. A imagem identifica a região sem dominar o card.
- Imagem de hospedagem só quando representar a propriedade exata e houver origem, autor e licença reutilizável verificáveis. A imagem do Steigenberger Hotel El Tahrir Cairo pode ser usada com crédito e licença CC BY-SA 4.0; não substituir fotografias de hotéis por imagens genéricas da cidade.
- Preservar a tabela de inventário de evidências separada da síntese visual.


### 5.32 — 16/12/2026: restauração das pílulas e tipografia funcional dos indicadores

- Indicadores de restaurantes, atrações e hospedagem usam a caixa compartilhada `components/indicator.html`, com fundo `--atlas-card`, borda fina, raio `--atlas-radius-lg` e ícone à direita. Os fatos de pratos e bebidas permanecem nos chips gastronômicos originais, sem migração para esse include.
- Rótulos e valores dos indicadores usam exclusivamente `--atlas-font-body` e tamanhos da escala funcional. `--atlas-font-display` fica restrita a títulos editoriais e nomes de cards.
- Valores longos devem quebrar linha dentro da pílula (`overflow-wrap: anywhere`); nunca sobrepor rótulos ou indicadores vizinhos.
- Em desktop, distribuir as pílulas em grade ou flex com largura mínima segura; em mobile, empilhar quando necessário. Não usar uma faixa contínua dividida por linhas verticais como substituta das pílulas.


### 5.33 — 16/12/2026: histórico da consolidação transversal dos indicadores

Registro histórico de decisões anteriores, substituído pelo sistema único vigente da seção 5.37. As referências antigas a fundo neutro suave, ícone à esquerda, tipografia independente por card e estruturas HTML separadas não são instruções atuais e não devem orientar novas implementações.

Permanecem válidos os princípios de legibilidade, quebra de textos longos, uso opcional de notas auxiliares e ausência de dados ou ícones inventados. Para implementação, estrutura, superfície, ícone, tipografia e responsividade, seguir exclusivamente o contrato de 5.37 e o include `components/indicator.html`.


### 5.34 — 16/12/2026: precisão do padrão de pílula

- A caixa do indicador é retangular com cantos arredondados: fundo `--atlas-card`, borda fina e raio `--atlas-radius-lg`; não usar formato cápsula.
- A convenção não determina família, tamanho ou peso tipográfico. Preservar as escolhas tipográficas já existentes em cada componente (atração, prato, restaurante ou hospedagem).
- Manter rótulo, valor e nota na coluna textual à esquerda; ícone à direita, alinhado ao topo.


### 5.35 — 16/12/2026: distinção entre caixa e tipografia dos indicadores

- A caixa do indicador mantém tratamento retangular arredondado: borda fina, fundo `--atlas-card`, espaçamento interno e raio `--atlas-radius-lg`. Não usar formato cápsula (`--atlas-radius-pill`) nem fundo `--atlas-soft` nos indicadores.
- A alteração tipográfica é independente: usar a tipografia funcional sem serifa aprovada para rótulos, valores e notas auxiliares, mantendo a hierarquia interna definida para cada componente.
- Não alterar padding, cor de fundo, borda, distribuição ou estrutura dos componentes ao ajustar a tipografia, salvo necessidade responsiva comprovada.


### 5.37 — 16/12/2026: sistema único de indicadores informativos (vigente)
- A estrutura visual e semântica é centralizada em `_includes/components/indicator.html`; aplica-se aos indicadores informativos de atrações, restaurantes e hospedagem, além de outros fatos explicitamente definidos como indicadores.
- Rótulo, valor e nota à esquerda; ícone à direita, alinhado ao topo. Nota auxiliar abaixo do valor e alinhada à coluna textual, sem sobreposição.
- Caixa única: fundo `--atlas-card`, borda fina `--atlas-line`, raio `--atlas-radius-lg`, padding consistente. Não usar `--atlas-soft` como fundo nem formato cápsula nesses indicadores.
- Rótulo, valor e nota usam `--atlas-font-body`. A variante compacta reduz densidade, sem mudar estrutura ou alinhamento.
- Grades responsivas compartilhadas; duas colunas em telas intermediárias e uma em telas estreitas.
- **Exceção preservada — chips de pratos e bebidas:** os fatos dos cards gastronômicos mantêm o padrão próprio aprovado, com ícone à esquerda, texto em linha, formato de cápsula e fundo `--atlas-soft`. Não migrar esses chips para o include compartilhado nem aplicar a eles a regra dos indicadores informativos.
- Esta regra substitui orientações anteriores conflitantes somente nos indicadores abrangidos; não altera componentes e padrões visuais explicitamente preservados.


### Painéis de atenção, condições e pendências
- Usar `components/alert.html` para condições de hospedagem, alertas alimentares e ressalvas de restaurantes. O domínio fornece título, conteúdo e severidade; não reproduzir classes ou estilos do painel diretamente. Em bairros/regiões, trade-offs cotidianos ficam no terceiro indicador compartilhado; reservar painéis de atenção para riscos ou restrições excepcionais.
- Fundo sempre preenchido: neutro para compromissos cotidianos, warning para riscos/restrições e critical para situações críticas. Não usar fundo transparente.
- O rótulo fica acima do texto; manter borda discreta, ênfase lateral, cantos arredondados e padding consistente.
- A severidade é semântica: não classificar todo trade-off como risco. Conteúdo importante permanece visível, não apenas dentro de `details`.


### 5.40 — 16/12/2026: aplicação transversal da hierarquia de hospedagem no Egito

- Aplicar a mesma ordem editorial em todas as bases e pernoites de conexão: leitura territorial e fontes; comparação com datas, noites, ocupação, teto e critérios eliminatórios; cards de prioridade/alternativas; leitura comparativa; inventário integral em disclosure destacado ao final.
- Em bases com apenas uma propriedade ou sem tabela de inventário, manter a seção de comparação e o estado factual (referência, candidato, pendência), sem criar tabela ou card artificial.
- Cairo inicial e Cairo final são blocos de hospedagem independentes, com datas e tetos próprios; não consolidar suas tarifas como uma única estadia.
- A reorganização editorial não autoriza mudar propriedades, cotações, regiões recomendadas, orçamento, elegibilidade ou estado de decisão.



### 5.39 — 16/12/2026: hierarquia da pesquisa de hospedagem

- A análise territorial e suas fontes ficam junto à comparação de bairros, antes da pesquisa de propriedades.
- Os cards de prioridade e alternativas aparecem antes do inventário completo.
- A leitura comparativa resume diferenças e pendências após os cards.
- O inventário detalhado permanece integral, mas em disclosure nativo destacado ao final do bloco de hospedagem, com título e linha auxiliar; não deve parecer um link solto nem competir com a síntese visual.


### 5.38 — 16/12/2026: ícone próprio para momento de consumo

- `meal-time.svg` identifica o momento/tipo de refeição, com relógio circular e talheres integrados.
- `clock.svg` permanece exclusivo para funcionamento; `utensils.svg` identifica perfil/especialidade culinária.
- Aplicado aos chips de momento/experiência de consumo do Egito, mantendo o layout próprio do `food-card`.

### 5.41 — 16/12/2026: tabelas de evidências em disclosures HTML

- Inventários extensos de hospedagem dentro de `details` devem usar tabela HTML explícita (`table`, `thead`, `tbody`, `tr`, `th`, `td`); não depender de tabela Markdown dentro de HTML bruto, pois ela pode ser exibida como texto corrido.
- Envolver a tabela em contêiner com rolagem horizontal acessível, largura mínima controlada, cabeçalho visualmente distinto, células alinhadas no topo e links legíveis.
- Não repetir um título imediatamente antes do disclosure quando o próprio `summary` já identifica o inventário.
- Preservar todas as linhas, evidências, links, fontes e pendências durante a conversão de apresentação.

### 5.42 — 16/12/2026: padrão visual compacto para cards de hospedagem

- Cards de hospedagem seguem a composição dos cards compactos de restaurantes: imagem à esquerda e conteúdo à direita, com empilhamento em telas estreitas e proporção de imagem 13:8.
- Quando não houver imagem própria, exibir `/assets/images/hotel-placeholder.webp`; o fallback é uma imagem ilustrada de interior de quarto em WebP, decorativa, com `alt=""` e `aria-hidden="true"`.
- Remover o ícone de cama ao lado do título. O nome, a região e o selo de prioridade compõem o cabeçalho; o estado de validação não é renderizado nele.
- Posicionar os indicadores de preço, localização e acomodação logo após a descrição. Usar chips compactos com ícone à esquerda, rótulo, valor e nota auxiliar quando houver, preservando os textos e a informação acessível.
- Não alterar critérios, dados de comparação, estados, fontes, condições ou detalhes da hospedagem ao aplicar a mudança visual.

### 5.43 — 16/12/2026: indicadores compactos de hospedagem pelo componente compartilhado

- Os três indicadores de hospedagem devem continuar usando `components/indicator.html`, com `variant="chip"`; não duplicar a marcação interna do indicador no include de hospedagem.
- A variante `chip` apresenta ícone à esquerda e rótulo, valor e nota auxiliar em superfície compacta, sem alterar o layout padrão dos demais indicadores.
- O grupo de indicadores permanece logo após a descrição do estabelecimento, dentro da coluna de conteúdo do card.

### 5.44 — 16/12/2026: simplificação do fallback de hospedagem

- O fallback de hotel deve seguir a linguagem visual do fallback de restaurante: imagem ilustrada simples e plana, com poucos elementos, formas suaves e paleta neutra/verde-sálvia do projeto.
- Evitar imagens realistas, texturas, excesso de detalhes, textos ou aparência de fotografia. A imagem deve funcionar como placeholder discreto, sem competir com fotografias reais.
- Usar a imagem WebP ilustrada aprovada, otimizada e discreta; não substituir por SVG ou por uma nova ilustração vetorial sem aprovação explícita. O fallback é decorativo, com `alt=""` e `aria-hidden="true"`.

### 5.45 — 16/12/2026: tema ilustrado do fallback de hospedagem

- O fallback de hospedagem representa o interior de um quarto acolhedor, com cama como elemento principal e poucos elementos secundários (por exemplo, cabeceira, travesseiros, mesa lateral ou luminária).
- Não usar fachada, prédio, letreiro ou paisagem urbana como tema principal: o placeholder deve comunicar acomodação/quarto, não arquitetura externa.
- Preservar a imagem aprovada, a proporção 13:8 e a paleta suave do projeto. Exibir com largura máxima de 400 px no desktop e largura disponível no mobile, mantendo a proporção e o empilhamento responsivo até 680 px. Não recriar nem trocar o asset sem aprovação.


### 5.46 — 16/12/2026: cabeçalho enxuto dos cards de hospedagem

- O selo de prioridade editorial deve aparecer sozinho no cabeçalho do card. Não renderizar `stay.status` como texto auxiliar, subtítulo, chip ou segundo selo ao lado dele.
- `stay.status` continua sendo metadado de pesquisa no conteúdo-fonte, mas não é conteúdo de cabeçalho. Preservar suas implicações nas informações de preço, unidade/privacidade e nos blocos de condições/pendências quando aplicável. A ausência do rótulo visual não significa validação concluída nem autoriza alterar o estado da pesquisa.


### 5.47 — 16/12/2026: chips de hospedagem sem títulos visíveis

- A variante `chip` de `components/indicator.html` apresenta o ícone funcional e o valor, sem o título visível da categoria.
- A categoria permanece acessível por `aria-label` e `title`; o valor e eventuais notas/ressalvas continuam completos.
- A ordem dos indicadores de hospedagem permanece preço, localização e acomodação; a posição do grupo permanece logo após a descrição do estabelecimento.
- Não alterar os indicadores em bloco nem os chips gastronômicos, que já seguem seu contrato próprio de ícone e valor.


### 5.48 — 16/12/2026: tipografia compartilhada dos chips

- Restaurantes, comidas/bebidas e hospedagem usam a mesma tipografia nos valores dos chips: `--atlas-font-body`, `.75rem`, peso `650`, line-height `1.35` e cor `--atlas-accent-dark`.
- A regra é aplicada por contrato CSS comum mesmo quando os componentes têm marcação própria. Notas auxiliares mantêm tamanho menor e cor secundária.
- Não alterar fundos, bordas, ícones, espaçamentos ou geometria dos chips nesta padronização.

### 5.49 — 16/12/2026: prioridade visível e status de hospedagem como metadado

- O cabeçalho de `stay-card` exibe somente o selo de prioridade editorial; não renderizar `stay.status` como texto auxiliar, subtítulo, chip ou segundo selo.
- Preservar o estado de validação no conteúdo-fonte e nas pendências decisórias. Sua ausência no cabeçalho não significa validação concluída, elegibilidade, seleção ou reserva.
- Esta regra prevalece sobre descrições anteriores que mencionem prioridade e estado juntos na composição visível.


### 5.50 — 16/12/2026: Manrope nos títulos editoriais

- `--atlas-font-display` passa a usar Manrope, uma família sem serifa distinta da pilha nativa `--atlas-font-body`.
- Corpo, navegação, controles, indicadores, chips, metadados, fontes e legendas continuam usando `--atlas-font-body`.
- Carregar Manrope nos pesos 400, 500, 600, 700 e 800 pelo Google Fonts, com `display=swap` e fallback local sem serifa. O carregamento externo é uma dependência de rede; se indisponível, o site permanece legível com a família de fallback.
- Preservar tamanhos, pesos declarados, entrelinhas, cores e espaçamentos existentes. Ajustes de composição só podem ocorrer após evidência de quebra ou clipping em validação responsiva.
- Não aplicar Manrope aos indicadores e chips: seus contratos funcionais continuam vinculados a `--atlas-font-body`.


### 5.51 — 17/12/2026: contratos visuais compartilhados

- Distingue contratos visuais, componentes de domínio e padrões de composição.
- `RestaurantCard` e `StayCard` podem compor `EntityCard`, `EntityHeader` e `InfoSection`, mantendo independentes dados, campos, regras e estados.

### 5.50 — 17/12/2026: separação dos cards de estabelecimentos

- `RestaurantCard` e `StayCard` permanecem componentes independentes; `EntityHeader` nomeia somente o padrão compartilhado de cabeçalho.
- A hospedagem passa a organizar preço/datas e quarto/privacidade em painéis informativos alinhados à linguagem visual das subseções de restaurante, sem reutilizar campos ou regras gastronômicas. Condições e pendências decisórias continuam expostas.
- A subseção Pagamento de restaurantes recebe o ícone `credit-card.svg`.

- **5.52 — 17/12/2026:** formaliza a escolha semântica dos títulos internos de `InfoSection` conforme a hierarquia do componente chamador e alinha atrações, gastronomia, restaurantes e hospedagem ao mesmo contrato.

- **5.53 — 17/12/2026: ícones de subseções determinados pelo significado**
  - Em `VisitCard`, o ícone de cada subseção é resolvido por chave semântica estável (`route`, `alternatives`, `operating_conditions`, `precautions`, `itinerary_fit`), nunca pelo texto do título ou pela posição.
  - Em `ExperienceCard`, `FoodCard` e `RestaurantCard`, o mapeamento continua baseado no significado do título, nunca em slots posicionais (`detail1`, `detail2` etc.). O include `trip/section-icon.html` recebe a chave semântica para VisitCard e domínio/título nos demais componentes. Títulos não reconhecidos usam `info.svg` como fallback neutro.
  - Títulos e conteúdos continuam independentes dos ícones; reorganizar ou inserir subseções não pode alterar sua representação semântica.
  - `StayCard` mantém seus ícones diretamente associados aos campos fixos de preço e acomodação. `InfoSection` continua estritamente visual e apenas recebe o ícone resolvido pelo chamador.
  - `VisaCard` usa `InfoSection` para os quatro fatos de entrada; o domínio `visa` resolve ícones por significado. Os quatro ícones são distintos dentro do cartão: `ticket.svg`, `price-tag.svg`, `calendar-check.svg` e `clipboard-check.svg`. Estado, fonte e reconfirmação permanecem fora dessas subseções.
  - Chips de pratos/bebidas, indicadores e demais ícones funcionais fora de subseções não são afetados.

### 5.54 — 17/12/2026: TripFacts reutiliza Indicator

- O resumo de cada roteiro usa o componente de domínio `TripFacts`, com seis indicadores e chaves semânticas estáveis.
- Os seis itens reutilizam `components/indicator.html`, o mesmo componente visual de atrações e visitas; não duplicar tipografia, fundo, borda, raio, ícone ou espaçamento.
- A grade e a observação geral do orçamento permanecem responsabilidades de `TripFacts`; estimativas e ressalvas não podem ser alteradas na camada visual.

## 3.6 Consumo dos tokens semânticos nos componentes gerais

A Skill Editorial aplica os contratos do Catálogo de Componentes e os papéis semânticos definidos em Design Tokens; não cria escalas locais paralelas. Em hero, catálogo, fatos, mapa, timeline, transporte, capítulos, regiões, alertas, visto e preparação prática:

- usar tokens semânticos existentes quando a intenção coincidir exatamente;
- preservar medidas intrínsecas de composição, como grids, proporções de galeria, dimensões de mapa e breakpoints;
- manter separados status operacional, prioridade editorial, fatos descritivos e severidade de alertas;
- preservar hierarquia de headings e conteúdo decisório visível;
- respeitar `prefers-reduced-motion` sem eliminar feedback ou estados.

O Catálogo de Componentes é a fonte do contrato visual; esta Skill orienta a composição editorial e não redefine variantes, tokens ou hierarquia.

### 5.55 — 18/12/2026: separação dos contratos Indicator e Chip

- `Indicator` é exclusivo para informação estruturada: rótulo, valor e nota, com caixa retangular e ícone à direita. Sua implementação é `components/indicator.html`, sem variante `chip`.
- `Chip` é o componente visual para metadados compactos em cápsula, com ícone à esquerda quando aplicável. A implementação compartilhada é `components/chip.html`.
- `FoodCard`, `RestaurantCard` e `StayCard` compõem `Chip`; cada domínio preserva seus rótulos, valores, ícones, notas e regras de apresentação. Não duplicar a marcação do componente nem reutilizar `Indicator` como chip.
- A migração não altera os dados dos cards nem a ordem dos metadados. Rótulos ocultos visualmente continuam presentes no nome acessível e no tooltip.

### 5.56 — 18/12/2026: contratos independentes de Chip e Indicator

- components/chip.html é o contrato visual compartilhado para metadados compactos em cápsula. FoodCard, RestaurantCard e StayCard o compõem sem duplicar sua marcação ou sobrescrever localmente sua aparência.
- A apresentação visual do Chip é uniforme entre esses domínios. Conteúdo, rótulos, valores, quantidade, ordem, notas, regras e composição externa permanecem específicos de cada componente de domínio.
- components/indicator.html é o contrato exclusivo para informação estruturada: rótulo, valor e nota à esquerda, ícone à direita e caixa retangular. Não possui variante chip.
- Atrações, visitas e TripFacts usam Indicator. Metadados compactos de gastronomia, restaurantes e hospedagem usam Chip.
- A seleção do componente deve refletir a função da informação, nunca apenas a aparência desejada. Não criar estilos locais para reproduzir nem modificar a aparência de componentes visuais compartilhados.
- Revisar e validar os consumidores reais em desktop e mobile, incluindo quebra de textos/notas, alinhamento dos ícones e nomes acessíveis.

### 5.57 — 18/12/2026: Chip contém apenas ícone e texto principal

- Chip admite ícone decorativo opcional e texto principal obrigatório.
- Não admite nota, descrição, legenda auxiliar, segundo valor ou conteúdo em segunda linha.
- Contexto explicativo deve permanecer no conteúdo do componente de domínio ou em componente informativo adequado.
- Rótulos semânticos podem compor nome acessível e tooltip, sem acrescentar texto visual.
- Indicator mantém o contrato de informação estruturada com rótulo, valor, nota e ícone contextual.

### Alert e InfoSection — aplicação editorial

**Histórico:** **5.58 — 18/12/2026:** estabelece critérios de seleção da variante `highlight` por intenção editorial e domínio.

- Alert apresenta condições, riscos e restrições fornecidos pelo domínio; severidade e decisão não são inferidas pelo componente visual.
- Alertas decisórios permanecem visíveis fora de disclosures e não dependem apenas de cor.
- InfoSection apresenta subseções com título e conteúdo; título semântico segue a hierarquia do card chamador. Usar `p` quando não houver nível de heading apropriado.
- A variante `highlight` enfatiza orientações e contexto semântico informativo; não usar como substituto de Alert nem inferir risco pela aparência.
- Não usar InfoSection para substituir descrição principal, indicadores compactos ou Alert.

### 5.64 — 18/12/2026: inventário semântico e plano de apresentação antes da migração

- Exige mapear cada unidade de conteúdo para sua função e forma de apresentação antes de migrar.
- Acrescenta revisão de densidade textual, escaneabilidade e variedade funcional, evitando tanto prosa contínua excessiva quanto fragmentação artificial em cards.
- Reorganiza o processo de migração para que a implementação só comece após revisão do inventário e do mapa conteúdo → apresentação.

### 5.63 — 18/12/2026: agrupamentos de visita e tabs

- Substitui a organização centrada exclusivamente em cidades-base por agrupamentos de visita.
- Cidade-base e circuito itinerante compartilham tabs de primeiro nível, cabeçalho visual semelhante e dados semânticos próprios.
- Define conteúdo específico por tipo, sem exigir subseções artificiais nem transformar paradas de passagem, bate-voltas ou conexões técnicas em tabs.
- Formaliza progressive enhancement, navegação acessível e validação dos painéis.

### 5.62 — 18/12/2026: contrato de relevância das capas

- Define a capa do catálogo como elemento independente da galeria de abertura, com função de reconhecimento rápido em formato horizontal.
- Estabelece aderência à rota-base como critério obrigatório, hierarquia de seleção, qualidade visual, direitos, atribuição, alt text e identificação de capas provisórias.
- Determina auditoria das capas existentes e migração em ordem: ausentes, pouco relevantes e refinamentos finais.
- Preserva a separação entre imagem de catálogo e galeria editorial da viagem.

### 5.62 — 18/12/2026: galeria de abertura com cinco imagens

- Para roteiros maduros, define cinco imagens relevantes e licenciadas como padrão de abertura: uma protagonista e quatro complementares, cobrindo diferentes destinos e experiências da rota-base.
- A quantidade não autoriza imagens genéricas, repetidas ou sem licença verificável; quando não houver cinco imagens adequadas, registrar a pendência e publicar somente as validadas.

### 5.65 — 18/12/2026: paridade visual e cor exclusiva para circuitos itinerantes\n\n- Determina que cabeçalhos de circuitos usem a mesma escala de título e dimensões das cidades-base.\n- Distingue circuitos por identidade cromática própria, diferente das cidades-base e dos bate-voltas, com tokens semânticos e contraste acessível.\n\n### 5.64 — 18/12/2026: relevância contextual obrigatória das imagens

- A seleção de imagens passa a exigir correspondência específica e verificável com a rota-base: identificar o que a fotografia mostra, onde fica e por que representa aquele destino ou experiência.
- Galerias devem comunicar a diversidade geográfica e temática do itinerário; imagens bonitas, mas genéricas ou intercambiáveis entre destinos, são reprovadas.
- A revisão final inclui checklist de correspondência imagem–destino, diversidade visual, legenda fiel, autoria, origem e licença. Na ausência de imagem adequada, usar fallback neutro e registrar a pendência.
### 5.63 — 18/12/2026: seleção de conteúdo público em blocos editoriais

- Roteiros com `publication: "marked"` devem delimitar blocos públicos não aninhados para visão geral, agrupamentos, planejamento e preparação.
- Auditorias internas, matrizes de triagem e notas de implementação ficam fora dos blocos públicos; a informação de viagem útil permanece preservada e publicada.

### 5.61 — 18/12/2026: hierarquia contextual das subseções

- Reordena RestaurantCard para oferta e preço antes de funcionamento, contato antes de pagamento e fontes ao final.
- Reordena ExperienceCard para reunir acesso e horário antes de cuidados e integração ao roteiro.
- Reordena RegionCard para priorizar localização e limitações logísticas antes de conveniência cotidiana.
- Mantém títulos e ordem idênticos entre entidades do mesmo tipo; blocos sem conteúdo útil podem ser omitidos.

### 5.60 — 18/12/2026: contratos de nomenclatura por tipo de entidade

- Define vocabulário e ordem fixos para FoodCard, RestaurantCard, ExperienceCard, VisitCard, StayCard e RegionCard. A omissão de conteúdo sem informação útil é permitida; sinônimos, títulos compostos e mudanças locais de ordem não são.
- As Skills especializadas são a autoridade semântica de cada domínio; InfoSection permanece exclusivamente visual.

### 5.59 — 18/12/2026: nomenclatura gastronômica

- Usar exclusivamente “Onde encontrar” para a subseção de localização/oferta de pratos e bebidas em FoodCard.
- Não alternar com “Onde procurar” ou “Onde experimentar”. O conteúdo pode incluir estabelecimentos, mercados, regiões e pistas de busca, sempre distinguindo evidência de oferta confirmada.



### 5.67 — 18/12/2026: visão geral sem duplicação de indicadores, mapa e fichas

- Torna resumo executivo/ficha de decisão opcionais e condicionados à existência de informação decisória não atendida pelos componentes existentes.
- Veda repetir na visão geral dados já apresentados nos indicadores, mapa da rota ou fichas dos agrupamentos.
- Direciona atratividade, atrações e experiências às fichas das cidades-base, circuitos e etapas correspondentes.
- Mantém o comparativo sazonal na visão geral quando houver alternativa real e análise útil que acrescente informação; não o torna obrigatório.
- Recomenda omitir blocos de resumo, atratividade e viabilidade/duração quando forem apenas paráfrases de conteúdo já apresentado.


### 5.67 — 18/12/2026: resumo global de bate-voltas e circuito na rota

- Cria componente panorâmico compartilhado para bate-voltas, extensões opcionais e sugestões, sem substituir fichas detalhadas nas cidades-base.
- A sequência geográfica pode incluir um cartão próprio para circuito itinerante, com estrutura semelhante às cidades-base e identidade visual distinta.
- Remove seção redundante de distribuição de noites quando a timeline já exibe a informação.


### 5.68 — 18/12/2026: testes subordinados ao contrato editorial vigente

- O contrato editorial vigente e as Skills de domínio são a fonte de verdade para os testes de migração.
- Revisar testes estruturais e de conteúdo na mesma alteração que modificar contrato ou Skill.
- Testes estruturais verificam arquitetura, componentes, campos, hierarquia, navegação, acessibilidade e comportamento atuais.
- Testes de conteúdo verificam presença, integridade, relações, estados e coerência sem exigir redações literais ou seções superadas.
- Testes de regressão preservam conteúdo válido e funcionalidades aprovadas, não soluções editoriais substituídas.
- Classificar falhas como defeito do roteiro, defeito de implementação, teste obsoleto ou ambiguidade/contradição do contrato antes de agir.
- Corrigir testes obsoletos em vez de alterar conteúdo editorial para satisfazer expectativas antigas. Resolver ambiguidades no contrato antes de criar novas exigências automatizadas.
- Compatibilidade com estruturas antigas só é exigida quando houver requisito explícito de suporte legado.

### 5.69 — 19/12/2026: componente próprio para circuitos itinerantes

- Define `CircuitTimeline` como componente independente de `DailyTimeline`, com dados estruturados por etapa, duração/experiência, descrição operacional e pernoite.
- Não criar variantes visuais de `DailyTimeline` para circuitos quando isso exigir condicionais ou contratos adicionais; a timeline diária permanece responsável pelo calendário integral.
- Etapas do circuito usam sequência ordenada no DOM e apresentação própria, sem destaques arbitrários entre dias e sem depender apenas de cor.
- Dados editoriais e logísticos da travessia permanecem no front matter do roteiro; o include apenas os apresenta.


### 5.70 — 19/12/2026: padronização da seção transversal de transportes

- Padroniza o título principal como “Transportes” (H3), sem títulos compostos ou subseção abrangente redundante.
- Define grupos H4 para voos internacionais, deslocamentos entre cidades-base e excursões/deslocamentos especiais, conforme o conteúdo disponível.
- Veda parágrafos introdutórios duplicados e repetição de mobilidade urbana já documentada nas cidades-base.
- Mantém excursões locais no painel da cidade de origem e exige contexto específico para exceções de acesso a aeroportos.


### 5.71 — 19/12/2026: componente visual de resumo do percurso principal

- Formaliza `TransportSummary` como componente visual compartilhado e obrigatório em todas as seções transversais “Transportes”.
- Define estrutura de ida, sequência intermunicipal, retorno e nota opcional para extensões, com dados específicos de cada roteiro.
- Determina implementação por include reutilizável, sem marcação HTML/CSS duplicada em arquivos de viagem.
- Esclarece que o resumo não é heading nem substitui os cartões detalhados de transporte; estados, modais e etapas não podem ser inferidos ou promovidos a reservas.
- Estabelece requisitos de acessibilidade, responsividade, tokens do Design System e validação automatizada.


### 5.72 — 19/12/2026: migração do TransportSummary para include compartilhado

- Registra `_includes/trip/transport-summary.html` como implementação única do componente `TransportSummary`.
- Define `transport_summary` no front matter como fonte dos dados específicos de cada viagem.
- Proíbe manter a marcação HTML do resumo duplicada nos arquivos individuais; os roteiros devem apenas invocar o include com `page.transport_summary`.
- Mantém estrutura, estados, acessibilidade e responsabilidades definidos na versão 5.71.


### 5.73 — 19/12/2026: componente compartilhado de voos internacionais

- Consolida a apresentação de ida e volta em `_includes/trip/international-flights.html`, alimentada por `international_flights` no front matter.
- Padroniza o heading H4 como “Voos internacionais” em todos os roteiros.
- Permite exibir rotas, escalas e tempos somente quando pesquisados; critérios de emissão, aeroportos alternativos e logística podem ser estruturados sem inventar dados.
- Define ida e volta em colunas responsivas e valida a adoção comum por Egito e Marrocos.


### 5.74 — 19/12/2026: opções de voo e consolidação da contratação

- Nos cartões de voos internacionais, apresentar rotas por códigos IATA e número de escalas, distinguindo duração total publicada de tempo de voo somado. Registrar a data da amostra e não apresentar referência de data próxima como horário ou tarifa confirmados para a viagem.
- Ordenar as opções pela combinação de menor número de escalas, duração porta a porta, proteção da conexão, bagagem e requisitos documentais. Uma rota com duas escalas não deve ser promovida apenas por apresentar menor duração aérea ou preço isolado.
- Identificar separadamente bilhete único com conexão protegida e self-transfer. Não tratar itinerários de companhias distintas como protegidos sem evidência de emissão única, proteção da conexão e despacho de bagagem até o destino.
- Excluir como recomendação rotas que exijam visto de trânsito/entrada incompatível com o passaporte brasileiro ou cuja regra não esteja confirmada para a configuração concreta. Reconfirmar requisitos oficiais antes da emissão.
- Alternativas de aeroporto de chegada só devem aparecer quando houver rota efetivamente pesquisada; aeroportos sem voo internacional identificado ficam como possibilidade condicional, não como alternativa equivalente.
- Quando a pesquisa não confirmar as datas exatas, indicar explicitamente que a rota é referência de malha e registrar as datas consultadas. Não converter horários de outra semana, tarifas de agregador ou duração de segmentos em cotação.
- O heading das listas de ações posteriores à comparação de transporte deve ser padronizado como **“Contratação e reconfirmação”** em todos os roteiros. O conteúdo da lista continua específico do destino e reúne reservas, documentos, prazos, fontes oficiais e pontos que precisam ser reconfirmados; não duplicar o mesmo checklist em outras seções.
- Omitir uma subseção transversal de excursões quando todas as excursões e comparações estiverem descritas nos VisitCards de origem e não houver decisão transversal adicional. Não manter uma seção apenas para explicar que o conteúdo está em outro lugar.
- Validar em Egito e Marrocos o heading comum, a ausência de seção redundante de excursões no Egito e a preservação dos detalhes de excursão nos VisitCards.


### 5.75 — 19/12/2026: ordem canônica da seção Transportes

- Consolida a sequência visual obrigatória: TransportSummary (“Percurso principal”), H4 “Voos internacionais”, H4 “Deslocamentos entre cidades-base” e, quando pertinente, H4 “Excursões e deslocamentos especiais”.
- Esclarece que TransportSummary é um componente de síntese sem heading próprio; não substitui os grupos detalhados.
- Reforça que transporte local permanece nos painéis das cidades-base.
- Remove ambiguidades com a Skill de Planejamento e alinha o Catálogo de Componentes à mesma sequência.
- Acrescenta validação automatizada para impedir inversões futuras.


### 5.83 — 21/12/2026: separação visual entre fatos da viagem e informação financeira

- TripFacts permanece como componente de domínio, mas deixa de reutilizar components/indicator.html para todos os seis fatos.
- Os cinco fatos não financeiros usam _includes/trip/trip-fact.html (TripFact), com apresentação informativa compacta.
- O fato budget usa _includes/trip/financial-indicator.html (FinancialIndicator), com valor financeiro em maior destaque e superfície própria.
- BudgetCategory (_includes/trip/budget-category.html) permanece separado e apresenta cada categoria da decomposição financeira.
- Indicator (_includes/components/indicator.html) continua responsável por informação estruturada nos cards de domínio, como atrações e visitas. Não criar variantes financeiras nele.
- Os componentes compartilham tokens e princípios de acessibilidade, não uma estrutura visual única. Validar a separação no HTML renderizado e em desktop/mobile.


### 5.84 — 21/12/2026: contrato estrutural comum para Planejamento da viagem

- Define nomenclatura e níveis semânticos idênticos para a linha do tempo, mapas e grupos de transportes de Egito e Marrocos.
- Proíbe numeração, duração e qualificadores nos headings canônicos; essas informações permanecem no conteúdo e nos componentes.
- Exige teste estrutural da sequência e dos níveis no Markdown e no DOM publicado.


### 5.86 — 21/12/2026: informações práticas, VisaCard e contatos de emergência

- Formaliza o link opcional de procedimento oficial no VisaCard, sem substituir fonte, data, estado ou reconfirmação.
- Introduz PracticalInfoCard para orientações temáticas e EmergencyContact para contatos nacionais, locais e consulares.
- Exige alertas com escopo, severidade, data e fonte; divergências de discagem não podem ser explicadas por inferência.
- Evita checklist de segurança independente quando suas ações já pertencem a seções operacionais específicas.


### 5.97 — 23/12/2026: estados semânticos das opções de voos internacionais

- Formaliza `flight_state` nas opções de voos internacionais com os estados `recommended`, `alternative`, `low_priority` e `no_route`.
- O renderer apresenta rótulos canônicos e variantes próprias; não infere estado pelo texto legado nem pela quantidade de escalas.
- A superfície positiva diferenciada é exclusiva da opção recomendada; alternativas mantêm superfície neutra e tags cromaticamente distintas.
- A comparação de aeroportos permanece separada da taxonomia de voos; não converter “Principal” ou “Sem rota confirmada” de aeroportos em estado de voo.
- Preserva integralmente descrições, condições operacionais, amostras e ressalvas de emissão/conexão.

### 5.87 — 22/12/2026: comparação de transporte e semântica das etiquetas

- Alternativas de transporte associadas a bate-voltas integram o próprio VisitCard, após a síntese logística e antes dos detalhes expansíveis, seguindo a composição visual de Transporte do circuito. O percurso do cabeçalho já informa origem e destino; não repetir esses dados em indicadores. Manter indicadores de duração e modalidade de referência.
- Critérios de comparação são opcionais e só aparecem quando ajudam a decidir entre modalidades. Quando houver dado relevante, apresentá-lo como chip compacto com rótulo visível, valor e ícone semanticamente correspondente: custo (credit-card), conforto (armchair), frequência/agenda (calendar-check) e conexões/risco (shield-alert). Omitir qualquer critério sem dado útil; nunca criar chip vazio nem preencher lacunas com suposições. Diferenciar avaliação qualitativa de cotação/preço confirmado (por exemplo, “Maior desembolso · a cotar”); não inventar tarifas, frequências ou garantias. Não repetir a mesma informação nas notas.
- Fontes e datas permanecem preservadas nos dados de origem; não são repetidas em cada alternativa como rodapé. A rastreabilidade pública deve ficar consolidada na seção de fontes do roteiro quando aplicável.
- Etiquetas de recomendação recebem variantes visuais semanticamente distintas para preferencial, referência, alternativa, condicional e não recomendada. A cor nunca substitui o rótulo textual.
- Estados operacionais de conectores entre bases/circuitos permanecem distintos da recomendação e usam variantes próprias (referência, em avaliação, pendente).
- Validar as variantes no DOM, contraste, responsividade e ausência de campos vazios.


### 5.90 — 22/12/2026: critérios de transporte em chips semânticos

- Critérios de comparação relevantes passam a chips com rótulo visível, valor e ícone específico para custo, conforto, frequência e risco.
- Critérios sem informação útil continuam omitidos; avaliações relativas são identificadas como qualitativas e não se confundem com cotações.
- Validar a semântica dos ícones, a legibilidade dos rótulos e a omissão de campos irrelevantes.

### 5.89 — 22/12/2026: chips semânticos e ícones estáveis no VisitCard

- Duração e modalidade de referência deixam de ser Indicator e passam a chips no cabeçalho, junto ao chip de percurso.
- O contrato identifica duração, rótulo e ícone da modalidade por campos nomeados; nenhuma interpretação depende da posição dos elementos.
- Os ícones das cinco InfoSections do VisitCard são resolvidos por chave semântica e devem ser distintos entre si e dos ícones do cabeçalho.
- Remover a linha “Dinâmica logística” dos resumos: a função de bate-volta/excursão já está identificada pelo componente e a frase não acrescenta decisão operacional.
- Validar a quantidade/ordem dos chips, a ausência de Indicator e de texto redundante, os ícones distintos no DOM e a responsividade.


### 5.88 — 22/12/2026: transporte de bate-voltas e hierarquia cromática das recomendações

- A comparação de transporte de bate-volta integra o próprio VisitCard após a síntese logística. O cabeçalho apresenta percurso, duração e modalidade de referência em chips semânticos; não há indicadores de origem/destino, duração ou modalidade.
- Reutilizar a composição visual de Transporte do circuito: título próprio “Transporte”, contexto/rota e alternativas comparadas em sequência.
- Não repetir indicadores genéricos ou rótulos sem valores. Critérios opcionais aparecem apenas quando há dado concreto.
- A recomendação é expressa por tag com cor semântica própria e rótulo textual obrigatório: preferred (positivo), reference (informativo), alternative (neutro), conditional/unconfirmed (atenção), not_recommended/not_approved (restritivo).
- A cor da tag não deve ser confundida com a superfície da alternativa: somente a opção preferred mantém fundo diferenciado; todas as demais usam superfície neutra. A cor nunca é o único sinal do estado.
- Validar separação estrutural, cores das tags, superfície exclusiva da opção preferencial, contraste e responsividade.

## Estados semânticos das opções de voos internacionais

Aplicar o contrato de `flight_state` definido no [Contrato Editorial](./Contrato_Editorial_Roteiros.md) e nos [Contratos Semânticos](./Contratos_Semanticos_Componentes.md#142-vocabularios-por-familia).

- Declarar um estado por opção em `international_flights.legs[].options`: `recommended`, `alternative`, `low_priority` ou `no_route`.
- O renderer controla o rótulo e a variante visual; não inferir a classificação a partir de `tag`, `variant`, número de escalas ou redação da descrição.
- Rótulos canônicos: “Recomendado”, “Alternativa”, “Baixa prioridade” e “Sem rota identificada”. Não adicionar complementos que repitam duração, escalas ou rota já visíveis.
- A opção recomendada é a única que recebe superfície positiva diferenciada; as demais permanecem em superfície neutra. A tag possui cor própria correspondente ao estado, com texto acessível.
- `no_route` é reservado à ausência de rota comparável para o trecho pesquisado. Não o aplicar a aeroportos apresentados em subseções de comparação de terminal.
- Preservar na descrição todos os critérios, condições, riscos, datas de amostra e ressalvas. “Recomendado” não significa voo disponível para a data, emissão, bilhete protegido ou reserva.
- Dados legados sem `flight_state` permanecem visíveis sem inferência e devem ser migrados em etapa própria; não converter automaticamente texto livre.

Na validação, conferir estado, rótulo e classe no DOM para cada opção dos dois sentidos, preservar o conteúdo das descrições e confirmar que as subseções de aeroportos continuam independentes.

## Estados semânticos das transferências do percurso

O contrato de transferências da seção 4.5 do [Contrato Editorial dos Roteiros](./Contrato_Editorial_Roteiros.md) é obrigatório para os dois formatos de percurso renderizados pelo layout: `page.transfers` e `route_stages[].transfer_after`.

- Declarar `status_state` em cada transferência que tenha classificação visual: `pending`, `review`, `reference` ou `neutral`.
- `status_state` controla a classe visual; `status` continua contendo a redação contextual destinada ao leitor. Preservar textos existentes, como “Horários a confirmar”, sem substituí-los por um rótulo genérico.
- O layout usa somente `status_state`; nunca deduz a classe por palavras como “avaliação”, “confirmar” ou “modal-base”.
- Ausência de estado significa `neutral`, não autorização para interpretar o texto.
- Não alterar a recomendação de transporte, a situação de contratação ou o conteúdo descritivo ao classificar visualmente a transferência.

Na validação, verificar ambos os caminhos do layout, a ausência de inferência textual, os estados declarados nos dados e a preservação dos textos visíveis.

## Governança transversal de tags — aplicação editorial

Aplicar a taxonomia de [Contratos Semânticos dos Componentes de Domínio](./Contratos_Semanticos_Componentes.md#14-governanca-transversal-de-tags) em todos os roteiros.

- Identificar a família semântica antes de escolher ou revisar o rótulo.
- Usar o estado explícito do dado como autoridade; nunca deduzir recomendação, status ou cor a partir do texto.
- Preservar os vocabulários próprios de prioridade editorial, hospedagem, evidência, cotação, adequação, região, transporte, ciclo da viagem, bate-volta e transferência.
- Não usar rótulos vagos como “Principal”, “Recomendado” ou “Alternativa” sem que o domínio esteja inequívoco no próprio card e sem que o rótulo corresponda ao estado controlado da família.
- Não repetir na tag o objeto, modal, destino ou categoria que o título/conteúdo do card já identifica. Complementos são opcionais e só devem acrescentar condição ou distinção necessária.
- Exemplo: em card cujo título já informa “Carro alugado”, a tag “Uso condicionado” é suficiente; não acrescentar “carro ou transporte por trechos”. A explicação operacional permanece na descrição.
- Não converter Chip, Indicator, metadado descritivo ou Alert em tag. Não eliminar avisos e condições relevantes para obter rótulos mais curtos.
- Em famílias sem vocabulário fechado, preservar o texto e registrar a lacuna; não inventar estado nem migrar texto livre automaticamente.

A revisão editorial deve conferir título + tag + descrição como uma unidade. Remover redundância sem perder o estado, a condição ou a justificativa operacional. A concisão é obrigatória, mas não autoriza omitir informação que altere decisão, custo, segurança ou execução.


### ClassificationBadge — migração dos consumidores

FoodCard, StayCard e TransportOption usam o componente compartilhado para apresentar rótulos já resolvidos pelo domínio. RestaurantCard não apresenta badge de evidência. Em transporte, usar apenas o prefixo canônico da categoria (sem complemento após “ · ”); justificativa e condição ficam no texto descritivo. A categoria e o rótulo devem corresponder; somente preferred mantém superfície de card diferenciada.


### 5.99 — 25/12/2026: separação entre circuito itinerante e deslocamentos entre bases

- O detalhamento de transporte/operador de um circuito itinerante permanece no painel do circuito, mesmo quando liga duas cidades-base; o resumo da rota pode sintetizar a travessia sem duplicar a ficha.
- “Deslocamentos entre cidades-base” reúne somente ligações interurbanas entre bases. Transporte urbano e bate-voltas permanecem nos painéis de origem.
- “Contratação e reconfirmação” mantém título e nível canônicos, com checklist específico ao destino e sem repetir comparações de transporte.


### Hierarquia tipográfica do ClassificationBadge

O ClassificationBadge deve usar sentence case (capitalização normal), preservando nomes próprios, siglas e grafias oficiais; não usar Title Case/Camel Case visual nem caixa alta integral. O domínio fornece o rótulo já redigido, e o componente não altera sua capitalização. A tipografia deve ser semibold, sem espaçamento artificial entre letras. O badge comunica uma classificação secundária ao título e à descrição do card; cor, borda e fundo indicam a família semântica, sem competir com o conteúdo principal. Não aumentar tamanho, peso ou tracking para reforçar a classificação.


### RegionCard, VisaCard e ExcursionOverview — estados semânticos

- RegionCard exige `role` explícito entre `primary`, `alternative`, `conditional`, `not_recommended` e `experience`; não usar alternativa como fallback. Rótulo e tom são resolvidos pelo componente e apresentados via ClassificationBadge.
- VisaCard exige `requirement_state` explícito entre `required`, `exempt`, `conditional` e `unconfirmed`. O badge comunica a exigência de entrada, não a situação pessoal de solicitação/emissão do viajante. Usar “Visto obrigatório” em warning e “Dispensa de visto” em positive; não incluir “não solicitado” ou “em solicitação” nos roteiros.\n- ExcursionOverview exige `status_state` (`primary`, `optional` ou `suggestion`). O renderer deriva rótulo e variante exclusivamente desse estado; não lê `status` textual. Estado ausente ou inválido não recebe rótulo nem variante.
- Não alterar dados existentes dos roteiros sem justificativa factual/editorial. Preservar conteúdo e particularidades.

### 6.01 — 25/12/2026: tipografia compartilhada dos headings dos pilotos

- H4 de seção, H5 de subseção e H3 de cidade-base/circuito passam a usar os tokens semânticos compartilhados, sem exceções de tamanho por roteiro.
- Removidas sobrescritas tipográficas específicas do Egito para headings e títulos de FoodCard, RestaurantCard, StayCard e RegionCard; os componentes passam a determinar sua apresentação comum.
- A regra inclui desktop e mobile: breakpoints ajustam espaçamento e composição, não recriam tamanhos locais para o mesmo papel editorial.
- A validação compara estilos computados entre Egito e Marrocos em dois viewports e verifica a ausência de sobrescritas por destino.

### 6.02 — 26/12/2026: exigência de visto e sentence case

- VisaCard comunica a exigência de visto aplicável ao planejamento, sem representar a situação pessoal de solicitação ou emissão do viajante.
- ClassificationBadge adota sentence case, preservando nomes próprios, siglas e grafias oficiais.
\n\n### 6.03 — 26/12/2026: estados explícitos de ExcursionOverview e fechamento dos contratos RegionCard/VisaCard\n\n- ExcursionOverview passa a usar `status_state` com os valores `primary`, `optional` e `suggestion`; rótulo e variante deixam de depender do texto livre.\n- RegionCard mantém `role` obrigatório e vocabulário fechado; valores ausentes ou inválidos não recebem badge nem classe de variante.\n- VisaCard usa `requirement_state` no renderer e nos pilotos; a Skill não representa andamento de solicitação individual.\n- StayCard: não foram encontradas ocorrências de `evidence_state`, `quote_state` ou `eligibility_state` nos 16 roteiros; não criar enums ou migrações sem literais reais.\n

### 6.04 — 26/12/2026: apresentação editorial das cidades-base

- A descrição do cabeçalho de cidade-base deve apresentar a cidade como destino, não reduzi-la à função logística que exerce no roteiro.
- Priorizar identidade urbana, patrimônio, cultura, gastronomia, paisagem, atmosfera e experiências que justifiquem a estadia. Selecionar apenas atributos relevantes e sustentados pelo conteúdo do roteiro.
- Bate-voltas, conexões e travessias podem ser mencionados como complemento, nunca como definição principal da cidade.
- Evitar fórmulas que subordinem a cidade à logística, como “ponto de partida”, “base de entrada”, “base de apoio” ou “preparação para”, salvo quando a função for indispensável e não substituir a identidade do destino.
- Não existe obrigação de mencionar bate-voltas na descrição. Quando a cidade tiver conteúdo próprio suficiente, priorizar sua experiência urbana e cultural.
- A descrição deve ser concisa, específica e coerente com as atrações, gastronomia e experiências documentadas no roteiro. Não usar adjetivos promocionais genéricos nem prometer experiências não cobertas pelo itinerário.
- Validar os textos dos cabeçalhos em conjunto com o conteúdo dos agrupamentos, evitando redundância com títulos, cards e seções subsequentes.


### 6.05 — 26/12/2026: padrão universal dos cabeçalhos de cidades-base e circuitos

- A regra aplica-se a todas as cidades-base e circuitos itinerantes dos 16 roteiros existentes e de qualquer novo roteiro. Não é uma correção localizada em Marrakech ou em um piloto.
- Para cidades-base, o campo efetivamente consumido pelo cabeçalho compartilhado (`bases[].role`, passado como `description` por `trip/city-chapter.html`) deve apresentar a cidade como destino: identidade, patrimônio, cultura, gastronomia, paisagem, atmosfera e experiências documentadas.
- Não basta alterar parâmetros `description` em chamadas `visit-group-chapter.html type="city"` quando o renderer delega para `city-chapter.html` e usa `bases[].role`. Antes de editar, identificar o campo realmente consumido pelo renderer.
- Para circuitos, o campo `description` efetivamente passado ao cabeçalho deve comunicar a experiência da travessia: paisagens, sequência geográfica, patrimônio, atividades e caráter do percurso. Não reduzir o circuito a transferência entre cidades ou chegada à próxima base.
- Logística, origem/destino, conexão, bate-volta e função no roteiro são informações secundárias. Não devem substituir a identidade do destino ou a experiência do circuito.
- Exceção: conexão técnica sem visita ou pernoite turístico não é cidade-base e pode ser descrita funcionalmente, desde que identificada como conexão.
- Cada descrição deve ser específica e factual, sustentada pelas atrações e experiências do roteiro; não usar frases promocionais genéricas nem prometer experiências não incluídas.
- A revisão deve auditar todos os cabeçalhos publicados, não apenas os metadados: conferir a cadeia chamada → include → campo de dados efetivamente renderizado.


**Uso de “noite” e “pernoite”:** usar “noite/noites” para quantidades informativas e duração de hospedagem (por exemplo, “5 noites” no cabeçalho da cidade-base). Manter “pernoite” quando a frase tratar da ação ou necessidade de passar a noite em um local, como “pernoite em Midelt”, “exige pernoite no deserto” e “pernoite logístico”. Não fazer substituição global entre os termos nem renomear propriedades estruturadas do domínio (`overnightCount`, `overnightPlace`).


### 6.06 — 28/12/2026: cards operacionais de deslocamentos entre cidades-base no Astro

- Na seção de execução, a subseção **“Deslocamentos entre cidades-base”** apresenta uma sequência compacta de cards por RouteStage, em ordem de percurso. Não reutilizar os cartões do mapa/percurso para repetir o mesmo conteúdo operacional.
- O card combina o RouteStage com o TransportLeg correspondente somente quando as referências de origem e destino coincidirem. RouteStage preserva a sequência e o contexto; TransportLeg fornece a modalidade e os detalhes operacionais estruturados.
- O cartão geográfico deve priorizar fatos úteis para compreender o deslocamento: modalidade, duração do trecho (voo/condução), distância e, quando houver, duração total com paradas e nomes das paradas.
- Duração de voo/condução e duração total com visitas são conceitos distintos e devem ter rótulos próprios; não chamar o tempo de condução de porta a porta.
- O cartão não exibe rótulos de certainty/booking, alertas de reconfirmação, checklist de contratação, avisos sobre horário de última entrada nem metadados de evidência. Esses dados permanecem nas fichas operacionais/preparação e na seção Execução → Transportes, quando pertinentes.
- Não inventar valores: publicar apenas fatos sustentados por Evidence válida; omitir cada métrica ausente sem substituir por texto genérico.
- operator, distance_km, cost e duração são opcionais. Omitir cada campo quando não houver dado estruturado útil; não preencher lacunas com valores típicos, pesquisas implícitas ou texto genérico.
- Quando duration_minutes e duration_scope existirem, segment significa duração do trecho/viagem embarcada e door_to_door significa duração porta a porta. Registros legados podem conter duration_minutes sem escopo; nesses casos, omitir a duração do card até que seu escopo seja classificado. Nunca apresentar duração sem escopo nem chamar uma duração parcial de porta a porta.
- Distância é complementar à duração. Custo exige moeda e escopo (per_person, per_group ou per_vehicle) visíveis. Operador só aparece quando identificado no dado canônico.
- As notas do RouteStage permanecem como contexto do trecho quando já contêm a informação operacional relevante. Evitar repetir a mesma explicação em notas de TransportLeg, legenda e resumo diário.
- Alternativas de transporte só devem virar cards comparáveis no TransportComparison quando estiverem estruturadas como opções equivalentes, com estado e dados próprios. Não decompor texto livre de RouteStage.notes em opções nem transformar uma alternativa em modal selecionado. Enquanto a pesquisa estiver em texto narrativo, preservá-la como nota contextual e manter explícita a ausência de decisão.
- Não inferir estado operacional por palavras livres. Não inferir disponibilidade, frequência, operador, custo, conexão, duração ou reserva a partir do modal ou da rota.
- O grupo de voos internacionais só é publicado quando houver dados estruturados com origem, destino, segmentos/conexões e alternativas sustentadas. Não criar cards vazios nem reconstruir silenciosamente dados a partir de Markdown que o renderer Astro não consome.
- Testar a ordem dos trechos, o vínculo RouteStage–TransportLeg, rótulos de certeza, escopo da duração, moeda/escopo do custo, omissão de campos ausentes e ausência de alegações de reserva. Validar desktop, mobile, acessibilidade e ausência de overflow.


### 6.07 — 28/12/2026: chips semânticos de gastronomia no Astro

- Nos cards de pratos e bebidas, apresentar separadamente o perfil/tipo culinário e o momento de consumo, quando cada informação existir no registro canônico `FoodExperience`.
- O perfil/tipo usa `utensils.svg`; o momento de consumo usa `meal-time.svg`. Ambos são chips compactos com ícone à esquerda, texto autoexplicativo e ícone decorativo oculto de leitores de tela.
- Não usar o rótulo genérico “Contexto (Tipo)” nem combinar categoria e período em uma única string. Não inferir momento de consumo quando `meal_period` estiver ausente; omitir o respectivo chip.
- Categoria e `meal_period` permanecem como fontes de verdade de seus respectivos fatos. A descrição e os detalhes editoriais continuam independentes, sem duplicar esses dados em prosa.
- Validar separação e omissão dos chips, semântica e carregamento dos ícones, nomes acessíveis, responsividade e ausência de overflow. Preservar os contratos independentes de restaurantes, atrações e hospedagem.


### Breadcrumb de circuito itinerante — IntercityRoute

- O cartão de circuito itinerante apresenta, após a descrição, uma linha própria de percurso (breadcrumb), usando exclusivamente o campo canônico `VisitGroup.route_label`.
- Separar visualmente o breadcrumb por divisor sutil; usar destaque tipográfico na cor semântica de circuito. Manter a sequência integral de origem, paradas e destino final.
- Não reconstruir a rota a partir de títulos, paradas ou texto livre. Se `route_label` estiver ausente, omitir o breadcrumb.
- O breadcrumb pertence apenas ao cartão do circuito; não o repetir em cartões de cidade-base nem confundir com o resumo do trecho de transporte.


### IntercityRoute — apresentação única

A apresentação do IntercityRoute é exclusivamente o carrossel horizontal navegável. Não manter variante vertical/sequence, prop de apresentação ou CSS específico de uma segunda composição. O breadcrumb do circuito permanece dentro do cartão do circuito, abaixo da descrição.


## Gate preventivo de qualidade para migrações

Esta seção estabelece controles obrigatórios para novas migrações e revisões de roteiros. Seu objetivo é impedir a repetição de defeitos encontrados na migração de Marrocos: divergência do template, conteúdo mal alocado, mídia ausente, campos incompatíveis com os tipos, testes frágeis e PRs sem evidências suficientes.

### 1. Diagnóstico antes da implementação

Antes de alterar código ou dados:

- Consultar a versão mais recente na `main` dos contratos editoriais, template Astro, modelo de domínio, Skills especializadas e instruções de teste aplicáveis.
- Inspecionar o `TripPageTemplate`, os componentes compartilhados, seus contratos de props, CSS, consumidores existentes e testes.
- Consultar o roteiro individual, o Atlas e o inventário/publication plan vigentes quando a migração afetar conteúdo ou agrupamentos.
- Verificar PRs abertas e trabalho pendente relacionado. Não duplicar uma implementação existente nem iniciar uma branch paralela sem justificar a independência.
- Registrar a referência exata das fontes consultadas: caminho, versão declarada e SHA completo da `main`.

Não iniciar implementação dependente de uma fonte normativa que não foi consultada.

### 2. Inventário e matriz de paridade

Produzir antes da migração uma matriz rastreável de conteúdo → dado canônico → unidade editorial → slot/componente → teste. Incluir, conforme existirem:

- cidades-base, circuitos itinerantes, agrupamentos regionais, paradas e bate-voltas;
- atrações, experiências, gastronomia, restaurantes, bairros e hospedagens;
- galeria, imagens de cards, texto alternativo, crédito, licença e URL de origem;
- mapa, percurso, etapas, deslocamentos, transporte local e opções intermunicipais;
- roteiro diário, orçamento, preparação, vistos, segurança, contatos, fontes e ressalvas.

Para cada unidade, registrar destino de publicação, estado (migrada, pendente, interna ou excluída explicitamente) e evidência de paridade. Não considerar uma contagem global suficiente: validar também por tipo, agrupamento e relação.

Preservar dados válidos e proveniência. Não eliminar conteúdo para simplificar a migração ou fazer testes passarem.

### 3. Verificação de contratos e tipos

Antes de referenciar qualquer propriedade:

- Ler o schema/interface/type real que define o objeto consumido.
- Confirmar nome exato, convenção de nomenclatura, tipo, nulabilidade e semântica do campo.
- Conferir a forma do dado na origem e no adaptador; não presumir equivalência entre `source_uri` e `sourceUri`, por exemplo.
- Preferir tipos compartilhados e adaptadores explícitos; evitar casts ou propriedades inventadas para contornar incompatibilidades.
- Validar referências por identificadores canônicos, não por títulos, texto livre ou heurísticas.

Um campo semelhante no YAML ou em outro tipo não prova que exista no objeto consumido pelo componente.

### 4. Conformidade editorial e componentes

- Aplicar a sequência e os títulos do template compartilhado. Não criar seções específicas de destino quando o conteúdo pertence a slots existentes.
- Garantir que experiências estejam no agrupamento correto e que circuitos itinerantes mantenham identidade própria, sem semântica indevida de cidade-base.
- Conferir a posição de atrações, gastronomia, restaurantes, bairros/hospedagem, bate-voltas e transporte local dentro de cada cidade-base.
- Utilizar componentes compartilhados e seus contratos. Corrigir defeitos sistêmicos na camada compartilhada; não compensar divergências com CSS local, conteúdo duplicado ou ocultação visual.
- Preservar o comportamento de consumidores existentes ao alterar componentes. Identificar e testar consumidores representativos afetados.
- Não inventar conteúdo, duração, distância, custo, frequência, disponibilidade, operador ou estado de reserva para preencher lacunas.

### 5. Mídia e apresentação visual

Para cada galeria e cartão com mídia:

- Conferir limites de quantidade definidos pelo contrato, incluindo se a imagem principal integra a contagem.
- Verificar associação da imagem ao destino/etapa correto e garantir que o componente receba a propriedade de mídia.
- Preservar URI, alt, crédito, licença e fonte de origem.
- Testar imagens carregadas, ausência de placeholders inesperados, fallback intencional e links de origem.
- Verificar dimensões, recortes, ordem, responsividade, overflow e legibilidade em desktop e mobile.

A existência de imagens no catálogo não significa que elas estejam ligadas ao componente. A inspeção deve verificar a saída renderizada.

### 6. Testes derivados dos defeitos e contratos

Cada critério de aceitação deve ter método de verificação identificado. Distribuir os testes na camada apropriada:

- domínio/dados: schemas, relações, inventários, agregados e integridade;
- componentes: props, estados, mídia, variantes e comportamento compartilhado;
- E2E: estrutura real renderizada, alocação, navegação e interações;
- visual/responsivo: screenshots, dimensões, clipping, overflow e viewports;
- revisão humana: hierarquia, clareza, fidelidade editorial e qualidade visual.

Criar um teste de regressão para cada defeito observado. Verificar não apenas presença, mas quantidade, posição, agrupamento, conteúdo e ausência de duplicação. Evitar asserts frágeis baseados em uma frase concatenada quando o conteúdo está distribuído por cartões ou nós distintos. Não agrupar domínios independentes num único teste monolítico.

Não remover ou enfraquecer expectativas válidas para obter CI verde. Quando um teste divergir dos dados, classificar a causa como defeito de dado, implementação, teste obsoleto ou conflito normativo antes de alterar qualquer lado.

### 7. Governança da PR desde o primeiro commit

O corpo da PR deve estar completo desde a abertura e acompanhar o escopo real dos commits. Incluir as seções exigidas pelo gate de governança:

1. Escopo e impacto, com objetivo e arquivos/domínios afetados.
2. Skills consultadas, com caminhos, versões e SHA completo da `main`.
3. Autoridade e conflitos, incluindo matriz de autoridade e resolução.
4. Critérios de aceitação observáveis derivados das fontes.
5. Testes adicionados/alterados e testes existentes revisados.
6. Comandos executados, resultados, validação final e limitações.

Não esperar uma falha de governança para completar essas evidências. Revisar o corpo da PR após cada mudança relevante de escopo.

### 8. Validação integrada antes de declarar concluído

Executar e inspecionar os workflows relevantes para o diff, incluindo governança, typecheck/build, testes de domínio, E2E, acessibilidade, responsividade e publicação quando aplicáveis.

- Ler os logs dos jobs com falha até identificar a causa-raiz; o resumo do workflow não é suficiente.
- Após cada correção, verificar se ela removeu a causa e se não introduziu regressão em consumidores relacionados.
- Aguardar a conclusão de todos os checks relevantes no SHA mais recente; não usar resultado de um commit anterior como prova do commit atual.
- Inspecionar o preview completo em desktop e mobile. Build e testes automatizados não substituem revisão visual.
- Comparar a matriz de paridade original com a publicação final e conferir imagens, créditos, seções, agrupamentos, relações e dados.
- Registrar explicitamente o que não foi executado, por quê e quais limitações permanecem.

Não declarar a migração pronta enquanto houver falha, validação pendente ou defeito conhecido não documentado.

### 9. Organização do trabalho e autorização

Agrupar correções relacionadas em PRs coerentes e commits pequenos, mantendo rastreabilidade. Não criar uma sequência de correções pontuais sem primeiro avaliar causa-raiz e impacto compartilhado. Separar tarefas por grupos de responsabilidade quando houver uma auditoria ampla, vinculando-as a uma issue central.

Preservar decisões e conteúdo do roteiro. Não alterar outro roteiro como efeito colateral sem escopo e justificativa explícitos. Não mesclar PRs sem autorização explícita.

### Checklist de saída da migração

- [ ] Fontes normativas e implementação compartilhada consultadas na referência vigente.
- [ ] Inventário e matriz de paridade completos.
- [ ] Tipos e campos verificados contra os contratos reais.
- [ ] Estrutura e alocação editorial conformes ao template.
- [ ] Mídia, créditos, licenças e limites verificados.
- [ ] Testes de regressão cobrem todos os defeitos identificados.
- [ ] Corpo da PR atende ao gate de governança.
- [ ] Todos os workflows relevantes passaram no SHA mais recente.
- [ ] Preview revisado em desktop e mobile.
- [ ] Dados, decisões e conteúdo preservados; pendências explicitadas.
- [ ] Nenhum defeito conhecido permanece sem registro ou plano de resolução.
