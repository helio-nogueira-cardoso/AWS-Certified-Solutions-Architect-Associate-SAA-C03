"""Testes do comando saa e do material: python3 -m unittest discover -s pt-br/testes -v"""
import json
import os
import re
import subprocess
import sys
import tempfile
import unicodedata
import unittest
from collections import Counter
from pathlib import Path

PT = Path(__file__).resolve().parent.parent
GUIA = PT.parent
sys.path.insert(0, str(PT))
import gerar_site  # noqa: E402

saa = gerar_site.saa


class Comando(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory()
        self.addCleanup(self.tmp.cleanup)
        self.qs = saa.banco()
        self.res = saa.reservadas(self.qs)

    def rodar(self, *args, entrada='', codigo=0):
        amb = dict(os.environ, SAA_DADOS=self.tmp.name, PYTHONIOENCODING='utf-8')
        r = subprocess.run([sys.executable, str(PT / 'saa')] + list(args), input=entrada.encode(), stdout=subprocess.PIPE,
                           stderr=subprocess.PIPE, env=amb, timeout=60)
        erro = r.stderr.decode('utf-8', 'replace')
        self.assertEqual(r.returncode, codigo, erro)
        self.assertNotIn('Traceback', erro)
        return r.stdout.decode('utf-8')

    def estado(self):
        return json.loads((Path(self.tmp.name) / 'progresso.json').read_text(encoding='utf-8'))

    def test_telas(self):
        self.assertIn('0 de 14 módulos', self.rodar())
        self.assertIn('saa diagnostico', self.rodar('ajuda'))
        self.assertIn('Semana 1', self.rodar('videos'))
        self.assertIn('semana', self.rodar('plano').lower())
        for m in saa.ORDEM:
            self.assertGreater(len(self.rodar('ler', str(m))), 2000, m)
        self.assertIn('02-IAM/DIAGRAMAS.md', self.rodar('ler', '2', '--diagramas'))
        self.assertGreater(len(self.rodar('ler', '2', '--diagramas', '--en')), 2000)
        self.rodar('naoexiste', codigo=1)
        self.rodar('ler', '15', codigo=1)

    def test_questoes_certas_e_erradas(self):
        ids = [i for i in self.qs if saa.mod(self.qs[i]) == 2 and i not in self.res]
        certa = lambda i: ''.join(self.qs[i]['answer'][:None if self.qs[i].get('multi') else 1])
        entrada = '\n'.join([certa(ids[0]), '', '?', '', 'q']) + '\n'
        self.assertIn('Parou', self.rodar('questoes', '2', entrada=entrada))
        e = self.estado()
        self.assertTrue(e['respostas'][ids[0]]['ok'])
        self.assertFalse(e['respostas'][ids[1]]['ok'])
        self.assertEqual(list(e['erros']), [ids[1]])

    def test_simulados(self):
        for n in ('1', '2'):
            saida = self.rodar('simulado', n, entrada='?\n' * 65)
            self.assertIn('Resultado: 0 de 65', saida)
        self.assertEqual([s['num'] for s in self.estado()['simulados']], [1, 2])

    def test_diagnostico(self):
        saida = self.rodar('diagnostico', entrada='?\n\n' * 20)
        self.assertIn('Resultado por módulo', saida)
        self.assertEqual(len(self.estado()['respostas']), 20)

    def test_feito_e_cartoes(self):
        self.assertIn('1 de 14', self.rodar('feito', '1'))
        self.assertIn('Cartões: 1 de', self.rodar('revisar', '1', entrada='\n\nq\n'))
        self.assertIn('0 de 14', self.rodar('desfazer', '1'))


class Material(unittest.TestCase):
    def test_questoes_completas(self):
        qs = saa.banco()
        s2 = saa.simulado2()
        self.assertEqual((len(qs), len(saa.reservadas(qs)), len(s2)), (298, 65, 65))
        for i, q in list(qs.items()) + list(s2.items()):
            t = saa.texto(q)
            self.assertTrue(t['q'].strip() and t['explanation'].strip(), i)
            self.assertIn('pt', q) if i in qs else None
            self.assertEqual(set(t['options']), set(q['options']), i)
            self.assertTrue(set(q['answer']) <= set(q['options']), i)
            if q.get('multi'):
                self.assertGreater(len(q['answer']), 1, i)

    def test_pesos_do_simulado_2(self):
        self.assertEqual(Counter(q['dominio'] for q in saa.simulado2().values()), {1: 20, 2: 17, 3: 16, 4: 12})

    def test_diagnostico_sem_reservadas(self):
        qs = saa.banco()
        res = saa.reservadas(qs)
        ids = saa.ids_diagnostico(qs, res)
        self.assertEqual(len(set(ids)), 20)
        self.assertFalse(set(ids) & res)

    def test_paginas_em_dia(self):
        """As páginas de questões devem ser o que o gerador produz agora."""
        antes = {f: f.read_text(encoding='utf-8') for f in PT.glob('*/PRACTICE-QUESTIONS.md')}
        self.assertEqual(len(antes), 14)
        try:
            subprocess.run([sys.executable, str(PT / 'gerar_questoes.py')], check=True, stdout=subprocess.DEVNULL,
                           env=dict(os.environ, PYTHONIOENCODING='utf-8'))
            for f, s in antes.items():
                self.assertEqual(f.read_text(encoding='utf-8'), s, '%s: rode gerar_questoes.py' % f.parent.name)
        finally:
            for f, s in antes.items():
                f.write_text(s, encoding='utf-8')

    def test_links_locais(self):
        def ancoras(f):
            nomes, vistos = set(), Counter()
            for l in re.sub(r'```.*?```', '', f.read_text(encoding='utf-8'), flags=re.S).splitlines():
                m = re.match(r'#+ +(.*)', l)
                if m:
                    t = re.sub(r'\[([^\]]*)\]\([^)]*\)', r'\1', m.group(1)).strip().lower()
                    a = ''.join(c for c in t if c in ' -_' or unicodedata.category(c)[0] in 'LNM').replace(' ', '-')
                    nomes.add(a + ('-%d' % vistos[a] if vistos[a] else ''))
                    vistos[a] += 1
            return nomes
        ruins = []
        for f in PT.rglob('*.md'):
            s = re.sub(r'```.*?```|`[^`\n]*`', '', f.read_text(encoding='utf-8'), flags=re.S)
            for url in re.findall(r'\]\(([^)\s]+)\)', s):
                if re.match(r'[a-z]+:', url):
                    continue
                arq, _, anc = url.partition('#')
                alvo = (f.parent / arq).resolve() if arq else f
                if not alvo.exists() or (anc and alvo.suffix == '.md' and anc not in ancoras(alvo)):
                    ruins.append('%s -> %s' % (f.relative_to(GUIA), url))
        self.assertEqual(ruins, [])


if __name__ == '__main__':
    unittest.main()
