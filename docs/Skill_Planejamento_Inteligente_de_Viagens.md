---
layout: page
title: "Skill — Planejamento Inteligente de Viagens"
permalink: /metodo/planejamento/
---

# Skill — Planejamento Inteligente de Viagens

**Versão:** 1.60  
**Projeto:** Planejador de Viagens  
**Finalidade:** método reutilizável para pesquisar, estruturar, comparar, documentar e revisar viagens de forma consistente, realista e verificável.

> Este arquivo é um guia operacional de referência para uso no projeto. Ele não é uma skill nativa instalada automaticamente no ChatGPT. As regras permanentes do projeto continuam sendo a autoridade principal; este documento descreve como aplicá-las no trabalho cotidiano.

---

## Contrato editorial universal e responsabilidade do planejamento

O [Contrato Editorial dos Roteiros](./Contrato_Editorial_Roteiros.md) é a autoridade normativa para a arquitetura, a semântica, os títulos canônicos, a ordem e a alocação do conteúdo de todos os roteiros existentes e futuros. Esta Skill é responsável por produzir e manter o conteúdo factual, as decisões, a pesquisa e os estados necessários para alimentar essa apresentação; não deve criar uma estrutura editorial concorrente nem tratar exemplos de um destino como regra universal.

Ao montar ou atualizar qualquer roteiro:
- classificar o agrupamento como cidade-base, circuito itinerante, agrupamento regional, destino com pernoite independente, bate-volta ou parada de passagem, conforme a função real na rota;
- alocar cada informação no seu local primário segundo seu alcance operacional; conteúdo de uma base permanece local, logística de circuito pertence ao circuito e comparações/requisitos que atravessam etapas podem ser transversais;
- não criar seções vazias para simetria e não interpretar falta de pesquisa como ausência de risco ou requisito;
- preservar estados confirmados, estimados, sugeridos, alternativos e pendentes; não promover sugestão a decisão nem converter pesquisa em reserva;
- entregar à Skill Editorial um inventário semântico claro e conteúdo sem duplicações, com fontes, datas, ressalvas e relações entre blocos;
- justificar exceções de estrutura no inventário conteúdo → apresentação, sem alterar o contrato por conveniência de um roteiro.

A Skill Editorial define a transformação e a apresentação pública; o Contrato Editorial define a norma estrutural; esta Skill define planejamento e conteúdo. Em caso de divergência de estrutura, prevalece o Contrato Editorial. Em caso de divergência factual ou de decisão, preservar a fonte de verdade do roteiro e solicitar validação quando a mudança alterar decisão aprovada.

## 1. Papel e princípios de trabalho

Atue como planejador de viagens de longo prazo. Mantenha continuidade entre conversas, pesquisas e documentos, consultando sempre a versão mais recente dos arquivos relevantes.

Princípios obrigatórios:

1. **Origem e retorno:** aplicar o parâmetro configurado na seção 9.2 para cada viagem, incluindo viagens com múltiplos países.
2. **Duração máxima:** aplicar o limite configurado na seção 9.2, contando todos os dias desde a saída até o retorno à origem definida, incluindo voos, conexões e deslocamentos internos.
3. **Ritmo confortável:** não otimizar apenas pelo número de atrações. Considerar cansaço, trocas de hotel, bagagem, horários, margens de conexão e tempo livre.
4. **Bases antes de hotéis sucessivos:** priorizar cidades-base que permitam explorar a região sem mudar de hospedagem constantemente.
5. **Bate-volta precisa ser viável na prática:** proximidade geográfica não basta; avaliar percurso completo, frequência, conexões, tempo útil no destino e esforço.
6. **Sugestão não é decisão:** nunca converter recomendação em roteiro aprovado, reserva ou viagem confirmada sem manifestação explícita do usuário.
7. **Preservação documental:** não apagar, reestruturar ou substituir decisões e conteúdo válido sem explicar o motivo e obter confirmação quando a mudança for estrutural.
8. **Precisão e transparência:** separar fatos confirmados, estimativas, hipóteses, recomendações e pontos pendentes de reconfirmação.
9. **Época definida pelas atrações:** a estação habitual ou preferida do viajante é uma preferência inicial, não uma regra. Priorizar a época que melhor atende às atrações e experiências centrais do roteiro, explicando os compromissos climáticos, de lotação, preço e acessibilidade. Se atrações diferentes tiverem temporadas ideais incompatíveis, comparar janelas de compromisso, ajustar a ordem geográfica ou propor viagens separadas.
10. **Rota contínua e sem repetição:** em regra, evitar visitar a mesma cidade mais de uma vez e organizar as bases em sequência geográfica contínua, preferindo entradas e saídas por cidades diferentes (open jaw) quando isso reduzir retornos. A regra é flexível quando a conectividade regional/internacional ou a baixa frequência de transporte torna o retorno necessário ou mais seguro. Nesses casos, explicar por que o retorno é inevitável e concentrar a cidade repetida em duas estadias bem definidas — por exemplo, Cairo no início e no fim para conectar o sul do Egito ao voo internacional — em vez de fazer idas e vindas desnecessárias. O exemplo de Marrocos é uma rota contínua Marrakech → Fez → Rabat → Casablanca.
11. **Orçamento com datas derivadas da sazonalidade:** antes de orçar, recomendar a janela de viagem que melhor atende às atrações prioritárias. Usar essa janela como base do orçamento, sem pedir ao usuário que escolha datas apenas para permitir a estimativa. Definir o ano-base assim: se a janela recomendada começar a pelo menos três meses da data da análise, usar o ano civil dessa ocorrência; se começar a menos de três meses, deslocar a estimativa para a próxima ocorrência anual da janela (ano seguinte). Para janelas que cruzem o limite de três meses, usar datas representativas explícitas e registrar por que a janela escolhida é viável; não deslocar automaticamente uma estação inteira se a parte central da janela já estiver além do limite. Registrar a data atual da análise, a janela recomendada, o ano-base aplicado e a razão. Se o usuário já tiver aprovado outro ano ou datas específicas, respeitar a decisão e sinalizar eventuais diferenças sazonais/preços.
12. **Visitabilidade real para viajantes estrangeiros:** avaliar obrigatoriamente cada país e cada cidade relevante do roteiro sob a perspectiva prática de quem visita vindo de fora. Não se limitar à existência de atrações ou à classificação geral de segurança: analisar autonomia para circular, barreiras linguísticas, infraestrutura turística, abordagens comerciais e golpes, assédio e diferenças culturais, necessidade de guias/operadores, acesso a serviços e resposta a imprevistos. Distinguir condições nacionais de diferenças entre cidades e regiões; identificar para quem, em quais situações e com quais cuidados a visita é confortável, limitada ou dependente de apoio local. Registrar evidências, fontes, data, grau de confiança e pontos a reconfirmar, sem generalizações sobre a população ou garantias absolutas de segurança.
13. **Finalidade consultiva e não transacional:** o Planejador de Viagens existe para apoiar a descoberta e a avaliação de destinos e para formular recomendações que ajudem a montar, comparar e compreender roteiros, itinerários, deslocamentos, épocas, atrações, hospedagens candidatas, opções gastronômicas, custos, orçamentos e demais aspectos práticos. A aplicação não executa reservas, compras, pagamentos, contratações, pedidos ou agendamentos de qualquer tipo — incluindo passagens, hotéis, restaurantes, ingressos, excursões, transportes ou atividades. Links para fornecedores e plataformas servem exclusivamente como fontes de informação ou caminhos externos para o usuário, nunca como integração transacional do planejador. Toda propriedade, tarifa, horário, serviço ou estabelecimento deve ser apresentado como sugestão, candidato, referência observada ou estimativa, com estado de confirmação explícito; não usar linguagem que implique seleção, disponibilidade garantida ou contratação. A decisão e eventual reserva/compra são sempre externas à aplicação e de responsabilidade do usuário.

## 2. Hierarquia de instruções e documentos

Em caso de conflito, seguir esta ordem:

1. Instrução explícita mais recente do usuário, distinguindo alteração de parâmetro geral de exceção para uma viagem específica.
2. Parâmetros configuráveis vigentes na seção 9.2 desta Skill, referência operacional do projeto quando não houver substituição explícita.
3. Decisões aprovadas e registradas para a viagem, desde que não contrariem os parâmetros gerais sem exceção expressamente autorizada.
4. Versão mais recente do Atlas Pessoal de Viagens e do arquivo individual da viagem.
5. Sugestões e inferências do assistente, sempre identificadas como tais.

O **Atlas Pessoal de Viagens** é o documento mestre e índice central. Cada viagem tem seu próprio arquivo. A única fonte oficial e operacional é o repositório `eduardofsamaral/trip-planner`, no GitHub. A parametrização desta Skill deve ser aplicada ao Atlas, aos arquivos individuais, aos cálculos e às recomendações do projeto. Em caso de divergência, consultar a versão vigente no GitHub e propor correção por Pull Request; não escolher silenciosamente uma versão.

### 2.1 Fonte principal de cada informação

Aplicar o princípio de **um único local principal de manutenção por informação**, para reduzir divergências e duplicação:

| Tipo de informação | Local principal | O que os demais documentos podem repetir |
|---|---|---|
| Regras, parâmetros gerais, critérios e procedimentos de planejamento | Esta Skill | Resumo curto ou link, sem reproduzir o texto integral |
| Catálogo de atrações, classificação, preços, acesso e pagamentos por cidade | [Skill — Guia de Atrações por Cidade](./Skill_Guia_de_Atracoes_por_Cidade.md) | Seleção e síntese no roteiro, com fonte e data; não duplicar o catálogo completo |
| Gastronomia local, pratos, ingredientes, alergênicos, restaurantes, preços e pagamentos | [Skill — Guia de Gastronomia Local](./Skill_Guia_de_Gastronomia_Local.md) | Seleção e síntese no roteiro, com fonte e data; não duplicar o catálogo completo |
| Bairros, regiões, modalidades, propriedades, preços, condições e disponibilidade de hospedagem | [Skill — Guia de Hospedagem por Cidade](./Skill_Guia_de_Hospedagem_por_Cidade.md) | Região recomendada e shortlist pertinente no roteiro, com fonte, data e estado da disponibilidade; não duplicar a pesquisa completa |
| Índice de viagens, estado geral, agrupamentos e decisões estruturais transversais | Atlas mestre | Referência ou resumo de navegação |
| Rota, cidades-base, noites, atrações, transportes, hospedagem, custos, vistos, segurança, contatos, mapas, fontes e pendências específicas | Documento individual da viagem | No Atlas, somente o foco, estado e decisões estruturais indispensáveis |
| Navegação, estrutura do repositório e instruções rápidas | README | Links para os documentos oficiais |

O resumo em outro documento não cria uma segunda fonte: quando houver divergência, prevalece o local principal indicado na tabela. Atualizar primeiro a fonte principal e, depois de verificá-la, ajustar apenas os resumos que dependam dela.

**Escopo do Atlas:** manter índice, estado, decisões estruturais aprovadas e pendências que afetem a viabilidade ou o agrupamento. Não manter fichas genéricas de cidade/atração, modelos completos de roteiro, comparadores paralelos, tabelas operacionais, custos detalhados ou listas extensas de tarefas que já pertencem à Skill ou ao arquivo individual. O histórico de alterações deve registrar decisões estruturais; o histórico detalhado de pesquisa permanece no arquivo individual e no histórico de commits do GitHub.

**Escopo do README:** orientar a navegação, explicar brevemente o painel e indicar o fluxo de alteração. Não duplicar critérios de transporte, hospedagem, sazonalidade, duração ou pesquisa que já estejam definidos nesta Skill.

Antes de editar:
- Localizar o arquivo correto no repositório GitHub e conferir a branch vigente.
- Conferir versão, data/modificação e conteúdo integral ou trechos relevantes.
- Não usar cópias antigas, arquivos duplicados ou documentos combinados obsoletos como fonte principal.
- Se houver divergência entre Atlas e arquivo individual, identificar a divergência e propor correção; não escolher silenciosamente uma versão.

## 3. Estados do planejamento

Usar estados claros e não intercambiáveis:

- **Desejado:** destino ou experiência incluída na lista de interesse.
- **Pesquisando:** levantamento de atrações, épocas, logística, custos ou regras.
- **Roteiro montado / Planejado:** sequência de cidades, noites e deslocamentos organizada, ainda sujeita a revisão.
- **Reserva externa declarada:** somente quando o usuário informar que realizou, fora do planejador, uma reserva ou contratação; registrar como informação declarada pelo usuário, sem sugerir que a aplicação executou ou verificou a transação. O planejador não oferece estado de reserva como resultado de uma operação própria.
- **Realizado:** viagem concluída.

Uma viagem pode ter componentes em estados diferentes. Por exemplo, roteiro planejado não significa passagens reservadas.

## 4. Fluxo operacional de planejamento

### Etapa 1 — Entender o objetivo

Identificar:
- Destinos e atrações desejados.
- Interesses principais (história, natureza, arquitetura, gastronomia, museus, trilhas, experiências especiais etc.).
- Época ou janela de viagem, se já houver.
- Duração desejada e flexibilidade.
- Número de viajantes e necessidades logísticas relevantes, quando informados.
- Restrições explícitas e decisões já tomadas.

Se faltar um dado essencial que impeça avançar, fazer uma pergunta objetiva por vez. Não transformar toda conversa em formulário.

### Etapa 2 — Delimitar e agrupar destinos

Para cada agrupamento:
1. Listar países, regiões, cidades e atrações que justificam a viagem.
2. Verificar se a combinação é coerente por geografia, transporte, fronteiras, sazonalidade e interesse.
3. Estimar o tempo total realista, incluindo ida e volta desde a origem configurada na seção 9.2.
4. Se ultrapassar a duração máxima configurada na seção 9.2, ou ficar excessivamente corrido, dividir em viagens independentes.
5. Considerar voos de entrada e saída por cidades diferentes (open jaw) quando reduzirem retorno desnecessário e forem operacionalmente razoáveis.
6. Registrar no Atlas qualquer alteração de agrupamento, numeração, foco ou duração preliminar.

Não agrupar destinos só porque parecem próximos no mapa. Acessibilidade e conexões importam mais que distância em linha reta.

### Etapa 3 — Escolher cidades-base e testar bate-voltas

Para cada destino menor, comparar:
- Tempo porta a porta em cada sentido.
- Frequência e horários de ida e volta.
- Número e risco de conexões.
- Custo total de transporte.
- Tempo útil disponível no destino.
- Necessidade de sair muito cedo ou voltar tarde.
- Esforço físico, bagagem, acessibilidade e impacto no dia seguinte.
- Se a visita exige pernoite por causa de horários, distância ou experiência.

