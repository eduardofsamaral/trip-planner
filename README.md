---
layout: page
title: "Sobre o projeto"
permalink: /sobre/
---

# Planejador de Viagens

Repositório oficial do projeto **Atlas Pessoal de Viagens**. Reúne um índice central, uma metodologia operacional e um arquivo independente para cada viagem.

**Finalidade:** oferecer recomendações e informações para pesquisar destinos, estruturar e comparar roteiros e compreender itinerários, deslocamentos, atrações, hospedagens candidatas e orçamentos. O planejador é exclusivamente consultivo: não realiza reservas, compras, pagamentos, pedidos ou contratações de passagens, hospedagens, restaurantes, ingressos, excursões ou quaisquer outros serviços. Todas as opções são sugestões para avaliação do usuário; qualquer contratação ocorre fora da aplicação.

## Comece por aqui

1. Consulte o [Atlas Pessoal de Viagens](./docs/Atlas_Pessoal_de_Viagens_mestre.md) para ver as 16 viagens, seus estados, decisões estruturais e pendências prioritárias.
2. Abra o [documento individual](./roteiros.md) da viagem para consultar rota, cidades-base, noites, atrações, mapas, transportes, hospedagem, custos, documentos, segurança, contatos e fontes.
3. Consulte a [Skill — Planejamento Inteligente de Viagens](./docs/Skill_Planejamento_Inteligente_de_Viagens.md) para regras, critérios de pesquisa e procedimentos de atualização.
4. Use o [Guia de Atrações por Cidade](./docs/Skill_Guia_de_Atracoes_por_Cidade.md) para pesquisar atrações e o [Guia de Gastronomia Local](./docs/Skill_Guia_de_Gastronomia_Local.md) para pesquisar pratos e estabelecimentos.
5. Consulte o [Padrão Visual Compartilhado](./docs/Padrao_Visual_Compartilhado.md), obrigatório para as três Skills.

**Fonte oficial:** este repositório no GitHub. Não manter cópias externas como versões operacionais paralelas.

## Painel de acompanhamento

![Painel de maturidade dos roteiros](./assets/painel-viagens.svg)

O painel resume a completude documental dos 16 roteiros por dez critérios estruturais. As faixas são inicial (0–4), parcial (5–7) e avançado (8–10). A pontuação não mede qualidade, viabilidade, atualidade, aprovação ou reserva; é calculada a partir dos arquivos individuais e de seus metadados.

A atualização é manual: **Actions → Atualizar painel de viagens → Run workflow**. O workflow gera o SVG e abre ou atualiza um Pull Request; não grava diretamente na `main` nem mescla automaticamente. Para validar sem alterar o SVG:

```bash
python3 scripts/generate_dashboard.py --check
python3 -m unittest discover -s tests -v
```

A elegibilidade para comparação sazonal exige pelo menos 7 dos 9 critérios não sazonais. Os critérios técnicos completos estão no gerador e nos testes; a pontuação automática não substitui a revisão do conteúdo.

## Estrutura

```text
.
├── README.md
├── assets/
│   └── painel-viagens.svg
├── docs/
│   ├── Atlas_Pessoal_de_Viagens_mestre.md
│   ├── Skill_Planejamento_Inteligente_de_Viagens.md
│   ├── Skill_Guia_de_Atracoes_por_Cidade.md
│   ├── Skill_Guia_de_Gastronomia_Local.md
│   └── Padrao_Visual_Compartilhado.md
├── scripts/
│   └── generate_dashboard.py
├── tests/
└── trips/
    └── arquivos individuais sem prefixo numérico
```

- **README:** entrada e orientação de navegação.
- **Atlas:** índice, estados, decisões estruturais e pendências prioritárias.
- **Skill de Planejamento:** regras gerais, método de trabalho e integração visual.
- **Guias de Atrações e Gastronomia:** pesquisas independentes, com apresentação visual obrigatória.
- **Padrão Visual Compartilhado:** identidade editorial e regras comuns de imagens, fichas, mapas, créditos e acessibilidade.
- **Documento individual:** fonte principal de todas as informações específicas da viagem.

