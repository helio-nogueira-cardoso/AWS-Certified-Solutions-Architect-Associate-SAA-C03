#!/usr/bin/env python3
"""Gera os PRACTICE-QUESTIONS.md em português a partir de pt-br/questoes/NN.json.

As questões marcadas com "simulado" ficam fora da página, para continuarem inéditas."""
import json
from pathlib import Path

PT = Path(__file__).resolve().parent
for arq in sorted((PT / 'questoes').glob('*.json')):
    qs = json.loads(arq.read_text(encoding='utf-8'))
    orig = (PT.parent / 'simulator/questions.js').read_text(encoding='utf-8')
    orig = {q['id']: q for q in json.JSONDecoder().raw_decode(orig[orig.index('['):])[0]}
    pasta = next(PT.glob(arq.stem + '-*'))
    vis = {i: q for i, q in qs.items() if not q.get('simulado')}
    s = ['# Questões do módulo %s' % arq.stem, '',
         '[Teoria](README.md) · [English version](../../%s/PRACTICE-QUESTIONS.md)' % pasta.name, '',
         'São questões originais de estudo, não questões reais da prova. Aqui há %d; outras %d ficaram para o simulado final.' % (len(vis), len(qs) - len(vis)), '']
    for i, q in vis.items():
        s += ['## Questão %s' % i.split('-')[1], '', q['q'], '']
        s += ['- **%s.** %s' % x for x in q['options'].items()]
        s += ['', '<details>', '<summary>Ver resposta</summary>', '',
              '**Resposta: %s**' % ', '.join(q.get('answer') or orig[i]['answer']), '']
        s += ['- ' + w for w in q['why']] + ['', '</details>', '']
    (pasta / 'PRACTICE-QUESTIONS.md').write_text('\n'.join(s), encoding='utf-8')
    print(pasta.name, len(vis))