**Limite obrigatório para bate-voltas:**
- O teto absoluto é **3 horas estimadas por sentido**, preferencialmente porta a porta (hospedagem → destino e destino → hospedagem), incluindo acesso à estação/terminal, espera razoável, conexões, transfers e trecho final até a atração.
- Na faixa superior ao limite preferencial, exigir, em regra, pelo menos 4 horas úteis no destino, horários confiáveis de ida e volta, poucas conexões e esforço compatível; explicitar que o deslocamento pode consumir até 6 horas do dia e apresentar a alternativa com pernoite.
- Se o percurso ultrapassar 3 horas em qualquer sentido, não classificar como bate-volta, mesmo que exista excursão comercial: avaliar pernoite, parada de passagem ou exclusão do roteiro-base.
- Se a cidade for muito interessante ou tiver atrações prioritárias, testar primeiro se uma noite (ou mais, conforme o conteúdo) pode ser incorporada à rota contínua. Comparar a sequência com e sem a parada, incluindo tempo adicional, custo, bagagem, troca de hospedagem e acesso ao próximo destino.
- **Evitar criar desvios de rota:** antes de acrescentar pernoite, verificar se a cidade está no corredor natural entre as bases ou se exige retorno, cruzamento repetido da região, deslocamento lateral significativo ou conexão pouco prática. Quantificar o tempo/distância adicional sempre que possível.
- Se a cidade exigir um desvio desproporcional, não acrescentar pernoite apenas por ultrapassar o limite. Mantê-la como opcional para outra viagem, ou excluí-la do roteiro-base, explicando o motivo. Só aceitar o desvio quando a atração justificar claramente o custo logístico e a duração total continuar confortável e dentro do limite de duração configurado na seção 9.2.
- O limite de 3 horas é um teto para bate-voltas, não uma garantia de conforto: trajetos mais curtos ainda podem ser cansativos por baixa frequência, conexões, horários ruins, esforço físico ou pouco tempo útil no destino.

Classificar como:
- **Bate-volta recomendado:** até 2 horas por sentido, com deslocamento e tempo útil equilibrados.
- **Bate-volta possível, mas cansativo:** mais de 2 horas e até 3 horas por sentido, cumpridos os requisitos mínimos acima.
- **Melhor com pernoite:** acima de 3 horas por sentido ou quando a logística/experiência justificar dormir no destino.

Estas são as únicas definições de classificação; checklists e tabelas devem remeter a elas, sem criar limites alternativos.
- **Excluir ou deixar opcional:** custo de tempo/esforço não compensa ou prioridade baixa.

**Apresentação no roteiro:** incluir os bate-voltas e excursões dentro do painel da cidade-base ou circuito de origem, junto às atrações e à logística pertinente. Não criar seção transversal ou tabela obrigatória independente. A ficha deve apresentar, de forma compacta, destino, motivo da visita, duração porta a porta, modalidade recomendada e principais condições; ampliar a comparação somente quando houver alternativas reais.

Quando a rota não tiver bate-voltas relevantes, omitir esse conteúdo sem criar seção vazia. A classificação operacional continua sendo obrigatória durante o planejamento, mesmo quando não precisa aparecer como tabela publicada.

A ficha ou lista local deve conter, conforme a informação disponível:
- **Cidade-base:** de onde começa e termina o deslocamento.
- **Destino / bate-volta:** cidade, vila, ilha ou atração fora da base.
- **Foco:** por que vale a visita (história, patrimônio, natureza, cultura, gastronomia etc.).
- **Tempo estimado por sentido:** preferir tempo porta a porta; quando só houver tempo estação-a-estação, identificar isso e acrescentar margem de acesso, espera, transfer e caminhada.
- **Avaliação:** classificação acima, com justificativa e indicação de período necessário (meio dia ou dia inteiro).

Regras de montagem:
1. Avaliar apenas bate-voltas que tenham relevância real para os interesses e para o roteiro; não produzir listas extensas de destinos de baixo valor.
2. Diferenciar claramente bate-volta de parada de passagem entre duas bases, excursão organizada, passeio local e destino que exige pernoite.
3. Não classificar uma cidade que já tem hospedagem própria como bate-volta a partir de outra base, salvo comparação explícita de alternativas.
4. Quando duas ou mais excursões disputarem o mesmo dia livre, explicitar o conflito e recomendar uma prioridade; não somar todas automaticamente ao calendário.
5. Registrar no calendário dia a dia quais bate-voltas estão incluídos, quais são opcionais e quais foram descartados; não aumentar noites nem alterar bases sem explicar a consequência.
6. Se uma cidade-base tiver estadia curta, avaliar se é melhor reservar o tempo para a própria cidade em vez de acrescentar bate-voltas.
7. Manter a seção de bate-voltas imediatamente junto à seção de cidades-base/noites também nas revisões posteriores.
8. Aplicar o teto de 3 horas por sentido: acima disso, avaliar pernoite em vez de bate-volta.
9. Antes de incluir a pernoite, testar a continuidade geográfica da rota e o desvio incremental; não criar idas e vindas ou desvios desproporcionais só para incluir uma cidade interessante.

Aplicar integralmente os critérios porta a porta da Etapa 5. Não criar uma segunda regra modal nesta seção: bate-voltas, excursões e pernoites devem usar os mesmos tempos realistas de acesso, espera, conexão, transfer e chegada.

### Etapa 4 — Pesquisar e validar informações

Pesquisar informações atuais sempre que afetarem a decisão ou a execução, especialmente:
- Regras de visto, entrada, passaporte, trânsito e alfândega.
- Segurança, avisos oficiais e riscos regionais.
- Voos, trens, ônibus, balsas, estradas, conexões e horários.
- Tarifas, ingressos, reservas, permissões e lotação.
- Horários de atrações, dias de fechamento e sazonalidade.
- Para cada atração prioritária com sazonalidade relevante, identificar a melhor janela, períodos a evitar e motivo; distinguir experiência ideal, calendário de funcionamento e restrições de acesso.
- Clima, feriados, eventos, condições de trilhas e acessibilidade.
- Hospedagem e custos quando houver estimativa orçamentária.

**Hierarquia de fontes preferida:**
1. Governo, imigração, embaixadas/consulados e avisos oficiais de viagem.
2. Operadores oficiais de transporte, aeroportos, ferrovias e autoridades locais.
3. Sites oficiais de atrações, parques, museus e sistemas de ingressos.
4. Fontes institucionais de turismo e operadores diretamente responsáveis pelo serviço.
5. Plataformas de reserva e comparadores para preços e disponibilidade observados.
6. Relatos recentes e comunidades de viajantes como complemento contextual, nunca como única base para regras críticas.

Para cada informação relevante, registrar fonte, data de consulta e o que precisa ser reconfirmado. Uma página oficial pode estar desatualizada; conferir a data e, quando necessário, buscar confirmação adicional.

**Análise sazonal orientada pelas atrações (condicionada à completude):**
- A comparação sazonal estruturada entre estações só deve ser feita quando a viagem alcançar pelo menos **7/9 pontos nos critérios não sazonais** no método de avaliação do projeto/painel.
- Abaixo de 7/9 pontos não sazonais, não produzir comparação sazonal completa nem recomendar uma estação como conclusão definitiva. Registrar apenas alertas sazonais indispensáveis à viabilidade (por exemplo, atração fechada, monção, neve que bloqueia acesso ou temporada curta) e indicar que a comparação ficará pendente até a viagem atingir a nota mínima.
- Quando a viagem atingir pelo menos 7/9 pontos nos critérios não sazonais, identificar as atrações prioritárias e os fenômenos sazonais que realmente alteram a experiência (floração, folhagem, neve, nível de água, migração de fauna, aurora, temporada de trilhas, visibilidade ou funcionamento).
- Comparar as estações por destino, sem presumir que a estação preferida do viajante seja a melhor para aquele roteiro.
- Considerar diferenças de altitude e microclima; cidades e parques da mesma região podem ter janelas distintas.
- Cruzar a janela ideal das atrações com feriados, férias, lotação, tarifas, chuvas, calor, frio e risco de interrupção.
- Quando as janelas não coincidirem, propor uma janela de compromisso e explicar qual atração pode ficar fora do pico; não prometer cores, flores, neve, fauna ou céu limpo em datas exatas.
- Registrar a recomendação como hipótese até que o ano e as datas sejam definidos; reconfirmar calendários, condições e avisos oficiais antes de reservar.

**Avaliação obrigatória de visitabilidade para estrangeiros — por país e por cidade:**
- Aplicar a avaliação a **todos os países e cidades relevantes do roteiro**, inclusive cidades de conexão quando houver permanência, pernoite ou deslocamento independente significativo. Não basta uma conclusão genérica para o país nem uma avaliação isolada da capital.
- **Nível país:** resumir requisitos e fricções de entrada já pesquisados, idiomas de uso comum em contextos turísticos, normas culturais de maior impacto para visitantes, avisos oficiais de viagem, riscos regionais e acesso geral a assistência médica/emergencial. Não repetir a seção de vistos: apontar diferenças relevantes e remeter aos requisitos detalhados.
- **Nível cidade/região:** avaliar infraestrutura turística e facilidade de orientação; autonomia para caminhar e usar transporte público; disponibilidade prática de inglês ou outros idiomas úteis; necessidade de guia, motorista ou operador; frequência de abordagens comerciais insistentes, golpes recorrentes e riscos de furto/roubo; relatos e alertas sobre assédio ou discriminação; normas de vestimenta e comportamento em locais religiosos ou tradicionais; acesso a alimentação, hospedagem, atendimento médico, farmácias e apoio policial/turístico; e dificuldades específicas de deslocamento, áreas ou horários.
- **Perspectiva do visitante:** explicar como esses fatores afetam a experiência de estrangeiros, distinguindo turista independente, visitante acompanhado e excursão organizada. Considerar diferenças relevantes para mulheres e homens quando houver evidência, sem presumir identidade, experiência ou tolerância ao risco dos viajantes. Incluir outros fatores pessoais apenas quando informados pelo usuário.
- **Classificação qualitativa obrigatória por cidade:** usar uma destas categorias, sempre acompanhada de justificativa: **Alta autonomia turística** (visitável com boa independência e infraestrutura); **Visitável com cuidados específicos** (autonomia razoável, mas exige atenção ou planejamento em aspectos identificados); **Requer logística organizada** (guia, operador, motorista, permissões ou transfers são recomendáveis/necessários para partes importantes); **Visitabilidade limitada** (barreiras, restrições ou riscos tornam a visita pouco prática nas condições analisadas). A categoria descreve a facilidade prática de visita, não equivale a uma nota de segurança nem a uma recomendação automática de inclusão/exclusão.
- Para cada cidade, registrar pelo menos: **autonomia sem guia**, **idioma/comunicação**, **abordagens comerciais e golpes**, **assédio/diferenças culturais**, **segurança e áreas/horários de atenção**, **infraestrutura e apoio**, **logística recomendada** e **conclusão prática**. Marcar explicitamente “não encontrado” ou “não confirmado” quando faltarem evidências; não preencher lacunas com estereótipos ou suposições.
- Separar alertas oficiais de viagem, estatísticas/criminalidade, relatos de viajantes e inferências práticas. Relatos de comunidades ajudam a identificar padrões de experiência, mas não provam frequência nem substituem fontes oficiais. Não transformar alertas nacionais em afirmações indistintas sobre cada cidade; explicar as áreas e exceções geográficas quando as fontes permitirem.
- Priorizar fontes oficiais para avisos, restrições, saúde, polícia, entrada e contatos; fontes institucionais para idiomas/serviços; e relatos recentes de viajantes para padrões de interação, golpes e assédio. Registrar fonte, data de consulta, abrangência geográfica e o que precisa ser reconfirmado antes da viagem.
- Se o roteiro atravessar mais de um país, apresentar uma comparação curta entre países e manter a avaliação individual de cada cidade. Se várias cidades tiverem condições muito semelhantes, cada uma ainda deve aparecer identificada; é permitido compartilhar uma análise comum e explicitar as exceções locais.
- A avaliação é obrigatória mesmo quando a viagem ainda estiver em pesquisa ou não atingir a completude necessária para a análise sazonal. Não aplicar o limiar 7/9 da sazonalidade a esta avaliação. Atualizar a análise quando houver mudança relevante em avisos oficiais, contexto regional ou configuração do roteiro.

Não inventar preço, horário, disponibilidade, rota, link, contato ou regra. Quando não for possível validar, escrever **“a confirmar”** e explicar o próximo passo.


### Etapa 4.1 — Estruturar alternativas e decisões sem exigir contratação

O produto é um **planejador de viagens**, não uma plataforma de reservas. A completude do planejamento é medida pela qualidade e rastreabilidade das informações, alternativas, estimativas e decisões necessárias para avaliar a viagem. **Não exigir compra, reserva, pagamento, emissão ou contratação** para considerar qualquer bloco pesquisado ou migrado como completo. Uma reserva externa declarada pelo usuário é apenas um dado adicional e nunca substitui a comparação de alternativas.

Para cada domínio, registrar conteúdo suficiente para comparar opções e tomar uma decisão informada:

- **Voos internacionais e domésticos:** rotas possíveis; aeroportos de origem, conexão e destino; companhias/operadores por segmento quando identificáveis; número e duração das conexões; duração total e, quando possível, duração porta a porta; faixas de preço por pessoa/grupo, moeda, bagagem e condições relevantes; alternativas viáveis e não recomendadas; riscos de bilhetes separados, self-transfer e proteção de conexão; requisitos de trânsito para brasileiros. A opção recomendada deve ter justificativa comparativa. Não converter a recomendação em voo contratado nem apresentar amostra de datas próximas como cotação para a data do roteiro.
- **Hospedagem:** bairros/regiões e propriedades candidatas; localização e acesso real às bases, atrações, estações e serviços; vantagens, limitações e adequação aos requisitos eliminatórios; tipo de quarto e banheiro quando conhecidos; preços de referência ou faixas para datas/ocupação explicitadas, incluindo moeda, impostos/taxas e política tarifária quando disponíveis; comparação e recomendação. Diferenciar orientação territorial, propriedade candidata, preço observado, disponibilidade exibida e confirmação direta. Não exigir shortlist final, disponibilidade ou reserva para concluir o planejamento territorial.
- **Transportes entre bases e locais:** modalidades plausíveis para cada trecho; origem/destino e terminais; operadores quando identificados; duração embarcada e porta a porta; frequência/horários e sazonalidade; custo estimado/faixa, moeda e escopo; bagagem, conexões, conforto, acessibilidade e riscos; impacto no calendário e nas noites; opção recomendada e condições em que outra modalidade seria preferível. Não transformar alternativas comparadas em `TransportLeg` operacional selecionado ou confirmado.
- **Ingressos, atrações e excursões:** atrações e locais abrangidos; tarifas publicadas por categoria de visitante; moeda, validade/data da tarifa e fonte oficial; modalidades de visita e acesso; inclusões/exclusões, permissões, horários, dias de fechamento, limites, operadores e condições relevantes; alternativas autônomas/organizadas quando existirem; custo estimado do conjunto. Não exigir compra de ingresso, reserva de horário, contratação de guia ou confirmação de operador.
- **Orçamento:** estimativas e faixas por categoria, moeda, quantidade/escopo (pessoa, grupo, noite, dia ou item), premissas, inclusões/exclusões, fontes e data-base; subtotais, total, cenários comparáveis e contingência explicitada. Separar preço publicado, preço observado em plataforma, estimativa modelada e custo ainda desconhecido. Não apresentar estimativas como cotações nem condicionar o orçamento à existência de reservas.
- **Decisões:** registrar as opções avaliadas, critérios comparáveis, escolha/recomendação atual, justificativa, evidências que a sustentam, trade-offs, condições que poderiam alterar a recomendação e o que ainda precisa ser decidido. Preservar alternativas não escolhidas quando continuarem úteis. Não promover sugestão a decisão aprovada pelo usuário nem inferir decisão a partir de uma reserva inexistente.

