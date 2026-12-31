---
schema_version: 0.1.0
trip_id: morocco-2027
destination_ref:
  scope: shared
  type: Place
  id: place:city:fez
records:
  - id: morocco-2027:editorial:city-fez
    type: CityEditorial
    title: Fez
    about: "Fez foi fundada no início do período islâmico do Marrocos e se consolidou como centro dinástico, religioso, intelectual e artesanal. Fez el-Bali preserva uma malha urbana histórica extensa, formada por ruas estreitas, mercados, fundações religiosas, madraças e oficinas, cuja escala se compreende melhor caminhando por setores. Fez el-Jdid e a Ville Nouvelle revelam outras fases da expansão da cidade e ajudam a perceber que o destino não se resume à medina. Sua importância cultural está ligada tanto ao patrimônio construído quanto à continuidade de atividades comerciais, educativas e artesanais."
    summary: "Fez foi fundada no início do período islâmico do Marrocos e se consolidou como centro dinástico, religioso, intelectual e artesanal. Fez el-Bali preserva uma malha urbana histórica extensa, formada por ruas estreitas, mercados, fundações religiosas, madraças e oficinas, cuja escala se compreende melhor caminhando por setores. Fez el-Jdid e a Ville Nouvelle revelam outras fases da expansão da cidade e ajudam a perceber que o destino não se resume à medina. Sua importância cultural está ligada tanto ao patrimônio construído quanto à continuidade de atividades comerciais, educativas e artesanais."
    subject_refs:
      - scope: shared
        type: Place
        id: place:city:fez
      - scope: trip
        type: VisitGroup
        id: morocco-2027:visit-group:fez
    sections:
      route_role: Entre os labirintos de Fez el-Bali, as madraças históricas, os ofícios artesanais e os aromas da cozinha tradicional, Fez revela uma das expressões culturais mais marcantes do Marrocos. Base turística de 4 noites.
      profile: quatro noites como base cultural para explorar a medina histórica e organizar o bate-volta principal a Meknes. Volubilis permanece uma extensão opcional, condicionada ao interesse e à confirmação do transporte rural de ida e volta.
      arrival_and_mobility: Fez é alcançada ao final do circuito Atlas–Saara; o dia de chegada deve permanecer dedicado ao check-in e descanso, sem atração ou trem programado. Na medina, priorizar deslocamentos a pé e hospedagem com acesso razoável por portão e ponto de táxi; verificar ladeiras, escadarias, piso irregular e apoio com bagagem.
    evidence_refs:
      - scope: trip
        type: Evidence
        id: morocco-2027:evidence:transport-fez
  - id: morocco-2027:editorial:local-transport-fez
    type: LocalTransportEditorial
    title: Transporte local · Fez
    subject_refs:
      - scope: trip
        type: VisitGroup
        id: morocco-2027:visit-group:fez
    options:
      - id: fez-walk
        mode: "Caminhada na medina de Fez el-Bali"
        status: preferred
        label: "Visitas dentro da medina histórica"
        when_to_use: "Agrupe atrações por setor e identifique o portão mais próximo da hospedagem."
        description: "A medina é predominantemente pedonal; não há tarifa de transporte para caminhar."
        limitations: "Ruas estreitas, escadarias e piso irregular exigem calçado firme e preparo físico; inadequada com malas."
        evidence_refs:
          - scope: trip
            type: Evidence
            id: morocco-2027:evidence:transport-fez
      - id: fez-taxi
        mode: "Petit taxi vermelho"
        status: reference
        label: "Ligações entre portões, bairros e estação"
        when_to_use: "Use para ligar medina/portões a Fez el-Jdid, Mellah, Ville Nouvelle e estação ferroviária."
        description: "Preço a confirmar com o motorista ou taxímetro; não há cotação porta a porta sem endereço da hospedagem."
        limitations: "Táxis não entram nas ruas internas da medina; combinar desembarque no portão."
        evidence_refs:
          - scope: trip
            type: Evidence
            id: morocco-2027:evidence:transport-fez
      - id: fez-bus
        mode: "Ônibus urbano"
        status: alternative
        label: "Trajetos urbanos quando a linha estiver confirmada"
        when_to_use: "Considere apenas após conferir a ligação específica entre origem e destino e a frequência no horário."
        description: "Tarifa não consolidada nas fontes consultadas; confirmar localmente."
        limitations: "Linhas, frequência e lotação variam; não usar para compromissos rígidos sem verificação."
        evidence_refs:
          - scope: trip
            type: Evidence
            id: morocco-2027:evidence:transport-fez
    evidence_refs:
      - scope: trip
        type: Evidence
        id: morocco-2027:evidence:transport-fez

