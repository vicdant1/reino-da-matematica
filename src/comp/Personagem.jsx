const I = '#1d3353';
function Rosto({ x = 60, y = 62, d = 13, h, cor = I, e = 1 }) {
  const boca = { feliz: `M${x - 9} ${y + 13} q9 10 18 0 z`, triste: `M${x - 7} ${y + 19} q7 -8 14 0`, uau: `M${x - 5} ${y + 16} a5 6 0 1 0 10 0 a5 6 0 1 0 -10 0 z`, pensa: `M${x - 6} ${y + 16} h11` }[h];
  return (
    <g>
      <g className="olhos">
        {[-d, d].map((k) => <g key={k}><ellipse cx={x + k} cy={y} rx={6.5 * e} ry={8 * e} fill="#fff" /><circle cx={x + k + (h === 'pensa' ? 2 : 0)} cy={y + (h === 'pensa' ? -2 : 1)} r={3.8 * e} fill={cor} /><circle cx={x + k + 1.5} cy={y - 1} r={1.2} fill="#fff" /></g>)}
      </g>
      <path className="boca" d={boca} fill={h === 'feliz' || h === 'uau' ? cor : 'none'} stroke={cor} strokeWidth="2.6" strokeLinejoin="round" strokeLinecap="round" />
      <circle cx={x - d - 7} cy={y + 12} r="4" fill="#ff7a6b" opacity=".45" /><circle cx={x + d + 7} cy={y + 12} r="4" fill="#ff7a6b" opacity=".45" />
    </g>
  );
}
const perna = (x, c = I) => <path key={x} d={`M${x} 112 v16 h7`} stroke={c} strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round" />;
const Bracos = ({ c = I, y = 80, a = 20, b = 100 }) => <g stroke={c} strokeWidth="5" fill="none" strokeLinecap="round"><path className="braco" d={`M${a + 6} ${y} q-16 4 -14 -14`} /><path d={`M${b - 6} ${y} q14 6 12 18`} /></g>;

