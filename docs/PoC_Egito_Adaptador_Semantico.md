# Adaptador semântico — PoC de migração

**Versão:** 0.5 — cobertura sintética das 22 famílias de registros do domínio; sem conversão de fonte real  
**Data:** 26/12/2026  
**Parser de entrada:** `packages/domain/src/hybrid-source-parser.ts`  
**Implementação:** `packages/domain/src/semantic-adapter.ts`

## 1. Objetivo e limite

O adaptador conecta a IR produzida pelo parser híbrido aos contratos canônicos do domínio. Ele transforma uma fonte já analisada em unidades rastreáveis, aplica regras semânticas explícitas, preenche campos autorizados de um manifesto e de registros previamente declarados, valida referências e schemas e monta envelopes em memória.

**O adaptador não interpreta livremente o significado de headings, títulos, classes HTML ou texto visível.** A identidade, o tipo, o escopo e os destinos de cada registro precisam estar declarados na regra de mapeamento. O adaptador não gera IDs a partir de nomes, posições ou caminhos.

Nesta versão:
- somente fixtures sintéticas são aceitas nos testes;
- nenhuma fonte real de viagem foi aberta ou processada;
- nenhum arquivo YAML canônico é gravado;
- não há escrita no Markdown original, publicação, deploy, corte tecnológico ou limpeza do legado;
- os envelopes só são retornados quando não há issues bloqueantes.

## 2. Entrada e saída

A entrada contém:
1. `ParsedHybridSource`, com SHA, front matter, nós Markdown/HTML, texto bruto, atributos e localizadores;
2. um plano explícito de adaptação, com manifesto-base, registros-base separados em `shared_records` e `trip_records`, e regras versionadas;
3. seletores exatos de origem e mapeamentos explícitos de campos.

A saída contém:
- unidades de origem para campos aninhados do front matter (JSON Pointer, incluindo itens de sequências) e nós da árvore (incluindo descendentes);
- classificação, estado de revisão, visibilidade e referências de destino por unidade;
- dataset em memória com manifesto e registros;
- envelopes compartilhado e da viagem, sem o campo interno `scope`, somente se a validação completa passar;
- proveniência individual de cada campo mapeado, com regra/versão, extrator, seletor, SHA e localização de origem;
- metadados estruturais de tabelas, listas, níveis de heading, atributos e blocos de código;
- cobertura de classificação, revisão, vínculo com registros e proveniência de campos;
- issues com severidade, caminho e mensagem.

Unidades hierárquicas podem ter localizadores sobrepostos: o elemento HTML pai preserva o bloco estrutural, enquanto seus descendentes podem ter mapeamentos semânticos próprios. Isso não autoriza duplicar o mesmo fato em registros diferentes.

## 3. Classificação e revisão

Vocabulário de classificação:
- `structured-data`: candidato a campo ou registro tipado;
- `editorial-narrative`: narrativa a preservar;
- `editorial-structure`: hierarquia editorial, como headings;
- `editorial-metadata`: metadado de publicação ou contexto;
- `derived-data`: dado calculado apenas por regra explícita;
- `evidence-source`: link/fonte que exige associação a uma afirmação;
- `historical-decision`: histórico ou decisão;
- `internal-content`: conteúdo interno;
- `presentation-markup`: marcação de apresentação;
- `publication-control`: marcadores PUBLIC/INTERNAL;
- `media-reference`: referência a mídia;
- `code-example`: código literal;
- `pending`: classificação ainda não resolvida.

Estados de revisão:
- `automatic`;
- `needs-review`;
- `approved-manually`;
- `preserved-editorial`;
- `non-migrable`.

O classificador padrão só preserva como editorial estruturas inequivocamente narrativas ou estruturais. HTML, links, imagens, metadados do front matter e tipos desconhecidos exigem regra explícita ou permanecem bloqueados. Uma regra pode declarar que uma unidade será preservada editorialmente, sem criar registro canônico.

## 4. Regras explícitas de mapeamento

Cada regra declara:
- `id` e `version`;
- seletor exato: JSON Pointer do front matter, inclusive caminhos aninhados/índices de sequência, ou caminho estrutural do nó, como `body[2].children[0]`;
- classificação e estado de revisão;
- referências tipadas de destino, quando houver;
- mapeamentos de campo opcionais.

