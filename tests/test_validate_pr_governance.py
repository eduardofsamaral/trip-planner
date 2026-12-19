import unittest

from scripts.validate_pr_governance import validate


class SkillsGovernanceTests(unittest.TestCase):
    def test_accepts_complete_evidence(self):
        body = """
## Escopo e impacto
Objetivo: alinhar o componente de rota.
Arquivos/domínios afetados: docs e include.

## Skills consultadas (arquivo, versão e referência da main)
- docs/Skill_Apresentacao_Editorial_de_Roteiros.md
  - Versão: 5.75
  - Commit SHA da main: 0123456789abcdef0123456789abcdef01234567
  - Regra/seção aplicada: seção 3.3.

## Autoridade e conflitos
Matriz de autoridade aplicada: Editorial governa a composição. Conflitos identificados e resolução: nenhuma divergência após comparar Planejamento e Editorial.

## Critérios de aceitação derivados
- [x] Critério observável — fonte e seção: a ordem visual segue a seção 3.3.

## Testes e atualização do contrato
Testes adicionados/alterados: teste estrutural.
Testes existentes revisados: verificado.
Testes obsoletos corrigidos: não aplicável, nenhum identificado.

## Validação final e limitações
Comandos executados e resultados: python -m unittest passou.
Build/navegador/responsividade: não aplicável, sem alteração visual.
"""
        self.assertEqual(validate(body), [])

    def test_accepts_64_character_commit_sha(self):
        body = '''
## Escopo e impacto
Objetivo: ajuste.
Arquivos/domínios afetados: docs.

## Skills consultadas (arquivo, versão e referência da main)
- docs/Skill_A.md
  - Versão: 1.0
  - Commit SHA da main: 0123456789abcdef0123456789abcdef0123456789abcdef0123456789abcdef
  - Regra/seção aplicada: regra.

## Autoridade e conflitos
Matriz de autoridade aplicada: sem conflito. Conflitos identificados e resolução: fontes compatíveis.

## Critérios de aceitação derivados
- Critério observável — fonte e seção: cumprir regra.

## Testes e atualização do contrato
Testes adicionados/alterados: unittest.
Testes existentes revisados: verificado.

## Validação final e limitações
Comandos executados e resultados: unittest executado.
'''
        self.assertEqual(validate(body), [])
    def test_rejects_missing_evidence(self):
        self.assertTrue(validate("## Escopo e impacto\nMudança pequena."))

    def test_rejects_placeholder_only_commit_reference(self):
        body = """
## Escopo e impacto
Objetivo: ajuste.
Arquivos/domínios afetados: docs.

## Skills consultadas (arquivo, versão e referência da main)
- docs/Skill_A.md
  - Versão: 1.0
  - Commit SHA da main: a confirmar

## Autoridade e conflitos
Matriz de autoridade aplicada: sem conflito.

## Critérios de aceitação derivados
- Critério observável — fonte e seção: cumprir regra.

## Testes e atualização do contrato
Testes adicionados/alterados: unittest.

## Validação final e limitações
Comandos executados e resultados: unittest executado.
"""
        self.assertTrue(any("SHA completo" in error for error in validate(body)))


if __name__ == "__main__":
    unittest.main()
