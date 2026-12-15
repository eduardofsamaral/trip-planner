---
layout: page
title: "Padrão Visual Compartilhado"
permalink: /metodo/padrao-visual/
---

# Padrão Visual Compartilhado — Planejador de Viagens

**Versão:** 1.8  
**Escopo:** obrigatório para Planejamento Inteligente de Viagens, Guia de Atrações por Cidade e Guia de Gastronomia Local, tanto em uso conjunto quanto isolado.

## 1. Objetivo

Produzir documentos e respostas com qualidade editorial de um guia de viagens: visualmente atraentes, fáceis de explorar e úteis para comparar experiências e tomar decisões. O resultado não deve parecer uma planilha de pontos, um relatório técnico sem imagens ou uma sequência uniforme de tópicos.

O apelo visual é parte da qualidade da pesquisa. Fotografias ajudam a compreender a experiência, comparar alternativas e reconhecer lugares e pratos. Elas complementam — nunca substituem — a informação factual.

## 2. Identidade editorial

- **Fotografia protagonista:** usar imagens relevantes, nítidas e representativas do lugar, atração, prato ou estabelecimento.
- **Hierarquia clara:** título do destino, região/categoria, nome do item, descrição e dados práticos em níveis visuais distintos.
- **Composição variada:** combinar imagem de abertura, galerias, cartões/fichas ilustradas, mapas e tabelas comparativas pontuais.
- **Leitura escaneável:** parágrafos curtos, legendas úteis e informações práticas fáceis de localizar.
- **Consistência sem monotonia:** manter a mesma linguagem visual, mas variar a composição conforme o conteúdo.
- **Conteúdo primeiro:** não sacrificar clareza, precisão ou acessibilidade para obter efeito decorativo.

## 3. Componentes visuais obrigatórios

Sempre que houver imagens pertinentes e tecnicamente utilizáveis:

1. **Abertura do destino:** uma imagem ampla ou pequena galeria que represente a cidade/região e situe o leitor.
2. **Fichas individuais:** fotografia junto a cada atração, prato ou estabelecimento prioritário; não agrupar várias entradas sob uma única imagem genérica.
3. **Galerias:** usar quando diferentes imagens acrescentarem valor (panorama urbano, arquitetura, interiores, pratos, mercados, paisagens). Evitar galerias repetitivas.
4. **Mapas:** inserir quando a localização e a proximidade entre itens ajudarem a escolher, agrupar visitas ou compreender deslocamentos.
5. **Comparações:** usar tabelas para preço, duração, prioridade, horário e outras variáveis comparáveis; não usar tabela como substituta universal de apresentação visual.

Se a plataforma não suportar galerias, cartões ou mapas, usar Markdown organizado com imagens incorporadas por URL direta validada, texto alternativo e legenda. Se não houver imagem utilizável, não inventar nem usar imagem enganosa: registrar a limitação e manter uma ficha textual bem diagramada.

## 4. Ficha visual de atração

A ficha deve ter hierarquia visual de guia editorial: cabeçalho com nome e prioridade, fotografia protagonista e crédito, indicadores rápidos (duração, esforço, melhor período) e blocos separados para contexto/experiência, o que observar e planejamento prático. Evitar imagem flutuante ao lado de uma lista longa. Em desktop, permitir composição em colunas; em telas pequenas, empilhar com leitura natural. Não omitir qualificações, fontes ou detalhes relevantes para produzir um cartão mais curto.

Cada atração prioritária deve ter, quando aplicável:

- Fotografia representativa da atração (não apenas da cidade).
- Nome oficial e nome local, quando útil.
- Categoria e prioridade editorial (imperdível, recomendada ou complementar).
- Descrição breve: o que é e por que vale a visita.
- Região/bairro e localização.
- Duração estimada e esforço.
- Preço e estado da informação.
- Melhor época/período a evitar, quando relevante.
- Horário, reserva, acessibilidade e pagamento, conforme dados pesquisados.
- Fonte factual e crédito/link da imagem.

A imagem não comprova preço, horário, acesso, funcionamento ou disponibilidade.

