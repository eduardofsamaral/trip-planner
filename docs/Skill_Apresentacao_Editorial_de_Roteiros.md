---
layout: page
title: "Skill — Apresentação Editorial de Roteiros"
permalink: /metodo/apresentacao-editorial/
---

# Skill — Apresentação Editorial de Roteiros

**Versão:** 3.6  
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
- Dados estruturados de componentes editoriais (por exemplo, fichas de atrações) podem residir no front matter do próprio roteiro quando forem o conteúdo-fonte dessas fichas. Não criar arquivos `_data` separados para duplicar conteúdo que pertence ao roteiro. O componente Liquid deve apenas apresentar esses dados, sem reescrever fatos ou decisões.
- Campos que repetem fatos do roteiro (duração, noites, bases, orçamento, período e sequência) são dívida de sincronização enquanto não forem derivados ou validados automaticamente contra a fonte de planejamento. Não os tratar como confirmados apenas porque aparecem no front matter.

## 1.2 Contrato de entrada da publicação

O layout recebe três grupos de informação, que não devem ser confundidos:

| Grupo | Origem | Regra |
|---|---|---|
| Conteúdo narrativo publicado | Blocos delimitados por `PUBLIC:START` e `PUBLIC:END` no corpo do Markdown | É o conteúdo editorial selecionado. Deve preservar ressalvas, fontes e informações necessárias à execução. |
| Metadados de apresentação | Front matter editorial | Configuram título visível, resumo, estado exibido, galeria e textos de apoio. Não podem contradizer o corpo do roteiro. |
| Dados operacionais resumidos | Planejamento estruturado e/ou front matter legado | Duração, noites, bases, rota e orçamento precisam ter origem rastreável. Até existir derivação automática, devem ser tratados como campos duplicados sujeitos a conferência. |
| Dados de componentes editoriais | `experience_cards` no front matter do próprio roteiro | Conteúdo-fonte das fichas de atrações; renderizado por includes compartilhados, sem HTML de apresentação no corpo Markdown. |

### Campos editoriais e critérios

- `editorial_title`: título público, sem numeração interna.
- `trip_summary`: resumo fiel ao percurso e às decisões vigentes; não introduz destinos nem transforma opções em decisões.
- `trip_status_label` e `status`: estado explícito do planejamento. O rótulo visível deve corresponder ao estado real; nunca usar linguagem que sugira reserva sem confirmação.
- `trip_gallery`: lista de imagens com `src`, `alt`, `caption`, `credit` e `source`. A origem deve permitir conferir autoria e licença; imagem sem validação não entra na galeria publicada.
- `trip_facts`: indicadores curtos com `label`, `value` e, quando necessário, `note`. Cada valor deve ter correspondência identificável no planejamento e data/base de referência quando for variável.
- `trip_budget_note`: ressalva obrigatória quando o orçamento for estimado, histórico, incompleto ou ainda não reconciliado.
- `trip_map`: descrição, sequência e geometria da rota. A sequência deve refletir somente o percurso representado; extensões opcionais devem ser diferenciadas e não incorporadas silenciosamente à rota principal.
- `experience_cards`: dados estruturados das fichas de atrações, mantidos no front matter do próprio roteiro e renderizados pelo include compartilhado. Não duplicar esses dados em `_data` nem inserir HTML de card no corpo Markdown.
- `trip_bases`: cidades efetivamente usadas como base, com noites e função. Bate-voltas, paradas de passagem e excursões não são bases.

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

### 1.3 Componentes de atrações com conteúdo Markdown no roteiro

- O texto completo de cada ficha de atração permanece no corpo Markdown do próprio arquivo `trips/*.md`; não transferir descrições, prioridades, indicadores, créditos ou detalhes para o front matter.
- O front matter é reservado aos metadados gerais da viagem e aos dados necessários à composição global da página (título, galeria de abertura, mapa, bases e indicadores gerais).
- Para aplicar a apresentação compartilhada, envolver o trecho Markdown em `capture` Liquid e passá-lo ao include `_includes/trip/experience-card.html` por `content`. O include usa `markdownify` para converter o texto capturado e cria apenas o contêiner visual.
- O corpo da ficha deve continuar editorialmente legível: título, prioridade, imagem com texto alternativo e crédito, descrição, destaque “O essencial”, tabela de resumo da visita e subseções temáticas.
- Não inserir HTML de apresentação no Markdown. A hierarquia visual dos elementos internos é controlada por seletores CSS aplicados ao HTML produzido pelo Markdown.
- O componente compartilhado não pode alterar, resumir ou omitir fatos, ressalvas, estimativas, fontes ou condições presentes na ficha.
- A migração é gradual: converter uma atração por vez, comparar o HTML gerado e a apresentação com o card de referência, validar conteúdo, links, imagens, créditos e responsividade. Não migrar os demais cards antes da aprovação visual do piloto.
- Mudanças de apresentação devem ser feitas no include/CSS; mudanças factuais e editoriais devem ser feitas no Markdown da viagem. Não duplicar o mesmo dado em front matter e corpo do roteiro.
- O padrão de conteúdo não depende de um schema YAML de atrações. A ficha é a fonte única e pode usar tabelas e subseções Markdown conforme a natureza da experiência.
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

A publicação deve ser objetiva, editorial e navegável. O leitor não deve precisar compreender a metodologia interna para aproveitar o roteiro.

### 3.1 Títulos

- Títulos visíveis não devem incluir numeração sequencial como “9. Atrações por cidade ou região”.
- O identificador e a numeração podem permanecer no Markdown-fonte quando forem úteis à organização do planejamento.
- A camada de publicação remove a numeração dos títulos sem modificar a fonte.
- Preferir títulos curtos, descritivos e orientados ao assunto.
- Evitar expor rótulos metodológicos como “Bloco A — Decidir se vale a pena” quando um título editorial direto comunicar melhor o conteúdo.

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

### 4.2 HTML no Markdown-fonte

O Markdown deve priorizar conteúdo, não marcação de apresentação.

- Não inserir HTML para construir capas, galerias, painéis, indicadores, mapas, navegação ou cartões quando houver componente compartilhado.
- Não usar HTML apenas para obter espaçamento, cor, alinhamento ou hierarquia tipográfica.
- Converter estruturas HTML de apresentação para dados e includes reutilizáveis, preservando texto, imagens, créditos, fontes e acessibilidade.
- HTML semântico ou componente especializado pode permanecer temporariamente quando a conversão imediata colocar conteúdo ou funcionalidade em risco. Registrar esse legado e removê-lo após a migração do componente correspondente.
- Não fazer substituição em massa sem comparar o resultado publicado antes e depois.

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
