---
layout: page
title: "Skill — Apresentação Editorial de Roteiros"
permalink: /metodo/apresentacao-editorial/
---

# Skill — Apresentação Editorial de Roteiros

**Versão:** 1.0  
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
| Atlas Pessoal de Viagens | Índice central, estados gerais, agrupamentos e decisões estruturais |
| Arquivo individual da viagem | Fonte principal do conteúdo específico e operacional da viagem |
| README e página inicial | Orientação e navegação para os recursos do projeto |

### 2.1 Regra de não duplicação

- O arquivo individual da viagem é a fonte principal para rota, cidades-base, noites, atrações selecionadas, gastronomia, transporte, hospedagem, custos, documentos, segurança, contatos, mapas, fontes e pendências específicas.
- O Atlas mantém o índice, o estado geral, os agrupamentos e as decisões estruturais; não deve se tornar uma cópia dos roteiros.
- A página inicial consome metadados dos arquivos individuais e informações gerais do Atlas. Não deve manter manualmente uma segunda versão dos dados de cada viagem.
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

A home é a porta de entrada do projeto e deve funcionar como um **atlas visual navegável**, não como substituto do Atlas mestre.

### 4.1 Seções da home

Ordem recomendada:

1. **Abertura editorial:** imagem representativa, nome do projeto, breve apresentação e acesso ao Atlas.
2. **Visão geral:** indicadores derivados dos dados disponíveis, sem números mantidos manualmente.
3. **Explorar roteiros:** catálogo visual de viagens, com busca, filtros e ordenação.
4. **Navegação do projeto:** acesso ao Atlas, método de planejamento, atrações, gastronomia, padrão visual e outras referências relevantes.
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
- visualização de todos os roteiros.

Os filtros devem poder ser combinados. A busca deve considerar, quando disponíveis, nome da viagem, países e cidades. Os controles devem ser acessíveis por teclado e utilizáveis em telas pequenas.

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

### 5.1 Estrutura recomendada

A estrutura-base é:

1. Capa editorial e apresentação.
2. Visão geral da viagem.
3. Mapa geral e percurso.
4. Cidades-base e noites.
5. Bate-voltas por cidade-base.
6. Atrações por cidade ou região.
7. Gastronomia e culinária local.
8. Excursões e experiências especiais, quando aplicável.
9. Roteiro dia a dia.
10. Transportes e deslocamentos.
11. Hospedagem.
12. Custos e orçamento.
13. Documentos e regras de entrada.
14. Segurança e cuidados culturais.
15. Preparação e checklist.
16. Contatos de emergência.
17. Fontes, pendências e histórico de decisões.

A ordem poderá ser ajustada quando a natureza da viagem justificar, desde que a navegação permaneça previsível e as seções operacionais essenciais continuem fáceis de localizar.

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

A capa deve conter:
- nome editorial da viagem;
- imagem ou galeria representativa;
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

Usar a ficha definida no Padrão Visual Compartilhado e na Skill de Atrações. Esta Skill cuida apenas de sua posição, hierarquia e integração ao roteiro.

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

## 7. Apresentação conforme o estágio do planejamento

A apresentação deve acompanhar o estado real da viagem. Não exigir que todos os roteiros tenham todas as seções preenchidas.

### 7.1 Destino desejado

Objetivo editorial: despertar interesse e apoiar a decisão de pesquisar.

Priorizar:
- apresentação do destino;
- região e países envolvidos;
- experiências que justificam a viagem;
- possibilidades de agrupamento;
- viabilidade ainda preliminar;
- principais dúvidas em aberto.

Não apresentar calendário diário, orçamento detalhado ou logística como se estivessem definidos quando ainda não foram pesquisados.

### 7.2 Em pesquisa

Objetivo editorial: comparar alternativas e tornar visíveis as incertezas.

Priorizar:
- alternativas de rota e cidades-base;
- sazonalidade e janelas possíveis;
- opções de transporte;
- estimativas preliminares;
- vantagens, limitações e pendências.

Identificar hipóteses e estimativas. Não escolher visualmente uma alternativa como definitiva sem decisão registrada.

### 7.3 Em desenvolvimento ou planejado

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

### 7.4 Reservado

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

