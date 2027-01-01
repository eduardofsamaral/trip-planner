---
layout: page
title: "Contrato Editorial dos Roteiros"
permalink: /metodo/contrato-editorial-roteiros/
---

# Contrato Editorial dos Roteiros

**Versão:** 3.4  
**Referência de implementação:** `trips/egito.md` (tabs de cidades-base) e `trips/marrocos.md` (piloto de cidade-base + circuito itinerante)  
**Escopo:** migração progressiva dos 16 documentos individuais do Planejador de Viagens.

> Este contrato é a autoridade normativa para a estrutura semântica, a arquitetura da informação e as regras universais de apresentação editorial de **todos os roteiros do projeto**, atuais e futuros. Egito é o piloto de implementação e Marrocos o segundo caso de validação; nenhum dos dois define sozinho a estrutura universal. As Skills executam este contrato em seus respectivos domínios. Em caso de conflito, prevalece este contrato para arquitetura e semântica editorial; a Skill de Apresentação para a transformação/publicação; a Skill de Planejamento para pesquisa e conteúdo factual; e a Skill do Sistema de Design para implementação visual e tokens. Nenhuma Skill pode criar exceção ou regra estrutural concorrente sem atualizar este contrato.

## 1. Objetivo e regra central

**Template compartilhado:** a sequência visual global aprovada está formalizada no [Contrato do Template Editorial Compartilhado — Astro](./Contrato_Template_Editorial_Astro.md): Abertura → Percurso e mapa → Agrupamentos → Decisão sazonal (quando aplicável) → Informações transversais → Execução detalhada → Orçamento detalhado → Preparação e informações práticas → Fontes e pendências. O contrato do template governa a ordem visual global; este Contrato Editorial continua governando semântica, alocação e conteúdo dos agrupamentos.

Todos os roteiros devem oferecer uma experiência de leitura consistente com o Egito, preservando a profundidade e as particularidades de cada destino.

A migração deve **reorganizar e apresentar melhor o conteúdo existente**, não reescrever silenciosamente o planejamento. Não remover fatos, atrações, fontes, custos, ressalvas, alternativas, decisões ou pendências válidas. Não transformar hipótese em decisão, sugestão em confirmação, nem criar dados ausentes.

**Princípio de publicação:** priorizar apresentação e escaneabilidade sobre reprodução de texto extenso. A página pública deve começar por indicadores, componentes, sínteses e formatos comparáveis; explicações longas, inventários de pesquisa, histórico, premissas administrativas e memória de cotações permanecem no Markdown-fonte, fora dos blocos públicos, salvo quando forem necessários para uma decisão ou ação do viajante. Não ocultar custos/inclusões relevantes, duração, condições operacionais, limitações, documentos, alertas, riscos ou pendências que alterem a execução. Informação extensa indispensável deve ser resumida primeiro e organizada em estrutura progressiva acessível. A concisão nunca pode mudar fatos, precisão, fontes, incertezas ou grau de confiança.

O Egito é uma referência de implementação e conteúdo do piloto, não a autoridade estrutural exclusiva. Seu conteúdo específico — cidades, noites, atrações, custos, datas e logística — nunca deve ser copiado para outros roteiros. A estrutura normativa universal é definida na seção 3.5 deste contrato.

## 2. Hierarquia de fontes e responsabilidades

| Assunto | Fonte responsável |
|---|---|
| Parâmetros gerais, duração, origem/retorno, estados e método de planejamento | [Skill de Planejamento](./Skill_Planejamento_Inteligente_de_Viagens.md) |
| Composição da página, front matter editorial, publicação e transformação | [Skill de Apresentação Editorial](./Skill_Apresentacao_Editorial_de_Roteiros.md) |
| Tokens, temas, contratos visuais e validação de interface | [Skill do Sistema de Design](./Skill_Sistema_de_Design.md) |
| Conteúdo e estrutura das fichas de atrações | [Skill de Atrações por Cidade](./Skill_Guia_de_Atracoes_por_Cidade.md) |
| Pratos, ingredientes, alergênicos e restaurantes | [Skill de Gastronomia Local](./Skill_Guia_de_Gastronomia_Local.md) |
| Regiões, critérios e propriedades de hospedagem | [Skill de Hospedagem por Cidade](./Skill_Guia_de_Hospedagem_por_Cidade.md) |
| Dados, decisões, fontes, logística e histórico específicos da viagem | Documento individual em `trips/*.md` |
| Índice, agrupamentos e decisões transversais | Atlas mestre |

O documento individual permanece a fonte principal da viagem. O Atlas não deve duplicar conteúdo operacional.

### 2.1 Inventário semântico e plano de apresentação — etapa obrigatória antes da migração

A migração não começa pela conversão de Markdown em componentes. Começa pela leitura integral do roteiro vigente e pela identificação do que cada bloco **é**, para quem serve e qual forma de apresentação torna a informação mais clara. Preservar o texto sem decidir sua função editorial não caracteriza uma migração concluída.

Antes de mover, reescrever, dividir, agrupar ou converter conteúdo, produzir um inventário rastreável com uma linha por unidade de informação relevante. O inventário deve registrar:

- localização na fonte (título, âncora ou trecho identificável);
- conteúdo e assunto, sem resumir a ponto de perder condições ou ressalvas;
- natureza semântica: narrativa/contexto, decisão, comparação, sequência/etapas, ficha de entidade, dado compacto, alerta/condição, referência/fonte ou nota interna de auditoria;
- função para o viajante: compreender, decidir, comparar, executar, preparar ou consultar;
- destino editorial: visão geral, agrupamento/cidade-base, circuito, bate-volta, transporte transversal, preparação ou área interna;
- estado da informação: aprovado, confirmado, estimado, sugerido, alternativo, pendente ou histórico;
- relações com outros blocos, duplicações comprovadas e dependências;
- apresentação proposta: texto narrativo, lista, tabela comparativa, linha do tempo/etapas, indicador, card de entidade, VisitCard, bloco de transporte, Alert, disclosure ou referência cruzada;
- motivo da escolha e quais elementos precisam permanecer visíveis;
- situação de publicação: público, interno ou conteúdo a converter em síntese pública sem expor notas de trabalho.

O inventário deve ser acompanhado de um **mapa conteúdo → apresentação** que permita conferir, depois da migração, onde cada unidade foi parar. Não é permitido escolher o componente apenas porque ele existe ou porque é fácil de implementar.

#### Critérios de escolha da apresentação

| Natureza e função do conteúdo | Apresentação preferencial | Não fazer |
|---|---|---|
| Contexto, explicação, justificativa e síntese que dependem de leitura contínua | Narrativa em parágrafos curtos, com subtítulos quando houver mudança real de assunto | Fragmentar cada frase em cards ou deixar um bloco extenso sem hierarquia |
| Atração, prato, restaurante, hospedagem ou outra entidade pesquisada | Card específico do domínio, conforme a Skill correspondente | Converter a ficha inteira em parágrafo genérico ou usar um card genérico que apague campos próprios |
| Alternativas comparáveis por mesma origem/destino ou critérios comuns | Tabela comparativa ou conjunto de cards comparáveis, conforme quantidade de critérios e largura disponível | Esconder diferenças em prosa longa ou usar tabela para itens que não são comparáveis |
| Etapas cronológicas, circuito, roteiro diário ou procedimento | Linha do tempo, sequência numerada ou cards de etapa conectados | Repetir a mesma sequência em parágrafos e tabelas sem função distinta |
| Fatos curtos que apoiam decisão imediata (duração, noites, custo, frequência, prioridade) | Indicadores/chips com rótulo inequívoco e unidade | Embutir números importantes em texto corrido ou repetir o mesmo dado em vários selos |
| Risco, restrição, condição que pode alterar a decisão ou ação necessária | Alert visível junto ao trecho afetado | Esconder condição crítica em nota longa, rodapé ou conteúdo recolhido |
| Detalhes complementares, metodologia extensa, fontes e explicações secundárias | Disclosure ou bloco de referência, quando a leitura principal continuar compreensível sem abri-lo | Recolher informação essencial à escolha, segurança ou execução |
| Conteúdo interno de auditoria, inventário técnico e notas de implementação | Fora da publicação; manter na fonte ou documentação interna | Exibir ao viajante como parte do roteiro |

Esses padrões são critérios de decisão, não uma ordem para transformar todo conteúdo em componente. Texto narrativo continua sendo a forma correta quando a informação exige encadeamento, contexto ou argumentação. O objetivo é evitar tanto a prosa contínua excessiva quanto a fragmentação artificial em cards.

#### Revisão de densidade e qualidade de leitura

