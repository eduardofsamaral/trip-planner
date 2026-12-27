# Plano de transformação — PoC de migração do Egito

**Versão:** 0.1 — especificação de processo; nenhuma transformação executada  
**Data:** 26/12/2026  
**Fonte legada protegida:** `trips/egito.md`  
**SHA de referência:** `f0d7f82c05b963692a0ca5d91c3297e7267be53ec5e357c5ba234f04a853ff4d`  
**Contratos de destino:** schemas e validadores em `packages/domain`  
**Fixture sintética:** `packages/domain/fixtures/migration/egypt-synthetic.json`

## 1. Objetivo e limite

Este documento especifica como uma futura transformação do roteiro legado poderá ser planejada, executada em modo controlado e auditada. Ele conecta a matriz de rastreabilidade do Egito aos contratos de domínio/editoriais já aprovados e à fixture sintética integrada pela PR #400.

**Esta especificação não é um conversor e não autoriza a conversão dos dados reais.** Nesta etapa:
- `trips/egito.md` é fonte somente leitura;
- nenhum registro real do Egito será criado, atualizado ou removido;
- não haverá escrita de arquivos de destino, alteração do site, deploy, corte tecnológico ou limpeza do legado;
- ambiguidades continuam pendentes até decisão explícita;
- a existência de um schema não significa que toda ocorrência da fonte seja automaticamente mapeável.

A Fase A do documento geral `docs/Arquitetura_Dados_e_Migracao_Astro.md` também permanece em andamento. Este plano é específico à PoC do Egito e não declara concluído o inventário arquitetural dos 16 roteiros.

## 2. Fontes de autoridade e precedência

A transformação deverá obedecer à seguinte ordem:

1. Decisões de viagem explicitamente aprovadas e ainda vigentes.
2. Contratos de domínio e conteúdo editorial aprovados, incluindo schemas e validadores.
3. Contrato Editorial universal para semântica, alocação e estrutura do conteúdo.
4. Skills especializadas para pesquisa e tratamento factual/editorial.
5. Matriz de rastreabilidade e inventários da fonte, como evidência de origem — não como autorização para inferir dados.

Em conflito, a transformação deve parar e registrar a divergência. Não deve escolher silenciosamente o valor mais recente, o mais conveniente ou o que melhor se encaixa no schema.

## 3. Unidade de transformação e proveniência

A unidade de trabalho não é necessariamente um heading nem um elemento HTML isolado. Cada unidade de origem deve ser identificável e auditável.

O registro de proveniência da transformação deverá conter, no mínimo:

| Campo | Finalidade |
|---|---|
| `source_file` e `source_sha` | Identificar exatamente a versão de origem |
| `source_locator` | Linha inicial/final e localizador estrutural disponível |
| `source_kind` | Front matter, narrativa Markdown, tabela, HTML, imagem, link, marcador de publicação ou histórico |
| `source_excerpt_ref` | Referência à ocorrência original, sem copiar conteúdo desnecessariamente |
| `classification` | Dado estruturável, narrativa, metadado editorial, derivado, interno, histórico ou apresentação |
| `target_refs` | Zero, uma ou várias referências tipadas de destino |
| `transform_rule` | Regra identificada e versionada que justificou a transformação |
| `review_state` | Automático, revisão necessária, aprovado manualmente, preservado como editorial ou não migrável |
| `evidence_refs` | Evidências que sustentam fatos variáveis, quando aplicável |
| `issues` | Ambiguidades, perdas potenciais, alertas e bloqueios |

O localizador deve combinar o que estiver disponível: JSON Pointer para front matter, linha/faixa de linhas, caminho de headings e identificador/posição de elemento para estruturas HTML. Nenhum desses localizadores, isoladamente, substitui o SHA da fonte.

## 4. Pipeline proposto

### Etapa 0 — congelar a origem

