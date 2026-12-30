// Desenha todos os diagramas em português: node pt-br/testes/diagramas.mjs [PASTA_DAS_CAPTURAS]
// Precisa de puppeteer-core, mermaid e do Chrome (CHROME indica outro caminho).
import { createRequire } from 'node:module';
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import puppeteer from 'puppeteer-core';

const fotos = process.argv[2], pt = process.env.PT || join(import.meta.dirname, '..');
const lib = join(dirname(createRequire(import.meta.url).resolve('mermaid')), 'mermaid.min.js');
const nav = await puppeteer.launch({ executablePath: process.env.CHROME || '/usr/bin/google-chrome', args: ['--no-sandbox'] });
const p = await nav.newPage();
await p.setViewport({ width: 900, height: 900 });
await p.setContent('<!DOCTYPE html><body style="margin:0;background:#fff;font:15px sans-serif"></body>');
await p.addScriptTag({ path: lib });
await p.evaluate(() => mermaid.initialize({ startOnLoad: false, securityLevel: 'strict' }));
let n = 0; const ruins = [];
for (const m of (await readdir(pt)).filter(d => /^\d\d-/.test(d)).sort()) {
  let s; try { s = await readFile(join(pt, m, 'DIAGRAMAS.md'), 'utf8'); } catch { continue; }
  await p.evaluate(() => { document.body.innerHTML = ''; });
  for (const [, titulo, codigo] of s.matchAll(/## (.+?)\r?\n[^]*?```mermaid\r?\n([^]*?)```/g)) {
    const erro = await p.evaluate(async (id, t, c) => {
      try {
        const { svg } = await mermaid.render(id, c);
        const d = document.createElement('section'); d.innerHTML = '<h3></h3>' + svg; d.firstChild.textContent = t; document.body.append(d);
        return /Unsupported markdown|Syntax error/.test(d.textContent) ? 'texto não suportado' : '';
      } catch (e) { return String(e.message || e).split('\n').slice(0, 4).join(' | '); }
    }, 'd' + ++n, titulo, codigo);
    if (erro) ruins.push(m + ' · ' + titulo + ': ' + erro);
  }
  if (fotos) {
    const height = await p.evaluate(() => document.documentElement.scrollHeight);
    await writeFile(join(fotos, m + '.png'), await p.screenshot({ clip: { x: 0, y: 0, width: 900, height }, captureBeyondViewport: true }));
  }
}
await nav.close();
console.log(n + ' diagramas, ' + ruins.length + ' com erro\n' + ruins.join('\n'));
process.exit(ruins.length || !n ? 1 : 0);