### 4.1 Padrão obrigatório dos cards de atração

Todos os cards de atração devem usar a mesma sequência visual, tanto em roteiros quanto no Guia de Atrações:

1. **Cabeçalho:** nome da atração à esquerda e selo de prioridade à direita.
2. **Imagem protagonista:** fotografia específica da atração imediatamente abaixo do cabeçalho, com crédito/licença visível. Se houver mais de uma imagem relevante, a principal abre o card e as demais aparecem em bloco próprio, sem omitir créditos.
3. **Descrição integral:** texto introdutório e chamada “O essencial” abaixo da imagem, cada qual ocupando 100% da largura interna do card. Não aplicar limites estreitos, colunas ou floats a esses parágrafos.
4. **Indicadores rápidos:** quatro cartões equivalentes, nesta ordem: **Duração estimada**, **Esforço físico**, **Quando visitar** e **Ingresso**. Todos usam o mesmo fundo, borda, tipografia e hierarquia; nenhum indicador recebe tratamento visual privilegiado.
5. **Detalhamento:** cada assunto em seu próprio card, em sequência vertical e ocupando 100% da largura disponível. Não usar duas colunas para esses cards, mesmo em desktop.

#### Imagens múltiplas: protagonista + galeria complementar

- Quando uma atração tiver **duas ou mais fotografias**, apresentar uma galeria editorial única: uma imagem protagonista em destaque e as demais como miniaturas complementares.
- A protagonista deve ser a imagem mais representativa da atração; as miniaturas devem acrescentar ângulos, espaços, detalhes ou etapas diferentes da experiência. Evitar fotografias redundantes.
- A galeria deve comportar preferencialmente **2 a 4 imagens**. Acima disso, selecionar as mais informativas ou usar um controle de navegação compacto; não alongar o card com uma sequência vertical de fotos.
- Cada miniatura deve ser clicável e abrir a fotografia em resolução maior ou sua página original de mídia. A navegação não pode prejudicar a leitura do roteiro.
- Cada imagem mantém legenda, autoria, fonte e licença individualmente. Não agrupar créditos nem presumir que todas as imagens compartilham a mesma licença.
- Em telas largas, manter a protagonista maior e as miniaturas em uma coluna lateral; em telas estreitas, posicionar as miniaturas abaixo da protagonista em faixa adaptável.
- A galeria fica após o cabeçalho e antes da descrição e do bloco “O essencial”. A descrição continua em largura integral.
- Com apenas uma fotografia, manter a imagem protagonista simples, sem criar uma galeria vazia ou um controle sem função.

#### Indicadores e ícones

- Cada indicador possui rótulo, valor principal e nota curta explicativa.
- O ícone fica na extremidade direita da linha do rótulo, alinhado verticalmente ao texto, com **24 × 24 px** fixos. O texto mantém sua própria área flexível; ícone e texto não podem se sobrepor nem disputar a mesma área.
- Usar ícones semânticos de uma biblioteca consistente, preferencialmente Lucide: relógio para duração; montanha/terreno ou pegadas para esforço; sol/nascer do sol para janela de visita; ingresso/ticket para entrada.
- Não desenhar símbolos improvisados, usar glifos tipográficos ambíguos ou reaproveitar um ícone sem relação clara com o indicador. Se a biblioteca não estiver disponível no ambiente, adicionar arquivos SVG vetoriais próprios, coerentes com o vocabulário Lucide e com o mesmo traço visual.
- Ícones decorativos devem ter texto alternativo vazio e ser ocultados de leitores de tela; o significado deve permanecer expresso em texto.
- Não ampliar os ícones pelas regras gerais de imagens. Reservar espaço próprio com layout flexível e dimensões fixas.
- Se duração, esforço, sazonalidade ou tarifa não estiverem sustentados pela pesquisa, exibir “A confirmar” ou “Não encontrado”, acompanhado de nota explicativa. Não preencher lacunas com estimativas não identificadas.
- Para tarifas antigas ou que a fonte manda reconfirmar, não destacar o valor antigo como se fosse atual: usar “A reconfirmar” no valor principal e explicar a referência histórica na nota.

