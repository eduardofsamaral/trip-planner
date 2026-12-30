---
layout: page
title: "Skill — Sistema de Design"
permalink: /metodo/sistema-de-design/
---

# Skill — Sistema de Design

**Versão:** 3.6  
**Projeto:** Planejador de Viagens  
**Escopo:** governança da linguagem visual, tokens, temas, componentes visuais e validação da interface publicada.

> Esta Skill define como o sistema visual é arquitetado, documentado, evoluído e validado. Não substitui as regras de conteúdo e domínio das Skills especializadas, nem define por si só a composição editorial de cada roteiro.

## 1. Objetivo e princípios

Manter uma linguagem visual coerente, acessível, responsiva e sustentável, reduzindo valores duplicados sem apagar diferenças funcionais entre componentes.

Princípios obrigatórios:

- Uma intenção visual compartilhada deve ter uma definição rastreável.
- Componentes consomem preferencialmente tokens semânticos, não valores primitivos nem cores literais.
- O tema fornece os valores dos papéis semânticos; não é uma camada paralela de estilos.
- Semelhança visual não implica compartilhamento de conteúdo, dados, regras de domínio ou árvore DOM.
- Geometria e layout podem ser específicos de um componente; sua declaração CSS fica no arquivo `.css` correspondente, separado do markup `.astro`.
- Tokens específicos de componente são permitidos quando uma necessidade recorrente e comprovada os justificar.
- Acessibilidade, legibilidade e comportamento responsivo são requisitos funcionais.
- Não preservar regras visuais obsoletas apenas para manter roteiros ainda não migrados. O Egito é a referência visual vigente; outros roteiros serão migrados posteriormente.

## 2. Escopo e precedência

Esta Skill governa:

- arquitetura e nomenclatura de tokens;
- relação entre valores primitivos, papéis semânticos e temas;
- contratos visuais compartilhados;
- taxonomia e responsabilidades dos componentes visuais;
- integração de CSS e JavaScript com o tema;
- critérios de acessibilidade, responsividade e interação;
- testes, documentação e processo de migração.

A responsabilidade pelo conteúdo permanece nas Skills de domínio. A Skill Editorial define a composição e a publicação web. O Padrão Visual Compartilhado define princípios transversais de qualidade editorial e visual.

Em caso de conflito:
1. A Skill especializada governa fatos, campos e regras de domínio.
2. A Skill de Planejamento governa decisões e logística da viagem.
3. Esta Skill governa tokens, temas, contratos visuais e validação do sistema de design.
4. A Skill Editorial governa a composição e a implementação da publicação.
5. O Padrão Visual Compartilhado governa princípios transversais de qualidade visual, acessibilidade editorial e atribuição.

Uma regra de domínio não deve ser alterada para acomodar um componente visual. Uma regra de apresentação não deve duplicar a fonte de verdade do conteúdo.

## 3. Arquitetura do sistema visual

A arquitetura possui camadas com responsabilidades distintas:

### 3.1 Tokens primitivos

Representam valores fundamentais, sem carregar intenção de uso.

Categorias possíveis:
- cores-base;
- escala tipográfica;
- escala de espaçamento;
- raios;
- larguras de borda;
- elevação/sombras;
- durações e curvas de movimento.

Primitivos não devem ser consumidos diretamente por componentes quando houver um papel semântico adequado.

### 3.2 Tokens semânticos

Representam a função visual, por exemplo:
- texto principal, secundário e sobre superfície de destaque;
- superfície de página, card, superfície suave e superfície elevada;
- borda discreta, forte e de estado;
- ação primária e secundária;
- estados neutro, informativo, positivo, warning e crítico;
- foco visível;
- papéis de mapa: rota, marcador principal, marcador opcional, preenchimentos e bordas;
- papéis tipográficos e escalas de espaço.

São a interface pública preferencial entre o tema e os componentes. Seus nomes devem expressar intenção, não valor hexadecimal, componente consumidor ou tema específico.

### 3.3 Tema

O tema fornece valores concretos aos tokens semânticos. Deve ser possível trocar o tema sem reescrever regras dos componentes.

- O tema não substitui nem duplica a camada semântica.
- Componentes não devem selecionar cores por nome de tema.
- Não criar paletas independentes dentro de componentes ou scripts.
- A configuração do tema deve ser a fonte única dos valores usados por CSS e JavaScript.
- Valores ausentes devem ter fallback seguro e documentado, sem criar divergência entre renderização CSS e comportamento JS.

### 3.4 Tokens específicos de componente

Podem ser criados quando:
- a necessidade é recorrente;
- não corresponde adequadamente a um token semântico existente;
- pertence de fato ao contrato visual daquele componente;
- a justificativa, os consumidores e a regra de manutenção são documentados.

Não criar token para valor isolado que represente geometria estrutural, como largura exclusiva de imagem, proporção de galeria ou dimensão particular de grid.

### 3.5 Componentes e padrões

Componentes devem consumir tokens semânticos e, quando justificado, tokens próprios. A estrutura, os dados e as regras de domínio continuam independentes quando sua função for diferente.

### 3.6 Componentes visuais compartilhados e componentes de domínio

Quando dois ou mais domínios precisarem da mesma estrutura visual, extrair somente a moldura e os slots estáveis para um componente visual neutro. O componente de domínio continua responsável por interpretar seus dados, mapear estados, fornecer rótulos, ordenar opções e compor conteúdo específico.

- A abstração visual pode compartilhar superfície, mídia, hierarquia externa, espaçamento e pontos de composição; não deve receber condicionais para distinguir domínios.
- Componentes semânticos mantêm APIs e folhas CSS próprias, usando slots para projetar conteúdo já resolvido.
- Coleções e carrosséis permanecem responsabilidades dos componentes de seção; não pertencem à moldura individual.
- Não confundir componentes visuais compartilhados com componentes de domínio já existentes, como `EntityCard`. Uma nova abstração deve resolver duplicação estrutural concreta sem substituir contratos específicos.
- Alterações na base visual exigem validar todos os consumidores reais, a geometria comum, a semântica de cada domínio, os estados, o disclosure e a responsividade.
- Usar tokens semânticos existentes. Não criar tokens para dimensões estruturais particulares da mídia ou do card.

