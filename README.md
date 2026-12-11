# Planejador de Viagens

Repositório de preservação e continuidade do **Atlas Pessoal de Viagens**. Reúne o documento mestre, os roteiros individuais e o guia operacional que define como pesquisar, planejar, comparar e atualizar as viagens.

> **Ponto de partida:** consulte primeiro o [Atlas Pessoal de Viagens — documento mestre](./docs/Atlas_Pessoal_de_Viagens_mestre.md). As regras completas de trabalho estão em [Skill — Planejamento Inteligente de Viagens](./docs/Skill_Planejamento_Inteligente_de_Viagens.md).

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
    ├── 03_europa.md
    ├── 04_aurora-boreal.md
    ├── 05_egito.md
    ├── 06_america-do-sul.md
    ├── 07_mexico-yucatan.md
    ├── 08_canada.md
    ├── 09_sao-petersburgo.md
    ├── 10_marrocos.md
    ├── 11_turquia.md
    └── 12_coreia-do-sul.md
```

A organização separa a documentação central dos roteiros: `docs/` contém o Atlas mestre e a Skill operacional; `trips/` contém um arquivo independente para cada viagem. Os links relativos foram ajustados para essa estrutura. Mantenha os nomes e a numeração dos arquivos para preservar a correspondência com o Atlas.

## Regras permanentes do projeto

Estas regras resumem os princípios que devem orientar toda alteração. A Skill operacional contém os procedimentos e critérios completos e prevalece como referência detalhada, respeitada a hierarquia de decisões descrita nela.

### Regras de duração e rota

1. **Todas as viagens começam e terminam em Recife (REC).**
2. **Limite absoluto de 30 dias corridos por viagem**, contando saída de Recife, voos, conexões, deslocamentos internos e retorno a Recife.
3. Priorizar ritmo confortável, bases regionais e rotas geograficamente coerentes; evitar trocas excessivas de hospedagem e retornos desnecessários.
4. Não agrupar destinos apenas por proximidade no mapa: considerar conexões, fronteiras, tempo porta a porta, sazonalidade e esforço.
5. Não transformar sugestões em decisões, reservas ou viagens confirmadas sem aprovação explícita.

### Cidades-base e bate-voltas

6. Avaliar bate-voltas pelo percurso completo porta a porta, incluindo acesso a terminais, espera, conexões e trecho final até a atração.
7. **Limite de referência para bate-volta recomendado: até 3 horas por sentido.** Se ultrapassar esse limite em qualquer sentido, avaliar parada com pernoite ou outro agrupamento; não classificar como bate-volta recomendado.
8. Antes de adicionar pernoite, avaliar se a cidade está no corredor natural da rota ou exige desvio desproporcional.

### Sazonalidade e orçamento

9. Escolher a estação principal com base nas atrações prioritárias e na experiência desejada, não apenas por preferência genérica.
10. **Todo roteiro que tenha ou venha a receber orçamento deve incluir uma estação/período alternativo e compará-lo com o período principal**, considerando clima, atrações, logística e orçamento. Preservar a estação principal e decisões já aprovadas; a alternativa é cenário comparativo, não mudança confirmada.
11. Derivar o ano-base do orçamento segundo a regra da Skill: registrar a data da análise, a janela recomendada, o ano-base e a justificativa. Respeitar datas/anos previamente aprovados.
12. Separar fatos confirmados, estimativas, hipóteses, recomendações e pontos que precisam ser reconfirmados. Preços, horários, transportes, vistos, regras de entrada, segurança e disponibilidade exigem pesquisa atualizada.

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
| 03 | Europa | [03_europa.md](./trips/03_europa.md) |
| 04 | Aurora Boreal | [04_aurora-boreal.md](./trips/04_aurora-boreal.md) |
| 05 | Egito | [05_egito.md](./trips/05_egito.md) |
| 06 | América do Sul | [06_america-do-sul.md](./trips/06_america-do-sul.md) |
| 07 | México — Yucatán | [07_mexico-yucatan.md](./trips/07_mexico-yucatan.md) |
| 08 | Canadá | [08_canada.md](./trips/08_canada.md) |
| 09 | São Petersburgo | [09_sao-petersburgo.md](./trips/09_sao-petersburgo.md) |
| 10 | Marrocos | [10_marrocos.md](./trips/10_marrocos.md) |
| 11 | Turquia | [11_turquia.md](./trips/11_turquia.md) |
| 12 | Coreia do Sul | [12_coreia-do-sul.md](./trips/12_coreia-do-sul.md) |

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
9. Fazer commit com mensagem descritiva; usar branches ou pull requests para mudanças estruturais ou revisões maiores.

## Convenções de status

- **Desejado:** destino ou experiência na lista de interesse.
- **Pesquisando:** informações de atrações, época, logística, custos ou regras ainda em levantamento.
- **Roteiro montado / Planejado:** sequência organizada, ainda sujeita a revisão.
- **Reservado:** somente quando serviços foram efetivamente reservados; registrar quais.
- **Realizado:** viagem concluída.

Não usar “reservado” como sinônimo de “planejado”.

## Histórico e cópias de segurança

- Usar commits pequenos e descritivos.
- Não sobrescrever uma versão relevante sem que o histórico do Git preserve a alteração anterior.
- Para revisões grandes, abrir branch e pull request para facilitar comparação.
- Manter uma cópia local/exportada periódica do repositório; GitHub complementa, mas não substitui uma estratégia de backup independente.
- Se o repositório for privado, revisar cuidadosamente quem tem acesso. Não incluir dados pessoais sensíveis, números de documentos, localizadores de reserva, senhas ou credenciais.

## Licenças e conteúdo de terceiros

As imagens e referências externas incluídas nos roteiros podem ter licenças próprias. Antes de redistribuir imagens ou outros materiais, conferir as páginas de origem e preservar atribuições e condições de licença. Links externos não significam que o conteúdo esteja sob licença aberta.

Para preservar imagens, priorizar cópias locais em `assets/images/` após auditoria individual da licença e confirmação de que a cópia e redistribuição são permitidas. Registrar autor, fonte, página original, licença, alterações e data de verificação em `assets/images/README.md` e junto à galeria do roteiro. Não copiar imagens sem licença clara ou com condições incompatíveis; substituir por alternativa autorizada. Só trocar o URL externo por caminho relativo depois de confirmar que o arquivo local foi adicionado e abre corretamente. Para imagens que ainda permaneçam externas, evitar arquivos originais em resolução integral: usar miniaturas preferencialmente até 960 px e abaixo de 5 MB (idealmente abaixo de 1,5 MB), para reduzir falhas no proxy do GitHub. Não embutir imagens em base64 no Markdown.

---

**Idioma principal:** português (Brasil).  
**Documento mestre:** `Atlas_Pessoal_de_Viagens_mestre.md`.  
**Guia operacional:** `Skill_Planejamento_Inteligente_de_Viagens.md`.