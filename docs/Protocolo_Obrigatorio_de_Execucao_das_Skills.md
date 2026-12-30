---
layout: page
title: "Protocolo Obrigatório de Execução das Skills"
permalink: /metodo/protocolo-obrigatorio-skills/
---

# Protocolo Obrigatório de Execução das Skills

**Versão:** 1.1  
**Escopo:** toda tarefa que analise, planeje, edite, migre, corrija, teste ou publique conteúdo, componentes, estilos, dados ou documentação do Planejador de Viagens.

## 1. Regra de bloqueio

Nenhuma implementação pode começar antes da identificação e consulta das fontes responsáveis. Não basta conhecer a existência das Skills, citar seus nomes ou confiar em resumos, histórico de conversa, memória, arquivos locais desatualizados ou testes herdados.

O procedimento é obrigatório para tarefas pequenas e grandes. A profundidade da análise pode ser proporcional ao escopo, mas nenhuma etapa pode ser omitida sem justificativa explícita registrada na PR. Se uma fonte obrigatória não estiver acessível, interromper a alteração dependente e registrar o bloqueio; não presumir seu conteúdo.

## 2. Classificação do escopo

Antes de editar, classificar a tarefa em um ou mais domínios:

| Domínio | Fontes que devem ser consideradas |
|---|---|
| Planejamento, rota, duração, sazonalidade, transporte, custos, documentos, segurança e continuidade | Skill de Planejamento + Atlas + roteiro individual |
| Estrutura da página, hierarquia, composição, publicação e migração editorial | Skill de Apresentação Editorial + Contrato Editorial |
| Tokens, CSS, temas, componentes visuais, responsividade e acessibilidade | Skill do Sistema de Design + Design Tokens + Catálogo de Componentes |
| Atrações, monumentos, museus, parques e experiências | Skill de Atrações + Skill de Planejamento |
| Pratos, ingredientes, alergênicos e restaurantes | Skill de Gastronomia + Skill de Planejamento |
| Regiões, bairros, critérios e propriedades de hospedagem | Skill de Hospedagem + Skill de Planejamento |
| Estratégia de testes E2E de roteiros | [Skill — Estratégia de Testes E2E de Roteiros](Skill_Estrategia_de_Testes_E2E_de_Roteiros.md) + contratos dos domínios afetados + instruções técnicas do repositório |
| Testes, CI, scripts e governança | Skills e contratos dos domínios afetados + instruções técnicas do repositório |

Uma tarefa pode envolver vários domínios. Não limitar a consulta à Skill mencionada no pedido quando o diff afetar outros contratos. Toda criação, migração ou refatoração de testes de roteiros deve consultar também a Skill de Estratégia de Testes E2E de Roteiros.

## 3. Consulta obrigatória à fonte vigente

1. Consultar a branch `main` mais recente antes de editar.
2. Consultar também PRs abertas do mesmo escopo; se houver trabalho pendente equivalente, continuar na branch existente ou explicar por que o escopo é independente.
3. Ler o conteúdo atual dos arquivos afetados e das fontes de autoridade correspondentes.
4. Registrar para cada fonte: caminho no repositório, versão declarada (quando houver) e SHA do commit da `main` consultado.
5. Consultar o roteiro individual e o Atlas quando a mudança afetar conteúdo, decisão, agrupamento, duração, estado ou índice.
6. Consultar o código, CSS, testes e workflows efetivamente envolvidos; documentação não substitui inspeção da implementação.

A referência da `main` deve ser reproduzível. Registrar SHA completo do commit, não apenas “main atual”. Quando a ferramenta não expuser o SHA do commit, registrar a URL/branch e declarar essa limitação; não inventar identificadores.

## 4. Precedência e resolução de conflitos

Aplicar a matriz de autoridade do Contrato Editorial e a seção de precedência da Skill responsável. Em termos operacionais:

- Planejamento governa parâmetros, decisões e método de viagem.
- Apresentação Editorial governa composição e publicação.
- Sistema de Design governa tokens, temas, contratos visuais e validação do sistema.
- Skills especializadas governam conteúdo e critérios de seus domínios.
- O roteiro individual governa fatos, decisões, fontes e histórico específicos da viagem.
- O Atlas governa índice, agrupamentos e decisões transversais.

Não escolher a regra mais conveniente, mais recente no histórico de conversa ou mais fácil de testar. Quando duas fontes parecem conflitar:
1. identificar as regras e seus domínios;
2. aplicar a autoridade responsável;
3. se o conflito atravessar domínios, preservar as responsabilidades de cada fonte e propor harmonização explícita;
4. atualizar a fonte normativa e os testes na mesma PR;
5. não alterar o roteiro para satisfazer um teste antigo antes de confirmar que o teste representa o contrato atual.

Se a autoridade não resolver a ambiguidade, interromper o ponto afetado e solicitar decisão. Não fazer alteração estrutural silenciosa.

## 5. Critérios de aceitação antes da implementação