## 4. Nomenclatura e organização

A nomenclatura proposta para a arquitetura é:

- `--ds-primitive-*` para valores primitivos;
- `--ds-semantic-*` para papéis semânticos;
- `--theme-*` somente para valores de configuração do tema, quando necessário;
- `--ds-component-*` para tokens específicos de componente justificados.

A nomenclatura definitiva deve ser aplicada de forma consistente na implementação e no catálogo. Não manter aliases redundantes indefinidamente. Se uma migração exigir compatibilidade temporária, registrar origem, consumidores e critério de remoção.

Não codificar nomes de temas nos tokens semânticos. Não criar token cujo nome seja apenas uma repetição do seletor CSS que o consome.

## 5. Tipografia

A tipografia é definida por função e hierarquia, não por ajustes arbitrários em cada seletor.

- A fonte normativa dos valores implementados é a seção **Tipografia** de `docs/Design_Tokens.md`; a implementação efetiva permanece em `assets/main.scss`, bloco `:root`.
- A especificação distingue famílias, escala de tamanhos, entrelinhas, pesos, tracking, consumidores reais e valores locais. Não inferir cobertura integral a partir da existência dos tokens.
- `--ds-semantic-font-family-display` representa Manrope para títulos editoriais e destaques; `--ds-semantic-font-family-body` representa a pilha sem serifa funcional para corpo, interface e informação operacional.
- Escalas de tamanho, pesos, entrelinhas e tracking devem ser centralizados quando houver intenção recorrente e consumidores identificáveis.
- Tamanhos fluidos, métricas, tabelas, controles e dimensões tipográficas intrínsecas de componentes podem permanecer locais quando sua função e comportamento justificarem a exceção.
- Valores locais existentes não devem ser convertidos automaticamente para o token numericamente mais próximo. Pesos intermediários, tamanhos e entrelinhas exigem avaliação de hierarquia, densidade, legibilidade e cascata.
- Não criar tokens para cada combinação isolada de peso e tamanho, nem manter tokens sem consumidor apenas por antecipação. Baixa frequência de uso deve ser registrada e avaliada no contexto.
- Não alterar a hierarquia semântica dos headings apenas para obter aparência visual.
- A regra vigente para títulos editoriais é `letter-spacing: normal`; exceções documentadas e tracking positivo de rótulos permanecem restritos às funções descritas no catálogo.
- O padrão do Egito é a referência visual vigente; não manter exceções antigas de outros roteiros como requisito permanente.

A revisão tipográfica deve consultar consumidores reais e distinguir três estados: token implementado, valor local justificado e lacuna/inconsistência a avaliar. Testes de presença/consumo de tokens não demonstram, isoladamente, que todo o legado esteja tokenizado ou visualmente equivalente.

Qualquer alteração tipográfica deve ser validada em desktop, tablet, mobile e mobile estreito, verificando quebras, colisões, legibilidade e paridade entre roteiros-piloto. A atualização da especificação, por si só, não autoriza migração visual em massa.
 
## 6. Documentação de componentes e padrões

O sistema deve documentar componentes e padrões de interface por meio de contratos claros, sem tornar esta Skill dependente de um produto, domínio ou biblioteca específica.

### 6.1 Taxonomia

Classificar cada elemento conforme sua responsabilidade:
- **Componente:** unidade reutilizável com contrato identificável de estrutura, dados e comportamento.
- **Padrão:** solução recorrente de composição ou interação que pode não exigir componente de código.
- **Contêiner:** organiza uma coleção de elementos sem redefinir o contrato dos itens.
- **Primitiva:** elemento visual ou funcional de baixo nível, quando houver necessidade real de padronização.

Não classificar elementos apenas por semelhança visual. Responsabilidades distintas devem continuar distintas; aparência compartilhada, por si só, não justifica unificação de dados, comportamento ou estrutura.

### 6.2 Contrato de componente

A documentação de cada componente deve registrar, conforme aplicável:
1. Nome e responsabilidade.
2. Finalidade e contextos de uso.
3. Estrutura e hierarquia dos elementos.
4. Entradas, saídas e dados necessários.
5. Tokens consumidos e eventuais tokens próprios.
6. Variantes permitidas e critérios para escolhê-las.
7. Estados e comportamento de interação.
8. Comportamento responsivo.
9. Requisitos de acessibilidade.
10. Relações com outros componentes e padrões.
11. Implementação de referência e testes.
12. Status de maturidade e limitações conhecidas.

A ficha deve descrever o contrato, não copiar código-fonte nem duplicar regras de conteúdo pertencentes ao domínio.

### 6.3 Critérios para criar ou extrair componentes

Criar ou extrair um componente quando houver responsabilidade única, contrato estável, reutilização ou complexidade que justifique isolamento, baixo acoplamento e benefício demonstrável de manutenção, teste ou acessibilidade.

Não criar componentes para cada seletor, wrapper ou bloco isolado. Quando apenas valores visuais forem compartilhados, preferir tokens. Quando apenas a composição for recorrente, documentar um padrão antes de introduzir abstração de código.

### 6.4 Variantes e composição

Variantes devem representar diferenças funcionais ou de contexto sustentáveis, não exceções locais sem critério. Evitar componentes genéricos com condicionais excessivas para acomodar responsabilidades distintas.

Composição deve preservar a semântica e o contrato de cada elemento filho. Um contêiner não deve alterar silenciosamente dados, estados ou hierarquia de seus itens.

### 6.5 Estados, responsividade e acessibilidade

Todo contrato deve considerar os estados pertinentes à sua função, incluindo padrão, foco, interação, seleção, desabilitado, carregamento, sucesso e erro quando aplicáveis.

Documentar a adaptação a diferentes larguras, a ordem de leitura, os limites de conteúdo, os comportamentos de mídia e a degradação progressiva. Garantir uso por teclado, semântica apropriada, foco visível, nomes acessíveis e informação que não dependa exclusivamente de cor, forma ou ícone.

### 6.6 Inventário e ciclo de vida