- Identificar blocos de texto que acumulam assuntos, decisões, condições ou destinos diferentes; separá-los por subtítulos, listas, comparação ou componente adequado.
- Parágrafos longos não são proibidos por contagem fixa, mas devem ser revistos quando exigirem que o leitor retenha muitos fatos para comparar ou executar uma ação.
- Não deixar a página composta predominantemente por prosa quando o conteúdo contém dados comparáveis, etapas, entidades ou decisões que pedem leitura escaneável.
- Não converter narrativa útil em cards só para aumentar a variedade visual. Alternar formatos de acordo com a função, mantendo hierarquia e ritmo.
- Cada bloco visual deve responder a uma pergunta ou tarefa clara; remover molduras decorativas que não organizem informação.
- Informações decisórias, custos, duração, alternativas, restrições e pendências devem ser localizáveis sem leitura integral de longos parágrafos.
- O resumo de decisão sazonal deve ser visual e curto: comparar somente as duas janelas principais, com vantagens, desvantagens e recomendação explícita. Não publicar um inventário textual extenso de critérios repetidos.
- A leitura inicial deve comunicar a proposta da viagem em poucos minutos. Como teste editorial, um leitor deve conseguir identificar destino, sequência, duração, experiências prioritárias, melhor janela e principais ressalvas sem percorrer todo o documento.
- Quando existir um bloco de resumo executivo/ficha de decisão no roteiro, ele deve sintetizar o planejamento real, não listar apenas premissas administrativas (número de viajantes, origem, estado de pesquisa ou ausência de reservas).
- O resumo executivo deve apresentar, em linguagem concisa, o percurso e sua lógica, distribuição de bases/noites, experiências que justificam a viagem, ritmo e duração porta a porta, janela sazonal recomendada, estratégia de transporte e situação orçamentária vigente. Incluir somente dados sustentados pelo roteiro; quando o orçamento estiver suspenso ou desatualizado, declarar isso e explicar o motivo.
- A ficha de decisão deve separar escolhas já definidas, propostas ainda sujeitas a confirmação e pendências que podem alterar rota, custo ou viabilidade. Explicitar a consequência prática das pendências e o próximo passo necessário; não transformar sugestões em decisões confirmadas.
- Resumo e ficha não devem duplicar as seções detalhadas. Funcionam como porta de entrada decisória, com links/referências internas quando o detalhe já estiver desenvolvido em outra parte do roteiro.
- A existência desse bloco é opcional e específica do roteiro. Não criar a seção em documentos que não a possuem nem replicá-la automaticamente em todos os destinos.
- Verificar a página renderizada em desktop e mobile; uma estrutura visualmente variada no Markdown não garante uma publicação legível.

**Entregável de pré-migração:** inventário semântico + mapa conteúdo → apresentação + lista de ambiguidades que exigem decisão. A migração só começa depois da revisão desse plano. Se a migração for feita em PR, anexar o mapa ao corpo da PR ou mantê-lo em artefato interno versionado; nunca publicá-lo como conteúdo turístico.

### 2.2 Execução obrigatória e evidência por Pull Request

A consulta e aplicação das Skills responsáveis é uma etapa de entrada obrigatória para qualquer mudança que afete roteiros, componentes, estilos, dados, testes ou documentação metodológica. Aplicar o [Protocolo Obrigatório de Execução das Skills](./Protocolo_Obrigatorio_de_Execucao_das_Skills.md).

A Pull Request deve demonstrar, no próprio corpo:
- escopo e arquivos/domínios afetados;
- Skills e contratos consultados, com caminho, versão e referência do commit da `main`;
- conflitos identificados e resolução conforme a matriz de autoridade, ou declaração fundamentada de ausência de conflito;
- critérios de aceitação derivados das fontes vigentes;
- testes novos, atualizados ou considerados não aplicáveis com justificativa;
- validações executadas, resultados, evidências e limitações.

O workflow valida a estrutura mínima desse registro e falha quando campos obrigatórios estão ausentes ou contêm apenas placeholders. Para bloquear a mesclagem, o check `Required Skills evidence` deve ser exigido nas regras de proteção da `main`; sem essa configuração, a falha não impede tecnicamente o merge. O workflow passa a executar em PRs futuras depois de integrado à branch-base. Essa verificação é uma barreira documental, não prova semântica de que a Skill foi corretamente interpretada. A revisão deve confrontar o registro com o diff e com as fontes citadas.

### 2.3 Gate de consistência editorial antes da publicação

A revisão de cada roteiro deve produzir dois controles verificáveis antes da implementação:

**Matriz de ordem das seções:** registra a sequência publicada, a sequência de referência, os movimentos necessários e a justificativa para qualquer desvio. A ordem deve manter coerência entre roteiros comparáveis. Atrações e experiências aparecem antes de gastronomia dentro de cada agrupamento; o conteúdo transversal de orçamento não deve anteceder a apresentação da viagem nem duplicar o painel de informações essenciais.

**Mapa de informação → apresentação:** atribui cada informação a um local principal. Deve detectar, no mínimo, duplicação de duração/noites/bases/origem-retorno, estado orçamentário, faixas históricas, comparativo sazonal, rota, atrações e condições operacionais. Repetição exige finalidade diferente documentada; mera conveniência de redação não justifica duplicação.

#### Contrato de indicadores

- Indicator usa `_includes/components/indicator.html` para fatos estruturados de atrações, visitas e cards de domínio; não é componente universal para qualquer informação numérica.
- A abertura usa exatamente quatro chips simples, sem card ou painel envolvendo o conjunto, na ordem Período → Noites → Hospedagens → Orçamento. Os valores são curtos (por exemplo, “13 noites”, “4 hospedagens” e “R$ 37.200–54.000 · casal”); o período mostra início e término. Os dados derivam da janela da viagem, dos grupos com noite e do registro canônico `trip_total`. Não repetir duração em dias, cidades-base ou origem/retorno nessa faixa. TripFact e FinancialIndicator não compõem a abertura; implementações legadas de TripFacts não devem ser renderizadas em paralelo ao novo resumo.
- BudgetCategory (`_includes/trip/budget-category.html`) apresenta a decomposição por categoria. Não usar Indicator nem FinancialIndicator para substituir esse componente.
- Rótulo, valor, nota e ícone devem ser nós separados, com hierarquia acessível e aparência definida pelo contrato específico do componente e pelos tokens.
- A síntese da abertura mantém somente os quatro chips definidos acima. Informações adicionais de percurso e orçamento detalhado permanecem nas seções próprias, sem duplicação na abertura.
- Atrações mantêm a ordem relativa: duração estimada, funcionamento, quando visitar, ingresso/custo e esforço físico opcional por último.
- Excursões seguem a ordem semântica do domínio, sem depender da ordem dos parâmetros declarados na chamada Liquid.
- Categorias financeiras sem valores não devem ser apresentadas como indicadores. Estado “A recalcular” deve ter um local principal; outros contextos só o repetem se houver risco concreto de interpretação.
- Chips, selos de prioridade e estados não são indicadores e devem continuar usando os componentes próprios do domínio.

#### Evidências obrigatórias de aprovação

A PR de migração deve demonstrar:
1. sequência de seções no HTML gerado e justificativa para desvios;
2. ordem de indicadores no DOM para cada tipo de card;
3. ausência de indicadores montados com HTML manual;
4. ausência de redundância sem função entre resumo, agrupamentos, comparativo, transportes, orçamento e preparação;
5. preservação do conteúdo-fonte, inclusive pesquisa e referências não publicadas;
6. inspeção visual em desktop, tablet e mobile estreito.

Testes de compilação, presença de classes ou snapshots isolados não substituem as verificações acima. A aprovação exige evidência de estrutura, conteúdo e apresentação renderizada.

## 3. Estrutura editorial de referência

A sequência visual dentro de “O percurso” deve representar a rota geográfica real, incluindo circuitos itinerantes como etapas próprias quando atravessarem regiões entre cidades-base. O circuito usa estrutura semelhante à carta de cidade-base (título, duração, função e percurso), mas identidade visual própria; não deve ser contado como cidade-base.

A visão global pode incluir um **resumo de bate-voltas e extensões** logo após a sequência geográfica. Esse componente é exclusivamente panorâmico: identifica origem → destino → retorno, período em chip, síntese curta e estado explícito em `status_state` (`primary`, `optional` ou `suggestion`), que determina rótulo e variante visual. Não inferir apresentação pelo texto livre. Não substitui nem duplica as fichas completas. Toda logística, alternativas de transporte, duração porta a porta, custos, cuidados e descrição detalhada permanecem na seção específica da cidade-base de origem. Sugestões devem ser rotuladas como “Sugestão” e não podem parecer parte aprovada do roteiro.

Quando a timeline/rota já exibir as noites por base e as noites/duração do circuito, omitir uma seção adicional de “Cidades-base e noites”; não repetir a mesma distribuição em cards ou tabela.

