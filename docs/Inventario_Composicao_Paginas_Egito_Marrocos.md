# Inventário da composição das páginas de roteiro — Egito e Marrocos

**Data da inspeção:** 30/12/2026  
**Branch-base:** `main`  
**Commit-base:** `6a997c75200a367094dd7127e977f22d4694cd22c1bf2be9b278b5016f5abb27`  
**Escopo:** inventário técnico e arquitetural; nenhuma alteração de dados, conteúdo editorial, schemas ou apresentação.

## 1. Objetivo e limites

Este inventário identifica onde estão hoje as responsabilidades de carregamento, seleção, associação semântica, composição de view models, estrutura HTML, ordem e apresentação das páginas Astro de Egito e Marrocos.

Não propõe ainda uma reescrita nem muda contratos. O próximo passo de implementação deve usar este inventário para extrair composição compartilhada por fatias, com testes de equivalência, sem transformar particularidades legítimas de cada roteiro em exceções de layout.

## 2. Autoridades aplicadas

- **Publication Plan validado:** seleção, ordem, visibilidade, estado e cobertura das unidades publicadas.
- **Contrato do Template Editorial Astro 2.1:** sequência global e estrutura de primeiro nível.
- **Contrato Editorial 3.3:** semântica e alocação dos conteúdos por agrupamento.
- **Skill de Apresentação Editorial 6.32:** transformação/publicação e fronteira entre dados e renderer.
- **Skill do Sistema de Design 3.6:** responsabilidades visuais, tokens, CSS, acessibilidade e responsividade.
- **Skill de Estratégia de Testes E2E 1.0:** cobertura diagnóstica por domínio e validação das páginas.

O template global não autoriza páginas individuais a decidir a ordem das seções. O Publication Plan não deve ser substituído por inferência de headings, Markdown ou posição incidental dos registros.

## 3. Mapa de responsabilidades atual

| Camada | Responsabilidade observada | Estado |
|---|---|---|
| `lib/egypt.ts` / `lib/morocco.ts` | Ler manifest, agregados compartilhados e da viagem, Markdown editorial, validar dataset e Publication Plan, compor documento e enriquecer categorias culinárias | Implementações quase paralelas, com diferenças legítimas na lista de agregados |
| `pages/egito/index.astro` | Selecionar bases/circuitos/bate-voltas; associar atrações a bases e excursões; compor cartões de excursão; regiões, transporte local, vistos, segurança, timeline, transporte, orçamento e slots | Concentra lógica semântica e projeções específicas |
| `pages/marrocos/index.astro` | Selecionar bases/circuito; associar conteúdo editorial a bases e paradas; compor excursões/circuito; vistos, segurança, timeline, transporte, orçamento e slots | Concentra lógica semântica e projeções específicas |
| `TripPageTemplate.astro` | Define a ordem macro por slots nomeados e a seção de preparação | Já compartilhado; estrutura externa é centralizada, mas o conteúdo dos slots continua sendo composto pelas páginas |
| `EditorialSections.astro` | Agrupar fichas por tipo e renderizar City, Attraction, Food, Restaurant e StaySection; preparar mídia, classificação, detalhes e carrossel de gastronomia | Orquestrador ainda genérico e com responsabilidades de apresentação |
| View models por família | Projetar atributos de gastronomia, restaurante e hospedagem; atração tem composição parcial | Extrações incrementais, não uma fronteira uniforme |
| Componentes visuais | HTML, CSS, semântica e interação de cards/seções | Reutilizados, mas alguns recebem records e callbacks genéricos |

## 4. Diferenças e duplicações confirmadas

### 4.1 Carregadores

Os dois loaders repetem a mesma sequência estrutural:
1. criar validadores de schemas;
2. carregar manifest, catálogos compartilhados e agregados da viagem;
3. ler recursivamente Markdown editorial;
4. interromper em erros bloqueantes;
5. parsear e validar Publication Plan;
6. compor Publication Document;
7. interromper quando a composição está bloqueada;
8. retornar documento, plano e registros de domínio.

As listas de arquivos agregados diferem porque Egito e Marrocos possuem domínios editoriais distintos. A extração futura pode compartilhar o mecanismo e manter declarativas as listas de entrada por viagem; não deve forçar ambos os destinos a carregar os mesmos agregados.

