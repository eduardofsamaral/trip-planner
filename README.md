# Planejador de Viagens

Repositório de preservação e continuidade do **Atlas Pessoal de Viagens**. Reúne o documento mestre, os roteiros individuais e o guia operacional que define como pesquisar, planejar, comparar e atualizar as viagens.

> **Ponto de partida:** consulte primeiro o [Atlas Pessoal de Viagens — documento mestre](./docs/Atlas_Pessoal_de_Viagens_mestre.md). As regras completas de trabalho estão em [Skill — Planejamento Inteligente de Viagens](./docs/Skill_Planejamento_Inteligente_de_Viagens.md).
>
> **Fonte da verdade:** este repositório no GitHub é a única fonte oficial e operacional. A Skill define os parâmetros configuráveis que orientam o Atlas e todos os roteiros.

## Painel visual de acompanhamento

![Painel de maturidade do planejamento de viagens](./assets/painel-viagens.svg)

O painel resume a completude documental dos 14 roteiros por critérios objetivos. Os metadados de identificação ficam no frontmatter YAML no início de cada arquivo em `trips/`; a pontuação e a faixa são calculadas diretamente do conteúdo desses documentos.

A atualização do painel é **exclusivamente manual**: não há execução por commit, agendamento ou outro gatilho automático. Para atualizar, acesse **Actions → Atualizar painel de viagens → Run workflow**. O workflow gera o SVG e abre ou atualiza um Pull Request para revisão; não grava diretamente na `main` nem mescla automaticamente.

**Importante:** não existe uma tabela paralela de status. O gerador lê os 14 documentos, valida IDs e metadados e calcula a classificação. A execução manual consome minutos de GitHub Actions somente quando acionada e continua sujeita à franquia e às regras de cobrança do plano.

### Critérios objetivos do painel

Cada roteiro recebe um ponto por dimensão documentada, totalizando dez pontos:

1. Rota e duração: seção de roteiro/rota/sequência/calendário com duração explícita em dias ou noites.
2. Cidades-base e noites: seção de bases e referência explícita a noites.
3. Atrações e passeios: seção própria de atrações, passeios, visitas ou prioridades.
4. Transporte e deslocamentos: seção própria de transporte, deslocamentos ou logística.
5. Voos de entrada/saída: seção de voos/passagens/entrada/saída internacional com código IATA de aeroporto no próprio contexto. O painel verifica a presença do código; a conferência de que ele corresponde à origem/retorno configurados continua sendo uma validação de conteúdo do roteiro.
6. Época e comparação sazonal: seção dedicada de comparação sazonal, comparação de janelas ou comparação de períodos. A elegibilidade para produzir essa comparação é calculada separadamente, sem contar este sexto critério.
7. Orçamento com valores: seção de orçamento/custos com valores monetários.
8. Hospedagem: seção de hospedagem/acomodação/hotéis com referência a quarto, privacidade ou noites.
9. Documentos e segurança: evidência de seção sobre documentos/visto/passaporte e também de seção sobre segurança/emergência/cuidados/cultura.
10. Mapas e fontes: presença de seções de mapas e de fontes/referências.

**Faixas:** inicial (0–4), parcial (5–7) e avançado (8–10). Os critérios são verificações estruturais automáticas, não uma avaliação da qualidade, viabilidade, atualidade ou aprovação do roteiro. A classificação pode mudar quando o documento é atualizado; não representa reserva ou confirmação da viagem.

O frontmatter contém somente os campos de identificação `trip_id` e `trip_name`. O nível não é preenchido manualmente. A elegibilidade para a comparação sazonal exige pelo menos 7 dos 9 critérios não sazonais; o critério sazonal não pode contar para sua própria elegibilidade. O gerador exige exatamente 14 arquivos Markdown, IDs únicos e contínuos de 01 a 14. Para validar sem alterar o SVG, execute `python3 scripts/generate_dashboard.py --check`. Os testes automatizados podem ser executados com `python3 -m unittest discover -s tests -v`.

## Objetivos do repositório

- Preservar o histórico documental e reduzir o risco de perda de arquivos.
- Manter um índice central e um arquivo independente para cada viagem.
- Permitir revisão, comparação de versões e recuperação de alterações pelo histórico do Git.
- Distinguir destinos desejados, pesquisas, roteiros planejados e viagens efetivamente reservadas/realizadas.
- Manter decisões e restrições do projeto consistentes entre conversas e atualizações.

## Estrutura

```text
.
├── README.md
├── docs/
│   ├── Atlas_Pessoal_de_Viagens_mestre.md
│   └── Skill_Planejamento_Inteligente_de_Viagens.md
└── trips/
    ├── 01_china.md
    ├── 02_japao.md
    ├── 03_dolomitas-cinque-terre-suica-floresta-negra.md
    ├── 04_aurora-boreal.md
    ├── 05_egito.md
    ├── 06_america-do-sul.md
    ├── 07_mexico-yucatan.md
    ├── 08_canada.md
    ├── 09_sao-petersburgo.md
    ├── 10_marrocos.md
    ├── 11_turquia.md
    ├── 12_coreia-do-sul.md
    ├── 13_franca-normandia-monte-saint-michel.md
    └── 14_adriatico-croacia-montenegro-albania.md
```