Extratores aceitos:
- `value`: valor YAML do campo de front matter;
- `text`: texto recursivo de um nó;
- `raw`: trecho original do nó;
- `attribute`: atributo explícito do nó.

Os destinos aceitam JSON Pointer em objetos e índices de arrays já existentes. O adaptador não cria posições novas em arrays nem faz append implícito. Cada escrita bem-sucedida gera um item em `field_provenance`; o item identifica o destino, a unidade e o seletor de origem, SHA, localização, regra/versão e extrator. A cobertura informa quantos mapeamentos foram realizados e quantos têm proveniência correspondente.

Cada destino de registro usa uma referência completa (`scope`, `type`, `id`) e um JSON Pointer de campo. O registro deve constar em `target_refs` da unidade. Campos de identidade (`id`, `type`, `scope`, `trip_id` e `schema_version`) não podem ser alterados por mapeamento.

Conflitos entre duas unidades que tentem preencher o mesmo campo com valores diferentes são bloqueantes. Se o seletor não existir, se houver mais de uma regra para o mesmo seletor ou se a referência de destino não resolver, o adaptador não produz envelopes.

O plano fornece os registros-base completos, incluindo campos constantes cuja origem seja uma decisão explícita da fixture. O adaptador só injeta valores extraídos pelos mapeamentos declarados; ele não inventa campos obrigatórios ausentes.

## 5. Visibilidade e publicação

A interpretação dos marcadores é aplicada apenas aos comentários HTML exatos:
- `PUBLIC:START` / `PUBLIC:END`;
- `INTERNAL:START` / `INTERNAL:END`.

O front matter precisa declarar `publication: marked`. Fora de um bloco delimitado, o conteúdo é considerado interno. Blocos não podem ser aninhados; encerramento incompatível ou bloco não encerrado gera issue bloqueante. Sem política explícita, a visibilidade permanece não classificada e bloqueia a geração de envelopes.

A visibilidade é metadado da unidade de origem. O adaptador não inclui narrativa interna nos envelopes de domínio e não gera o artefato público do site.

## 6. Validação e geração dos envelopes

Antes de retornar envelopes, o adaptador:
1. propaga issues bloqueantes do parser;
2. valida a política e a estrutura dos marcadores de publicação;
3. exige classificação e revisão resolvidas para todas as unidades;
4. exige visibilidade explícita para unidades do corpo;
5. resolve todas as referências declaradas pelas unidades;
6. valida o manifesto e cada registro pelo JSON Schema canônico;
7. executa `validateDomain` sobre o conjunto compartilhado e o conjunto da viagem;
8. valida os envelopes `SharedAggregateEnvelope` e `TripAggregateEnvelope`.

Os envelopes são objetos em memória, separados por escopo. Registros compartilhados não são copiados para o agregado da viagem. O `trip_id` vem do manifesto e os IDs vêm do plano explícito.

## 7. Critérios de aceite e testes sintéticos

A fixture `semantic-adapter-synthetic.md` e o plano `semantic-adapter-synthetic.json` verificam:
- extração de campos de front matter para o manifesto;
- extração de texto de nós HTML identificados por caminhos exatos;
- separação entre Place, Activity e AttractionEditorial;
- preservação da narrativa editorial;
- resolução de referências e validação dos registros;
- montagem dos envelopes em memória;
- distinção entre blocos públicos e internos;
- bloqueio quando falta política de publicação;
- bloqueio para seletor inexistente, referência não resolvida, marcadores incompatíveis e atribuições conflitantes.

Uma segunda fixture complexa amplia a cobertura para:
- front matter aninhado com datas e faixa de orçamento;
- sequências de mapas e listas aninhadas com índices estáveis;
- escalares textuais, booleanos, numéricos, nulos, datas simples entre aspas/sem aspas e blocos literais/dobrados preservados sem coerção de domínio;
- chaves JSON Pointer com `/` e `~` escapados;
- tabelas GFM com linhas/células preservadas e listas aninhadas com profundidade;
- links convertidos em Evidence e imagens convertidas em MediaAsset/MediaUsage por atributos explícitos;
- excursão com base de partida e destinos ordenados;
- DayPlan com sequência única e referências tipadas;
- BudgetItem com `amount_min`, `amount_max`, moeda e unidade de custo;
- histórico de decisões com supersessão;
- proveniência por campo, inclusive escrita em índice de array já existente e bloqueio de índices inexistentes.

