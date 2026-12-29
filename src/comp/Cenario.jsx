/* Cenários em camadas de "papel recortado". Cada mundo tem paleta e elementos próprios. */
import { memo } from 'react';
export const CORES = {
  0: { ceu: ['#6fc7e8', '#fdeeb5'], c: ['#9fd08a', '#63ad68', '#33805a'], acento: '#e0533d', escura: '#1d5a49' },
  1: { ceu: ['#86cdec', '#fff0b8'], c: ['#a5d487', '#70b765', '#458f50'], acento: '#d2452f', escura: '#2a6a3f' },
  2: { ceu: ['#18214a', '#4b58a3'], c: ['#58b4b8', '#33858f', '#205a6b'], acento: '#c96a12', escura: '#153f4e' },
  3: { ceu: ['#7fdbe6', '#fef2c0'], c: ['#35b0bf', '#1f8ea1', '#f4d186'], acento: '#cf4a1e', escura: '#14586a' },
  4: { ceu: ['#bfe3c0', '#f1f5c4'], c: ['#86bb7a', '#4b8d5b', '#285f46'], acento: '#a85b0c', escura: '#1c4635' },
  5: { ceu: ['#ffb98a', '#ffeec9'], c: ['#d98a86', '#a75f80', '#6b8f63'], acento: '#1f6ea3', escura: '#4b2f5c' },
  6: { ceu: ['#a9d8ee', '#f6f3d0'], c: ['#e6bf4f', '#8dbb4f', '#4f8a55'], acento: '#8a3f8f', escura: '#5b2a60' },
  7: { ceu: ['#231046', '#8a4596'], c: ['#5a3f9e', '#23908a', '#125f61'], acento: '#6b3fa8', escura: '#2a1650' },
};
const Camada = ({ d, c }) => <g><path d={d} fill="#0c1b30" opacity=".13" transform="translate(0 -9)" /><path d={d} fill={c} /></g>;
const Nuvem = ({ x, y, s = 1, c = '#fff', cl = 'deriva' }) => <g className={cl}><path transform={`translate(${x} ${y}) scale(${s})`} d="M0 40 q-26 0 -24 -20 q4 -18 24 -14 q8 -24 36 -18 q22 4 24 22 q26 -4 28 14 q0 16 -22 16z" fill={c} opacity=".92" /></g>;
const Num = ({ x, y, t, s = 40, c, r = 0 }) => <text x={x} y={y} fontSize={s} fontWeight="900" fill={c} textAnchor="middle" transform={`rotate(${r} ${x} ${y})`} fontFamily="Grandstander">{t}</text>;
const Arvore = ({ x, y, s = 1, c1, c2, t }) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-9 0 L-6 -70 H6 L9 0z" fill="#6b4329" /><path d="M0 -210 L58 -110 H34 L72 -46 H-72 L-34 -110 H-58z" fill={c1} /><path d="M0 -210 L58 -110 H34 L72 -46 H0z" fill={c2} />{t && <Num x={0} y={-80} t={t} s={34} c="#fff" />}</g>;
const Palmeira = ({ x, y, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-8 0 Q14 -70 4 -150 L16 -150 Q30 -70 12 0z" fill="#a8703d" /><g className="folhas">{[-70, -25, 20, 70, 130, 200].map((r) => <path key={r} d="M0 0 Q34 -30 84 -4 Q40 -8 0 8z" transform={`translate(10 -150) rotate(${r - 40})`} fill={r % 20 ? '#2e9e6b' : '#237f56'} />)}</g></g>;
const estrelas = Array.from({ length: 46 }, (_, i) => [(i * 197) % 1200, (i * 83) % 380, 1 + (i % 3)]);

const DESENHO = {
  0: (c) => (<><circle cx="940" cy="150" r="64" fill="#ffc93c" /><Nuvem x={160} y={110} /><Nuvem x={620} y={70} s={0.7} /><Nuvem x={980} y={210} s={0.8} />
    <Camada c={c[0]} d="M0 470 Q180 370 380 450 T780 420 T1200 440 V700 H0z" /><g transform="translate(560 425)"><path d="M0 0 V-90 h30 v20 h20 v-20 h30 v20 h20 v-20 h30 V0z" fill="#e9efe6" /><path d="M-6 -90 L15 -140 L36 -90z M94 -90 L115 -140 L136 -90z" fill="#e0533d" /><path d="M52 0 v-26 a13 13 0 0 1 26 0 V0z" fill="#1d3353" /></g>
    <Camada c={c[1]} d="M0 560 Q260 440 520 540 T1200 510 V700 H0z" /><Arvore x={90} y={560} s={0.7} c1="#4b9a5b" c2="#3a8350" /><Arvore x={1090} y={540} s={0.9} c1="#4b9a5b" c2="#3a8350" /><Camada c={c[2]} d="M0 640 Q300 560 640 620 T1200 600 V700 H0z" /></>),
  1: (c) => (<><circle cx="180" cy="130" r="56" fill="#ffc93c" /><Nuvem x={420} y={90} /><Nuvem x={900} y={130} s={0.8} />
    <Camada c={c[0]} d="M0 450 Q220 350 460 430 T900 390 T1200 430 V700 H0z" />
    <g transform="translate(820 410)"><path d="M0 0 V-150 h34 v24 h22 v-24 h34 v24 h22 v-24 h34 v24 h22 v-24 h34 V0z" fill="#f3e3c0" /><path d="M-12 0 V-190 h52 V0z M162 0 V-190 h52 V0z" fill="#e6cf9f" /><path d="M-22 -190 L14 -262 L50 -190z M152 -190 L188 -262 L224 -190z" fill="#d2452f" /><path d="M72 0 v-52 a29 29 0 0 1 58 0 V0z" fill="#6b4329" /><Num x={14} y={-120} t="1" c="#d2452f" /><Num x={188} y={-120} t="2" c="#d2452f" /><Num x={101} y={-84} t="0" c="#d2452f" s={46} /></g>
    <Camada c={c[1]} d="M0 560 Q240 440 560 530 T1200 500 V700 H0z" />{[['−2', 80, 530], ['3', 270, 500], ['π', 460, 526], ['½', 650, 545]].map(([t, x, y]) => <g key={t}><path d={`M${x} ${y} v-46`} stroke="#6b4329" strokeWidth="8" /><rect x={x - 34} y={y - 90} width="68" height="46" rx="8" fill="#fff8e6" /><Num x={x} y={y - 56} t={t} s={30} c="#2a6a3f" /></g>)}<Camada c={c[2]} d="M0 650 Q340 560 700 630 T1200 610 V700 H0z" /></>),
  2: (c) => (<>{estrelas.map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill="#fff" className={i % 5 ? '' : 'pisca'} opacity=".8" />)}
    <g transform="translate(960 150)"><circle r="78" fill="#ff9f43" /><path d="M-66 -40 Q0 -10 66 -40 M-76 10 Q0 40 76 10" stroke="#e67d22" strokeWidth="12" fill="none" /><ellipse rx="130" ry="26" fill="none" stroke="#ffd970" strokeWidth="11" transform="rotate(-16)" strokeDasharray="250 600" strokeDashoffset="-10" /></g>
    <circle cx="180" cy="120" r="34" fill="#d9e4f7" /><circle cx="170" cy="112" r="8" fill="#b5c5e3" /><circle cx="192" cy="130" r="5" fill="#b5c5e3" />
    <g className="flutua" transform="translate(560 130)"><path d="M0 -60 Q30 -20 24 40 H-24 Q-30 -20 0 -60z" fill="#eef4f8" /><circle cy="-8" r="11" fill="#33858f" /><path d="M-24 18 L-46 50 L-22 42z M24 18 L46 50 L22 42z" fill="#f25f4c" /><path d="M-12 42 L0 82 L12 42z" fill="#ffc93c" /></g>
    <Camada c={c[0]} d="M0 470 Q300 370 620 440 T1200 420 V700 H0z" />{[[140, 440, 1], [430, 420, 0.8], [1000, 425, 1.1]].map(([x, y, s]) => <g key={x} transform={`translate(${x} ${y}) scale(${s})`}><path d="M-70 0 a70 70 0 0 1 140 0z" fill="#d9f4f3" opacity=".85" /><path d="M-70 0 h140 v16 h-140z" fill="#205a6b" />{[-34, 0, 34].map((k) => <g key={k}><path d={`M${k} -4 v-46`} stroke="#205a6b" strokeWidth="4" /><circle cx={k} cy="-14" r="8" fill="#ff9f43" /><circle cx={k} cy="-32" r="8" fill="#ffc93c" /></g>)}</g>)}
    <Camada c={c[1]} d="M0 570 Q220 480 520 550 T1200 520 V700 H0z" /><ellipse cx="260" cy="590" rx="52" ry="13" fill="#205a6b" opacity=".5" /><ellipse cx="820" cy="585" rx="70" ry="15" fill="#205a6b" opacity=".5" /><Camada c={c[2]} d="M0 655 Q380 590 760 640 T1200 620 V700 H0z" /></>),
  3: (c) => (<><g transform="translate(200 140)"><circle r="66" fill="#ffc93c" />{[0, 45, 90, 135].map((r) => <path key={r} d="M-66 0 H66" stroke="#f0a92a" strokeWidth="5" transform={`rotate(${r})`} />)}</g><Nuvem x={560} y={80} /><Nuvem x={960} y={140} s={0.7} />
    <path d="M0 400 H1200 V700 H0z" fill={c[0]} /><path d="M560 402 Q720 300 900 402z" fill="#5fae72" /><path d="M700 402 Q820 330 980 402z" fill="#418f5c" />
    <g className="flutua" transform="translate(330 400)"><path d="M-80 0 H80 L56 40 H-56z" fill="#8a4f2c" /><path d="M0 0 V-130" stroke="#6b3a1e" strokeWidth="8" /><path d="M6 -124 Q86 -80 6 -16z" fill="#fff8ea" /><path d="M-6 -106 Q-60 -70 -6 -16z" fill="#ef6a3a" /></g>
    <path d="M0 470 q50 -18 100 0 t100 0 t100 0 t100 0 t100 0 t100 0 t100 0 t100 0 t100 0 t100 0 t100 0 t100 0 V700 H0z" fill={c[1]} /><Camada c={c[2]} d="M0 590 Q260 500 620 560 T1200 520 V700 H0z" /><Palmeira x={110} y={570} s={1.15} /><Palmeira x={1080} y={545} s={1.3} /><path d="M0 660 Q400 600 800 650 T1200 640 V700 H0z" fill="#e6b96a" /></>),
  4: (c) => (<><circle cx="900" cy="130" r="50" fill="#fff6c9" /><Camada c={c[0]} d="M0 400 Q200 340 420 380 T880 360 T1200 390 V700 H0z" />{[60, 190, 330, 480, 640, 790, 930, 1070, 1170].map((x, i) => <Arvore key={x} x={x} y={430 + (i % 3) * 14} s={0.9 + (i % 3) * 0.12} c1="#6aa869" c2="#5b9a5e" />)}
    <Camada c={c[1]} d="M0 530 Q260 450 560 510 T1200 480 V700 H0z" />{[[120, 'x'], [360, ''], [600, 'y'], [860, ''], [1100, 'a']].map(([x, t], i) => <Arvore key={x} x={x} y={565 + (i % 2) * 16} s={1.25} c1="#3b7a50" c2="#2f6a45" t={t} />)}
    <Camada c={c[2]} d="M0 640 Q320 560 680 620 T1200 590 V700 H0z" />{[[240, 640], [745, 640], [960, 630]].map(([x, y]) => <g key={x}><path d={`M${x - 9} ${y} v-26 h18 v26z`} fill="#fff1d6" /><path d={`M${x - 32} ${y - 24} a32 26 0 0 1 64 0z`} fill="#e0533d" /><circle cx={x - 12} cy={y - 34} r="5" fill="#fff" /><circle cx={x + 10} cy={y - 38} r="4" fill="#fff" /></g>)}</>),
  5: (c) => (<><circle cx="600" cy="300" r="110" fill="#ffdf94" /><Nuvem x={140} y={110} c="#fff3e0" /><Nuvem x={900} y={90} s={0.8} c="#fff3e0" />
    <path d="M0 420 V300 h90 v-60 h80 v90 h60 v-120 h70 v100 h90 v-50 h100 v90 h70 v-150 h80 v110 h90 v-70 h90 v120 h70 v-170 h90 v110 h100 v-40 h70 V460 H0z" fill={c[0]} />
    <path d="M0 500 V380 h120 v-70 h100 v110 h90 v-60 h120 v70 h110 v-130 h100 v120 h130 v-60 h110 v70 h100 v-100 h110 v80 h110 V540 H0z" fill={c[1]} />{Array.from({ length: 60 }, (_, i) => [20 + (i % 20) * 60, 400 + Math.floor(i / 20) * 34]).filter((_, i) => i % 7 !== 3).map(([x, y], i) => <rect key={i} x={x} y={y} width="16" height="18" rx="2" fill={i % 4 ? '#ffd27a' : '#87506f'} />)}
    <Camada c={c[2]} d="M0 540 H1200 V700 H0z" />{Array.from({ length: 30 }, (_, i) => <path key={i} d={`M${i * 41} 566 v-40 l9 -11 l9 11 v40z`} fill="#fff" />)}<path d="M0 534 h1200 v8 H0z M0 552 h1200 v7 H0z" fill="#f2ede4" /><path d="M0 625 H1200 V700 H0z" fill="#57486b" /><path d="M20 662 H1200" stroke="#ffd27a" strokeWidth="7" strokeDasharray="50 36" /></>),
  6: (c) => (<><circle cx="170" cy="120" r="50" fill="#ffc93c" /><Nuvem x={420} y={80} /><Nuvem x={820} y={130} s={0.8} /><Camada c="#7fb58a" d="M0 390 Q300 300 640 370 T1200 340 V700 H0z" />
    <g transform="translate(930 350)"><path d="M-34 20 L-20 -110 H20 L34 20z" fill="#fff4e0" /><path d="M-26 -108 Q0 -150 26 -108z" fill="#c7703e" /><g className="gira" style={{ transformOrigin: '0px -104px' }}>{[0, 90, 180, 270].map((r) => <path key={r} d="M-4 -104 L-14 -196 H14 L4 -104z" fill="#8a3f8f" opacity=".9" transform={`rotate(${r} 0 -104)`} />)}</g></g>
    {Array.from({ length: 24 }, (_, i) => { const col = i % 8, l = Math.floor(i / 8), y0 = 400 + l * 72 + l * l * 12, y1 = 400 + (l + 1) * 72 + (l + 1) ** 2 * 12, f = (y) => (y - 200) / 200; const X = (k, y) => 600 + (k - 4) * 150 * f(y); return <path key={i} d={`M${X(col, y0)} ${y0} H${X(col + 1, y0)} L${X(col + 1, y1)} ${y1} H${X(col, y1)}z`} fill={['#e6bf4f', '#8dbb4f', '#c7703e', '#5f9a5a', '#f0d98a'][(i * 3 + l * 2) % 5]} stroke="#fff4e0" strokeWidth="3" strokeDasharray="10 7" />; })}</>),
  7: (c) => (<>{estrelas.map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill="#ffe9b0" className={i % 4 ? '' : 'pisca'} opacity=".85" />)}
    <path d="M980 170 a14 14 0 0 1 28 0 a34 34 0 0 1 -68 0 a58 58 0 0 1 116 0 a88 88 0 0 1 -176 0" fill="none" stroke="#ffb52e" strokeWidth="13" strokeLinecap="round" /><circle cx="210" cy="140" r="52" fill="#f7c6e4" /><circle cx="228" cy="128" r="46" fill="#5b3390" opacity=".55" />
    <Camada c={c[0]} d="M0 450 L140 330 L260 430 L420 290 L560 430 L720 340 L860 440 L1010 320 L1200 450 V700 H0z" />
    {[[150, 560, 1], [1040, 550, 1.15], [620, 540, 0.75]].map(([x, y, s]) => <g key={x} transform={`translate(${x} ${y}) scale(${s})`} stroke="#2fbf9f" strokeLinecap="round" fill="none"><path d="M0 0 V-90" strokeWidth="16" /><path d="M0 -86 L-50 -140 M0 -86 L50 -140" strokeWidth="11" /><path d="M-50 -140 l-26 -44 M-50 -140 l18 -48 M50 -140 l-18 -48 M50 -140 l26 -44" strokeWidth="7" />{[[-76, -186], [-32, -190], [32, -190], [76, -186]].map(([a, b]) => <circle key={a} cx={a} cy={b} r="15" fill="#ffb52e" stroke="none" />)}</g>)}
    <Camada c={c[1]} d="M0 570 Q280 480 600 550 T1200 520 V700 H0z" /><Camada c={c[2]} d="M0 650 Q340 580 720 635 T1200 610 V700 H0z" />{[[320, 640], [840, 632]].map(([x, y]) => <path key={x} d={`M${x} ${y} l-22 -50 l22 -34 l22 34z M${x + 30} ${y} l-12 -30 l12 -20 l12 20z`} fill="#c9a4f2" />)}</>),
};
export default memo(function Cenario({ id = 0, cinza }) {
  const p = CORES[id];
  return (
    <svg className={`cenario ${cinza ? 'cinza' : ''}`} viewBox="0 0 1200 700" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <defs><linearGradient id={`ceu${id}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={p.ceu[0]} /><stop offset=".75" stopColor={p.ceu[1]} /></linearGradient></defs>
      <rect width="1200" height="700" fill={`url(#ceu${id})`} />{DESENHO[id](p.c)}
    </svg>
  );
});
/* Emblemas do mapa */
const EMB = {
  1: <><path d="M34 62 V34 h10 v7 h7 v-7 h10 v7 h7 v-7 h10 V62z" fill="#f3e3c0" /><path d="M30 34 l9 -16 l9 16z M64 34 l9 -16 l9 16z" fill="#d2452f" /><path d="M50 62 v-9 a6 6 0 0 1 12 0 v9z" fill="#6b4329" /></>,
  2: <><circle cx="56" cy="38" r="21" fill="#ff9f43" /><path d="M37 31 q19 9 38 0 M36 44 q20 9 40 0" stroke="#e67d22" strokeWidth="4" fill="none" /><ellipse cx="56" cy="38" rx="35" ry="7" fill="none" stroke="#ffd970" strokeWidth="4" transform="rotate(-14 56 38)" strokeDasharray="70 200" strokeDashoffset="-3" /></>,
  3: <><path d="M56 66 L30 22 Q56 8 82 22z" fill="#ffd25e" /><path d="M27 23 Q56 4 85 23 L82 29 Q56 13 30 29z" fill="#c97a35" /><circle cx="50" cy="34" r="4" fill="#d9472f" /><circle cx="62" cy="40" r="4" fill="#d9472f" /><circle cx="55" cy="51" r="3.500" fill="#d9472f" /></>,
  4: <><path d="M36 64 v-10 h5 v10z M71 64 v-10 h5 v10z M53 66 v-12 h6 v12z" fill="#6b4329" /><path d="M38 20 l14 36 h-28z M74 20 l14 36 h-28z" fill="#4b8d5b" /><path d="M56 8 l18 48 h-36z" fill="#285f46" /></>,
  5: <><path d="M30 64 V34 h16 v30z M66 64 V28 h17 v36z" fill="#a75f80" /><path d="M46 64 V14 h20 v50z" fill="#d98a86" /><path d="M50 20h5v6h-5z M58 20h5v6h-5z M50 32h5v6h-5z M58 32h5v6h-5z M50 44h5v6h-5z M34 40h4v5h-4z M71 35h4v5h-4z M71 47h4v5h-4z" fill="#ffe2a0" /></>,
  6: <>{['#e6bf4f', '#8dbb4f', '#c7703e', '#5f9a5a', '#f0d98a', '#8a3f8f', '#8dbb4f', '#c7703e', '#e6bf4f'].map((c, i) => <rect key={i} x={33 + (i % 3) * 16} y={18 + Math.floor(i / 3) * 16} width="15" height="15" rx="2" fill={c} />)}</>,
  7: <><path d="M54 40 a5 5 0 0 1 10 0 a11 11 0 0 1 -22 0 a18 18 0 0 1 36 0 a25 25 0 0 1 -44 16" fill="none" stroke="#ffb52e" strokeWidth="6" strokeLinecap="round" /></>,
};
export const Emblema = memo(({ id }) => (
  <svg viewBox="0 0 112 92" aria-hidden="true" className="emblema"><path d="M8 62 Q56 48 104 62 Q100 88 56 90 Q12 88 8 62z" fill="#0c1b30" opacity=".22" transform="translate(0 3)" /><path d="M8 60 Q56 46 104 60 Q98 82 56 86 Q14 82 8 60z" fill={CORES[id].c[2]} /><path d="M8 60 Q56 46 104 60 Q56 74 8 60z" fill={CORES[id].c[0]} />{EMB[id]}</svg>
));
export const Medalha = ({ id, apagada }) => (
  <svg viewBox="0 0 100 124" className="medalha" aria-hidden="true" style={apagada ? { filter: 'grayscale(1)', opacity: 0.4 } : undefined}><path d="M26 0 h20 l10 40 h-22z" fill="#d2452f" /><path d="M74 0 h-20 l-10 40 h22z" fill="#2f7fb5" /><circle cx="50" cy="76" r="44" fill="#d9981d" /><circle cx="50" cy="74" r="42" fill="#ffc93c" /><circle cx="50" cy="74" r="33" fill="#fff3c9" /><g transform="translate(8 44) scale(.75)">{EMB[id]}</g></svg>
);
