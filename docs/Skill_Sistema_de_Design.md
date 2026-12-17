---
layout: page
title: "Skill — Sistema de Design"
permalink: /metodo/sistema-de-design/
---

# Skill — Sistema de Design

**Versão:** 1.0  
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
- Geometria e layout específicos permanecem locais quando não representam uma intenção reutilizável.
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

## 4. Nomenclatura e organização

A nomenclatura proposta para a arquitetura é:

- `--ds-primitive-*` para valores primitivos;
- `--ds-semantic-*` para papéis semânticos;
- `--theme-*` somente para valores de configuração do tema, quando necessário;
- `--ds-component-*` para tokens específicos de componente justificados.

A nomenclatura definitiva deve ser aplicada de forma consistente na implementação e no catálogo. Não manter aliases redundantes indefinidamente. Se uma migração exigir compatibilidade temporária, registrar origem, consumidores e critério de remoção.

Não codificar nomes de temas nos tokens semânticos. Não criar token cujo nome seja apenas uma repetição do seletor CSS que o consome.

## 5. Tipografia

A tipografia deve ser definida por função e hierarquia, não por ajustes arbitrários em cada seletor.

- `--atlas-font-display` representa Manrope para títulos editoriais e destaques definidos pela hierarquia vigente.
- `--atlas-font-body` representa a família funcional sem serifa para corpo, interface e informação operacional.
- Escalas de tamanho, pesos e entrelinhas devem ser centralizados quando houver intenção recorrente.
- Tamanhos fluidos e dimensões tipográficas intrínsecas de um componente podem permanecer locais quando justificadas.
- Não criar tokens para cada combinação isolada de peso e tamanho.
- Não alterar a hierarquia semântica dos headings apenas para obter aparência visual.
- O padrão do Egito é a referência vigente; não manter exceções antigas de outros roteiros como requisito permanente.

## 6. Taxonomia e contratos visuais

Os nomes e responsabilidades vigentes são:

| Componente | Domínio | Responsabilidade |
|---|---|---|
| `HighlightCard` | Atrações | Ficha editorial de destaque, com descrição, mídia, indicadores e detalhes. |
| `ListItemCard` | Comidas e bebidas | Ficha de item gastronômico, com dados e detalhes próprios. |
| `EntityCard` | Restaurantes e hospedagens | Apresentação visual compartilhada de entidades, preservando dados e regras de domínio próprios. |
| `Chip` | Comidas, restaurantes e hospedagens | Metadado compacto com estrutura, apresentação e comportamento compartilhados. |
| `Indicator` | Atrações | Informação estruturada com rótulo, valor, nota opcional e ícone. |
| `CardList` | Contêiner | Agrupamento/listagem de cards; não é um tipo de card individual. |

### 6.1 EntityCard

Restaurantes e hospedagens compartilham o contrato visual de `EntityCard`, mas não o contrato de conteúdo.

- Campos, evidências, fontes, condicionais e regras de domínio continuam específicos.
- Compartilhar apresentação não autoriza unificar árvores DOM, includes Liquid ou dados.
- Alterações visuais comuns devem ser feitas de forma controlada, sem efeitos colaterais sobre a lógica de cada domínio.

### 6.2 ListItemCard e HighlightCard

- `ListItemCard` atende comidas e bebidas.
- `HighlightCard` atende atrações e mantém maior destaque editorial.
- Não usar esses nomes como sinônimos genéricos de card.
- Não elevar ou reduzir a hierarquia editorial apenas para uniformizar dimensões.

### 6.3 Chip e Indicator são componentes distintos

`Chip` e `Indicator` não são variantes de um componente genérico.

**Chip**
- Metadado compacto.
- Apresentação em linha e formato de cápsula conforme o padrão aprovado.
- Ícone à esquerda quando aplicável.
- Texto e quebras devem permanecer legíveis em telas estreitas.
- Utilizado por comidas/bebidas, restaurantes e hospedagens.

**Indicator**
- Informação estruturada e decisória de atração.
- Rótulo, valor e nota auxiliar opcional na coluna textual.
- Ícone à direita, alinhado ao topo.
- Nota abaixo do valor, alinhada à coluna textual.
- Caixa retangular com cantos arredondados, fundo de card e borda discreta.
- Não deve oferecer uma variante visual chamada `chip`.

A função determina o componente. Não converter um indicador em chip apenas para reduzir espaço, nem usar um chip para representar uma informação que exige rótulo e nota estruturados.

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

## 10. Acessibilidade e interação

- Texto normal deve atender ao contraste WCAG AA (4,5:1); texto grande, 3:1.
- Componentes gráficos e limites de controles necessários à compreensão devem atender aos critérios aplicáveis de contraste não textual.
- Bordas decorativas não devem ser classificadas automaticamente como controles funcionais; avaliar sua função.
- Prioridade, estado, preço, segurança e confirmação não podem depender exclusivamente de cor ou ícone.
- Ícones decorativos acompanhados de texto devem ser ocultados das tecnologias assistivas; ícones informativos precisam de nome acessível.
- Links, botões, disclosures e controles devem ser operáveis por teclado e ter foco visível.
- O foco deve manter contraste e não ser cortado por contêineres.
- Disclosures devem preservar semântica nativa e indicar claramente seu estado.
- Respeitar `prefers-reduced-motion`.
- Não reduzir texto, ocultar alertas ou cortar conteúdo para caber em telas estreitas.

## 11. Responsividade e composição

A responsividade deve ser validada nos componentes e páginas reais, não apenas inferida da existência de media queries.

- Preservar a ordem lógica de leitura.
- Evitar rolagem horizontal da página.
- Permitir quebra de textos longos sem sobreposição.
- Preservar proporções e conteúdo essencial das imagens.
- Reorganizar grids conforme o espaço disponível.
- Não introduzir breakpoints quase coincidentes sem evidência.
- Manter geometria local quando ela expressar uma necessidade específica do componente.

Os breakpoints são decisões de implementação documentadas no catálogo técnico. Custom properties não devem ser usadas como valores de breakpoint em media queries.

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
- Confirmar que restaurantes e hospedagens compartilham apresentação de `EntityCard`, sem perder seus campos e regras próprios.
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

## 13. Processo de migração e governança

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

- **1.0 — 16/12/2026:** criação da Skill de Sistema de Design após aprovação da arquitetura e da matriz da Issue #228. Estabelece camadas de tokens, temas, contratos visuais, integração CSS/JavaScript, acessibilidade, testes e governança de migração.