Manter o inventário distinguindo componentes implementados, padrões documentados, candidatos à extração e elementos legados. Registrar implementação de referência, testes, dependências e critério de remoção ou substituição.

O catálogo de componentes de cada produto ou projeto deve permanecer em documento próprio, referenciado por esta Skill, para que princípios genéricos não sejam confundidos com decisões locais.

[Catálogo de Componentes do Planejador de Viagens](./Catalogo_de_Componentes.md) — referência das implementações e contratos específicos deste projeto.



### 6.7 Biblioteca interna de componentes

A biblioteca de componentes do produto pode ser organizada, extraída e estabilizada dentro do próprio repositório sem exigir um segundo projeto consumidor. A decisão de manter componentes visuais separados dos componentes de domínio é arquitetural e independe de distribuição externa.

- Componentes visuais definem apresentação, API, estados e acessibilidade; não interpretam regras de viagem.
- Componentes de domínio interpretam dados e regras do Planejador e compõem componentes visuais.
- Padrões de composição documentam arranjos recorrentes sem exigir extração de código.
- Componentes especializados não devem ser generalizados apenas por semelhança visual.
- Publicar pacote, registry ou repositório independente é uma decisão posterior, baseada em necessidade concreta de distribuição e manutenção.

## 7. Estados, prioridade e alertas

Manter separados os seguintes conceitos:

- **Prioridade editorial:** classificação como imperdível, recomendada ou complementar.
- **Estado operacional:** situação de confirmação, disponibilidade, pendência ou execução.
- **Evidência:** qualidade, origem ou recência da informação.
- **Alerta/condição:** risco, restrição, limitação ou fator que afeta uma decisão.

Não reutilizar a mesma paleta ou componente apenas porque os conceitos podem ter níveis ou cores parecidos. Toda comunicação de estado deve incluir texto; cor e ícone são complementares.

Alertas que possam alterar uma decisão devem ficar diretamente visíveis. Não esconder alergênicos, restrições, riscos ou condições decisórias dentro de disclosures. Conteúdo complementar pode permanecer expansível.

## 8. Tema e integração com JavaScript

CSS e JavaScript devem consumir a mesma configuração de tema.

Para componentes JavaScript:
- Preferir leitura de propriedades customizadas calculadas no elemento ou em seu contexto de tema.
- Não manter cópias literais de cores que também existam no CSS.
- Não inferir o tema por classes com paletas codificadas no script.
- Definir fallback para ausência de propriedade e validar valores antes de passá-los à biblioteca visual.
- A atualização do tema deve atualizar os elementos JS sem exigir uma paleta paralela.

### 8.1 Mapa

O mapa deve respeitar o tema selecionado. A configuração cromática deve contemplar:
- linha da rota;
- marcador principal;
- marcador opcional;
- preenchimentos;
- bordas;
- estados adicionais que venham a ser introduzidos.

A solução deve evitar divergência entre o mapa, os componentes HTML e os tokens semânticos. Não fixar cores de rota ou marcadores em JavaScript.

## 9. Regras para decidir o que tokenizar

Antes de criar ou migrar um valor:

1. Identificar a intenção visual e todos os consumidores.
2. Verificar se já existe token semântico com a mesma função.
3. Comparar valores e contextos; não agrupar valores apenas por serem numericamente iguais.
4. Avaliar tema, contraste, estados e comportamento responsivo.
5. Distinguir intenção compartilhada de geometria intrínseca do componente.
6. Criar token específico de componente apenas quando houver justificativa recorrente.
7. Registrar nome, finalidade, valor por tema, consumidores e exemplos.
8. Migrar consumidores relacionados de forma coerente.
9. Remover tokens antigos somente após busca global e validação de ausência de uso.
10. Atualizar testes e documentação na mesma mudança.

Não tokenizar automaticamente todos os valores literais. Não substituir cores diferentes por um token genérico se isso reduzir contraste ou alterar o significado. Não transformar dimensões estruturais em tokens sem uma necessidade real de compartilhamento.

## 10. Acessibilidade, estados e interação

**Contraste e percepção**
- Texto normal deve atender ao contraste WCAG AA (4,5:1); texto grande, 3:1.
- Os pares de texto e foco com consumidores identificados devem ser verificados por cálculo sobre os valores efetivos dos tokens CSS, resolvendo aliases semânticos até os valores primitivos; não usar razões hardcoded.
- Componentes gráficos e limites de controles necessários à compreensão devem atender aos critérios aplicáveis de contraste não textual.
- Bordas decorativas não devem ser classificadas automaticamente como controles funcionais; avaliar sua função.
- Prioridade, estado, preço, segurança e confirmação não podem depender exclusivamente de cor ou ícone.
- Ícones decorativos acompanhados de texto devem ser ocultados das tecnologias assistivas; ícones informativos precisam de nome acessível.
- Respeitar `prefers-reduced-motion`.

**Foco e operação**
- Links, botões, disclosures e controles devem ser operáveis por teclado e ter foco visível.
- O foco deve manter contraste e não ser cortado por contêineres, `overflow` ou camadas. Os indicadores de foco devem atender a 3:1 contra as superfícies adjacentes aplicáveis.
- Áreas clicáveis devem ter dimensão e espaçamento suficientes para uso por toque.
- Não usar hover como única forma de revelar informação ou ação.
- Interações devem manter comportamento previsível com teclado, toque e leitor de tela.
- Disclosures devem preservar semântica nativa e indicar claramente seu estado.

**Estados de interface**

Os estados de interface são distintos de prioridade editorial, estado do planejamento, evidência e alerta de domínio. Considerar, conforme a função do controle:
- padrão;
- hover, somente como reforço em dispositivos que o suportem;
- foco por teclado, claramente visível;
- pressionado/ativo;
- selecionado ou atual;
- desabilitado;
- carregando;
- sucesso e erro, quando houver operação ou validação.

