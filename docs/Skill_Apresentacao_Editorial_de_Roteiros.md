---
layout: page
title: "Skill — Apresentação Editorial de Roteiros"
permalink: /metodo/apresentacao-editorial/
---

# Skill — Apresentação Editorial de Roteiros

**Versão:** 2.0  
**Projeto:** Planejador de Viagens  
**Escopo:** arquitetura da informação, hierarquia editorial, componentes de apresentação, navegação e experiência de leitura dos roteiros e da página inicial.

> Este documento é uma referência operacional de apresentação editorial. Não é uma skill nativa instalada automaticamente no ChatGPT. Deve ser aplicado em conjunto com as instruções permanentes do projeto e com as Skills especializadas.

## 1. Objetivo e princípios

Esta Skill define como apresentar o Planejador de Viagens como um atlas digital de destinos e roteiros: editorialmente atraente, fácil de explorar, coerente entre documentos e funcional em diferentes tamanhos de tela.

A linguagem visual deve combinar a qualidade de uma publicação editorial de viagens com a clareza de uma ferramenta de planejamento. A apresentação deve facilitar a descoberta de destinos, a compreensão do percurso e a consulta de informações práticas, sem transformar o site em uma aplicação excessivamente complexa.

Princípios obrigatórios:

1. **O destino é o protagonista:** nome da viagem, imagem representativa, região e experiências têm prioridade visual sobre identificadores técnicos.
2. **Hierarquia antes de decoração:** a composição deve ajudar o leitor a localizar e compreender informações, não competir com elas.
3. **Maturidade transparente:** a apresentação deve refletir o estágio real do planejamento; não preencher lacunas para produzir aparência de completude.
4. **Fonte única de manutenção:** não duplicar dados operacionais em páginas de índice ou na home.
5. **Consistência flexível:** compartilhar identidade, componentes e padrões, sem obrigar viagens diferentes a terem composições idênticas.
6. **Conteúdo verificável:** toda informação apresentada deve ter origem identificável no documento principal ou em fonte validada.
7. **Acessibilidade e responsividade:** a experiência deve permanecer clara e funcional em desktop, tablet, celular e navegação por teclado.
8. **Sugestão não é confirmação:** elementos visuais nunca devem fazer uma possibilidade parecer decisão aprovada ou serviço reservado.

## 2. Escopo e relação com os demais documentos

Esta Skill cuida de **como a informação é organizada e apresentada**, não de pesquisar ou decidir o conteúdo substantivo do roteiro.

| Documento ou Skill | Responsabilidade principal |
|---|---|
| Skill — Planejamento Inteligente de Viagens | Regras, parâmetros, pesquisa, viabilidade, decisões e procedimentos de planejamento |
| Skill — Guia de Atrações por Cidade | Pesquisa e catálogo de atrações, acesso, preços e condições |
| Skill — Guia de Gastronomia Local | Pesquisa culinária, pratos, ingredientes, estabelecimentos e condições |
| Padrão Visual Compartilhado | Política de imagens, fichas visuais de atrações e gastronomia, créditos, mapas e acessibilidade visual |
| Esta Skill — Apresentação Editorial | Arquitetura editorial, hierarquia, componentes, navegação, apresentação por estágio e experiência de leitura |
| Atlas Pessoal de Viagens | Índice complementar em revisão; não é fonte oficial dos estados nem dos metadados de apresentação |
| Arquivo individual da viagem | Fonte principal do conteúdo específico e operacional da viagem |
| README e página inicial | Orientação e navegação para os recursos do projeto |

### 2.1 Regra de não duplicação

- O arquivo individual da viagem é a fonte principal para rota, cidades-base, noites, atrações selecionadas, gastronomia, transporte, hospedagem, custos, documentos, segurança, contatos, mapas, fontes e pendências específicas.
- Cada arquivo individual é a fonte oficial dos metadados de apresentação e do estado da respectiva viagem.
- A home é a principal interface de descoberta e consulta do projeto; consome os metadados individuais e não mantém listas paralelas.
- O Atlas deixa de ser autoridade dos estados. Sua função será reavaliada: poderá permanecer como índice editorial enxuto para decisões estruturais e histórico, ou ser gradualmente absorvido pela home. Não o excluir nem reestruturar nesta etapa.
- As Skills especializadas continuam sendo responsáveis pela metodologia e pesquisa de seu domínio. Esta Skill não redefine critérios de pesquisa, prioridade, preço, acesso, transporte ou segurança.
- Quando a apresentação exigir uma informação que ainda não existe, registrar a ausência ou solicitar sua validação. Não inferir nem preencher silenciosamente.

Em caso de divergência, consultar a fonte principal e propor correção no local apropriado. Não corrigir apenas a representação visual para ocultar inconsistência documental.

## 3. Identidade editorial

### 3.1 Direção visual

A direção do projeto é **híbrida: editorial com navegação funcional**.

A experiência deve combinar:
- abertura visual e narrativa que desperte interesse;
- títulos e descrições com hierarquia editorial;
- imagens relevantes e mapas quando agregarem compreensão;
- cartões e componentes que facilitem explorar destinos;
- tabelas e quadros para informações comparáveis;
- navegação clara entre home, Atlas e roteiros individuais.

Evitar tanto uma página puramente institucional sem utilidade prática quanto um painel administrativo excessivamente denso.

### 3.2 Hierarquia dos elementos

Aplicar, em regra, a seguinte ordem:

1. Nome da viagem ou do destino.
2. Imagem representativa.
3. Estado do planejamento, com apresentação discreta e inequívoca.
4. Região e países.
5. Resumo editorial.
6. Dados complementares relevantes, como duração ou época, quando conhecidos.
7. Identificadores e metadados técnicos, apenas em contextos operacionais.