A auditoria comparou os 22 tipos declarados em `schemaByType` com os registros da fixture. A cobertura sintética agora contém todos os 22: Place, VisitGroup, Activity, Excursion, DayPlan, Decision, AttractionEditorial, FoodEditorial, RestaurantEditorial, StayEditorial, CityEditorial, FoodExperience, BudgetItem, EmergencyContact, Evidence, MediaAsset, MediaUsage, Restaurant, Stay, RouteStage, TransitConnection e TransportLeg. A última lacuna — RouteStage e CityEditorial — foi preenchida nesta versão. Os testes verificam mapeamento, referências tipadas e proveniência dos campos de percurso e conteúdo editorial de cidade. Casos negativos já cobrem contato oficial sem Evidence/data de verificação e conexão com trecho incompatível. A cobertura é de famílias e cenários sintéticos; não demonstra ainda paridade com ocorrências reais, exaustividade de todos os campos dos schemas ou equivalência visual.

**Validação automatizada da versão 0.3 (PR #412, integrada em `8f95d3271cbe67f761197ca9d9ef5e8726f28e6e5ef7543450420add5c8761e5`):** `npm ci --no-audit --no-fund` e `npm run typecheck` aprovados; Vitest aprovado com 10 arquivos e 144 testes; suíte Python geral aprovada com 169 testes, dos quais 17 integrações com roteiros reais foram ignoradas pelo gate de `trips/**`; fiscalização de Design Tokens e Required Skills evidence aprovadas. A detecção confirmou que `trips/**` não mudou. Esta validação não equivale à autorização para processar fontes reais.

**Validação automatizada da versão 0.2:** `npm ci --no-audit --no-fund` aprovado; `npm run typecheck` aprovado; Vitest aprovado com 10 arquivos e 140 testes; suíte Python geral aprovada com 169 testes, dos quais 17 integrações com fontes reais foram ignoradas pelo gate de `trips/**`; fiscalização de Design Tokens aprovada; Required Skills evidence aprovada. A detecção confirmou `trips_changed=false`. Pages, DOM de roteiro e Playwright não são aplicáveis enquanto não houver alteração de fontes de viagem ou apresentação.

## 8. Limitações conhecidas

- Front matter é inventariado recursivamente por JSON Pointer, incluindo sequências e estruturas aninhadas. Escalares e blocos multilinha são preservados como valores YAML, sem conversão semântica automática. Aliases e merge keys são bloqueados porque a proveniência precisaria apontar também para a âncora/definição efetiva; não são expandidos silenciosamente. Chaves duplicadas, não textuais e raízes que não sejam mapas também bloqueiam. Ainda não há suporte para tags customizadas, aliases com proveniência composta, merge keys, nem garantia de cobertura de todas as extensões YAML.
- Seletores de corpo são caminhos exatos da árvore; não há busca heurística por heading, classe, título ou conteúdo.
- O mapeamento de campos aceita valores diretos e não implementa conversões arbitrárias, cálculos, parsing de datas livres ou deduplicação. Datas YAML permanecem valores escalares; sua interpretação como datas de domínio exige regra explícita.
- O plano contém registros-base explicitamente preparados; ainda não há geração automática de entidades a partir de padrões genéricos.
- A proveniência é registrada por unidade e referência de destino; a expansão para proveniência individual de cada campo e regra de transformação será aprofundada antes de qualquer conversão real.
- O relatório de cobertura não equivale à paridade integral do documento: conteúdo editorial, links, imagens, tabelas, listas e HTML precisam de auditoria específica.
- A validação de schema carrega os schemas locais do pacote; o adaptador não acessa o filesystem para ler fontes de viagem, não acessa rede e não grava arquivos.

## 9. Próximo gate

Auditar a cobertura campo a campo contra os schemas e contratos, identificar campos opcionais ainda sem cenário, ambiguidades que exigem decisão humana e regras de transformação ainda não exercitadas. Em seguida, completar round-trip/dry-run e emitir relatório de prontidão com limites explícitos antes de solicitar autorização para leitura da fonte real.

A leitura de `trips/egito.md` continua sendo um gate separado e não está autorizada por esta implementação. Nenhum dado real será processado antes de autorização explícita.