## Índice dos roteiros

| Nº | Viagem | Documento |
|---:|---|---|
| 01 | China | [Abrir](./trips/china.md) |
| 02 | Japão | [Abrir](./trips/japao.md) |
| 03 | Dolomitas, Cinque Terre, Suíça e Floresta Negra | [Abrir](./trips/dolomitas-cinque-terre-suica-floresta-negra.md) |
| 04 | Aurora Boreal | [Abrir](./trips/aurora-boreal.md) |
| 05 | Egito | [Abrir](./trips/egito.md) |
| 06 | Chile — Atacama | [Abrir](./trips/chile.md) |
| 07 | México — Yucatán | [Abrir](./trips/mexico-yucatan.md) |
| 08 | Canadá | [Abrir](./trips/canada.md) |
| 09 | São Petersburgo e Moscou | [Abrir](./trips/sao-petersburgo-moscou.md) |
| 10 | Marrocos | [Abrir](./trips/marrocos.md) |
| 11 | Turquia | [Abrir](./trips/turquia.md) |
| 12 | Coreia do Sul | [Abrir](./trips/coreia-do-sul.md) |
| 13 | França — Paris, Normandia e Monte Saint-Michel | [Abrir](./trips/franca-normandia-monte-saint-michel.md) |
| 14 | Adriático e Bálcãs Ocidentais | [Abrir](./trips/adriatico-croacia-montenegro-albania.md) |
| 15 | Peru | [Abrir](./trips/peru.md) |
| 16 | Patagônia | [Abrir](./trips/patagonia.md) |

## Estados do planejamento

- **Desejado:** destino ou experiência na lista de interesse.
- **Pesquisando:** atrações, época, logística, custos ou regras em levantamento.
- **Roteiro montado / Planejado:** sequência organizada, ainda sujeita a revisão.
- **Reservado:** serviços efetivamente reservados; identificar quais.
- **Realizado:** viagem concluída.

Roteiro planejado não significa passagem, hospedagem ou passeio reservado.

## Fluxo de alteração

1. Consultar a versão mais recente na `main` e verificar se já existe Pull Request aberto para o mesmo escopo.
2. Identificar os arquivos afetados e preservar decisões e conteúdo válido.
3. Atualizar primeiro o documento individual; verificar conteúdo, duração, links e consistência.
4. Atualizar o Atlas somente quando houver impacto no índice, estado, agrupamento, numeração, duração ou decisões estruturais.
5. Trabalhar em branch e Pull Request direcionado à `main`. Não editar diretamente a `main` nem mesclar sem autorização explícita.
6. Informar arquivos alterados, verificações realizadas e pendências.

A Skill contém o procedimento completo e prevalece como referência metodológica. Toda alteração por Pull Request deve cumprir o [Protocolo Obrigatório de Execução das Skills](./docs/Protocolo_Obrigatorio_de_Execucao_das_Skills.md); o workflow de governança bloqueia PRs sem evidências mínimas de consulta, precedência, critérios e validação.

## Preservação e conteúdo de terceiros

O histórico do GitHub preserva versões e permite comparar ou recuperar alterações. Cópias de segurança externas são apenas contingência, nunca fonte operacional. Não incluir números de documentos, localizadores de reserva, senhas, credenciais ou outros dados sensíveis.

Imagens e referências externas podem ter licenças próprias. Preservar autor, página de origem e licença informada; não presumir que conteúdo disponível na internet seja reutilizável. Os roteiros devem referenciar imagens nas fontes originais, sem baixar, embutir em base64 ou versionar cópias locais. Links externos devem ser reconferidos quando usados.

---

**Idioma principal:** português (Brasil).