Converter as regras aplicáveis em critérios observáveis antes de editar. Cada critério deve indicar:
- resultado esperado;
- fonte normativa e seção;
- arquivo/componente afetado;
- método de verificação (teste unitário, teste estrutural, navegador, revisão de conteúdo ou inspeção visual);
- condição de aprovação.

Não usar testes existentes como definição do contrato. Classificar falhas como:
- defeito de conteúdo/roteiro;
- defeito de implementação;
- teste obsoleto;
- ambiguidade ou contradição normativa.

Testes obsoletos devem ser corrigidos, com justificativa. Não degradar o conteúdo nem reintroduzir estruturas superadas para fazê-los passar.

## 6. Implementação e atualização conjunta

- Alterar somente o escopo autorizado e suas dependências necessárias.
- Preservar decisões, fatos, fontes, custos, ressalvas, estados e conteúdo válido.
- Quando a mudança alterar contrato ou Skill, revisar os testes afetados na mesma PR.
- Quando alterar tokens, atualizar tokens, consumidores, documentação e fiscalização; não enfraquecer o validador para acomodar valores locais.
- Quando alterar componentes compartilhados, revisar todos os consumidores reais e contratos de entrada.
- Quando alterar conteúdo de viagem, atualizar o Atlas somente se houver impacto em índice, estado, agrupamento, duração ou decisão transversal.
- Não misturar correções independentes em uma PR apenas para reduzir o número de PRs.

### Gate específico para abertura Astro

Quando a alteração afetar a abertura de uma página Astro, incluir obrigatoriamente no mapa de causa-raiz e nos critérios de aceitação:
- campo e registro canônico responsáveis por título, subtítulo e resumo;
- schema e tipo que validam esses campos;
- caminho de dados completo: manifesto → `loadTripDataset` → `composePublicationDocument` → loader da viagem → página/componente;
- confirmação de que o consumidor não contém cópia editorial, fallback textual específico do destino ou cast local para contornar o contrato;
- teste estrutural que detecte regressão para texto hardcoded e teste de renderização que confirme a saída derivada do manifesto;
- verificação de paridade em todos os roteiros Astro ativos afetados pelo componente/contrato compartilhado, no mínimo Egito e Marrocos quando ambos estiverem publicados pelo mesmo template.

Não considerar alinhamento visual ou igualdade de redação entre Markdown e Astro como prova de fonte canônica. Se o campo não existir, consultar primeiro schema, tipo, composição e manifesto; não criar propriedade por suposição. Se o fluxo atual não projetar o campo, corrigir a camada responsável em vez de adicionar conteúdo à página.

## 7. Validação final obrigatória

Validar a mudança contra os critérios definidos antes da implementação, não apenas executar a suíte existente.

Conforme o escopo, incluir:
- testes unitários e estruturais;
- fiscalização de Design Tokens;
- build/publicação local;
- testes de navegador e responsividade;
- inspeção de DOM, acessibilidade e links;
- revisão semântica do conteúdo preservado;
- verificação de referências, fontes e consistência com Atlas/roteiro;
- confirmação de que os testes não impõem estruturas antigas.

Registrar comandos, resultados, evidências, itens não executados e motivo. “Testes passaram” sem identificar quais testes não é evidência suficiente. Não declarar validação visual quando só houve teste estático.

## 8. Evidência obrigatória no Pull Request

Toda PR deve preencher o template do repositório. O corpo deve conter:
1. escopo e impacto;
2. Skills/contratos consultados, caminho, versão e SHA da `main`;
3. conflitos e resolução pela autoridade, ou ausência fundamentada;
4. critérios de aceitação derivados das fontes;
5. testes criados/atualizados e justificativa para os não aplicáveis;
6. validações, resultados, evidências e limitações.

O workflow `skills-governance.yml` verifica a presença e a completude mínima dos campos. Para que o resultado bloqueie tecnicamente a mesclagem, a proteção da branch `main`/ruleset deve exigir o check **Required Skills evidence** como status obrigatório. Sem essa configuração, o workflow reporta falha, mas o GitHub pode permitir merge. A configuração de proteção é uma etapa administrativa necessária após a integração inicial e deve ser confirmada antes de considerar o mecanismo plenamente ativado. Como o GitHub só executa um workflow de `pull_request` que já exista na branch-base, esta PR de implantação é a exceção de bootstrap; o gate passa a executar nas PRs seguintes após a integração do arquivo de workflow. A checagem automática não prova que a interpretação foi correta: revisores devem confrontar as declarações com as fontes e o diff.

## 9. Condições para não concluir

A tarefa permanece aberta quando:
- Skill aplicável não foi consultada;
- fonte vigente ou commit de referência não foi identificado;
- conflito relevante permanece sem resolução;
- critérios de aceitação não foram definidos;
- teste conhecido está obsoleto ou desalinhado e não foi tratado;
- validação obrigatória não foi executada;
- conteúdo válido foi removido ou decisão foi alterada sem autorização;
- PR não contém evidências suficientes ou o gate falha.

Uma limitação pode ser aceita somente quando estiver explícita, fundamentada e não invalidar a segurança ou a correção da alteração. A PR não deve ser mesclada enquanto houver bloqueio normativo ou técnico.