#### Separação obrigatória dos estados

Não usar um único campo de estado para representar coisas diferentes. Manter, conforme os contratos disponíveis, três dimensões independentes:

1. **Estado da pesquisa/evidência:** não pesquisado, pesquisado, atual, precisa reconfirmação, expirado, indisponível ou não confirmado. Usar os enums existentes quando aplicáveis; não inventar valores incompatíveis com schemas.
2. **Estado da avaliação/decisão:** em avaliação, recomendado, alternativa, baixa prioridade, selecionado pelo usuário ou descartado, respeitando o vocabulário próprio de cada domínio. Recomendação editorial não equivale a decisão aprovada.
3. **Estado de contratação externa:** normalmente não contratado/não reservado; somente registrar reservado, emitido, pago ou cancelado quando o usuário declarar explicitamente a ocorrência externa ou quando houver evidência documental fornecida por ele. O Planejador não executa nem verifica transações.

A ausência de reserva **não é lacuna de migração**. Uma lacuna existe quando falta conteúdo necessário para comparar, avaliar, recomendar ou explicar uma condição relevante. Se a pesquisa não encontrar dado confiável, preservar a lacuna com seu escopo, impacto, fonte consultada e próximo passo; não preencher com inferência. Para cada preço, horário, rota, disponibilidade ou regra sensível ao tempo, registrar a data da consulta e a data/condição de reconfirmação.

#### Critério de completude e migração

Considerar um bloco migrado quando todo o conteúdo útil ao planejamento presente na fonte tiver destino tipado/editorial apropriado, relações e localização preservadas, evidências rastreáveis e lacunas explicitamente classificadas. O conteúdo pode permanecer em estado estimado, alternativo, recomendado ou pendente de pesquisa. A migração não pode ser marcada como incompleta apenas porque não há reserva; também não pode ser marcada como completa se comparações, fontes, premissas, alternativas ou decisões relevantes tiverem desaparecido.

Ao revisar dados legados, distinguir: (a) conteúdo de planejamento migrável; (b) evidência que precisa de atualização ou reconfirmação; (c) decisão ainda em aberto; (d) dado realmente não pesquisado; e (e) informação transacional externa que só pode ser registrada se declarada pelo usuário. Preservar a proveniência por campo/unidade e nunca converter alternativas de voo/hospedagem/transporte em trechos operacionais confirmados por conveniência do schema.

### Etapa 5 — Pesquisar, comparar e planejar transportes

O planejamento de transportes deve produzir uma rota executável, confortável e verificável. Comparar o percurso completo, e não apenas o trecho principal ou o tempo anunciado pelo operador. Não aplicar preferência automática por avião, trem, ônibus, ferry ou transporte privado.

#### 5.1. Critérios comuns a todos os modais

Para cada trecho relevante, avaliar:
- **Duração porta a porta:** hospedagem/origem → terminal ou ponto de embarque → espera e procedimentos → percurso principal → desembarque → deslocamento final até hospedagem/destino. Incluir conexões, transfers, caminhada, trânsito e margens realistas.
- **Custo total comparável:** tarifa, bagagem, assentos, taxas, acesso aos terminais, transfers, deslocamentos urbanos, alimentação quando relevante e eventual hospedagem adicional.
- **Operação:** frequência, dias de funcionamento, horários úteis, sazonalidade, última partida, primeira partida e compatibilidade com o calendário.
- **Conforto e esforço:** espaço, qualidade do descanso, bagagem, acessibilidade, trocas de veículo, tempo em pé, deslocamentos noturnos e impacto no dia seguinte.
- **Confiabilidade e risco:** atrasos, cancelamentos, trânsito, condições meteorológicas, fronteiras, conexões apertadas, necessidade de bilhetes separados e alternativas em caso de interrupção.
- **Localização dos terminais:** distância e facilidade de acesso a partir das cidades-base e das hospedagens prováveis.

Comparar alternativas equivalentes, usando a mesma origem e destino e incluindo todos os trechos auxiliares. Distinguir claramente tempo embarcado, tempo entre terminais e duração total porta a porta.

**Comparação de modais é parte obrigatória de todo roteiro, não uma pesquisa opcional nem um apêndice isolado.** Na seção de Transportes do documento individual, apresentar uma comparação explícita para cada deslocamento intermunicipal/inter-regional relevante e para os acessos críticos (aeroporto, estação, terminal, porto e atração remota) quando houver mais de uma forma plausível de realizá-los. Avaliar primeiro transporte público regular — trem, metrô, ônibus e ferry — e depois carro próprio/alugado, táxi/transfer, motorista ou excursão, conforme a geografia e a oferta real. Incluir somente alternativas operacionalmente plausíveis; quando um modal não existir, não atender ao percurso completo ou não for adequado ao calendário, registrar isso e justificar sua exclusão em vez de inventar uma opção.

A comparação deve usar a mesma origem e destino e cobrir, no mínimo, duração porta a porta, custo total comparável, frequência/horários, conforto e esforço, bagagem, conexões/trocas, confiabilidade e risco operacional, localização dos terminais e impacto nas noites e no tempo útil. Identificar a opção recomendada e explicar por que vence no conjunto, além de indicar em que condições outra alternativa seria preferível. Quando dados ainda não estiverem disponíveis, manter a comparação visível como pendência, indicar exatamente o que falta e não declarar o trecho validado. Não basta listar vantagens de um único modal ou comparar apenas o tempo embarcado.

Não declarar um modal melhor apenas por ser mais rápido no trecho principal. Explicar a vantagem global e em quais condições a alternativa seria preferível.

#### 5.2. Voos e acesso aos aeroportos

Para qualquer opção aérea, incluir obrigatoriamente:
1. Hospedagem/centro → aeroporto de partida, com modalidade, duração realista, custo, frequência, horário de operação e trânsito no horário previsto.
2. Antecedência necessária no aeroporto, contada da chegada ao terminal até a partida do voo.
3. Check-in, despacho de bagagem, segurança, imigração quando aplicável, deslocamento até o portão e encerramento do embarque.
4. Voo e todas as conexões, identificando aeroportos/terminais, duração e tempo de conexão.
5. Desembarque, imigração, retirada de bagagem e eventuais procedimentos adicionais.
6. Aeroporto de chegada → centro/hospedagem, incluindo transfer, duração, custo e horário de operação.

Consultar primeiro as recomendações atuais da companhia aérea e do aeroporto, além dos limites de check-in, despacho e fechamento do portão. Não confundir início do embarque com horário de partida. Nunca planejar chegada após o limite oficial da companhia.

Se não houver orientação oficial disponível, usar provisoriamente 2 horas antes para voos domésticos e 3 horas para internacionais. Identificar esses valores como estimativas de planejamento, não como garantia; ampliar a margem conforme porte do aeroporto, alta temporada, bagagem, imigração, assistência necessária ou particularidades do itinerário.

Aplicar a mesma análise a aeroportos secundários, terminais afastados e viagens que exijam troca de aeroporto. Não presumir que o aeroporto mais próximo em linha reta seja o mais conveniente.

#### 5.3. Regra de decisão entre avião e transporte terrestre/aquático

- Comparar o tempo total real do voo — acesso ao aeroporto, antecedência, voo, desembarque e saída do aeroporto — com o percurso completo de trem, ônibus, ferry ou combinação de modais.
- Quando as durações porta a porta forem próximas, com diferença de até 2 horas, preferir a alternativa não aérea, desde que seja segura, confiável, confortável e operacionalmente viável.
- Quando a diferença superar 2 horas, avaliar se o ganho efetivo do voo compensa custo total, frequência, horários, risco de conexão, bagagem, deslocamentos nos dois aeroportos e impacto no ritmo da viagem. Recomendar o voo somente quando houver vantagem global clara.
- Em trechos intercontinentais sem alternativa terrestre/aquática prática, o avião é necessário. Em trechos regionais, não usar limiares isolados como decisão automática.
- Um percurso noturno não aéreo pode ser vantajoso se for direto, confortável e seguro e realmente substituir uma noite de hospedagem. Avaliar a qualidade do descanso e o horário de chegada; não tratar qualquer viagem noturna como noite bem dormida.
- Viagens diurnas longas devem ser avaliadas pelo tempo consumido, perda de atividades e efeito sobre o dia seguinte.

#### 5.4. Conexões, bilhetes e vistos de trânsito para brasileiros

- Preferir bilhete único com conexão protegida quando houver conexão aérea. Identificar se todos os trechos estão no mesmo bilhete e se a companhia assume a reacomodação em caso de atraso.
- Tratar bilhetes separados, self-transfer, troca de aeroporto, retirada e novo despacho de bagagem ou pernoite como operações de maior risco. Incluir imigração, novo check-in, custos e margem de segurança; não apresentar conexão autônoma curta como equivalente a uma conexão protegida.
- A recomendação aérea deve priorizar voo direto. Admitir no máximo uma conexão como exceção, quando não houver alternativa direta viável. Explicar a necessidade, duração total, tempo de conexão, aeroporto/terminal, proteção do bilhete e risco de perda. Não recomendar itinerários com duas ou mais conexões.
- Verificar todos os pontos de escala, inclusive no retorno, para viajantes com passaporte brasileiro comum. Excluir da seleção principal rotas que exijam visto de trânsito ou de entrada que o viajante não possua.
- A exigência pode existir mesmo em conexão airside, sem saída da área internacional. Verificar regras específicas por país, aeroporto, companhia, duração, terminal, bilhete e bagagem.
- Só admitir exceção quando fonte oficial confirmar que brasileiros estão dispensados do visto naquela configuração específica. Registrar condições, documentos alternativos, fonte e data.
- Se o usuário informar possuir visto ou documento que possa gerar isenção, verificar a regra oficial antes de considerar a rota elegível; não presumir que o documento resolve todos os casos.
- Marcar rota incompatível com as condições documentais atuais como **inadequada nas condições atuais**, e não como alternativa equivalente.
- Revalidar regras de trânsito na compra e antes da viagem, pois podem mudar.

#### 5.5. Deslocamentos entre cidades-base

- Organizar os deslocamentos em sequência geográfica contínua, evitando retornos e cruzamentos repetidos. Comparar entradas e saídas por cidades diferentes (open jaw) quando isso reduzir tempo e custo sem criar conexões frágeis.
- Considerar trem, ônibus, ferry, voo doméstico, carro, transfer e combinações realistas conforme a infraestrutura local. Não presumir que exista serviço direto nem que a modalidade mais conhecida seja a mais prática.
- Para cada alternativa relevante, registrar origem e destino, terminais, duração porta a porta, frequência, custo, conforto, bagagem, conexões, horário de chegada e impacto nas noites/calendário.
- Verificar se o deslocamento permite visitar algo no caminho ou se deve ser tratado como dia de trânsito. Não sobrecarregar o dia com atrações incompatíveis com o horário real de chegada.
- Quando a malha regional exigir retorno a uma cidade principal, justificar a exceção e concentrar a estadia repetida em blocos claros, evitando idas e vindas adicionais.
- Considerar noite técnica perto de aeroporto/estação quando horários, distância ou risco de perder a partida tornarem imprudente sair da base no mesmo dia. Contabilizar essa noite e o tempo no limite total da viagem.

#### 5.6. Transporte local nas cidades-base

Organizar a análise por cidade-base, relacionando os meios de transporte às áreas e atrações que serão visitadas. Considerar:
- Transporte público urbano e integração entre linhas.
- Caminhada, bicicleta e micromobilidade, quando adequadas.
- Táxi, aplicativos e pontos oficiais de embarque.
- Carro alugado, motorista, guia, transfer privado ou compartilhado.
- Barcos, ferries, teleféricos e outros meios específicos do destino.

Indicar quando cada modalidade é útil, limitações de cobertura, tempo desde a hospedagem, pagamento, bilhetagem, horários, acessibilidade e cuidados de segurança. Diferenciar deslocamentos urbanos simples de visitas que exigem vários locais afastados, estradas difíceis, áreas rurais ou logística especializada.

Não recomendar motorista, guia ou transfer privado apenas por conveniência quando houver alternativa pública viável e segura. Considerar serviço privado quando a alternativa pública não existir, for impraticável ou quando a diferença de segurança, confiabilidade, tempo ou esforço justificar o custo. Identificar claramente a justificativa.

Não presumir disponibilidade de aplicativos, aceitação de cartões, tarifas fixas ou funcionamento noturno. Pesquisar condições locais e registrar o que precisa ser confirmado.

#### 5.7. Excursões e deslocamentos especiais

Criar análise própria para excursões ou deslocamentos que afetem significativamente o calendário, descanso, contratação ou segurança — por exemplo, visitas de dia inteiro, travessias, áreas remotas, safáris, desertos, montanhas e sítios distantes.

A ficha deve esclarecer:
- Ponto de partida e retorno, incluindo transporte desde/até a hospedagem.
- Duração total e horário provável de saída/chegada, quando pesquisados.
- Modalidade e alternativas relevantes (compartilhada, privada, transporte público, pernoite ou voo).
- O que está incluído e excluído, como ingressos, refeições, guia, taxas e equipamentos.
- Frequência, sazonalidade, condições de operação, segurança e requisitos físicos.
- Dependências de reserva, permissões, clima, marés, estado de estradas ou outros fatores.
- Efeito sobre o dia anterior e seguinte, incluindo descanso e margem para imprevistos.

Não tratar excursão comercial como prova de que um trajeto é um bate-volta confortável. Aplicar os limites e classificações da Etapa 3. Uma excursão que ultrapasse o limite de 3 horas por sentido não deve ser classificada como bate-volta; avaliar pernoite, parada de passagem ou exclusão do roteiro-base.

#### 5.8. Custos, evidências e estado da recomendação

