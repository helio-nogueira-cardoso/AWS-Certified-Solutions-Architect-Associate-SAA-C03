// Testa o simulador do navegador: node pt-br/testes/site.mjs PASTA_DO_SITE [PASTA_DAS_CAPTURAS]
// Precisa de puppeteer-core e do Chrome (CHROME indica outro caminho).
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { readFile, writeFile, mkdtemp } from 'node:fs/promises';
import { extname, join } from 'node:path';
import { tmpdir } from 'node:os';
import puppeteer from 'puppeteer-core';

const [pasta, fotos] = process.argv.slice(2);
const TIPO = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css' };
const srv = createServer(async (q, r) => {
  const f = q.url.split('?')[0] === '/' ? '/index.html' : q.url.split('?')[0];
  try { const b = await readFile(join(pasta, f)); r.writeHead(200, { 'content-type': TIPO[extname(f)] || 'text/plain' }); r.end(b); } catch { r.writeHead(404); r.end(); }
}).listen(0, '127.0.0.1');
await new Promise(ok => srv.once('listening', ok));
const base = 'http://127.0.0.1:' + srv.address().port + '/';
const nav = await puppeteer.launch({ executablePath: process.env.CHROME || '/usr/bin/google-chrome', args: ['--no-sandbox'] });
const erros = [];

async function nova(largura = 390, escuro = false) {
  const ctx = await nav.createBrowserContext(), p = await ctx.newPage();
  await p.setViewport({ width: largura, height: 844 });
  await p.emulateMediaFeatures([{ name: 'prefers-color-scheme', value: escuro ? 'dark' : 'light' }]);
  p.on('pageerror', e => erros.push(String(e)));
  p.on('console', m => m.type() === 'error' && erros.push(m.text()));
  await p.goto(base);
  return p;
}
const vai = (p, h) => p.evaluate(h => { location.hash = h; }, h).then(() => new Promise(r => setTimeout(r, 60)));
const titulo = p => p.$eval('main', e => e.innerText);
const clicar = (p, t) => p.evaluate(t => { const b = [...document.querySelectorAll('main button')].find(b => b.textContent === t); if (!b || b.disabled) throw Error('sem botão ' + t); b.click(); }, t);
const guardado = (p, k = 'saa-c03') => p.evaluate(k => JSON.parse(localStorage.getItem(k)), k);
const cabe = async (p, onde) => assert.ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'rolagem lateral em ' + onde);
const foto = async (p, n) => fotos && p.screenshot({ path: join(fotos, n + '.png'), fullPage: false });
const marcar = (p, certo) => p.evaluate(certo => {
  const q = DADOS.questoes[document.querySelector('.enunciado').dataset.id];
  const alvo = certo ? (q.m ? q.r : [q.r[0]]) : Object.keys(q.o).filter(l => !q.r.includes(l)).slice(0, q.m ? q.r.length : 1);
  alvo.forEach(l => document.querySelector('.opcoes input[value="' + l + '"]').click());
  return q.m;
}, certo);