A organização separa a documentação central dos roteiros: `docs/` contém o Atlas mestre e a Skill operacional; `trips/` contém um arquivo independente para cada viagem. Os links relativos foram ajustados para essa estrutura. Mantenha os nomes e a numeração dos arquivos para preservar a correspondência com o Atlas.

## Regras permanentes do projeto

Estas regras resumem os princípios que devem orientar toda alteração. A Skill operacional contém os procedimentos e critérios completos e prevalece como referência detalhada, respeitada a hierarquia de decisões descrita nela.

### Regras de duração e rota

1. **Origem e retorno:** aplicar o parâmetro configurado na Skill; o padrão atual é Recife (REC), mas pode ser substituído explicitamente para uma viagem.
2. **Duração máxima:** aplicar o limite configurado na Skill; o padrão atual é 30 dias corridos porta a porta, incluindo voos, conexões, deslocamentos internos e retorno à origem configurada.
3. Priorizar ritmo confortável, bases regionais e rotas geograficamente coerentes; evitar trocas excessivas de hospedagem e retornos desnecessários.
4. Não agrupar destinos apenas por proximidade no mapa: considerar conexões, fronteiras, tempo porta a porta, sazonalidade e esforço.
5. Não transformar sugestões em decisões, reservas ou viagens confirmadas sem aprovação explícita.

### Cidades-base e bate-voltas

6. Avaliar bate-voltas pelo percurso completo porta a porta, incluindo acesso a terminais, espera, conexões e trecho final até a atração.
7. **Bate-volta recomendado:** preferencialmente até 2 horas por sentido. **Possível, porém cansativo:** acima de 2h e até 3h por sentido, apenas com pelo menos 4h úteis no destino, horários confiáveis e poucas conexões. Acima de 3h por sentido, avaliar pernoite ou outro agrupamento.
8. Antes de adicionar pernoite, avaliar se a cidade está no corredor natural da rota ou exige desvio desproporcional.

### Sazonalidade e orçamento

9. Escolher a estação principal com base nas atrações prioritárias e na experiência desejada, não apenas por preferência genérica.
10. A comparação sazonal completa entre período principal e alternativo só é obrigatória quando a viagem atingir **7/9 pontos nos critérios não sazonais** do painel. O critério sazonal fica fora desse cálculo para evitar circularidade. Abaixo disso, registrar apenas alertas sazonais indispensáveis à viabilidade e deixar a comparação completa pendente. Preservar a estação principal e decisões já aprovadas.
11. Derivar o ano-base do orçamento segundo a regra da Skill: registrar a data da análise, a janela recomendada, o ano-base e a justificativa. Respeitar datas/anos previamente aprovados.
12. Separar fatos confirmados, estimativas, hipóteses, recomendações e pontos que precisam ser reconfirmados. Preços, horários, transportes, vistos, regras de entrada, segurança e disponibilidade exigem pesquisa atualizada.

### Cálculo de deslocamentos aéreos

- Aplicar integralmente os critérios porta a porta da **Etapa 5 da Skill**, referência operacional única para essa comparação. Em resumo: incluir acesso ao aeroporto, antecedência oficial (ou estimativa provisória de 2h para voos domésticos e 3h para internacionais quando não houver orientação), voo/conexões, desembarque/bagagem e trajeto final; comparar com o percurso completo dos modais não aéreos. Se a diferença total for de até 2 horas, preferir o não aéreo quando seguro e viável. Consultar a Skill para critérios, exceções e margens detalhadas.


### Documentação e preservação

13. O Atlas mestre é o índice central; cada viagem mantém seu próprio documento.
14. Preservar numeração, decisões válidas, estrutura e links relativos. Alterações estruturais exigem explicação e confirmação.
15. Antes de editar, consultar a versão mais recente do Atlas e do documento individual pertinente. Não usar cópias antigas ou arquivos combinados obsoletos como fonte principal.
16. Ao alterar roteiro, agrupamento, numeração, foco ou duração, atualizar também o Atlas mestre.
17. Incluir, conforme aplicável, cidades-base, noites, atrações, museus, transportes, hospedagem, custos, documentos, segurança, contatos de emergência, fontes e mapas dos grupos de destinos.
18. Registrar fontes e datas de consulta; indicar o que deve ser reconfirmado antes da viagem.

## Índice dos roteiros

