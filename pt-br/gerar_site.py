#!/usr/bin/env python3
"""Gera o simulador do navegador em uma pasta: python3 pt-br/gerar_site.py build/site

As questões, as reservadas e o diagnóstico vêm do próprio comando saa, para os dois darem o mesmo resultado."""
import json
import shutil
import sys
from importlib.machinery import SourceFileLoader
from importlib.util import module_from_spec, spec_from_loader
from pathlib import Path

PT = Path(__file__).resolve().parent
sys.dont_write_bytecode = True
carga = SourceFileLoader('saa', str(PT / 'saa'))
saa = module_from_spec(spec_from_loader('saa', carga))
carga.exec_module(saa)


def questao(q):
    t = saa.texto(q)
    d = {'q': t['q'], 'o': t['options'], 'e': t['explanation'], 'r': q['answer'], 'm': bool(q.get('multi'))}
    if 'pt' in q:
        d['en'] = {'q': q['q'], 'o': q['options'], 'e': q['explanation']}
    if 'dominio' in q:
        d['d'] = q['dominio']
    return d


def main():
    fim = Path(sys.argv[1] if len(sys.argv) > 1 else 'build/site')
    fim.mkdir(parents=True, exist_ok=True)
    qs, s2 = saa.banco(), saa.simulado2()
    res = saa.reservadas(qs)
    dados = {
        'questoes': {i: questao(q) for i, q in list(qs.items()) + list(s2.items())},
        'treino': {'%02d' % m: [i for i in qs if saa.mod(qs[i]) == m and i not in res] for m in saa.ORDEM},
        'diagnostico': saa.ids_diagnostico(qs, res),
        'simulados': {'1': sorted(res), '2': sorted(s2)},
        'cartoes': saa.cartoes(saa.ORDEM),
        'ordem': ['%02d' % m for m in saa.ORDEM],
        'nomes': {'%02d' % m: n for m, n in saa.NOMES.items()},
        'semana': {'%02d' % m: n for m, n in saa.SEMANA.items()},
        'pastas': {'%02d' % m: saa.pasta(m).name for m in saa.ORDEM},
        'dominios': saa.DOMINIOS,
        'dias': saa.DIAS,
        'cartoesDia': saa.CARTOES_DIA,
    }
    (fim / 'dados.js').write_text('window.DADOS = ' + json.dumps(dados, ensure_ascii=False, separators=(',', ':')) + ';\n', encoding='utf-8')
    for f in (PT / 'site').iterdir():
        shutil.copy(str(f), str(fim / f.name))
    print('%d questões em %s' % (len(dados['questoes']), fim))


if __name__ == '__main__':
    main()