#### Detalhamento em cards de largura integral

Os blocos devem ser criados conforme a informação disponível, sem conteúdo artificial, preferencialmente com estes assuntos: contexto e experiência; o que observar; percurso e planejamento; ingresso/acesso/custo; conforto e cuidados; encaixe no roteiro. Cada bloco é um card independente, um por linha, com título próprio. A ordem deve seguir a lógica da visita. Não repetir a descrição introdutória integral nos detalhes.

#### Responsividade e implementação

- Em telas largas, os quatro indicadores podem aparecer em quatro colunas; em tablet, duas; em celular, uma ou duas conforme a legibilidade. O detalhamento continua sempre em uma coluna.
- A imagem protagonista vem antes da descrição em todos os breakpoints.
- Na implementação web, usar o componente compartilhado experience-card e os modificadores de ficha de atração em assets/main.scss. Evitar CSS por roteiro; se uma regra comum não estiver funcionando, corrigir o componente compartilhado e verificar o HTML/CSS publicado.
- A ordem do DOM deve corresponder à ordem de leitura: cabeçalho, imagem, descrição, indicadores e detalhamento.

## 5. Ficha visual gastronômica

Cada prato ou bebida prioritária deve ter, quando aplicável:

- Fotografia representativa do prato ou bebida.
- Nome local e tradução aproximada.
- Tipo e relação com a cidade (especialidade local, regional, nacional ou popular).
- Descrição de sabor, textura e contexto cultural.
- Ingredientes tradicionais e variações relevantes.
- Momento/ocasião de consumo e sazonalidade.
- Alergênicos e restrições, com as ressalvas do Guia de Gastronomia.
- Faixa de preço e estado da informação, quando encontrada.
- Um ou mais locais para experimentar, somente com evidência adequada.
- Fonte factual e crédito/link da imagem.

Não inferir ingredientes, autenticidade, alergênicos ou segurança alimentar pela fotografia.

## 6. Ficha visual de estabelecimento

Quando restaurantes, mercados, hotéis, operadores ou atrações forem apresentados como opções:

- Usar imagem do estabelecimento ou da experiência específica, quando disponível.
- Nome, tipo e bairro/endereço.
- Motivo da inclusão e o que oferece.
- Preço/faixa e estado da informação.
- Horários, reserva, pagamento e acessibilidade, somente quando pesquisados.
- Distância/tempo de deslocamento quando útil.
- Estado da confirmação (por exemplo, menu confirmado ou oferta não confirmada).
- Fonte da informação e crédito/link da imagem.

Não usar imagem de um prato para sugerir que determinado restaurante o serve sem confirmação independente no menu.

## 7. Regras de seleção e qualidade das imagens

- Priorizar imagens da própria atração, prato ou estabelecimento, evitando fotos genéricas que não representem o item descrito.
- Preferir fontes oficiais, acervos institucionais, Wikimedia Commons e outros repositórios com licença claramente identificada.
- Confirmar que a imagem corresponde ao lugar/objeto e, quando possível, à versão atual.
- Evitar imagens com marca d'água, baixa resolução, duplicadas, promocionais sem contexto ou com direitos de uso incertos.
- Não apresentar imagens geradas por IA como registros fotográficos reais. Se uma ilustração gerada for usada, identificá-la explicitamente como ilustração.
- Não inferir características factuais a partir de uma imagem (ingredientes, acessibilidade, vista disponível, interior aberto ao público, estado de conservação etc.).
- Não baixar, embutir em base64 nem versionar cópias locais de imagens externas no repositório. Preferir incorporar ou ligar a fonte externa, respeitando as condições de uso.
- Registrar, para cada imagem utilizada: autor/criador quando disponível, página de origem, licença/condição de uso e data de consulta. Se a licença não estiver clara, preferir outra imagem ou apenas linkar a página de origem, sem reproduzir a imagem.
- Se uma imagem não puder ser validada, não a utilizar como fotografia factual.

