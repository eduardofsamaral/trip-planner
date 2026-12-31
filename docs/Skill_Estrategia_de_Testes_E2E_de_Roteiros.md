---
layout: page
title: "Skill — Estratégia de Testes E2E de Roteiros"
permalink: /metodo/skill-estrategia-testes-e2e-roteiros/
---

# Skill — Estratégia de Testes E2E de Roteiros

**Versão:** 1.1  
**Status:** normativa  
**Escopo:** todos os roteiros publicados ou em prévia Astro, novos ou legados, e toda migração que altere sua apresentação.  
**Aplicação:** obrigatória para criação, refatoração, correção ou ampliação de testes de páginas de viagem.

## 1. Objetivo e princípio fundamental

A suíte deve revelar defeitos de cada domínio de um roteiro na mesma execução, sem que uma falha em uma área impeça o diagnóstico das demais.

Um teste representa um contrato ou comportamento independente. Não deve representar a página inteira como uma sequência de verificações sem fronteiras diagnósticas.

A estratégia vale para todos os roteiros. As regras de domínio são universais, mas a migração e a adequação de cada roteiro acontecem no escopo próprio de sua migração; não antecipar mudanças de conteúdo ou estrutura em roteiros ainda legados apenas para uniformizar testes.

## 2. Organização obrigatória por domínio

Organizar os testes em casos independentes, conforme os domínios efetivamente presentes no roteiro:

- **Estrutura e identidade:** rota, título, hero, resumo e composição geral.
- **Cidades-base e agrupamentos:** bases, localidades, ordem e distribuição das visitas.
- **Atrações:** inventário, cidade/base, categorias, indicadores, imagens, duração, acesso, preços e detalhes.
- **Excursões e bate-voltas:** origem, destino, elegibilidade, tempos, links e detalhes.
- **Transporte e deslocamentos:** trechos, alternativas, duração, conexões, custos e interação dos componentes.
- **Gastronomia:** inventário de pratos, ingredientes, classificações, imagens e interações.
- **Restaurantes:** inventário e atributos editoriais efetivamente publicados.
- **Hospedagem:** inventário, localização, classificação e critérios apresentados.
- **Preparação da viagem:** documentos, segurança, contatos de emergência e informações práticas.
- **Execução do roteiro:** dias, sequência, pernoites e distribuição temporal.
- **Orçamento:** totais, categorias, moeda e consistência dos agregados.
- **Navegação e interações:** abas, âncoras, carrosséis, filtros, links e teclado.
- **Acessibilidade:** semântica, nomes acessíveis, foco e auditoria automatizada.
- **Responsividade:** overflow, adaptação e legibilidade em viewports relevantes.

Não criar casos vazios para domínios ausentes. Se um domínio ainda não existe no roteiro, sua ausência só deve ser testada quando isso representar um contrato explícito (por exemplo, estado de migração ou conteúdo deliberadamente indisponível).

Um teste pode agrupar várias asserções quando todas verificam o mesmo contrato. Exemplos: título, texto e atributos de um mesmo indicador; ou estado selecionado, painel e navegação por teclado de uma mesma aba.

## 3. Independência e isolamento

- Cada caso deve executar sua própria navegação/preparação e não depender da ordem de outro caso.
- Usar um contexto/página isolado por teste, conforme o fixture padrão do Playwright.
- Não usar `test.describe.serial` nem estado mutável compartilhado para encadear domínios independentes.
- Não colocar atrações, gastronomia, hospedagem e demais domínios em um único teste monolítico.
- Não usar uma asserção inicial ampla como pré-condição para executar todas as demais verificações da página.
- Não capturar exceções para continuar silenciosamente, nem esconder falhas em helpers.
- Helpers devem reduzir duplicação de setup e seletores; não devem ocultar a responsabilidade do teste nem agregar domínios distintos.
- `expect.soft` é permitido apenas para asserções independentes dentro do mesmo cenário/contrato, quando reportar todas for útil. Não substitui a separação por domínio.
- Falhas de um caso não podem impedir a execução dos casos de outros domínios.

A preparação comum pode ser extraída para helpers, mas cada teste precisa permanecer executável isoladamente e produzir nome/relatório que identifique o domínio com clareza.

## 4. Cobertura e integridade das expectativas

- Preservar expectativas válidas existentes ao refatorar.
- Não remover, enfraquecer, ampliar tolerâncias ou reduzir contagens para obter CI verde.
- Antes e depois de uma refatoração, comparar o conjunto de asserções e documentar qualquer alteração intencional, com justificativa e fonte normativa.
- Validar inventários por tipo de entidade e, quando aplicável, por cidade-base ou agrupamento. Mensagens de falha devem indicar o tipo e o grupo divergente.
- Preservar verificações globais e segmentadas quando representarem contratos diferentes.
- Usar dados e regras do roteiro como referência; não duplicar listas extensas e suscetíveis a divergência dentro dos testes quando houver fonte de dados/contrato apropriada.
- Não converter sugestão editorial em decisão confirmada nem fazer o teste impor conteúdo que o roteiro não afirma.

Um teste existente não é autoridade para redefinir o contrato. Classificar a divergência como defeito de conteúdo, implementação, teste obsoleto ou conflito normativo, seguindo o Protocolo Obrigatório de Execução das Skills.

## 5. Separação das camadas de teste

Escolher a camada mais próxima do comportamento que está sendo validado:

1. **Domínio/dados:** schemas, regras, agregados, contagens e consistência de dados sem navegador, sempre que possível.
2. **Componentes/contratos:** propriedades, estados e comportamento de componentes reutilizáveis.
3. **E2E Astro/Playwright:** renderização real da prévia, semântica, conteúdo integrado, navegação e interações que dependem do navegador.
4. **Visual/responsivo:** viewports, overflow, screenshots e regressões visuais. A suíte de `tools/visual-tests` continua responsável pela validação visual do site publicado; não duplicar nela a auditoria detalhada dos dados da prévia Astro.
5. **Revisão humana:** hierarquia, legibilidade, clipping interno, qualidade editorial e fidelidade visual que não possam ser provados por asserções automatizadas.

Não usar E2E para validar toda regra de domínio quando ela puder ser testada mais rápida e precisamente em camada inferior. Não tratar screenshot ou ausência de overflow como prova de correção editorial ou visual completa.

## 6. Novos roteiros e migrações

Ao criar uma página ou iniciar a migração de um roteiro:

1. Inventariar os domínios presentes e as fontes de dados/contratos aplicáveis.
2. Criar desde o início casos separados para cada domínio presente.
3. Criar verificações segmentadas de inventário e agregados, sem depender de uma única contagem global.
4. Separar estrutura, conteúdo, interação, acessibilidade e responsividade.
5. Confirmar que cada caso executa isoladamente e que a falha em um domínio não bloqueia os demais.
6. Preservar o estado real do roteiro: desejado, em pesquisa, em migração ou confirmado.
7. Não exigir que roteiros legados adotem estrutura ainda não migrada; adequar cada roteiro quando sua migração for autorizada.

Quando um componente compartilhado mudar, testar seu contrato reutilizável e os consumidores representativos afetados, sem replicar indiscriminadamente a mesma suíte em todos os roteiros.

## 7. Prova de independência em refatorações estruturais

Ao dividir testes monolíticos ou alterar a arquitetura de execução:

1. Introduzir temporariamente duas falhas controladas em domínios diferentes.
2. Executar a suíte Playwright no mesmo comando/execução.
3. Inspecionar o relatório e confirmar que ambas as falhas aparecem como casos distintos, sem suprimir a execução dos demais domínios.
4. Confirmar que os testes regulares continuam executando.
5. Remover integralmente os probes e traces/artefatos temporários não necessários.
6. Executar novamente a suíte limpa.
7. Registrar na PR a evidência da prova e o resultado da execução limpa.

Nunca deixar falhas artificiais, skips, exclusões temporárias ou mecanismos de diagnóstico no conjunto final de testes.

## 8. Validação e critérios de conclusão

Conforme o escopo, executar e registrar:

- formatação e lint;
- typecheck;
- testes unitários/estruturais;
- build da prévia Astro;
- testes E2E de todos os domínios afetados;
- acessibilidade e responsividade;
- inspeção de relatório e screenshots quando aplicável;
- comparação de cobertura/asserções em refatorações;
- prova de independência, quando exigida pela seção 7.

A PR deve informar comandos, resultados, contagem de testes aprovados/falhos, limitações e artefatos relevantes. “CI passou” sem identificar a suíte e o resultado não é evidência suficiente.

Não concluir quando:
- um domínio relevante ficou coberto apenas por um teste monolítico;
- uma falha pode interromper a execução de domínios independentes;
- expectativas válidas foram removidas ou enfraquecidas sem justificativa;
- o teste depende da ordem de execução;
- a prova estrutural não foi concluída ou os probes não foram removidos;
- a execução limpa não foi realizada;
- a cobertura não corresponde aos domínios realmente presentes no roteiro.

## 9. Relação com outras fontes

Esta Skill complementa e não substitui:

- Protocolo Obrigatório de Execução das Skills — precedência, consulta de fontes, critérios e evidências;
- Skill de Planejamento Inteligente de Viagens — regras e conteúdo de viagem;
- Skill de Apresentação Editorial de Roteiros e Contrato do Template Editorial Astro — composição e responsabilidades da página;
- Skill do Sistema de Design — contratos de componentes, responsividade e acessibilidade;
- documentação de Validação Visual com Playwright — execução e revisão visual;
- `apps/astro-preview/tests/README.md` — convenções operacionais da suíte E2E Astro.

Em caso de conflito, aplicar a matriz de autoridade do Protocolo. Esta Skill governa a estratégia de testes de roteiros; não autoriza alterar dados, decisões ou conteúdo de viagem.

## Testes de composição compartilhada e atualização editorial

Quando um componente compartilhado substitui composição inline de página, os testes devem acompanhar o contrato novo, não preservar a árvore DOM anterior como requisito. Validar a ordem funcional dentro do componente compartilhado, usando seletores semânticos/estáveis do próprio componente; não exigir que os blocos permaneçam filhos diretos do painel de tabs se agora estão encapsulados por um componente de composição.

Quando um campo editorial canônico é separado de outro (por exemplo, `VisitGroup.subtitle` no cabeçalho e `CityEditorial.about` em “Sobre a cidade”), testar ambos nos respectivos locais e atualizar fixtures/assertions com os valores vigentes. Não manter textos históricos hardcoded em testes depois que o conteúdo editorial for revisado.

Testes de mídia devem separar invariantes determinísticas (presença do ativo, alt, legenda, crédito, licença, URL de origem, unicidade e não reutilização entre contextos) de disponibilidade remota. Não condicionar a aprovação de um teste editorial a uma requisição de terceiros quando o objetivo do teste é proveniência e distinção dos ativos. Verificação de carregamento remoto deve ser um teste de integração dedicado, com política de retry/timeout e classificação explícita de indisponibilidade externa, sem mascarar erros locais de URL ou de markup.

Testes de ownership de CSS devem verificar o stylesheet real do componente Astro e a ausência de seletores no CSS global. Não exigir que seletores legados continuem existindo em arquivos Liquid/Jekyll depois de removidos ou migrados; a presença de CSS legado só pode ser afirmada quando o arquivo ainda for consumidor ativo e isso fizer parte do escopo testado.

