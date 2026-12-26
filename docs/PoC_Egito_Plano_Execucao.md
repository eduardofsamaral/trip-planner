# PoC isolada — migração do Egito

**Status:** iniciada em branch isolada; não publicada.  
**Branch:** `poc/egypt-architecture`  
**Base:** `main`  
**Roteiro-fonte:** `trips/egito.md`  
**SHA da fonte na base:** `f0d7f82c05b963692a0ca5d91c3297e7267be53ec5e357c5ba234f04a853ff4d`

## Objetivo

Validar a arquitetura aprovada por meio da migração experimental do Egito, sem modificar a fonte legada nem afetar Jekyll/GitHub Pages em produção.

## Limites

- A fonte `trips/egito.md` é somente leitura durante a PoC.
- Nenhum workflow de produção, configuração de Pages, domínio ou rota pública será alterado.
- Nenhuma decisão de viagem, preço, data, reserva, destino ou conteúdo será inventada ou alterada silenciosamente.
- Marrocos e os outros 14 roteiros ficam fora da primeira implementação.
- A PoC não autoriza merge, deploy ou corte tecnológico.
- Conteúdo sem evidência ou sem mapeamento suficiente permanece pendente; não preencher por inferência.

## Baseline e rastreabilidade

A migração deve preservar uma matriz origem → destino:
- arquivo, linha/célula/caminho de origem;
- registro/campo canônico de destino;
- transformação/normalização;
- IDs e referências resolvidas;
- consumidor editorial;
- validação/teste associado;
- estado (migrado, parcial, não migrado, pendente de decisão).

SHA da fonte registrada acima. Reconfirmar SHA antes de qualquer etapa que consuma a fonte.

## Sequência de execução

1. Congelar baseline e inventariar a árvore/ambiente da PoC.
2. Definir envelope, IDs e referências com testes unitários.
3. Criar schemas modulares e validador estrutural.
4. Implementar validação semântica independente de Astro.
5. Migrar dados do Egito com rastreabilidade por ocorrência.
6. Migrar narrativa e catálogo de mídia sem perda de conteúdo.
7. Implementar staging de visibilidade público/interno, fail-closed.
8. Integrar preview Astro isolado.
9. Executar fixtures F01–F16, testes negativos e comparação com a fonte Jekyll.
10. Apresentar relatório de aceite, lacunas e recomendação; não fazer merge sem autorização.

## Critérios de parada

Interromper e reportar antes de ampliar escopo se:
- a fonte mudou em relação ao SHA de baseline;
- houver ambiguidade semântica que exija decisão do usuário;
- a migração exigir alterar conteúdo/decisões do roteiro;
- houver risco de atingir workflow ou publicação de produção;
- contratos aprovados forem insuficientes ou contraditórios.

## Estado inicial

A branch é isolada e parte de `main`. Este arquivo registra plano e baseline; não contém dados migrados nem implementa os contratos. Jekyll permanece a publicação oficial.