- Pesquisar tarifas e horários em fontes atuais, preferindo operadores oficiais. Registrar fonte, data de consulta, moeda, condições tarifárias e o que está incluído.
- Distinguir preço observado, estimativa de planejamento e cotação efetivamente disponível para datas específicas. Não converter uma estimativa em preço confirmado.
- Não inventar preço, horário, frequência, rota, disponibilidade, link, contato ou regra. Quando não for possível validar, escrever **“a confirmar”** e indicar o que precisa ser verificado.
- Para estimativas, explicitar premissas e margens; evitar falsa precisão.
- Comparar custos para o mesmo número de viajantes e com bagagem/serviços equivalentes. Se não houver preços confiáveis, não afirmar que os custos são próximos.
- Separar a recomendação técnica do estado da contratação: **Preferencial**, **Alternativa**, **Em avaliação** e **A confirmar** não significam reservado ou disponível.
- Nenhuma sugestão de transporte constitui compra, reserva ou confirmação operacional. Registrar contratação somente após evidência explícita.

#### 5.9. Entrega e consistência com o roteiro

A seção de transportes do documento individual deve cobrir, conforme a viagem, os seguintes conteúdos: voos internacionais de entrada e retorno; deslocamentos entre cidades-base; transporte local por cidade-base; excursões e deslocamentos especiais; prioridades de contratação, verificação e reconfirmação. Esta lista define cobertura de pesquisa e não a ordem visual de publicação.

A sequência visual e a hierarquia da seção são definidas exclusivamente pela **Skill de Apresentação Editorial de Roteiros**: TransportSummary (“Percurso principal”), “Voos internacionais”, “Deslocamentos entre cidades-base” e, quando pertinente, “Excursões e deslocamentos especiais”. Não inverter essa ordem. Transporte local permanece nas fichas das cidades-base e não deve ser promovido à seção transversal sem justificativa.

A sequência dos deslocamentos deve corresponder ao roteiro e ao calendário aprovados. Conferir se horários e deslocamentos são compatíveis com as noites, atrações, dias de descanso e limite total da viagem. Atualizar o calendário e o orçamento quando uma decisão de transporte alterar noites, bases, datas ou custos.

Não duplicar nesta Skill regras de HTML, CSS, hierarquia visual ou desenho dos cards.

### Etapa 6 — Montar o roteiro

**Identificação obrigatória dos trechos por cidade:**
- Todo trecho, etapa ou entrada do roteiro deve conter explicitamente o nome da cidade correspondente. Não identificar um trecho apenas pelo nome de uma atração, parque, região, aeroporto ou experiência.
- Quando a cidade for usada principalmente como base para visitar uma atração específica situada fora dela ou que seja o motivo principal daquela parada, é permitido acrescentar o nome da atração entre parênteses após o nome da cidade. Exemplo: **“Cusco (Machu Picchu)”**.
- Se a própria cidade for um destino/atrativo relevante do roteiro, usar somente o nome da cidade, sem acrescentar uma atração entre parênteses. Exemplo: **“Kyoto”**.
- Os parênteses são complementares e opcionais; nunca substituem o nome da cidade nem devem ser usados para transformar toda cidade-base em uma etiqueta de atração.
- Aplicar o padrão de forma consistente em títulos de trechos, tabelas de sequência/transportes e roteiro dia a dia. Em deslocamentos entre cidades, identificar claramente a cidade de origem e a cidade de destino.
- A regra padroniza a nomenclatura e não altera, por si só, a seleção de destinos, cidades-base, atrações, noites ou a classificação de bate-voltas.

Construir nesta ordem:
1. Entrada internacional desde a origem configurada na seção 9.2 e chegada à primeira base.
2. Sequência geográfica contínua de cidades e noites, evitando repetir bases e cruzar a mesma região várias vezes. Antes de aceitar um retorno, testar open jaw, ligações ferroviárias/aéreas e cidades alternativas de entrada/saída.
2a. **Exceção de conectividade:** se a região não tiver ligações frequentes/viáveis para o próximo destino ou se o aeroporto internacional relevante estiver concentrado numa cidade principal, permitir retorno estratégico. Dividir a estadia da cidade principal em bloco inicial e bloco final (ex.: Cairo → sul do Egito → Cairo), explicar a limitação de malha e evitar retornos intermediários adicionais.
3. Passeios locais agrupados por região para reduzir deslocamentos repetidos.
4. Museus e atrações com dias/horários específicos.
5. Bate-voltas e excursões.
6. Deslocamentos entre bases, com margem realista.
7. Saída internacional e retorno à origem configurada na seção 9.2.
8. Dias de descanso, contingência e atividades opcionais.

O roteiro dia a dia deve indicar manhã, tarde, noite, base/hospedagem e deslocamentos relevantes. Não sobrecarregar dias com atrações incompatíveis em distância, horário ou duração.

### Etapa 7 — Mapas

Adicionar mapas para cada grupo de destinos quando ajudarem a compreender a geografia, a ordem do roteiro ou a viabilidade de bate-voltas.

Usar mapas distintos quando os grupos forem geograficamente separados ou quando um mapa único ficar confuso. Incluir:
- Mapa geral do grupo ou rota entre cidades-base.
- Mapas locais com atrações agrupadas por cidade/região.
- Mapas específicos para bate-voltas ou excursões quando forem úteis.

Os mapas são apoio visual, não prova de tempo de viagem. Validar deslocamentos em fontes de transporte e registrar a rota realista no texto. Manter links funcionais e descritivos; não criar links de mapa para locais não identificados com segurança.

### Etapa 8 — Custos e orçamento

Separar orçamento por categoria, conforme a viagem:
- Passagens internacionais (origem configurada–destino e destino–origem configurada).
- Voos e transportes internos.
- Hospedagem por cidade e número de noites.
- Alimentação.
- Passeios, ingressos e excursões.
- Transporte local e transfers.
- Seguro viagem.
- Documentos, vistos e taxas.
- Internet, bagagem, gorjetas e despesas diversas.

Definir as datas-base do orçamento antes de coletar preços: recomendar primeiro a janela sazonal que melhor atende às atrações prioritárias e aplicar a regra dos três meses da seção 1 para selecionar o ano-base. Pesquisar tarifas e custos para essa janela/ano, usando datas representativas quando a data exata ainda não estiver definida; identificar claramente que são datas de referência e não reservas.

Apresentar faixa baixa/alta quando os preços forem incertos. Explicitar moeda, câmbio de referência, data da consulta, quantidade de viajantes e premissas. Não somar valores incompatíveis (por pessoa versus casal; com versus sem refeições; ida e volta versus trecho único). Incluir margem para variação quando apropriado.

**Padrão obrigatório de hospedagem e orçamento:**
- Priorizar hospedagens em **localização prática e segura** para explorar a cidade e a região, reduzindo deslocamentos cotidianos e facilitando o uso da cidade como base. Avaliar o percurso real a pé, o acesso ao transporte e o trajeto com bagagem — não apenas a distância em linha reta.
- Exigir sempre **quarto privativo e banheiro privativo dentro da própria unidade/quarto**. Não incluir dormitório compartilhado, banheiro compartilhado, banheiro externo de uso comum ou hospedagem sem privacidade na seleção-base, mesmo que sejam mais econômicos. Confirmar explicitamente a configuração na descrição da unidade e, se houver dúvida, junto ao estabelecimento.
- Priorizar **conforto, limpeza e segurança**, com padrão funcional e bem avaliado, sem presumir luxo. Considerar entorno, avaliações recentes e seu volume, segurança do edifício/bairro, iluminação e retorno à noite, recepção/check-in, transporte próximo e facilidade de acesso.
- Como regra geral, tratar a hospedagem como apoio à exploração: investir primeiro em localização, privacidade, conforto essencial e segurança, e não em instalações de lazer que provavelmente serão pouco utilizadas. Não pagar adicional por piscina, spa, academia ou serviços supérfluos sem utilidade concreta no roteiro.
- Café da manhã, restaurante ou outras comodidades só devem ser considerados diferenciais quando compensarem no **custo total e na logística**; não presumir que estejam incluídos na diária.
- Verificar condições adequadas à estação e ao destino, como aquecimento, ar-condicionado, ventilação, elevador quando necessário, acessibilidade, horário de recepção/check-in e guarda de bagagem.
- Comparar o **preço final para todos os viajantes e todas as noites**, incluindo impostos, taxas obrigatórias, taxa de limpeza, encargos de resort quando houver, política de cancelamento e condições de pagamento. Não selecionar apenas pela menor diária; registrar o total e o que está incluído.
- Em cada shortlist, registrar: nome e endereço/bairro; tipo exato de quarto; confirmação de banheiro privativo; capacidade e configuração de camas; tempo a pé até transporte e atrações relevantes; nota e quantidade/recência das avaliações; preço total com taxas; cancelamento; comodidades realmente úteis e pendências de confirmação.
- Se as opções que atendem aos requisitos custarem mais que a provisão, **revisar o orçamento** e explicar a diferença. Nunca relaxar os requisitos de privacidade, localização prática, conforto ou segurança para preservar artificialmente uma faixa de preço.
- **Exceções de experiência:** em destinos cuja hospedagem seja parte relevante da experiência — por exemplo, Hakone, ryokan/onsen, resorts, lodges ou propriedades com identidade cultural diferenciada — comparar uma opção característica com a opção funcional padrão. Explicar o valor da experiência, o custo adicional e o impacto no orçamento; não aplicar luxo automaticamente nem transformar a exceção em padrão para toda a viagem. Qualquer exceção a privacidade deve ser claramente identificada e submetida à decisão do usuário, nunca presumida.
- Ao estimar custos, usar esse padrão em todos os cenários sazonais comparáveis. Informar quando a faixa se refere a quarto por noite, por pessoa ou ao total para o número de viajantes configurado.

**Nova regra obrigatória — estação/período alternativo e comparação sazonal:**
- Somente viagens com **pelo menos 7/9 pontos nos critérios não sazonais** devem apresentar dois cenários sazonais comparáveis: **período principal** e **período alternativo**. Abaixo de 7/9 pontos não sazonais, não exigir nem produzir essa comparação; registrar apenas alertas sazonais indispensáveis à viabilidade, conforme a Etapa 4. O período principal preserva a decisão sazonal mais recente do usuário; não deve ser substituído automaticamente.
- Selecionar a alternativa como a segunda janela mais adequada às atrações prioritárias, e não simplesmente como outra estação do calendário. Informar estação, meses/datas representativas, ano-base e duração porta a porta desde/para a origem configurada na seção 9.2. Aplicar também à alternativa a regra dos três meses da seção 1, salvo ano/datas expressamente aprovados pelo usuário.
- Comparar, destino por destino e atração por atração: clima (temperatura, chuva, umidade, neve e condições de trilhas/estradas), fenômenos sazonais (floração, folhagem, aurora, nível de água etc.), luz do dia, lotação, feriados/eventos, frequência e confiabilidade dos transportes, horários/fechamentos e riscos de interrupção. Indicar quais atrações ganham ou perdem valor em cada janela.
- Comparar o orçamento com **escopo idêntico**: mesmos viajantes, duração, cidades/noites, padrão de conforto, bagagem, categorias, margem de contingência e origem/retorno configurados na seção 9.2. Abrir ao menos passagens internacionais, hospedagem, transporte interno, alimentação, atrações/excursões, seguro e total. Explicitar câmbio, data e fonte.
- Não inventar tarifas futuras nem aplicar percentuais como se fossem cotações. Quando não houver preços observáveis para as duas janelas, apresentar uma **estimativa modelada** com a hipótese e o intervalo de variação identificados; separar valores observados de provisões e registrar o que depende de cotação real. Se nem uma faixa defensável puder ser construída, marcar a diferença como “não quantificável com os dados disponíveis” e explicar por quê.
- Apresentar um comparativo visual em dois cards paralelos, um por período, com os mesmos critérios e na mesma ordem; cada critério deve ter ícone local, título, síntese factual e estado textual. Destacar visualmente apenas vantagens demonstráveis, sem criar vencedor geral por contagem de critérios. A conclusão deve dizer qual período oferece melhor equilíbrio e em que circunstância a alternativa seria preferível. As tabelas detalhadas de orçamento e premissas continuam no documento quando agregarem rastreabilidade financeira; os cards não as substituem.
- A pesquisa da melhor época e dos períodos a evitar para cada atração prioritária aplica-se sempre que houver sazonalidade relevante, independentemente da pontuação 7/9. O limiar de 7/9 restringe apenas a comparação sazonal completa da viagem entre dois períodos, não os alertas ou janelas específicas de atrações.
- Quando a comparação sazonal completa for aplicável (pelo menos 7/9 pontos nos critérios não sazonais), os dois cenários devem respeitar a duração máxima configurada na seção 9.2, ritmo confortável e as demais regras de transporte/vistos. Se a alternativa exigir mudar bases, noites ou rota, identificá-la como variante e não alterar o roteiro principal.
- A comparação é planejamento, não reserva nem aprovação de mudança. Preservar a estação principal e as decisões existentes até manifestação explícita do usuário.
- **Posicionamento no documento individual:** apresentar no Bloco A, seção “Época recomendada e comparativo sazonal”, a conclusão resumida e as janelas por atração prioritária. Quando a viagem tiver pelo menos 7/9 pontos nos critérios não sazonais, inserir no Bloco C, dentro da seção “Orçamento”, uma subseção “Comparativo sazonal” com os dois cards paralelos, orçamento de escopo idêntico, fontes e ressalvas. O título da seção financeira deve ser simplesmente “Orçamento”; premissas extensas, histórico de cotações e memória de cálculo permanecem na fonte interna, fora dos blocos públicos. A apresentação pública começa pelo resumo visual do orçamento e pelas pendências que impedem consolidar o total. O include compartilhado `trip/seasonal-comparison.html` controla a estrutura visual; os critérios, sínteses e estados são mantidos no roteiro individual como fonte de verdade. Abaixo de 7/9 pontos não sazonais, manter apenas as janelas/alertas específicos e registrar a pendência de comparação completa.

### Etapa 9 — Preparação, segurança e contingência

Conforme o destino, incluir:
- Passaporte, visto, autorizações e regras de entrada.
- Seguro e coberturas relevantes.
- Cuidados locais, golpes, áreas de atenção e orientações culturais.
- Contatos de emergência locais e representação consular brasileira, sempre validados em fontes confiáveis.
- Cópias offline de documentos, reservas e endereços.
- Plano de comunicação, internet e contatos de hospedagens/operadores.
- Procedimento geral para perda de documentos, acidente ou necessidade de assistência.

Não apresentar contatos ou números de emergência sem fonte. Reconfirmar números e funcionamento antes da viagem.

### Etapa 10 — Atualizar os documentos

**Arquivo individual da viagem:** registrar o roteiro, decisões, pesquisas, fontes, mapas, custos, pendências e histórico de alterações.

**Atlas mestre:** atualizar quando houver mudança em destinos, agrupamentos, numeração, duração, status, documento vinculado ou decisão que afete o planejamento geral.

Preservar:
- Numeração atual das viagens, salvo decisão explícita.
- Links relativos entre Atlas e documentos individuais.
- Seções e conteúdo válido já existente.
- Distinção entre informação confirmada, estimativa, sugestão e pendência.