### 3.3 Identificadores técnicos

O número ou ID do roteiro é um identificador administrativo, não parte da identidade editorial da viagem.

- Não exibir o ID em destaque em cartões, capas, títulos, cabeçalhos ou apresentações visuais.
- Dar destaque ao nome da viagem.
- Manter o ID nos metadados, nomes de arquivo, referências internas, Atlas e mecanismos de navegação que dependam dele.
- Exibir o ID em uma interface somente quando houver necessidade operacional clara, nunca como elemento decorativo ou substituto do nome.

### 3.4 Tipografia, cor e composição

- Usar níveis tipográficos consistentes para título, subtítulo, seção, corpo, legenda e metadados.
- Manter contraste adequado entre texto e fundo.
- Usar cores de estado com parcimônia e sempre acompanhadas de texto.
- Reservar fundos, bordas e destaques para separar grupos de informação, não para transformar cada parágrafo em um cartão.
- Variar a composição conforme a função: abertura editorial, ficha, mapa, tabela, cronologia ou painel.
- Evitar excesso de caixas, sombras, etiquetas, ícones e elementos decorativos.
- Manter espaçamento e alinhamento consistentes entre documentos.

O Padrão Visual Compartilhado prevalece para regras específicas de imagens, fichas de atrações e gastronomia, créditos e mapas.

## 4. Arquitetura da página inicial

A home é a porta de entrada e a principal interface de descoberta do projeto: um **atlas visual navegável**, com catálogo, busca, filtros e acesso direto aos resultados dos roteiros. Não deve depender do Atlas para exibir estados ou metadados.

### 4.1 Seções da home

Ordem recomendada:

1. **Abertura editorial:** imagem representativa, nome do projeto e breve apresentação.
2. **Visão geral:** indicadores derivados dos metadados individuais, incluindo quantidade de roteiros e distribuição por estado ou região.
3. **Explorar roteiros:** catálogo visual de viagens, com busca, filtros, ordenação e índice de completude.
4. **Navegação do projeto:** acesso ao método de planejamento, guias de atrações e gastronomia, padrão visual e demais referências. O Atlas pode ser linkado enquanto mantiver utilidade própria.
5. **Nota operacional:** origem e retorno em Recife (REC) e limite máximo de 30 dias por viagem, conforme as regras gerais do projeto.

A home pode adaptar a ordem em telas pequenas, mas deve preservar a hierarquia e a facilidade de acesso.

### 4.2 Abertura editorial

A abertura deve:
- apresentar o projeto em uma frase curta;
- utilizar imagem ou composição visual que represente a ideia de viagem e descoberta;
- oferecer acesso claro ao Atlas mestre;
- evitar longos textos institucionais;
- não usar imagens sem origem, licença ou adequação verificadas.

### 4.3 Indicadores

Indicadores devem ser calculados a partir dos metadados ou documentos vigentes. Exemplos possíveis:
- quantidade de roteiros;
- distribuição por região;
- distribuição por estágio de planejamento.

Não exibir números desatualizados, estimativas como fatos ou indicadores cuja fonte não possa ser identificada. Se os dados não estiverem disponíveis, omitir o indicador.

### 4.4 Catálogo de roteiros

O catálogo deve permitir explorar os roteiros por:
- busca textual;
- região geográfica;
- estado do planejamento;
- ordenação alfabética ou outra ordenação simples e previsível;
- visualização de todos os roteiros;
- índice de completude documental, quando disponível.

Os filtros devem poder ser combinados. A busca deve considerar, quando disponíveis, nome da viagem, países e cidades. Exibir a quantidade de resultados, oferecer ação clara para limpar filtros e apresentar estado vazio útil quando nenhum roteiro corresponder à busca. Os controles devem ser acessíveis por teclado e utilizáveis em telas pequenas.

O catálogo deve continuar apresentando conteúdo básico e links quando o JavaScript estiver indisponível. JavaScript pode aprimorar filtros e busca, mas não deve ser requisito para descobrir os documentos.

### 4.5 Cartão de viagem

Cada cartão deve apresentar, quando houver dados válidos:

1. Imagem de capa.
2. Nome da viagem.
3. Estado do planejamento.
4. Região e países.
5. Resumo editorial curto.
6. Duração e época, somente quando conhecidas e coerentes com o documento individual.

O cartão inteiro pode ser clicável se isso não prejudicar a acessibilidade; alternativamente, usar um link explícito e descritivo. Não criar controles visualmente interativos sem ação funcional.

**Não exibir:**
- ID numérico como destaque;
- campos vazios;
- duração inferida;
- estação presumida;
- país ou cidade ainda não confirmados como parte do roteiro;
- reservas inexistentes;
- notas ou classificações sem metodologia definida.

### 4.6 Ausência de imagem

Se não houver imagem de capa validada:
- usar um fallback neutro, consistente com a identidade visual;
- preservar título, estado e contexto textual;
- não buscar ou escolher uma imagem aleatória apenas para preencher o espaço;
- não apresentar ilustração gerada como fotografia documental.

A seleção, licença, origem e crédito de imagens seguem o Padrão Visual Compartilhado.

## 5. Arquitetura editorial do roteiro individual

A apresentação de cada roteiro deve permitir que o leitor compreenda primeiro a viagem como um todo e depois consulte detalhes por destino e por dia.

### 5.1 Estrutura editorial preservando os blocos do planejamento

Os roteiros mantêm os quatro blocos de conteúdo definidos pela Skill de Planejamento. A apresentação editorial não os substitui por uma estrutura paralela nem altera o peso das decisões.