A página organiza o percurso por **agrupamentos de visita**. Cidade-base e circuito itinerante são tipos diferentes de agrupamento, mas compartilham o mesmo nível de navegação e a mesma experiência de tabs quando houver dois ou mais agrupamentos principais.

A arquitetura é **global e compartilhada** por todos os roteiros. A página deve apresentar, nesta progressão funcional, a identidade e síntese da viagem; a decisão sazonal; o mapa e a rota; os agrupamentos de visita; a execução (calendário, transportes e orçamento, quando disponíveis); e a preparação prática. Essa progressão não obriga a criar uma seção para cada assunto nem a reproduzir uma lista fixa de títulos. Seções são incluídas quando há conteúdo relevante, útil e suficientemente pesquisado; se não houver, são omitidas sem criar espaços vazios ou texto de preenchimento.

A estrutura deve permitir compreender a proposta, a rota, as principais experiências, as limitações e a ordem de grandeza dos custos por leitura rápida. O roteiro é uma sugestão de viagem, não um relatório de pesquisa: texto longo, repetitivo ou metodológico deve ser sintetizado, convertido em apresentação visual adequada ou mantido fora da publicação. Se for necessário ler dezenas de parágrafos para entender a viagem, a apresentação não está aprovada.

### 3.1 Agrupamentos de visita e navegação por tabs

- **Cidade-base:** localidade com noites de hospedagem e função de apoio a visitas locais ou deslocamentos próximos. Cada cidade-base turística da rota-base recebe um painel próprio.
- **Circuito itinerante:** percurso contínuo de várias etapas, normalmente com deslocamentos e noites sucessivas, sem uma única cidade que funcione como base para todo o conjunto. Recebe um painel próprio, no mesmo nível das cidades-base.
- **Destino com noites independentes:** pode receber painel próprio quando constituir uma etapa turística autônoma e relevante; uma noite técnica de conexão não vira agrupamento turístico automaticamente.
- **Bate-volta:** destino visitado sem hospedagem, apresentado no painel da cidade-base de origem.
- **Parada de passagem:** localidade visitada durante o deslocamento entre agrupamentos; permanece associada à etapa ou trecho correspondente, sem ganhar tab própria.
- **Conteúdo transversal:** informações aplicáveis a várias bases/circuitos ou ao percurso inteiro permanecem fora dos painéis locais, em seção compartilhada.

Quando a rota-base tiver dois ou mais agrupamentos principais, apresentá-los em **um único conjunto de tabs de primeiro nível**, na ordem real do percurso. Cidades-base e circuitos itinerantes podem coexistir nesse conjunto. Não criar tabs aninhadas para categorias de conteúdo nem incluir conexões técnicas apenas para completar a navegação.

As tabs compartilham o mesmo contrato visual, interação, hierarquia e acessibilidade. O cabeçalho de cada painel mantém apresentação equivalente — identificação do agrupamento, título, descrição/função e metadado de permanência ou percurso — mas os metadados e o conteúdo são específicos do tipo. Não forçar uma cidade-base a exibir dados de circuito, nem um circuito a simular uma cidade-base.

**Paridade visual dos cabeçalhos:** o título do circuito itinerante deve usar a mesma escala tipográfica, hierarquia e dimensões do cabeçalho da cidade-base. A diferença de tipo de visita é indicada por uma cor exclusiva do circuito, distinta da cor das cidades-base e da identidade dos bate-voltas. Aplicar a cor por tokens semânticos e manter contraste acessível em título, descrição, badge e sequência da rota. Não reduzir o cabeçalho do circuito à escala de card.

### 3.2 Conteúdo de cada tipo de agrupamento

**Cidade-base** — `CityEditorial.about` é obrigatório e deve conter um único parágrafo objetivo sobre a cidade: sua importância histórica, cultural, geográfica ou seu papel no percurso. O campo `about` é um descritivo, não uma seção editorial: deve conter um único parágrafo objetivo sobre a cidade como um todo, explicando sua importância histórica, cultural, geográfica ou urbana. O cabeçalho da cidade já informa sua função e quantidade de noites; não criar texto de perfil que repita a logística, a permanência ou a justificativa do agrupamento. Não criar `sections.context` nem subdivisões para esse conteúdo. O renderer apresenta `about` diretamente sob o título “Sobre a cidade”.

No modelo editorial estruturado, `CityEditorial` pode registrar `profile`, `arrival_and_mobility` e `local_transport`; `FoodEditorial` pode registrar `category_label` como classificação editorial. A área de restaurantes e hospedagens é relação canônica (`Restaurant.area` / `Stay.area`) com `Place` do tipo `district`, `neighborhood` ou `locality`; não declarar `area_label` em `RestaurantEditorial.sections` nem em `StayEditorial.sections`. O renderer compõe o rótulo a partir do `Place` referenciado.
1. Contexto objetivo da cidade; logística de chegada/permanência somente quando acrescentar informação que não esteja no cabeçalho.
2. Atrações e experiências locais.
3. Bate-voltas e excursões vinculados à base, com duração porta a porta e comparação de transporte junto à excursão específica.
4. Gastronomia e restaurantes locais.
5. Bairros e hospedagem.
6. Transporte local, quando houver informação operacional relevante.

**Circuito itinerante** — apresentar somente os blocos pertinentes à experiência:
1. Perfil, função no percurso e duração total do circuito.
2. Sequência de etapas e deslocamentos, com tempos e condições operacionais.
3. Atrações e experiências ao longo do percurso, vinculadas à etapa geográfica correta.
4. Noites sucessivas e características das hospedagens incluídas ou a contratar.
5. Alimentação e serviços incluídos, quando relevantes.
6. Transporte, operador, veículo, bagagem, segurança, condições de estrada/clima e contingências.
7. Integração do circuito com a cidade-base de entrada e a de saída.

A sequência não é uma lista obrigatória de seções vazias. Um circuito pode ter atrações, noites e transporte sem possuir bairros ou transporte local; uma cidade-base pode não precisar de excursões ou de uma seção própria de transporte local. O conteúdo deve refletir a natureza da visita e a maturidade da pesquisa.

### 3.3 Conteúdo transversal

Manter fora dos painéis locais o que se aplica ao percurso inteiro ou a mais de um agrupamento:
- visão geral da rota, mapa geral e sequência dos agrupamentos;
- transportes internacionais e deslocamentos entre agrupamentos;
- calendário consolidado e orçamento geral;
- comparação consolidada de ingressos quando houver atrações pagas suficientes para uma leitura útil; organizar uma única tabela por cidade/região, com valor por adulto, total para o grupo, situação tarifária e observações; não repetir os mesmos valores em cards ou resumos paralelos. Manter opcionais fora do subtotal principal e separar ingressos de transporte, guias e excursões;
- vistos, documentos, seguro, saúde, segurança geral e preparação;
- apresentar a situação de entrada/visto em painel visual compartilhado quando houver requisitos ou isenções relevantes para a nacionalidade considerada; a seção de preparação mantém o checklist e as instruções complementares.
- contatos de emergência gerais e fontes transversais.

A ficha completa e a comparação de transporte de um bate-volta ou etapa específica permanecem junto à unidade de origem. A visão global pode conter apenas o resumo panorâmico compartilhado, sem substituir ou duplicar as fichas.

### 3.4 Preservação e exceções

- Não duplicar a mesma ficha em mais de um painel. Quando uma experiência atravessar mais de uma etapa, definir sua associação principal e usar referência cruzada quando necessário.
- Não transformar parada de passagem, excursão ou conexão técnica em cidade-base/circuito sem função real no roteiro.
- A ordem dos painéis segue a rota-base, não a ordem alfabética nem a quantidade de noites.
- Se houver apenas um agrupamento principal, não criar tabs sem utilidade: apresentar o painel diretamente.
- Se o JavaScript não estiver disponível, todos os painéis devem continuar acessíveis em sequência no documento.
- Preservar conteúdo, fontes, links, créditos, licenças, estimativas, alertas, alternativas e estados durante a migração. Mudanças de rota, noites, orçamento ou status continuam sujeitas às regras de decisão do projeto.


### 3.5 Arquitetura normativa universal — regra aplicável a todos os roteiros

A estrutura abaixo define funções editoriais e relações semânticas universais. Não exige que todos os roteiros tenham a mesma quantidade de seções, nem que cada função corresponda a um heading independente. A presença de conteúdo equivalente exige tratamento equivalente; diferenças legítimas de destino, logística, maturidade e evidência são preservadas.

#### 3.5.1 Classificação das unidades editoriais

Toda unidade relevante do inventário semântico deve ser classificada como:

- **Obrigatória (função):** todo roteiro deve avaliar e atender à função. Isso não obriga a criar uma seção independente; a informação pode estar integrada a outro bloco quando continuar localizável.
- **Condicional:** só é publicada quando houver conteúdo relevante, útil e suficientemente sustentado. Se ausente, omitir sem placeholder ou seção vazia.
- **Específica:** decorre de geografia, cultura, logística, modalidade de viagem ou característica singular do destino. Deve ter justificativa explícita e não se torna precedente universal.
- **Interna:** necessária à pesquisa, manutenção, auditoria ou publicação, mas não integra a experiência turística pública.

A ausência de pesquisa não equivale à inexistência do assunto. Quando a lacuna afetar decisão, segurança, custo ou viabilidade, registrá-la como pendência ou estado não confirmado; não preencher com texto genérico.

#### 3.5.2 Arquitetura funcional de primeiro nível

A ordem visual global da página é definida pelo [Contrato do Template Editorial Compartilhado — Astro](./Contrato_Template_Editorial_Astro.md) e pela decisão registrada na [issue #441](https://github.com/eduardofsamaral/trip-planner/issues/441):

1. **Abertura** — galeria, título, descrição, quatro chips e sinalização compacta de visto quando houver dado estruturado confiável.
2. **Percurso e mapa** — visão geográfica panorâmica e sequência dos destinos.
3. **Agrupamentos** — cidades-base, circuitos e regiões, na ordem real do percurso.
4. **Decisão sazonal** — quando houver comparação relevante.
5. **Informações transversais** — conexões, voos e requisitos que atravessam agrupamentos.
6. **Execução detalhada** — calendário e logística operacional.
7. **Orçamento detalhado**.
8. **Preparação e informações práticas**.
9. **Fontes e pendências**.

Esta ordem é normativa para a composição visual global. Blocos condicionais podem ser omitidos quando não houver conteúdo útil e suficientemente sustentado, sem placeholder nem alteração da ordem relativa dos demais. O template controla a apresentação; o Publication Plan declara presença, ordem e visibilidade das unidades. O renderer não deduz essas propriedades a partir de headings ou marcação do Markdown.

Este contrato continua governando semântica, alocação e conteúdo dos agrupamentos. A ordem interna de cidade-base, circuito e região permanece definida na seção 3.5.4 e não é alterada pela sequência global. Histórico de alterações, inventários editoriais e metadados de implementação permanecem internos.

#### 3.5.3 Tipos de agrupamento e seus limites

- **Cidade-base:** localidade com noite e função de apoio a visitas locais ou deslocamentos próximos.
- **Circuito itinerante:** percurso contínuo com etapas sucessivas, deslocamentos e eventualmente noites, sem uma única cidade que funcione como base para todo o conjunto.
- **Agrupamento regional:** conjunto coerente de localidades/experiências sem uma cidade-base dominante; não deve ser artificialmente convertido em circuito ou cidade-base.
- **Destino com noite independente:** recebe agrupamento próprio quando constituir etapa turística autônoma e relevante; noite meramente técnico não basta.
- **Bate-volta:** destino visitado sem hospedagem; pertence ao agrupamento da cidade-base de origem.
- **Parada de passagem:** visita vinculada a um trecho ou etapa de deslocamento; não recebe aba/agrupamento próprio sem autonomia turística justificada.
- **Experiência transversal:** experiência realmente compartilhada por várias etapas ou sem vínculo operacional exclusivo com uma base; não duplicar fichas locais.

Cidade-base, circuito e agrupamento regional ocupam o mesmo nível de navegação quando forem agrupamentos principais, mas não precisam compartilhar o mesmo modelo interno. Não impor a circuitos títulos próprios de cidade-base (por exemplo, bairros ou transporte urbano) nem omitir logística específica do circuito.

#### 3.5.4 Contrato interno da cidade-base e do circuito

Cidade-base: manter a sequência funcional Perfil e logística → Atrações e experiências → Bate-voltas e excursões → Gastronomia → Restaurantes (subseção condicional) → Bairros e hospedagem → Transporte local. Os blocos condicionais só aparecem quando houver conteúdo operacional relevante. Títulos equivalentes devem ser canônicos e não receber nomes de cidades, qualificadores ou duração.

Circuito itinerante: organizar conforme a experiência real, contemplando quando aplicável função/logística, etapas e experiências, hospedagem durante o percurso, alimentação e transporte/condições operacionais. Não criar seções vazias para reproduzir a cidade-base.

Agrupamento regional: definir a hierarquia a partir da geografia e da lógica da visita. Identificar claramente localidades, origem dos deslocamentos e noites, sem simular uma base inexistente.

Atrações e experiências precedem Gastronomia. Pratos e experiências culinárias pertencem a Gastronomia; estabelecimentos pesquisados pertencem à subseção Restaurantes, quando houver seleção/informação operacional. “Bate-voltas e excursões” é o título canônico; a origem deve ser informada no conteúdo/dados, não no heading.

#### 3.5.5 Regra de alocação: local, agrupamento ou transversal

A localização é determinada pelo alcance operacional e pela decisão do viajante:

- entidade/atração específica → ficha da atração;
- bate-volta → cidade-base de origem;
- rotina, serviços, bairros, hospedagem ou transporte urbano → cidade-base;
- etapa, noite, alimentação ou transporte próprio de travessia → circuito itinerante;
- conjunto de localidades sem base dominante → agrupamento regional;

Quando um circuito itinerante conecta duas cidades-base, sua travessia não deve ser reclassificada como deslocamento interurbano simples. A comparação de operador, veículo, etapas, noites e condições operacionais permanece no painel do circuito. O `TransportSummary` pode sintetizar a travessia na sequência principal, mas a ficha detalhada não deve ser duplicada em “Deslocamentos entre cidades-base”, que reúne somente ligações interurbanas entre bases.
- comparação que atravessa bases/etapas ou requisito comum a toda a viagem → planejamento transversal;
- sequência geográfica, calendário e execução porta a porta → Planejamento da viagem;
- consolidação de custos → Orçamento;
- entrada nacional e preparação do viajante → Preparação e informações práticas.

Conteúdo transversal só existe quando comparar, orientar ou estabelecer uma condição que ultrapasse uma única base/etapa. Se a informação se aplica a uma única localidade, mantê-la local. Se a comparação global não acrescentar decisão, não criar seção transversal. Não duplicar conteúdo: cada informação tem um local primário; resumos podem sintetizar e apontar para esse local.

#### 3.5.6 Visão geral e não duplicação

A Visão geral responde por que, quando e em que configuração a viagem faz sentido. Pode conter resumo executivo, decisão/atratividade, época recomendada, comparativo sazonal, viabilidade e indicadores essenciais, conforme evidência e utilidade.

Não reproduzir fichas de atrações/restaurantes/hospedagens, distribuição detalhada de noites, cronograma, logística completa ou orçamento discriminado quando esses conteúdos tiverem local próprio. Indicadores, mapas e componentes devem sintetizar, não replicar explicações. Cada repetição precisa ter finalidade diferente e agregar informação necessária.

#### 3.5.7 Preparação: funções obrigatórias e subdivisões condicionais

Todo roteiro deve avaliar documentos/regras de entrada, segurança/cultura, saúde, acessibilidade, contatos/emergências, fontes e pendências. Documentos/entrada, informações práticas, contatos e fontes devem ter localização previsível. Agrupar orientações em PracticalInfoCard por tema quando isso reduzir densidade e facilitar consulta; evitar cards excessivos e conteúdo repetido. Alertas acionáveis usam Alert com severidade, escopo geográfico, data e fonte; cautela elevada não equivale automaticamente a risco crítico. Saúde e acessibilidade podem ser cards temáticos ou subseções independentes quando houver conteúdo concreto suficiente; caso contrário, integrar com âncora clara ou omitir sem inventar generalidades. Contatos usam EmergencyContact, distinguindo emergência nacional, contatos locais e assistência consular. Divergências de discagem permanecem declaradas, sem explicações móveis/fixos inferidas. Não presumir acessibilidade nem ausência de risco. Pendências e alternativas só são publicadas quando existirem; histórico e metadados editoriais são internos.

#### 3.5.8 Semântica, apresentação e componentes

- Mesma função editorial implica título canônico e nível semântico iguais, salvo diferença de escopo comprovada.
- A hierarquia HTML deve refletir relações pai-filho reais. Não corrigir heading semanticamente errado com CSS, caixa alta, classes de tamanho ou numeração.
- Componente visual é escolhido pela função editorial e pelo contrato do domínio, nunca apenas por conveniência de implementação. Indicator, FinancialIndicator, Chip, Alert, cards de destaque e cards de lista não são intercambiáveis.
- Atributos financeiros e informativos mantêm contratos próprios, definidos na seção de indicadores e nas Skills responsáveis.
- A apresentação deve consumir tokens do Design System; valores visuais locais não podem substituir tokens existentes.
- A ausência de conteúdo útil implica omissão, não placeholder. A falta de evidência decisória deve ser declarada como pendência/estado explícito.
- A concisão não autoriza remover riscos, condições, custos, fontes, incertezas ou informação necessária à execução.

#### 3.5.9 Testes independentes e critérios de generalização

Os testes devem validar este contrato, não apenas reproduzir os headings presentes nos roteiros-piloto. A suíte deve incluir fixtures sintéticas independentes para: (a) somente cidades-base; (b) cidade-base com bate-voltas; (c) circuito itinerante; (d) bases combinadas com circuito; (e) agrupamento regional; (f) seções condicionais ausentes; (g) pesquisa incompleta; e (h) conteúdo transversal que compara várias etapas.

Validar automaticamente, quando aplicável: títulos canônicos, níveis, relações pai-filho, ordem, classificação, localização do conteúdo, ausência de seções vazias, duplicações detectáveis, integridade de links/âncoras e uso dos componentes/tokens exigidos. Validar também o DOM publicado, acessibilidade e comportamento responsivo desktop/mobile. Testes de compilação, presença de classes ou snapshots isolados não bastam.

O contrato só é generalizado quando um roteiro novo, com agrupamentos diferentes dos pilotos, puder ser estruturado sem criar regras ad hoc para compensar lacunas normativas. Egito e Marrocos são casos de validação, não modelos exclusivos.

**Registro de versão:** 2.0 — formaliza a apresentação temática de informações práticas, a separação entre alertas e orientações e o uso compartilhado de contatos de emergência, preservando a adaptação de conteúdo por destino.

#### 3.5.10 Publicação estruturada e independência da fonte Markdown

- A composição da página é governada pelo Publication Plan validado junto ao dataset da viagem, não pela posição ou sintaxe do conteúdo no Markdown.
- O plano declara seções semânticas, ordem, unidades de conteúdo, visibilidade, estado de migração, referências tipadas e justificativas de exclusão.
- Cada unidade pública deve estar migrada para um registro canônico/editorial ou bloco narrativo estruturado, ou permanecer explicitamente pendente. Unidade pendente mantém a publicação em estado parcial; não pode ser silenciosamente omitida nem renderizada como placeholder.
- Conteúdo interno não é publicado. Exclusão editorial exige justificativa e rastreabilidade.
- A publicação só está pronta quando todas as unidades públicas previstas estiverem resolvidas e validadas.
- Localizadores da fonte Markdown servem à proveniência e à verificação de paridade; não selecionam conteúdo, não determinam visibilidade e não são interpretados pelo renderer.
- Narrativa contextual pode permanecer discursiva, mas deve ser migrada para estrutura narrativa própria. Fichas de domínio continuam tipadas e específicas; não achatar atração, prato, restaurante, hospedagem ou cidade em texto genérico.
- O Publication Plan não contém HTML, Liquid, classes CSS ou nomes de componentes. O renderer escolhe componentes conforme os tipos semânticos e os contratos de domínio.
- Os marcadores legados permanecem somente enquanto o Jekyll atual depender deles. Sua remoção exige corte autorizado e não faz parte da migração de conteúdo em andamento.


### 3.5.7 Propriedade de campos e fronteira entre domínio e editorial

Esta regra complementa a estrutura de apresentação: a decisão de onde uma informação aparece no roteiro não determina onde ela é armazenada. **Localização editorial e propriedade do dado são decisões distintas.** Uma informação pode ser apresentada junto a uma ficha editorial e, ainda assim, pertencer à entidade canônica referenciada.

1. **Atributo de domínio:** característica própria, verificável e reutilizável de uma entidade. Deve ser modelada como campo tipado na entidade responsável.
2. **Atributo editorial:** característica da própria interpretação ou orientação editorial, estruturada em campo próprio quando houver vocabulário, unidade ou validação definidos. Não deve copiar um fato da entidade relacionada.
3. **Conteúdo de seção (`sections`):** narrativa ou composição editorial com desenvolvimento próprio — contexto, experiência, observações, limitações, cuidados, adequação e integração no roteiro. Não usar para atributos compactos ou relações.
4. **Relação:** ligação entre entidades deve usar referência tipada, não rótulo textual. A apresentação pode resolver e compor o nome a partir da relação.
5. **Dado derivado:** calcular na camada apropriada; não manter cópia editável concorrente. Quando um snapshot histórico for necessário, registrar explicitamente seu escopo e data.

Aplicações obrigatórias:
- **Atrações:** duração típica de visita e melhor janela são atributos estruturados do registro de atração, fora de `sections`. Não confundir duração típica com `Activity.duration_minutes`, que representa uma atividade planejada concreta. Custos são referências a itens de orçamento, não texto monetário duplicado.
- **Gastronomia:** categoria, ingredientes, alergênicos, período de consumo e relação de locais onde encontrar pertencem a `FoodExperience`. `FoodEditorial` mantém contexto cultural, experiência de consumo e ressalvas narrativas.
- **Restaurantes:** identidade, local, área, atributos operacionais e classificação comparativa pertencem às entidades `Restaurant`/`Place`. Área é referência geográfica, não `area_label`. Horários e pagamentos não devem ser copiados para `RestaurantEditorial`; ressalvas editoriais podem explicar limitações sem republicar listas concorrentes. Nível de preço não substitui valores observados; estes pertencem a `BudgetItem`.
- **Hospedagem:** identidade, tipo, local, área e valores/condições estruturáveis pertencem a `Stay`/`Place`. Perfil, vantagens, limitações e adequação podem permanecer como conteúdo editorial.
- **Cidades e lugares:** nomes, tipos, hierarquia territorial, endereço e coordenadas pertencem a `Place`; a ficha editorial explica identidade, atmosfera, patrimônio e experiência.

É proibido introduzir um campo em `sections` apenas porque o componente atual o consome dali. A correção deve começar no contrato de domínio/editorial, seguir para validação e fixtures e só então atualizar transformadores e componentes. Não remover conteúdo existente até mapear sua fonte, semântica, evidência e consumidor.

A matriz detalhada está em [Modelo de Domínio e Conteúdo Editorial](./Modelo_Dominio_Editorial.md). Esta regra prevalece sobre estruturas de PoC anteriores que tratem atributos canônicos como conteúdo de seção; tais documentos devem ser atualizados antes de orientar novas migrações.

## 4. Contratos de conteúdo e componentes

### 4.1 Atrações e experiências

- Usar o contrato de ExperienceCard/HighlightCard estabelecido pelas Skills especializadas e pelo Catálogo de Componentes.
- Classificar prioridade como **imperdível**, **recomendada** ou **complementar**, quando houver avaliação suficiente.
- Preservar observação, percurso/experiência, acesso e custo, horário, cuidados e integração ao roteiro.
- Cada ficha de atração deve respeitar o padrão de imagem única e atribuição verificável definido na Skill Editorial.
- Não converter texto narrativo em card apenas para uniformizar aparência; aplicar o componente quando a unidade de conteúdo for efetivamente uma atração/experiência.

### 4.2 Bate-voltas e excursões

- Manter a análise junto à cidade-base de origem.
- Apresentar duração porta a porta, frequência, conexões, custo, esforço, tempo útil no destino e alternativa com noite quando pertinente.
- Comparações de transporte devem estar dentro da excursão ou do trecho ao qual pertencem. Não deslocar uma comparação para uma seção global desconectada do contexto.
- Distinguir bate-volta, excursão longa, parada de passagem e extensão opcional.

### 4.3 Gastronomia e restaurantes

A organização padrão é **contextualizada por cidade-base ou circuito**, com camada transversal excepcional — não uma seção gastronômica obrigatória em todos os roteiros.

- **Pratos e bebidas (FoodCard):** ficam no painel do agrupamento em que o viajante pode procurá-los/experimentá-los. Classificar corretamente a relação com o destino (especialidade da cidade, regional, culinária nacional ou popular na cidade); não atribuir origem local sem evidência.
- **Restaurantes e mercados (RestaurantCard):** ficam exclusivamente no agrupamento geográfico onde estão localizados. A ficha documenta o estabelecimento e sua oferta; não deve ser duplicada em outros painéis.
- **Experiências gastronômicas:** ficam junto à atração, etapa ou circuito que as origina. Uma experiência regional que atravesse várias bases pode ser sintetizada em bloco transversal, desde que tenha utilidade própria e não replique fichas locais.
- **Conteúdo transversal:** usar somente para panorama cultural ou experiência compartilhada por várias etapas, quando isso acrescentar contexto. Não criar catálogo nacional paralelo nem seção vazia para cumprir estrutura.
- **Repetição de pratos:** manter uma ficha principal. Em outra cidade, usar referência curta; criar ficha local distinta apenas quando houver variação regional/local relevante, oferta pesquisada ou experiência diferente sustentada por fontes.
- **Relação prato–restaurante:** FoodCard explica preparação, contexto, ingredientes e alergênicos; RestaurantCard registra endereço, menu, preço, funcionamento, pagamento e evidência. Referenciar o estabelecimento no FoodCard quando houver evidência específica, sem copiar sua ficha.
- **Maturidade da evidência:** distinguir menu oficial identificado, oferta associada e culinária indicada por fontes, sem converter popularidade ou reputação em confirmação de prato específico. RestaurantCard usa `evidence_state` e, para culinária indicada, `evidence_scope`; FoodCard usa somente prioridade editorial opcional (`priority`). Os rótulos são gerados pelos componentes conforme os Contratos Semânticos. Não confundir prioridade do prato com evidência de oferta do restaurante.
- **Ausência de dados:** não criar card vazio nem lista genérica para preencher seção. Uma indicação curta de pratos a procurar pode permanecer em texto se ainda não houver base suficiente para FoodCard; declarar a lacuna.
- **Ordem editorial:** gastronomia permanece subordinada às atrações e excursões, sem perder alertas de alergênicos, restrições, fontes ou condições decisórias.

A Skill de Gastronomia governa pesquisa, campos, evidência e componentes; este contrato governa apenas a associação editorial e a não duplicação.


### 4.4 Hospedagem

- Distinguir cidade/região recomendada, critérios de seleção e propriedades candidatas.
- Preservar padrão de conforto, privacidade, localização, preço, datas, condições e pendências.
- Não sugerir que uma propriedade foi reservada ou que sua disponibilidade está garantida.

### 4.5 Transportes

- Na seção transversal “Transportes”, a subseção “Deslocamentos entre cidades-base” reúne somente ligações interurbanas entre bases. Transporte urbano e bate-voltas vinculados a uma base permanecem no painel de origem; a logística e a comparação de operador/veículo de um circuito itinerante permanecem no painel do circuito. O `TransportSummary` pode resumir a travessia na rota principal, sem duplicar a ficha detalhada.
- “Contratação e reconfirmação” é o título canônico do checklist transversal de ações pendentes. Seu conteúdo varia conforme o destino e pode reunir emissão de voos, contratação de circuito/operador, compra de bilhetes e reconfirmação de serviços. Deve consolidar ações e dependências sem repetir a comparação completa das alternativas nem sugerir reserva confirmada.
- Organizar a análise por trecho: origem/destino, alternativas, duração porta a porta, custo, conforto, frequência, conexões e riscos.
- Distinguir visualmente a opção preferencial, as alternativas viáveis, as alternativas condicionais/em avaliação e as etiquetas meramente informativas. A categoria deve ser explícita na marcação semântica, não inferida pelo texto; somente a opção efetivamente recomendada recebe o fundo de destaque do card.
- **Vocabulário controlado das classificações de transporte:** usar somente os rótulos canônicos “Opção principal”, “Alternativa viável”, “Uso condicionado” e “Informativo”, correspondentes às classes `preferred`, `alternative`, `conditional` e `informational`. Não acrescentar complemento após “ · ”: a função, vantagem e condição pertencem ao texto descritivo da opção. A classe HTML é a autoridade da categoria; nunca inferir a classe pelo texto.
- Não usar adjetivos genéricos ou juízos sem critério, como “mais prático”, “essencial”, “boa opção”, “recomendado no centro histórico”, “premissa econômica”, “modal-base” ou “rede estruturante” como rótulos isolados. Converter a justificativa em complemento verificável, preservando-a no texto descritivo quando necessário.
- O complemento é opcional quando o tipo de opção já estiver claro (por exemplo, “Opção principal”); não repetir a tag no título ou no parágrafo. Manter a tag curta, comparável entre destinos e fiel ao conteúdo operacional documentado. Se a justificativa não estiver sustentada, usar somente o prefixo da categoria e preservar a incerteza na descrição.
- Para os componentes de transferência do percurso (incluindo `transfers` e `route_stages[].transfer_after`), declarar o campo `status_state` explicitamente. Estados aceitos: `pending` (pendente/a confirmar), `review` (em avaliação), `reference` (referência de deslocamento) e `neutral` (sem classificação adicional). O estado controla exclusivamente a variante visual; o campo `status` preserva o texto contextual já validado e não deve ser reescrito automaticamente.
- O layout não pode inferir estado, cor ou variante a partir do texto de `status`, nem usar `status_variant` como contrato paralelo. Na ausência de `status_state`, aplicar `neutral`; não interpretar a redação para preencher o campo.
- Não confundir o estado semântico da transferência com recomendação do modal, confirmação de reserva ou disponibilidade operacional. A classificação `reference` não significa que o deslocamento foi contratado; `pending` e `review` mantêm as pendências descritas no roteiro.
- Nas opções de voos internacionais (`international_flights.legs[].options`), declarar `flight_state` explicitamente: `recommended`, `alternative`, `low_priority` ou `no_route`. O renderer apresenta, respectivamente, “Recomendado”, “Alternativa”, “Baixa prioridade” e “Sem rota identificada”; não inferir estado pelo texto legado de `tag` nem pela classe antiga `variant`.
- Aplicar `no_route` somente a uma opção/trecho de voo cuja pesquisa não identificou rota comparável; não usar para classificar aeroportos em listas separadas. A ausência de rota encontrada não prova impossibilidade permanente.
- O estado de voo expressa avaliação comparativa da rota, não cotação, disponibilidade para datas exatas, emissão, proteção de conexão ou reserva. Condições operacionais e incertezas permanecem na descrição e nos detalhes.
- Comparações devem estar associadas ao trecho ou à excursão específica.
- Separar dados observados, estimativas e itens a reconfirmar.
- Incluir acesso ao aeroporto, tempo do centro ao aeroporto e antecedência recomendada quando aplicável.

### 4.6 Mapas

- Incluir mapas quando ajudarem a compreender a geografia, as bases, os bate-voltas ou a sequência da viagem.
- Quando houver mapa geral da rota, usar o título editorial comum **“Mapa da rota”** em todos os roteiros. O texto descritivo, os pontos e a representação geográfica variam conforme o destino; o título não.
- Em roteiros maduros com rota geográfica definida, configurar o mapa integrado do layout por meio do front matter `map`, incluindo sequência, linha da rota e pontos nomeados com coordenadas. O mapa deve contemplar as etapas relevantes de circuitos itinerantes, sem convertê-las em cidades-base.
- A galeria de abertura deve seguir a regra de cinco imagens da Skill Editorial quando houver cinco imagens relevantes e licenciadas; nunca sacrificar relevância ou licenciamento apenas para atingir a quantidade.
- Relevância contextual é critério obrigatório para toda imagem publicada (capa, galeria e fichas): a fotografia deve corresponder de modo identificável e verificável ao destino/atração/experiência efetivamente incluído na rota-base. Imagens genéricas ou intercambiáveis, mesmo visualmente atraentes, não substituem imagens específicas; se não houver opção adequada e licenciada, usar fallback neutro e registrar a pendência.
- A galeria deve representar a diversidade do itinerário, com assuntos distintos e legendas fiéis ao que aparece na fotografia. Validar a correspondência imagem–destino, a autoria, a origem e a licença antes da publicação.
- Representar a rota-base separadamente de opções e extensões. Não incluir destinos opcionais como se fossem parte do percurso confirmado.
- Um mapa pode agrupar cidades próximas; rotas complexas podem exigir mapas por região ou etapa.

## 4.7 Comparativo sazonal

Quando houver duas janelas relevantes e dados suficientes para compará-las, apresentar dois cards paralelos, um por período, com os critérios na mesma ordem. Cada critério contém ícone semântico, cabeçalho e síntese factual. Destacar com superfície positiva somente a vantagem demonstrável naquele critério; empates, incertezas, custos não cotados e ausência de evidência permanecem neutros e recebem rótulo textual explícito. Não declarar vencedor geral quando os resultados forem mistos.

O cabeçalho de cada card identifica período, classificação (principal ou alternativa) e janela de referência. Ao final, apresentar a decisão sazonal e a condição em que a alternativa faria sentido. Não repetir orçamento completo nem lista de atrações; fontes, datas de consulta e ressalvas permanecem nas seções próprias. Em telas estreitas, empilhar os cards sem alterar a ordem dos critérios. Não produzir comparativo quando os dados forem insuficientes ou a segunda janela não for uma alternativa real.

A implementação usa o include compartilhado `trip/seasonal-comparison.html`; os critérios e textos continuam no documento da viagem, como fonte de verdade. Toda aparência consome tokens do Design System, sem valores visuais locais. Quando o comparativo sazonal completo for aplicável pelo limiar definido na Skill de Planejamento Inteligente, o comparativo visual integra o Bloco C, na seção de orçamento detalhado, acompanhado das premissas financeiras, fontes e ressalvas.

## 5. Front matter e indicadores

- Respeitar o contrato de entrada definido na Skill Editorial.
- Metadados editoriais devem ter origem rastreável e não contradizer o corpo do roteiro.
- Os seis indicadores, quando disponíveis, seguem as chaves semânticas: `duration`, `accommodation`, `base-cities`, `period`, `origin-return` e `budget`.
- Não inferir duração, noites, orçamento ou período a partir de texto ambíguo. Se o dado estiver ausente ou inconsistente, registrar a pendência e omitir o indicador até validação.
- O status visível deve refletir o estado real do planejamento. Não usar linguagem de reserva ou confirmação sem declaração explícita do usuário.

## 6. Regras de preservação durante a migração

Antes de alterar um roteiro, produzir inventário de:
- decisões aprovadas e alternativas não aprovadas;
- cidades, regiões, atrações, restaurantes e hospedagens;
- noites, calendário, deslocamentos e comparações de transporte;
- valores, moedas, premissas, totais e itens excluídos;
- vistos, entrada, segurança, saúde e acessibilidade;
- fontes, datas de consulta, créditos e licenças;
- mapas, imagens, links, pendências e histórico.

Durante a migração:
- Na arquitetura-alvo, declarar unidades e seções no Publication Plan estruturado, com visibilidade e estado explícitos. Marcadores PUBLIC/INTERNAL do Markdown são apenas mecanismo legado do site atual e não podem controlar o build Astro, a composição ou a cobertura da nova publicação. Preservar a fonte legada até a paridade e o corte autorizados.
- Manter auditorias editoriais, inventários de imagem, matrizes de triagem e notas de implementação fora dos blocos públicos, preservando-os na fonte quando ainda forem úteis ao controle do projeto.
- preservar o texto válido, mesmo que sua posição mude;
- remover duplicações somente quando a equivalência for comprovada;
- não substituir fontes antigas por novas sem registrar a razão e a data;
- não atualizar preços, horários, vistos ou segurança como parte automática de uma migração exclusivamente visual; quando o escopo autorizado incluir pesquisa e atualização factual, consultar fontes atuais, registrar evidência, data e divergências, preservando a versão anterior no histórico;
- não resolver contradições por inferência; registrar para revisão;
- não alterar rota, agrupamento, datas, noites, orçamento ou estado sem autorização.


### 6.1 Completude de planejamento não depende de reservas

A migração deve preservar o conteúdo necessário para planejar, comparar e decidir. **Não exigir reserva, compra, emissão, pagamento ou contratação** de voos, hospedagens, transportes, ingressos, guias ou excursões para declarar uma unidade migrada ou um roteiro editorialmente completo.

Para fins de migração e publicação, a unidade deve preservar, conforme aplicável:
- voos: rotas, aeroportos, conexões, companhias/operadores, duração, faixas de preço, condições e alternativas;
- hospedagem: regiões e propriedades candidatas, localização, vantagens, limitações, preços de referência e recomendação;
- transportes: modalidades possíveis, duração porta a porta, custos estimados, condições e opção recomendada;
- ingressos e excursões: atrações, tarifas publicadas, categorias de visitante, modalidades, operadores, inclusões/exclusões e condições;
- orçamento: estimativas, faixas, premissas, escopo, moeda, inclusões/exclusões e contingência;
- decisões: opções avaliadas, recomendação ou escolha aprovada, justificativa, evidências, trade-offs e decisões ainda em aberto.

Separar três dimensões: (1) estado da pesquisa/evidência e sua atualidade; (2) estado da avaliação/recomendação/decisão; (3) eventual contratação externa, que só pode ser registrada quando declarada pelo usuário. Não inferir uma dimensão a partir de outra. “Recomendado” não significa “selecionado”; “selecionado” não significa “reservado”; ausência de reserva não significa ausência de pesquisa.

O Publication Plan deve refletir a cobertura do conteúdo de planejamento, não a contratação de serviços. Uma unidade pode estar migrada com valores estimados, alternativas em avaliação ou reconfirmação futura, desde que essas condições estejam explícitas e rastreáveis. Uma lacuna só permanece pendente quando faltar conteúdo relevante, evidência necessária ou uma decisão que altere a interpretação — nunca apenas porque não existe reserva.


## 7. Validação obrigatória por roteiro

Uma migração só pode ser considerada concluída quando passar por:

1. **Integridade de conteúdo:** todos os itens do inventário foram preservados ou têm justificativa explícita de consolidação.
2. **Coerência editorial:** títulos, hierarquia e sequência seguem este contrato.
3. **Coerência de dados:** front matter, indicadores, resumo, mapa, bases e calendário não se contradizem.
4. **Coerência de domínio:** atrações, bate-voltas, gastronomia, hospedagem e transporte seguem suas Skills.
5. **Fontes e imagens:** links, datas, autoria, licença, alt text e créditos continuam presentes.
6. **Publicação:** Jekyll gera a página sem erros; navegação e links internos funcionam.
7. **Responsividade e acessibilidade:** validar desktop e mobile, headings, foco, contraste, imagens, tabelas e mapas.
8. **Revisão visual comparativa:** conferir lado a lado com o Egito, sem exigir que destinos diferentes tenham o mesmo volume ou conteúdo.
9. **Rastreabilidade editorial:** conferir o inventário semântico e o mapa conteúdo → apresentação; cada unidade relevante deve ter destino claro, e o HTML publicado deve refletir a função informacional prevista.
10. **Densidade e escaneabilidade:** confirmar variedade funcional de formatos, ausência de blocos extensos que misturem assuntos e ausência de cards/tabelas artificiais; custos, etapas, comparações, decisões e alertas devem ser localizáveis rapidamente.
9. **Atlas:** atualizar apenas se uma decisão estrutural ou o estado geral tiver mudado.

Cada roteiro deve ser migrado em PR próprio ou em PRs pequenos de escopo inequívoco. Não mesclar sem autorização explícita.

## 8. Aplicação progressiva

A aplicação progressiva não limita o alcance normativo: as regras deste contrato valem para todos os roteiros e documentos novos desde sua aprovação. A migração dos documentos existentes ocorre por ondas, acompanhada pela matriz de migração. Egito e Marrocos são pilotos de validação, não exceções nem padrões exclusivos.

O fluxo aprovado para esta rodada é:
1. Formalizar este contrato e inventariar os 16 roteiros.
2. Migrar Marrocos como piloto completo, preservando seu conteúdo e suas decisões.
3. Comparar Marrocos com Egito e corrigir o contrato se a experiência revelar lacunas reais.
4. Após aprovação do piloto, migrar os roteiros complexos (China, Japão e Coreia) e depois os demais em ondas por maturidade.
5. Manter roteiros apenas desejados ou em avaliação em formato proporcional ao estágio; não fabricar conteúdo para fazê-los parecer completos.

**Registro de versão:** 1.7 — explicita que completude editorial e migração correspondem à paridade do conteúdo de planejamento, sem exigir reservas ou contratações.


## Governança dos testes e precedência do contrato editorial

O Contrato Editorial é a fonte normativa única para arquitetura da informação, semântica, nomenclatura e alocação de conteúdo. A Skill Editorial traduz essas regras em requisitos de publicação; a Skill de Planejamento define a pesquisa e o conteúdo; a Skill do Sistema de Design implementa os contratos visuais. Testes devem derivar seus critérios deste contrato e incluir fixtures sintéticas, não apenas snapshots dos roteiros existentes.

O contrato editorial vigente e as Skills responsáveis por cada domínio são a fonte de verdade para os testes de migração. Testes automatizados devem acompanhar a arquitetura aprovada; não podem exigir que um roteiro retorne a estruturas, rótulos, campos ou redações superados.

- Ao alterar o contrato ou uma Skill, revisar na mesma mudança os testes estruturais e de conteúdo afetados.
- Testes estruturais verificam a arquitetura vigente: componentes, campos, hierarquia, navegação, acessibilidade e comportamento.
- Testes de conteúdo verificam presença, integridade, relações, estados e coerência da informação, sem exigir redações literais ou seções que deixaram de fazer parte do contrato.
- Testes de regressão preservam conteúdo válido e funcionalidades aprovadas; não congelam soluções editoriais substituídas.
- Toda falha deve ser classificada antes da correção: defeito do roteiro, defeito de implementação, teste obsoleto ou ambiguidade/contradição do contrato.
- Quando o teste estiver obsoleto, corrigir o teste e registrar a razão. Não alterar conteúdo editorial apenas para satisfazer uma expectativa antiga.
- Quando houver ambiguidade no contrato, resolver a autoridade e atualizar a documentação antes de impor uma nova expectativa automatizada.

A aprovação da migração exige que testes e roteiro estejam alinhados ao mesmo contrato vigente. Compatibilidade com estruturas antigas só deve ser mantida quando houver requisito explícito de suporte legado. Toda PR de alteração deve cumprir o Protocolo Obrigatório de Execução das Skills e apresentar as evidências exigidas; o gate automatizado de governança é adicional aos testes técnicos e não os substitui.

## Governança transversal de tags e rótulos semânticos

Esta seção estabelece a regra editorial comum a todos os roteiros e componentes. A uniformidade é estrutural e semântica; não significa impor o mesmo vocabulário a conceitos diferentes.

### Princípios obrigatórios

1. Toda tag de estado ou recomendação pertence a uma família semântica identificável. Cada família define estados permitidos, rótulos canônicos, critérios de uso e apresentação.
2. O estado declarado nos dados/contrato é a fonte de verdade. Não inferir estado, variante cromática ou recomendação a partir do texto visível.
3. O texto da tag deve corresponder ao estado declarado e usar o rótulo canônico da família. Sinônimos concorrentes para o mesmo estado não são permitidos sem justificativa documentada.
4. A tag comunica o estado semântico; o título e o conteúdo do card identificam o objeto, modalidade, destino ou categoria. Não repetir na tag informação já evidente no próprio card.
5. Complementos após o rótulo são opcionais. Só devem ser usados quando acrescentarem uma condição, distinção ou informação necessária que não esteja clara no título, no contexto ou no conteúdo do card. Não exigir complemento em todas as tags.
6. Preferência, prioridade editorial, evidência, cotação, adequação, disponibilidade, seleção, reserva, estado operacional e metadados descritivos são dimensões distintas. Não usar uma para representar outra.
7. Tags, Chips, Indicators e Alerts têm funções diferentes. Metadados descritivos compactos permanecem metadados/Chips; fatos estruturados permanecem Indicators; condições que exigem atenção permanecem Alerts. Não converter tudo em tags.
8. A concisão é parte da uniformidade. Remover palavras redundantes sem apagar condições, ressalvas ou diferenças relevantes.

### Famílias e autoridade

A taxonomia e os rótulos canônicos por domínio são definidos em [Contratos Semânticos dos Componentes de Domínio](./Contratos_Semanticos_Componentes.md#14-governanca-transversal-de-tags). As Skills especializadas aplicam esses contratos no seu domínio e não criam vocabulários concorrentes. Quando uma família ainda não tiver estado ou rótulo formalizado, preservar o texto e a informação existentes; não inventar uma classificação durante a migração.

### Critério de revisão contextual

Antes de aprovar uma tag, ler conjuntamente o título, a tag e o conteúdo do card. Se a tag apenas repetir o modal, objeto, destino, tipo de estabelecimento ou categoria já explícitos, remover o complemento. Exemplo: em um card cujo título identifica a alternativa como carro, usar **“Uso condicionado”**, e não “Uso condicionado · carro ou transporte por trechos”. Manter o detalhe operacional no texto descritivo do card.

### Migração e testes

Migrar por família em PRs pequenas. Cada mudança deve demonstrar: estado permitido; correspondência estado/rótulo/variante; ausência de inferência textual; ausência de redundância contextual; preservação de fatos, fontes, condições e exceções; e validação responsiva. Não alterar o significado de dados existentes para adequá-los a um novo rótulo.


## 3.6. Descrição editorial universal de cidades-base e circuitos

A descrição apresentada no cabeçalho de toda cidade-base deve valorizar a cidade como destino independente, destacando identidade, patrimônio, cultura, gastronomia, paisagem, atmosfera e experiências documentadas. A função logística (base de entrada/saída, ponto de partida, conexão ou apoio a bate-volta) não substitui a apresentação do destino.

Para circuitos itinerantes, a descrição deve apresentar a experiência da travessia e suas características geográficas, culturais e paisagísticas. Não reduzir o circuito a um deslocamento entre bases ou a uma transferência.

A autoridade do dado é o campo efetivamente consumido pelo renderer. No fluxo `trip/visit-group-chapter.html type="city"` → `trip/city-chapter.html` → `components/chapter-header.html`, o texto exibido é obtido de `page.bases[].role`, repassado como `description`. Um parâmetro `description` enviado à chamada externa de cidade não altera o cabeçalho se o include intermediário não o encaminhar. Em circuitos, usar o `description` encaminhado ao `chapter-header.html`.

A regra abrange todos os 16 roteiros existentes e novos roteiros. Conexões técnicas sem visita ou noite turístico são exceção e podem ser descritas pela função operacional, sem serem apresentadas como destinos.


### 3.4 — 01/01/2027: referência canônica de excursões em bate-voltas

- `VisitGroup.excursion_refs` passa a ser a relação exclusiva entre cada `VisitGroup` do tipo `day_trip` e sua `Excursion`, com exatamente uma referência tipada e resolvível.
- `VisitGroup.stage_refs` permanece reservado às etapas `RouteStage` dos circuitos itinerantes.
- A validação e a composição não inferem associações por base, origem, destino, título ou nome.
- A base de partida e os destinos da `Excursion` devem ser coerentes com as referências do `VisitGroup`.


**Vocabulário de hospedagem:** usar “noite/noites” para quantidades e indicadores (por exemplo, “5 noites em Cairo”); preservar “pernoite” quando designar o ato ou a necessidade de passar a noite em um local (por exemplo, “pernoite em Midelt”, “exige pernoite no deserto” ou “pernoite logístico”). Não substituir termos de domínio como `overnightCount` e `overnightPlace`.


### 3.3 — 28/12/2026: propriedade canônica de atributos factuais

- Categoria gastronômica pertence a `FoodExperience.category`; não declarar `category_label` em `FoodEditorial.sections`.
- Ingredientes, alergênicos, período de consumo e locais onde encontrar pertencem a `FoodExperience`.
- Área de restaurantes é relação `Restaurant.area` com `Place`; não declarar `area_label` em `RestaurantEditorial.sections`. Hospedagens preservam `StayEditorial.sections.area_label` no contrato vigente.
- Especialidades, horários e meios de pagamento conhecidos pertencem a `Restaurant`; preços observados pertencem a `BudgetItem` e são referenciados por `RestaurantEditorial.price_refs`.
- Duração e janela de visita pertencem a `AttractionEditorial.typical_visit_duration` e `AttractionEditorial.best_visit_window`; custos são ligados por `cost_refs`. Esses atributos não pertencem a `sections`.
- `sections` permanece reservado a contexto, experiência, observações, ressalvas, cuidados e adequação narrativa.


## Regra universal — excursões, localidades e atrações

As regras deste contrato são obrigatórias para todos os roteiros, independentemente de estarem migrados, em migração ou no modelo documental legado. A migração de cada roteiro é responsável por adequá-lo integralmente às regras vigentes. Não há um padrão legado permanente; também não se antecipam alterações transversais fora do escopo de migração do respectivo roteiro.

- **Excursion** representa a experiência do bate-volta: base de partida, percurso, duração, transporte e características operacionais.
- **Place** representa cada localidade ou sítio visitado, respeitando a ordem do percurso.
- **AttractionEditorial** representa cada atração específica dentro de uma localidade.
- Atrações vinculadas a uma excursão são apresentadas dentro do card da excursão, agrupadas por Place, e não na lista de atrações da cidade-base.
- Atrações locais da cidade-base permanecem no agrupamento da cidade-base.
- Cada atração aparece uma única vez. Não duplicar ficha, conteúdo, custos, mídias ou fontes em diferentes contextos.
- Um bate-volta não é uma AttractionEditorial.
- Relações entre Excursion, Place e AttractionEditorial devem ser explícitas e tipadas; nunca inferidas por títulos ou texto livre.
- Todo `VisitGroup` com `group_type: day_trip` deve declarar exatamente uma referência tipada a `Excursion` em `excursion_refs`. A associação não pode ser inferida por `parent_group`, origem, destino, título ou coincidência de IDs.
- `stage_refs` permanece reservado à associação de `RouteStage` em circuitos itinerantes; não representa a relação entre bate-volta e excursão.
- `excursion_refs` deve resolver para um registro `Excursion` único no mesmo dataset, com `scope/type/id` completos. A origem da excursão deve corresponder ao único Place da cidade-base pai, e todos os Places do VisitGroup devem estar contidos nos destinos da Excursion.
- VisitGroup, quando usado para organização editorial, não duplica os atributos canônicos da Excursion.

Na migração, verificar domínio, relações, atributos estruturados, narrativa editorial, composição pública, proveniência, estados editoriais, testes e apresentação responsiva. Preservar conteúdo e decisões válidas; não criar atrações ou dados para preencher lacunas.
