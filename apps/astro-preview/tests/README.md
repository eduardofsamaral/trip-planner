# Convenções dos testes E2E Astro

## Princípio

Cada teste deve representar um contrato ou comportamento independente que possa ser diagnosticado e corrigido sem depender da aprovação de outros domínios da página. Uma falha em atrações não pode impedir que o Playwright execute as verificações de gastronomia, restaurantes, hospedagem, cabeçalho ou navegação.

## Organização

- Separar testes por domínio funcional: estrutura da página, rota e cidades-base, atrações, excursões/bate-voltas, gastronomia, restaurantes, hospedagem, preparação/contatos, navegação/interações, acessibilidade e responsividade.
- Manter juntas apenas as asserções que descrevem o mesmo contrato. Exemplos: presença, conteúdo e atributos de um mesmo indicador de atração; ou estado selecionado, painel correspondente e navegação por teclado de uma mesma interação de abas.
- Preferir testes independentes a um único teste de renderização com centenas de asserções.
- Usar `test.describe` para agrupar domínios e nomes explícitos para os testes; o agrupamento não deve reintroduzir dependência sequencial.
- Usar helpers para preparação e seletores repetidos, não para esconder a fronteira entre responsabilidades.
- Usar `expect.soft` somente quando várias asserções independentes fizerem parte do mesmo cenário e for útil reportar todas; não como substituto da divisão por domínio.

## Inventários e contagens

- Validar contagens por tipo de entidade e por agrupamento (por exemplo, atrações por cidade-base), com mensagens que identifiquem o domínio/grupo divergente.
- Não reduzir, remover ou tornar permissivas expectativas existentes para obter aprovação.
- Quando uma contagem global e contagens segmentadas expressarem contratos diferentes, preservar ambas.

## Separação de camadas

- Testes de contrato/dados devem validar schemas, agregados e regras sem depender do navegador quando isso for possível.
- Testes E2E Astro/Playwright devem validar a renderização real, acessibilidade/interação e os contratos de interface que não possam ser cobertos na camada de domínio.
- Testes visuais/responsivos do site publicado continuam em `tools/visual-tests`; não duplicar neles a validação detalhada dos dados da prévia Astro.

## Regra para novas páginas

Ao adicionar uma página Astro, criar casos por domínio desde o início. Não introduzir um teste monolítico que valide a página inteira de forma sequencial. Uma falha em um domínio não deve suprimir os resultados dos demais.

## Verificação da independência

Durante refatorações estruturais da suíte, introduzir temporariamente falhas controladas em pelo menos dois domínios distintos, executar o Playwright e confirmar que as duas falhas aparecem no mesmo relatório. Remover as falhas artificiais antes de concluir o trabalho.


## Fonte normativa

As regras completas e obrigatórias para novos roteiros, migrações, cobertura, isolamento e validação estão em [Skill — Estratégia de Testes E2E de Roteiros](../../../docs/Skill_Estrategia_de_Testes_E2E_de_Roteiros.md). Este README resume apenas a organização operacional da suíte Astro.
