---
layout: page
title: "Contrato Editorial dos Roteiros"
permalink: /metodo/contrato-editorial-roteiros/
---

# Contrato Editorial dos Roteiros

**Versão:** 1.0  
**Referência de implementação:** `trips/egito.md` (modelo editorial vigente)  
**Escopo:** migração progressiva dos 16 documentos individuais do Planejador de Viagens.

> Este contrato formaliza a estrutura editorial observada e aprovada no roteiro do Egito. Não substitui as Skills de Planejamento, Apresentação Editorial, Sistema de Design, Atrações, Gastronomia ou Hospedagem. Em caso de conflito, prevalece a Skill responsável pelo domínio.

## 1. Objetivo e regra central

Todos os roteiros devem oferecer uma experiência de leitura consistente com o Egito, preservando a profundidade e as particularidades de cada destino.

A migração deve **reorganizar e apresentar melhor o conteúdo existente**, não reescrever silenciosamente o planejamento. Não remover fatos, atrações, fontes, custos, ressalvas, alternativas, decisões ou pendências válidas. Não transformar hipótese em decisão, sugestão em confirmação, nem criar dados ausentes.

O Egito é a referência estrutural e visual. Seu conteúdo específico — cidades, noites, atrações, custos, datas e logística — nunca deve ser copiado para outros roteiros.

## 2. Hierarquia de fontes e responsabilidades

| Assunto | Fonte responsável |
|---|---|
| Parâmetros gerais, duração, origem/retorno, estados e método de planejamento | [Skill de Planejamento](./Skill_Planejamento_Inteligente_de_Viagens.md) |
| Composição da página, front matter editorial, publicação e transformação | [Skill de Apresentação Editorial](./Skill_Apresentacao_Editorial_de_Roteiros.md) |
| Tokens, temas, contratos visuais e validação de interface | [Skill do Sistema de Design](./Skill_Sistema_de_Design.md) |
| Conteúdo e estrutura das fichas de atrações | [Skill de Atrações por Cidade](./Skill_Guia_de_Atracoes_por_Cidade.md) |
| Pratos, ingredientes, alergênicos e restaurantes | [Skill de Gastronomia Local](./Skill_Guia_de_Gastronomia_Local.md) |
| Regiões, critérios e propriedades de hospedagem | [Skill de Hospedagem por Cidade](./Skill_Guia_de_Hospedagem_por_Cidade.md) |
| Dados, decisões, fontes, logística e histórico específicos da viagem | Documento individual em `trips/*.md` |
| Índice, agrupamentos e decisões transversais | Atlas mestre |

O documento individual permanece a fonte principal da viagem. O Atlas não deve duplicar conteúdo operacional.

## 3. Estrutura editorial de referência

A estrutura deve seguir a sequência abaixo, omitindo apenas subseções sem conteúdo aplicável. Não criar seções vazias para cumprir uma lista.

1. **Identidade e visão geral**
   - Front matter com número, título, estado, período, capa e metadados editoriais disponíveis.
   - Título editorial e subtítulo descritivo.
   - Resumo fiel à rota-base e às decisões vigentes.
   - Galeria de abertura com imagens relevantes aos destinos efetivamente incluídos.
   - Indicadores: duração porta a porta, noites, cidades-base, período, origem/retorno e orçamento, quando houver dados rastreáveis.
2. **Decidir se vale a pena**
   - Resumo executivo e ficha de decisão.
   - Atratividade e experiências prioritárias.
   - Época recomendada e comparação sazonal quando houver base suficiente.
   - Viabilidade, rota e duração porta a porta.
3. **Formato, noites e orçamento**
   - Orçamento resumido e custo-benefício.
   - Rota detalhada e sequência geográfica.
   - Distribuição de noites e estratégia de permanência.
   - Alternativa curta ou extensões somente quando já fizerem parte da pesquisa.
4. **Roteiro por cidade-base**
   - Perfil e logística da base.
   - Atrações.
   - Bate-voltas e excursões desde a base.
   - Gastronomia.
   - Bairros e hospedagem.
   - Transporte local.
   - Repetir a estrutura por base, adaptando o conteúdo ao destino.
   - A seção de bate-voltas deve permanecer associada à cidade-base correspondente. Aplicar os limites e classificações da Skill de Planejamento.
5. **Planejamento transversal**
   - Comparação global de hospedagem quando houver pesquisa comparável.
   - Requisitos eliminatórios, distribuição orçamentária e pendências.
   - Ingressos, custos de referência e matriz de acesso/modalidades, quando úteis.
6. **Planejamento da viagem**
   - Roteiro diário de referência.
   - Mapas por grupo de destinos e/ou etapa da rota.
   - Transportes internacionais e internos, organizados por trecho.
   - Orçamento detalhado, premissas, contingências e comparações sazonais pertinentes.
7. **Preparação e informações práticas**
   - Documentos, vistos e regras de entrada.
   - Segurança, saúde, cultura, acessibilidade, contatos e contingências.
   - Fontes consultadas, datas de consulta e itens a reconfirmar.
   - Pendências, alternativas e decisões.
   - Histórico de alterações e link para o Atlas.

## 4. Contratos de conteúdo e componentes

### 4.1 Atrações e experiências

- Usar o contrato de ExperienceCard/HighlightCard estabelecido pelas Skills especializadas e pelo Catálogo de Componentes.
- Classificar prioridade como **imperdível**, **recomendada** ou **complementar**, quando houver avaliação suficiente.
- Preservar observação, percurso/experiência, acesso e custo, horário, cuidados e integração ao roteiro.
- Cada ficha de atração deve respeitar o padrão de imagem única e atribuição verificável definido na Skill Editorial.
- Não converter texto narrativo em card apenas para uniformizar aparência; aplicar o componente quando a unidade de conteúdo for efetivamente uma atração/experiência.