## 8. Composição por tipo de entrega

### Planejamento Inteligente de Viagens
- Abrir cada viagem com imagem representativa do conjunto de destinos.
- Nas seções 9 e 10, manter atrações e gastronomia separadas, com imagens e fichas próprias.
- Agrupar atrações e experiências gastronômicas por cidade/base e bairro quando isso facilitar a leitura.
- Usar mapas por grupo de destinos e, quando útil, por base ou região.
- No roteiro diário, priorizar cronologia, mapas e quadros de deslocamento; não repetir as galerias completas dos catálogos especializados.

### Guia de Atrações por Cidade
- Abrir com imagem ou galeria que represente a cidade.
- Organizar fichas ilustradas por região/proximidade.
- Dar destaque visual às atrações prioritárias e às diferenças entre experiências.
- Usar mapa com as atrações efetivamente pesquisadas quando a geografia ajudar na decisão.

### Guia de Gastronomia Local
- Abrir com galeria de pratos, mercados ou tradições culinárias representativas.
- Organizar pratos e bebidas em fichas ilustradas por tipo, refeição, tradição ou região.
- Separar fichas de pratos das fichas de restaurantes/mercados.
- Usar imagens específicas do prato e, quando possível, do estabelecimento; não misturar uma foto genérica com a confirmação de oferta.
- Incluir mapa de estabelecimentos quando a distribuição geográfica ajudar na escolha.

## 8.1 Modelo de apresentação no Planejamento Inteligente

As seções de atrações e gastronomia devem funcionar como catálogos editoriais dentro do roteiro, e não como listas simples. Aplicar o seguinte padrão:

### Seção 9 — Atrações por cidade ou região
- Abrir a seção com imagem ou pequena galeria que represente o destino.
- Apresentar cada atração prioritária em ficha visual própria, com fotografia específica, nome, prioridade editorial, bairro/região, descrição da experiência e duração estimada.
- Manter preço, horário, reserva, acessibilidade e fonte factual próximos da ficha correspondente, identificando valores estimados e dados sujeitos a reconfirmação.
- Agrupar as fichas por cidade-base, bairro ou proximidade geográfica.
- Explicar como as atrações se encaixam no roteiro e quais podem ser combinadas no mesmo período, sem presumir que proximidade significa deslocamento fácil.

### Seção 10 — Gastronomia e culinária local
- Abrir a seção com imagem ou galeria que represente a identidade culinária do destino.
- Apresentar cada prato prioritário em ficha própria, com fotografia do prato, nome local, tradução aproximada, descrição sensorial, ingredientes tradicionais documentados e contexto cultural/sazonal.
- Apresentar restaurantes, mercados e outros locais em fichas separadas das fichas dos pratos. Associar um prato a um estabelecimento somente quando houver evidência específica de oferta.
- Incluir bairro, faixa de preço e estado da confirmação do menu; acrescentar horários, pagamentos e reservas apenas quando pesquisados.
- Agrupar as sugestões por bairro e explicar como podem ser encaixadas nos dias do roteiro.

### Integração com o roteiro
- Após os catálogos, sintetizar a seleção no roteiro diário: indicar quais atrações visitar em cada período e quais experiências gastronômicas fazem sentido por localização e horário.
- Evitar repetir integralmente as fichas nos dias do roteiro; usar referências curtas para manter a leitura fluida.
- Incluir mapa com as atrações e estabelecimentos efetivamente selecionados quando a geografia ajudar a decidir ou organizar o percurso.
- Não transformar sugestões em reservas ou decisões confirmadas.

### Créditos visuais visíveis
- O crédito não pode ficar apenas em metadados internos, notas de pesquisa ou histórico de trabalho: deve aparecer no documento entregue, associado à imagem.
- Para cada fotografia reproduzida, exibir pelo menos autor/criador (quando identificado), página de origem e licença/condição de uso. Registrar também a data de consulta; ela pode ficar em nota de imagem ou em uma lista de créditos visuais claramente vinculada às imagens.
- Se a licença não autorizar reprodução ou não puder ser confirmada, não incorporar a imagem ao documento. Preferir outra imagem ou fornecer apenas um link para a página de origem.
- Imagens de busca ou pré-visualizações usadas durante testes não são automaticamente aprovadas para documentos permanentes.

