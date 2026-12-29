import T from './Texto.jsx';
import { alvoVenn, valorPos } from '../nucleo/labs.js';
export const AZ = '#2f7fb5', CO = '#e8563f', AM = '#ffc93c', VE = '#2e9e6b', TI = '#1d3353', CL = '#e4eef5';
/* Versão em texto simples da notação, para rótulos dentro de SVG */
export const plano = (s) => String(s).replace(/[{}]/g, '').replace(/√\(([^)]*)\)/g, '√$1').replace(/\^2/g, '²').replace(/\^3/g, '³');
const Tx = ({ x, y, children, s = 15, c = TI, a = 'middle', w = 700 }) => <text x={x} y={y} fontSize={s} fill={c} textAnchor={a} fontWeight={w}>{children}</text>;
export const Svg = ({ w, h, children, rot, max }) => <svg className="vis" viewBox={`0 0 ${w} ${h}`} style={{ maxWidth: max || w * 1.25 }} role={rot ? 'img' : undefined} aria-label={rot} aria-hidden={rot ? undefined : true}>{children}</svg>;

export function Venn({ A, B, op, marcados, tocar }) {
  const so = A.filter((x) => !B.includes(x)), int = A.filter((x) => B.includes(x)), sb = B.filter((x) => !A.includes(x));
  const alvo = marcados || (op ? alvoVenn({ A, B }, op) : []);
  const pos = [...so.map((v, i) => [v, 82 - (i % 2) * 14, 66 + (i + 0.5) * (90 / so.length)]), ...int.map((v, i) => [v, 160, 60 + (i + 0.5) * (100 / int.length)]), ...sb.map((v, i) => [v, 238 + (i % 2) * 14, 66 + (i + 0.5) * (90 / sb.length)])];
  return (
    <Svg w={320} h={210} max={420} rot={`Diagrama de Venn com A = {${A.join(', ')}} e B = {${B.join(', ')}}`}>
      <circle cx="118" cy="112" r="84" fill={AZ} opacity=".2" /><circle cx="202" cy="112" r="84" fill={CO} opacity=".2" /><circle cx="118" cy="112" r="84" fill="none" stroke={AZ} strokeWidth="4" /><circle cx="202" cy="112" r="84" fill="none" stroke={CO} strokeWidth="4" />
      <Tx x={40} y={28} s={20} c={AZ}>A</Tx><Tx x={280} y={28} s={20} c="#b93823">B</Tx>
      {pos.map(([v, x, y]) => { const on = alvo.includes(v); const p = tocar ? { role: 'button', tabIndex: 0, 'aria-pressed': on, 'aria-label': `Elemento ${v}`, onClick: () => tocar(v), onKeyDown: (e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), tocar(v)), className: 'tocavel' } : {}; return <g key={v} {...p}><circle cx={x} cy={y} r="17" fill={on ? AM : '#fff'} stroke={TI} strokeWidth="2.500" /><Tx x={x} y={y + 6} s={17}>{v}</Tx></g>; })}
    </Svg>
  );
}
export function Reta({ min, max, p, marcas = [], dest = [], arco, pos, w = 640 }) {
  const X = (v) => 30 + ((v - min) / (max - min)) * (w - 60); const n = Math.round((max - min) / p);
  return (
    <Svg w={w} h={120} max={760} rot={`Reta numérica de ${min} a ${max}`}>
      <path d={`M8 70 H${w - 8}`} stroke={TI} strokeWidth="4" strokeLinecap="round" /><path d={`M${w - 18} 62 l12 8 l-12 8 M18 62 l-12 8 l12 8`} fill="none" stroke={TI} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      {Array.from({ length: n + 1 }, (_, i) => min + i * p).map((v) => <g key={v}><path d={`M${X(v)} ${v === 0 ? 58 : 63} v${v === 0 ? 24 : 14}`} stroke={v === 0 ? CO : TI} strokeWidth="3" />{Number.isInteger(v) && <Tx x={X(v)} y={101} s={17} c={v === 0 ? '#b93823' : TI}>{String(v).replace('-', '−')}</Tx>}</g>)}
      {arco && dest.map((v) => <path key={v} d={`M${X(0)} 56 Q${X(v / 2)} 6 ${X(v)} 56`} fill="none" stroke={v < 0 ? CO : AZ} strokeWidth="3" strokeDasharray="6 5" />)}
      {dest.map((v) => <circle key={v} cx={X(v)} cy="70" r="9" fill={v < 0 ? CO : AZ} stroke="#fff" strokeWidth="2" />)}
      {marcas.map(([v, t]) => <g key={t}><circle cx={X(v)} cy="70" r="8" fill={VE} stroke="#fff" strokeWidth="2" /><Tx x={X(v)} y={44} s={17} c="#1c6b46">{plano(t)}</Tx></g>)}
      {pos !== undefined && <g style={{ transform: `translateX(${X(pos)}px)`, transition: 'transform .25s' }}><path d="M0 60 l-13 -20 a15 15 0 1 1 26 0z" fill={CO} stroke={TI} strokeWidth="2.500" /><circle cy="31" r="7" fill="#fff" /></g>}
    </Svg>
  );
}
const fatia = (i, d, r = 50) => { if (d === 1) return `M0 ${-r} A${r} ${r} 0 1 1 -0.01 ${-r}z`; const a = (k) => (k / d) * 2 * Math.PI - Math.PI / 2; const [x1, y1, x2, y2] = [r * Math.cos(a(i)), r * Math.sin(a(i)), r * Math.cos(a(i + 1)), r * Math.sin(a(i + 1))]; return `M0 0 L${x1} ${y1} A${r} ${r} 0 ${d === 2 ? 0 : 0} 1 ${x2} ${y2}z`; };
export function Pizza({ d, sel, tocar, tam = 130 }) {
  return (
    <svg viewBox="-60 -60 120 120" className="vis" style={{ width: tam, maxWidth: '100%' }} role={tocar ? 'group' : 'img'} aria-label={`Pizza dividida em ${d}, com ${sel.length} partes destacadas`}>
      <circle r="57" fill="#b9732f" />
      {Array.from({ length: d }, (_, i) => { const on = sel.includes(i); const p = tocar ? { role: 'button', tabIndex: 0, 'aria-pressed': on, 'aria-label': `Fatia ${i + 1}`, className: 'tocavel', onClick: () => tocar(i), onKeyDown: (e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), tocar(i)) } : {}; const m = ((i + 0.5) / d) * 2 * Math.PI - Math.PI / 2; return <g key={i} {...p}><path d={fatia(i, d)} fill={on ? '#ffc93c' : '#fbf1dc'} stroke="#8a5220" strokeWidth="1.800" strokeLinejoin="round" />{on && <circle cx={30 * Math.cos(m)} cy={30 * Math.sin(m)} r={d > 9 ? 4 : 6} fill="#d9472f" />}</g>; })}
    </svg>
  );
}
export const Barra = ({ n, d, cor = AM, w = 420 }) => <svg className="vis" viewBox={`0 0 ${w} 40`} role="img" aria-label={`Barra: ${n} de ${d} partes`}>{Array.from({ length: d }, (_, i) => <rect key={i} x={2 + (i * (w - 4)) / d} y="2" width={(w - 4) / d} height="36" fill={i < n ? cor : '#fff'} stroke={TI} strokeWidth="2" />)}</svg>;