- **Bloco A — Decidir se vale a pena:** apresentar contexto, atratividade, viabilidade e conclusões de forma sintética, distinguindo fatos, hipóteses e questões ainda abertas.
- **Bloco B — Definir formato da viagem:** apresentar o desenho escolhido ou em avaliação, agrupamentos, cidades-base, noites, período e alternativas relevantes.
- **Bloco C — Transformar em roteiro executável:** apresentar percurso, mapas, atrações, gastronomia, roteiro dia a dia, transportes, hospedagem e orçamento.
- **Bloco D — Preparar e controlar a viagem:** apresentar documentos, regras de entrada, segurança, cuidados culturais, checklist, reservas, contatos de emergência e pendências operacionais.

Dentro de cada bloco, usar hierarquia editorial, sumários, fichas, mapas, tabelas e componentes reutilizáveis. A ordem interna pode variar conforme a viagem, mas os quatro blocos e sua finalidade devem permanecer reconhecíveis.

A apresentação tem como objetivo principal **comunicar os resultados do planejamento** de forma clara e atraente. Não deve reproduzir todo o processo de deliberação nem atribuir destaque visual desproporcional a decisões em aberto. Decisões aprovadas, alternativas e pendências devem continuar identificáveis, mas a metodologia, os critérios e o peso de cada decisão pertencem à Skill de Planejamento.

A Skill de Planejamento e o Padrão Visual Compartilhado podem definir requisitos adicionais de conteúdo e posição de seções. Esta Skill não deve removê-los ou contradizê-los.

### 5.2 Navegação interna

Roteiros extensos devem oferecer:
- visão rápida no início;
- sumário clicável;
- links para seções e cidades-base;
- retorno ao topo ou ao sumário quando útil;
- links relativos para Atlas e documentos relacionados;
- âncoras estáveis e verificadas.

Não criar links para seções inexistentes. Ao renomear títulos ou reorganizar seções, atualizar e testar as âncoras e referências internas.

### 5.3 Capa e apresentação

A apresentação visual é o conjunto de elementos que introduz a viagem: nome editorial, contexto geográfico, resumo, estado, informações rápidas e composição visual. A galeria de abertura é um componente específico desse conjunto — não é sinônimo da apresentação inteira. As fichas de atrações, gastronomia e estabelecimentos pertencem ao conteúdo editorial posterior, não à capa.

A capa deve conter:
- nome editorial da viagem;
- composição visual representativa, com galeria quando houver imagens suficientes e validadas;
- região e países confirmados;
- resumo conciso;
- estado do planejamento;
- informações rápidas relevantes e validadas.

O ID não deve aparecer como elemento visual de destaque. A capa não deve transformar sugestões em decisões confirmadas.

## 6. Componentes editoriais reutilizáveis

Os componentes abaixo são padrões de apresentação. Podem ser implementados com Markdown, HTML/CSS compatível com o site ou componentes já adotados no projeto. Não criar um framework novo se a estrutura existente resolver o problema.

### 6.1 Capa editorial

Apresenta nome, imagem, contexto geográfico, resumo e estado do planejamento. Deve ter boa leitura em telas pequenas e não depender de texto sobre imagem com contraste insuficiente.

### 6.2 Ficha-resumo da viagem

Apresenta informações essenciais:
- países e cidades incluídos;
- origem e retorno;
- duração total porta a porta, quando calculada;
- período recomendado ou ainda não definido;
- estado e principais pendências.

Diferenciar duração total da viagem, noites de hospedagem e dias de deslocamento. Não misturar essas unidades.

### 6.3 Ficha de cidade-base

Apresenta:
- nome da cidade e país;
- função da cidade na rota;
- número de noites;
- experiências principais;
- atrações locais;
- bate-voltas associados;
- mapa ou referência geográfica, quando útil.

Não transformar destinos visitados em bate-volta em cidades-base, nem o contrário.

### 6.4 Ficha de experiência ou atração

Usar a ficha definida no Padrão Visual Compartilhado e na Skill de Atrações. A ordem é fixa: cabeçalho com nome e prioridade; fotografia protagonista e crédito; descrição e chamada “O essencial” em largura integral; quatro indicadores equivalentes (duração estimada, esforço físico, quando visitar e ingresso); detalhamento em cards próprios, cada um ocupando 100% da largura e uma linha inteira também em desktop. Os indicadores usam ícones contextuais Lucide de 24 × 24 px alinhados à direita na linha do rótulo, em espaço separado do texto. Os quatro indicadores compartilham o mesmo tratamento visual. Não usar ícones improvisados ou ambíguos. Se dados não estiverem confirmados, exibir “A confirmar”/“A reconfirmar” com nota, sem preencher lacunas por inferência não identificada. A imagem sempre vem antes da descrição; não usar floats nem limitar a largura do texto introdutório. Quando houver duas ou mais fotografias, apresentar uma imagem protagonista e miniaturas complementares clicáveis (preferencialmente 2–4 no total), com crédito e licença próprios para cada arquivo. Posicionar a galeria entre cabeçalho e descrição; miniaturas ficam ao lado da protagonista em desktop e abaixo em telas estreitas. Uma única imagem permanece sem galeria.

### 6.5 Ficha gastronômica e de estabelecimento

Usar as fichas e critérios da Skill de Gastronomia e do Padrão Visual Compartilhado. Manter pratos e estabelecimentos distintos quando essa distinção for necessária para não sugerir oferta não confirmada.

### 6.6 Quadro de transporte

Apresentar trechos em sequência e permitir comparação de:
- origem e destino;
- modalidade;
- duração porta a porta;
- custo e unidade;
- frequência ou disponibilidade observada;
- conexões e risco operacional;
- conforto e observações;
- fonte e data da consulta.

