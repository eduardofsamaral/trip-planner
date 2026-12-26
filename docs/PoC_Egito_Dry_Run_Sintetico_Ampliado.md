# Dry-run sintético ampliado — PoC de migração do Egito

**Versão:** 0.1 — prova técnica isolada  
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

Esta prova não substitui `loadTripDataset`, não altera schemas ou contratos de produção e ainda não valida todas as entidades contra seus JSON Schemas. Ela isola e prova o comportamento da organização shared/trip antes da alteração do loader. O fixture é inteiramente artificial e não contém dados extraídos do roteiro real.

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

Revisar esta prova e, se aprovada, decidir a atualização dos schemas e do loader para envelopes shared globais e envelopes trip separados. Isso ainda não autoriza conversão de registros reais.
