# Dry-run sintético ampliado — PoC de migração do Egito

**Versão:** 0.2 — prova sintética e integração dos envelopes  
**Data:** 26/12/2026  
**Fonte legada protegida:** `trips/egito.md` — não lida nem processada

## Limites

O incremento exercita somente `synthetic-global-catalog-dry-run.json`. O módulo não recebe caminhos de arquivos nem executa I/O. Não é parser Markdown/HTML, conversor de roteiros ou gravador de agregados canônicos. A serialização YAML ocorre em memória.

## Capacidades exercitadas

- IDs atribuídos a partir de chave estável explícita, sem título, heading, posição ou caminho.
- Catálogo shared independente do manifesto e reutilizado por duas viagens sintéticas.
- Envelope shared sem `trip_id` e envelopes trip com `trip_id`.
- Agregados específicos por viagem.
- Unicidade por `scope + id`, escopos e referências tipadas.
- Proveniência source-pointer → destino e cobertura calculada.
- Round-trip YAML e relatório de bloqueios.

## Limitações

Esta prova não é parser Markdown/HTML nem conversor. A PR #405 adicionou schemas separados para envelopes shared globais e envelopes trip e atualizou `loadTripDataset` para consumi-los. A prova permanece inteiramente artificial e não contém dados extraídos do roteiro real; também não valida todas as entidades do fixture contra seus JSON Schemas.

## Critérios de aceite cobertos

- [x] IDs baseados em chave explícita.
- [x] Place shared reutilizado por duas viagens sem duplicação.
- [x] Registros trip segregados e vinculados ao trip_id.
- [x] Referências e unicidade verificadas.
- [x] Proveniência e cobertura explícitas.
- [x] Round-trip YAML em memória.
- [x] Casos negativos para referência ausente, colisão, escopo incorreto e envelope incompatível.
- [x] Nenhum arquivo de roteiro real lido ou modificado.

## Próximo gate

Construir um parser híbrido isolado sobre fixture sintética representativa de Markdown/HTML, sem ler `trips/egito.md`. O parser deve preservar a estrutura e emitir unidades de origem com localizadores e proveniência; ainda não deve gerar ou gravar registros reais.