- Ler a fonte e registrar SHA, tamanho e métricas estruturais.
- Confirmar que o SHA corresponde ao baseline aprovado.
- Impedir que a rotina de transformação escreva no arquivo de origem.
- Se a origem mudar, invalidar o relatório anterior e exigir nova análise de diferenças.

### Etapa 1 — leitura sem perda

- Interpretar front matter YAML com rejeição de chaves duplicadas.
- Analisar o corpo como documento híbrido Markdown/HTML.
- Preservar tabelas, listas, links, imagens, atributos relevantes, `details/summary`, blocos editoriais e marcadores de publicação.
- Não usar headings, regex ou texto visível como única fonte para inferir entidades e relações.
- A pipeline padronizada foi escolhida e implementada na PoC: `remark-parse`, `remark-gfm`, `remark-frontmatter`, `remark-rehype`, `rehype-raw` e `yaml`. A especificação e as limitações estão em `docs/PoC_Egito_Parser_Hibrido.md`.
- A IR é convertida pelo adaptador semântico somente por seletores e regras explícitas, documentados em `docs/PoC_Egito_Adaptador_Semantico.md`. Headings, classes HTML e texto visível não determinam automaticamente identidade ou tipo de entidade.

A rotina produz uma representação intermediária de unidades de origem com proveniência e, quando todas as regras e validações passam, envelopes em memória. Ela não grava arquivos canônicos nem altera a fonte.

### Etapa 2 — classificar cada unidade

Cada unidade recebe uma classificação principal:

| Classe | Tratamento |
|---|---|
| Dado estruturável | Candidato a entidade/campo tipado, se houver correspondência inequívoca |
| Narrativa editorial | Preservar como conteúdo contextual; associar a referências tipadas quando necessário |
| Metadado editorial | Preservar em contrato editorial/publicação, sem promovê-lo a fato de domínio |
| Dado derivado | Recalcular somente por regra aprovada e testável; registrar entradas e fórmula |
| Evidência/fonte | Vincular a afirmações específicas, com origem e datas; não deduplicar apenas pela URL |
| Histórico/decisão | Preservar estado, data, justificativa e eventual supersessão |
| Conteúdo interno | Manter fora da publicação; aplicar bloqueio seguro se a classificação estiver ausente ou ambígua |
| Marcação de apresentação | Não converter em entidade de domínio; transferir responsabilidade à camada editorial/de apresentação em etapa própria |

Uma unidade pode originar mais de um destino quando a separação semântica exigir, como Place + Activity + ficha editorial. Nesses casos, cada destino deve ter finalidade própria e referências explícitas. Não duplicar o mesmo fato em entidades diferentes.

### Etapa 3 — aplicar regras de mapeamento

As regras devem ser explícitas, determinísticas quando possível e versionadas. Cada regra informa:
- padrão/localizador de origem esperado;
- classificação de origem;
- destino(s) e campos tipados;
- normalização permitida;
- pré-condições;
- evidências necessárias;
- comportamento diante de ausência, conflito ou valor não reconhecido;
- testes que demonstram o comportamento.

**Normalização sem perda** pode padronizar representação quando a equivalência é inequívoca (por exemplo, normalização de espaços ou formato de data já explícito). Não pode completar datas, horários, durações, coordenadas, quantidades, tarifas, endereços, licenças, estados ou relações por inferência.

### Etapa 4 — montar o dataset em memória

- Resolver identidades e referências tipadas antes de serializar.
- Manter registros compartilhados separados dos registros próprios da viagem.
- Manter narrativa e dados canônicos em camadas distintas.
- Preservar a ordem explícita de etapas, destinos de excursão e entradas diárias.
- Não criar IDs a partir de nomes exibidos ou títulos mutáveis. A estratégia de identidade/registro de IDs deverá ser aprovada antes de qualquer conversão real.
- Não transformar alternativas de transporte, hospedagem, datas ou custos em decisões, reservas ou confirmações.