Regras:
- Links navegam; botões executam ações. Não simular um botão com texto ou elemento não interativo.
- O estado atual de navegação deve ser expresso semanticamente, por exemplo com `aria-current`, além da apresentação visual.
- Controles desabilitados precisam comunicar a condição sem depender apenas de baixa opacidade.
- Estados de carregamento e erro devem preservar contexto e oferecer mensagem compreensível; não substituir silenciosamente conteúdo por uma área vazia.
- Não reduzir texto, ocultar alertas ou cortar conteúdo para acomodar estados ou telas estreitas.

## 11. Responsividade e composição

A responsividade deve ser validada nos componentes e páginas reais, não apenas inferida da existência de media queries.

- Preservar a ordem lógica de leitura.
- Evitar rolagem horizontal da página.
- Permitir quebra de textos longos sem sobreposição.
- Preservar proporções e conteúdo essencial das imagens.
- Reorganizar grids conforme o espaço disponível.
- Não introduzir breakpoints quase coincidentes sem evidência.
- Manter a geometria específica do componente no arquivo CSS próprio, separado do arquivo `.astro`.

Os breakpoints são decisões de implementação documentadas no catálogo técnico. Custom properties não devem ser usadas como valores de breakpoint em media queries.

### 11.1 Mídia, ícones e degradação

**Imagens**
- O componente define proporção, dimensão máxima, comportamento de recorte e alinhamento conforme sua função; não impor uma proporção universal a todas as imagens.
- Usar `object-fit` e ponto de corte que preservem o elemento relevante. Não cortar informação essencial para preencher uma caixa.
- Imagens informativas precisam de texto alternativo adequado; imagens decorativas devem usar alternativa vazia e ser ignoradas por tecnologias assistivas.
- Créditos e licenças seguem o Padrão Visual Compartilhado. Esta Skill governa apenas a apresentação desses créditos.
- Quando a imagem não existir ou falhar, usar fallback coerente com o tipo de conteúdo, sem imagem enganosa nem quebra de layout.
- Reservar espaço para mídia antes do carregamento para reduzir deslocamento de layout. Carregamento prioritário deve ser reservado à mídia principal visível; imagens fora da primeira área podem usar carregamento tardio.
- Não usar a imagem como única fonte de informação sobre preço, horário, acesso, ingredientes, segurança ou disponibilidade.

**Ícones**
- Preferir a biblioteca SVG local aprovada. Não substituir ícones funcionais por emojis, nem introduzir arquivos duplicados com o mesmo significado.
- Tamanho e alinhamento devem seguir o papel do elemento: ícone junto ao rótulo, ícone de ação, ícone decorativo ou ícone de estado.
- Ícones decorativos acompanhados de texto devem ser ocultados das tecnologias assistivas. Ícones que comunicam informação sem texto equivalente precisam de nome acessível.
- A cor deve vir do token semântico adequado, exceto quando o ativo tiver uma regra explícita de identidade aprovada e documentada.

**Fallback e degradação**
- Ausência de imagem, JavaScript, biblioteca externa ou serviço de mapas não pode tornar o conteúdo essencial inacessível.
- Mapas devem manter alternativa textual útil; controles dependentes de JavaScript não devem aparentar funcionar quando a dependência não carregou.
- Fallbacks devem preservar hierarquia, dimensões razoáveis e contexto do conteúdo.
- Erros de carregamento devem ser distinguíveis de ausência intencional de dado.
- Dependências externas devem ter fallback ou mensagem de indisponibilidade e não podem ser tratadas como garantidas.

## 12. Testes e critérios de aceitação

A validação deve combinar camadas complementares:

### 12.1 Testes de tokens e temas
- Verificar definição e consumo dos tokens.
- Detectar valores literais recorrentes não justificados.
- Verificar ausência de referências a tokens removidos.
- Testar troca de tema e fallback.
- Confirmar que CSS e JavaScript recebem os mesmos valores semânticos.

### 12.2 Testes de contrato dos componentes
- Confirmar a taxonomia e os usos permitidos.
- Verificar que `Chip` e `Indicator` não compartilham variante ou contrato genérico.
- Confirmar que componentes com apresentação compartilhada preservam os dados e as regras próprias de cada domínio.
- Confirmar a hierarquia e posição do conteúdo de `Indicator`.
- Garantir que alertas decisórios estejam fora de disclosures.

### 12.3 Testes estruturais e de acessibilidade
- Verificar semântica HTML, nomes acessíveis, imagens alternativas e hierarquia de headings.
- Testar foco, teclado e disclosures.
- Testar alertas e estados sem depender apenas de cor.
- Verificar redução de movimento.

### 12.4 Testes em navegador
- Validar desktop, tablet e mobile em viewports representativos.
- Capturar screenshots de referência para componentes principais e estados.
- Verificar clipping, sobreposição, quebras, contraste computado e legibilidade.
- Testar troca de tema com mapa carregado.
- Testes estáticos de strings e HTML não substituem validação real em navegador.

A aprovação de uma migração deve registrar testes executados, resultados, limitações e evidências visuais. Não declarar validação visual se apenas testes estáticos foram executados.


## 12.5 Fiscalização automatizada obrigatória de Design Tokens

A política de tokens é normativa e sua aplicação deve ser verificada por código. Revisão humana e instruções desta Skill não substituem a fiscalização automatizada.

- O validador oficial é `scripts/validate_design_tokens.py`; seus testes de regressão ficam em `tests/test_validate_design_tokens.py`.
- Declarações visuais em CSS/SCSS e estilos inline devem consumir `--ds-semantic-*`, `--ds-component-*` ou `--theme-*`. Valores concretos ficam na definição central de tokens.
- A análise ocorre por declaração/propriedade. A presença de um token em outra propriedade do mesmo seletor não torna o bloco conforme.
- A CI verifica as linhas adicionadas em CSS/SCSS, includes e layouts contra a base da alteração. Novas violações bloqueiam a integração.
- O modo `--report` inventaria o legado para orientar migração progressiva; relatório não equivale a aprovação nem permite novas ocorrências.
- Geometria estritamente estrutural (por exemplo, dimensões particulares de grid e proporções de mídia) não é automaticamente tratada como token visual. Tipografia, cores, espaçamento, bordas, raios, sombras, foco e movimento são fiscalizados.
- Exceções devem ser formalizadas com escopo estreito e justificativa verificável. Não usar comentários genéricos, allowlists por componente ou exclusões globais.
- Ao adicionar uma propriedade visual legítima ainda não coberta, criar primeiro o token central e documentá-lo em `docs/Design_Tokens.md`; não enfraquecer o validador.
- O relatório automatizado não substitui inspeção de CSS compilado, testes em navegador ou revisão visual desktop/mobile.

