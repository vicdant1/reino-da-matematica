import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import T from '../comp/Texto.jsx';
import Cenario, { CORES } from '../comp/Cenario.jsx';
import Personagem from '../comp/Personagem.jsx';
import { Ic, Ouvir, ir } from '../comp/ui.jsx';
import { etapasDe, mundo } from '../dados/mundos.js';
import { concluido, darInsignia, etapaLiberada, feita, ganharXP, mudar, obter, proximaEtapa, useJogo } from '../nucleo/progresso.js';
import { musica, som } from '../nucleo/audio.js';
const FALA = { entrada: 'Que bom que você chegou! Venha ouvir a nossa história.', desc: 'Primeiro, vamos descobrir o que é isso e para que serve.', licao: 'Próxima lição: **#**. Eu explico, você experimenta.', ex: 'Hora de ver problemas resolvidos passo a passo.', des: 'Você já aprendeu bastante. Vamos ao Desafio do Mundo?', rev: 'Falta só a revisão final para conquistar a medalha!' };
export default function Mundo({ id }) {
  const m = mundo(id), s = useJogo(), es = etapasDe(m), prox = proximaEtapa(s, id), cx = useRef(null), sel = useRef(null);
  const [w, setW] = useState(900); const [cur, setCur] = useState(null); const [foco, setFoco] = useState(prox?.k || es.at(-1).k);
  useEffect(() => { musica(id); }, [id]);
  useLayoutEffect(() => { const o = new ResizeObserver(([e]) => setW(e.contentRect.width)); o.observe(cx.current); return () => o.disconnect(); }, []);
  /* O caminho faz curvas de ida e volta conforme a largura da tela. */
  const col = Math.max(3, Math.min(w > 700 ? 6 : 4, Math.floor(w / 104))), lin = Math.ceil(es.length / col), alt = 124;
  const pos = es.map((_, i) => { const l = Math.floor(i / col), c = i % col, k = l % 2 ? col - 1 - c : c; return [((k + 0.5) / col) * w, 78 + l * alt + (k % 2 ? 14 : -10)]; });
  const d = pos.reduce((t, [x, y], i) => { if (!i) return `M${x} ${y}`; const [a, b] = pos[i - 1]; return Math.floor(i / col) !== Math.floor((i - 1) / col) ? `${t} C${a + (a > w / 2 ? 60 : -60)} ${b + 20} ${x + (a > w / 2 ? 60 : -60)} ${y - 20} ${x} ${y}` : `${t} Q${(a + x) / 2} ${(b + y) / 2 + 16} ${x} ${y}`; }, '');
  const ih = Math.max(0, es.findIndex((e) => e.k === foco));
  const abrir = (e) => { if (!etapaLiberada(s, id, e.k)) { som('errado'); return; } setFoco(e.k); som('abrir'); setTimeout(() => ir(`mundo/${id}/${e.k}`), foco === e.k ? 60 : 480); };
  useEffect(() => { sel.current?.scrollIntoView({ block: 'nearest' }); }, []);
  const tecla = (ev) => { const p = { ArrowRight: 1, ArrowLeft: -1 }[ev.key]; if (!p) return; const e = es[ih + p]; if (e && etapaLiberada(s, id, e.k)) { ev.preventDefault(); setFoco(e.k); cx.current.querySelector(`[data-k="${e.k}"]`)?.focus(); } };
  const achar = (i) => { const k = `${id}.${i}`; setCur(i); som('achado'); if (!s.achados[k]) { mudar((a) => ({ achados: { ...a.achados, [k]: 1 } })); ganharXP('cur' + k, 5, 'Curiosidade encontrada'); if (Object.keys(obter().achados).length >= 7) darInsignia('curioso'); } };
  const fala = prox ? FALA[prox.tipo].replace('#', prox.n) : 'Este mundo está restaurado! Volte sempre que quiser rever algo.';
  return (
    <main className="mundo" style={{ '--acento': CORES[id].acento, '--escura': CORES[id].escura }} onKeyDown={tecla}>
      <Cenario id={id} cinza={!concluido(s, id) && !feita(s, id, 'entrada')} />
      {m.curiosidades.map((_, i) => <button type="button" key={i} className={`achado a${i} ${s.achados[`${id}.${i}`] ? 'visto' : ''}`} aria-label="Objeto brilhante: curiosidade" onClick={() => achar(i)}>?</button>)}
      <div className="mundo-topo"><button type="button" className="bt fino volta" onClick={() => ir('mapa')}><Ic n="volta" />Mapa</button><div><h1>{m.nome}</h1><p>{m.tema}</p></div></div>
      <div className="mundo-guia"><Personagem id={m.guia} fala c="entra-esq" /><div className="balao"><p><T>{fala}</T></p><button type="button" className="bt" onClick={() => (prox ? abrir(prox) : ir('mapa'))}>{prox ? `Ir para ${prox.n}` : 'Voltar ao mapa'}</button></div></div>
      <div className="trilha" ref={cx} style={{ height: lin * alt + 40 }}>
        <svg width={w} height={lin * alt + 40} aria-hidden="true"><path d={d} className="t1" /><path d={d} className="t2" /></svg>
        {es.map((e, i) => { const f = feita(s, id, e.k), ok = etapaLiberada(s, id, e.k), p = prox?.k === e.k; return (
          <button type="button" key={e.k} data-k={e.k} ref={p ? sel : null} className={`parada ${f ? 'feita' : p ? 'proxima' : 'fechada'} ${e.tipo}`} style={{ left: pos[i][0], top: pos[i][1] }} aria-disabled={!ok} aria-label={`${e.n}: ${f ? 'concluída' : p ? 'próxima etapa' : 'bloqueada'}`} onClick={() => abrir(e)}>
            <i>{f ? <Ic n="certo" /> : !ok ? <Ic n="cadeado" /> : e.tipo === 'licao' ? e.i + 1 : e.tipo === 'des' ? '!' : e.tipo === 'rev' ? '★' : '›'}</i><span>{e.n}</span></button>); })}
        <div className="andarilho" style={{ left: pos[ih][0], top: pos[ih][1] }}><Personagem id="heroi" capa={s.capa} /></div>
      </div>
      {cur !== null && <div className="curio" role="status"><b>{m.curiosidades[cur][0]}</b><p><T>{m.curiosidades[cur][1]}</T></p><small>Explicação didática adicional, fora do livro.</small><div className="acoes"><Ouvir key={cur} textos={m.curiosidades[cur]} /><button type="button" className="bt" onClick={() => setCur(null)}>Que legal!</button></div></div>}
    </main>
  );
}