/* Figuras planas. m: 'per' destaca o contorno; 'area' destaca o interior. */
export function Figura({ f, l = {}, m }) {
  const A = m === 'area', fill = A ? '#ffd970' : '#f4f8fb', st = { fill, stroke: A ? TI : CO, strokeWidth: A ? 2.5 : 6, strokeLinejoin: 'round' };
  const h = (x, y1, y2, t) => t && <g><path d={`M${x} ${y1} V${y2}`} stroke={AZ} strokeWidth="2.500" strokeDasharray="6 4" /><Tx x={x + 8} y={(y1 + y2) / 2 + 5} a="start" c="#1f5f8a">{t}</Tx></g>;
  const q = (x, y, sx = 1) => <path d={`M${x + 12 * sx} ${y} v-12 h${-12 * sx}`} fill="none" stroke={TI} strokeWidth="2" />;
  const D = {
    ret: <><rect x="60" y="40" width="200" height="110" {...st} /><Tx x={160} y={176}>{l.b}</Tx><Tx x={272} y={100} a="start">{l.h}</Tx>{q(60, 150)}</>,
    quad: <><rect x="100" y="34" width="120" height="120" {...st} /><Tx x={160} y={178}>{l.b}</Tx></>,
    par: <><path d="M50 150 L100 40 H280 L230 150z" {...st} />{h(100, 42, 150, l.h)}{q(100, 150)}<Tx x={140} y={177}>{l.b}</Tx><Tx x={266} y={112} a="start">{l.l}</Tx></>,
    tri: <><path d="M60 150 V40 L260 150z" {...st} />{q(60, 150)}<Tx x={160} y={176}>{l.b}</Tx><Tx x={50} y={100} a="end">{l.h}</Tx><Tx x={172} y={86} a="start">{l.a}</Tx></>,
    los: <><path d="M160 20 L270 95 L160 170 L50 95z" {...st} />{l.D && <><path d="M50 95 H270 M160 20 V170" stroke={AZ} strokeWidth="2.500" strokeDasharray="6 4" /><Tx x={215} y={89} c="#1f5f8a">{l.D}</Tx><Tx x={150} y={62} a="end" c="#1f5f8a">{l.d}</Tx></>}</>,
    tra: <><path d="M50 150 L100 40 H220 L270 150z" {...st} />{h(100, 42, 150, l.h)}<Tx x={160} y={176}>{l.B}</Tx><Tx x={160} y={30}>{l.b}</Tx><Tx x={254} y={95} a="start">{l.l}</Tx></>,
    cir: <><circle cx="160" cy="95" r="76" {...st} />{l.d && <><path d="M84 95 H236" stroke={AZ} strokeWidth="2.500" strokeDasharray="6 4" /><Tx x={124} y={114} c="#1f5f8a">{l.d}</Tx></>}<path d="M160 95 L214 41" stroke={TI} strokeWidth="3" /><circle cx="160" cy="95" r="4" fill={TI} /><Tx x={178} y={62}>{l.r}</Tx></>,
    quadcir: <><path d="M60 40 H170 A55 55 0 0 1 170 150 H60z" {...st} /><path d="M170 40 V150" stroke={TI} strokeWidth="2" strokeDasharray="6 5" /><Tx x={115} y={176}>{l.b}</Tx></>,
  }[f];
  const nomes = { ret: 'Retângulo', quad: 'Quadrado', par: 'Paralelogramo', tri: 'Triângulo retângulo', los: 'Losango', tra: 'Trapézio', cir: 'Círculo', quadcir: 'Quadrado com um meio círculo encostado' };
  return <Svg w={330} h={190} max={400} rot={`${nomes[f]}. ${Object.entries(l).map(([k, v]) => `${{ b: 'base', h: 'altura', l: 'lado inclinado', a: 'hipotenusa', r: 'raio', d: 'diâmetro', D: 'diagonal maior', B: 'base maior' }[k] || k}: ${v}`).join(', ')}`}>{D}</Svg>;
}
export function Grade({ b, h }) { return <Svg w={b * 34 + 8} h={h * 34 + 8} max={b * 44} rot={`Quadriculado com ${h} fileiras de ${b}`}>{Array.from({ length: b * h }, (_, i) => <rect key={i} x={4 + (i % b) * 34} y={4 + Math.floor(i / b) * 34} width="34" height="34" fill={AM} stroke={TI} strokeWidth="2" />)}</Svg>; }
/* Quadrado (a+b)² ou distribuição a·(a+b), com as áreas de cada parte */
export function Telhas({ a, b, modo = 'quad', letras }) {
  const u = 200 / (a + b), A = a * u, B = b * u; const t = (n, l) => (letras ? l : String(n));
  const R = (x, y, w, h, c, s) => <g><rect x={x} y={y} width={w} height={h} fill={c} stroke={TI} strokeWidth="2.500" /><Tx x={x + w / 2} y={y + h / 2 + 6} s={Math.min(w, h) < 34 ? 12 : 17}>{s}</Tx></g>;
  return <Svg w={270} h={modo === 'quad' ? 240 : 40 + A} max={330} rot={`Áreas com a = ${a} e b = ${b}`}>
    <Tx x={40 + A / 2} y={20}>{t(a, 'a')}</Tx><Tx x={40 + A + B / 2} y={20}>{t(b, 'b')}</Tx><Tx x={22} y={34 + A / 2}>{t(a, 'a')}</Tx>
    {R(40, 28, A, A, '#9ccbe8', t(a * a, 'a²'))}{R(40 + A, 28, B, A, '#ffd970', t(a * b, 'ab'))}
    {modo === 'quad' && <><Tx x={22} y={34 + A + B / 2}>{t(b, 'b')}</Tx>{R(40, 28 + A, A, B, '#ffd970', t(a * b, 'ab'))}{R(40 + A, 28 + A, B, B, '#f7a899', t(b * b, 'b²'))}</>}</Svg>;
}
export function Balanca({ a, b, c }) {
  const X = (n, s, x) => Array.from({ length: Math.min(n, 5) }, (_, i) => <g key={i}><rect x={x + i * 31} y="46" width="28" height="28" rx="4" fill="#c98b4a" stroke={TI} strokeWidth="2" /><Tx x={x + 14 + i * 31} y={66} c="#fff">x</Tx></g>);
  const sinal = b > 0 ? `+${b}` : `−${-b}`, w = Math.min(a, 5) * 31 + (b ? 50 : 0), x0 = 105 - w / 2;
  return <Svg w={420} h={170} max={480} rot={`Balança em equilíbrio: ${a}x ${b ? sinal : ''} de um lado e ${c} do outro`}>
    <path d="M210 84 V150 M170 154 h80" stroke={TI} strokeWidth="7" strokeLinecap="round" /><path d="M60 88 H360" stroke={TI} strokeWidth="6" strokeLinecap="round" /><circle cx="210" cy="88" r="9" fill={AM} stroke={TI} strokeWidth="3" /><path d="M14 78 H196 M224 78 H406" stroke={VE} strokeWidth="8" strokeLinecap="round" />
    {X(a, 1, x0)}{b !== 0 && <g><circle cx={x0 + Math.min(a, 5) * 31 + 24} cy="56" r="19" fill={b > 0 ? '#9ccbe8' : '#f7a899'} stroke={TI} strokeWidth="2" /><Tx x={x0 + Math.min(a, 5) * 31 + 24} y={61}>{sinal}</Tx></g>}
    <circle cx="315" cy="52" r="23" fill="#9ccbe8" stroke={TI} strokeWidth="2" /><Tx x={315} y={58} s={18}>{c}</Tx></Svg>;
}
export function Moradas() {
  return <Svg w={460} h={250} max={560} rot="Diagrama dos conjuntos: naturais dentro dos inteiros, dentro dos racionais; racionais e irracionais formam os reais, que ficam dentro dos complexos"><ellipse cx="230" cy="125" rx="224" ry="120" fill="#f0e6fb" stroke="#6b3fa8" strokeWidth="3" /><rect x="70" y="42" width="320" height="166" rx="6" fill="#fff" stroke={TI} strokeWidth="3" /><path d="M150 42 L122 208 H70 V42z" fill="#ffe3dc" stroke={TI} strokeWidth="2" /><path d="M150 42 L122 208 H390 V42z" fill="#e3f1fa" stroke={TI} strokeWidth="2" /><ellipse cx="262" cy="130" rx="104" ry="66" fill="#fff2c4" stroke={TI} strokeWidth="2.500" /><ellipse cx="240" cy="134" rx="58" ry="38" fill="#c9ead8" stroke={TI} strokeWidth="2.500" />
    <Tx x={230} y={28} s={20} c="#6b3fa8">ℂ</Tx><Tx x={405} y={66} s={20}>ℝ</Tx><Tx x={88} y={68} s={19} c="#b93823">𝕀</Tx><Tx x={374} y={66} s={19} c="#1f5f8a">ℚ</Tx><Tx x={340} y={110} s={19}>ℤ</Tx><Tx x={240} y={118} s={19} c="#1c6b46">ℕ</Tx><Tx x={240} y={148} s={16}>0  7  25</Tx><Tx x={325} y={148} s={16}>−4</Tx><Tx x={360} y={190} s={15}>½</Tx><Tx x={102} y={120} s={16}>π</Tx><Tx x={100} y={155} s={16}>√2</Tx><Tx x={230} y={232} s={16}>3 + 2i</Tx></Svg>;
}
export function Arvore({ b, e }) {
  const w = 460, ls = Array.from({ length: e + 1 }, (_, k) => b ** k), Y = (k) => 24 + k * 44, X = (k, i) => ((i + 0.5) * (w - 90)) / b ** k;
  return <Svg w={w} h={Y(e) + 22} max={560} rot={`Árvore de duplicação até ${b} elevado a ${e}`}>{ls.map((n, k) => <g key={k}>{k > 0 && Array.from({ length: n }, (_, i) => <path key={i} d={`M${X(k - 1, Math.floor(i / b))} ${Y(k - 1)} L${X(k, i)} ${Y(k)}`} stroke={VE} strokeWidth="3" />)}</g>)}{ls.map((n, k) => <g key={k}>{Array.from({ length: n }, (_, i) => <circle key={i} cx={X(k, i)} cy={Y(k)} r="8" fill={AM} stroke={TI} strokeWidth="2" />)}<Tx x={w - 76} y={Y(k) + 6} a="start" s={17}>{b}<tspan dy="-6" fontSize="12">{k}</tspan><tspan dy="6"> = {n}</tspan></Tx></g>)}</Svg>;
}
export const Posicional = ({ d, b }) => <div className="posic">{d.map((x, i) => { const p = b ** (d.length - 1 - i); return <div key={i}><small>{p.toLocaleString('pt-BR')}</small><b className={b === 2 ? (x ? 'on' : 'off') : ''}>{x}</b><small><T>{`${b}^${d.length - 1 - i}`}</T></small></div>; })}<p>= {valorPos(d, b).toLocaleString('pt-BR')}{b === 2 ? ' no sistema decimal' : ''}</p></div>;
export function Regua({ x = 2, y = 3 }) {
  const u = 48, X = (n) => 20 + n * u;
  return <Svg w={530} h={120} max={620} rot={`Régua de logaritmos na base 2: ${2 ** x} vezes ${2 ** y} dá ${2 ** (x + y)}`}><rect x={X(0)} y="14" width={x * u} height="26" fill="#9ccbe8" stroke={TI} strokeWidth="2" /><rect x={X(x)} y="14" width={y * u} height="26" fill={AM} stroke={TI} strokeWidth="2" />{x > 0 && <Tx x={X(x / 2)} y={32} s={14}>log {2 ** x} = {x}</Tx>}{y > 0 && <Tx x={X(x + y / 2)} y={32} s={14}>log {2 ** y} = {y}</Tx>}<path d={`M${X(0)} 58 H${X(10)}`} stroke={TI} strokeWidth="4" />{Array.from({ length: 11 }, (_, i) => <g key={i}><path d={`M${X(i)} 50 v16`} stroke={TI} strokeWidth="3" /><Tx x={X(i)} y={84} s={15}>{2 ** i}</Tx><Tx x={X(i)} y={106} s={13} c="#5a6b80">{i}</Tx></g>)}<path d={`M${X(x + y)} 42 v14`} stroke={CO} strokeWidth="5" /></Svg>;
}
export default function Visual({ v }) {
  if (!v) return null;
  const corpo = (() => {
    switch (v.k) {
      case 'venn': return <Venn {...v} />;
      case 'venn1': return <Svg w={300} h={190} rot={`Conjunto ${v.nome}`}><Tx x={40} y={40} s={22} c="#1f5f8a">{v.nome}</Tx><ellipse cx="155" cy="100" rx="112" ry="80" fill="#e3f1fa" stroke={AZ} strokeWidth="4" />{v.itens.map((t, i) => <Tx key={t} x={[100, 155, 210, 120, 190][i]} y={[90, 60, 95, 145, 145][i]} s={24}>{t}</Tx>)}</Svg>;
      case 'dentro': return <Svg w={320} h={200} rot="Conjunto A dentro do conjunto B"><ellipse cx="160" cy="105" rx="146" ry="88" fill="#e3f1fa" stroke={AZ} strokeWidth="4" /><ellipse cx="130" cy="112" rx="82" ry="52" fill="#fff2c4" stroke={CO} strokeWidth="4" /><Tx x={36} y={34} s={20} c="#1f5f8a">{v.fora}</Tx><Tx x={130} y={84} s={18} c="#b93823">{v.dentro}</Tx>{v.di.map((t, i) => <Tx key={t} x={92 + i * 38} y={126} s={21}>{t}</Tx>)}{v.fi.map((t, i) => <Tx key={t} x={258} y={88 + i * 44} s={21}>{t}</Tx>)}</Svg>;
      case 'reta': return <Reta {...v} />;
      case 'moradas': return <Moradas />;
      case 'tab': return <div className="rolavel"><table className="tab"><thead><tr>{v.cab.map((c, i) => <th key={i}><T>{c}</T></th>)}</tr></thead><tbody>{v.lin.map((l, i) => <tr key={i}>{l.map((c, j) => <td key={j}><T>{c}</T></td>)}</tr>)}</tbody></table></div>;
      case 'fichas': return <div className="fichas">{Array.from({ length: Math.max(v.p, v.n) }, (_, i) => <span key={i} className={i < v.p && i < v.n ? 'par' : ''}>{i < v.p && <b className="fp">+1</b>}{i < v.n && <b className="fn">−1</b>}</span>)}</div>;
      case 'fator': return <table className="fator"><tbody>{v.n.map((n, i) => <tr key={i}><td>{n}</td><td>{v.f[i] ?? ''}</td></tr>)}</tbody></table>;
      case 'pos': return <Posicional {...v} />;
      case 'pizza': return <div className="linha">{v.l.map(([n, d], i) => <figure key={i}><Pizza d={d} sel={Array.from({ length: n }, (_, k) => k)} tam={v.l.length > 1 ? 118 : 170} />{!v.t && v.l.length > 1 && <figcaption><T>{`{${n}/${d}}`}</T></figcaption>}</figure>)}</div>;
      case 'barra': return <div className="barras">{v.l.map(([n, d], i) => <div key={i}><T>{`{${n}/${d}}`}</T><Barra n={n} d={d} cor={[AM, '#9ccbe8', '#8fd3b0'][i % 3]} /></div>)}</div>;
      case 'areaf': return <AreaF {...v} s={{ l: v.a, c: v.c }} />;
      case 'caixas': return <div className="linha caixas">{Array.from({ length: v.n }, (_, i) => <span key={i} className="cx">x</span>)}<span>+</span>{Array.from({ length: v.s }, (_, i) => <span key={i} className="un">1</span>)}</div>;
      case 'rotulo': return <div className="rotulo">{v.p.map(([a, b], i) => <span key={i}><b><T>{a}</T></b>{b && <small>{b}</small>}</span>)}</div>;
      case 'telhas': return <Telhas {...v} letras />;
      case 'balanca': return <Balanca {...v} />;
      case 'fig': return <Figura {...v} />;
      case 'grade': return <Grade {...v} />;
      case 'arvore': return <Arvore {...v} />;
      case 'ponte': return <div className="ponte"><div><b><T>{`${v.b}^${v.x} = ${v.N}`}</T></b><small>A potência pergunta: quanto dá?</small></div><div><b><T>{`log_${v.b} ${v.N} = ${v.x}`}</T></b><small>O logaritmo pergunta: qual é o expoente?</small></div></div>;
      case 'regua': return <Regua />;
    }
  })();
  return <div className="visual">{corpo}{v.t && <p className="legenda"><T>{v.t}</T></p>}</div>;
}
export function AreaF({ b, d, s, tocar }) {
  return <Svg w={d * 56 + 8} h={b * 50 + 8} max={d * 66} rot={`Retângulo com ${d} colunas e ${b} linhas; ${s.c} colunas e ${s.l} linhas pintadas`}>{Array.from({ length: b * d }, (_, i) => { const c = i % d, l = Math.floor(i / d), A = c < s.c, B = l < s.l; return <rect key={i} x={4 + c * 56} y={4 + l * 50} width="56" height="50" fill={A && B ? '#5bb585' : A ? '#ffe08a' : B ? '#a9d3ec' : '#fff'} stroke={TI} strokeWidth="2" />; })}</Svg>;
}