| Nº | Viagem | Arquivo |
|---:|---|---|
| 01 | China | [01_china.md](./trips/01_china.md) |
| 02 | Japão | [02_japao.md](./trips/02_japao.md) |
| 03 | Dolomitas, Cinque Terre, Suíça e Floresta Negra | [03_dolomitas-cinque-terre-suica-floresta-negra.md](./trips/03_dolomitas-cinque-terre-suica-floresta-negra.md) |
| 04 | Aurora Boreal | [04_aurora-boreal.md](./trips/04_aurora-boreal.md) |
| 05 | Egito | [05_egito.md](./trips/05_egito.md) |
| 06 | América do Sul | [06_america-do-sul.md](./trips/06_america-do-sul.md) |
| 07 | México — Yucatán | [07_mexico-yucatan.md](./trips/07_mexico-yucatan.md) |
| 08 | Canadá | [08_canada.md](./trips/08_canada.md) |
| 09 | São Petersburgo | [09_sao-petersburgo.md](./trips/09_sao-petersburgo.md) |
| 10 | Marrocos | [10_marrocos.md](./trips/10_marrocos.md) |
| 11 | Turquia | [11_turquia.md](./trips/11_turquia.md) |
| 12 | Coreia do Sul | [12_coreia-do-sul.md](./trips/12_coreia-do-sul.md) |
| 13 | França — Paris, Normandia e Monte Saint-Michel | [13_franca-normandia-monte-saint-michel.md](./trips/13_franca-normandia-monte-saint-michel.md) |
| 14 | Adriático — Croácia, Montenegro e Albânia | [14_adriatico-croacia-montenegro-albania.md](./trips/14_adriatico-croacia-montenegro-albania.md) |

Para status, duração, sazonalidade, orçamentos e decisões mais recentes, consulte sempre o Atlas e o arquivo individual correspondente; esta tabela é apenas um índice de arquivos.

## Fluxo para atualizar o projeto

1. Identificar a solicitação e a viagem afetada.
2. Ler a versão mais recente do Atlas mestre e do documento individual.
3. Identificar decisões aprovadas, hipóteses e conteúdo que não pode ser alterado silenciosamente.
4. Pesquisar informações atuais quando a alteração depender de dados mutáveis.
5. Atualizar o documento individual preservando o conteúdo válido.
6. Atualizar o Atlas mestre quando houver impacto no índice, agrupamento, numeração, duração ou status.
7. Conferir links relativos, datas, totais de dias porta a porta e consistência entre os arquivos.
8. Registrar no resumo da alteração o que mudou, por quê e quais pontos permanecem pendentes.
9. Fazer todas as alterações no GitHub por branch e Pull Request direcionado à `main`; não gravar diretamente na `main` nem mesclar sem autorização explícita.

## Convenções de status

- **Desejado:** destino ou experiência na lista de interesse.
- **Pesquisando:** informações de atrações, época, logística, custos ou regras ainda em levantamento.
- **Roteiro montado / Planejado:** sequência organizada, ainda sujeita a revisão.
- **Reservado:** somente quando serviços foram efetivamente reservados; registrar quais.
- **Realizado:** viagem concluída.

Não usar “reservado” como sinônimo de “planejado”.

## Histórico e cópias de segurança

- Usar commits pequenos e descritivos; o histórico do GitHub preserva versões e permite comparar ou recuperar alterações.
- Para revisões grandes, trabalhar em branch e Pull Request; não editar diretamente a `main`.
- Manter periodicamente uma cópia de recuperação independente do repositório em local seguro e com acesso restrito. Essa cópia é apenas contingência: **não é fonte operacional nem deve ser editada para continuar o planejamento**. Qualquer recuperação deve ser comparada com a `main` atual e proposta por Pull Request.
- Se o repositório for privado, revisar cuidadosamente quem tem acesso. Não incluir dados pessoais sensíveis, números de documentos, localizadores de reserva, senhas ou credenciais.

## Licenças e conteúdo de terceiros

As imagens e referências externas incluídas nos roteiros podem ter licenças próprias. Antes de redistribuir imagens ou outros materiais, conferir as páginas de origem e preservar atribuições e condições de licença. Links externos não significam que o conteúdo esteja sob licença aberta.

Usar exclusivamente imagens hospedadas nas fontes originais, referenciadas por URLs estáveis; não baixar, copiar, embutir em base64, versionar nem armazenar imagens localmente. Manter créditos, página de origem, autor e licença informada pela fonte, sem presumir que conteúdo disponível na internet seja reutilizável. Para o GitHub, preferir miniaturas externas com largura de até 960 px e abaixo de 5 MB (idealmente abaixo de 1,5 MB). Revisar manualmente os links de imagem sob demanda (a revisão pode ser solicitada periodicamente, mas não existe agendamento ou monitoramento recorrente); se houver falha, verificar a página original e propor substituição com origem/licença verificáveis, sem trocar automaticamente imagens aprovadas. O painel visual pode ser regenerado por GitHub Actions somente por acionamento manual (`workflow_dispatch`), sem agendamento ou gatilhos automáticos; qualquer SVG alterado deve ser proposto por Pull Request, nunca gravado diretamente na `main`. Não habilitar cobranças nem excedentes pagos; se a franquia gratuita não estiver disponível, manter a atualização manual. Não embutir imagens em base64 no Markdown.

---

**Idioma principal:** português (Brasil).  
**Documento mestre:** `Atlas_Pessoal_de_Viagens_mestre.md`.  
**Guia operacional:** `Skill_Planejamento_Inteligente_de_Viagens.md`.