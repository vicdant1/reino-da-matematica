import { useEffect, useState } from 'react';
import { MUNDOS, etapasDe } from '../dados/mundos.js';
import { Emblema } from '../comp/Cenario.jsx';
import Personagem from '../comp/Personagem.jsx';
import { Estrelas, Ic, ir } from '../comp/ui.jsx';
import { musica, som } from '../nucleo/audio.js';
import { NOME_SITUACAO, concluidos, feita, mundoAtual, resumo, situacao, useJogo } from '../nucleo/progresso.js';
const DEITADO = [[10, 74], [24, 40], [38, 76], [52, 42], [66, 76], [79, 44], [91, 74], [91, 19]];
const EMPE = [[26, 9], [72, 20], [27, 31.500], [72, 43], [27, 54.500], [72, 66], [27, 77.500], [70, 91]];
const curva = (p) => p.reduce((d, [x, y], i) => { if (!i) return `M${x} ${y}`; const [a, b] = p[i - 1]; return `${d} C${(a + x) / 2} ${b} ${(a + x) / 2} ${y} ${x} ${y}`; }, '');
export default function Mapa() {
  const s = useJogo(); const [v, setV] = useState(innerWidth < 760); const [aviso, setAviso] = useState('');
  useEffect(() => { musica(0); const f = () => setV(innerWidth < 760); addEventListener('resize', f); return () => removeEventListener('resize', f); }, []);
  const P = v ? EMPE : DEITADO, at = mundoAtual(s), livre = !at, r = resumo(s);
  const [hx, hy] = P[at ? at.id - 1 : 7];
  return (
    <main className={`mapa ${v ? 'empe' : ''}`}>
      <div className="mapa-topo"><h1>Reino da Matemática</h1><p>{livre ? 'As sete Páginas estão reunidas. O Grande Desafio espera por você!' : `Próxima parada: ${at.nome}. Sua aventura está ${r.pct}% concluída!`}</p></div>
      <div className="carta">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d={curva(P)} fill="none" stroke="#0f4f5e" strokeWidth="9" vectorEffect="non-scaling-stroke" strokeLinecap="round" opacity=".35" /><path d={curva(P)} fill="none" stroke="#fff3c9" strokeWidth="5" strokeDasharray="1 15" vectorEffect="non-scaling-stroke" strokeLinecap="round" /></svg>
        {MUNDOS.map((m, i) => { const st = situacao(s, m.id), n = etapasDe(m), f = n.filter((e) => feita(s, m.id, e.k)).length; return (
          <button type="button" key={m.id} className={`ilha ${st}`} style={{ left: P[i][0] + '%', top: P[i][1] + '%' }} aria-label={`Mundo ${m.id}, ${m.nome}: ${NOME_SITUACAO[st]}`}
            onClick={() => { if (st === 'bloqueado') { som('errado'); setAviso(`Para abrir ${m.nome}, conclua antes ${MUNDOS[i - 1].nome}.`); } else { som('abrir'); ir('mundo/' + m.id); } }}>
            <span className="ilha-img"><Emblema id={m.id} />{st === 'bloqueado' && <Ic n="cadeado" />}</span><b>{m.nome}</b>
            <small className="selo">{st === 'andamento' ? `Em andamento, ${f} de ${n.length}` : NOME_SITUACAO[st]}</small>{concluidos(s).includes(m) && <Estrelas n={s.estrelas[m.id] || 1} />}
          </button>); })}
        <button type="button" className={`ilha castelo ${livre ? 'disponivel' : 'bloqueado'}`} style={{ left: P[7][0] + '%', top: P[7][1] + '%' }} onClick={() => { if (livre) { som('abrir'); ir('prova'); } else { som('errado'); setAviso('A Prova Final abre quando os sete mundos estiverem concluídos.'); } }}>
          <span className="ilha-img trof"><Ic n={livre ? 'trofeu' : 'cadeado'} /></span><b>O Grande Desafio</b><small className="selo">{s.prova.resultados.length ? 'Já realizado' : livre ? 'Disponível' : 'Bloqueado'}</small></button>
        <div className="heroi-mapa" style={{ left: hx + '%', top: hy + '%' }}><Personagem id="heroi" capa={s.capa} /></div>
      </div>
      <p className="mapa-aviso" role="status">{aviso}</p>
    </main>
  );
}