---

# Fez

## Fez

Fez foi fundada no início do período islâmico do Marrocos e se consolidou como centro dinástico, religioso, intelectual e artesanal. Fez el-Bali preserva uma malha urbana histórica extensa, formada por ruas estreitas, mercados, fundações religiosas, madraças e oficinas, cuja escala se compreende melhor caminhando por setores. Fez el-Jdid e a Ville Nouvelle revelam outras fases da expansão da cidade e ajudam a perceber que o destino não se resume à medina. Sua importância cultural está ligada tanto ao patrimônio construído quanto à continuidade de atividades comerciais, educativas e artesanais.

### Route Role

Entre os labirintos de Fez el-Bali, as madraças históricas, os ofícios artesanais e os aromas da cozinha tradicional, Fez revela uma das expressões culturais mais marcantes do Marrocos. Base turística de 4 noites.

### Profile

quatro noites como base cultural para explorar a medina histórica e organizar o bate-volta principal a Meknes. Volubilis permanece uma extensão opcional, condicionada ao interesse e à confirmação do transporte rural de ida e volta.

### Arrival And Mobility

Fez é alcançada ao final do circuito Atlas–Saara; o dia de chegada deve permanecer dedicado ao check-in e descanso, sem atração ou trem programado. Na medina, priorizar deslocamentos a pé e hospedagem com acesso razoável por portão e ponto de táxi; verificar ladeiras, escadarias, piso irregular e apoio com bagagem.

### Local Transport

- 🚶Fez — medina e deslocamentos entre bairros
- Mobilidade dentro da cidade-base
- Caminhada na medina de Fez el-Bali
- A medina é predominantemente pedonal, com ruas estreitas, escadarias e piso irregular. Organizar atrações por setor e identificar o portão mais próximo da hospedagem; um guia credenciado pode facilitar a orientação, mas não é obrigatório para circular.
- Petit taxi vermelho
- Útil para ligar a medina/portões a Fez el-Jdid, Mellah, Ville Nouvelle, estação ferroviária e outros pontos urbanos. Confirmar taxímetro ou preço antes de embarcar; táxis não entram nas ruas internas da medina.
- Ônibus urbano
- A rede atende a cidade, mas linhas, frequência e lotação precisam ser conferidas conforme o endereço e o horário. Não usar ônibus como premissa para cumprir visitas com horários rígidos sem verificar a ligação específica.
- Comparação prática: caminhar é gratuito e adequado à medina, mas exige preparo físico, calçado firme e não funciona com malas; petit taxi é a alternativa mais prática entre bairros/portões, com preço a confirmar ou taxímetro; ônibus pode ser econômico, mas tarifa, linha e frequência precisam ser verificadas para cada trajeto. Com bagagem, combinar desembarque no portão e carregador oficial com o riad. Não há cotação porta a porta sem o endereço da hospedagem.
- Fontes: Riad Jamai — Getting around Fez (https://www.riadjamai.com/en/organizing-your-trip/getting-around-fez/); MoroccoMuseum — Getting to and around Fez (https://www.moroccomuseum.com/en/guides-inspirations/fes-comment-venir-se-deplacer). Reconfirmar rotas e condições localmente.