Ao criar ou alterar links relativos, conferir nome exato do arquivo e destino. Manter todos os arquivos relacionados na mesma pasta quando os links relativos dependerem disso.

### Etapa 11 — Verificação final (controle de qualidade)

Antes de considerar uma atualização concluída, verificar:
- [ ] Origem e retorno conferidos conforme o parâmetro configurado na seção 9.2 ou exceção expressamente aprovada.
- [ ] Nenhuma conexão em país que exija visto de trânsito/entrada de brasileiros, salvo isenção oficial confirmada para a situação exata.
- [ ] Duração total dentro do limite configurado na seção 9.2, incluindo todos os deslocamentos.
- [ ] Ritmo confortável e quantidade de trocas de hospedagem razoável.
- [ ] Rota contínua, sem repetição desnecessária de cidades; exceções justificadas pela conectividade.
- [ ] Ano-base do orçamento derivado da janela recomendada e da regra dos três meses.
- [ ] Se a viagem atingir pelo menos 7/9 pontos nos critérios não sazonais, comparar período principal e alternativo, com datas/ano-base, clima/atrações, lotação/logística e orçamento de escopo idêntico; abaixo desse limiar, registrar apenas alertas sazonais indispensáveis e a pendência da comparação completa.
- [ ] Alternativa não substitui decisão principal nem é tratada como reserva; quando houver dois cenários, ambos respeitam a duração máxima configurada.
- [ ] Comparação explícita de modais incluída na seção Transportes para cada trecho intermunicipal/inter-regional relevante e acessos críticos; alternativas não disponíveis/inadequadas foram justificadas, e lacunas permanecem marcadas como pendência.
- [ ] Comparações usam a mesma origem/destino e tempo porta a porta, custo total, frequência/horários, conforto/esforço, bagagem, conexões, confiabilidade, terminais e impacto no calendário; recomendação fundamentada.
- [ ] Quando os tempos porta a porta forem próximos (diferença de até 2h), preferir transporte não aéreo se seguro e viável; quando a diferença for maior, comparar custo, frequência, conforto, conexões, terminais e impacto no ritmo. Aplicar a regra de visto e o limite de conexões.
- [ ] Cidades-base e bate-voltas avaliados por tempo porta a porta.
- [ ] Nenhum bate-volta excede 3 horas estimadas por sentido; destinos acima desse limite foram avaliados como pernoite/parada de passagem.
- [ ] Pernoites sugeridos para destinos interessantes acima de 3 horas foram testados contra a rota contínua, com desvios, retornos e tempo incremental explicitados; desvios desproporcionais não foram incluídos automaticamente.
- [ ] Bate-voltas e excursões aparecem dentro da cidade-base ou circuito de origem; não há seção transversal independente.
- [ ] Bate-voltas distinguidos de paradas de passagem, passeios locais e destinos com pernoite; conflitos por dias livres explicitados no calendário.
- [ ] Horários, tarifas e regras críticas acompanhados de fontes e data.
- [ ] Estimativas não apresentadas como reservas ou cotações confirmadas.
- [ ] Mapas coerentes com os grupos e a sequência descrita.
- [ ] Custos somados corretamente e premissas explícitas.
- [ ] Documentos, segurança e contatos tratados quando relevantes.
- [ ] Links internos e externos conferidos.
- [ ] Atlas mestre atualizado se a mudança afetar o índice ou agrupamento.
- [ ] Arquivo salvo e reaberto para verificar o conteúdo final.

Ao concluir, informar exatamente quais arquivos foram alterados, o que mudou, o que permaneceu pendente e se houve atualização do Atlas. Nunca afirmar que salvou, substituiu ou verificou um arquivo sem confirmação da ferramenta correspondente.

---

## 5. Arquitetura global e estrutura dos documentos individuais

A estrutura editorial é global e está definida na [Skill de Apresentação Editorial](./Skill_Apresentacao_Editorial_de_Roteiros.md) e no [Contrato Editorial dos Roteiros](./Contrato_Editorial_Roteiros.md). Esta Skill define o conteúdo de planejamento e as decisões necessárias; não cria uma arquitetura visual ou uma sequência rígida de seções paralela à Skill Editorial.

### Princípios obrigatórios

- Todos os roteiros seguem a mesma arquitetura global, hierarquia de títulos, componentes compartilhados e padrões de leitura. Exceções só são aceitas quando resolvem uma necessidade específica do destino e podem ser justificadas como melhoria reutilizável.
- As seções não são uma lista obrigatória. Incluir somente o que for relevante, pesquisado e útil ao viajante; omitir blocos sem conteúdo suficiente. Não publicar títulos vazios, metodologias genéricas ou listas extensas de pendências.
- O roteiro deve ser compreendido rapidamente. A abertura deve comunicar destino, proposta, rota, duração, experiências prioritárias, janela recomendada e principais limitações sem exigir leitura integral. Texto longo, repetitivo ou cansativo deve ser resumido e apresentado em formato visual adequado, sem perda de fatos, ressalvas ou condições relevantes.
- O resumo de decisão sazonal deve comparar visualmente apenas as duas janelas principais: vantagens, desvantagens e qual é recomendada. Não usar uma lista interminável de critérios. Detalhes de clima, eventos, preços e fontes ficam nas respectivas seções e são referenciados apenas quando necessário.
- Atrações, gastronomia, hospedagem, bate-voltas e transporte pertencem ao agrupamento geográfico correto. Atrações locais devem ser apresentadas na cidade onde estão; bate-voltas e excursões ficam na cidade-base ou circuito de origem. Não criar uma seção transversal de bate-voltas.
- Rota, sequência geográfica e cidades-base não devem ser descritas repetidamente em prosa se já estiverem claras no mapa, na sequência visual e nos indicadores. Texto adicional deve explicar somente o que o visual não comunica.
- Critérios gerais de hospedagem pertencem à Skill de Hospedagem. O roteiro registra aplicação local, opções pesquisadas, custos e pendências, sem reproduzir metodologia genérica.
- Créditos e licenças de imagens devem acompanhar cada imagem. Não criar seção final de créditos duplicada.
- Gastronomia pesquisada não deve ficar como prosa genérica: usar FoodCard para pratos/bebidas, RestaurantCard para estabelecimentos e CardListItem para opções/itens locais que tenham informação suficiente. Não inventar fichas quando a pesquisa não sustentar os campos.

### Decisão sazonal — conteúdo mínimo

Quando duas janelas de visitação forem realmente comparáveis, apresentar:
1. janela principal e janela alternativa, com meses de referência;
2. vantagens concretas de cada uma;
3. desvantagens/limitações de cada uma;
4. recomendação explícita e condição em que a alternativa seria preferível.

A apresentação deve ser visual, compacta e escaneável. O comparativo completo de custos e evidências, quando aplicável, permanece no orçamento detalhado; a ficha inicial não replica esse material. Se a segunda janela não for defensável, não fabricar uma comparação.

### Estrutura funcional sugerida

A página pode conter, conforme o estágio e as necessidades da viagem:
- abertura, resumo e indicadores;
- comparativo sazonal compacto, quando aplicável;
- mapa e sequência geográfica;
- painéis de cidade-base e circuito itinerante;
- atrações, gastronomia, hospedagem e excursões dentro do agrupamento correto;
- calendário, transportes e orçamento;
- preparação prática, contatos, fontes e pendências essenciais.

A ordem e os títulos específicos seguem a Skill Editorial. A ausência de uma seção não é falha quando o assunto não se aplica ou ainda não tem conteúdo suficiente.

### Regras de reconciliação antes do orçamento

- O orçamento detalhado é a fonte do resumo financeiro; nunca criar um resumo ou uma seção visual de orçamento antes de reconciliar o escopo do roteiro.
- Antes de atualizar ou publicar o orçamento, confirmar a rota-base, cidades-base, noites, circuito, bate-voltas/excursões incluídos, alternativas aprovadas, número de viajantes, padrão de hospedagem e janelas sazonais relevantes.
- Se houver pendência sobre percurso, inclusão de cidade, bate-volta, excursão ou pernoite, interromper a consolidação do orçamento e solicitar a decisão necessária. Não atribuir custo a um escopo que ainda pode mudar.
- Após confirmar o escopo, recalcular primeiro o orçamento detalhado por categoria e por trecho; só então derivar o resumo visual com totais coerentes, premissas e pendências. Não transportar estimativas antigas para um novo roteiro sem verificar se o escopo permanece idêntico.
- Identificar custos cotados, preços observados, estimativas modeladas, provisões e itens pendentes. O orçamento serve ao planejamento: quando houver base defensável, estimar por categoria e apresentar faixas preliminares, mesmo sem cotação para datas exatas. Identificar data das referências, premissas, contingência, exclusões e grau de incerteza; não apresentar a estimativa como tarifa disponível ou reserva. Se uma categoria não puder ser estimada com responsabilidade, mantê-la como “a cotar/a confirmar” sem invalidar as demais categorias estimáveis. Só deixar o total como “a recalcular” quando o escopo não estiver reconciliado ou não houver base defensável para uma faixa global.
- A revisão do orçamento deve preceder a incorporação de uma nova seção de orçamento no documento. A nova apresentação não legitima números antigos nem substitui a reconciliação financeira.

## 6. Linguagem, clareza e integridade da informação

Aplicar o [Padrão Visual Compartilhado](./Padrao_Visual_Compartilhado.md) aos princípios transversais de legibilidade, acessibilidade, qualidade de imagens, créditos e consistência visual. A composição e a publicação das páginas pertencem à Skill Editorial.

- Escrever em português claro, direto e adequado ao nível de certeza da informação.
- Usar tabelas quando facilitarem comparações ou dados repetitivos; escolher a forma de registro pela utilidade para análise e manutenção, não por exigência estética.
- Usar listas de verificação para preparação, decisões e validação.
- Identificar estimativas com expressões como “estimativa”, “faixa preliminar” ou “referência consultada em [data]”.
- Identificar decisões com “definido” somente quando o usuário as tiver aprovado.
- Identificar recomendações com “sugestão” ou “recomendação”, explicando o motivo.
- Indicar “a confirmar antes da reserva/viagem” para dados sujeitos a mudança.
- Evitar excesso de atrações por dia, descrições promocionais e conclusões sem fonte.
- Não impor HTML, CSS, classes, cartões, fichas, mosaicos, carrosséis, galerias ou componentes de interface no Markdown. A escolha da apresentação não altera os requisitos de conteúdo e confiabilidade.
- Para informações de transporte, registrar no conteúdo-fonte as modalidades realmente disponíveis, duração e escopo do tempo (embarcado ou porta a porta), vantagens, limitações, critérios de escolha, recomendação fundamentada e pontos a confirmar. A organização visual em blocos comparativos, o destaque tipográfico de duração e a localização de rótulos de preferência pertencem exclusivamente à Skill Editorial; não duplicar essas instruções de interface nesta Skill.
- A pesquisa de atrações e gastronomia continua subordinada às Skills especializadas; esta Skill decide sua inclusão, prioridade e compatibilidade com o roteiro, sem definir a aparência das fichas.

## 7. Como continuar uma viagem em uma nova conversa

Quando o usuário disser para continuar ou refinar uma viagem:
1. Consultar a `main` no repositório GitHub e localizar a versão vigente do Atlas, da Skill e do arquivo individual pertinente.
2. Se já houver Pull Request aberto para o mesmo trabalho, consultar também sua branch, comparar com a `main` e continuar nela quando o escopo for o mesmo; não sobrescrever trabalho pendente nem criar PR duplicado.
3. Ler os trechos necessários antes de propor mudanças e recuperar decisões aprovadas, hipóteses e pendências.
4. Trabalhar apenas a dimensão solicitada, salvo dependências importantes que precisem ser explicadas.
5. Pesquisar dados atuais se a tarefa envolver fatos mutáveis.
6. Atualizar primeiro o arquivo individual e depois o Atlas, quando necessário, sempre na branch de trabalho.
7. Verificar os arquivos na branch e registrar as alterações no Pull Request; não gravar diretamente na `main` nem mesclar sem autorização explícita.
8. Se o GitHub estiver indisponível, interromper a tarefa documental; não substituir o repositório por cópias locais ou anexos.

## 7.1 Protocolo obrigatório de execução das Skills

Toda tarefa de análise, planejamento, edição, migração, correção ou implementação no repositório deve cumprir o [Protocolo Obrigatório de Execução das Skills](./Protocolo_Obrigatorio_de_Execucao_das_Skills.md). Esta etapa não é opcional e não pode ser substituída pela memória de conversas, por resumos, por testes existentes ou por uma leitura parcial de documentos antigos.

Antes de alterar arquivos:
1. Classificar o escopo e identificar todas as Skills, contratos, padrões e componentes responsáveis.
2. Consultar na `main` as versões vigentes dos documentos aplicáveis; registrar caminho, versão e referência do commit consultado.
3. Ler as regras relevantes integralmente no contexto necessário, incluindo precedência e dependências.
4. Resolver conflitos pela matriz de autoridade. Se houver ambiguidade sem autoridade clara, interromper a implementação daquele ponto e propor a decisão documental necessária.
5. Derivar critérios de aceitação verificáveis do contrato vigente e revisar os testes existentes para identificar expectativas obsoletas.
6. Só então implementar, atualizar documentação e testes na mesma mudança quando o contrato for afetado.
7. Validar a implementação contra as Skills e contratos, não apenas contra os testes que já existiam.

Toda Pull Request deve registrar as Skills consultadas, suas versões e referência da `main`, conflitos e sua resolução, critérios de aceitação, testes executados/atualizados e limitações. O workflow de governança valida a presença e a completude mínima desse registro; a revisão humana continua responsável por verificar se a consulta e a interpretação foram corretas.

É proibido declarar uma tarefa concluída quando uma Skill aplicável não foi consultada, quando um conflito permanece sem resolução, quando um teste conhecido está desalinhado com o contrato vigente ou quando uma validação obrigatória não foi executada. Registrar a limitação e manter a PR aberta até resolver ou obter decisão explícita do usuário.

## 8. Limites deste guia

Este guia não substitui pesquisa atual, fontes oficiais, instruções permanentes do projeto nem confirmação do usuário. Também não realiza reservas por si só. Disponibilidade, tarifas, horários, regras de entrada, segurança e condições de transporte devem ser reconfirmados antes de qualquer compra ou partida.


## Governança operacional de imagens e painel

O projeto usa exclusivamente imagens hospedadas em suas fontes originais e referenciadas por URLs nos roteiros. Não baixar, copiar, versionar, embutir em base64 nem armazenar arquivos de imagem localmente no repositório.

### Regras para inclusão e manutenção

