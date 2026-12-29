import m1 from './m1.js'; import m2 from './m2.js'; import m3 from './m3.js'; import m4 from './m4.js';
import m5 from './m5.js'; import m6 from './m6.js'; import m7 from './m7.js';
export const MUNDOS = [m1, m2, m3, m4, m5, m6, m7];
export const mundo = (id) => MUNDOS[id - 1];
/* Etapas de cada mundo, na ordem pedagógica: ensinar, praticar, avaliar. */
export const etapasDe = (m) => [
  { k: 'entrada', n: 'Chegada', tipo: 'entrada' },
  { k: 'desc', n: 'Descoberta', tipo: 'desc' },
  ...m.licoes.map((l, i) => ({ k: 'l' + i, n: l.c, tipo: 'licao', i })),
  { k: 'ex', n: 'Exemplos', tipo: 'ex' },
  { k: 'des', n: 'Desafio', tipo: 'des' },
  { k: 'rev', n: 'Conquista', tipo: 'rev' },
];
/* Encontra a questão a partir do código guardado no histórico: "m3.des.4" ou "m3.l2" */
export function questaoPorId(id) {
  const [m, a, i] = id.split('.'); const w = mundo(+m.slice(1));
  if (a === 'des') return { q: w.desafio[+i], w, licao: w.desafio[+i].l };
  if (a === 'con') return { q: w.consolida, w, licao: 0 };
  const li = +a.slice(1); return { q: w.licoes[li].at, w, licao: li };
}