O módulo atual `loadTripDataset` é uma fronteira de leitura/validação de manifesto e envelopes YAML. Ele não lê o Markdown híbrido legado nem executa o mapeamento origem → destino; não deve ser tratado como conversor.

### Etapa 5 — validar e reconciliar

Executar, em sequência:

1. Validação estrutural de manifesto e registros contra JSON Schemas.
2. Validação semântica entre registros.
3. Resolução de todas as referências e verificação de cardinalidade.
4. Verificação de proveniência para cada registro e campo transformado.
5. Reconciliação de cobertura: toda unidade de origem deve estar mapeada, preservada editorialmente, classificada como não migrável ou explicitamente pendente.
6. Reconciliação de conteúdo: ordem, valores/faixas, moedas, unidades, estados, fontes, links, imagens, créditos, licenças, decisões e ressalvas.
7. Verificação de visibilidade: nenhuma unidade interna pode chegar ao artefato público por ausência ou falha de classificação.

Qualquer erro bloqueante impede a geração de artefatos finais. Avisos e pendências devem permanecer visíveis no relatório, nunca ser descartados para obter um resultado “limpo”.

### Etapa 6 — relatório de dry-run

Antes de qualquer escrita futura, produzir apenas um relatório contendo:
- contagem de unidades por classe;
- unidades mapeadas, preservadas, não migráveis e pendentes;
- registros criados por tipo, sem gravá-los em arquivos;
- referências não resolvidas e conflitos;
- campos omitidos por ausência na fonte;
- transformações e normalizações aplicadas;
- cobertura de proveniência;
- resultado dos schemas, validadores e testes de paridade;
- comparação dos conteúdos públicos/internos.

O dry-run não altera a fonte, o repositório ou a publicação.

### Etapa 7 — revisão e autorização

A conversão real somente poderá ser proposta depois de:
- resolver as ambiguidades bloqueantes;
- revisar a matriz campo a campo;
- aprovar a estratégia de IDs e armazenamento;
- demonstrar cobertura e paridade com fixtures representativas;
- aprovar a política de conteúdo público/interno;
- revisar o relatório de dry-run;
- obter autorização explícita para a etapa de conversão.

A autorização para uma etapa não autoriza automaticamente apagar, substituir ou arquivar o Markdown legado.

## 5. Tratamento obrigatório de estados e ambiguidades

| Situação na origem | Comportamento obrigatório |
|---|---|
| Fato confirmado e fonte identificável | Mapear com estado e evidência preservados |
| Estimativa ou faixa | Preservar limites, moeda, escopo e certeza; não calcular média |
| Sugestão ou alternativa | Preservar como alternativa; não promover a trecho, seleção ou reserva |
| Decisão aprovada | Preservar decisão e justificativa; não reabrir por conveniência do mapeamento |
| Informação ausente | Omitir o campo e registrar a ausência; nunca preencher com default fictício |
| Fontes divergentes | Manter divergência e evidências; exigir resolução quando afetar decisão |
| Duração sem decomposição confiável | Não dividir ou deduzir duração por sentido |
| Texto editorial sem campo adequado | Preservar como narrativa editorial; não achatar nem descartar |
| Identidade geográfica incerta | Não criar Place até resolver a identidade |
| Licença, crédito ou alt ausente | Manter pendência; não publicar a mídia como aprovada |
| Visibilidade ambígua | Bloquear publicação (fail-closed) até classificação |
| Histórico substituído | Preservar como histórico e relacionar a decisão sucessora quando identificável |

## 6. Decisões do Egito que devem ser preservadas

A transformação não pode reabrir decisões já aprovadas:

- Recife (REC) é origem e retorno.
- Rota principal: Cairo → Aswan → Luxor → Cairo → Recife.
- Cairo é a base única para Cairo/Gizé; Gizé é bate-volta.
- Aswan e Luxor permanecem bases distintas.
- Abu Simbel é excursão compartilhada desde Aswan, sem pernoite, com exceção de duração longa documentada (F04).
- Edfu e Kom Ombo são paradas de passagem no deslocamento Aswan–Luxor, não novas bases.
- A noite final no Cairo tem função logística de retorno, não de nova base turística.
- Alternativas de voos, hospedagens e transportes não se tornam reservas ou decisões selecionadas sem ato explícito.
- A janela e o limite de 30 dias devem ser validados porta a porta, sem reinterpretar datas flexíveis como confirmação.

## 7. Pendências identificadas na matriz atual

A matriz v0.2 contém 37 grupos de ocorrências. Os contratos de destino avançaram desde sua elaboração, mas a presença de um schema não conclui o mapeamento de cada ocorrência. A próxima revisão da matriz deverá registrar explicitamente o estado atualizado de cada grupo.

| Grupo | Ponto que exige tratamento | Regra para a transformação |
|---|---|---|
| EG-003 | Alternativas de voos e conexões | Evidência/comparação; somente trecho efetivamente selecionado e planejado pode virar TransportLeg |
| EG-004 | Vistos e requisitos de entrada | Evidence por afirmação e conteúdo editorial; não inventar entidade Visa |
| EG-005 | Dados diários em front matter | DayPlan com entries tipadas; não inferir datas/horários ausentes |
| EG-007 | Atrações e experiências | Separar Place, Activity e ficha editorial; preservar conteúdo e mídia |
| EG-010 | Horários e meios de pagamento de restaurantes | Manter fonte/data; `opening_hours_note` não equivale a grade semanal estruturada |
| EG-011, EG-018, EG-022, EG-024 | Bairros, propriedades e comparativos de hospedagem | Separar Place territorial, Stay, Decision e Evidence; não promover candidato a seleção/reserva |
| EG-012 | Transporte local genérico | Permanecer editorial/comparativo; só criar TransportLeg para deslocamento concreto |
| EG-017, EG-021 | Gastronomia e restaurantes | FoodExperience e Restaurant distintos; não inferir ingredientes/alérgenos |
| EG-020 | Dendera e alternativa Abydos + Dendera | Destinos ordenados são suportados pelo contrato; duração por sentido e escolha da alternativa continuam pendentes |
| EG-026 | Mapas e links de rota | Preservar links no consumidor editorial; derivar pontos apenas de Places resolvidos; não criar entidade Map fictícia |
| EG-027 | Trechos e conexões | Separar trecho previsto, alternativa e conexão; não promover horário local incompleto a instante confirmado |
| EG-028, EG-030 | Faixas e totais de orçamento | Preservar min/max e moeda; totais agregados não são calculados sem contrato próprio |
| EG-031 | Segurança, cultura, saúde e contingências | Evidência por afirmação material; explicações e recomendações permanecem editoriais |
| EG-034 | Conteúdo interno | Preservar marcadores e política atual; publicação falha de modo seguro diante de classificação incerta |
| EG-035, EG-036 | Imagens e inventário fotográfico | Inventariar cada ativo/uso, crédito, licença, alt, sujeito e visibilidade; pendência não é mídia aprovada |
| EG-037 | Histórico e decisões substituídas | Preservar cadeia de decisão e links relativos do Atlas |

A revisão deverá acrescentar localizadores e campos específicos por ocorrência, sem presumir que esta tabela substitua a matriz detalhada.

## 8. Critérios de paridade

A futura migração do Egito só poderá ser considerada equivalente quando demonstrar:

- **Cobertura integral:** nenhuma unidade relevante da fonte desaparece sem classificação e justificativa.
- **Paridade factual:** nomes, datas, quantidades, durações, valores, moedas, estados e decisões preservados.
- **Paridade de evidência:** fontes, URLs, datas de consulta, validade e divergências mantidas com suas afirmações.
- **Paridade editorial:** narrativa, contexto, observações, ressalvas e hierarquia funcional preservados.
- **Paridade de mídia:** cada uso de imagem tem ativo, sujeito, alt, legenda, crédito, licença e visibilidade corretos, ou pendência explícita.
- **Paridade de publicação:** conteúdo interno não aparece publicamente; conteúdo público esperado continua acessível.
- **Paridade estrutural:** referências resolvidas, ordem de rota/etapas/dias preservada e ausência de duplicações contraditórias.
- **Reversibilidade operacional:** a fonte original permanece disponível até aceite, com plano de rollback e trilha de auditoria.

A igualdade textual integral entre Markdown/HTML legado e dados normalizados não é o critério. A equivalência deve ser demonstrada por conteúdo, semântica, proveniência e apresentação.

## 9. Testes exigidos antes de um conversor

A suíte futura deverá incluir, além dos testes sintéticos atuais:

1. Leitura híbrida de YAML + Markdown + HTML sem perder ordem ou conteúdo.
2. Chaves YAML duplicadas, HTML malformado e blocos não reconhecidos gerando issues explícitas.
3. Mapeamento determinístico repetido produzindo IDs e saída estáveis.
4. Unidade de origem sem destino sendo reportada, nunca descartada.
5. Uma unidade dividida em múltiplas entidades mantendo proveniência em todas.
6. Duplicatas sem equivalência comprovada preservadas para revisão.
7. Alternativa/estimativa não promovida a confirmação.
8. Valores exatos e faixas preservados sem média ou soma indevida.
9. Datas/horários ausentes mantidos ausentes.
10. Sequência de rota, destinos de excursão e DayPlan preservada.
11. Mídia com sujeito e mídia da viagem distinguidas.
12. Blocos internos bloqueados no artefato público.
13. Serialização e leitura round-trip do dataset canônico sem perda de ordem, IDs, faixas, referências ou conteúdo editorial.
14. Relatório de dry-run cobrindo 100% das unidades de origem.
15. Execução repetida sem alterações na fonte e sem diferenças não justificadas no resultado.

Os testes de round-trip referem-se à serialização do dataset canônico, não à reconstrução byte a byte do Markdown/HTML original.

## 10. Próximos gates