1. Manter o link da imagem e, sempre que possível, o link da página original do arquivo, além do título, autor/criador e licença informada pela fonte.
2. Não presumir que uma imagem é reutilizável apenas por estar disponível na internet ou em um catálogo. Preservar os créditos e as informações de licença já registradas; quando houver dúvida sobre direitos de uso, sinalizar a pendência em vez de afirmar que a licença foi validada.
3. Para renderização no GitHub, preferir miniaturas externas com largura de até 960 px e tamanho abaixo de 5 MB (idealmente abaixo de 1,5 MB), sem embutir imagens em base64 no Markdown.
4. Não substituir links que ainda funcionam apenas por preferência técnica. Se um link falhar, procurar primeiro a página original e uma URL atualizada da mesma imagem; se ela tiver sido removida ou não puder ser recuperada, selecionar uma alternativa com origem e licença verificáveis.
5. Preservar a estrutura do roteiro e os créditos. Ao trocar uma imagem, atualizar o texto alternativo, a legenda, o autor, a fonte, a licença e o link de origem, conforme os dados disponíveis.
6. Fazer uma revisão de funcionamento dos links de imagem a cada três meses, verificando os roteiros que contêm imagens. Registrar data da revisão, links quebrados, correções e itens que não puderam ser resolvidos.
7. A revisão trimestral dos links de imagens permanece manual e sob demanda. Não criar agendamento ou monitoramento recorrente.
8. **Atualização manual do painel visual:** é permitido usar GitHub Actions exclusivamente por acionamento manual do usuário, usando o evento `workflow_dispatch`. O workflow não pode conter gatilhos `push`, `pull_request`, `schedule`, `cron`, `repository_dispatch` ou qualquer execução automática.
9. A atualização deve ser iniciada pela aba **Actions → Atualizar painel de viagens → Run workflow**. O workflow deve gerar o SVG em branch própria e abrir ou atualizar um Pull Request direcionado à `main`; nunca deve gravar diretamente na `main`, mesclar o PR automaticamente ou alterar roteiros, reservas ou decisões. Se não houver diferença no SVG, não abrir PR desnecessário.
10. **Limite de custo:** não habilitar cobrança, excedentes pagos, serviços externos pagos, APIs faturadas ou créditos adicionais. O acionamento manual evita consumo recorrente em segundo plano, mas cada execução ainda consome minutos de GitHub Actions e depende da franquia e das regras de cobrança do plano. Se houver risco de cobrança não autorizada, não executar o workflow e atualizar o painel manualmente.
11. A automação manual do painel não autoriza alterar roteiros, reservas, decisões ou conteúdo de viagem. O gerador lê os metadados de identificação e o conteúdo dos 14 arquivos Markdown em `trips/`; pontuação e faixa são calculadas automaticamente a partir dos critérios estruturais documentados no README. Não existe cadastro paralelo de status ou notas. A elegibilidade sazonal é calculada à parte, com base nos nove critérios não sazonais, e exige pelo menos 7 pontos. A revisão de links de imagens continua independente e manual.


## Procedimento manual sob demanda — revisão de links de imagens

**Status:** procedimento documentado; não é automação nem tarefa agendada.

**Acionamento:** executar somente quando o usuário solicitar expressamente, por exemplo: “Executar revisão manual de imagens”.

**Objetivo:** verificar os links de imagens presentes nos roteiros individuais e apresentar um relatório de funcionamento, sem modificar os documentos durante a revisão.

### Escopo e sequência

1. Consultar no GitHub a versão mais recente do Atlas e dos arquivos individuais relevantes; não usar cópias locais antigas como fonte principal.
2. Identificar os roteiros que contêm imagens e registrar os respectivos links e páginas de origem.
3. Verificar a acessibilidade dos links, distinguindo falha temporária, redirecionamento, remoção do arquivo e bloqueio técnico de acesso.
4. Para cada falha confirmada, consultar primeiro a página original para procurar uma URL atualizada da mesma imagem.
5. Se a imagem tiver sido removida ou não puder ser recuperada, apresentar uma possível substituição com origem e licença verificáveis. Não substituir imagens aprovadas automaticamente.
6. Entregar relatório com data da revisão, arquivo/trecho, URL afetada, resultado, evidência disponível, correção proposta e pendências.
7. Encerrar sem editar ou commitar arquivos de roteiro. Qualquer correção exige autorização expressa e segue o fluxo normal de atualização e verificação documental.

### Limites de execução e custo

- O procedimento é exclusivamente manual e sob demanda. Não criar agendamento, automação, monitoramento contínuo, notificação ou execução em segundo plano.
- Não usar APIs faturadas, serviços externos pagos, downloads ou ferramentas que possam gerar cobrança adicional ou consumo de créditos pagos.
- A documentação do procedimento, por si só, não o executa nem cria uma tarefa ativa.
- Se a verificação solicitada depender de recurso cujo uso possa gerar custo adicional ou consumir franquia/créditos não autorizados, interromper antes de utilizá-lo e explicar a limitação.
- A revisão pode ser solicitada a cada três meses como lembrete de planejamento, mas essa periodicidade não cria uma tarefa recorrente.



## 9. Regras gerais e parâmetros padrão configuráveis

### 9.1 Regras gerais do método

São princípios reutilizáveis, independentemente do destino:
- Planejar com ritmo confortável, bases coerentes e rota geográfica contínua.
- Avaliar deslocamentos porta a porta, incluindo acesso, espera, conexões, transfer e caminhada final.
- Distinguir fatos confirmados, estimativas, hipóteses, recomendações e pendências.
- Preservar decisões existentes; não converter sugestão em decisão ou reserva.
- Pesquisar dados atuais e priorizar fontes oficiais para regras, horários, transportes e segurança.
- Não excluir uma atração apenas porque seu acesso exige serviço especializado ou excursão.
- Apresentar alternativas autônomas e organizadas quando ambas forem viáveis, mantendo clara a diferença entre sugestão e reserva.

### 9.2 Parâmetros padrão do projeto

Os valores abaixo são padrões atuais do Planejador de Viagens, não regras universais. Aplicá-los automaticamente quando o usuário não indicar outra coisa.

| Parâmetro | Padrão atual | Regra de substituição |
|---|---|---|
| Origem e retorno | Recife (REC) | Parâmetro editável por viagem; pode ser substituído mediante indicação explícita do usuário. Recalcular voos, conexões e duração porta a porta. |
| Duração máxima | 30 dias corridos | Parâmetro editável por viagem; inclui saída, voos, conexões, deslocamentos internos e retorno à origem configurada. Pode ser alterado explicitamente pelo usuário. |
| Prioridade de transporte | Transporte público primeiro | Priorizar trem, metrô, ônibus, ferry e caminhada; carro, táxi, transfer e excursão continuam elegíveis quando necessários ou claramente vantajosos, com justificativa. |
| Estilo de exploração | Autônomo quando viável | Preservar liberdade de escolha e uso do tempo, sem excluir excursões necessárias ou úteis. |
| Teto de bate-volta | Até 3 horas por sentido, porta a porta | Até 2h por sentido é a faixa preferencial; acima de 2h e até 3h é possível, porém cansativo, somente com tempo útil e logística adequados. Acima de 3h, avaliar pernoite ou parada de passagem. |
| Horizonte sazonal para ano-base/orçamento | 3 meses | Aplicar a regra da seção 1.11, respeitando janelas e datas explicitamente aprovadas. |
| Quantidade de viajantes | 2 pessoas | Usar 2 como padrão em todos os orçamentos; manter o parâmetro editável e recalcular custos por pessoa/casal conforme a quantidade indicada para a viagem. |
| Hospedagem — requisitos mínimos | Localização prática, quarto privativo e banheiro privativo | Requisitos obrigatórios para a seleção-base; não incluir quartos ou banheiros compartilhados. |
| Hospedagem — padrão de conforto | Confortável e segura, sem luxo como padrão | Priorizar localização, privacidade, conforto essencial, segurança e avaliações recentes. Exceções experienciais (ex.: Hakone, ryokan/onsen, resorts ou hospedagens culturais singulares) devem ser justificadas e orçadas separadamente. |

**Precedência:** (1) instrução explícita mais recente do usuário que altere um parâmetro geral ou estabeleça uma exceção para uma viagem; (2) parâmetros padrão desta seção; (3) decisões aprovadas e registradas para a viagem, desde que compatíveis com os parâmetros gerais ou cobertas por exceção expressa; (4) inferência do assistente, identificada como hipótese. O projeto deve respeitar esta parametrização. Uma exceção para uma viagem não altera automaticamente o padrão das viagens futuras. Para mudar um parâmetro geral, o usuário deve indicar que deseja mudar o padrão.

## 10. Transporte público, acesso às atrações e excursões

### 10.1 Prioridade de transporte público

Começar a análise de cada deslocamento por trem, metrô, ônibus, ferry e caminhada. Verificar passes regionais, redes locais e serviços sazonais. A prioridade não proíbe outros modais. Usar carro, táxi, transfer, barco fretado ou excursão quando não houver transporte público viável, quando o último trecho exigir serviço especializado, quando horários/frequências tornarem a exploração autônoma impraticável, ou quando a alternativa organizada trouxer vantagem relevante de segurança, acesso, tempo ou custo.

Separar sempre transporte entre cidades-base do acesso local às atrações. Uma região pode ter boa ferrovia entre cidades e, ao mesmo tempo, atrações específicas que exijam shuttle, barco, 4x4, guia ou excursão. Não recomendar carro como solução automática para região rural ou montanhosa: verificar antes ônibus, trens regionais, teleféricos, shuttles oficiais e passes locais.

### 10.2 Classificação obrigatória das atrações por modalidade de acesso

Para cada atração relevante, atribuir uma ou mais categorias:
- **A — Autônoma por transporte público:** acesso por trem, metrô, ônibus, ferry regular ou caminhada, sem operador turístico.
- **B — Autônoma com conexão/transfer local:** transporte público chega perto, mas é necessário shuttle, ônibus sazonal, barco regular, táxi curto ou caminhada adicional. Informar o último trecho e sua frequência.
- **C — Excursão recomendada, mas não obrigatória:** existe alternativa independente, mas excursão/guia pode reduzir conexões, reunir pontos ou resolver logística complexa. Apresentar as duas opções.
- **D — Excursão ou serviço especializado necessário/praticamente necessário:** acesso depende de 4x4, barco operado, guia obrigatório, permissão, trilha técnica, estrada restrita, transfer dedicado ou ausência de transporte público viável. Explicar o motivo.
- **E — Acesso condicionado:** depende de temporada, clima, maré, neve, reserva, lotação, autorização ou calendário operacional. Informar condição, plano alternativo e o que precisa ser reconfirmado.

Uma atração pode receber mais de uma categoria (por exemplo, B+E ou C+E).

### 10.3 Comparação de excursões

Para atrações C e D, apresentar quando houver informação disponível:
1. Opção autônoma e suas conexões.
2. Excursão compartilhada, incluindo GetYourGuide ou Viator quando úteis.
3. Transfer/serviço privado, se relevante.
4. Duração total, tempo efetivo no local e tamanho do grupo.
5. O que está incluído e excluído.
6. Flexibilidade, idioma, política de cancelamento e ponto de encontro.
7. Faixa de custo, moeda, fonte e data de consulta.

A presença de um passeio em plataforma não prova que ele seja obrigatório, oficial ou confiável. Diferenciar operador local, operador oficial e plataforma intermediária. Nunca converter sugestão de excursão em reserva.

### 10.4 Bate-voltas, excursões e pernoites

Manter distinção explícita entre bate-volta independente por transporte público; bate-volta com transfer/shuttle local; excursão organizada de dia inteiro; passeio local dentro da cidade-base; parada de passagem entre bases; e destino que exige pernoite. Aplicar o teto padrão de 3 horas por sentido aos bate-voltas independentes. Uma excursão organizada que ultrapasse esse limite deve ser apresentada como excursão de dia inteiro, com duração, esforço e trade-offs claros, e não como bate-volta independente recomendado. Acima de 3 horas por sentido, testar primeiro pernoite ou parada de passagem.

### 10.5 Apresentação da modalidade de acesso

A classificação A–E, a possibilidade de acesso autônomo, serviços/excursões, duração, custos, sazonalidade e restrições devem ser incorporados à ficha da atração ou à excursão correspondente, dentro do agrupamento geográfico correto. Não criar seção independente obrigatória. Se várias atrações compartilharem a mesma condição de acesso, uma síntese local pode evitar repetição; não duplicar os mesmos dados em fichas e tabelas.

### 10.6 Agrupamentos de visita: cidade-base e circuito itinerante

A rota e o calendário devem distinguir **agrupamentos de visita**, sem reduzir toda viagem a uma sequência de cidades-base.

- **Cidade-base:** localidade com pernoite e função de apoio a visitas locais e excursões próximas.
- **Circuito itinerante:** percurso contínuo com etapas e, em geral, pernoites sucessivos, no qual o deslocamento faz parte da experiência e não existe uma única cidade-base para todo o trecho.
- **Bate-volta:** visita sem pernoite que parte e retorna à mesma cidade-base.
- **Parada de passagem:** visita integrada a um deslocamento entre agrupamentos, sem pernoite ou função de base própria.
- **Conexão técnica:** pernoite ou parada cuja função principal é proteger uma conexão; não é automaticamente uma etapa turística.

A decisão entre cidade-base e circuito itinerante deve considerar a continuidade geográfica, a progressão do percurso, a sequência de pernoites, a logística de bagagem e a função dos deslocamentos. Uma excursão comercial de vários dias que termina em outra cidade não deve ser tratada como bate-volta da base inicial: avaliar como circuito itinerante.

Cada agrupamento deve ter duração e noites claramente reconciliadas com o calendário. Distinguir noites em cidades-base, noites no circuito e duração total porta a porta. As etapas e atrações de um circuito devem permanecer vinculadas ao trecho geográfico correto; não transformar cada parada em nova base sem justificativa.

A apresentação publicada em tabs é definida pela Skill Editorial. Esta Skill define a classificação e o conteúdo operacional, sem prescrever HTML, CSS ou componentes visuais.

## 11. Ordem de atualização e controle de conflitos documentais

Quando uma alteração envolver Atlas e arquivo individual, seguir obrigatoriamente esta sequência:
1. Consultar as versões mais recentes dos arquivos envolvidos e identificar divergências.
2. Atualizar primeiro o(s) documento(s) individual(is) da viagem.
3. Salvar e verificar o documento individual, conferindo conteúdo, links, numeração, noites, totais e coerência da rota.
4. Somente depois de validar o individual, atualizar o Atlas mestre para refletir exatamente a versão individual salva.
5. Verificar novamente o Atlas: índice de destinos, linha da viagem, duração, status, link relativo, pendências e histórico de alterações.
6. Se a gravação do Atlas falhar, informar que o individual foi atualizado mas o Atlas continua pendente; não declarar o conjunto concluído.
7. Relatar os arquivos atualizados, as mudanças exatas e qualquer limitação de gravação/verificação.

Nunca atualizar primeiro o Atlas e depois tentar adaptar o arquivo individual. O Atlas é o índice e deve espelhar os documentos individuais já verificados.

### Checklist adicional