A pesquisa, avaliação e recomendação modal pertencem à Skill de Planejamento. O quadro não deve ocultar conexões, esperas ou deslocamentos terrestres complementares.

### 6.7 Calendário diário

Cada dia deve indicar:
- número e, quando definido, data;
- cidade-base ou trecho de deslocamento;
- atividades principais;
- refeições ou experiências relevantes;
- transporte necessário;
- observações de reserva, horário ou esforço.

Manter cronologia clara. Não duplicar fichas completas de atrações e restaurantes no calendário: usar referências curtas para os catálogos.

### 6.8 Painel de orçamento

Apresentar valores com moeda, quantidade de pessoas, período de referência e escopo. Separar:
- valores pesquisados;
- estimativas;
- custos confirmados;
- itens ainda sem cotação.

O cálculo e as premissas pertencem à Skill de Planejamento. A apresentação deve deixar claro o que está incluído e evitar totais que misturem moedas ou categorias sem explicação.

### 6.9 Painel de preparação

Agrupar documentos, entrada no país, saúde quando pertinente, segurança, pagamentos, conectividade, reservas, contatos e pendências. Exibir confirmação e necessidade de reconferência junto ao item correspondente.

### 6.10 Painel de decisões e pendências

Separar visualmente:
- decisão aprovada;
- sugestão ainda não aprovada;
- alternativa em comparação;
- informação a confirmar;
- serviço reservado;
- observação pós-viagem.

Não usar o mesmo marcador para estados diferentes. Não marcar uma tarefa como concluída apenas porque foi discutida.

### 6.11 Implementação compartilhada no site

A implementação atual usa componentes simples em Jekyll/Minima, Markdown, HTML, SCSS e JavaScript leve, sem introduzir framework de interface.

- `assets/main.scss` é o ponto de entrada global: importa o tema Minima e concentra identidade, tipografia, espaçamento, fichas, cartões, estados e regras responsivas.
- `experience-card` é a classe compartilhada para fichas de atrações, pratos e estabelecimentos nos roteiros. O conteúdo interno continua em Markdown e os dados práticos/créditos permanecem visíveis.
- A home consome os metadados dos arquivos individuais: `title`, `region`, `countries`, `status`, `season`, `duration_nights`, `cover_image`, `cover_alt`, `cover_credit`, `cover_source`, `cover_license` e `summary`, quando disponíveis.
- A ausência de capa validada produz um fallback neutro; não escolher imagens aleatórias nem completar campos por inferência.
- O número técnico do roteiro não aparece como destaque editorial. Noites de hospedagem são identificadas como noites, nunca como duração porta a porta.
- A busca considera o texto do roteiro, incluindo cidades mencionadas no conteúdo; região e estado são filtros combináveis. A ordenação oferece nome e número de noites.
- `assets/js/trip-catalog.js` aprimora a interação sem esconder os cartões estáticos: se JavaScript estiver indisponível, os links para todos os roteiros continuam acessíveis.
- Os indicadores da home são derivados dos metadados vigentes. Não manter contagens manuais nem duplicar os estados no Atlas.

### 6.12 Galeria de abertura dos roteiros

Quando o roteiro tiver três ou quatro imagens representativas e licenciadas, apresentá-las como uma galeria editorial em mosaico usando o componente compartilhado `.trip-gallery`. A estrutura e o comportamento responsivo devem ser os mesmos em todos os roteiros; variam apenas as imagens, legendas e a identidade do destino. Não criar uma composição diferente por roteiro sem justificativa funcional aprovada.

Cada imagem deve permanecer em elemento próprio (`figure`), com texto alternativo descritivo, legenda curta, crédito do autor, licença e link para a página de origem. A primeira imagem pode receber maior área visual; as demais complementam o conjunto. A composição deve se reorganizar em telas pequenas sem cortes que eliminem o assunto principal. Usar `loading="eager"` na imagem principal quando estiver no primeiro bloco visível e carregamento tardio nas imagens secundárias.

Se houver apenas uma ou duas imagens válidas, não fabricar quantidade: usar uma composição compacta coerente e registrar a ausência das demais. Se não houver imagens validadas, aplicar o fallback neutro definido no Padrão Visual Compartilhado.

As imagens continuam no documento-fonte: a mudança é de estrutura e apresentação, não de descarte de conteúdo. Não substituir a galeria por uma imagem única genérica nem remover créditos para simplificar a marcação.

### 6.13 Hierarquia de títulos em catálogos

Nas seções de atrações e gastronomia, o título principal da seção já informa a categoria. As subdivisões devem usar somente o nome da cidade ou região, sem sufixos repetitivos como “— atrações” ou “— gastronomia e onde experimentar”. O título da cidade/região deve ter destaque próprio; cada atração, prato, bebida ou estabelecimento deve aparecer em nível tipográfico inferior, dentro de sua ficha visual. Manter uma seção separada para restaurantes e estabelecimentos, sem misturar suas fichas às fichas dos pratos.

## 7. Apresentação conforme o estágio do planejamento

A apresentação deve acompanhar o estado real da viagem. Não exigir que todos os roteiros tenham todas as seções preenchidas.

### 7.1 Ideia de viagem

Objetivo editorial: apresentar o destino ou agrupamento que despertou interesse, sem pressupor compromisso ou aprovação.

Priorizar:
- apresentação do destino;
- região e países envolvidos;
- experiências que justificam a viagem;
- possibilidades de agrupamento;
- viabilidade ainda preliminar;
- principais dúvidas em aberto.

Não apresentar calendário diário, orçamento detalhado ou logística como se estivessem definidos quando ainda não foram pesquisados.

### 7.2 Em avaliação

