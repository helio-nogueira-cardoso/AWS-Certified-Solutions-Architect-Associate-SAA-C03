'use strict';
const D = window.DADOS, Q = D.questoes, tela = document.getElementById('tela'), topo = document.getElementById('topo');
const DURACAO = 130 * 60 * 1000, REPO = 'https://github.com/helio-nogueira-cardoso/AWS-Certified-Solutions-Architect-Associate-SAA-C03/blob/pt-br/pt-br/';
let ingles = false, relogio = 0, teclas = null, grupo = 0;

/* ---------- progresso: mesmo formato do progresso.json do comando saa ---------- */
const VAZIO = { feitos: {}, respostas: {}, erros: {}, simulados: [], cartoes: {} };
let semGravar = false;
function ler(chave, padrao) {
  try { return JSON.parse(localStorage.getItem(chave)) || padrao; } catch (_) { return padrao; }
}
function gravar(chave, v) {
  try { v === null ? localStorage.removeItem(chave) : localStorage.setItem(chave, JSON.stringify(v)); } catch (_) { semGravar = true; }
}
let E = Object.assign({}, structuredClone(VAZIO), ler('saa-c03', {}));
let prova = ler('saa-c03-prova', null);
const salvar = () => gravar('saa-c03', E);
const salvarProva = () => gravar('saa-c03-prova', prova);
function dia(mais = 0) {
  const d = new Date(); d.setDate(d.getDate() + mais);
  return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
}
function certa(q, r) {
  if (!r) return false;
  return q.m ? [...r].sort().join('') === [...q.r].sort().join('') : q.r.includes(r);
}
function registrar(id, ok, chute) {
  E.respostas[id] = { ok, em: dia() };
  if (!ok || chute) E.erros[id] = { passo: 0, rever: dia(D.dias[0]) };
  else if (E.erros[id]) {
    const p = E.erros[id].passo + 1;
    if (p >= D.dias.length) delete E.erros[id]; else E.erros[id] = { passo: p, rever: dia(D.dias[p]) };
  }
  salvar();
}
const errosHoje = () => Object.keys(E.erros).filter(i => Q[i] && E.erros[i].rever <= dia());
const cartoesDe = mods => Object.keys(D.cartoes).filter(k => mods.includes(k.slice(0, 2)));
const cartoesHoje = mods => cartoesDe(mods).filter(k => !E.cartoes[k] || E.cartoes[k].rever <= dia());
const feitos = () => D.ordem.filter(m => E.feitos[+m]);
function embaralhar(v) {
  v = [...v];
  for (let i = v.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [v[i], v[j]] = [v[j], v[i]]; }
  return v;
}