## 8.2 Implementação compartilhada no site

A apresentação web dos catálogos de atrações e gastronomia utiliza a folha de estilos global `assets/main.scss`, que preserva o tema Minima e acrescenta os componentes editoriais do projeto.

- Cada ficha ilustrada ou textual pode ser envolvida por `<article class="experience-card" markdown="1">`; o atributo `markdown="1"` mantém a interpretação do conteúdo Markdown dentro do componente.
- A classe `experience-card` aplica hierarquia, espaçamento, borda e tratamento responsivo da imagem. Em telas estreitas, a fotografia passa a ocupar a largura disponível.
- Fichas sem fotografia validada continuam com o mesmo componente e conteúdo textual; não inserir imagens genéricas para preencher o espaço.
- Os créditos e as fontes permanecem no próprio documento, associados à imagem. A folha de estilos não substitui nem oculta esses dados.
- A regra é compartilhada: não criar CSS específico por viagem quando o componente global resolver o mesmo problema.

## 8.3 Separação entre fonte integral e página publicada

O roteiro individual é a fonte única de planejamento e pode conter pesquisa, alternativas, decisões em aberto, histórico e roteiro selecionado. A página pública não deve reproduzir automaticamente todo esse conteúdo.

### Regra de publicação

- O padrão para novos roteiros é **conteúdo não publicado até seleção explícita**.
- A publicação seletiva é ativada no front matter com `publication: "marked"`.
- Somente o conteúdo entre `<!-- PUBLIC:START -->` e `<!-- PUBLIC:END -->` será entregue ao Jekyll.
- O conteúdo fora dos blocos públicos permanece no Markdown-fonte, mas é descartado no workspace de build antes da geração do HTML.
- O front matter é preservado; a ordem dos blocos públicos no arquivo é mantida.
- Roteiros sem o metadado `publication: "marked"` mantêm temporariamente o comportamento anterior. Não presumir que já estejam protegidos pelo filtro.

### Conteúdo adequado à página pública

Selecionar apenas o que forma um guia útil e coerente para o viajante:
- apresentação e resumo do destino;
- roteiro escolhido e logística relevante;
- atrações, gastronomia e estabelecimentos efetivamente selecionados;
- mapas que apoiem a compreensão geográfica;
- custos e horários com estado da informação explícito;
- documentos, segurança, saúde, acessibilidade e contatos públicos úteis;
- fontes e créditos necessários para validar o conteúdo publicado.

Manter fora dos blocos públicos, salvo síntese editorial deliberada:
- alternativas descartadas e comparações internas extensas;
- deliberações, justificativas de trabalho e decisões ainda não tomadas;
- histórico de alterações e notas de revisão;
- pesquisas brutas, hipóteses e pendências de trabalho;
- conteúdo redundante que não ajude o viajante a usar o roteiro.

### Regras dos marcadores e validação

- Cada marcador ocupa uma linha própria; blocos não podem ser aninhados nem sobrepostos.
- Todo bloco aberto precisa ser fechado; deve existir pelo menos um bloco público em roteiro marcado.
- O build deve falhar quando os marcadores forem inválidos, em vez de publicar silenciosamente conteúdo incompleto.
- Sumário, âncoras, links relativos, mapas, imagens, créditos e fontes devem ser revisados após a filtragem.
- O HTML/artefato gerado deve ser inspecionado para confirmar que seções internas e marcadores não foram publicados.
- A filtragem acontece antes do Jekyll e não altera o arquivo-fonte versionado.

### Limite de segurança

O filtro controla apenas o site gerado. Em um repositório público, o Markdown original e seu histórico continuam públicos. Não colocar dados pessoais, documentos, informações de saúde, dados privados de contato, localizadores de reservas ou credenciais no repositório, mesmo fora dos blocos publicados. Conteúdo confidencial deve ficar em armazenamento privado apropriado.