Objetivo editorial: comparar alternativas e tornar visíveis as incertezas.

Priorizar:
- alternativas de rota e cidades-base;
- sazonalidade e janelas possíveis;
- opções de transporte;
- estimativas preliminares;
- vantagens, limitações e pendências.

Identificar hipóteses e estimativas. Não escolher visualmente uma alternativa como definitiva sem decisão registrada.

### 7.3 Em planejamento ou planejada

Objetivo editorial: comunicar uma estrutura de viagem coerente e consultável.

Priorizar:
- sequência de destinos;
- cidades-base e noites;
- mapas;
- atrações e gastronomia selecionadas;
- roteiro diário;
- transportes;
- hospedagem e orçamento;
- documentos e preparação;
- pendências remanescentes.

O estado planejado não significa que os serviços estejam reservados.

### 7.4 Reservada

Objetivo editorial: facilitar a execução da viagem.

Apresentar somente como confirmados os serviços efetivamente contratados. Quando útil, identificar:
- serviço;
- fornecedor;
- datas e horários;
- localizador ou referência, mantendo dados sensíveis fora de páginas públicas;
- condições relevantes;
- situação de pagamento ou cancelamento.

Não publicar dados pessoais, números de documentos, localizadores, códigos de reserva ou informações privadas em páginas públicas do repositório.

Uma viagem pode ter reservas parciais. Distinguir claramente o que está reservado e o que continua pendente.

### 7.5 Concluída

Objetivo editorial: preservar memória e permitir aprendizado.

Priorizar:
- experiências efetivamente realizadas;
- fotografias e registros;
- custos reais;
- alterações em relação ao planejado;
- observações práticas;
- recomendações para viagens futuras.

Diferenciar relato pessoal de informação geral que ainda precise de validação atual.

## 8. Dados e metadados para apresentação

A home e os componentes reutilizáveis dependem de dados estruturados. Os metadados devem ser mantidos no arquivo individual, sempre que representarem características específicas daquela viagem.

### 8.1 Campos conceituais

O conjunto de campos a seguir é uma proposta de contrato de dados para a implementação. A inclusão definitiva deve ser coordenada com a Skill de Planejamento, o Atlas e a arquitetura Jekyll existente.

| Campo | Finalidade | Regra |
|---|---|---|
| `number` | Número técnico da viagem | String com dois dígitos, preservando zeros à esquerda; não destacar visualmente |
| `title` | Nome editorial da viagem | Obrigatório; também alimenta o título nativo da página Jekyll |
| `region` | Macrorregião geográfica principal | Usar vocabulário controlado definido nesta seção |
| `countries` | Países do roteiro | Lista de nomes de países efetivamente incluídos, na ordem geográfica do percurso |
| `status` | Estado da viagem | Fonte oficial no próprio arquivo; usar vocabulário normalizado |
| `season` | Janela principal recomendada | Registrar apenas a janela principal; alternativas permanecem descritas no conteúdo. Omitir quando indefinida |
| `duration_nights` | Total de noites de hospedagem | Não confundir com duração porta a porta |
| `duration_days` | Duração total porta a porta | Inteiro de dias corridos desde a saída até o retorno, incluindo voos e deslocamentos; nunca pode exceder 30 |
| `start_city` | Cidade de início da viagem completa | Considerar o início porta a porta; no padrão atual, Recife. Metadado interno, não exibir inicialmente |
| `end_city` | Cidade de término da viagem completa | Considerar o retorno porta a porta; no padrão atual, Recife. Metadado interno, não exibir inicialmente |
| `cover_image` | Imagem de capa | Somente caminho/URL validado |
| `cover_alt` | Texto alternativo | Descrever a imagem |
| `cover_credit` | Crédito da imagem | Identificar autor ou titular quando conhecido |
| `cover_source` | Origem da imagem | URL ou referência verificável |
| `cover_license` | Licença/condição de uso | Registrar a licença ou condição conhecida; não presumir autorização |
| `summary` | Resumo editorial | Curto, factual e atualizado |

#### Vocabulário e tipos

- `region` usa uma macrorregião principal: `África`, `América Central e Caribe`, `América do Norte`, `América do Sul`, `Ásia`, `Europa`, `Oceania` ou `Multirregional`. A região deve representar a geografia predominante; `countries` identifica os países concretos.
- `countries` é uma lista estruturada de strings, não uma frase separada por vírgulas.
- `status` é uma das chaves definidas na seção 8.2.
- `duration_nights` e `duration_days` são inteiros positivos. O primeiro conta noites de hospedagem; o segundo conta dias corridos porta a porta.
- `start_city` e `end_city` devem ser informados em conjunto e representam os extremos da viagem completa, não a primeira e a última cidade turística. No padrão atual, ambos são Recife.
- `cover_image` exige `cover_alt`, `cover_credit`, `cover_source` e `cover_license`. A URL da imagem e a página de origem devem ser verificáveis.
- `season` representa a janela principal recomendada. Períodos alternativos e suas ressalvas continuam no conteúdo do roteiro.
- Campos opcionais sem valor devem ser omitidos, não preenchidos com estimativas ou textos provisórios.

O parser do repositório mantém `number` e `title` como campos oficiais obrigatórios, aceita os demais campos de forma gradual e valida tipos, valores conhecidos, estado e limite de duração. Durante a migração, normaliza temporariamente `trip_id`/`trip_name` para `number`/`title`; não aceita formatos misturados ou aliases duplicados no mesmo arquivo. Os índices Jekyll leem o formato oficial e o legado até a migração dos roteiros antigos. A escolha evita colisão com `page.name`, que o Jekyll usa para o nome do arquivo, e aproveita `page.title` como título nativo da página. O front matter usa strings entre aspas duplas, inteiros e listas inline.