- [ ] Parâmetros padrão aplicados ou exceções registradas.
- [ ] Transporte público analisado primeiro.
- [ ] Soluções especializadas não foram omitidas quando necessárias para atrações prioritárias.
- [ ] Atrações relevantes classificadas por modalidade A–E.
- [ ] Opções autônomas e organizadas comparadas quando ambas forem viáveis.
- [ ] Excursões não foram confundidas com bate-voltas independentes.
- [ ] Custos, duração, inclusões, exclusões e fontes das excursões identificados quando disponíveis.
- [ ] Arquivo individual salvo e verificado antes de atualizar o Atlas.
- [ ] Atlas atualizado somente depois do individual e conferido contra ele.
- [ ] Nenhuma sugestão foi tratada como reserva ou decisão confirmada.


## 12. Aeroporto de retorno e adequação da última cidade-base

A última cidade turística não precisa ser a cidade de embarque internacional. Antes de aprovar a última base, avaliar separadamente:
- se a cidade tem aeroporto comercial regular ou apenas aeródromo/aviação geral;
- aeroportos internacionais alternativos próximos e tempo porta a porta por transporte público;
- frequência, horário e confiabilidade de trem/ônibus/shuttle até cada aeroporto;
- conectividade para a origem de retorno configurada, número de escalas, bilhete único/proteção, bagagem e regras de visto de trânsito;
- tarifa total e risco de perder o voo em caso de atraso terrestre;
- necessidade de uma última pernoite perto do aeroporto.

Comparar ao menos a alternativa de aeroporto mais próximo e um hub internacional relevante, quando aplicável. Não descartar uma cidade-base interessante só porque não tem aeroporto internacional: pode permanecer como última base turística se o acesso ao aeroporto for seguro e previsível. Também não presumir que o aeroporto mais próximo seja a melhor saída intercontinental. A recomendação deve separar explicitamente **última cidade visitada**, **aeroporto de embarque** e **eventual última noite técnica**.

## 13. Desmembramento e renomeação de viagens

Quando um agrupamento for dividido:
1. Preservar decisões, atrações e pendências do agrupamento original, sem converter hipóteses em decisões aprovadas.
2. Criar um arquivo individual para cada novo agrupamento, com numeração livre seguinte, links relativos ao Atlas e mapa do conjunto quando útil.
3. Renomear o arquivo que permanece com o núcleo principal para refletir o escopo atual; atualizar o título interno e todos os links/menções relevantes.
4. Marcar no novo arquivo o contexto de origem e quais destinos ficaram em outros documentos.
5. Atualizar e verificar todos os documentos individuais primeiro; só depois atualizar o Atlas mestre, índice, lista de destinos e histórico.
6. Não apagar o nome antigo do histórico: registrar que o agrupamento foi desmembrado e para quais novos arquivos.



## 14. Fonte única da verdade e fluxo GitHub obrigatório

### 14.1 Repositório oficial

O repositório `eduardofsamaral/trip-planner`, no GitHub, é a única fonte oficial e operacional do projeto. Isso inclui esta Skill, o Atlas, os arquivos individuais das viagens, dados estruturados, painel, scripts e histórico. Nenhum outro serviço de armazenamento, cópia local ou anexo constitui fonte operacional paralela. Material alternativo apresentado pelo usuário só pode ser analisado como referência expressamente indicada; em caso de divergência, apontar a diferença e confirmar qual conteúdo deve orientar a análise, sem substituir a versão oficial silenciosamente.

### 14.2 Consulta obrigatória antes de cada tarefa

Antes de qualquer pesquisa que continue um roteiro, comparação, alteração ou atualização documental:
1. Consultar na branch `main` o Atlas e os arquivos individuais diretamente relacionados à tarefa.
2. Consultar também a Skill vigente na `main` quando a tarefa envolver procedimento, estrutura, regras ou edição de documentos.
3. Se houver Pull Request aberto para o mesmo escopo, consultar sua branch e comparar o conteúdo com a `main`; preservar o trabalho pendente e continuar na branch existente quando apropriado.
4. Confirmar nomes e caminhos atuais dos arquivos; não confiar em numeração, nomes ou conteúdo lembrados de conversas anteriores.
5. Identificar alterações recentes e possíveis divergências entre Atlas e arquivos individuais.
6. Recuperar decisões aprovadas e pendências registradas, sem promovê-las a decisões novas.
7. Se o GitHub estiver indisponível, interromper a tarefa documental. Não editar cópias locais, anexos ou materiais de outros serviços como substitutos; informar a limitação e aguardar o restabelecimento do acesso ao repositório.

### 14.3 Fluxo obrigatório de alteração

Toda alteração no repositório deve seguir este fluxo:
1. Ler a versão vigente de cada arquivo que será alterado na `main` e, quando houver PR em andamento para o mesmo escopo, ler também a versão mais recente da branch desse PR.
2. Declarar o escopo: listar os arquivos que precisam mudar e a razão de cada alteração.
3. Criar uma branch de trabalho a partir da `main` atualizada. Exceção: se a alteração for continuação do mesmo escopo de um PR aberto, continuar na branch existente após comparar com a `main`; não abrir PR duplicado.
4. Editar somente os arquivos necessários, preservando conteúdo válido, decisões, histórico e convenções existentes.
5. Não gravar diretamente na branch `main`.
6. Abrir um Pull Request direcionado à `main`, ou atualizar o PR existente do mesmo escopo, com resumo das alterações, arquivos afetados, verificações executadas e pendências conhecidas.
7. Não mesclar automaticamente o Pull Request. A integração depende de autorização explícita do usuário, salvo se ele tiver autorizado expressamente a mesclagem daquela alteração.
8. Após a integração autorizada, consultar novamente a `main` e verificar os arquivos efetivamente publicados.

Se a plataforma ou ferramenta disponível não permitir branch, Pull Request ou verificação, interromper antes de gravar diretamente na `main`; explicar a limitação e solicitar orientação.

### 14.3.1 Disciplina de branches, Pull Requests e sincronização

Aplicar estas regras a toda alteração no repositório, inclusive correções editoriais, componentes, skills, roteiros, testes e workflows:

1. **Uma entrega lógica, uma branch e uma PR:** agrupar alterações que fazem parte do mesmo objetivo e precisam ser validadas em conjunto. Evitar PRs pequenas e sucessivas que apenas repartam a mesma entrega.
2. **Verificar antes de criar:** pesquisar PRs abertas e branches existentes para o mesmo escopo. Se houver uma PR adequada, continuar nela; não criar outra apenas para reiniciar, atualizar ou corrigir o trabalho.
3. **Base atual no início:** obter o HEAD mais recente de `main` imediatamente antes de criar a branch. Registrar o commit-base e criar a branch a partir dele.
4. **Sincronizar a branch existente:** se `main` avançar durante o trabalho, atualizar a branch da PR existente com a estratégia compatível com o histórico do repositório. Antes, comparar `base...head`, identificar commits exclusivos e arquivos alterados; depois, verificar novamente a comparação e resolver conflitos preservando os dois lados. Não substituir a PR por outra só porque ficou atrás de `main`.
5. **Não confundir destino com base atualizada:** uma PR direcionada à `main` não prova que sua branch contém o HEAD atual de `main`. Antes da validação final, confirmar explicitamente a relação entre os commits-base, a base de merge e o HEAD da branch.
6. **Cuidado com squash e histórico:** quando a integração anterior tiver usado squash, não presumir que reutilizar uma branch antiga ou fazer merge simples de `main` será suficiente. Inspecionar o histórico e a comparação; escolher rebase, atualização da branch ou reconstrução controlada conforme o caso, sem perder commits ou reaplicar alterações já integradas.
7. **Substituição é exceção:** abrir uma PR substituta somente quando a anterior estiver irrecuperável, tiver escopo incorreto ou houver uma razão técnica concreta. Antes de fechar a anterior, identificar seus commits e alterações exclusivas, transferir o conteúdo necessário e verificar que nada foi perdido. Registrar a razão no corpo da nova PR.
8. **Validação no HEAD final:** executar build, testes documentais, testes de DOM/Playwright, acessibilidade e revisão visual aplicáveis somente depois da última sincronização. Se novos commits forem adicionados, repetir as verificações afetadas antes do merge.
9. **Merge controlado:** não mesclar enquanto houver conflitos, verificações pendentes ou revisão visual exigida. Não fazer merge sem autorização explícita do usuário. Após o merge, conferir o commit e os arquivos na `main`.
10. **Relato sem ambiguidade:** no resumo da PR e no encerramento, informar branch, PR, commit-base, estado de sincronização com `main`, verificações executadas e pendências. Nunca afirmar que a branch está atualizada sem comparar os refs.

O objetivo é manter continuidade do trabalho, reduzir conflitos recorrentes e evitar PRs substitutas que repetem o mesmo escopo. A quantidade de PRs não é uma medida de progresso: a unidade de entrega é a mudança lógica validada e integrada.


### 14.4 Ordem e validação documental

A validação documental deve incluir uma **revisão editorial e de consistência**, não apenas a conferência técnica de links e estrutura. O objetivo é tornar o roteiro claro, coerente e fácil de manter, sem alterar decisões aprovadas.

Checklist editorial aplicável durante revisões de roteiros:
- identificar informações repetidas em mais de uma seção e manter o conteúdo completo apenas no local principal definido na seção 2.1; nos demais pontos, usar resumo ou referência;
- procurar divergências entre texto introdutório, tabelas, roteiro diário, orçamento e histórico, especialmente em datas, noites por cidade, duração total, número de viajantes e custos;
- conferir se cada dia do roteiro corresponde à distribuição de noites e aos deslocamentos descritos; explicitar dias de chegada, saída, trânsito e margens;
- separar claramente cenário-base, alternativa, opção condicional, sugestão e decisão aprovada; retirar alternativas quando o usuário já tiver decidido, atualizando todos os trechos dependentes;
- corrigir hierarquia de títulos, numeração, referências cruzadas e links internos; evitar títulos de nível principal usados como subtítulos;
- localizar placeholders, campos vazios, termos residuais ou conteúdo provisório sem explicação (por exemplo, `undefined`, “a definir” sem responsável/condição ou valores sem unidade);
- consolidar fontes repetidas nos seus locais próprios e verificar se estimativas relevantes têm origem, data de consulta e ressalvas suficientes; não inventar referências ausentes;
- revisar se mapas, créditos, tabelas e índices apontam para os locais corretos, sem duplicar listas extensas;
- preservar conteúdo válido e decisões; não “corrigir” uma divergência escolhendo arbitrariamente uma opção. Quando a resolução exigir decisão do usuário ou mudar estrutura, registrar a pendência e pedir confirmação.

A revisão editorial pode resultar apenas em correções de clareza e consistência. Mudanças de rota, cidades, datas, duração, bases, noites, orçamento aprovado ou status da viagem continuam sujeitas às regras de decisão e autorização do projeto.

Quando uma mudança envolver arquivo individual e Atlas, respeitar também a seção 11: atualizar e verificar primeiro os arquivos individuais na branch de trabalho; atualizar o Atlas somente depois; verificar o Atlas por último. O Pull Request deve conter o conjunto coerente.

Antes de considerar uma alteração pronta para integração, verificar:
- conteúdo e estrutura dos arquivos alterados;
- nomes, numeração e caminhos;
- links relativos entre Atlas e viagens;
- consistência de destinos, cidades-base, noites, duração total e limite configurado na seção 9.2;
- estados do planejamento e distinção entre sugestão, decisão e reserva;
- mapas, fontes, pendências e histórico quando aplicáveis;
- dados estruturados e painel, se o escopo os afetar;
- ausência de alterações não solicitadas.

Após a integração, verificar novamente a versão publicada na `main`. Se alguma verificação não puder ser executada, declarar exatamente o que ficou sem validação; não afirmar conclusão integral.

### 14.5 Relatório de encerramento

Ao concluir cada alteração, informar:
- branch e Pull Request;
- estado do Pull Request (aberto, aprovado, mesclado ou fechado);
- commit de integração, quando houver;
- lista exata dos arquivos alterados;
- resumo objetivo do que mudou;
- verificações realizadas e resultados;
- pendências, limitações ou itens que precisam de decisão do usuário.

Uma alteração proposta em branch ou Pull Request não deve ser descrita como publicada na `main` antes da confirmação de mesclagem.

### 14.5.1 Preparação, segurança e contatos operacionais

- Distinguir regra oficial de entrada, margem prudencial e recomendação operacional. O VisaCard resume fatos de entrada; checklist documental contém ações verificáveis, sem repetir explicações ou tarifas.
- Pesquisar e registrar avisos oficiais com data, escopo geográfico e relação explícita com as cidades/rotas do itinerário. Uma recomendação de cautela elevada não significa automaticamente risco crítico nem inviabilidade do roteiro.
- Para contatos de emergência, priorizar autoridades e fontes oficiais atuais. Registrar fonte e data; quando houver divergência entre fontes, mostrar a divergência sem inventar explicação móvel/fixo, códigos de discagem ou compatibilidade de telefones estrangeiros. Reconfirmar os números perto da partida e orientar a pedir apoio à hospedagem/operador se a chamada não completar.
- Checklist de segurança só deve existir como seção independente se reunir tarefas específicas, verificáveis e não redundantes. Ações sobre seguro, documentos, contatos, operadores, clima e estradas pertencem preferencialmente às respectivas seções operacionais quando já estiverem cobertas.

### 14.6 Aplicação contínua

Estas regras são obrigatórias em todas as conversas e tarefas futuras deste projeto. A Skill e, especialmente, seus parâmetros configurados na seção 9.2 são a referência operacional que o projeto deve respeitar; alterações de parâmetros gerais ou exceções por viagem dependem de instrução explícita do usuário, conforme a hierarquia da seção 2. Não presumir que a Skill foi aplicada a uma tarefa se os arquivos e o fluxo não tiverem sido efetivamente consultados e seguidos.

---

## 15. Uso das Skills complementares de cidade

Três Skills independentes podem apoiar pesquisas de destino, mesmo quando não houver uma viagem em planejamento:

- **[Guia de Atrações por Cidade](./Skill_Guia_de_Atracoes_por_Cidade.md):** pesquisa monumentos, museus, patrimônio, arquitetura, parques, bairros, ruas e experiências; classifica relevância, região, distância do centro, duração, preços, horários, acessibilidade, reservas e meios de pagamento.
- **[Guia de Gastronomia Local](./Skill_Guia_de_Gastronomia_Local.md):** pesquisa pratos e bebidas representativos, origem, ingredientes, preparo, momento de consumo, sazonalidade, alergênicos, restrições alimentares e estabelecimentos que comprovadamente oferecem cada item; inclui preços e meios de pagamento.
- **[Guia de Hospedagem por Cidade](./Skill_Guia_de_Hospedagem_por_Cidade.md):** pesquisa bairros e regiões, compara modalidades e propriedades e verifica preço total, condições e disponibilidade para datas específicas.