| Gate | Entregável | Situação |
|---|---|---|
| Contratos de domínio/editorial | Schemas e decisões aprovadas | Integrado (#397/#398) |
| Validação semântica | Regras entre registros e testes | Integrado (#399) |
| Fixture sintética de migração | Origem/destino artificiais e rastreabilidade | Integrado (#400) |
| Revisão da matriz por ocorrência | Atualização da matriz à luz dos contratos e validadores | Integrado (#402, matriz v0.3) |
| Estratégia de IDs e armazenamento | Namespaces, escopos, envelopes e regras de identidade | Integrado (#403, v0.2) |
| Dry-run sintético ampliado | Catálogo shared, múltiplas viagens, referências, round-trip | Integrado (#404/#405) |
| Parser híbrido padronizado | Unified/remark/rehype sobre fixture sintética | Integrado (#406/#407; refinamentos v0.4) |
| Isolamento de validações reais | CI só percorre fontes reais quando `trips/**` muda | Integrado (#409) |
| Adaptador semântico | Regras explícitas, classificação, referências, validação e envelopes em memória | Integrado (#410) |
| Proveniência por campo e cobertura sintética ampliada | Front matter aninhado, tabelas, listas, links, imagens, Evidence, BudgetItem, Excursion, DayPlan, decisões e mídia | Integrado (#411) |
| Robustez do front matter YAML | Sequências, escalares, blocos multilinha, chaves escapadas, aliases, merges e falhas bloqueantes | Integrado (#412) |
| Cobertura semântica operacional | Cobertura das 22 famílias de registro declaradas pelo adaptador | Integrado (#413/#414) |
| Auditoria campo a campo | Comparação de 228 propriedades de primeiro nível, campos aninhados, mapeamentos e lacunas opcionais | Relatório sintético criado; PR #415 em revisão |
| Cenários condicionais | Testes direcionados para campos opcionais e regras dependentes de contexto | Próximo incremento sintético |
| Revisão da fonte real | Comparação da gramática e matriz contra o roteiro | Bloqueada por autorização explícita |
| Conversão de registros reais | Dataset canônico de produção e dry-run rastreável | Não autorizada |
| Integração editorial/publicação | Equivalência funcional e visual com a implementação atual | Não iniciada |

**Conclusão:** a fundação de contratos, identidade, armazenamento, parser e isolamento de CI está integrada. O adaptador semântico e a proveniência por campo estão integrados (#410/#411). A robustez do front matter YAML está integrada (#412); a cobertura sintética das 22 famílias está integrada (#413/#414). A auditoria inicial de campos está documentada na PR #415: 228 propriedades de primeiro nível, 180 presentes, 48 opcionais ausentes e 68 caminhos de destino mapeados. Esses números não equivalem a paridade com a fonte; ainda faltam cenários condicionais, separação automatizada entre extraído/pré-preenchido/derivado/ausente e round-trip/dry-run. A revisão da fonte real permanece um gate separado, dependente de autorização explícita. Nenhum arquivo real será convertido ou alterado nesta etapa.


## 8. Checkpoint — mapa dos cinco blocos PUBLIC após o preview isolado (27/12/2026)

- PR #422 foi integrada à `main` em `1d641830505dd6aae8dfe871049500cd5df6b6b2e53648298f51007c21dff145`. O preview Astro isolado consome dataset canônico, parser, staging e adaptador de composição; não altera Jekyll/GitHub Pages nem executa HTML/Liquid legado.
- Os workflows da PR #422 passaram: Astro isolated preview (Astro Check sem erros/avisos, build e Playwright 3/3), PoC domain validation, testes gerais e Skills governance. O workflow pós-merge da main concluiu com sucesso.
- O corpo de `data/trips/egito/editorial-source.md` foi comparado byte a byte com o corpo de `trips/egito.md` após o front matter (215.571 caracteres). A fonte original continua protegida e inalterada.
- Os cinco blocos PUBLIC estão localizados nas linhas 520–1900, 1963–2013, 2017–2144, 2146–2274 e 2349–2464 de `trips/egito.md`; o bloco INTERNAL permanece fora da publicação.
- Novo documento `docs/PoC_Egito_Mapa_Publicacao_Editorial.md` v0.1 associa os cinco blocos aos grupos EG-001–EG-037 e classifica o destino de cada família como dado canônico, ficha editorial tipada, narrativa, evidência ou metadado de publicação.
- PUBLIC-01 concentra as famílias City, Attraction, Food, Restaurant e Stay. PUBLIC-02 contém a tabela de ingressos; PUBLIC-03 o calendário, mapas e transportes; PUBLIC-04 orçamento e comparativo sazonal; PUBLIC-05 preparação, segurança, contatos e fontes.
- A presença de um bloco PUBLIC não implica que todo o seu conteúdo deva virar entidade. Narrativas contextuais permanecem editoriais; links de mapas não criam entidade Map; visto não cria entidade Visa; alternativas não viram trechos ou reservas; totais agregados não são calculados sem contrato.
- Nenhum registro real foi convertido ou persistido nesta etapa. Nenhum schema, componente, roteiro, site ou deploy foi alterado.

### Próximo gate

Iniciar a transformação controlada de PUBLIC-01 por um recorte pequeno e representativo, com matriz por ocorrência e proveniência para CityEditorial, AttractionEditorial, FoodEditorial, RestaurantEditorial e StayEditorial. Primeiro executar em memória/dry-run e validar referências, schemas e conteúdo; só propor persistência após revisão de paridade. Não migrar os cinco blocos de uma só vez e não alterar a fonte legada.
