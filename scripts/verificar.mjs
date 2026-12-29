/* Confere o conteúdo sem abrir o navegador: gabaritos, cálculos, atividades e prova. */
import { MUNDOS } from '../src/dados/mundos.js';
import { existsSync } from 'node:fs';
import GRAVADAS from '../src/dados/gravadas.js';
import { FALAS } from './falas.mjs';
import { gerarProva } from '../src/dados/prova.js';
import { completo, correto, numero, preparar, valorInicial, bancoLac, gabarito, respostaTexto } from '../src/nucleo/correcao.js';
import { LABS } from '../src/nucleo/labs.js';
let erros = 0, n = 0;
const ok = (c, msg) => { n++; if (!c) { erros++; console.error('✗ ' + msg); } };
/* Marcação matemática: chaves e parênteses fechados. */
function texto(s, onde) {
  if (typeof s === 'string') {
    for (const [a, b] of ['{}', '()', '[]']) ok(s.split(a).length === s.split(b).length, `${onde}: "${a}${b}" desbalanceado em "${s}"`);
    ok((s.match(/\*\*/g) || []).length % 2 === 0, `${onde}: negrito aberto em "${s}"`);
    ok(!/undefined|NaN/.test(s), `${onde}: valor inválido em "${s}"`);
  } else if (s && typeof s === 'object') Object.entries(s).forEach(([k, v]) => k !== 'c' && texto(v, onde));
}
const certa = (q) => ({ mc: q.a, vf: q.a, erro: q.a, fill: q.a, match: q.p?.map((_, i) => i), ord: q.i?.map((_, i) => i), cls: q.i?.map((x) => x[1]), lac: Array.isArray(q.a) ? q.a.map((_, i) => i) : 0 }[q.t]);
function questao(q0, onde) {
  const q = preparar(q0); const v = certa(q);
  ok(correto(q, v), `${onde}: o gabarito não é aceito`);
  ok(!completo(q, valorInicial(q)), `${onde}: questão vazia conta como respondida`);
  ok(q.r, `${onde}: sem resolução`);
  ok(gabarito(q) && respostaTexto(q, v), `${onde}: sem texto de resposta`);
  if (q.t === 'mc') { ok(q.o.length >= 4 && new Set(q.o).size === q.o.length, `${onde}: alternativas ${JSON.stringify(q.o)}`); q.o.forEach((_, i) => i !== q.a && ok(!correto(q, i), `${onde}: duas certas`)); }
  if (q.t === 'fill') { ok(q.c, `${onde}: sem conferência de cálculo`); const c = Function('return ' + q.c)(); ok(Math.abs(c - numero(q.a)) < 1e-6, `${onde}: gabarito ${q.a}, cálculo ${c}`); }
  if (q.t === 'lac') { ok(q.x.split('___').length - 1 === q.a.length, `${onde}: lacunas`); const b = bancoLac(q); ok(new Set(b).size === b.length, `${onde}: banco repetido ${b}`); }
  if (q.t === 'erro') ok(q.a < q.s.length, `${onde}: índice`);
  if (q.t === 'cls') q.g.forEach((_, k) => ok(q.i.some((x) => x[1] === k), `${onde}: grupo ${k} vazio`));
  texto(q, onde);
}
for (const m of MUNDOS) {
  texto({ ...m, desafio: 0, consolida: 0 }, m.nome);
  m.licoes.forEach((l, i) => {
    const o = `Mundo ${m.id}, lição ${i + 1}`;
    ok(l.e.length && l.vis && l.dia && l.mat && l.pq && l.ps.length >= 3 && l.rs && l.at, `${o}: faltam partes`);
    ok(l.f || l.extra, `${o}: sem fonte nem aviso de complemento`);
    if (l.at.t) { ok(l.at.d, `${o}: sem pista`); questao(l.at, o); }
    else l.at.m.forEach((t, j) => { const L = LABS[l.at.k]; ok(L, `${o}: atividade ${l.at.k}`); ok(L.ok(L.sol(t, l.at), t, l.at), `${o}, meta ${j + 1}: sem solução`); ok(!L.ok(L.ini(l.at, t), t, l.at), `${o}, meta ${j + 1}: já começa resolvida`); ok(typeof L.diz(L.ini(l.at, t), t, l.at) === 'string', `${o}: retorno`); });
  });
  ok(m.desafio.length === 8, m.nome + ': desafio');
  m.desafio.forEach((q, i) => { ok(q.d && q.l < m.licoes.length, `Mundo ${m.id}, desafio ${i + 1}: pista ou lição`); questao(q, `Mundo ${m.id}, desafio ${i + 1}`); });
  questao(m.consolida, `Mundo ${m.id}, consolidação`);
  ok(m.exemplos.length === 3 && m.formulas.length > 5 && m.errosFreq.length > 3, m.nome + ': revisão');
}
let s = 1; const rnd = () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646;
for (let t = 0; t < 400; t++) {
  const p = gerarProva(rnd);
  ok(p.length === 35, 'prova com 35 questões');
  for (let m = 1; m <= 7; m++) ok(p.filter((q) => q.m === m).length === 5, `prova: 5 do mundo ${m}`);
  p.forEach((q, i) => { ok(q.l < MUNDOS[q.m - 1].licoes.length, 'prova: lição'); questao(q, `Prova, modelo ${i + 1}`); });
}
/* Contas citadas nas lições e nos exemplos */
const C = [[13 + 5 - 8 + 2 - 4 - 7, 1], [2 * 25 - 15, 35], [18 * 6, 108], [23.75 * 11.3 + 35.625 * 18.5, 927.4375], [3.14 * 19.5 ** 2 - 803.84, 390.145], [390.145 / 803.84, 0.4854], [4 * 0.301 + 2 * 0.4771, 2.1582], [6.45 ** 2, 41.6025], [2 ** 4 * 9 * 5, 720], [8 ** (2 / 3), 4], [25 ** -0.5, 0.2], [32 * 9, 288], [59 * 11, 649], [2 * 3.14 * 30, 188.4]];
C.forEach(([a, b]) => ok(Math.abs(a - b) < 1e-3, `conta citada: ${a} ≠ ${b}`));
for (const [t, v] of [['−4', -4], ['1.256', 1256], ['45,7', 45.7], ['7/10', 0.7], ['+3', 3], ['0.5', 0.5]]) ok(numero(t) === v, 'leitura de ' + t);
ok(Number.isNaN(numero('abc')) && Number.isNaN(numero('1/0')), 'texto inválido');
/* Vozes: toda fala fixa tem áudio, e nenhuma leitura deixa símbolo sem traduzir */
for (const f of FALAS) {
  ok(GRAVADAS.has(f.k) && existsSync(new URL(`../public/voz/${f.k}.mp3`, import.meta.url)), 'fala sem áudio: ' + f.o);
  ok(!/[{}^_√∈∉⊂⊄∪∩∅·×=|…%<>≤≥±−+ℓπ→⇔]|\blog\b/u.test(f.t), 'símbolo na leitura: ' + f.t);
}
console.log(`${n} verificações, ${erros} falhas`);
process.exit(erros ? 1 : 0);