A validação obrigatória executa os testes unitários e `python scripts/validate_design_tokens.py --changed-only <base-sha>` no contexto de PR. O inventário completo é executado com `--report`.


### 12.6 Organização de componentes Astro e CSS

No Astro Preview, cada componente reutilizável deve manter sua implementação em uma pasta própria, com arquivos separados para estrutura e apresentação:

```text
components/
  ComponentName/
    ComponentName.astro
    ComponentName.css
```

- O arquivo `.astro` contém estrutura, semântica, composição, props e lógica necessária à renderização; não contém definições CSS.
- O arquivo `.css` contém a apresentação do componente: layout, geometria, responsividade, estados, animações e ajustes tipográficos.
- O componente importa explicitamente seu CSS, por exemplo `import "./ComponentName.css";`, para que a cadeia de build do Astro processe e associe os estilos.
- Cada componente mantém seu próprio CSS junto ao respectivo arquivo Astro. Não criar um arquivo CSS único por página nem concentrar os estilos específicos de todos os componentes em `assets/main.scss`.
- Tokens, temas, resets, estilos globais e regras genuinamente compartilhadas permanecem na camada global da aplicação, atualmente `assets/main.scss`.
- Componentes não devem importar arquivos internos de outros componentes nem depender de seletores que atravessem seus limites. Compartilhamento visual deve usar tokens, padrões ou abstrações justificadas.
- É proibido declarar blocos `<style>` — inclusive variantes global/scoped — em arquivos `.astro`, usar atributos `style=""`, CSS-in-JS ou injetar regras CSS por scripts/HTML gerado.
- A política de tokens desta Skill aplica-se igualmente aos arquivos CSS dos componentes. Geometria estrutural exclusiva pode usar valores próprios justificados; cores, tipografia, espaçamento, bordas, raios, foco e movimento devem consumir tokens quando houver papel semântico adequado.
- Valores dinâmicos devem ser representados por classes ou atributos semânticos e resolvidos no CSS do componente ou na camada global, nunca por estilos inline.

A CI deve bloquear blocos `<style>` e atributos `style` em arquivos `.astro`, além de fiscalizar declarações visuais sem tokens nos arquivos CSS dos componentes. A revisão visual não substitui essas verificações estruturais.

## 13. Processo de migração e governança

A evolução da biblioteca interna pode ocorrer no mesmo repositório e não depende de um segundo consumidor. Distribuição externa não é consequência automática da extração interna.

Cada migração deve seguir esta sequência:

1. Consultar a versão mais recente dos arquivos envolvidos.
2. Identificar consumidores, variantes, regras de domínio e testes existentes.
3. Registrar a matriz de origem, token atual, destino, escopo e justificativa.
4. Aprovar alterações arquiteturais ou estruturais antes de implementá-las.
5. Migrar tokens e consumidores sem alterar conteúdo de domínio indevidamente.
6. Atualizar documentação e Skills relacionadas, eliminando instruções contraditórias.
7. Executar testes estruturais, de contrato, acessibilidade e navegador aplicáveis.
8. Conferir visualmente os componentes e páginas de referência.
9. Revisar os arquivos modificados e informar precisamente o que mudou.

O Egito é a referência visual vigente. Roteiros ainda não migrados devem ser identificados como legado pendente, não usados para perpetuar regras conflitantes no Design System. A migração de outros roteiros deve ocorrer em trabalho próprio, após o sistema-base estar validado.

Não mesclar PR nem alterar a estrutura do Atlas mestre como consequência automática de uma migração visual. Preservar decisões de conteúdo e planejamento.

## 14. Documentação relacionada

- [Design Tokens — Sistema Visual](./Design_Tokens.md): catálogo e valores implementados.
- [Padrão Visual Compartilhado](./Padrao_Visual_Compartilhado.md): princípios visuais e editoriais transversais.
- [Skill — Apresentação Editorial de Roteiros](./Skill_Apresentacao_Editorial_de_Roteiros.md): composição e publicação web.
- [Skill — Guia de Atrações por Cidade](./Skill_Guia_de_Atracoes_por_Cidade.md): conteúdo e dados de atrações.
- [Skill — Guia de Gastronomia Local](./Skill_Guia_de_Gastronomia_Local.md): pratos, bebidas e restaurantes.
- [Skill — Guia de Hospedagem por Cidade](./Skill_Guia_de_Hospedagem_por_Cidade.md): pesquisa e dados de hospedagem.

---

- **1.4 — 17/12/2026:** esclarece a distinção entre nomes `--atlas-*` existentes e nomenclatura-alvo `--ds-*`; consolida acessibilidade, estados e interação; corrige a formatação do histórico.
- **1.3 — 17/12/2026:** generaliza a documentação de componentes e separa os contratos específicos do Planejador de Viagens em catálogo próprio.
- **1.2 — 17/12/2026:** revisão intermediária de catálogo, posteriormente separado da Skill para preservar seu escopo genérico.
- **1.1 — 16/12/2026:** amplia a taxonomia para componentes estruturais, navegação, percurso e informação operacional; distingue componentes implementados, padrões documentados, candidatos e legado; acrescenta critérios de extração, estados de interação, mídia, ícones e degradação progressiva.
- **1.0 — 16/12/2026:** criação da Skill de Sistema de Design após aprovação da arquitetura e da matriz da Issue #228. Estabelece camadas de tokens, temas, contratos visuais, integração CSS/JavaScript, acessibilidade, testes e governança de migração.

## 13. Migração dos componentes gerais

Os componentes gerais devem consumir os tokens semânticos já existentes sempre que a intenção coincidir: pesos funcionais, espaçamentos recorrentes, raios, espessura de borda, estados, foco e movimento. Não criar aliases para valores apenas próximos. Geometria de composição (proporção de mídia, dimensões de mapa, grids e breakpoints) permanece no contrato local quando não houver recorrência semântica demonstrada.