### 8.2 Galeria de abertura e hierarquia dos títulos

- Para roteiros com três ou quatro imagens representativas e licenciadas, usar o componente compartilhado `.trip-gallery` em mosaico responsivo. A estrutura, a hierarquia visual e os breakpoints devem ser iguais entre roteiros; personalizar apenas as imagens e seus textos. Não deixar uma sequência de imagens Markdown soltas quando o site oferecer o componente.
- As imagens permanecem no Markdown/HTML-fonte do roteiro; o importante é agrupá-las em estrutura semântica e estilizada. Não apagar imagens válidas apenas para corrigir a apresentação.
- Nas seções de atrações e gastronomia, usar o nome da cidade/região como título da subdivisão. Não repetir “atrações”, “gastronomia” ou “onde experimentar” quando a seção superior já informa o assunto.
- Os títulos de cada atração, prato, bebida e estabelecimento devem ser visualmente subordinados ao título da cidade/região e apresentados dentro de fichas individuais.
- Manter fichas de pratos separadas das fichas de restaurantes/mercados. Uma imagem de prato não comprova sua oferta por um estabelecimento.

## 9. Densidade e equilíbrio

- Priorizar imagens grandes o suficiente para serem reconhecidas, sem deixar que ocupem mais espaço que o conteúdo útil.
- Evitar uma imagem para cada frase ou excesso de galerias.
- Para listas longas, usar imagem nas entradas prioritárias e uma apresentação compacta para itens complementares; não reduzir o catálogo nem inventar prioridades apenas para limitar o volume.
- Não impor quotas artificiais de atrações, pratos ou restaurantes.
- Manter os dados práticos próximos da imagem e da descrição correspondentes.

## 10. Acessibilidade e fallback

- Toda imagem deve ter texto alternativo descritivo.
- Legendas devem explicar o que a imagem mostra e sua relevância; não repetir apenas o nome do item.
- Não comunicar prioridade, preço, confirmação ou segurança apenas por cor.
- Manter nomes, dados e fontes em texto selecionável.
- Se não houver suporte a imagem, mapa ou galeria, fornecer alternativa textual estruturada e indicar claramente o recurso ausente.

## 11. Controle de qualidade visual

Antes de entregar, verificar:

- [ ] Abertura visual representa o destino ou tema.
- [ ] Atrações e gastronomia estão separadas.
- [ ] Cada item prioritário tem imagem específica ou justificativa para ausência.
- [ ] As imagens correspondem ao item e não são meramente decorativas.
- [ ] Fichas têm hierarquia, descrição e dados práticos legíveis.
- [ ] Mapas aparecem quando a geografia ajuda a decidir.
- [ ] Fontes factuais e créditos/licenças das imagens estão identificados.
- [ ] Imagens não são tratadas como prova de dados operacionais ou composição de alimentos.
- [ ] A resposta continua útil e compreensível sem as imagens.

---

- **1.2 — 14/12/2026:** documentada a implementação web compartilhada das fichas editoriais em `assets/main.scss`, com o componente responsivo `experience-card` e fallback textual para itens sem imagem validada.
- **1.8 — 14/12/2026:** incluída regra de galeria para duas ou mais imagens: protagonista, miniaturas clicáveis, 2–4 imagens preferenciais e crédito/licença individual.
- **1.7 — 14/12/2026:** padronizada a ficha de atração com imagem antes da descrição em largura integral, quatro indicadores equivalentes com ícones semânticos de 24 px alinhados à direita e cards de detalhamento em coluna única; definidas regras de fallback para dados não confirmados e implementação compartilhada.
- **1.3 — 14/12/2026:** incorporada a regra de publicação seletiva: fonte Markdown integral, blocos públicos explícitos processados antes do Jekyll, conteúdo interno excluído do site, migração gradual e ressalva de que o repositório público não oferece confidencialidade.

**Princípio central:** cada Skill deve produzir uma entrega visualmente completa e editorialmente atraente mesmo quando executada de forma independente. A identidade é compartilhada; a composição é específica para cada assunto.
