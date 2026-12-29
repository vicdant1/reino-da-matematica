/* Lógica das atividades de manipulação. Cada uma tem:
   ini: estado inicial; ok: confere a meta; sol: uma solução (usada nos testes); diz: retorno sobre o erro. */
const f = (n) => String(n).replace('.', ',').replace('-', '−');
const igual = (a, b) => a.length === b.length && [...a].sort().join() === [...b].sort().join();
export const mdc = (a, b) => (b ? mdc(b, a % b) : Math.abs(a));
export const mmc = (a, b) => (a * b) / mdc(a, b);
export const alvoVenn = (l, op) => {
  const { A, B } = l;
  return op === 'uni' ? [...new Set([...A, ...B])] : op === 'int' ? A.filter((x) => B.includes(x)) : A.filter((x) => !B.includes(x));
};
/* Perímetro de um desenho de quadradinhos "x,y": conta só as bordas livres. */
export const perimetroGrade = (cel) => cel.reduce((t, c) => {
  const [x, y] = c.split(',').map(Number);
  return t + [[1, 0], [-1, 0], [0, 1], [0, -1]].filter(([a, b]) => !cel.includes(`${x + a},${y + b}`)).length;
}, 0);
export const ladosContorno = (pts) => pts.map((p, i) => { const q = pts[(i + 1) % pts.length]; return Math.hypot(q[0] - p[0], q[1] - p[1]); });
export const cobertura = (n) => 100 * (n * Math.sin((2 * Math.PI) / n)) / 2 / Math.PI;
export const valorPos = (d, b) => d.reduce((t, x) => t * b + x, 0);