### 4.2 Bate-voltas e excursões

- Manter a análise junto à cidade-base de origem.
- Apresentar duração porta a porta, frequência, conexões, custo, esforço, tempo útil no destino e alternativa com pernoite quando pertinente.
- Comparações de transporte devem estar dentro da excursão ou do trecho ao qual pertencem. Não deslocar uma comparação para uma seção global desconectada do contexto.
- Distinguir bate-volta, excursão longa, parada de passagem e extensão opcional.

### 4.3 Gastronomia e restaurantes

- FoodCard representa prato/bebida e usa o contrato de subseções da Skill de Gastronomia.
- RestaurantCard representa estabelecimento e mantém oferta/menu, preços, funcionamento, endereço/contato, pagamento e fontes.
- Gastronomia tem hierarquia visual secundária em relação às atrações; não omitir pratos, alergênicos, fontes ou condições para reduzir o volume da página.

### 4.4 Hospedagem

- Distinguir cidade/região recomendada, critérios de seleção e propriedades candidatas.
- Preservar padrão de conforto, privacidade, localização, preço, datas, condições e pendências.
- Não sugerir que uma propriedade foi reservada ou que sua disponibilidade está garantida.

### 4.5 Transportes

- Organizar a análise por trecho: origem/destino, alternativas, duração porta a porta, custo, conforto, frequência, conexões e riscos.
- Comparações devem estar associadas ao trecho ou à excursão específica.
- Separar dados observados, estimativas e itens a reconfirmar.
- Incluir acesso ao aeroporto, tempo do centro ao aeroporto e antecedência recomendada quando aplicável.

### 4.6 Mapas

- Incluir mapas quando ajudarem a compreender a geografia, as bases, os bate-voltas ou a sequência da viagem.
- Representar a rota-base separadamente de opções e extensões. Não incluir destinos opcionais como se fossem parte do percurso confirmado.
- Um mapa pode agrupar cidades próximas; rotas complexas podem exigir mapas por região ou etapa.

## 5. Front matter e indicadores

- Respeitar o contrato de entrada definido na Skill Editorial.
- Metadados editoriais devem ter origem rastreável e não contradizer o corpo do roteiro.
- Os seis indicadores, quando disponíveis, seguem as chaves semânticas: `duration`, `accommodation`, `base-cities`, `period`, `origin-return` e `budget`.
- Não inferir duração, noites, orçamento ou período a partir de texto ambíguo. Se o dado estiver ausente ou inconsistente, registrar a pendência e omitir o indicador até validação.
- O status visível deve refletir o estado real do planejamento. Não usar linguagem de reserva ou confirmação sem declaração explícita do usuário.

## 6. Regras de preservação durante a migração

Antes de alterar um roteiro, produzir inventário de:
- decisões aprovadas e alternativas não aprovadas;
- cidades, regiões, atrações, restaurantes e hospedagens;
- noites, calendário, deslocamentos e comparações de transporte;
- valores, moedas, premissas, totais e itens excluídos;
- vistos, entrada, segurança, saúde e acessibilidade;
- fontes, datas de consulta, créditos e licenças;
- mapas, imagens, links, pendências e histórico.

Durante a migração:
- preservar o texto válido, mesmo que sua posição mude;
- remover duplicações somente quando a equivalência for comprovada;
- não substituir fontes antigas por novas sem registrar a razão e a data;
- não atualizar preços, horários, vistos ou segurança como parte automática da migração visual;
- não resolver contradições por inferência; registrar para revisão;
- não alterar rota, agrupamento, datas, noites, orçamento ou estado sem autorização.

## 7. Validação obrigatória por roteiro

Uma migração só pode ser considerada concluída quando passar por:

1. **Integridade de conteúdo:** todos os itens do inventário foram preservados ou têm justificativa explícita de consolidação.
2. **Coerência editorial:** títulos, hierarquia e sequência seguem este contrato.
3. **Coerência de dados:** front matter, indicadores, resumo, mapa, bases e calendário não se contradizem.
4. **Coerência de domínio:** atrações, bate-voltas, gastronomia, hospedagem e transporte seguem suas Skills.
5. **Fontes e imagens:** links, datas, autoria, licença, alt text e créditos continuam presentes.
6. **Publicação:** Jekyll gera a página sem erros; navegação e links internos funcionam.
7. **Responsividade e acessibilidade:** validar desktop e mobile, headings, foco, contraste, imagens, tabelas e mapas.
8. **Revisão visual comparativa:** conferir lado a lado com o Egito, sem exigir que destinos diferentes tenham o mesmo volume ou conteúdo.
9. **Atlas:** atualizar apenas se uma decisão estrutural ou o estado geral tiver mudado.

Cada roteiro deve ser migrado em PR próprio ou em PRs pequenos de escopo inequívoco. Não mesclar sem autorização explícita.

## 8. Aplicação progressiva

O fluxo aprovado para esta rodada é:
1. Formalizar este contrato e inventariar os 16 roteiros.
2. Migrar Marrocos como piloto completo, preservando seu conteúdo e suas decisões.
3. Comparar Marrocos com Egito e corrigir o contrato se a experiência revelar lacunas reais.
4. Após aprovação do piloto, migrar os roteiros complexos (China, Japão e Coreia) e depois os demais em ondas por maturidade.
5. Manter roteiros apenas desejados ou em avaliação em formato proporcional ao estágio; não fabricar conteúdo para fazê-los parecer completos.

**Registro de versão:** 1.0 — formalização do modelo do Egito como contrato de migração, sem alteração de decisões de viagem.