Manter explicitamente distintos o estado operacional do roteiro, a prioridade editorial, os fatos descritivos de região e a severidade de alertas e condições decisórias. Não converter esses conceitos em Chip ou Indicator por conveniência visual. Conteúdo decisório permanece visível fora de disclosures. A preferência `prefers-reduced-motion` deve reduzir animações e transições não essenciais sem remover feedback ou estados.

**Histórico:** **1.6 — 18/12/2026:** define a biblioteca interna como objetivo independente de segundo consumidor e separa componentes visuais, componentes de domínio e distribuição externa.

**1.5 — 17/12/2026:** atualiza a nomenclatura tipográfica para `--ds-semantic-*` e consolida os limites de migração dos componentes gerais.

## 12. Contratos visuais compartilhados: Chip e Indicator

A biblioteca interna mantém dois contratos distintos, sem variante híbrida:

- **Chip** (_includes/components/chip.html): metadado compacto em cápsula, com ícone à esquerda quando aplicável, valor textual e nota opcional. Seu contrato visual compartilhado é definido uma única vez no componente e consumido por componentes de domínio. FoodCard, RestaurantCard e StayCard preservam conteúdo, rótulos, quantidade, ordem, notas e regras próprios; não devem criar sobrescritas locais de aparência.
- **Indicator** (_includes/components/indicator.html): informação estruturada nos cards de domínio, com rótulo, valor e nota à esquerda e ícone à direita, em caixa retangular. Não possui variante Chip nem variante financeira.
- Em ExperienceCard com um único Indicator, o item ocupa 100% da largura disponível. Com dois Indicators, cada item ocupa metade da largura útil, em duas colunas iguais; até 640px, os itens são empilhados em uma coluna e cada um ocupa 100%. Coleções com três ou mais Indicators mantêm a distribuição responsiva atual. A regra pertence ao contrato visual compartilhado, não a ajustes locais dos cards.
- **TripFact** (_includes/trip/trip-fact.html): fato geral e não financeiro da síntese da viagem, como duração, noites, bases, período e origem/retorno.
- **FinancialIndicator** (_includes/trip/financial-indicator.html): orçamento global da viagem, com rótulo, valor, escopo e ressalva próprios. Não é uma variante de Indicator e não recebe destaque visual exclusivo: compartilha com TripFact superfície, borda, tipografia, espaçamento e alinhamento.
- **BudgetCategory** (_includes/trip/budget-category.html): item da decomposição do orçamento, com ícone semântico específico para a natureza do custo.

A escolha depende da função da informação, não da semelhança superficial. TripFacts é componente de domínio que compõe TripFact para fatos gerais e FinancialIndicator para orçamento. Os dois mantêm contratos semânticos distintos, mas a apresentação dos seis itens é visualmente uniforme: mesmo fundo, borda, tipografia, peso, espaçamento e alinhamento. O orçamento não deve se destacar por tamanho de fonte, superfície ou borda; escopo e ressalvas são comunicados pelo conteúdo. BudgetCategory apresenta a composição financeira; Indicator permanece nos cards de domínio. Não unificar esses contratos em variantes de um componente genérico. Componentes de domínio fornecem dados e contexto; componentes visuais controlam apresentação e acessibilidade.

Na revisão de uma alteração, verificar todos os consumidores do contrato compartilhado, remover sobrescritas locais redundantes e validar quebra de texto, alinhamento, nomes acessíveis, tooltip complementar e comportamento em desktop/mobile. O padrão visual vigente de Chip usa os tokens semânticos documentados no catálogo; não copiar valores literais para as Skills.

**Histórico:** **1.6 — 18/12/2026:** formaliza os contratos independentes de Chip e Indicator e a regra de unificação visual entre domínios.

## 13. Contrato definitivo de Chip — ícone e texto principal

Chip é um metadado compacto de uma única linha lógica: ícone decorativo opcional e texto principal. Não admite nota, descrição, legenda auxiliar, segundo valor nem conteúdo em segunda linha. Não acrescentar texto auxiliar para compensar falta de contexto; informação explicativa pertence ao conteúdo do componente de domínio ou a outro componente apropriado.

O texto principal é obrigatório. O ícone, quando presente, usa `alt=""` e `aria-hidden="true"`. Rótulos semânticos de categoria podem compor o nome acessível e o tooltip, mas não devem introduzir uma segunda linha ou conteúdo visual adicional. O componente visual não deve aceitar parâmetro de nota.

O contrato visual deve manter alinhamento central, espaçamento interno consistente e quebra externa controlada pelo layout do grupo. Não usar `small`, margens tipográficas implícitas nem estilos de nota no Chip. Indicator permanece o componente de informação estruturada com rótulo, valor, nota e ícone contextual.

**Histórico:** **1.7 — 18/12/2026:** simplifica Chip para ícone decorativo opcional e texto principal obrigatório, removendo texto auxiliar e suporte a segunda linha.

**Seleção de variante de InfoSection**
- `default` é o padrão para conteúdo descritivo, factual e operacional.
- `highlight` é ênfase informativa para orientação contextual (por exemplo, localização de oferta e integração de uma atração ao roteiro), não um estado de risco.
- A seleção pertence ao componente de domínio; o componente visual não infere intenção pelo conteúdo.
- Não usar `highlight` para substituir Alert nem para elevar visualmente todos os campos de um card. Preço, horários, contato, fontes e condições comparativas permanecem `default` salvo orientação explícita com propósito próprio.

### Alert e InfoSection — contratos visuais consolidados

**Histórico:** **2.0 — 18/12/2026:** restringe a API de InfoSection, explicita o slot HTML e centraliza a apresentação de título/conteúdo no componente.

**Histórico:** **1.9 — 18/12/2026:** formaliza API, fallback, semântica e tokens próprios de severidade do componente Alert.

**Histórico:** **1.8 — 18/12/2026:** define critérios semânticos para a seleção de `InfoSection` `default` e `highlight`.

