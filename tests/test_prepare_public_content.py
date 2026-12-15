import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "scripts"))
import prepare_public_content as publishing


class PublicContentTests(unittest.TestCase):
    def test_extracts_only_public_islands_and_keeps_frontmatter(self):
        source = (
            '---\nnumber: "05"\ntitle: "Egito"\npublication: "marked"\n---\n'
            '<!-- PUBLIC:START -->\n# Publicado\n<!-- PUBLIC:END -->\n'
            'SEGREDO DE PLANEJAMENTO\n'
            '<!-- PUBLIC:START -->\n## Também publicado\n<!-- PUBLIC:END -->\n'
        )
        result, count = publishing.filter_public_blocks(source)
        self.assertEqual(count, 2)
        self.assertIn('title: "Egito"', result)
        self.assertIn("# Publicado", result)
        self.assertIn("## Também publicado", result)
        self.assertNotIn("SEGREDO DE PLANEJAMENTO", result)
        self.assertNotIn("PUBLIC:START", result)

    def test_publication_headings_are_editorial_and_source_is_unchanged(self):
        source = "### 9. Atrações por cidade ou região\\n## Bloco C — Transformar em roteiro executável\\n"
        rendered = publishing.prepare_editorial_headings(source)
        self.assertEqual(
            rendered,
            "### Atrações por cidade ou região\\n## Roteiro e logística\\n",
        )
        self.assertIn("### 9.", source)

    def test_rejects_unclosed_or_unmatched_markers(self):
        with self.assertRaisesRegex(ValueError, "sem fechamento"):
            publishing.filter_public_blocks('---\ntitle: "x"\n---\n<!-- PUBLIC:START -->\ntexto')
        with self.assertRaisesRegex(ValueError, "sem abertura"):
            publishing.filter_public_blocks('---\ntitle: "x"\n---\n<!-- PUBLIC:END -->')

    def test_rejects_nested_markers_and_empty_publication(self):
        with self.assertRaisesRegex(ValueError, "aninhado"):
            publishing.filter_public_blocks('---\ntitle: "x"\n---\n<!-- PUBLIC:START -->\n<!-- PUBLIC:START -->')
        with self.assertRaisesRegex(ValueError, "ao menos um bloco"):
            publishing.filter_public_blocks('---\ntitle: "x"\n---\nsem marcadores')


if __name__ == "__main__":
    unittest.main()