/* ---------- montagem da tela ---------- */
function el(tag, attrs, ...filhos) {
  const n = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs || {})) {
    if (k.startsWith('on')) n.addEventListener(k.slice(2), v);
    else if (v === true) n.setAttribute(k, '');
    else if (v !== false && v != null) n.setAttribute(k, v);
  }
  n.append(...filhos.flat().filter(f => f != null && f !== false));
  return n;
}
/* só bloco de código, `código` e **negrito**; o resto entra como texto puro */
function rico(t) {
  return t.split(/(\n*```[\s\S]*?```\n*|`[^`]+`|\*\*[^*]+\*\*)/).map(p => p.includes('```') ? el('pre', { tabindex: 0 }, p.trim().replace(/^```\w*\n|\n?```$/g, '')) : p.startsWith('`') && p.length > 2 ? el('code', null, p.slice(1, -1))
    : p.startsWith('**') && p.length > 4 ? el('strong', null, p.slice(2, -2)) : p);
}
function mostrar(...nos) { tela.replaceChildren(...nos.flat().filter(Boolean)); }
const botao = (txt, onclick, cls, mais) => el('button', Object.assign({ type: 'button', class: cls, onclick }, mais), txt);
const ir = h => { if (location.hash === h) rota(); else location.hash = h; };
const pct = (a, b) => b ? Math.floor(100 * a / b) : 0;
const texto = q => ingles && q.en ? q.en : q;

function explicacao(q) {
  return el('ul', null, texto(q).e.split('\n').filter(l => l.trim()).map(l => el('li', null, rico(l.replace(/^•\s*/, '')))));
}
/* opções; se `revelar`, mostra o gabarito */
function opcoes(q, marcado, revelar, aoMudar) {
  const t = texto(q), nome = 'op' + ++grupo;  /* no resultado há várias questões na mesma tela */
  return el('fieldset', { class: 'opcoes', 'aria-label': 'Opções' }, Object.entries(t.o).map(([l, o]) => {
    const c = revelar && q.r.includes(l), x = revelar && marcado.includes(l) && !c;
    return el('label', { class: c ? 'certa' : x ? 'errada' : null },
      el('input', { type: q.m ? 'checkbox' : 'radio', name: nome, value: l, checked: marcado.includes(l), disabled: revelar, onchange: () => {
        let m = [...tela.querySelectorAll('.opcoes input:checked')].map(i => i.value);
        if (q.m && m.length > q.r.length) {
          tela.querySelector('.opcoes input[value="' + l + '"]').checked = false;
          m = m.filter(v => v !== l);
        }
        aoMudar(m.join(''));
      } }),
      el('strong', null, l), el('span', null, rico(o), c && el('strong', null, ' (certa)'), x && el('strong', null, ' (sua resposta)')));
  }));
}
function idioma(q, redesenhar) {
  return q.en && botao(ingles ? 'Ver em português' : 'Ver em inglês', () => { ingles = !ingles; redesenhar(); });
}
const enunciado = id => el('div', { class: 'enunciado', role: 'heading', 'aria-level': 1, 'data-id': id }, rico(texto(Q[id]).q));
const quantas = q => q.m ? el('p', { class: 'suave peq' }, 'Escolha ' + q.r.length + ' opções.') : null;

document.addEventListener('keydown', ev => {
  if (!teclas || ev.ctrlKey || ev.metaKey || ev.altKey) return;
  const k = ev.key.toUpperCase();
  if (/^[A-F]$/.test(k)) {
    const i = tela.querySelector('.opcoes input[value="' + k + '"]:not(:disabled)');
    if (i) { i.click(); i.focus(); }
  } else if (ev.key === 'Enter' && !/^(BUTTON|A|SUMMARY)$/.test(document.activeElement.tagName)) teclas();
});

/* ---------- início ---------- */
function inicio() {
  const novas = D.treino, err = errosHoje(), car = cartoesHoje(feitos());
  const diagFalta = D.diagnostico.filter(i => !E.respostas[i]).length;
  const atual = D.ordem.find(m => !E.feitos[+m]);
  let frase, link, rotulo;
  if (prova && !prova.fim) [frase, link, rotulo] = ['Você tem um simulado em andamento. O relógio continua correndo.', '#/simulado/' + prova.num, 'Voltar ao simulado'];
  else if (err.length) [frase, link, rotulo] = [err.length === 1 ? 'Há 1 questão que você errou para rever hoje.' : 'Há ' + err.length + ' questões que você errou para rever hoje.', '#/erros', 'Rever erros'];
  else if (diagFalta === 20 || (diagFalta && !feitos().length)) [frase, link, rotulo] = ['Comece por 20 questões para descobrir o que você já sabe.' + (diagFalta < 20 ? ' Faltam ' + diagFalta + '.' : ''), '#/diagnostico', diagFalta < 20 ? 'Continuar diagnóstico' : 'Fazer o diagnóstico'];
  else if (car.length) [frase, link, rotulo] = ['Há cartões para revisar hoje: ' + Math.min(car.length, D.cartoesDia) + '.', '#/cartoes', 'Revisar cartões'];
  else if (atual) [frase, link, rotulo] = ['Próximo módulo: ' + D.nomes[atual] + '.', '#/treino/' + atual, 'Treinar questões'];
  else [frase, link, rotulo] = ['Módulos concluídos. Teste-se com um simulado.', '#/simulado/' + (E.simulados.some(s => (s.num || 1) === 1) ? 2 : 1), 'Fazer simulado'];

  mostrar(
    el('h1', null, 'Treine para a AWS Solutions Architect Associate'),
    el('p', { class: 'suave' }, 'Questões comentadas, revisão do que você errou e dois simulados com cronômetro. De graça e sem cadastro.'),
    semGravar && el('div', { class: 'nota aviso' }, el('strong', null, 'Seu navegador não está guardando o progresso.'), ' Ele se perde ao fechar a página. Isso costuma acontecer em janela anônima.'),
    el('div', { class: 'proximo' }, el('p', null, frase), el('a', { class: 'botao cheio', href: link }, rotulo)),
    el('h2', null, 'Módulos'),
    el('p', { class: 'suave peq' }, 'Marque o módulo quando terminar: os cartões dele entram na revisão.'),
    el('ul', { class: 'modulos' }, D.ordem.map(m => {
      const f = novas[m].filter(i => E.respostas[i]), ok = f.filter(i => E.respostas[i].ok).length;
      return el('li', null,
        el('input', { type: 'checkbox', checked: !!E.feitos[+m], 'aria-label': 'Concluí ' + D.nomes[m], onchange: ev => {
          if (ev.target.checked) E.feitos[+m] = dia(); else delete E.feitos[+m];
          salvar();
        } }),
        el('div', null, el('strong', null, m + ' ' + D.nomes[m]),
          el('span', { class: 'suave peq' }, 'Semana ' + D.semana[m] + ' · ' + f.length + ' de ' + novas[m].length + ' questões' + (f.length ? ' · ' + pct(ok, f.length) + '% certas' : ''))),
        el('div', { class: 'links' }, el('a', { href: REPO + D.pastas[m] + '/README.md', 'aria-label': 'Ler ' + D.nomes[m] }, 'Ler'),
          el('a', { href: '#/treino/' + m, 'aria-label': 'Treinar ' + D.nomes[m] }, 'Treinar'),
          cartoesDe([m]).length ? el('a', { href: '#/cartoes/' + m, 'aria-label': 'Cartões de ' + D.nomes[m] }, 'Cartões') : null));
    })),
    el('h2', null, 'Simulados'),
    el('p', { class: 'suave' }, 'São 65 questões em 130 minutos, como na prova. As questões dos simulados não aparecem no treino.'),
    E.simulados.length ? el('table', { class: 'tabela' }, el('tbody', null, E.simulados.map(s => el('tr', null,
      el('td', null, 'Simulado ' + (s.num || 1) + ', ' + s.em.split('-').reverse().join('/')), el('td', null, s.acertos + ' de 65 (' + pct(s.acertos, 65) + '%)'))))) : null,
    el('div', { class: 'acoes' }, el('a', { class: 'botao', href: '#/simulado/1' }, 'Simulado 1'), el('a', { class: 'botao', href: '#/simulado/2' }, 'Simulado 2'),
      prova && prova.fim ? el('a', { class: 'botao', href: '#/resultado' }, 'Ver último resultado') : null),
    el('h2', null, 'Seu progresso'),
    el('p', { class: 'suave' }, 'Fica só neste navegador; nada é enviado. Baixe uma cópia para levar a outro aparelho ou ao comando saa, que usa o mesmo arquivo.'),
    el('div', { class: 'acoes' }, botao('Baixar cópia', baixar), botao('Restaurar cópia', () => document.getElementById('arquivo').click()),
      el('input', { type: 'file', id: 'arquivo', accept: '.json,application/json', hidden: true, onchange: restaurar })),
    el('p', { id: 'aviso-copia', role: 'status', class: 'peq' }));
}
function baixar() {
  const u = URL.createObjectURL(new Blob([JSON.stringify(E, null, 1)], { type: 'application/json' }));
  const a = el('a', { href: u, download: 'progresso.json' });
  document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 1000);
}
const objeto = o => o && typeof o === 'object' && !Array.isArray(o);
async function restaurar(ev) {
  const arq = ev.target.files[0], aviso = document.getElementById('aviso-copia');
  ev.target.value = '';
  if (!arq) return;
  let n;
  try { n = Object.assign({}, structuredClone(VAZIO), JSON.parse(await arq.text())); } catch (_) { n = null; }
  if (!n || !['feitos', 'respostas', 'erros', 'cartoes'].every(k => objeto(n[k])) || !Array.isArray(n.simulados)) {
    aviso.textContent = 'Este arquivo não é uma cópia do progresso. Nada mudou.';
    return;
  }
  aviso.replaceChildren('A cópia tem ' + Object.keys(n.respostas).length + ' respostas e substitui o progresso atual, que tem ' + Object.keys(E.respostas).length + '. ',
    botao('Substituir', () => { E = n; salvar(); inicio(); document.getElementById('aviso-copia').textContent = 'Progresso restaurado.'; }), ' ',
    botao('Cancelar', () => { aviso.textContent = ''; }));
}

/* ---------- treino, erros e diagnóstico ---------- */
function treinar(ids, titulo, aoFim, vazio) {
  if (!ids.length) return vazio();
  let n = 0, ac = 0;
  const passo = () => {
    if (n >= ids.length) return aoFim(ac, ids.length);
    const id = ids[n], q = Q[id];
    let r = '', corrigida = false, chute = false;
    const responder = () => { corrigida = true; const ok = certa(q, r); ac += ok; registrar(id, ok, false); desenhar(); tela.querySelector('.nota').scrollIntoView({ block: 'nearest' }); };
    const seguir = () => { n++; passo(); window.scrollTo(0, 0); };
    const desenhar = () => {
      const ok = certa(q, r), pronto = () => r.length === (q.m ? q.r.length : 1);
      const enviar = botao('Responder', responder, 'cheio', { disabled: !pronto() });
      teclas = () => { if (corrigida) seguir(); else if (pronto()) responder(); };
      mostrar(
        el('p', { class: 'suave peq' }, titulo + ' · ' + (n + 1) + ' de ' + ids.length),
        el('div', { class: 'barra' }, el('i', { style: 'width:' + pct(n + corrigida, ids.length) + '%' })),
        enunciado(id), quantas(q),
        opcoes(q, r, corrigida, v => { r = v; enviar.disabled = !pronto(); }),
        corrigida && el('div', { class: 'nota ' + (ok ? 'ok' : 'nao'), role: 'status' }, el('strong', null, (ok ? 'Certa.' : r ? 'Errada.' : 'Sem resposta.') + ' Resposta: ' + q.r.join(', ')), explicacao(q)),
        el('div', { class: 'acoes fixas' }, corrigida
          ? [botao(n + 1 < ids.length ? 'Próxima' : 'Terminar', seguir, 'cheio'),
             ok && botao(chute ? 'Marcada para rever' : 'Foi chute', ev => { chute = true; registrar(id, true, true); ev.target.disabled = true; ev.target.textContent = 'Marcada para rever'; }, null, { disabled: chute })]
          : [enviar, botao('Não sei', () => { r = ''; responder(); })], idioma(q, desenhar)));
    };
    desenhar();
  };
  passo();
}
function fimDeTreino(titulo) {
  return (ac, t) => { teclas = null; mostrar(el('h1', null, titulo + ': terminado'), el('p', { class: 'placar' }, ac + ' de ' + t),
    el('p', null, ac < t ? 'As que você errou voltam amanhã na revisão de erros.' : 'Todas certas.'), el('a', { class: 'botao cheio', href: '#/' }, 'Voltar ao início')); };
}
const aviso = (t, p, ...mais) => mostrar(el('h1', null, t), el('p', null, p), el('div', { class: 'acoes' }, el('a', { class: 'botao cheio', href: '#/' }, 'Voltar ao início'), ...mais));

function treinoModulo(m) {
  const falta = D.treino[m].filter(i => !E.respostas[i]);
  treinar(falta, D.nomes[m], fimDeTreino(D.nomes[m]), () => aviso(D.nomes[m], 'Você já respondeu todas as questões deste módulo.',
    botao('Fazer de novo', () => treinar(embaralhar(D.treino[m]), D.nomes[m], fimDeTreino(D.nomes[m])))));
}
function diagnostico() {
  const falta = D.diagnostico.filter(i => !E.respostas[i]);
  const fim = () => {
    teclas = null;
    const por = {};
    D.diagnostico.forEach(i => (por[i.slice(0, 2)] ||= []).push(E.respostas[i].ok && !E.erros[i]));
    mostrar(el('h1', null, 'Resultado do diagnóstico'),
      el('p', null, 'É uma amostra pequena: serve para dividir o tempo, não para pular módulo. A ordem é a de estudo.'),
      el('table', { class: 'tabela' }, el('tbody', null, D.ordem.filter(m => por[m]).map(m => {
        const a = por[m].filter(Boolean).length, t = por[m].length;
        return el('tr', null, el('td', null, el('strong', null, m + ' ' + D.nomes[m]), el('br'), el('span', { class: 'suave peq' }, a === t ? 'Leitura rápida' : 'Estudar com calma')), el('td', null, a + ' de ' + t));
      }))), el('div', { class: 'acoes' }, el('a', { class: 'botao cheio', href: '#/' }, 'Voltar ao início')));
  };
  if (!falta.length) return fim();
  const comecar = () => treinar(falta, 'Diagnóstico', fim);
  mostrar(el('h1', null, 'Diagnóstico'), el('p', null, falta.length + ' questões, sem consulta e sem relógio. Se não souber, use “Não sei”: chute esconde o que falta estudar.'),
    el('div', { class: 'acoes' }, botao('Começar', comecar, 'cheio')));
}

/* ---------- cartões ---------- */
function cartoes(mods) {
  let ids = embaralhar(cartoesHoje(mods));
  ids = ids.filter(k => E.cartoes[k]).concat(ids.filter(k => !E.cartoes[k])).slice(0, D.cartoesDia);
  if (!ids.length) return aviso('Cartões', mods.length ? 'Nenhum cartão para hoje.' : 'Marque um módulo como concluído para receber cartões, ou abra os cartões de um módulo na lista.');
  let n = 0, ac = 0;
  const passo = virado => {
    if (n >= ids.length) { teclas = null; return aviso('Cartões: ' + ac + ' de ' + ids.length, 'Os que você não sabia voltam amanhã.'); }
    const k = ids[n], [frente, verso] = D.cartoes[k];
    const nota = ok => {
      const p = ok ? Math.min((E.cartoes[k] ? E.cartoes[k].passo : -1) + 1, D.dias.length - 1) : 0;
      E.cartoes[k] = { passo: p, rever: dia(D.dias[p]) }; salvar(); ac += ok; n++; passo(false);
    };
    teclas = () => virado ? nota(true) : passo(true);
    mostrar(el('h1', { class: 'suave peq' }, 'Cartão ' + (n + 1) + ' de ' + ids.length + ' · ' + D.nomes[k.slice(0, 2)]),
      el('div', { class: 'cartao', 'aria-live': 'polite' }, el('span', { class: 'suave peq' }, 'Se o enunciado diz'), el('div', null, rico(frente)),
        virado && [el('hr'), el('span', { class: 'suave peq' }, 'Pense em'), el('div', null, el('strong', null, rico(verso)))]),
      el('div', { class: 'acoes fixas' }, virado ? [botao('Sabia', () => nota(true), 'cheio'), botao('Não sabia', () => nota(false))] : botao('Virar', () => passo(true), 'cheio')));
  };
  passo(false);
}

/* ---------- simulado ---------- */
const restante = () => prova.ini + DURACAO - Date.now();
function simulado(num) {
  if (prova && !prova.fim) {
    if (prova.num !== num) return aviso('Há outro simulado em andamento', 'Termine ou cancele o simulado ' + prova.num + ' antes de abrir este.', el('a', { class: 'botao', href: '#/simulado/' + prova.num }, 'Ir para ele'));
    return restante() <= 0 ? terminar() : fazer();
  }
  const visto = E.simulados.some(s => (s.num || 1) === num);
  mostrar(el('h1', null, 'Simulado ' + num),
    el('ul', null, el('li', null, '65 questões em 130 minutos.'), el('li', null, 'Você pode voltar, trocar respostas e marcar questões para rever.'),
      el('li', null, 'O gabarito só aparece no fim.'), el('li', null, 'Se fechar a página, as respostas ficam guardadas, mas o relógio não para.')),
    num === 2 && el('p', { class: 'suave' }, 'As questões seguem os pesos oficiais: 30% segurança, 26% resiliência, 24% desempenho e 20% custos.'),
    visto && el('div', { class: 'nota aviso' }, el('strong', null, 'Você já fez este simulado.'), ' Como já viu as questões, a nota agora vale menos.'),
    el('div', { class: 'acoes' }, botao('Começar', () => {
      prova = { num, ids: embaralhar(D.simulados[num]), resp: {}, marc: {}, ini: Date.now(), i: 0 }; salvarProva(); fazer();
    }, 'cheio')));
}
function bater() {
  const f = restante();
  if (f <= 0) return terminar();
  const m = Math.floor(f / 60000), s = Math.floor(f / 1000) % 60, r = topo.querySelector('.relogio');
  if (r) { r.textContent = m + ':' + String(s).padStart(2, '0'); r.classList.toggle('fim', m < 10); }
}
function fazer() {
  topo.replaceChildren(el('span', { class: 'relogio', role: 'timer', 'aria-label': 'Tempo restante' }));
  clearInterval(relogio); relogio = setInterval(bater, 1000); bater();
  if (prova.fim) return;
  const p = prova, id = p.ids[p.i], q = Q[id];
  const vai = i => { p.i = Math.max(0, Math.min(64, i)); salvarProva(); fazer(); window.scrollTo(0, 0); };
  teclas = () => p.i < 64 ? vai(p.i + 1) : conferir();
  const completa = i => (p.resp[i] || '').length === (Q[i].m ? Q[i].r.length : 1);
  const mapa = el('div', { class: 'mapa' }, p.ids.map((x, i) => botao(String(i + 1), () => vai(i), (completa(x) ? 'resp ' : '') + (p.marc[x] ? 'marc' : ''),
    { 'aria-current': i === p.i ? 'true' : null, 'aria-label': 'Questão ' + (i + 1) + (completa(x) ? ', respondida' : ', sem resposta') + (p.marc[x] ? ', marcada para rever' : '') })));
  mostrar(el('p', { class: 'suave peq' }, 'Simulado ' + p.num + ' · questão ' + (p.i + 1) + ' de 65'),
    enunciado(id), quantas(q),
    opcoes(q, p.resp[id] || '', false, v => { if (v) p.resp[id] = v; else delete p.resp[id]; salvarProva(); mapa.children[p.i].classList.toggle('resp', completa(id)); }),
    el('div', { class: 'acoes fixas' }, botao('Anterior', () => vai(p.i - 1), null, { disabled: p.i === 0 }),
      p.i < 64 ? botao('Próxima', () => vai(p.i + 1), 'cheio') : botao('Conferir e terminar', conferir, 'cheio'),
      botao(p.marc[id] ? 'Desmarcar' : 'Marcar para rever', () => { if (p.marc[id]) delete p.marc[id]; else p.marc[id] = 1; salvarProva(); fazer(); }), idioma(q, fazer)),
    el('details', { open: window.innerWidth > 700 }, el('summary', null, 'Todas as questões'), mapa),
    el('div', { class: 'acoes' }, botao('Terminar simulado', conferir)));
}
function conferir() {
  const p = prova, falta = p.ids.filter(i => (p.resp[i] || '').length !== (Q[i].m ? Q[i].r.length : 1)).length, marc = Object.keys(p.marc).length;
  teclas = null;
  mostrar(el('h1', null, 'Terminar o simulado?'),
    el('p', null, (falta ? (falta === 1 ? 'Falta 1 questão, que conta como erro.' : 'Faltam ' + falta + ' questões, que contam como erro.') : 'Você respondeu a todas.') + (marc ? ' Marcadas para rever: ' + marc + '.' : '')),
    el('div', { class: 'acoes' }, botao('Terminar e ver a nota', terminar, 'cheio'), botao('Voltar às questões', fazer)),
    el('p', { class: 'suave peq' }, 'Se quiser desistir, cancelar apaga as respostas deste simulado e não grava nota.'),
    botao('Cancelar simulado', () => { prova = null; salvarProva(); ir('#/'); }));
}
function terminar() {
  const p = prova;
  if (!p.fim) {
    p.fim = Math.min(Date.now(), p.ini + DURACAO);
    p.ids.forEach(i => registrar(i, certa(Q[i], p.resp[i])));
    p.acertos = p.ids.filter(i => certa(Q[i], p.resp[i])).length;
    E.simulados.push({ num: p.num, em: dia(), acertos: p.acertos, min: Math.round((p.fim - p.ini) / 60000) });
    salvar(); salvarProva();
  }
  ir('#/resultado');
}
function resultado() {
  if (!prova || !prova.fim) return aviso('Resultado', 'Nenhum simulado terminado neste navegador.');
  const p = prova, por = {};
  p.ids.forEach(i => (por[Q[i].d || i.slice(0, 2)] ||= []).push(certa(Q[i], p.resp[i])));
  const nota = v => v.filter(Boolean).length, erradas = p.ids.filter(i => !certa(Q[i], p.resp[i]));
  mostrar(el('h1', null, 'Resultado do simulado ' + p.num), el('p', { class: 'placar' }, p.acertos + ' de 65'),
    el('p', null, pct(p.acertos, 65) + '% em ' + Math.round((p.fim - p.ini) / 60000) + ' minutos. ' + (p.acertos >= 52 ? 'Você passou da meta de 80%.' : 'A meta é 80%, ou 52 acertos.')),
    el('p', { class: 'suave peq' }, 'A prova real usa uma escala de 100 a 1.000 e pede 720; não dá para converter esta porcentagem na nota dela.'),
    el('h2', null, p.num === 2 ? 'Por domínio' : 'Por módulo'),
    el('table', { class: 'tabela' }, el('tbody', null, Object.keys(por).sort((a, b) => nota(por[a]) / por[a].length - nota(por[b]) / por[b].length)
      .map(k => el('tr', null, el('td', null, p.num === 2 ? D.dominios[k] : D.nomes[k]), el('td', null, nota(por[k]) + ' de ' + por[k].length))))),
    erradas.length ? [el('h2', null, 'O que você errou'), el('p', { class: 'suave' }, 'Estas questões voltam amanhã na revisão de erros.'),
      erradas.map(i => el('details', null, el('summary', null, rico(texto(Q[i]).q.split('\n')[0])), texto(Q[i]).q.includes('\n') ? enunciado(i) : null, el('p', { class: 'peq' }, p.resp[i] ? 'Sua resposta: ' + [...p.resp[i]].join(', ') : 'Sem resposta'),
        opcoes(Q[i], p.resp[i] || '', true), el('div', { class: 'nota nao' }, el('strong', null, 'Resposta: ' + Q[i].r.join(', ')), explicacao(Q[i]))))] : null,
    el('div', { class: 'acoes' }, el('a', { class: 'botao cheio', href: '#/' }, 'Voltar ao início')));
}

/* ---------- navegação ---------- */
function rota() {
  clearInterval(relogio); topo.replaceChildren(); teclas = null;
  const [, r, x] = location.hash.split('/');
  if (r === 'treino' && D.treino[x]) treinoModulo(x);
  else if (r === 'erros') treinar(errosHoje(), 'Revisão de erros', fimDeTreino('Revisão de erros'), () => aviso('Revisão de erros', 'Nenhum erro para rever hoje.'));
  else if (r === 'diagnostico') diagnostico();
  else if (r === 'cartoes') cartoes(D.nomes[x] ? [x] : feitos());
  else if (r === 'simulado' && D.simulados[x]) simulado(+x);
  else if (r === 'resultado') resultado();
  else inicio();
  window.scrollTo(0, 0);
}
window.addEventListener('hashchange', () => { rota(); tela.focus({ preventScroll: true }); });
/* outra aba gravou: usa o que ela gravou, para uma não apagar a outra */
window.addEventListener('storage', ev => {
  if (ev.key === 'saa-c03') E = Object.assign({}, structuredClone(VAZIO), ler('saa-c03', {}));
  if (ev.key === 'saa-c03-prova') { prova = ler('saa-c03-prova', null); if (/simulado|resultado/.test(location.hash)) rota(); }
});
rota();
