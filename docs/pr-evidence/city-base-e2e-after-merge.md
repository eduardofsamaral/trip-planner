## Escopo e impacto
Objetivo: corrigir o contrato de teste E2E do CityBase após a remoção de “Perfil da base” e “Chegada e circulação” da visualização de “Sobre a cidade”.

Arquivos/domínios afetados:
- `apps/astro-preview/tests/morocco-preview.spec.ts`: atualizar a asserção obsoleta de ausência para os títulos e preservar os testes de apresentação do transporte local.

## Skills consultadas (arquivo, versão e referência da main)
- docs/Protocolo_Obrigatorio_de_Execucao_das_Skills.md
  - Versão: 1.1
  - Commit SHA da main: b0374b78df9e6ad80062bff9659ef52ab893888990b166e61854e7229e42aa0f
  - Regra/seção aplicada: seções 1–9; critérios observáveis, preservação dos dados e validação.
- docs/Skill_Planejamento_Inteligente_de_Viagens.md
  - Versão: 1.60
  - Commit SHA da main: b0374b78df9e6ad80062bff9659ef52ab893888990b166e61854e7229e42aa0f
  - Regra/seção aplicada: transporte local permanece separado do contexto editorial de cidade.
- docs/Skill_Apresentacao_Editorial_de_Roteiros.md
  - Versão: 6.32
  - Commit SHA da main: b0374b78df9e6ad80062bff9659ef52ab893888990b166e61854e7229e42aa0f
  - Regra/seção aplicada: composição e visibilidade do conteúdo editorial.
- docs/Skill_Estrategia_de_Testes_E2E_de_Roteiros.md
  - Versão: 1.0
  - Commit SHA da main: b0374b78df9e6ad80062bff9659ef52ab893888990b166e61854e7229e42aa0f
  - Regra/seção aplicada: testes independentes, alinhados ao contrato atual.
- docs/Contratos_Semanticos_Componentes.md
  - Versão: 3.2
  - Commit SHA da main: b0374b78df9e6ad80062bff9659ef52ab893888990b166e61854e7229e42aa0f
  - Regra/seção aplicada: responsabilidades de CityBase e CityEditorial.

## Autoridade e conflitos
Matriz de autoridade aplicada: Apresentação Editorial determina o conteúdo exibido em “Sobre a cidade”; o componente CityBase mantém o transporte local em sua seção própria; Skill E2E determina a verificação.
Conflitos identificados e resolução: a versão anterior do teste exigia “Chegada e circulação” visível e foi atualizada para exigir que os títulos “Chegada e circulação” e “Perfil da base” não apareçam no CityEditorial. O dado canônico é preservado.

## Critérios de aceitação derivados
- Critério observável — fonte e seção: CityEditorial não exibe “Perfil da base” nem “Chegada e circulação”.
- Critério observável — fonte e seção: o transporte local continua visível no bloco próprio de CityBase.
- Critério observável — fonte e seção: nenhuma informação canônica é excluída por esta correção de teste.

## Testes e atualização do contrato
Testes adicionados/alterados: Playwright E2E “city introductions are titled and scoped to their corresponding base tabs” valida os dois títulos ausentes e mantém a validação de transporte local.
Testes existentes revisados: testes de contexto da cidade e de transporte local do preview de Marrocos.
Comandos executados e resultados: workflow Build, accessibility and responsive checks identificou 54 testes aprovados e 1 falha por expectativa de conteúdo “noites como base” em uma seção que não existe mais na visualização. A asserção obsoleta foi removida; nova execução CI pendente.
Atualização do contrato: nenhuma; somente alinhamento de teste com o contrato de apresentação já aplicado na main.

## Validação final e limitações
A validar nesta PR: build/typecheck Astro, E2E, acessibilidade e responsividade. Nenhum resultado da nova execução foi declarado.