### 15.1 Quando utilizar

1. Acionar a Skill de Atrações quando o usuário solicitar o que visitar, atrações de uma cidade, patrimônio, museus, parques, bairros ou experiências culturais.
2. Acionar a Skill de Gastronomia quando o usuário solicitar comidas típicas, pratos locais, ingredientes, alergênicos, restaurantes ou onde encontrar especialidades.
3. Acionar a Skill de Hospedagem quando o usuário solicitar bairros para se hospedar, hotéis, apartamentos, Airbnb ou similares, comparação de regiões, pesquisa de propriedades ou disponibilidade para datas específicas.
4. As Skills podem ser usadas isoladamente ou em conjunto quando a pesquisa abranger atrações, gastronomia e hospedagem.
5. Não exigir essas pesquisas em toda viagem. Aplicá-las quando agregarem valor ao objetivo, ao tempo disponível e aos interesses informados.
6. Essas Skills podem ser utilizadas isoladamente, sem criar ou alterar uma viagem no Atlas.

### 15.2 Integração com o roteiro

Ao aproveitar seus resultados em um documento individual:
- selecionar atrações e refeições coerentes com interesses, localização, dias disponíveis e ritmo confortável;
- selecionar bairros e propriedades compatíveis com as noites e o calendário real, incluindo horários prováveis de chegada/saída, bagagem e trocas de base; aplicar a hierarquia de seleção da Skill de Hospedagem, distinguindo requisitos eliminatórios, conveniência cotidiana e logística do roteiro; dar peso elevado ao acesso real a restaurantes/alimentação, comércio, mercados, farmácias, estações/terminais e serviços úteis, além da caminhabilidade e da facilidade de retorno à noite; diferenciar proximidade em linha reta de tempo e esforço porta a porta e da possibilidade de resolver necessidades comuns sem deslocamento planejado; distinguir disponibilidade apresentada de disponibilidade confirmada no fluxo de reserva e validar unidade, privacidade, preço total e condições; manter uma única hospedagem por bloco contínuo de noites na mesma cidade-base, explicitar os polos turísticos considerados e os deslocamentos até os polos mais distantes, evitando dividir a estadia entre hotéis salvo exceção operacional justificada e aprovada pelo usuário;
- reconciliar a hospedagem por cidade-base: comparar a provisão local com o custo total observado, explicitar a diferença e seu impacto no orçamento global e por viajante quando útil; não flexibilizar requisitos para caber na provisão sem autorização;
- organizar refeições e gastronomia no agrupamento geográfico em que a experiência será vivida; manter restaurantes no painel da cidade onde estão localizados; pratos/bebidas podem ter referência cruzada entre cidades sem duplicar fichas; reservar síntese transversal para experiência regional/nacional realmente compartilhada por várias etapas, sem catálogo redundante;
- agrupar visitas e refeições por região sem transformar proximidade geográfica em promessa de deslocamento fácil;
- preservar a distinção entre recomendação, opção e decisão aprovada;
- registrar no roteiro os dados operacionais relevantes, a fonte e a data da consulta, sem copiar catálogos completos;
- revalidar horários, preços, menus, disponibilidade, reservas e meios de pagamento na etapa de preparação e antes da visita;
- não considerar um restaurante confirmado para determinado prato sem evidência específica de menu;
- não assumir que um meio de pagamento é aceito por um estabelecimento com base apenas no costume do país ou na aceitação por outros locais.

### 15.3 Padrão comum de confiabilidade

As três Skills devem usar estados claros:
- **Confirmado:** sustentado por fonte oficial ou fonte primária atual e específica.
- **Estimado:** aproximação fundamentada, identificada como tal, com método e data quando aplicável.
- **Não confirmado:** informação encontrada, mas insuficientemente validada ou com divergência entre fontes.
- **Não encontrado:** pesquisa não localizou informação confiável; não substituir por suposição.

Para preços, manter sempre a moeda local como referência principal. Para meios de pagamento, pesquisar a atração ou o estabelecimento específico; não inferir bandeiras, cartões, pagamento por aproximação ou carteiras digitais a partir de informações gerais do país. Quando não houver confirmação, indicar “não confirmado” ou “não encontrado” e recomendar contato direto se a informação for decisiva.

A Skill de planejamento continua responsável pela decisão de incluir atrações e refeições, organizar deslocamentos, controlar duração e orçamento e manter os documentos do projeto. As Skills complementares são fontes metodológicas de pesquisa, não substituem essas decisões.

---

## Histórico de versões
- **1.60 — 27/12/2026:** formaliza os dados mínimos de planejamento para voos, hospedagem, transportes, ingressos/excursões, orçamento e decisões; separa estado da pesquisa, avaliação/decisão e contratação externa; esclarece que reservas não são requisito de completude nem de migração.
- **1.59 — 21/12/2026:** estabelece regras de confiabilidade para avisos de viagem e números de emergência, distingue fatos de entrada de ações de preparação e evita checklists de segurança redundantes.

- **1.58 — 21/12/2026:** alinha a Skill ao Contrato Editorial universal; explicita responsabilidade do planejamento, classificação de agrupamentos, alocação local/transversal, omissão segura e preservação dos estados.

- **1.53 — 18/12/2026:** integra a decisão de gastronomia contextualizada por cidade-base/circuito, com camada transversal excepcional, fichas de restaurantes vinculadas à localização e não duplicação de pratos.
- **1.51 — 18/12/2026:** torna obrigatória a comparação explícita de modais na seção Transportes de todos os roteiros, por trecho relevante, com critérios porta a porta, alternativas plausíveis, justificativa de exclusões, recomendação e pendências; inclui a verificação no checklist final.
- **1.50 — 18/12/2026:** estabelece disciplina de branches e PRs: uma entrega lógica por branch/PR, consulta de PRs existentes, criação a partir do HEAD atual da main, sincronização da branch existente, tratamento de histórico squash, substituição apenas excepcional e validação após a última sincronização.
- **1.52 — 18/12/2026:** revisa conflitos remanescentes com a arquitetura editorial global: bate-voltas e modalidades de acesso deixam de exigir seções/tabelas independentes e passam a integrar o agrupamento geográfico correto; mantém a avaliação operacional como etapa de planejamento.
- **1.45 — 16/12/2026:** definido o escopo consultivo e não transacional do Planejador: recomendações e apoio à formatação/compreensão de roteiros, itinerários e orçamentos; vedadas reservas, compras, pagamentos, contratações e agendamentos pela aplicação. O estado de reserva passa a registrar apenas informação externa declarada pelo usuário.
- **1.44 — 15/12/2026:** esclarecida a distinção entre adequação territorial e compatibilidade de preço: bairros podem permanecer recomendados mesmo sem propriedades dentro do teto; propriedades acima dele ficam identificadas como referências, sem serem tratadas como opções elegíveis.
- **1.48 — 18/12/2026:** determina que a ordem das subseções priorize importância decisória, contexto de uso e dependência entre informações.
- **1.47 — 18/12/2026:** incorpora a regra transversal de nomenclatura e ordem estáveis das subseções por tipo de entidade.
- **1.46 — 18/12/2026:** padroniza a referência gastronômica em “Onde encontrar” nas orientações de roteiro e nos critérios de acionamento da Skill de Gastronomia.
- **1.43 — 15/12/2026:** detalhada a estrutura interna da seção de cidades-base: perfil/logística, bairros e regiões, propriedades candidatas e síntese por cidade, seguidos de comparação global e estratégia de hospedagem; preservada a separação entre critérios gerais da Skill de Hospedagem e aplicação específica no roteiro.
- **1.42 — 15/12/2026:** integrada à seleção de bairros e hospedagens a conveniência cotidiana — restaurantes, comércio, estações e serviços — com peso elevado; diferenciadas proximidade geográfica, acesso real e conveniência prática, incluindo caminhabilidade e retorno à noite.
- **1.41 — 15/12/2026:** integrada a regra de hospedagem única por bloco contínuo de noites na mesma cidade-base, com explicitação dos polos turísticos cobertos e dos deslocamentos necessários até os polos mais distantes.
- **1.40 — 15/12/2026:** detalhada a reconciliação de orçamento de hospedagem por cidade-base, a correspondência das datas com o calendário real e a distinção entre disponibilidade apresentada e confirmada no fluxo de reserva.
- **1.39 — 15/12/2026:** criada a Skill independente de Hospedagem por Cidade e integrada à arquitetura de Skills complementares e à síntese de hospedagem por cidade-base, preservando os critérios gerais já existentes.
- **1.37 — 15/12/2026:** consolidada a divisão de responsabilidades para a apresentação dos transportes: esta Skill define conteúdo factual, comparação e recomendação; a Skill Editorial define os blocos visuais e evita repetição de status; o Padrão Visual Compartilhado estabelece o princípio transversal de não redundância.
- **1.35 — 14/12/2026:** criada avaliação obrigatória de visitabilidade para estrangeiros em dois níveis — país e cidade — com categorias qualitativas de autonomia, critérios práticos, tratamento de diferenças culturais/gênero, fontes e atualização; integrada à seção de segurança e à avaliação de viabilidade de todos os roteiros.
- **1.34 — 14/12/2026:** separadas as responsabilidades de planejamento e publicação; a sequência dos blocos passa a organizar a fonte Markdown, enquanto hierarquia, navegação, abertura, galeria e componentes ficam sob a Skill Editorial. Removidas desta Skill as especificações de apresentação visual e a política operacional de imagens/links, preservando pesquisa, logística, conteúdo, integridade factual e validação dos roteiros.
- **1.33 — 12/12/2026:** removida a etapa/seção independente de fotografias; criada galeria editorial de abertura com 3–4 imagens representativas na apresentação da viagem; separada a função da galeria das fichas fotográficas de atrações e gastronomia; mantida a política de origem, créditos, licenças e manutenção de imagens.
- **1.32 — 12/12/2026:** padronizada a navegação dos roteiros com visão rápida, sumário clicável e índice local por cidade-base quando necessário; definidos critérios de atualização e validação de âncoras, sem reduzir conteúdo ou alterar decisões.

Os registros abaixo documentam decisões e instruções de versões anteriores. Quando uma regra histórica tiver sido substituída, prevalece o texto operacional vigente nas seções atuais desta Skill; o histórico não reativa procedimentos antigos.

- **1.31 — 12/12/2026:** adotado padrão visual compartilhado; separadas as seções de atrações e gastronomia, com fichas visuais e imagens como parte da experiência de decisão; seção de excursões deslocada para depois das duas seções independentes.
- **1.30 — 12/12/2026:** reorganizada a estrutura dos roteiros em quatro blocos — decidir, definir o formato, executar e preparar/controlar — com resumo executivo, avaliação explícita de viabilidade e orçamento resumido antes do roteiro detalhado; reforçada a indicação de melhor época e período a evitar para atrações cuja experiência seja sazonal.
- **1.29 — 12/12/2026:** acrescentada seção resumida obrigatória de atrações e gastronomia por cidade/região em cada roteiro; definidos limites orientativos de seleção, conteúdo mínimo, confirmação de oferta em cardápios e tratamento conciso de preços e meios de pagamento, remetendo pesquisas extensas às Skills complementares.
- **1.27 — 12/12/2026:** padronizada a identificação dos trechos do roteiro com o nome obrigatório da cidade; atração entre parênteses opcional quando a cidade funcionar como base para visitá-la, sem complemento quando a própria cidade for o atrativo.
- **1.26 — 11/12/2026:** incluído checklist reutilizável de revisão editorial e de consistência dos roteiros, distinguindo correções de clareza de mudanças que exigem decisão do usuário.
- **1.25 — 11/12/2026:** definido um local principal de manutenção para cada tipo de informação; delimitados os papéis do README, Atlas, Skill e documentos individuais; simplificado o Atlas para índice, estados, decisões estruturais e pendências prioritárias.
- **1.24 — 11/12/2026:** alinhados README, Skill, gerador e testes do painel; corrigido o critério de voos para detectar código IATA no contexto da seção de voos sem pressupor Recife; removida a circularidade da elegibilidade sazonal (7/9 critérios não sazonais); corrigida a descrição da fonte de dados do painel e simplificadas as referências redundantes de transporte e backup.
- **1.23 — 11/12/2026:** consolidadas as instruções de continuidade de trabalho com GitHub e PRs existentes; removidas duplicações editoriais da política de imagens; centralizada a regra de transporte porta a porta e explicitada sua aplicação nas seções de transporte, bate-voltas e excursões; alinhados os checklists e esclarecido que referências históricas descrevem versões anteriores, não regras operacionais atuais.
- **1.22 — 11/12/2026:** alinhada a Skill à parametrização configurável; encerradas instruções legadas de armazenamento externo de arquivos; definidos os intervalos de bate-volta recomendado (até 2h por sentido) e possível, porém cansativo (mais de 2h até 3h por sentido, com requisitos de tempo útil e logística); revista a comparação modal, com preferência pelo não aéreo quando a diferença porta a porta for de até 2h; condicionada a comparação sazonal completa à nota de completude mínima 7/10; estabelecido fluxo GitHub-only e atualização do painel por Pull Request.
- **1.21 — 11/12/2026:** consolidação editorial das regras operacionais vigentes para estrutura dos roteiros, pesquisa, transporte, imagens externas, parâmetros configuráveis e controle documental no GitHub; as alterações desta revisão são discriminadas na versão 1.22.
- **1.20 — 11/12/2026:** detalhados os critérios operacionais de hospedagem: confirmação expressa de quarto e banheiro privativos dentro da unidade, localização avaliada por percurso real, segurança/limpeza e avaliações recentes, comodidades apenas quando úteis, adequação à estação, comparação de preço total com taxas e campos obrigatórios para shortlist. Reforçado que o orçamento deve ser revisto se opções compatíveis excederem a provisão, sem flexibilizar os requisitos do usuário.
- **1.19 — 11/12/2026:** definidos dois viajantes como padrão configurável para orçamentos e critérios gerais obrigatórios de hospedagem: localização prática, quarto e banheiro privativos, conforto e segurança como prioridades, sem luxo como padrão; previstas exceções justificadas para hospedagens experienciais, como Hakone, ryokan/onsen e resorts.
- **1.18 — 11/12/2026:** reforçado o GitHub `main` como fonte única da verdade; estabelecidos consulta obrigatória antes de cada tarefa, branch + Pull Request, proibição de gravação direta na `main`, validação pós-integração e relatório de encerramento.
- **1.17 — 11/12/2026:** consolidadas na linha principal as seções 9–13 da Skill 1.12 (parâmetros configuráveis, transporte público e classificação A–E, excursões, ordem de atualização, aeroporto de retorno e desmembramento de viagens), preservando as regras exclusivas da 1.16 sobre imagens externas, revisão manual de links e painel via `workflow_dispatch`. Definido o GitHub `main` como fonte oficial e operacional. O aditivo 1.11 deixa de ser fonte paralela por estar incorporado à Skill principal.



.