Os campos não devem ser preenchidos em massa antes de validar a fonte de cada valor e o comportamento do gerador da home.

### 8.2 Vocabulário oficial de estado

O campo `status` de cada arquivo individual é a fonte oficial do estado da viagem. A home lê esse valor e apresenta o rótulo correspondente; o Atlas não mantém uma segunda classificação manual.

| Valor técnico (`status`) | Rótulo apresentado | Significado |
|---|---|---|
| `ideia` | Ideia de viagem | Interesse inicial, sem avaliação estruturada concluída |
| `em_avaliacao` | Em avaliação | Viabilidade, agrupamento, duração e alternativas em análise |
| `em_planejamento` | Em planejamento | Formato principal encaminhado e roteiro em construção |
| `planejada` | Planejada | Estrutura do roteiro definida; não implica contratação de serviços |
| `reservada` | Reservada | Existem serviços efetivamente contratados; reservas parciais devem ser discriminadas |
| `em_andamento` | Em andamento | A viagem foi iniciada e ainda não foi concluída |
| `concluida` | Concluída | A viagem foi realizada |

`cancelada` poderá ser usado como estado excepcional se o projeto passar a acompanhar viagens canceladas. Não confundir cancelamento com conclusão.

A taxonomia é deliberadamente voltada ao ciclo da viagem, não à qualidade ou completude do documento. Uma viagem pode estar `em_planejamento` e ter documentação muito completa; outra pode estar `planejada` e ainda ter lacunas operacionais. O estado não pode ser calculado a partir da pontuação de completude.

A transição dos estados existentes no Atlas para os metadados individuais deve ser gradual. Antes de migrar cada arquivo, interpretar seu estado atual e convertê-lo para o valor mais próximo sem elevar automaticamente o estágio. Em particular, “Em desenvolvimento” deve ser avaliado como `em_planejamento`, enquanto “Em pesquisa” pode corresponder a `em_avaliacao`; casos ambíguos precisam de revisão, não de conversão automática.

### 8.3 Índice de completude documental

A completude documental é um indicador independente do estado da viagem. O repositório já possui um gerador que avalia dez critérios estruturais nos arquivos individuais, atribui um ponto por critério e classifica as faixas como inicial (0–4), parcial (5–7) e avançado (8–10). A home pode reutilizar esse resultado, sem criar uma segunda pontuação ou duplicar a metodologia.

- O indicador mede presença e organização de conteúdo, não qualidade, viabilidade, aprovação, reserva ou prontidão real para viajar.
- Não usar a completude para determinar ou alterar `status`.
- Exibir escala, legenda ou explicação acessível; não apresentar uma pontuação sem contexto.
- Se a pontuação não estiver disponível ou validada, omitir o indicador em vez de estimar.
- Preservar a metodologia técnica no gerador e nos testes do projeto.
- Não criar um campo manual `completeness` no front matter: a pontuação é derivada do conteúdo e deve continuar sendo calculada pelo gerador.

### 8.4 Campos ausentes e inconsistências

- Campo ausente não deve ser substituído por inferência.
- Campo opcional vazio não deve gerar rótulo vazio, espaço reservado ou texto artificial.
- Se `title` estiver ausente, interromper a publicação do cartão e sinalizar erro de metadados.
- Se o estado não for reconhecido, apresentar aviso de validação e não atribuir silenciosamente um estado.
- Se a imagem não estiver validada, usar fallback neutro.
- Se países, resumo, duração ou época divergirem do documento, corrigir a fonte principal antes de atualizar a apresentação.
- Não armazenar no Atlas uma segunda cópia de metadados operacionais ou do estado que pertencem ao arquivo individual.
- `start_city` e `end_city` são inicialmente campos internos para consistência e validação. Não os exibir nos cartões, na capa ou na home até decisão explícita em contrário.
- `duration_nights` representa noites de hospedagem; `duration_days` representa duração porta a porta. Não derivar um campo do outro.

## 9. Mapas, imagens e integração visual

Aplicar integralmente o Padrão Visual Compartilhado.

Responsabilidades desta Skill:
- definir onde mapas e imagens ajudam a compreender o percurso;
- garantir que a abertura e a navegação tenham espaço visual apropriado;
- posicionar mapas junto às regiões ou grupos de destinos correspondentes;
- evitar repetição desnecessária de imagens e fichas;
- manter coerência entre home, capa e documentos individuais.

Responsabilidades que permanecem fora desta Skill:
- pesquisa e validação de imagens;
- licença, autoria e crédito;
- seleção factual de imagens de atrações, pratos e estabelecimentos;
- conteúdo das fichas especializadas;
- pesquisa geográfica e logística que fundamenta mapas e rotas.

Mapas devem representar os destinos efetivamente incluídos. Não usar mapa decorativo que sugira uma rota inexistente ou omita deslocamentos importantes.

## 10. Responsividade e acessibilidade

### 10.1 Responsividade

- No desktop, usar grades e composições editoriais com largura de leitura controlada.
- Em telas médias, reduzir colunas e preservar a hierarquia.
- Em celulares, priorizar uma coluna, controles compactos e leitura vertical.
- Evitar tabelas que exijam rolagem horizontal sem necessidade; quando inevitável, oferecer identificação clara das colunas e alternativa de leitura.
- Imagens devem manter proporções adequadas sem cortes que eliminem o elemento principal.
- Menus e filtros devem ser utilizáveis por toque e teclado.

### 10.2 Acessibilidade