export const LABS = {
  venn: { ini: () => [], ok: (s, m, l) => igual(s, alvoVenn(l, m.op)), sol: (m, l) => alvoVenn(l, m.op),
    diz: (s, m, l) => { const a = alvoVenn(l, m.op), so = s.filter((x) => !a.includes(x)); return so.length ? `O ${so[0]} não deveria estar marcado.` : 'Ainda falta algum elemento.'; } },
  par: { ini: () => [], ok: (s, m) => igual(s, m.a), sol: (m) => m.a, diz: (s, m) => (s.some((x) => !m.a.includes(x)) ? 'Há um par marcado que não atende ao pedido.' : 'Ainda falta algum par.') },
  reta: { ini: () => 0, ok: (s, m) => s === m.a, sol: (m) => m.a, diz: (s) => `Você parou no ${f(s)}.` },
  fichas: { ini: () => ({ p: 0, n: 0, r: 0 }), ok: (s, m) => s.p === m.p && s.n === m.n && s.r === m.p - m.n, sol: (m) => ({ p: m.p, n: m.n, r: m.p - m.n }),
    diz: (s, m) => (s.p !== m.p || s.n !== m.n ? `A mesa tem ${s.p} fichas positivas e ${s.n} negativas. Não é essa a conta pedida.` : 'As fichas estão certas. Agora confira o resultado: anule os pares e conte o que sobra.') },
  fatores: { ini: (l, m) => ({ n: m.n, f: [] }), ok: (s) => s.n === 1, sol: () => ({ n: 1, f: [] }), diz: (s) => `Ainda resta o ${s.n}. Continue até chegar a 1.` },
  saltos: { ini: () => ({ x: 0, y: 0 }), ok: (s, m) => s.x === s.y && s.x === mmc(m.a, m.b), sol: (m) => ({ x: mmc(m.a, m.b), y: mmc(m.a, m.b) }),
    diz: (s, m) => (s.x === 0 && s.y === 0 ? 'As naves ainda não saíram do lugar.' : s.x === s.y ? `Elas se encontraram no ${s.x}, mas existe um encontro antes desse.` : `Uma está no ${s.x} e a outra no ${s.y}. Precisam estar no mesmo ponto.`) },
  pos: { ini: (l) => Array(l.n).fill(0), ok: (s, m, l) => valorPos(s, l.b) === m.a, sol: (m, l) => { const d = Array(l.n).fill(0); let n = m.a; for (let i = l.n - 1; i >= 0; i--) { d[i] = n % l.b; n = Math.floor(n / l.b); } return d; }, diz: (s, m, l) => `Assim você formou o ${valorPos(s, l.b)}.` },
  pizza: { ini: () => ({ d: 1, k: [] }), ok: (s, m) => s.d === m.d && s.k.length === m.n, sol: (m) => ({ d: m.d, k: Array.from({ length: m.n }, (_, i) => i) }),
    diz: (s, m) => (s.d !== m.d ? `A pizza está cortada em ${s.d} ${s.d === 1 ? 'parte' : 'partes'}. O denominador pede ${m.d}.` : `Você separou ${s.k.length} de ${s.d}. Olhe o numerador.`) },
  barras: { ini: () => ({ n: 1, d: 2 }), ok: (s, m) => s.d === m.D && s.n * m.d === m.n * s.d, sol: (m) => ({ n: (m.n * m.D) / m.d, d: m.D }),
    diz: (s, m) => (s.d !== m.D ? `O denominador pedido é ${m.D}.` : s.n / s.d > m.n / m.d ? 'A sua barra ficou maior que a de cima.' : 'A sua barra ficou menor que a de cima.') },
  areaf: { ini: () => ({ l: 0, c: 0 }), ok: (s, m) => s.l === m.a && s.c === m.c, sol: (m) => ({ l: m.a, c: m.c }), diz: (s, m) => (s.c !== m.c ? 'Confira a quantidade de colunas pintadas.' : 'Confira a quantidade de linhas pintadas.') },
  caixas: { ini: () => 2, ok: (s, m, l) => l.a * s + l.b === m.a, sol: (m, l) => (m.a - l.b) / l.a, diz: (s, m, l) => `Com x = ${s}, a expressão vale ${l.a * s + l.b}.` },
  telhas: { ini: () => ({ a: 2, b: 2 }), ok: (s, m) => s.a === m.a && s.b === m.b, sol: (m) => ({ a: m.a, b: m.b }), diz: (s) => `Agora a = ${s.a} e b = ${s.b}.` },
  balanca: { ini: (l, m) => ({ a: m.a, b: m.b, c: m.c, h: [] }), ok: (s) => s.a === 1 && s.b === 0, sol: (m) => ({ a: 1, b: 0, c: (m.c - m.b) / m.a, h: [] }), diz: (s) => (s.b !== 0 ? 'O x ainda está acompanhado. Tire primeiro o número que está somando ou subtraindo.' : 'Falta desfazer a multiplicação do x.') },
  contorno: { ini: () => [], ok: (s, m, l) => s.length === l.pts.length, sol: (m, l) => l.pts.map((_, i) => i), diz: (s, m, l) => `Você andou por ${s.length} de ${l.pts.length} lados.` },
  cerca: { ini: () => ({ b: 3, h: 2 }), ok: (s, m) => (!m.P || 2 * (s.b + s.h) === m.P) && (!m.S || s.b * s.h === m.S) && (!m.b || s.b === m.b) && (!m.q4 || s.b === s.h),
    sol: (m) => { for (let b = 1; b <= 12; b++) for (let h = 1; h <= 12; h++) if (LABS.cerca.ok({ b, h }, m)) return { b, h }; },
    diz: (s, m) => (m.b && s.b !== m.b ? `A base pedida é ${m.b} m.` : m.S && s.b * s.h !== m.S ? `A área está em ${s.b * s.h} m².` : m.P && 2 * (s.b + s.h) !== m.P ? `O perímetro está em ${2 * (s.b + s.h)} m.` : 'No quadrado, base e altura são iguais.') },
  grade: { ini: () => [], ok: (s, m) => s.length === m.S && (!m.P || perimetroGrade(s) === m.P), sol: (m) => { const w = m.P ? 3 : 6; return Array.from({ length: m.S }, (_, i) => `${i % w},${Math.floor(i / w)}`); },
    diz: (s, m) => (s.length !== m.S ? `Há ${s.length} quadradinhos pintados.` : `A área está certa, mas o perímetro é ${perimetroGrade(s)}.`) },
  recorte: { ini: () => 0, ok: (s) => s >= 0.97, sol: () => 1, diz: () => 'A peça ainda não encaixou.' },
  rolar: { ini: () => 0, ok: (s) => Math.abs(s - 1) < 0.021, sol: () => 1, diz: (s) => (s < 1 ? 'Ainda não completou a volta.' : 'Passou de uma volta.') },
  poligono: { ini: () => 3, ok: (s, m) => cobertura(s) >= m.a, sol: () => 30, diz: (s) => `O polígono de ${s} lados cobre ${f(cobertura(s).toFixed(1))}% do círculo.` },
  potencia: { ini: () => 0, ok: (s, m) => m.b ** s === m.N, sol: (m) => Math.round(Math.log(m.N) / Math.log(m.b)), diz: (s, m) => `Com expoente ${s}, a potência vale ${(m.b ** s).toLocaleString('pt-BR')}.` },
  regua: { ini: () => ({ x: 0, y: 0 }), ok: (s, m) => 2 ** s.x === m.a && 2 ** s.y === m.c, sol: (m) => ({ x: Math.log2(m.a), y: Math.log2(m.c) }), diz: (s) => `Você calculou ${2 ** s.x} · ${2 ** s.y}.` },
};
