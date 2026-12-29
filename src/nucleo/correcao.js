/* Correção das questões. Funções puras, usadas no jogo, na prova e nos testes. */
export function embaralhar(arr, rnd = Math.random) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}
const idx = (n) => Array.from({ length: n }, (_, i) => i);
/* Define a ordem de exibição das peças sem mexer no gabarito. */
export function preparar(q, rnd = Math.random) {
  const n = { mc: q.o?.length, match: q.p?.length, ord: q.i?.length, cls: q.i?.length, lac: (q.a?.length || 0) + (q.e?.length || 0) }[q.t];
  if (!n) return q;
  let ordem = embaralhar(idx(n), rnd);
  if ((q.t === 'ord' || q.t === 'match') && ordem.every((v, i) => v === i)) ordem = ordem.reverse();
  return { ...q, _o: ordem };
}
export const bancoLac = (q) => [...q.a, ...(q.e || [])];
export function numero(s) {
  let t = String(s).trim().toLowerCase().replace(/[−–]/g, '-').replace(/\s+/g, '').replace(/^\+/, '');
  if (/^-?\d{1,3}(\.\d{3})+(,\d+)?$/.test(t)) t = t.replace(/\./g, '');
  t = t.replace(',', '.');
  const f = t.match(/^(-?\d+(?:\.\d+)?)\/(-?\d+(?:\.\d+)?)$/);
  if (f) return +f[2] === 0 ? NaN : f[1] / f[2];
  return /^-?(\d+\.?\d*|\.\d+)$/.test(t) ? +t : NaN;
}
export function valorInicial(q) {
  return { mc: null, vf: null, erro: null, fill: '', match: q.p?.map(() => null), ord: [], cls: q.i?.map(() => null), lac: q.t === 'lac' ? q.a.map(() => null) : null }[q.t];
}
export function completo(q, v) {
  if (v === null || v === undefined || v === '') return false;
  if (q.t === 'fill') return !Number.isNaN(numero(v));
  if (q.t === 'ord') return v.length === q.i.length;
  if (Array.isArray(v)) return v.length > 0 && v.every((x) => x !== null);
  return true;
}
export function correto(q, v) {
  if (!completo(q, v)) return false;
  switch (q.t) {
    case 'mc': case 'vf': case 'erro': return v === q.a;
    case 'fill': return Math.abs(numero(v) - numero(q.a)) < 1e-9;
    case 'match': return v.every((d, e) => q.p[d][1] === q.p[e][1]);
    case 'ord': return v.every((x, i) => q.i[x] === q.i[i]);
    case 'cls': return v.every((g, i) => g === q.i[i][1]);
    case 'lac': { const b = bancoLac(q), w = v.map((i) => b[i]); return q.livre ? [...w].sort().join('|') === [...q.a].sort().join('|') : w.every((x, i) => x === q.a[i]); }
    default: return false;
  }
}
/* Gabarito em texto, para a tela de correção. */
export function gabarito(q) {
  switch (q.t) {
    case 'mc': return q.o[q.a];
    case 'vf': return q.a ? 'Verdadeiro' : 'Falso';
    case 'erro': return 'Linha ' + (q.a + 1) + ': ' + q.s[q.a];
    case 'fill': return q.a + (q.suf ? ' ' + q.suf : '');
    case 'match': return q.p.map((p) => p.join(' ↔ ')).join('; ');
    case 'ord': return q.i.join(', depois ');
    case 'cls': return q.g.map((g, k) => g + ': ' + q.i.filter((x) => x[1] === k).map((x) => x[0]).join(' e ')).join('. ');
    case 'lac': return q.a.join('; ');
  }
}
export function respostaTexto(q, v) {
  if (!completo(q, v)) return 'Em branco';
  switch (q.t) {
    case 'mc': return q.o[v];
    case 'vf': return v ? 'Verdadeiro' : 'Falso';
    case 'erro': return 'Linha ' + (v + 1) + ': ' + q.s[v];
    case 'fill': return v + (q.suf ? ' ' + q.suf : '');
    case 'match': return q.p.map((p, i) => p[0] + ' ↔ ' + q.p[v[i]][1]).join('; ');
    case 'ord': return v.map((i) => q.i[i]).join(', depois ');
    case 'cls': return q.g.map((g, k) => g + ': ' + (q.i.filter((_, i) => v[i] === k).map((x) => x[0]).join(' e ') || 'nada')).join('. ');
    case 'lac': return v.map((i) => bancoLac(q)[i]).join('; ');
  }
}