### 4.2 Seleção e agrupamento

As páginas fazem associações próprias entre:
- VisitGroup e Place;
- CityEditorial e VisitGroup/Place;
- AttractionEditorial e Activity/Place;
- day plans, day trips e Excursion;
- RegionEditorial e base;
- FoodEditorial, RestaurantEditorial e localização;
- LocalTransportEditorial e VisitGroup.

A lógica não é equivalente. Egito inclui, por exemplo, reconciliação de atividades de excursão com destinos e atrações; Marrocos deriva pertencimento de Place por relação hierárquica e trata paradas do circuito. Essas regras não devem ser unificadas por igualdade superficial de código: precisam ser expressas como políticas tipadas de associação e testadas por domínio.

### 4.3 Apresentação e composição

`TripPageTemplate` já controla a sequência macro, mas cada página ainda prepara manualmente os conteúdos dos slots. As páginas selecionam componentes, criam objetos de props, definem rótulos de transporte, formatam datas, montam referências de vistos/segurança e constroem estruturas de timeline/transportes.

`EditorialSections` também mantém:
- `Array<Record<string, any>>` em sua API;
- conversões locais de records para lookup records;
- seleção e ordenação de fichas;
- preparação de mídia e classificação;
- títulos e linhas de detalhes;
- markup de grupos e controles de carrossel.

Portanto, as extrações de view models por família ainda não tornaram a página inteiramente orientada a dados. A responsabilidade de apresentação está dividida entre páginas, orquestrador e componentes.

## 5. Matriz de cobertura por seção global

| Seção canônica | Componente/estrutura existente | Composição residual na página |
|---|---|---|
| Abertura | `TripPageTemplate`, `TripGallery`, `Chip` | Escolha de mídia hero/galeria, chips, valores e estado de visto |
| Percurso e mapa | Componentes de rota/mapa e `IntercityRoute` | Seleção de etapas, agrupamento e construção de props |
| Agrupamentos | `CityBase`, `ItineraryCircuitPanel`, `ItineraryCircuitPresentation`, `EditorialSections` | Seleção de conteúdo por base/circuito, associação de registros e ordem interna |
| Decisão sazonal | `SeasonalComparison` | Seleção de comparação e evidências |
| Informações transversais | Componentes editoriais e narrativos | Filtragem e alocação de fichas |
| Execução detalhada | `DailyTimeline`, `TransportExecutionSection`, `TransportComparison`, `ExcursionOverview`, `ExcursionCards` | Construção de timeline, trechos, alternativas, excursões e rótulos |
| Orçamento | `TripBudgetSummary` | Projeção de resumo e totais |
| Preparação | `VisaCard`, `CultureSafety`, `EmergencyContacts` | Mapeamento de registros, formatação e, em alguns casos, texto literal nas páginas |
| Fontes e pendências | Slots do template e markup local | Listas de fontes ainda escritas diretamente nas páginas |
| Diagnósticos | Slot do template | Contagens e mensagens específicas de migração |

## 6. Principais riscos arquiteturais

1. **Contrato frouxo entre páginas e componentes:** `Record<string, any>` permite que dados inválidos atravessem a fronteira e empurra normalização para a apresentação.
2. **Composição duplicada:** a página decide associações, ordem e rótulos que deveriam residir em adaptadores/compositores tipados.
3. **Orquestrador sobrecarregado:** `EditorialSections` combina seleção de componente, transformação de dados, ordenação, mídia, detalhes e interação.
4. **Diferenças sem política explícita:** as regras de Egito e Marrocos podem divergir sem que fique claro se a diferença é editorial, de domínio ou acidental.
5. **Testes de página monolíticos:** um teste de preview de página não substitui testes independentes de cada domínio e de contratos de composição.
6. **Fontes e texto de preparação no markup:** parte da apresentação transversal continua hardcoded na página, embora os dados canônicos e evidências já existam em estruturas próprias.

## 7. Arquitetura-alvo recomendada

Sem alterar a autoridade das fontes:

1. **Loader compartilhado configurável:** mecanismo único para validação/carregamento; cada viagem declara manifest, agregados e diretório editorial.
2. **Composição de publicação:** continua consumindo exclusivamente Publication Plan validado para seleção, ordem, visibilidade e cobertura.
3. **Adaptadores de domínio:** funções tipadas por família/agrupamento transformam registros publicados e registros canônicos em view models; sem records crus na UI.
4. **Page view model:** um compositor de página reúne abertura, percurso, etapas, execução, orçamento, preparação, fontes e diagnósticos em contrato único.
5. **Template compartilhado:** recebe o view model e controla a ordem canônica; slots internos só quando houver extensão legítima documentada.
6. **Componentes de seção:** recebem contratos próprios e controlam estrutura, estados vazios, acessibilidade e responsividade.
7. **Páginas de destino:** limitam-se a carregar configuração e passar o view model ao template; não selecionam fichas nem escrevem HTML interno.

O compositor deve ter políticas explícitas para os tipos de agrupamento (cidade-base, circuito itinerante e região). Não achatar esses tipos num único modelo genérico nem introduzir condicionais por slug.

## 8. Sequência proposta de implementação

| Etapa | Entrega | Critério de saída |
|---|---|---|
| A | Extrair loader compartilhado sem mudar listas de agregados | Testes unitários e ambos os loaders preservam o mesmo documento/diagnósticos |
| B | Definir contratos tipados para agrupamentos e referências | Sem `any` na fronteira nova; referências ausentes/ambíguas têm estado explícito |
| C | Extrair compositores de CityBase e circuitos | Testes unitários de associação e ordem para Egito e Marrocos |
| D | Criar `TripPageViewModel` e compositor global | Todos os slots canônicos têm fonte explícita; páginas não projetam seções |
| E | Reduzir `EditorialSections` a renderização de view models estritos | Sem lookup, ordenação semântica ou conversão de records no componente |
| F | Migrar páginas para composição declarativa | Páginas não contêm HTML interno nem regras de domínio |
| G | Validar regressão integral | Testes por domínio, E2E Egito/Marrocos, acessibilidade, desktop/mobile e inspeção visual |

Cada etapa deve ser uma PR coerente e pequena o suficiente para diagnóstico. Não combinar extração de loader, domínio e apresentação em uma alteração indivisível.

## 9. Critérios verificáveis para as próximas PRs

- Não há alteração de conteúdo, schemas ou Publication Plans como efeito colateral de extração arquitetural.
- A ordem da página corresponde ao Contrato do Template Editorial Astro 2.1.
- A seleção/ordem/visibilidade permanece determinada pelo Publication Plan.
- Os três tipos de agrupamento permanecem semanticamente distintos.
- Dados ausentes, referências ambíguas e registros não publicados não são preenchidos por heurística silenciosa.
- Cada compositor tem testes com fixtures de ambos os roteiros quando o contrato é compartilhado; diferenças legítimas têm testes específicos.
- Componentes visuais não recebem registros YAML crus nem `Record<string, any>`.
- A saída renderizada preserva inventário, conteúdo, ordem e interações de Egito e Marrocos.

## 10. Referências de implementação inspecionadas

- `apps/astro-preview/src/pages/egito/index.astro`
- `apps/astro-preview/src/pages/marrocos/index.astro`
- `apps/astro-preview/src/components/TripPageTemplate.astro`
- `apps/astro-preview/src/components/EditorialSections.astro`
- `apps/astro-preview/src/lib/egypt.ts`
- `apps/astro-preview/src/lib/morocco.ts`
- `apps/astro-preview/src/lib/editorial-groups.ts`
- `apps/astro-preview/src/lib/restaurant-editorial-view-model.ts`
- `apps/astro-preview/src/lib/stay-editorial-view-model.ts`
- `apps/astro-preview/src/lib/food-editorial-view-model.ts`

## 11. Limitações desta inspeção

Este documento é inventário arquitetural baseado na leitura dos arquivos da branch `main` indicada acima. Não executa testes, não compara snapshots renderizados, não inspeciona visualmente as páginas e não afirma equivalência pixel a pixel. A sequência proposta é recomendação de implementação, não alteração aprovada dos contratos normativos.