**PracticalInfoCard e EmergencyContact**
- PracticalInfoCard usa a superfície e tipografia já definidas para cards práticos, sem criar tokens ou variantes locais. O ícone é decorativo; título e conteúdo são obrigatórios; a grade preserva uma coluna em telas estreitas.
- EmergencyContact reutiliza a composição visual de contatos do piloto Egito, com nome, número/canal, cobertura e nota; contatos consulares recebem largura total. Não colorir por nível de urgência nem ocultar divergências de fonte.
- Ambos devem manter tokens semânticos, quebra de texto, ordem de leitura e foco/links acessíveis.

**Alert**
- Usar `components/alert.html` para painéis de condição, restrição e risco.
- A camada de domínio determina se a situação é neutra, warning ou critical e fornece título/conteúdo; Alert apenas apresenta esses dados.
- Conteúdo decisório permanece visível fora de `details`. Não classificar trade-offs cotidianos como alerta por padrão.
- A API aceita somente `neutral` (padrão/fallback), `warning` ou `critical`; `title` é opcional (padrão “Atenção”), `content` é obrigatório e `class` serve apenas à composição do domínio.
- Neutral e warning usam `role="note"`; critical usa `role="alert"` com anúncio assertivo.
- Warning usa tokens semânticos warning; critical usa tokens semânticos danger. Não usar cor como único indicador.

- `VisaCard` (condições de entrada e visto) usa `InfoSection` para modalidade, custo, validade e documentos; o ícone é resolvido pelo domínio `visa`, sem repetição entre os quatro fatos do mesmo cartão.
- A exigência de entrada é semântica e explícita nos dados (`requirement_state`): `required`, `exempt`, `conditional` ou `unconfirmed`. O VisaCard comunica a regra aplicável ao viajante brasileiro, não o andamento de solicitação ou emissão individual. O componente mapeia `required` para “Visto obrigatório” (warning), `exempt` para “Dispensa de visto” (positive), `conditional` para “Verificar condições de visto” (warning) e `unconfirmed` para “Exigência não confirmada” (neutral). Não usar `status_state`, `success/progress/warning/neutral` como API de domínio do visto, nem inferir a exigência pela redação livre.
**InfoSection**
- API permitida: `title` e `content_html` obrigatórios; `icon_src` opcional e decorativo; `title_tag` limitado a `p` ou headings `h2`–`h6`; `content_layout` limitado a `stack` (padrão) ou `inline`; `variant` limitado a `default` (padrão) ou `highlight`; `modifier` opcional para classe de composição do domínio.
- O componente não aceita classes independentes para título e conteúdo. Tipografia, espaçamento, cabeçalho e slot pertencem ao contrato visual compartilhado; os consumidores estilizam apenas o contexto por meio de `modifier`.
- Tag desconhecida retorna a `p`; layout desconhecido retorna a `stack`; variante desconhecida retorna a `default`. Sem título ou slot, não renderiza.
- `highlight` enfatiza orientação/contexto informativo com superfície suave e borda lateral de acento, sem semântica de alerta.
- O consumidor escolhe o nível semântico do título conforme a hierarquia real; não selecionar heading pela aparência. O ícone é decorativo e ignorado por tecnologia assistiva.
- `content_html` é slot HTML confiável preparado pelo chamador. Nunca passar texto externo não sanitizado. InfoSection não decide conteúdo, ordem, quantidade, ícone ou hierarquia editorial.


- **2.1 — 18/12/2026:** estabelece fiscalização automatizada por declaração, testes de regressão e bloqueio de novas violações na CI.


**Histórico:** **2.2 — 21/12/2026:** separa TripFact, FinancialIndicator e BudgetCategory do contrato visual genérico Indicator; registra TripFacts como componente de domínio que compõe componentes visuais especializados.


### 2.3 — 21/12/2026: componentes de informações práticas e emergência

- Registra os contratos visuais de PracticalInfoCard e EmergencyContact, com composição responsiva e uso de tokens existentes.


### 2.6 — 22/12/2026: largura responsiva para coleções de um ou dois Indicators

- Regra original, posteriormente revisada pela seção 2.7: limitava cada Indicator a 25% em desktop, 50% em tablet e 100% em mobile para coleções com um ou dois itens.
- A regra de dois itens identificava exatamente dois filhos por `:nth-child(2):last-child`, sem alterar grids de três ou mais itens.

### 2.7 — 30/12/2026: uso integral da largura para um ou dois Indicators

- Um único item ocupa toda a largura útil do grupo.
- Dois itens compartilham a largura em duas colunas iguais; em viewports de até 640px, são empilhados e ocupam 100% cada.
- Coleções com três ou mais itens preservam a grade responsiva existente.

## Governança visual das tags semânticas

A apresentação visual das tags deve consumir estados semânticos explícitos definidos pelos contratos de domínio. O componente visual não interpreta palavras, não infere estados e não decide recomendações.

- Cada variante cromática corresponde a um estado/família documentado e mantém texto visível e acessível; cor nunca é o único sinal.
- A variante da tag e a superfície do card são independentes. O contrato pode destacar a superfície apenas da opção preferencial, mantendo as demais neutras.
- Usar tokens semânticos existentes para texto, superfície, borda, foco e estados; não introduzir cores ou espaçamentos locais para resolver uma família isolada.
- A tag deve manter dimensões compactas e permitir quebra/expansão sem sobrepor preço, título ou outros metadados.
- Complementos textuais são opcionais e não devem ser inseridos pelo componente. A camada visual recebe o rótulo já resolvido pelo domínio.
- Validar contraste, foco, leitura por tecnologia assistiva, conteúdo longo, ausência de rótulo, estados inválidos e responsividade em desktop e mobile.

Não reutilizar o componente de tag para Chips, Indicators ou Alerts: cada um conserva sua semântica e seu contrato visual.


### ClassificationBadge — rótulo de classificação

