---
layout: page
title: "Skill — Apresentação Editorial de Roteiros"
permalink: /metodo/apresentacao-editorial/
---

# Skill — Apresentação Editorial de Roteiros

**Versão:** 5.21
**Projeto:** Planejador de Viagens  
**Escopo:** experiência de leitura e apresentação das páginas públicas dos roteiros individuais no GitHub Pages.

> Esta Skill rege a publicação visual. Ela não define a estrutura documental do planejamento nem substitui as Skills de pesquisa. Em caso de conflito entre a organização do Markdown-fonte e a apresentação publicada, prevalecem as regras desta Skill para o site.

## 1. Princípio arquitetural: conteúdo e apresentação separados

O projeto mantém duas camadas com responsabilidades diferentes:

| Camada | Tecnologia | Responsabilidade |
|---|---|---|
| Fonte de planejamento | Markdown em `trips/*.md` | Pesquisa, decisões, alternativas, pendências, custos, fontes, histórico e conteúdo integral |
| Publicação editorial | Jekyll, Liquid, HTML, CSS e JavaScript | Hierarquia visual, composição, navegação, componentes, mapas e experiência responsiva |

O Markdown é a fonte oficial dos fatos e decisões da viagem. A publicação não deve copiar manualmente informações que já estejam estruturadas no arquivo-fonte.

O HTML/CSS não deve determinar como o planejamento é escrito. Da mesma forma, a ordem dos títulos, listas, tabelas ou blocos do Markdown não obriga a página publicada a repetir a mesma organização visual.

### 1.1 Fonte única e transformação

- Cada roteiro mantém um único documento de planejamento em Markdown.
- Metadados editoriais necessários à publicação podem ser estruturados no front matter, desde que sejam dados específicos da viagem e não uma segunda versão do planejamento.
- O layout Jekyll e os includes compartilhados transformam esses dados em componentes HTML.
- O conteúdo selecionado para publicação continua sendo delimitado explicitamente pelos marcadores `PUBLIC:START` e `PUBLIC:END`, até que uma etapa futura substitua esse mecanismo por uma seleção estruturada equivalente.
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

### 1.3 Fichas de atrações: conteúdo Markdown e estrutura HTML híbrida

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

### 1.5 Tabelas editoriais de ingressos e custos de visita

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


### 3.3 Títulos dos cards de transporte

- Na seção transversal “Transportes”, os grupos “Voos internacionais”, “Deslocamentos entre cidades-base” e “Excursão e deslocamento especial” são títulos H4.
- Cada card de trecho de transporte é subordinado ao respectivo grupo e, portanto, usa H5. Não usar H4 dentro desses cards.
- A validação do DOM deve confirmar que cada card tem exatamente um título H5 e não introduz heading de nível superior ao grupo.
- O resumo visual da rota, quando composto apenas por paradas e conectores, não deve criar headings artificiais.

## 2. Hierarquia editorial da página individual

A página publicada deve apresentar primeiro a viagem como experiência e depois as informações práticas. A ordem visual não precisa reproduzir a sequência metodológica do planejamento.

Ordem recomendada:

1. Abertura editorial: título, resumo e galeria.
2. Painel de informações essenciais.
3. Mapa incorporado e apresentação das cidades-base.
4. Conteúdo da viagem organizado por assunto.
5. Informações operacionais, fontes e avisos necessários à execução.

Não exibir o identificador numérico da viagem como parte do título ou da abertura. O identificador permanece nos metadados, nomes de arquivos e mecanismos internos.

### 2.1 Título e resumo

- O título visível deve identificar o destino de forma direta, sem prefixos como “Viagem 5”. Quando o destino for suficiente, usar apenas seu nome como título principal (por exemplo, “Egito”).
- O subtítulo deve aparecer em linha própria e complementar o título com uma frase curta que comunique o eixo/experiência da viagem (por exemplo, “Entre as pirâmides e o Vale do Nilo”).
- Título e subtítulo devem ter estilos tipográficos claramente diferentes para estabelecer hierarquia sem competição: o título é o foco dominante, em fonte serifada e corpo significativamente maior; o subtítulo usa fonte sem serifa, corpo menor, peso médio e cor mais suave. O subtítulo não deve se aproximar do título em tamanho, peso ou contraste.
- Não fundir título e subtítulo em uma única frase ou campo visual. O título identifica o destino; o subtítulo apresenta o conceito da viagem. O resumo descritivo, quando houver, fica em terceiro nível, menor e mais discreto que o subtítulo.
- O resumo descritivo, quando necessário, permanece como um terceiro nível, em corpo menor, explicando percurso e caráter da viagem sem repetir literalmente o subtítulo.
- O resumo deve refletir a rota vigente e distinguir claramente extensões opcionais de etapas principais. Não inventar decisões, destinos, atrações ou experiências.
- Região, países e estado podem aparecer como metadados discretos, sem competir com o título.
- O estado deve ser explícito em um único selo independente. Aplicar ao próprio selo o tratamento visual destacado do antigo contêiner “Status do roteiro” (fundo azul-claro, borda fina, borda esquerda de destaque e cantos arredondados). O texto “Status do roteiro” e o valor devem ficar juntos no mesmo elemento; não aninhar uma tag em outro contêiner nem duplicar o rótulo. Pesquisa ou planejamento não pode parecer reserva confirmada.

### 2.2 Galeria de abertura

- Integrar as imagens à abertura, sem criar uma seção redundante chamada “Apresentação visual”.
- Cada imagem deve ter texto alternativo descritivo, legenda útil e crédito/licença com link para a origem.
- Preferir uma imagem protagonista e imagens complementares, em composição responsiva.
- Não repetir imagem apenas para preencher espaços.
- A galeria deve ser gerada pelo layout a partir de dados estruturados; não inserir estruturas HTML completas de galeria no Markdown.
- Se não houver imagens validadas, omitir a galeria ou usar fallback neutro, sem fotografia genérica enganosa.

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
- O mapa não deve ser apenas um link externo nem uma imagem estática quando houver suporte técnico para mapa interativo.
- Mostrar as cidades-base efetivas e a sequência geográfica da rota.
- Diferenciar bases principais, retornos operacionais e extensões opcionais.
- Não representar bate-voltas ou excursões como cidades-base.
- Associar o mapa a uma apresentação textual das bases, incluindo noites e função de cada uma quando esses dados estiverem definidos.
- Se o mapa interativo não carregar, manter uma alternativa textual legível com a sequência e as cidades.
- Não desenhar uma rota como confirmada quando o transporte ou o trecho ainda estiver em avaliação.

## 3. Organização do conteúdo publicado

### 3.0 Arquitetura editorial centrada nas cidades-base

A unidade principal de organização do conteúdo de uma viagem é a **cidade-base**, e não o tipo de conteúdo. A página deve permitir que o leitor compreenda e consulte cada etapa da viagem sem precisar alternar repetidamente entre blocos globais de atrações, gastronomia, hospedagem e excursões.

#### Regra estrutural

- Cada cidade com pernoite e função efetiva de base recebe uma seção principal própria.
- Reunir dentro dessa seção o conteúdo específico daquela cidade, sem duplicá-lo em seções temáticas globais.
- O cabeçalho de cidade-base funciona como abertura do capítulo e já apresenta nome, noites, perfil/função no percurso e transporte de chegada quando disponível. Não criar uma seção textual redundante chamada “Papel da cidade-base e permanência”.
- A sequência padrão das seções locais é:
  1. **Atrações:** bloco de maior destaque editorial, com fichas completas, prioridades, duração, acesso, custos, cuidados e fontes.
  2. **Bate-voltas e excursões:** destinos vinculados à base, com logística porta a porta, duração, transporte, esforço, custos e impacto no calendário.
  3. **Gastronomia:** pratos, ingredientes e experiências culinárias em apresentação mais compacta que as atrações. **Restaurantes** fica como subseção de Gastronomia, com estabelecimentos específicos e informações práticas para consulta rápida, como localização, horário, faixa de preço, pagamento e fontes.
  4. **Bairros e hospedagem:** leitura territorial, áreas candidatas, critérios de seleção e propriedades pesquisadas. Distinguir claramente referências, opções dentro dos critérios, pendências, escolhas e reservas.
  5. **Transporte local (condicional):** circulação dentro da cidade e conexões locais/urbanas. Incluir somente quando houver informação operacional relevante; se não houver conteúdo útil, omitir a subseção inteira, sem título vazio ou placeholder. Não duplicar aqui o transporte entre cidades, que permanece no conteúdo transversal.