- Usar estrutura semântica de títulos em ordem lógica.
- Garantir contraste de texto, links, controles e estados.
- Não transmitir estado, prioridade ou confirmação apenas por cor.
- Fornecer texto alternativo para imagens informativas; imagens decorativas devem ser ignoradas por leitores de tela.
- Garantir foco de teclado visível e ordem de navegação previsível.
- Usar rótulos descritivos em links e controles.
- Não depender exclusivamente de hover.
- Respeitar preferências de movimento reduzido quando houver animações.
- Manter o conteúdo essencial disponível sem JavaScript.

## 11. Implementação e manutenção

### 11.1 Princípios técnicos

- Priorizar Jekyll, Liquid, Markdown, HTML e CSS já utilizados pelo projeto.
- Usar JavaScript leve e progressivo para busca, filtros e ordenação.
- Evitar dependências pesadas ou frameworks sem necessidade demonstrada.
- Gerar cartões e indicadores a partir de dados do repositório, não de listas paralelas mantidas manualmente.
- Manter URLs relativas ou rotas compatíveis com o `baseurl` do GitHub Pages.
- Preservar funcionamento em ambiente local e no GitHub Pages.
- Não inserir tokens, credenciais, dados privados ou localizadores de reservas em arquivos públicos.

### 11.2 Processo de alteração

Antes de implementar ou alterar:
1. Consultar a versão mais recente da `main`.
2. Ler os arquivos e componentes relevantes.
3. Identificar a fonte principal dos dados.
4. Registrar quais documentos serão afetados.
5. Criar branch própria a partir da `main`.
6. Implementar sem gravar diretamente na `main`.
7. Executar validações e revisar o resultado.
8. Abrir Pull Request com escopo e critérios de validação explícitos.
9. Após a integração, verificar a versão resultante e os links afetados.

Mudanças estruturais de agrupamento, estados ou organização documental devem seguir as regras de aprovação da Skill de Planejamento. Esta Skill não autoriza alterações de conteúdo por conveniência visual.


### 11.3 Separação entre fonte de planejamento e página pública

O arquivo Markdown individual é a fonte única e conserva o planejamento completo. A página do GitHub Pages publica somente os trechos explicitamente delimitados por `<!-- PUBLIC:START -->` e `<!-- PUBLIC:END -->` quando o front matter define `publication: "marked"`. O padrão é **não publicar**: conteúdo fora desses delimitadores permanece apenas na fonte do roteiro e não é enviado ao Jekyll.

- O script `scripts/prepare_public_content.py` roda no workflow antes do Jekyll e filtra o conteúdo no workspace efêmero do build; não altera nem grava a versão-fonte no Git.
- O conteúdo fora dos blocos públicos não entra no Markdown que o Jekyll recebe e, portanto, não aparece no HTML gerado.
- Arquivos sem `publication: "marked"` permanecem inalterados durante a migração gradual; portanto, continuam sujeitos ao comportamento de publicação anterior e precisam ser avaliados antes de ativar a filtragem neles.
- O front matter é preservado para manter título, permalink, layout e metadados do Jekyll; somente o corpo é reconstruído com os blocos públicos, na ordem em que aparecem.
- Os marcadores devem ocupar uma linha própria. O bloco pode conter Markdown, HTML e componentes de apresentação, mas não pode conter outro marcador nem ser aninhado.
- Cada página publicada deve ser autossuficiente: incluir título/contexto necessários, fontes e créditos visíveis, sem depender de notas internas removidas.
- Sumário, âncoras e links devem ser conferidos depois da filtragem; não criar links para seções que ficaram fora dos blocos públicos.
- A revisão do artefato deve procurar termos internos conhecidos e confirmar que eles não aparecem no HTML publicado. O sucesso do build, sozinho, não comprova a seleção editorial correta.
- Arquivos marcados devem conter ao menos um bloco público, delimitadores balanceados e sem aninhamento; falhas interrompem o build (fail closed).
- O script não é idempotente: ele opera sobre checkout limpo do workflow e não deve ser executado duas vezes no mesmo workspace já filtrado.
- **Limite de privacidade:** em repositório público, o Markdown-fonte completo continua acessível pelo GitHub, por clones, branches e histórico. Essa técnica controla somente o conteúdo do site Pages; não protege segredos, não torna arquivos privados e não remove versões anteriores. Dados pessoais, documentos, dados de saúde, localizadores de reservas, informações de contato privadas e credenciais nunca devem ser armazenados no repositório público. Para conteúdo que precise ser realmente confidencial, usar armazenamento privado apropriado, fora deste repositório.

O piloto de **separação durante o build** é `trips/05_egito.md`. Isso é distinto do piloto de identidade visual anteriormente definido para Adriático e Bálcãs Ocidentais. A ampliação para outros roteiros exige marcar seus blocos e revisar a seleção pública individualmente; não aplicar uma regra genérica que oculte ou publique seções sem avaliação editorial.

## 12. Controle de qualidade

Antes de considerar uma página ou roteiro pronto, verificar:

### Conteúdo e hierarquia
- [ ] O nome da viagem ou destino é o principal elemento de identidade.
- [ ] O ID técnico não está em destaque visual.
- [ ] A região, os países e o resumo correspondem ao roteiro vigente.
- [ ] O estágio do planejamento está representado corretamente.
- [ ] Sugestões, estimativas e confirmações estão claramente diferenciadas.
- [ ] Campos ausentes não foram inventados nem preenchidos artificialmente.

### Navegação e dados
- [ ] Home e documentos individuais utilizam a fonte principal correta.
- [ ] Busca e filtros combinam corretamente.
- [ ] Todos os links internos e âncoras funcionam.
- [ ] Indicadores e estados são derivados dos metadados dos arquivos individuais.
- [ ] A completude documental aparece separada do estado da viagem, com metodologia explicada.
- [ ] Busca e filtros mostram quantidade de resultados, estado vazio e ação para limpar filtros.
- [ ] O conteúdo essencial continua disponível sem JavaScript.