- `ClassificationBadge` é um componente visual compartilhado para apresentar rótulos curtos de classificação já resolvidos pela camada de domínio. Sua implementação existe nos renderers Astro (`components/ClassificationBadge/ClassificationBadge.astro`, com CSS externo) e Liquid (`_includes/components/classification-badge.html`).
- A API recebe `label` e `tone`; tons permitidos: `neutral`, `positive`, `info`, `warning`, `emphasis` e `muted`. `class` é reservado à composição contextual.
- O componente não interpreta prioridade, evidência, disponibilidade, recomendação ou estado operacional. Não transforma palavras em estados, não cria rótulos, não adiciona complementos e não controla a superfície do card.
- O domínio escolhe o rótulo e o tom; o componente visual apenas apresenta. Variantes do badge e destaque do card são decisões independentes.
- O rótulo é texto visível e acessível. Tom desconhecido ou ausente retorna a `neutral`; rótulo vazio não renderiza.
- Não reutilizar para Chip, Indicator ou Alert. Usar tokens semânticos para tipografia, espaço, borda, raio, superfície e texto.


### Letter-spacing e hierarquia tipográfica

- Componentes editoriais (títulos globais, títulos de capítulo, seção, subseção, cards, regiões e heros de roteiro/catálogo) devem usar `letter-spacing: normal`. Não aplicar tracking negativo para compensar fonte, escala, peso, largura ou diferenças entre roteiros.
- Resolver hierarquia tipográfica pela família, escala, peso e line-height definidos no sistema de tokens. Valores locais de tracking não substituem decisões tipográficas estruturais.
- Tracking negativo não é permitido em componentes editoriais. Sua introdução exige justificativa visual documentada, escopo estritamente local e revisão explícita.
- Exceções legadas atualmente preservadas após revisão: `.site-title` (wordmark/nome do Atlas, identidade do cabeçalho) e `.overview-stat strong` (dígitos de destaque; requer validação visual específica antes de eventual remoção). Não propagar essas exceções a outros componentes nem convertê-las em tokens globais.
- Mudanças de tipografia devem ser validadas em desktop, tablet, mobile e mobile estreito, verificando quebras, colisões, legibilidade e paridade entre roteiros-piloto.




## 12. Governança de implementação e manutenção

### 12.1 Estado real versus arquitetura-alvo

A arquitetura distingue tokens primitivos, tokens semânticos, papéis de tema e componentes. A implementação atual possui uma configuração de tokens em `:root`; os papéis `--theme-*` existentes atendem principalmente à configuração do mapa Atlas. Não há evidência, apenas pela existência desse namespace, de um sistema completo com múltiplos temas intercambiáveis. Documentação e decisões devem nomear separadamente o que está implementado e o que é capacidade arquitetural desejada.

### 12.2 Regra para valores locais

Não tratar toda declaração literal como violação. Classificar antes de migrar:
- **Estrutura/geométrica:** grids, breakpoints, proporções e dimensões de mídia, posicionamento, recorte, overflow, largura/altura intrínseca e alinhamentos próprios podem ser específicos do componente e devem ser declarados no arquivo `.css` próprio, separado do `.astro`.
- **Composição contextual:** espaçamentos e dimensões pontuais podem permanecer locais quando definem uma composição única; recorrência com a mesma intenção exige avaliar tokens existentes.
- **Linguagem visual compartilhada:** cores, papéis tipográficos, raios, bordas, sombras, foco e movimento recorrentes devem consumir tokens semânticos. Novos valores literais exigem justificativa documentada.
- **Exceção visual localizada:** gradientes, overlays e efeitos específicos podem permanecer locais quando não houver papel semântico adequado, desde que seletor, finalidade, consumidor e motivo sejam registrados.

A regra é por intenção, não por igualdade numérica. Dois valores iguais podem ter funções distintas; valores próximos não devem ser unificados automaticamente.

### 12.3 Fiscalização e limites dos testes

`scripts/validate_design_tokens.py` fiscaliza propriedades visuais reconhecidas no escopo de `assets`, `_includes` e `_layouts`. O modo `--changed-only` avalia linhas adicionadas no diff; o modo `--report` inventaria ocorrências existentes sem tratá-las como aprovação ou falha automática. A fiscalização não certifica todos os arquivos, propriedades, valores de JavaScript ou combinações visuais do produto. Mudanças fora do escopo automatizado exigem revisão explícita.

Os testes de contraste verificam os pares documentados e os seletores/componentes que o teste identifica. Eles não demonstram que toda combinação de cor presente no site foi inventariada, nem substituem revisão visual e avaliação de acessibilidade em contexto real.

### 12.4 Processo para exceções e novos tokens

Toda exceção ou proposta deve registrar:
1. intenção visual e consumidores atuais;
2. token semântico existente considerado e razão para não reutilizá-lo;
3. justificativa de recorrência ou singularidade;
4. impacto em temas, estados, contraste e responsividade;
5. testes e validação pertinentes;
6. documentação de manutenção e critério para revisão/remoção.

Criar token semântico apenas para papel reutilizável identificável. Criar token `--ds-component-*` somente quando o valor pertencer ao contrato estável do componente e não for um papel transversal. Não criar token preventivo para geometria, nem generalizar componente por semelhança visual.

### 12.5 Independência da publicação

O Design System governa valores, contratos visuais, acessibilidade e comportamento de componentes; não depende de Markdown, Liquid, Jekyll, Astro ou de uma estratégia de autoria/publicação. A camada de publicação pode mudar sem redefinir a semântica visual. Decisões sobre fonte de conteúdo, renderer e composição editorial pertencem às frentes próprias de arquitetura editorial/publicação.

## Histórico de revisão
- **3.4 — 27/12/2026:** define organização por pasta de componente com arquivos `.astro` e `.css` separados; mantém tokens e estilos globais na camada global e exige validação automatizada.


- **3.2 — 26/12/2026:** consolida governança de valores locais, limites da fiscalização, distinção entre arquitetura de temas e implementação atual e independência da publicação.
- **3.1 — 26/12/2026:** estabelece cálculo automatizado de contraste sobre os valores efetivos dos tokens CSS e explicita os limites aplicáveis a texto e foco.
- **3.0 — 26/12/2026:** atualiza a referência à migração de tokens para refletir a conclusão dos Lotes A–E e elimina a orientação em tempo futuro que mantinha a Issue #228 artificialmente aberta.
