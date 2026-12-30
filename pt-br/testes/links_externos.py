#!/usr/bin/env python3
"""Confere os links externos das páginas em português. Sai com erro só se algum não existir mais.

Bloqueio a robôs (403, 429) e falha passageira viram aviso, porque a página pode estar no ar."""
import re
import sys
import urllib.error
import urllib.parse
import urllib.request
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

PT = Path(__file__).resolve().parent.parent
SUMIU = (404, 410)


def codigo(url):
    req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0 (compatible; verificador-de-links)'})
    for _ in range(3):
        try:
            with urllib.request.urlopen(req, timeout=20) as r:
                return r.status
        except urllib.error.HTTPError as e:
            if e.code < 500:
                return e.code
            fim = e.code
        except Exception as e:
            fim = type(e).__name__
    return fim


def conferir(url):
    # o YouTube responde 200 até para vídeo apagado; o oembed diz a verdade
    if re.search(r'youtu\.be/|youtube\.com/(watch|playlist)', url):
        c = codigo('https://www.youtube.com/oembed?format=json&url=' + urllib.parse.quote(url, safe=''))
        return url, 200 if c == 401 else 404 if c == 400 else c  # 401: existe, mas não permite incorporar
    return url, codigo(url.split('#')[0])


def main():
    onde = {}
    for f in sorted(PT.rglob('*.md')):
        for url in re.findall(r'\]\((https?://[^)\s]+)\)', f.read_text(encoding='utf-8')):
            onde.setdefault(url, f.relative_to(PT))
    with ThreadPoolExecutor(8) as p:
        res = list(p.map(conferir, onde))
    ruins = [(u, c) for u, c in res if c in SUMIU]
    for u, c in res:
        if c != 200:
            print('%s %s  %s (%s)' % ('QUEBRADO' if c in SUMIU else 'aviso   ', c, u, onde[u]))
    print('%d links, %d quebrados' % (len(res), len(ruins)))
    sys.exit(bool(ruins))


if __name__ == '__main__':
    main()