const CORPOS = {
  heroi: (h, capa) => (<g>
    <path className="capa" d="M44 74 Q20 104 26 126 Q60 134 94 126 Q100 104 76 74z" fill={capa} />
    {[48, 66].map((x) => perna(x))}
    <rect x="42" y="76" width="36" height="40" rx="12" fill="#2f7fb5" /><path d="M42 98h36" stroke={I} strokeWidth="4" /><rect x="55" y="93" width="10" height="10" rx="2" fill="#ffc93c" />
    <g stroke="#c98a5e" strokeWidth="7" strokeLinecap="round" fill="none"><path className="braco" d="M44 84 Q28 84 27 68" /><path d="M76 84 Q92 90 92 104" /></g>
    <circle cx="60" cy="48" r="29" fill="#d69a6c" /><path d="M31 47 Q28 14 60 14 Q92 14 89 47 Q84 32 72 31 Q58 38 44 32 Q34 36 31 47z" fill="#3a2418" /><path d="M54 16 q4 -12 14 -8 q-4 4 -2 10z" fill="#3a2418" />
    <Rosto y={50} d={11} h={h} /></g>),
  zero: (h) => (<g>{[46, 66].map((x) => perna(x))}<Bracos y={78} />
    <ellipse cx="60" cy="70" rx="40" ry="48" fill="#f6b72b" /><ellipse cx="60" cy="70" rx="29" ry="37" fill="#ffd970" /><path d="M36 30 l3 -22 l12 12 l9 -16 l9 16 l12 -12 l3 22 q-24 -9 -48 0z" fill="#e0533d" /><circle cx="60" cy="19" r="3.5" fill="#fff" /><circle cx="39" cy="10" r="3" fill="#ffd970" /><circle cx="81" cy="10" r="3" fill="#ffd970" /><Rosto h={h} y={62} /></g>),
  nino: (h) => (<g>{[48, 64].map((x) => perna(x))}<Bracos a={32} b={88} y={86} />
    <rect x="40" y="14" width="40" height="78" rx="20" fill="#dff2fb" /><circle cx="60" cy="90" r="27" fill="#4b9fe0" /><rect x="53" y="46" width="14" height="40" rx="7" fill="#4b9fe0" />{[24, 34, 44].map((y) => <path key={y} d={`M72 ${y}h8`} stroke={I} strokeWidth="2.5" />)}
    <path d="M38 40 q22 9 44 0 v10 q-22 9 -44 0z" fill="#e0533d" /><path d="M76 48 l12 14 l-10 3z" fill="#c23f2c" /><Rosto h={h} y={84} d={10} e={0.85} /></g>),
  abaco: (h) => (<g>{[44, 68].map((x) => perna(x))}<Bracos a={16} b={104} />
    <path d="M60 16 V4" stroke={I} strokeWidth="4" /><circle className="pisca" cx="60" cy="5" r="5" fill="#ff9f43" /><rect x="22" y="16" width="76" height="50" rx="14" fill="#5cc3c7" /><rect x="30" y="23" width="60" height="36" rx="10" fill="#d9f4f3" />
    <rect x="26" y="68" width="68" height="46" rx="8" fill="#2f7f8e" />{[79, 91, 103].map((y, i) => <g key={y}><path d={`M32 ${y}h56`} stroke="#d9f4f3" strokeWidth="2" />{[0, 1, 2, 3].map((k) => <circle key={k} cx={38 + k * 9 + (k > i ? 18 : 0)} cy={y} r="4.5" fill={['#ff9f43', '#ffc93c', '#f25f4c'][i]} />)}</g>)}<Rosto h={h} y={36} d={12} e={0.8} /></g>),
  dezena: (h) => (<g><path d="M20 30 Q-6 70 14 118 Q30 100 40 104 Q44 122 60 126 Q62 108 78 100z" fill="#ff9f43" opacity=".75" /><path d="M30 40 Q14 74 30 104 Q44 92 56 104z" fill="#ffd970" opacity=".9" />
    <path d="M66 14 l12 20 l24 2 l-15 19 l7 23 l-24 -8 l-22 12 l1 -25 l-18 -16 l24 -5z" fill="#ffc93c" stroke="#ffc93c" strokeWidth="9" strokeLinejoin="round" /><Rosto x={69} h={h} y={46} d={10} e={0.85} /></g>),
  fatia: (h) => (<g>{[52, 62].map((x) => perna(x))}<Bracos y={76} a={30} b={90} c="#b5652b" />
    <path d="M60 122 L18 36 Q60 14 102 36z" fill="#ffd25e" /><path d="M14 38 Q60 8 106 38 L101 48 Q60 24 19 48z" fill="#c97a35" />{[[44, 92, 0], [76, 82, 0], [59, 104, 0]].map(([x, y]) => <circle key={x} cx={x} cy={y - 8} r="6" fill="#d9472f" />)}
    <path d="M24 34 Q60 -14 96 34 Q60 12 24 34z" fill={I} /><path d="M60 8 l3 6 6 1 -4 4 1 6 -6 -3 -6 3 1 -6 -4 -4 6 -1z" fill="#fff" /><Rosto h={h} y={52} d={13} /></g>),
  coco: (h) => (<g>{[46, 66].map((x) => perna(x))}<Bracos y={90} a={18} b={102} /><path d="M14 62 a46 46 0 0 0 92 0z" fill="#7a4a2b" /><ellipse cx="60" cy="62" rx="46" ry="13" fill="#fff8ea" /><ellipse cx="60" cy="62" rx="36" ry="8" fill="#e4f3ea" /><path d="M78 60 L92 24" stroke="#f25f4c" strokeWidth="5" strokeLinecap="round" /><path d="M66 34 a26 14 0 0 1 48 -10z" fill="#ffc93c" /><Rosto h={h} y={82} d={12} cor="#2b1a10" e={0.9} /></g>),
  coruja: (h) => (<g><path d="M44 118 v10 M52 118 v10 M68 118 v10 M76 118 v10" stroke="#e8a13c" strokeWidth="5" strokeLinecap="round" /><path d="M24 24 L40 34 Q60 26 80 34 L96 24 Q104 60 96 92 Q84 122 60 122 Q36 122 24 92 Q16 60 24 24z" fill="#8a5a3c" /><path d="M38 78 Q60 66 82 78 Q80 114 60 114 Q40 114 38 78z" fill="#e9cfa0" /><path d="M48 86 l24 18 M72 86 l-24 18" stroke="#8a5a3c" strokeWidth="5" strokeLinecap="round" /><path className="braco" d="M24 60 Q4 84 22 106 Q34 92 32 66z" fill="#6d4429" /><path d="M96 60 Q116 84 98 106 Q86 92 88 66z" fill="#6d4429" />
    <circle cx="45" cy="52" r="17" fill="#e9cfa0" /><circle cx="75" cy="52" r="17" fill="#e9cfa0" /><g className="olhos">{[45, 75].map((x) => <g key={x}><circle cx={x} cy="52" r="11" fill="#fff" /><circle cx={x + (h === 'pensa' ? 2 : 0)} cy={h === 'pensa' ? 49 : 53} r="6" fill={I} /><circle cx={x + 2} cy="50" r="2" fill="#fff" /></g>)}</g><path className="boca" d="M54 62 h12 l-6 11z" fill="#e8a13c" /></g>),
  caixa: (h) => (<g>{[44, 68].map((x) => perna(x))}<Bracos y={86} a={16} b={104} /><path d="M20 50 h80 v62 h-80z" fill="#c98b4a" /><path d="M20 50 h80 v12 h-80z" fill="#a86f35" /><path className="tampa" d="M12 38 L58 26 L108 38 L62 52z" fill="#dba667" /><text x="60" y="24" textAnchor="middle" fontSize="26" fontWeight="900" fill="#d98324" className="flutua">?</text><Rosto h={h} y={78} /></g>),
  trena: (h) => (<g><path d="M8 126 Q10 106 40 108 H92 Q100 106 98 74 h14 Q118 122 98 126z" fill="#f0a987" /><circle cx="52" cy="78" r="38" fill="#2f7fb5" /><circle cx="52" cy="78" r="29" fill="#ffc93c" /><path d="M52 78 a6 6 0 0 1 12 0 a14 14 0 0 1 -28 0 a21 21 0 0 1 42 0" fill="none" stroke={I} strokeWidth="4" strokeLinecap="round" />{Array.from({ length: 14 }, (_, i) => <path key={i} d="M52 49 v7" stroke={I} strokeWidth="2" transform={`rotate(${i * 25.7} 52 78)`} />)}<path d="M96 56 L90 30 M108 56 L114 30" stroke="#f0a987" strokeWidth="5" strokeLinecap="round" /><circle cx="103" cy="68" r="17" fill="#f0a987" /><Rosto x={103} h={h} y={64} d={7} e={0.75} /></g>),
  cerca: (h) => (<g>{[24, 47, 70].map((x) => <path key={x} d={`M${x} 40 l11.500 -16 l11.500 16 v86 h-23z`} fill="#fff" stroke="#cfd9e2" strokeWidth="2" />)}<path d="M14 58 h92 v11 h-92z M14 102 h92 v11 h-92z" fill="#e58a6b" /><Rosto h={h} y={80} d={13} /></g>),
  cavaleiro: (h) => (<g>{[42, 70].map((x) => perna(x))}<Bracos a={16} b={104} y={84} /><rect x="22" y="34" width="76" height="80" rx="6" fill="#9fb4c4" /><rect x="30" y="46" width="60" height="38" rx="5" fill="#f3d3ae" /><path d="M22 34 h76 v14 h-76z" fill="#6f889c" /><path d="M60 34 V18 Q80 -2 90 14 Q78 14 74 28 Q68 34 60 34z" fill="#8a3f8f" /><path d="M46 92 h28 v20 h-28z" fill="#8a3f8f" /><path d="M46 102 h28 M60 92 v20" stroke="#ffc93c" strokeWidth="3" /><Rosto h={h} y={62} d={13} e={0.9} /></g>),
  telha: (h) => (<g>{[48, 64].map((x) => perna(x))}<Bracos a={26} b={94} y={92} /><path d="M60 16 L104 112 H16z" fill="#c7703e" stroke="#c7703e" strokeWidth="8" strokeLinejoin="round" /><path d="M28 98 h64 M36 112 l-5 -14 M52 112 v-14 M68 112 v-14 M84 112 l5 -14" stroke="#ffd970" strokeWidth="3" strokeDasharray="5 4" /><path d="M46 30 Q60 2 74 30z" fill="#5f9a5a" /><circle cx="60" cy="10" r="5" fill="#ffd970" /><Rosto h={h} y={66} d={11} e={0.85} /></g>),
  loga: (h) => (<g><path d="M28 124 Q34 84 60 84 Q86 84 92 124z" fill="#6b4bb0" /><path d="M40 104 q20 10 40 0" stroke="#ffb52e" strokeWidth="4" fill="none" /><path d="M46 26 Q38 4 24 12 q-6 8 3 10 q5 0 4 -5 M74 26 Q82 4 96 12 q6 8 -3 10 q-5 0 -4 -5" stroke="#2fbf9f" strokeWidth="5" fill="none" strokeLinecap="round" /><path d="M20 52 Q20 20 60 20 Q100 20 100 52 Q98 92 60 94 Q22 92 20 52z" fill="#5fdcbf" /><circle cx="60" cy="36" r="6" fill="#ffb52e" /><Rosto h={h} y={60} d={16} e={1.2} /></g>),
  broto: (h) => (<g><path d="M60 76 V36 M60 54 Q42 50 36 34 M60 46 Q78 42 84 26" stroke="#1d8f85" strokeWidth="6" fill="none" strokeLinecap="round" />{[[36, 30], [84, 22], [60, 24], [24, 42], [96, 38]].map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx="12" ry="8" transform={`rotate(${i * 40 - 60} ${x} ${y})`} fill={i % 2 ? '#2fbf9f' : '#8be8b9'} />)}<path d="M26 72 h68 l-9 46 q-25 10 -50 0z" fill="#ffb52e" /><path d="M20 66 h80 v13 h-80z" fill="#e8922a" /><Rosto h={h} y={92} d={12} e={0.9} /></g>),
  borrao: (h) => (<g><path className="gosma" d="M60 18 Q86 10 92 36 Q114 44 104 68 Q118 92 96 102 Q92 126 72 116 Q58 132 44 116 Q22 124 24 100 Q2 90 16 68 Q6 44 30 38 Q36 12 60 18z" fill="#2b2440" /><circle cx="106" cy="22" r="6" fill="#2b2440" /><circle cx="14" cy="26" r="4" fill="#2b2440" /><circle cx="110" cy="112" r="4.500" fill="#2b2440" /><path d="M34 44 q10 -12 22 -10" stroke="#6a5f8c" strokeWidth="5" fill="none" strokeLinecap="round" />
    <g className="olhos">{[46, 76].map((x) => <g key={x}><circle cx={x} cy="64" r="12" fill="#fff" /><circle cx={x + 1} cy={h === 'triste' ? 68 : 65} r="5.500" fill="#2b2440" /></g>)}</g><path className="boca" d={h === 'triste' ? 'M50 94 q11 -9 22 0' : 'M46 86 q15 16 30 0'} stroke="#fff" strokeWidth="4" fill="none" strokeLinecap="round" /></g>),
};
export default function Personagem({ id, humor = 'feliz', fala, capa = '#f25f4c', c = '', vira }) {
  return (
    <svg className={`pers ${fala ? 'falando' : ''} ${c}`} viewBox="-6 -8 134 146" aria-hidden="true" style={vira ? { transform: 'scaleX(-1)' } : undefined}>
      <ellipse cx="60" cy="130" rx="38" ry="5" fill="#0c1b30" opacity=".18" />
      <g className="corpo">{CORPOS[id](humor, capa)}</g>
    </svg>
  );
}