- A função da cidade e a permanência devem ser comunicadas no cabeçalho de capítulo, sem repetir integralmente o painel global da viagem. Informações adicionais só permanecem quando acrescentam contexto ou decisão operacional.
- A ordem padrão pode ser ajustada quando uma particularidade logística justificar, mas qualquer exceção deve ser intencional, explicada e consistente.

#### Cidade-base, pernoite e excursão

- **Cidade-base:** localidade com pernoite e função de apoio a visitas locais ou deslocamentos próximos. Tem seção principal própria.
- **Destino com pernoite independente:** recebe seção principal própria mesmo quando tiver apenas uma noite ou função de conexão relevante.
- **Bate-volta:** destino visitado sem pernoite, apresentado dentro da seção da cidade-base de origem. Deve identificar claramente a base e os tempos de ida e volta.
- **Excursão longa ou especial:** permanece subordinada à cidade-base quando a operação parte e retorna a ela, mas recebe destaque/ficha própria quando afetar descanso, segurança, contratação ou calendário.
- **Parada de passagem:** localidade visitada como parte de um deslocamento entre bases não deve ser promovida artificialmente a cidade-base. Apresentar junto ao trecho de transporte correspondente.
- **Cruzeiros e percursos com múltiplas paradas:** organizar pelo encadeamento real do deslocamento, sem forçar a estrutura de cidade-base quando ela não representar a experiência.
- Aplicar o limite de planejamento do projeto para bate-voltas: até 3 horas de deslocamento por sentido. Acima disso, avaliar pernoite, mudança de base ou alternativa; não classificar automaticamente como bate-volta confortável.
- Agrupamentos regionais podem ser usados dentro da cidade quando forem geograficamente úteis, mas nunca devem ocultar a localidade a que uma atração pertence. O nome da cidade/região deve ser inequívoco.

#### Conteúdo transversal da viagem

Manter fora das seções de cidade o conteúdo que se aplica ao percurso inteiro ou a várias bases:
- visão geral da rota, mapa geral e sequência das cidades-base;
- transportes intermunicipais/internacionais e conexões entre bases;
- calendário consolidado e orçamento geral;
- comparação consolidada de ingressos e custos quando os itens forem comparáveis entre cidades;
- vistos, documentos, seguro, saúde, segurança geral e preparação;
- contatos de emergência gerais e fontes transversais.

Informações operacionais específicas — por exemplo, transporte urbano, cuidados locais, custos de uma atração ou restaurantes de uma cidade — pertencem à seção da cidade correspondente. A subseção Transporte local é condicional: sua ausência é preferível a uma seção vazia ou a conteúdo genérico. Evitar cópias integrais: quando uma informação global precisar ser contextualizada localmente, usar referência ou resumo sem criar fontes de verdade concorrentes.

#### Hierarquia visual e semântica

- A cidade-base é o nível principal de navegação abaixo do título da viagem.
- Atrações devem receber o maior destaque dentro de cada cidade.
- Bate-voltas aparecem logo após Atrações, com identificação clara da base de origem, e não competem visualmente com as atrações locais.
- Gastronomia deve ser visualmente mais compacta; Restaurantes é uma subseção de Gastronomia e prioriza consulta rápida.
- Bairros/hospedagem devem facilitar comparação territorial e logística, sem aparência de seleção ou reserva quando ainda forem apenas candidatos.
- Transporte local encerra o conteúdo específico da cidade somente quando houver conteúdo relevante; cidades sem informação útil não exibem essa subseção. Deslocamentos entre cidades permanecem na seção transversal de transportes.
- A hierarquia dos títulos HTML deve refletir a estrutura: página/viagem → cidade-base → subseções locais → títulos de fichas e detalhamentos. Não fixar níveis de heading dentro de componentes sem considerar o contexto em que são usados.
- Usar `<section>` para grupos temáticos com título próprio. Não criar seções para parágrafos isolados, nem usar `<article>` apenas por conveniência visual. A escolha entre `article` e `div` depende de a unidade ser editorialmente autônoma.
- A navegação/índice deve refletir as cidades-base e, quando útil, suas subseções; não deve continuar apresentando apenas uma lista de categorias globais que fragmenta a consulta.

#### Lacunas e estados de pesquisa

- A estrutura pode indicar subseções relevantes ainda não desenvolvidas com rótulos explícitos como “A pesquisar” ou “Pendente”, desde que isso ajude a compreender o escopo. Não preencher lacunas com conteúdo genérico.
- Não inventar bairros, hotéis, restaurantes, preços, horários, avaliações, fontes ou recomendações.
- Diferenciar “não pesquisado”, “em pesquisa”, “referência”, “opção avaliada”, “recomendado”, “selecionado” e “reservado”, conforme o estado real do planejamento.
- Não converter sugestão em decisão, nem opção em reserva.
- A ausência de dados pode justificar a omissão temporária de uma subseção quando sua exibição não acrescentar clareza; a decisão deve ser consistente e não esconder uma pendência importante.

#### Preservação na migração

- A reorganização é editorial: não altera rota, duração, noites, transporte, orçamento ou decisão de viagem.
- Preservar conteúdo textual, IDs/âncoras úteis, links, fontes, datas de consulta, créditos, licenças, alertas, estimativas e estados de confirmação.
- Antes de mover conteúdo, mapear cada bloco para cidade-base, bate-volta, deslocamento ou conteúdo transversal. Não descartar conteúdo apenas porque não se encaixa na sequência padrão.
- Atualizar sumário, âncoras, mapas e referências cruzadas quando a mudança de posição exigir; verificar links internos após a migração.
- O Egito é o piloto inicial desta arquitetura. Não replicar nos demais roteiros até revisão e aprovação do piloto.
- A validação semântica deve ser feita no HTML efetivamente gerado pelo Jekyll, incluindo a árvore DOM após o processamento de Markdown/Liquid. A inspeção do arquivo Markdown, isoladamente, não comprova a estrutura final.


A publicação deve ser objetiva, editorial e navegável. O leitor não deve precisar compreender a metodologia interna para aproveitar o roteiro.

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
- CSS define escala, família tipográfica, peso, cor e espaçamento; HTML define a hierarquia.
- Não aplicar caixa alta, serifas ou cor de destaque a todos os títulos de mesmo nível automaticamente. A função editorial e o contexto determinam o tratamento visual.
- A hierarquia semântica deve ser validada no HTML/DOM gerado, não apenas pela aparência do Markdown ou pelo tamanho visual dos títulos.
- A migração da hierarquia existente será gradual, começando pelo Egito. Não alterar fatos nem conteúdo-fonte apenas para ajustar a aparência; corrigir a transformação ou o componente responsável.

### 3.1.2 Sistema tipográfico e consistência visual