### Apresentação e acessibilidade
- [ ] A composição é consistente com o Padrão Visual Compartilhado.
- [ ] Imagens e mapas são pertinentes e validados segundo a política aplicável.
- [ ] Títulos, textos, tabelas e cartões são legíveis em desktop e celular.
- [ ] Contraste, textos alternativos, foco e navegação por teclado foram verificados.
- [ ] Não há excesso de elementos decorativos ou repetição de conteúdo.

### Segurança e manutenção
- [ ] A seleção pública foi revisada no HTML gerado; conteúdo interno conhecido não aparece no artefato.
- [ ] Sumário, âncoras e links não apontam para seções excluídas.
- [ ] Nenhum dado pessoal ou de reserva foi exposto na fonte pública do GitHub nem na página publicada.
- [ ] A implementação funciona com o `baseurl` do GitHub Pages.
- [ ] A alteração foi feita em branch e submetida por Pull Request.
- [ ] O resultado foi conferido após a gravação.

## 13. Aplicação inicial e expansão

A aplicação desta Skill deve ocorrer de forma gradual.

### 13.1 Piloto visual

O roteiro **Adriático e Bálcãs Ocidentais** permanece como piloto de identidade visual e arquitetura editorial por reunir múltiplos países, cidades-base, deslocamentos, mapas, atrações, gastronomia e conteúdo em estágio avançado.

O roteiro **Egito** é o piloto técnico separado para publicação seletiva durante o build. A validação desse mecanismo não substitui a revisão visual do piloto Adriático.

O piloto deve validar:
- capa editorial sem destaque para o ID;
- hierarquia e ficha-resumo;
- navegação interna;
- integração de mapas;
- apresentação de cidades-base e bate-voltas;
- integração de atrações e gastronomia sem duplicação;
- quadros logísticos e orçamento;
- legibilidade em desktop e celular.

O piloto não autoriza alterar decisões de rota, noites, agrupamentos ou conteúdo substantivo. Correções editoriais devem preservar o conteúdo válido.

### 13.2 Expansão

Após revisão e aprovação do piloto:
1. ajustar a Skill com os aprendizados;
2. estabilizar os componentes reutilizáveis;
3. aplicar o padrão aos demais roteiros por etapas;
4. tratar documentos conforme sua maturidade, sem exigir conteúdo que ainda não foi pesquisado;
5. verificar consistência entre home e arquivos individuais; revisar separadamente a função residual do Atlas.

Não aplicar uma migração em massa de metadados antes de validar o contrato de dados, o gerador da home e os estados atuais dos roteiros.

- **1.8 — 14/12/2026:** detalhada a composição editorial das fichas de atrações, com fotografia protagonista, indicadores rápidos e blocos escaneáveis de conteúdo e planejamento.

## 14. Histórico de versões

- **1.0 — 14/12/2026:** criação da Skill; definida a direção híbrida editorial com navegação funcional; estabelecida a hierarquia visual com nome da viagem como protagonista e ID como identificador técnico; definidos arquitetura da home, componentes editoriais, apresentação por estágio, metadados conceituais, responsividade, acessibilidade, processo de manutenção e piloto Adriático e Bálcãs Ocidentais.
- **1.1 — 14/12/2026:** definida a alternativa B, com metadados individuais como fonte oficial dos estados e da apresentação; revisada a função da home como principal interface de descoberta; estabelecida nova taxonomia de estados; separadas apresentação editorial e metodologia de planejamento; preservados os quatro blocos dos roteiros; incluídos `start_city`, `end_city`, `duration_days` e metadados de crédito/licença de capa; definido o índice de completude como indicador independente do estado; acrescentados requisitos de contagem, estado vazio e limpeza de filtros.
- **1.2 — 14/12/2026:** validado o contrato de metadados com o roteiro 14; definidos vocabulário de macrorregiões, tipos e semântica dos campos; estabelecida compatibilidade gradual com roteiros ainda sem metadados; ajustado o parser e acrescentados testes de validação; confirmada a reutilização do gerador atual de completude, sem campo manual duplicado.
- **1.3 — 14/12/2026:** simplificados os campos oficiais de identificação para `number`/`title`, evitando colisão com variáveis nativas do Jekyll; alinhados parser, testes, roteiro-piloto e índices; incluída compatibilidade temporária com os nomes antigos durante a migração.
- **1.4 — 14/12/2026:** implementada a home editorial com indicadores derivados, cartões, busca por conteúdo/cidade, filtros combináveis e ordenação; documentados os componentes SCSS compartilhados e o fallback sem JavaScript.
- **2.0 — 14/12/2026:** incorporada a regra editorial de galeria protagonista + miniaturas clicáveis, com créditos individuais e adaptação responsiva.
- **1.9 — 14/12/2026:** alinhada a ficha de atração ao novo padrão compartilhado: imagem antes da descrição integral, indicadores uniformes com ícones Lucide contextuais de 24 px e cards de detalhamento em largura total/coluna única; definidos estados explícitos para dados não confirmados.
- **1.5 — 14/12/2026:** formalizada a publicação seletiva durante o build, com conteúdo interno como padrão, delimitadores públicos explícitos, preservação da fonte Markdown, migração gradual, validação do HTML gerado e limites de privacidade do repositório público; diferenciados o piloto visual Adriático e o piloto técnico Egito.

---

**Princípio central:** a apresentação deve tornar o planejamento mais claro, atraente e fácil de navegar sem alterar o significado dos dados, esconder incertezas ou duplicar as fontes oficiais de informação.