try {
  // início e treino
  let p = await nova();
  assert.match(await titulo(p), /Comece por 20 questões/);
  await cabe(p, 'início'); await foto(p, '1-inicio');
  await vai(p, '#/treino/02');
  await marcar(p, true); await clicar(p, 'Responder');
  assert.match(await titulo(p), /Certa\. Resposta/); await foto(p, '2-certa'); await cabe(p, 'treino');
  await clicar(p, 'Foi chute');
  let e = await guardado(p); const [id1] = Object.keys(e.respostas);
  assert.equal(e.respostas[id1].ok, true); assert.equal(e.erros[id1].passo, 0);
  await clicar(p, 'Próxima'); await clicar(p, 'Ver em inglês'); await clicar(p, 'Ver em português');
  assert.match(await p.$eval('.enunciado pre', x => x.textContent), /^\{\n  "Version"/); // política em JSON formatada
  await marcar(p, false); await clicar(p, 'Responder');
  assert.match(await titulo(p), /Errada\. Resposta/); await foto(p, '3-errada');
  await clicar(p, 'Próxima'); await clicar(p, 'Não sei'); assert.match(await titulo(p), /Sem resposta/);
  assert.equal(Object.keys((await guardado(p)).erros).length, 3);
  // o teclado também responde
  await clicar(p, 'Próxima'); await p.keyboard.press('a');
  assert.equal(await p.$eval('.opcoes input[value=A]', i => i.checked), true);
  await p.reload(); assert.match(await titulo(p), /1 de 12/); // eram 15: continua de onde parou

  // erro vencido volta e sai da fila depois de três acertos
  for (let n = 0; n < 3; n++) {
    await p.evaluate(id => { const e = JSON.parse(localStorage['saa-c03']); e.erros = { [id]: Object.assign(e.erros[id], { rever: '2020-01-01' }) }; localStorage['saa-c03'] = JSON.stringify(e); }, id1);
    await vai(p, '#/'); await p.reload(); assert.match(await titulo(p), /1 questão que você errou/);
    await vai(p, '#/erros'); await marcar(p, true); await clicar(p, 'Responder');
  }
  assert.deepEqual((await guardado(p)).erros, {});

  // diagnóstico: 20 questões
  p = await nova(1280);
  await vai(p, '#/diagnostico'); await clicar(p, 'Começar');
  for (let n = 0; n < 20; n++) { await marcar(p, n % 2 === 0); await clicar(p, 'Responder'); await clicar(p, n < 19 ? 'Próxima' : 'Terminar'); }
  assert.match(await titulo(p), /Resultado do diagnóstico/); await foto(p, '4-diagnostico');
  assert.equal(Object.values((await guardado(p)).respostas).filter(r => r.ok).length, 10);

  // cartões
  await vai(p, '#/cartoes/02'); await clicar(p, 'Virar'); await foto(p, '5-cartao'); await clicar(p, 'Sabia');
  assert.equal(Object.keys((await guardado(p)).cartoes).length, 1);

  // simulados: tudo certo no 2 e metade no 1, com página recarregada no meio
  for (const [num, regra, total] of [[2, () => true, 65], [1, n => n < 30, 30]]) {
    p = await nova(num === 1 ? 390 : 1280, num === 1);
    await vai(p, '#/simulado/' + num); await clicar(p, 'Começar');
    for (let n = 0; n < 65; n++) {
      if (n === 10) { await p.reload(); assert.match(await titulo(p), /questão 11 de 65/); }
      if (n === 5) { await clicar(p, 'Marcar para rever'); await foto(p, '6-simulado-' + num); await cabe(p, 'simulado'); }
      await marcar(p, regra(n));
      if (n < 64) await clicar(p, 'Próxima');
    }
    assert.match(await p.$eval('.relogio', r => r.textContent), /^12\d:\d\d$/);
    await clicar(p, 'Conferir e terminar'); assert.match(await titulo(p), /Você respondeu a todas.*Marcadas para rever: 1/);
    await clicar(p, 'Terminar e ver a nota'); await new Promise(r => setTimeout(r, 100));
    assert.match(await titulo(p), new RegExp(total + ' de 65')); await foto(p, '7-resultado-' + num); await cabe(p, 'resultado');
    assert.equal((await guardado(p)).simulados[0].acertos, total);
    await p.reload(); assert.equal((await guardado(p)).simulados.length, 1);
  }
  await vai(p, '#/'); await foto(p, '8-inicio-escuro');

  // tempo esgotado com a página fechada: termina sozinho e não grava duas vezes
  p = await nova(); await vai(p, '#/simulado/2'); await clicar(p, 'Começar'); await marcar(p, true);
  await p.evaluate(() => { const v = JSON.parse(localStorage['saa-c03-prova']); v.ini -= 131 * 60000; localStorage['saa-c03-prova'] = JSON.stringify(v); });
  await p.reload(); await new Promise(r => setTimeout(r, 1300));
  assert.match(await titulo(p), /1 de 65/);
  assert.deepEqual((await guardado(p)).simulados.map(s => [s.acertos, s.min]), [[1, 130]]);

  // cópia do progresso: recusa arquivo estranho e aceita o do comando saa
  const d = await mkdtemp(join(tmpdir(), 'saa-')), arq = join(d, 'p.json');
  await vai(p, '#/');
  for (const [txt, espera] of [['{"feitos":[]}', /não é uma cópia/], ['lixo', /não é uma cópia/], ['{"feitos":{"1":"2026-12-30"},"respostas":{"01-2":{"ok":true,"em":"2026-12-30"}},"erros":{},"simulados":[],"cartoes":{}}', /1 respostas/]]) {
    await writeFile(arq, txt); await (await p.$('#arquivo')).uploadFile(arq); await new Promise(r => setTimeout(r, 100));
    assert.match(await p.$eval('#aviso-copia', x => x.textContent), espera);
  }
  await clicar(p, 'Substituir'); assert.deepEqual(Object.keys((await guardado(p)).respostas), ['01-2']);

  assert.deepEqual(erros, []);
  console.log('site: tudo certo');
} finally { await nav.close(); srv.close(); }