- **Tipografia editorial:** serifas (atualmente Georgia/Times) para títulos de destino e títulos de cards quando reforçarem o caráter editorial.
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
- Apresentar primeiro uma região recomendada, quando houver evidência suficiente, e depois alternativas realmente distintas.
- Cada região deve ter nome, classificação textual, acesso/posição no roteiro, conveniência cotidiana e compromissos/cuidados. Omitir campos sem evidência.
- Usar iconografia funcional e acompanhada de rótulos textuais: localização, transporte, caminhabilidade/conveniência e compromissos. Ícones nunca substituem texto nem são o único indicador de estado.
- Estados territoriais permitidos: recomendada, alternativa, alternativa condicional, experiência/visita e não recomendada como base. Não confundir “não recomendada como base” com destino descartado.
- Destacar visualmente apenas a recomendação principal com reforço discreto e inequívoco (por exemplo, borda lateral mais espessa e fundo levemente diferenciado). Não depender apenas de mudança sutil de cor; alternativas permanecem neutras e comparáveis, sem sombras ou decoração excessiva.
- Não usar nota, ranking ou selo de segurança absoluta. Explicitar micro-localização, limites e trade-offs.

**Propriedades — componente `trip/stay-card.html`**
- Separar dois eixos independentes: **prioridade editorial** (prioridade de pesquisa, alternativa, referência de mercado, não elegível) e **estado de validação** (cotação observada, unidade por validar, pendente, elegível, não selecionada, reservada).
- A prioridade editorial não confirma elegibilidade, seleção ou reserva. “Reservada” só pode aparecer após confirmação expressa de reserva efetiva.
- Cada card apresenta nome, região/micro-localização, adequação ao roteiro, preço e datas, quarto/privacidade, condições/pendências e fonte direta.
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
3. Propriedades: prioridade de pesquisa e alternativas/referências.
4. Leitura comparativa e pendências, sem transformar candidatos em escolhas.

**Inventário inicial do repositório**

