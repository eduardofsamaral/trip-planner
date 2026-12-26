# Relatório inicial de impacto — migração do Egito

**Incremento:** carregamento YAML/envelopes e inventário de impacto  
**Branch:** `feat/egypt-yaml-dataset-impact`  
**Fonte:** `trips/egito.md`  
**SHA de baseline esperado:** `f0d7f82c05b963692a0ca5d91c3297e7267be53ec5e357c5ba234f04a853ff4d`  
**SHA relido na main:** `f0d7f82c05b963692a0ca5d91c3297e7267be53ec5e357c5ba234f04a853ff4d`  
**Resultado:** baseline íntegro; fonte não modificada.

## 1. Inventário verificável da fonte

A leitura integral da fonte retornou:

| Medida | Resultado |
|---|---:|
| Linhas | 2.567 |
| Caracteres | 234.327 |
| Cabeçalhos Markdown | 94 |
| Links Markdown | 94 |
| URLs brutas identificadas | 250 |
| Elementos HTML `img` | 18 |
| Elementos HTML `article` | 20 |
| Elementos HTML `div` | 112 |
| Elementos HTML `table` | 3 |
| Blocos de tabela Markdown (linhas com pipes) | 132 |
| Blocos `details/summary` | 3 |

A fonte contém estrutura híbrida Markdown/HTML. Portanto, um parser YAML ou Markdown isolado não pode ser tratado como mecanismo suficiente para extrair e reconstruir a apresentação.

## 2. Áreas semânticas identificadas

O inventário de cabeçalhos permite identificar as seguintes áreas candidatas de mapeamento. Esta classificação é preliminar: não afirma que cada ocorrência já tenha entidade canônica ou mapeamento unívoco.

| Área na fonte | Destino canônico candidato | Observação / risco |
|---|---|---|
| Visão geral, decisão e janela | TripManifest, Decision, Evidence | Separar status de planejamento, janela flexível e afirmações fundamentadas. |
| Rota, cidades-base e noites | Place, VisitGroup, RouteStage | Preservar a sequência Cairo → Aswan → Luxor → Cairo e a alocação aprovada de noites; não deduzir registros apenas de títulos. |
| Atrações e experiências | Activity, Place, MediaAsset, MediaUsage | Distinguir lugar, experiência, atividade programada e mídia ilustrativa. |
| Bate-voltas e excursões | Excursion, VisitGroup, TransportLeg | Abu Simbel é excursão desde Aswan; Edfu/Kom Ombo aparecem como paradas de passagem no deslocamento, não como bases ou bate-voltas locais. |
| Gastronomia e restaurantes | FoodExperience, Restaurant, Place | Não confundir prato, experiência culinária e estabelecimento. |
| Bairros e hospedagem | Place, Stay, Decision, Evidence | Opções candidatas e comparações não equivalem a hospedagem selecionada ou reservada. |
| Transporte local e entre bases | TransportLeg, TransitConnection, Place | Distinguir trechos, conexões, alternativas e contratação confirmada. |
| Roteiro diário | DayPlan, Activity, TransportLeg | Datas e horários ausentes ou flexíveis devem continuar ausentes; não preencher por inferência. |
| Mapas e mídia | Place, MediaAsset, MediaUsage | Preservar créditos, licença, função e contexto de uso. |
| Orçamento e ingressos | BudgetItem, Evidence | Separar estimativa, tarifa observada e tarifa confirmada; moeda, unidade e escopo devem ser explícitos. |
| Documentos, vistos e segurança | Evidence e conteúdo editorial estruturado | Regras e recomendações precisam manter fonte, validade e reconfirmação. |
| Contatos de emergência | Conteúdo operacional estruturado (modelo ainda a confirmar) | O catálogo atual não demonstra entidade própria suficiente para contatos; não forçar enquadramento artificial. |
| Fontes e reconfirmação | Evidence | Preservar URL, afirmação sustentada, validade, status e prazo de reconfirmação. |
| Pendências e histórico | Decision, Evidence e histórico editorial | Não descartar decisões substituídas, alternativas ou contexto histórico. |

## 3. Visibilidade e conteúdo interno

A fonte contém marcadores de blocos públicos e internos. A área interna identificada pelo cabeçalho “Registro interno — pesquisa de hospedagem, orçamento e sazonalidade” ocupa aproximadamente as linhas 2.466–2.502, incluindo referências de pesquisa e inventário editorial.

A presença de conteúdo interno deve ser representada por classificação explícita por unidade, com política fail-closed. Não basta confiar em um único campo global de visibilidade do manifesto. Nenhuma regra de publicação foi implementada neste incremento.

## 4. Lacunas e riscos antes da migração

1. **Mapeamento por ocorrência ainda não concluído:** os cabeçalhos identificam áreas, mas não substituem uma matriz campo a campo com linha/caminho de origem.
2. **Narrativa híbrida:** HTML, Markdown, cartões, tabelas e atributos de apresentação exigem estratégia editorial própria; não devem ser achatados em entidades de domínio.
3. **Contato de emergência:** confirmar contrato e consumidor antes de definir entidade/campos.
4. **Mídia:** os 18 elementos `img` exigem inventário individual de URI, crédito, licença, texto alternativo, contexto e consumidor.
5. **Fontes:** 94 links Markdown e 250 ocorrências de URL bruta não são necessariamente 250 evidências distintas; deduplicação e vínculo com afirmações precisam ser revisados.
6. **Estados:** sugestões, opções, estimativas, decisões, confirmações e reservas devem permanecer semanticamente separados.
7. **Dados ausentes:** campos não presentes na fonte não devem ser preenchidos com valores padrão fictícios.

## 5. Integração técnica entregue neste incremento

O módulo `packages/domain/src/dataset-loader.ts` oferece uma fronteira de entrada sem dependência de Astro/Jekyll:

- faz parse de YAML com chaves duplicadas rejeitadas;
- valida o manifesto com o schema de TripManifest;
- valida envelopes de agregados com o schema comum;
- verifica consistência de `trip_id`;
- normaliza o escopo dos registros conforme o envelope (`shared` ou `trip`);
- rejeita escopo explícito conflitante;
- executa a validação semântica sobre o dataset carregado;
- retorna issues com código, severidade e caminho, sem escrever arquivos nem alterar a fonte.

Os testes sintéticos cobrem carregamento válido, YAML inválido, incompatibilidade de `trip_id`, erro estrutural e escopo conflitante.

## 6. Limite deste relatório

Este documento é um **inventário inicial de impacto**, não uma matriz de migração aprovada. Não houve conversão de conteúdo, criação de dados canônicos do Egito, alteração de `trips/egito.md`, Marrocos, Jekyll/Pages, publicação ou limpeza do legado.

A próxima atividade dentro do piloto deverá detalhar a matriz origem → destino por ocorrência, com linha/caminho, entidade/campo, transformação, evidência, consumidor editorial, teste e estado. Ambiguidades deverão ser reportadas para decisão, sem inferência automática.