### 7.5 Realizado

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
| `trip_id` | Identificador interno | Não destacar visualmente |
| `trip_name` | Nome editorial | Obrigatório |
| `region` | Região geográfica | Usar vocabulário consistente |
| `countries` | Países do roteiro | Listar apenas países efetivamente incluídos |
| `status` | Estado do planejamento | Usar vocabulário normalizado |
| `season` | Época ou janela | Omitir ou deixar nulo quando indefinida |
| `duration_nights` | Total de noites | Informar apenas após cálculo coerente |
| `cover_image` | Imagem de capa | Somente caminho/URL validado |
| `cover_alt` | Texto alternativo | Descrever a imagem |
| `summary` | Resumo editorial | Curto, factual e atualizado |

Os campos não devem ser preenchidos em massa antes de validar a fonte de cada valor e o comportamento do gerador da home.

### 8.2 Vocabulário de estado

Para a apresentação, usar rótulos legíveis e consistentes:

| Estado conceitual | Rótulo apresentado |
|---|---|
| `desejado` | Destino desejado |
| `em_pesquisa` | Em pesquisa |
| `em_desenvolvimento` | Em desenvolvimento |
| `planejado` | Planejado |
| `reservado` | Reservado |
| `realizado` | Realizado |

A Skill de Planejamento já distingue destino desejado, pesquisa, roteiro montado/planejado, reservado e realizado. A adoção dos valores técnicos acima deve ser alinhada com o vocabulário operacional existente antes da migração de metadados. Não criar dois estados equivalentes ou converter automaticamente valores antigos sem revisar seu significado.

### 8.3 Campos ausentes e inconsistências

- Campo ausente não deve ser substituído por inferência.
- Campo opcional vazio não deve gerar rótulo vazio, espaço reservado ou texto artificial.
- Se o nome estiver ausente, interromper a publicação do cartão e sinalizar erro de metadados.
- Se o estado não for reconhecido, apresentar aviso de validação e não atribuir silenciosamente um estado.
- Se a imagem não estiver validada, usar fallback neutro.
- Se países, resumo, duração ou época divergirem do documento, corrigir a fonte principal antes de atualizar a apresentação.
- Não armazenar no Atlas uma segunda cópia de metadados operacionais que pertencem ao arquivo individual.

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
- [ ] Indicadores são derivados de dados atuais.
- [ ] O conteúdo essencial continua disponível sem JavaScript.

### Apresentação e acessibilidade
- [ ] A composição é consistente com o Padrão Visual Compartilhado.
- [ ] Imagens e mapas são pertinentes e validados segundo a política aplicável.
- [ ] Títulos, textos, tabelas e cartões são legíveis em desktop e celular.
- [ ] Contraste, textos alternativos, foco e navegação por teclado foram verificados.
- [ ] Não há excesso de elementos decorativos ou repetição de conteúdo.

### Segurança e manutenção
- [ ] Nenhum dado pessoal ou de reserva foi exposto em página pública.
- [ ] A implementação funciona com o `baseurl` do GitHub Pages.
- [ ] A alteração foi feita em branch e submetida por Pull Request.
- [ ] O resultado foi conferido após a gravação.

## 13. Aplicação inicial e expansão

A aplicação desta Skill deve ocorrer de forma gradual.

### 13.1 Piloto

O roteiro **Adriático e Bálcãs Ocidentais** será o primeiro piloto por reunir múltiplos países, cidades-base, deslocamentos, mapas, atrações, gastronomia e conteúdo em estágio avançado.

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
5. verificar consistência entre home, Atlas e arquivos individuais.

Não aplicar uma migração em massa de metadados antes de validar o contrato de dados, o gerador da home e os estados atuais dos roteiros.

## 14. Histórico de versões

- **1.0 — 14/12/2026:** criação da Skill; definida a direção híbrida editorial com navegação funcional; estabelecida a hierarquia visual com nome da viagem como protagonista e ID como identificador técnico; definidos arquitetura da home, componentes editoriais, apresentação por estágio, metadados conceituais, responsividade, acessibilidade, processo de manutenção e piloto Adriático e Bálcãs Ocidentais.

---

**Princípio central:** a apresentação deve tornar o planejamento mais claro, atraente e fácil de navegar sem alterar o significado dos dados, esconder incertezas ou duplicar as fontes oficiais de informação.