| Recurso | Situação atual | Diretriz para esta rodada |
|---|---|---|
| Layout trip | `_layouts/trip.html` concentra abertura, indicadores, mapa geral, cidades-base, conectores e conteúdo | Manter como composição da página; avaliar extração somente quando um bloco tiver contrato próprio e uso independente |
| Card de atração | `_includes/trip/experience-card.html` | Preservar como família especializada; revisar nível semântico do título e slots HTML na etapa de atrações |
| Card gastronômico | `_includes/trip/food-card.html` | Preservar como família especializada; revisar escaping, links e conteúdo rico na etapa de gastronomia |
| Linha do tempo | `_includes/trip/daily-timeline.html` | Manter como componente de coleção; não duplicar calendário em outra marcação |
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
- Para pratos e bebidas, usar cabeçalho com nome e classificação, uma fotografia protagonista, frase curta de contexto, indicadores compactos e blocos de composição/como pedir/onde experimentar.
- Para estabelecimentos, usar o include independente `trip/restaurant-card.html`, com cabeçalho próprio, estado da evidência de menu, fotografia do próprio local quando licenciada, descrição e informações práticas. Pratos/bebidas usam exclusivamente `trip/food-card.html`; não compartilhar árvore DOM, classes estruturais ou condicionais entre os dois componentes.
- Os quatro indicadores decisórios dos restaurantes são **especialidade/menu**, **localização**, **funcionamento** e **faixa de preço**, nesta ordem. Omitir apenas o indicador para o qual não exista informação sustentada; não substituir lacunas por suposições.
- Localização no indicador significa bairro/região e conveniência em relação ao roteiro. Endereço completo, telefone, canais oficiais e link de navegação pertencem à subseção própria “Endereço e contato”, evitando duplicidade.
- Funcionamento deve informar dias e horários quando publicados; divergências ou ausência de confirmação devem ser explicitadas (“Horário divergente”, “Não confirmado” ou “Não encontrado”). Não esconder alertas operacionais decisórios apenas no conteúdo expansível.
- Faixa de preço é uma classificação comparativa, não exige valor exato: usar escala local de `---
layout: page
title: "Skill — Apresentação Editorial de Roteiros"
permalink: /metodo/apresentacao-editorial/
---

# Skill — Apresentação Editorial de Roteiros

**Versão:** 5.21
**Projeto:** Planejador de Viagens  
**Escopo:** experiência de leitura e apresentação das páginas públicas dos roteiros individuais no GitHub Pages.

> Esta Skill rege a publicação visual. Ela não define a estrutura documental do planejamento nem substitui as Skills de pesquisa. Em caso de conflito entre a organização do Markdown-fonte e a apresentação publicada, prevalecem as regras desta Skill para o site.

## 1. Princípio arquitetural: conteúdo e apresentação separados

O projeto mantém duas camadas com responsabilidades diferentes:

| Camada | Tecnologia | Responsabilidade |
|---|---|---|
| Fonte de planejamento | Markdown em `trips/*.md` | Pesquisa, decisões, alternativas, pendências, custos, fontes, histórico e conteúdo integral |
| Publicação editorial | Jekyll, Liquid, HTML, CSS e JavaScript | Hierarquia visual, composição, navegação, componentes, mapas e experiência responsiva |

O Markdown é a fonte oficial dos fatos e decisões da viagem. A publicação não deve copiar manualmente informações que já estejam estruturadas no arquivo-fonte.

O HTML/CSS não deve determinar como o planejamento é escrito. Da mesma forma, a ordem dos títulos, listas, tabelas ou blocos do Markdown não obriga a página publicada a repetir a mesma organização visual.

### 1.1 Fonte única e transformação

- Cada roteiro mantém um único documento de planejamento em Markdown.
- Metadados editoriais necessários à publicação podem ser estruturados no front matter, desde que sejam dados específicos da viagem e não uma segunda versão do planejamento.
- O layout Jekyll e os includes compartilhados transformam esses dados em componentes HTML.
- O conteúdo selecionado para publicação continua sendo delimitado explicitamente pelos marcadores `PUBLIC:START` e `PUBLIC:END`, até que uma etapa futura substitua esse mecanismo por uma seleção estruturada equivalente.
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

### 1.3 Fichas de atrações: conteúdo Markdown e estrutura HTML híbrida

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

### 1.5 Tabelas editoriais de ingressos e custos de visita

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


### 3.3 Títulos dos cards de transporte

- Na seção transversal “Transportes”, os grupos “Voos internacionais”, “Deslocamentos entre cidades-base” e “Excursão e deslocamento especial” são títulos H4.
- Cada card de trecho de transporte é subordinado ao respectivo grupo e, portanto, usa H5. Não usar H4 dentro desses cards.
- A validação do DOM deve confirmar que cada card tem exatamente um título H5 e não introduz heading de nível superior ao grupo.
- O resumo visual da rota, quando composto apenas por paradas e conectores, não deve criar headings artificiais.

## 2. Hierarquia editorial da página individual

A página publicada deve apresentar primeiro a viagem como experiência e depois as informações práticas. A ordem visual não precisa reproduzir a sequência metodológica do planejamento.

Ordem recomendada:

1. Abertura editorial: título, resumo e galeria.
2. Painel de informações essenciais.
3. Mapa incorporado e apresentação das cidades-base.
4. Conteúdo da viagem organizado por assunto.
5. Informações operacionais, fontes e avisos necessários à execução.

Não exibir o identificador numérico da viagem como parte do título ou da abertura. O identificador permanece nos metadados, nomes de arquivos e mecanismos internos.

### 2.1 Título e resumo

- O título visível deve identificar o destino de forma direta, sem prefixos como “Viagem 5”. Quando o destino for suficiente, usar apenas seu nome como título principal (por exemplo, “Egito”).
- O subtítulo deve aparecer em linha própria e complementar o título com uma frase curta que comunique o eixo/experiência da viagem (por exemplo, “Entre as pirâmides e o Vale do Nilo”).
- Título e subtítulo devem ter estilos tipográficos claramente diferentes para estabelecer hierarquia sem competição: o título é o foco dominante, em fonte serifada e corpo significativamente maior; o subtítulo usa fonte sem serifa, corpo menor, peso médio e cor mais suave. O subtítulo não deve se aproximar do título em tamanho, peso ou contraste.
- Não fundir título e subtítulo em uma única frase ou campo visual. O título identifica o destino; o subtítulo apresenta o conceito da viagem. O resumo descritivo, quando houver, fica em terceiro nível, menor e mais discreto que o subtítulo.
- O resumo descritivo, quando necessário, permanece como um terceiro nível, em corpo menor, explicando percurso e caráter da viagem sem repetir literalmente o subtítulo.
- O resumo deve refletir a rota vigente e distinguir claramente extensões opcionais de etapas principais. Não inventar decisões, destinos, atrações ou experiências.
- Região, países e estado podem aparecer como metadados discretos, sem competir com o título.
- O estado deve ser explícito em um único selo independente. Aplicar ao próprio selo o tratamento visual destacado do antigo contêiner “Status do roteiro” (fundo azul-claro, borda fina, borda esquerda de destaque e cantos arredondados). O texto “Status do roteiro” e o valor devem ficar juntos no mesmo elemento; não aninhar uma tag em outro contêiner nem duplicar o rótulo. Pesquisa ou planejamento não pode parecer reserva confirmada.

### 2.2 Galeria de abertura

- Integrar as imagens à abertura, sem criar uma seção redundante chamada “Apresentação visual”.
- Cada imagem deve ter texto alternativo descritivo, legenda útil e crédito/licença com link para a origem.
- Preferir uma imagem protagonista e imagens complementares, em composição responsiva.
- Não repetir imagem apenas para preencher espaços.
- A galeria deve ser gerada pelo layout a partir de dados estruturados; não inserir estruturas HTML completas de galeria no Markdown.
- Se não houver imagens validadas, omitir a galeria ou usar fallback neutro, sem fotografia genérica enganosa.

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
- O mapa não deve ser apenas um link externo nem uma imagem estática quando houver suporte técnico para mapa interativo.
- Mostrar as cidades-base efetivas e a sequência geográfica da rota.
- Diferenciar bases principais, retornos operacionais e extensões opcionais.
- Não representar bate-voltas ou excursões como cidades-base.
- Associar o mapa a uma apresentação textual das bases, incluindo noites e função de cada uma quando esses dados estiverem definidos.
- Se o mapa interativo não carregar, manter uma alternativa textual legível com a sequência e as cidades.
- Não desenhar uma rota como confirmada quando o transporte ou o trecho ainda estiver em avaliação.

## 3. Organização do conteúdo publicado

### 3.0 Arquitetura editorial centrada nas cidades-base

A unidade principal de organização do conteúdo de uma viagem é a **cidade-base**, e não o tipo de conteúdo. A página deve permitir que o leitor compreenda e consulte cada etapa da viagem sem precisar alternar repetidamente entre blocos globais de atrações, gastronomia, hospedagem e excursões.

#### Regra estrutural

- Cada cidade com pernoite e função efetiva de base recebe uma seção principal própria.
- Reunir dentro dessa seção o conteúdo específico daquela cidade, sem duplicá-lo em seções temáticas globais.
- O cabeçalho de cidade-base funciona como abertura do capítulo e já apresenta nome, noites, perfil/função no percurso e transporte de chegada quando disponível. Não criar uma seção textual redundante chamada “Papel da cidade-base e permanência”.
- A sequência padrão das seções locais é:
  1. **Atrações:** bloco de maior destaque editorial, com fichas completas, prioridades, duração, acesso, custos, cuidados e fontes.
  2. **Bate-voltas e excursões:** destinos vinculados à base, com logística porta a porta, duração, transporte, esforço, custos e impacto no calendário.
  3. **Gastronomia:** pratos, ingredientes e experiências culinárias em apresentação mais compacta que as atrações. **Restaurantes** fica como subseção de Gastronomia, com estabelecimentos específicos e informações práticas para consulta rápida, como localização, horário, faixa de preço, pagamento e fontes.
  4. **Bairros e hospedagem:** leitura territorial, áreas candidatas, critérios de seleção e propriedades pesquisadas. Distinguir claramente referências, opções dentro dos critérios, pendências, escolhas e reservas.
  5. **Transporte local (condicional):** circulação dentro da cidade e conexões locais/urbanas. Incluir somente quando houver informação operacional relevante; se não houver conteúdo útil, omitir a subseção inteira, sem título vazio ou placeholder. Não duplicar aqui o transporte entre cidades, que permanece no conteúdo transversal.
- A função da cidade e a permanência devem ser comunicadas no cabeçalho de capítulo, sem repetir integralmente o painel global da viagem. Informações adicionais só permanecem quando acrescentam contexto ou decisão operacional.
- A ordem padrão pode ser ajustada quando uma particularidade logística justificar, mas qualquer exceção deve ser intencional, explicada e consistente.

#### Cidade-base, pernoite e excursão

- **Cidade-base:** localidade com pernoite e função de apoio a visitas locais ou deslocamentos próximos. Tem seção principal própria.
- **Destino com pernoite independente:** recebe seção principal própria mesmo quando tiver apenas uma noite ou função de conexão relevante.
- **Bate-volta:** destino visitado sem pernoite, apresentado dentro da seção da cidade-base de origem. Deve identificar claramente a base e os tempos de ida e volta.
- **Excursão longa ou especial:** permanece subordinada à cidade-base quando a operação parte e retorna a ela, mas recebe destaque/ficha própria quando afetar descanso, segurança, contratação ou calendário.
- **Parada de passagem:** localidade visitada como parte de um deslocamento entre bases não deve ser promovida artificialmente a cidade-base. Apresentar junto ao trecho de transporte correspondente.
- **Cruzeiros e percursos com múltiplas paradas:** organizar pelo encadeamento real do deslocamento, sem forçar a estrutura de cidade-base quando ela não representar a experiência.
- Aplicar o limite de planejamento do projeto para bate-voltas: até 3 horas de deslocamento por sentido. Acima disso, avaliar pernoite, mudança de base ou alternativa; não classificar automaticamente como bate-volta confortável.
- Agrupamentos regionais podem ser usados dentro da cidade quando forem geograficamente úteis, mas nunca devem ocultar a localidade a que uma atração pertence. O nome da cidade/região deve ser inequívoco.

#### Conteúdo transversal da viagem

Manter fora das seções de cidade o conteúdo que se aplica ao percurso inteiro ou a várias bases:
- visão geral da rota, mapa geral e sequência das cidades-base;
- transportes intermunicipais/internacionais e conexões entre bases;
- calendário consolidado e orçamento geral;
- comparação consolidada de ingressos e custos quando os itens forem comparáveis entre cidades;
- vistos, documentos, seguro, saúde, segurança geral e preparação;
- contatos de emergência gerais e fontes transversais.

Informações operacionais específicas — por exemplo, transporte urbano, cuidados locais, custos de uma atração ou restaurantes de uma cidade — pertencem à seção da cidade correspondente. A subseção Transporte local é condicional: sua ausência é preferível a uma seção vazia ou a conteúdo genérico. Evitar cópias integrais: quando uma informação global precisar ser contextualizada localmente, usar referência ou resumo sem criar fontes de verdade concorrentes.

#### Hierarquia visual e semântica

- A cidade-base é o nível principal de navegação abaixo do título da viagem.
- Atrações devem receber o maior destaque dentro de cada cidade.
- Bate-voltas aparecem logo após Atrações, com identificação clara da base de origem, e não competem visualmente com as atrações locais.
- Gastronomia deve ser visualmente mais compacta; Restaurantes é uma subseção de Gastronomia e prioriza consulta rápida.
- Bairros/hospedagem devem facilitar comparação territorial e logística, sem aparência de seleção ou reserva quando ainda forem apenas candidatos.
- Transporte local encerra o conteúdo específico da cidade somente quando houver conteúdo relevante; cidades sem informação útil não exibem essa subseção. Deslocamentos entre cidades permanecem na seção transversal de transportes.
- A hierarquia dos títulos HTML deve refletir a estrutura: página/viagem → cidade-base → subseções locais → títulos de fichas e detalhamentos. Não fixar níveis de heading dentro de componentes sem considerar o contexto em que são usados.
- Usar `<section>` para grupos temáticos com título próprio. Não criar seções para parágrafos isolados, nem usar `<article>` apenas por conveniência visual. A escolha entre `article` e `div` depende de a unidade ser editorialmente autônoma.
- A navegação/índice deve refletir as cidades-base e, quando útil, suas subseções; não deve continuar apresentando apenas uma lista de categorias globais que fragmenta a consulta.

#### Lacunas e estados de pesquisa

- A estrutura pode indicar subseções relevantes ainda não desenvolvidas com rótulos explícitos como “A pesquisar” ou “Pendente”, desde que isso ajude a compreender o escopo. Não preencher lacunas com conteúdo genérico.
- Não inventar bairros, hotéis, restaurantes, preços, horários, avaliações, fontes ou recomendações.
- Diferenciar “não pesquisado”, “em pesquisa”, “referência”, “opção avaliada”, “recomendado”, “selecionado” e “reservado”, conforme o estado real do planejamento.
- Não converter sugestão em decisão, nem opção em reserva.
- A ausência de dados pode justificar a omissão temporária de uma subseção quando sua exibição não acrescentar clareza; a decisão deve ser consistente e não esconder uma pendência importante.

#### Preservação na migração

- A reorganização é editorial: não altera rota, duração, noites, transporte, orçamento ou decisão de viagem.
- Preservar conteúdo textual, IDs/âncoras úteis, links, fontes, datas de consulta, créditos, licenças, alertas, estimativas e estados de confirmação.
- Antes de mover conteúdo, mapear cada bloco para cidade-base, bate-volta, deslocamento ou conteúdo transversal. Não descartar conteúdo apenas porque não se encaixa na sequência padrão.
- Atualizar sumário, âncoras, mapas e referências cruzadas quando a mudança de posição exigir; verificar links internos após a migração.
- O Egito é o piloto inicial desta arquitetura. Não replicar nos demais roteiros até revisão e aprovação do piloto.
- A validação semântica deve ser feita no HTML efetivamente gerado pelo Jekyll, incluindo a árvore DOM após o processamento de Markdown/Liquid. A inspeção do arquivo Markdown, isoladamente, não comprova a estrutura final.


A publicação deve ser objetiva, editorial e navegável. O leitor não deve precisar compreender a metodologia interna para aproveitar o roteiro.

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
- CSS define escala, família tipográfica, peso, cor e espaçamento; HTML define a hierarquia.
- Não aplicar caixa alta, serifas ou cor de destaque a todos os títulos de mesmo nível automaticamente. A função editorial e o contexto determinam o tratamento visual.
- A hierarquia semântica deve ser validada no HTML/DOM gerado, não apenas pela aparência do Markdown ou pelo tamanho visual dos títulos.
- A migração da hierarquia existente será gradual, começando pelo Egito. Não alterar fatos nem conteúdo-fonte apenas para ajustar a aparência; corrigir a transformação ou o componente responsável.

### 3.1.2 Sistema tipográfico e consistência visual

- **Tipografia editorial:** serifas (atualmente Georgia/Times) para títulos de destino e títulos de cards quando reforçarem o caráter editorial.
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
- Apresentar primeiro uma região recomendada, quando houver evidência suficiente, e depois alternativas realmente distintas.
- Cada região deve ter nome, classificação textual, acesso/posição no roteiro, conveniência cotidiana e compromissos/cuidados. Omitir campos sem evidência.
- Usar iconografia funcional e acompanhada de rótulos textuais: localização, transporte, caminhabilidade/conveniência e compromissos. Ícones nunca substituem texto nem são o único indicador de estado.
- Estados territoriais permitidos: recomendada, alternativa, alternativa condicional, experiência/visita e não recomendada como base. Não confundir “não recomendada como base” com destino descartado.
- Destacar visualmente apenas a recomendação principal com reforço discreto e inequívoco (por exemplo, borda lateral mais espessa e fundo levemente diferenciado). Não depender apenas de mudança sutil de cor; alternativas permanecem neutras e comparáveis, sem sombras ou decoração excessiva.
- Não usar nota, ranking ou selo de segurança absoluta. Explicitar micro-localização, limites e trade-offs.

**Propriedades — componente `trip/stay-card.html`**
- Separar dois eixos independentes: **prioridade editorial** (prioridade de pesquisa, alternativa, referência de mercado, não elegível) e **estado de validação** (cotação observada, unidade por validar, pendente, elegível, não selecionada, reservada).
- A prioridade editorial não confirma elegibilidade, seleção ou reserva. “Reservada” só pode aparecer após confirmação expressa de reserva efetiva.
- Cada card apresenta nome, região/micro-localização, adequação ao roteiro, preço e datas, quarto/privacidade, condições/pendências e fonte direta.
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
3. Propriedades: prioridade de pesquisa e alternativas/referências.
4. Leitura comparativa e pendências, sem transformar candidatos em escolhas.

**Inventário inicial do repositório**

| Recurso | Situação atual | Diretriz para esta rodada |
|---|---|---|
| Layout trip | `_layouts/trip.html` concentra abertura, indicadores, mapa geral, cidades-base, conectores e conteúdo | Manter como composição da página; avaliar extração somente quando um bloco tiver contrato próprio e uso independente |
| Card de atração | `_includes/trip/experience-card.html` | Preservar como família especializada; revisar nível semântico do título e slots HTML na etapa de atrações |
| Card gastronômico | `_includes/trip/food-card.html` | Preservar como família especializada; revisar escaping, links e conteúdo rico na etapa de gastronomia |
| Linha do tempo | `_includes/trip/daily-timeline.html` | Manter como componente de coleção; não duplicar calendário em outra marcação |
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
- Para pratos e bebidas, usar cabeçalho com nome e classificação, uma fotografia protagonista, frase curta de contexto, indicadores compactos e blocos de composição/como pedir/onde experimentar.
 (econômico), `$` (moderado), `$---
layout: page
title: "Skill — Apresentação Editorial de Roteiros"
permalink: /metodo/apresentacao-editorial/
---

# Skill — Apresentação Editorial de Roteiros

**Versão:** 5.21
**Projeto:** Planejador de Viagens  
**Escopo:** experiência de leitura e apresentação das páginas públicas dos roteiros individuais no GitHub Pages.

> Esta Skill rege a publicação visual. Ela não define a estrutura documental do planejamento nem substitui as Skills de pesquisa. Em caso de conflito entre a organização do Markdown-fonte e a apresentação publicada, prevalecem as regras desta Skill para o site.

## 1. Princípio arquitetural: conteúdo e apresentação separados

O projeto mantém duas camadas com responsabilidades diferentes:

| Camada | Tecnologia | Responsabilidade |
|---|---|---|
| Fonte de planejamento | Markdown em `trips/*.md` | Pesquisa, decisões, alternativas, pendências, custos, fontes, histórico e conteúdo integral |
| Publicação editorial | Jekyll, Liquid, HTML, CSS e JavaScript | Hierarquia visual, composição, navegação, componentes, mapas e experiência responsiva |

O Markdown é a fonte oficial dos fatos e decisões da viagem. A publicação não deve copiar manualmente informações que já estejam estruturadas no arquivo-fonte.

O HTML/CSS não deve determinar como o planejamento é escrito. Da mesma forma, a ordem dos títulos, listas, tabelas ou blocos do Markdown não obriga a página publicada a repetir a mesma organização visual.

### 1.1 Fonte única e transformação

- Cada roteiro mantém um único documento de planejamento em Markdown.
- Metadados editoriais necessários à publicação podem ser estruturados no front matter, desde que sejam dados específicos da viagem e não uma segunda versão do planejamento.
- O layout Jekyll e os includes compartilhados transformam esses dados em componentes HTML.
- O conteúdo selecionado para publicação continua sendo delimitado explicitamente pelos marcadores `PUBLIC:START` e `PUBLIC:END`, até que uma etapa futura substitua esse mecanismo por uma seleção estruturada equivalente.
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

### 1.3 Fichas de atrações: conteúdo Markdown e estrutura HTML híbrida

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

### 1.5 Tabelas editoriais de ingressos e custos de visita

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


### 3.3 Títulos dos cards de transporte

- Na seção transversal “Transportes”, os grupos “Voos internacionais”, “Deslocamentos entre cidades-base” e “Excursão e deslocamento especial” são títulos H4.
- Cada card de trecho de transporte é subordinado ao respectivo grupo e, portanto, usa H5. Não usar H4 dentro desses cards.
- A validação do DOM deve confirmar que cada card tem exatamente um título H5 e não introduz heading de nível superior ao grupo.
- O resumo visual da rota, quando composto apenas por paradas e conectores, não deve criar headings artificiais.

## 2. Hierarquia editorial da página individual

A página publicada deve apresentar primeiro a viagem como experiência e depois as informações práticas. A ordem visual não precisa reproduzir a sequência metodológica do planejamento.

Ordem recomendada:

1. Abertura editorial: título, resumo e galeria.
2. Painel de informações essenciais.
3. Mapa incorporado e apresentação das cidades-base.
4. Conteúdo da viagem organizado por assunto.
5. Informações operacionais, fontes e avisos necessários à execução.

Não exibir o identificador numérico da viagem como parte do título ou da abertura. O identificador permanece nos metadados, nomes de arquivos e mecanismos internos.

### 2.1 Título e resumo

- O título visível deve identificar o destino de forma direta, sem prefixos como “Viagem 5”. Quando o destino for suficiente, usar apenas seu nome como título principal (por exemplo, “Egito”).
- O subtítulo deve aparecer em linha própria e complementar o título com uma frase curta que comunique o eixo/experiência da viagem (por exemplo, “Entre as pirâmides e o Vale do Nilo”).
- Título e subtítulo devem ter estilos tipográficos claramente diferentes para estabelecer hierarquia sem competição: o título é o foco dominante, em fonte serifada e corpo significativamente maior; o subtítulo usa fonte sem serifa, corpo menor, peso médio e cor mais suave. O subtítulo não deve se aproximar do título em tamanho, peso ou contraste.
- Não fundir título e subtítulo em uma única frase ou campo visual. O título identifica o destino; o subtítulo apresenta o conceito da viagem. O resumo descritivo, quando houver, fica em terceiro nível, menor e mais discreto que o subtítulo.
- O resumo descritivo, quando necessário, permanece como um terceiro nível, em corpo menor, explicando percurso e caráter da viagem sem repetir literalmente o subtítulo.
- O resumo deve refletir a rota vigente e distinguir claramente extensões opcionais de etapas principais. Não inventar decisões, destinos, atrações ou experiências.
- Região, países e estado podem aparecer como metadados discretos, sem competir com o título.
- O estado deve ser explícito em um único selo independente. Aplicar ao próprio selo o tratamento visual destacado do antigo contêiner “Status do roteiro” (fundo azul-claro, borda fina, borda esquerda de destaque e cantos arredondados). O texto “Status do roteiro” e o valor devem ficar juntos no mesmo elemento; não aninhar uma tag em outro contêiner nem duplicar o rótulo. Pesquisa ou planejamento não pode parecer reserva confirmada.

### 2.2 Galeria de abertura

- Integrar as imagens à abertura, sem criar uma seção redundante chamada “Apresentação visual”.
- Cada imagem deve ter texto alternativo descritivo, legenda útil e crédito/licença com link para a origem.
- Preferir uma imagem protagonista e imagens complementares, em composição responsiva.
- Não repetir imagem apenas para preencher espaços.
- A galeria deve ser gerada pelo layout a partir de dados estruturados; não inserir estruturas HTML completas de galeria no Markdown.
- Se não houver imagens validadas, omitir a galeria ou usar fallback neutro, sem fotografia genérica enganosa.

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
- O mapa não deve ser apenas um link externo nem uma imagem estática quando houver suporte técnico para mapa interativo.
- Mostrar as cidades-base efetivas e a sequência geográfica da rota.
- Diferenciar bases principais, retornos operacionais e extensões opcionais.
- Não representar bate-voltas ou excursões como cidades-base.
- Associar o mapa a uma apresentação textual das bases, incluindo noites e função de cada uma quando esses dados estiverem definidos.
- Se o mapa interativo não carregar, manter uma alternativa textual legível com a sequência e as cidades.
- Não desenhar uma rota como confirmada quando o transporte ou o trecho ainda estiver em avaliação.

## 3. Organização do conteúdo publicado

### 3.0 Arquitetura editorial centrada nas cidades-base

A unidade principal de organização do conteúdo de uma viagem é a **cidade-base**, e não o tipo de conteúdo. A página deve permitir que o leitor compreenda e consulte cada etapa da viagem sem precisar alternar repetidamente entre blocos globais de atrações, gastronomia, hospedagem e excursões.

#### Regra estrutural

- Cada cidade com pernoite e função efetiva de base recebe uma seção principal própria.
- Reunir dentro dessa seção o conteúdo específico daquela cidade, sem duplicá-lo em seções temáticas globais.
- O cabeçalho de cidade-base funciona como abertura do capítulo e já apresenta nome, noites, perfil/função no percurso e transporte de chegada quando disponível. Não criar uma seção textual redundante chamada “Papel da cidade-base e permanência”.
- A sequência padrão das seções locais é:
  1. **Atrações:** bloco de maior destaque editorial, com fichas completas, prioridades, duração, acesso, custos, cuidados e fontes.
  2. **Bate-voltas e excursões:** destinos vinculados à base, com logística porta a porta, duração, transporte, esforço, custos e impacto no calendário.
  3. **Gastronomia:** pratos, ingredientes e experiências culinárias em apresentação mais compacta que as atrações. **Restaurantes** fica como subseção de Gastronomia, com estabelecimentos específicos e informações práticas para consulta rápida, como localização, horário, faixa de preço, pagamento e fontes.
  4. **Bairros e hospedagem:** leitura territorial, áreas candidatas, critérios de seleção e propriedades pesquisadas. Distinguir claramente referências, opções dentro dos critérios, pendências, escolhas e reservas.
  5. **Transporte local (condicional):** circulação dentro da cidade e conexões locais/urbanas. Incluir somente quando houver informação operacional relevante; se não houver conteúdo útil, omitir a subseção inteira, sem título vazio ou placeholder. Não duplicar aqui o transporte entre cidades, que permanece no conteúdo transversal.
- A função da cidade e a permanência devem ser comunicadas no cabeçalho de capítulo, sem repetir integralmente o painel global da viagem. Informações adicionais só permanecem quando acrescentam contexto ou decisão operacional.
- A ordem padrão pode ser ajustada quando uma particularidade logística justificar, mas qualquer exceção deve ser intencional, explicada e consistente.

#### Cidade-base, pernoite e excursão

- **Cidade-base:** localidade com pernoite e função de apoio a visitas locais ou deslocamentos próximos. Tem seção principal própria.
- **Destino com pernoite independente:** recebe seção principal própria mesmo quando tiver apenas uma noite ou função de conexão relevante.
- **Bate-volta:** destino visitado sem pernoite, apresentado dentro da seção da cidade-base de origem. Deve identificar claramente a base e os tempos de ida e volta.
- **Excursão longa ou especial:** permanece subordinada à cidade-base quando a operação parte e retorna a ela, mas recebe destaque/ficha própria quando afetar descanso, segurança, contratação ou calendário.
- **Parada de passagem:** localidade visitada como parte de um deslocamento entre bases não deve ser promovida artificialmente a cidade-base. Apresentar junto ao trecho de transporte correspondente.
- **Cruzeiros e percursos com múltiplas paradas:** organizar pelo encadeamento real do deslocamento, sem forçar a estrutura de cidade-base quando ela não representar a experiência.
- Aplicar o limite de planejamento do projeto para bate-voltas: até 3 horas de deslocamento por sentido. Acima disso, avaliar pernoite, mudança de base ou alternativa; não classificar automaticamente como bate-volta confortável.
- Agrupamentos regionais podem ser usados dentro da cidade quando forem geograficamente úteis, mas nunca devem ocultar a localidade a que uma atração pertence. O nome da cidade/região deve ser inequívoco.

#### Conteúdo transversal da viagem

Manter fora das seções de cidade o conteúdo que se aplica ao percurso inteiro ou a várias bases:
- visão geral da rota, mapa geral e sequência das cidades-base;
- transportes intermunicipais/internacionais e conexões entre bases;
- calendário consolidado e orçamento geral;
- comparação consolidada de ingressos e custos quando os itens forem comparáveis entre cidades;
- vistos, documentos, seguro, saúde, segurança geral e preparação;
- contatos de emergência gerais e fontes transversais.

Informações operacionais específicas — por exemplo, transporte urbano, cuidados locais, custos de uma atração ou restaurantes de uma cidade — pertencem à seção da cidade correspondente. A subseção Transporte local é condicional: sua ausência é preferível a uma seção vazia ou a conteúdo genérico. Evitar cópias integrais: quando uma informação global precisar ser contextualizada localmente, usar referência ou resumo sem criar fontes de verdade concorrentes.

#### Hierarquia visual e semântica

- A cidade-base é o nível principal de navegação abaixo do título da viagem.
- Atrações devem receber o maior destaque dentro de cada cidade.
- Bate-voltas aparecem logo após Atrações, com identificação clara da base de origem, e não competem visualmente com as atrações locais.
- Gastronomia deve ser visualmente mais compacta; Restaurantes é uma subseção de Gastronomia e prioriza consulta rápida.
- Bairros/hospedagem devem facilitar comparação territorial e logística, sem aparência de seleção ou reserva quando ainda forem apenas candidatos.
- Transporte local encerra o conteúdo específico da cidade somente quando houver conteúdo relevante; cidades sem informação útil não exibem essa subseção. Deslocamentos entre cidades permanecem na seção transversal de transportes.
- A hierarquia dos títulos HTML deve refletir a estrutura: página/viagem → cidade-base → subseções locais → títulos de fichas e detalhamentos. Não fixar níveis de heading dentro de componentes sem considerar o contexto em que são usados.
- Usar `<section>` para grupos temáticos com título próprio. Não criar seções para parágrafos isolados, nem usar `<article>` apenas por conveniência visual. A escolha entre `article` e `div` depende de a unidade ser editorialmente autônoma.
- A navegação/índice deve refletir as cidades-base e, quando útil, suas subseções; não deve continuar apresentando apenas uma lista de categorias globais que fragmenta a consulta.

#### Lacunas e estados de pesquisa

- A estrutura pode indicar subseções relevantes ainda não desenvolvidas com rótulos explícitos como “A pesquisar” ou “Pendente”, desde que isso ajude a compreender o escopo. Não preencher lacunas com conteúdo genérico.
- Não inventar bairros, hotéis, restaurantes, preços, horários, avaliações, fontes ou recomendações.
- Diferenciar “não pesquisado”, “em pesquisa”, “referência”, “opção avaliada”, “recomendado”, “selecionado” e “reservado”, conforme o estado real do planejamento.
- Não converter sugestão em decisão, nem opção em reserva.
- A ausência de dados pode justificar a omissão temporária de uma subseção quando sua exibição não acrescentar clareza; a decisão deve ser consistente e não esconder uma pendência importante.

#### Preservação na migração

- A reorganização é editorial: não altera rota, duração, noites, transporte, orçamento ou decisão de viagem.
- Preservar conteúdo textual, IDs/âncoras úteis, links, fontes, datas de consulta, créditos, licenças, alertas, estimativas e estados de confirmação.
- Antes de mover conteúdo, mapear cada bloco para cidade-base, bate-volta, deslocamento ou conteúdo transversal. Não descartar conteúdo apenas porque não se encaixa na sequência padrão.
- Atualizar sumário, âncoras, mapas e referências cruzadas quando a mudança de posição exigir; verificar links internos após a migração.
- O Egito é o piloto inicial desta arquitetura. Não replicar nos demais roteiros até revisão e aprovação do piloto.
- A validação semântica deve ser feita no HTML efetivamente gerado pelo Jekyll, incluindo a árvore DOM após o processamento de Markdown/Liquid. A inspeção do arquivo Markdown, isoladamente, não comprova a estrutura final.


A publicação deve ser objetiva, editorial e navegável. O leitor não deve precisar compreender a metodologia interna para aproveitar o roteiro.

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
- CSS define escala, família tipográfica, peso, cor e espaçamento; HTML define a hierarquia.
- Não aplicar caixa alta, serifas ou cor de destaque a todos os títulos de mesmo nível automaticamente. A função editorial e o contexto determinam o tratamento visual.
- A hierarquia semântica deve ser validada no HTML/DOM gerado, não apenas pela aparência do Markdown ou pelo tamanho visual dos títulos.
- A migração da hierarquia existente será gradual, começando pelo Egito. Não alterar fatos nem conteúdo-fonte apenas para ajustar a aparência; corrigir a transformação ou o componente responsável.

### 3.1.2 Sistema tipográfico e consistência visual

- **Tipografia editorial:** serifas (atualmente Georgia/Times) para títulos de destino e títulos de cards quando reforçarem o caráter editorial.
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
- Apresentar primeiro uma região recomendada, quando houver evidência suficiente, e depois alternativas realmente distintas.
- Cada região deve ter nome, classificação textual, acesso/posição no roteiro, conveniência cotidiana e compromissos/cuidados. Omitir campos sem evidência.
- Usar iconografia funcional e acompanhada de rótulos textuais: localização, transporte, caminhabilidade/conveniência e compromissos. Ícones nunca substituem texto nem são o único indicador de estado.
- Estados territoriais permitidos: recomendada, alternativa, alternativa condicional, experiência/visita e não recomendada como base. Não confundir “não recomendada como base” com destino descartado.
- Destacar visualmente apenas a recomendação principal com reforço discreto e inequívoco (por exemplo, borda lateral mais espessa e fundo levemente diferenciado). Não depender apenas de mudança sutil de cor; alternativas permanecem neutras e comparáveis, sem sombras ou decoração excessiva.
- Não usar nota, ranking ou selo de segurança absoluta. Explicitar micro-localização, limites e trade-offs.

**Propriedades — componente `trip/stay-card.html`**
- Separar dois eixos independentes: **prioridade editorial** (prioridade de pesquisa, alternativa, referência de mercado, não elegível) e **estado de validação** (cotação observada, unidade por validar, pendente, elegível, não selecionada, reservada).
- A prioridade editorial não confirma elegibilidade, seleção ou reserva. “Reservada” só pode aparecer após confirmação expressa de reserva efetiva.
- Cada card apresenta nome, região/micro-localização, adequação ao roteiro, preço e datas, quarto/privacidade, condições/pendências e fonte direta.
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
3. Propriedades: prioridade de pesquisa e alternativas/referências.
4. Leitura comparativa e pendências, sem transformar candidatos em escolhas.

**Inventário inicial do repositório**

| Recurso | Situação atual | Diretriz para esta rodada |
|---|---|---|
| Layout trip | `_layouts/trip.html` concentra abertura, indicadores, mapa geral, cidades-base, conectores e conteúdo | Manter como composição da página; avaliar extração somente quando um bloco tiver contrato próprio e uso independente |
| Card de atração | `_includes/trip/experience-card.html` | Preservar como família especializada; revisar nível semântico do título e slots HTML na etapa de atrações |
| Card gastronômico | `_includes/trip/food-card.html` | Preservar como família especializada; revisar escaping, links e conteúdo rico na etapa de gastronomia |
| Linha do tempo | `_includes/trip/daily-timeline.html` | Manter como componente de coleção; não duplicar calendário em outra marcação |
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
- Para pratos e bebidas, usar cabeçalho com nome e classificação, uma fotografia protagonista, frase curta de contexto, indicadores compactos e blocos de composição/como pedir/onde experimentar.
 (elevado) e `$$` (premium), com critério coerente entre estabelecimentos da mesma cidade/mercado. A classificação exige evidência suficiente em cardápios, preços publicados ou fontes confiáveis; sem base, usar “Não identificado”. Não inferir faixa a partir de um único item isolado. Quando disponíveis, valores concretos, moeda, base de comparação, data e fonte ficam nos detalhes.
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

1. Consultar a versão mais recente do Markdown, CSS, scripts e workflow.
2. Identificar conteúdo público, estruturas HTML existentes e dados que precisam virar metadados.
3. Implementar layout e componentes compartilhados.
4. Migrar um roteiro-piloto sem alterar decisões nem conteúdo substantivo.
5. Remover do Markdown somente o HTML cuja responsabilidade já tenha sido assumida por componente funcional.
6. Executar testes automatizados e build do Jekyll.
7. Verificar a página gerada, links, âncoras, imagens, créditos, mapas, títulos e responsividade.
8. Comparar a publicação com a fonte para garantir que nenhum conteúdo selecionado foi perdido.
9. Só então aplicar a arquitetura aos demais roteiros.

A validação deve confirmar:
- nenhum identificador numérico indevido no título;
- resumo e galeria corretos;
- textos alternativos, créditos e licenças preservados;
- indicadores coerentes com a fonte;
- mapa e sequência geográfica corretos;
- cidades-base e noites sem inferências;
- títulos sem numeração na publicação;
- ausência de sumário e índice redundantes;
- conteúdo público preservado;
- ausência de HTML de apresentação desnecessário no Markdown migrado.

## 6. Relação com as demais referências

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
- Cada ficha deve identificar claramente o trecho ou área, modalidade, situação e recomendação quando sustentada. Incluir duração e custo somente quando pesquisados; distinguir tempo embarcado de tempo porta a porta.
- Comparar alternativas em tabela compacta apenas quando houver opções reais e relevantes. Usar critérios pertinentes ao trecho: duração total, custo, conforto, frequência, bagagem, terminais, flexibilidade e risco de conexão. Não criar comparações artificiais.
- Para trechos com várias modalidades, usar blocos comparativos empilhados: modalidade em destaque, duração em evidência tipográfica, avaliação curta e tag discreta apenas na alternativa preferencial. A recomendação deve ser justificada no próprio bloco ou em nota imediatamente abaixo.
- No cabeçalho da ficha de deslocamento, manter ícone, rota e subtítulo funcional. Não repetir ali o status da modalidade quando a preferência já estiver marcada no bloco comparativo; em especial, não usar tags como “Preferencial: voo” no cabeçalho e “Preferencial” novamente na alternativa.
- Manter alternativas em blocos visualmente neutros; reservar o tratamento suave de destaque para a opção recomendada. Não transformar os blocos em botões nem depender apenas da cor para indicar preferência.
- Não inserir tabelas Markdown dentro de `<div class="transport-card" markdown="1">` quando o conversor não as processar corretamente. Se a tabela aparecer como texto literal (por exemplo, barras verticais), substituir por estrutura HTML semântica ou componente compartilhado; não contornar o problema com caracteres ou parágrafos corridos.
- Transporte local deve ser organizado dentro da cidade-base correspondente e indicar modalidades úteis, acesso às atrações, quando transfer/motorista/guia é mais prático e quais condições precisam ser confirmadas. Só criar a subseção quando houver conteúdo relevante; não manter uma lista global de transporte urbano nem cabeçalho sem conteúdo.
- Excursões longas e deslocamentos especiais devem ter ficha própria quando afetarem o calendário, o descanso, a contratação ou a segurança. Explicitar duração, ponto de partida/retorno, inclusões e dependências operacionais.
- Alertas e recomendações devem ficar junto ao trecho a que se referem. Evitar repetir a mesma advertência em parágrafos consecutivos ou em blocos diferentes; preservar a informação mais completa uma única vez.
- Distinguir visualmente “Preferencial”, “Alternativa”, “Em avaliação” e “A confirmar” por rótulos textuais discretos. Não sugerir compra, reserva ou operação confirmada sem evidência.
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

### 3.4 Painel de situação de visto

- O painel de visto é um componente especializado de preparação, exibido após os indicadores essenciais da viagem e antes do mapa geral.
- Deve distinguir requisito de entrada, modalidade aplicável à nacionalidade, estado da solicitação, custo, validade do passaporte, documentos exigidos, fonte oficial, data da consulta e ação de reconfirmação.
- O estado “disponível para solicitação” não significa visto solicitado, emitido ou aprovação garantida. Não apresentar tarifa como custo pago ou reserva.
- Usar fonte oficial do país de destino para elegibilidade, modalidade, tarifa e documentos. Registrar a data de consulta e orientar reconfirmação antes da solicitação e do embarque.
- O painel resume a situação; a seção de preparação mantém instruções e checklist completos. Não remover nem duplicar desnecessariamente os detalhes.
- O componente deve usar um aside nomeado, links descritivos, texto legível sem depender de cor/ícones e grade responsiva com uma coluna em telas estreitas.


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
- Quando disponíveis, ordenar os indicadores assim: **Duração estimada → Funcionamento → Quando visitar → Ingresso/custo → Esforço físico**. Omitir campos sem informação sustentada, sem reordenar os restantes.
- Distinguir duração da visita, horário de funcionamento e janela sazonal. Não usar ícones visualmente equivalentes para conceitos diferentes.
- Links de operação devem ser identificados com precisão: “Site oficial”, “Ingressos oficiais” ou “Visitação oficial”. Não chamar agregador, diretório ou OTA de fonte oficial.

### Gastronomia — pratos e bebidas compactos
- Manter peso visual inferior ao das atrações: imagem menor, descrição curta e poucos indicadores.
- Ordem dos fatos: **Perfil/tipo → Momento de consumo → Relação com destino/região**. Detalhes devem priorizar ingredientes/preparo, modo de consumo e onde experimentar, sem repetir integralmente a ficha do estabelecimento.
- Alertas de alergênicos e restrições relevantes permanecem visíveis; compactação não autoriza remover ressalvas.

### Restaurantes — variante própria, não card de prato
- Restaurante permanece como subseção de Gastronomia, mas sua ficha deve ser visualmente mais compacta que a atração e estruturalmente distinta da ficha de prato.
- Ordem principal: **Especialidade/menu → Localização → Faixa de preço**, somente quando houver evidência. Horários, pagamento, reserva e observações operacionais ficam em linha prática secundária, conforme relevância.
- Faixa geral do estabelecimento não se confunde com preço de um prato. Informar moeda, base (por pessoa, prato ou refeição), data e fonte; não inferir faixa por um único item.
- Consolidar “Oferta e menu” e “Antes de ir” em um bloco conciso de “Menu e informações práticas”, preservando divergências e ressalvas que afetem a visita.
- Links devem distinguir “Site oficial”, “Menu oficial” e “Reservas oficiais”. Canais de terceiros devem ser identificados como tais. Link não significa disponibilidade nem reserva confirmada.

### Hospedagem — comparação escaneável
- Separar a análise territorial de bairros/regiões dos dados de cada propriedade.
- Ordem de leitura do card: **Nome + região → prioridade de pesquisa e estado de validação → avaliação (nota, volume, plataforma e data) → unidade/privacidade → preço total e datas → condições e pendências**.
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
