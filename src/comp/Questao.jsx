import { useMemo, useRef, useState } from 'react';
import T from './Texto.jsx';
import Visual from './Visuais.jsx';
import { bancoLac, completo, correto, preparar, valorInicial } from '../nucleo/correcao.js';
import { som } from '../nucleo/audio.js';
import { anotarErro, superarErro } from '../nucleo/progresso.js';
import { mundo } from '../dados/mundos.js';

/* Peça arrastável com mouse ou dedo. Também funciona por toque: escolha a peça e depois o destino. */
function Peca({ id, children, sel, onSel, onSoltar, dis, c = '' }) {
  const ini = useRef(null), moveu = useRef(false); const [d, setD] = useState(null);
  return (
    <button type="button" className={`peca ${sel ? 'sel' : ''} ${d ? 'arr' : ''} ${c}`} disabled={dis} aria-pressed={sel} style={d ? { transform: `translate(${d[0]}px, ${d[1]}px)` } : undefined}
      onPointerDown={(e) => { ini.current = [e.clientX, e.clientY]; moveu.current = false; e.currentTarget.setPointerCapture(e.pointerId); }}
      onPointerMove={(e) => { if (!ini.current) return; const x = e.clientX - ini.current[0], y = e.clientY - ini.current[1]; if (moveu.current || Math.hypot(x, y) > 6) { moveu.current = true; setD([x, y]); } }}
      onPointerUp={(e) => { if (moveu.current) { const eu = e.currentTarget, el = document.elementsFromPoint(e.clientX, e.clientY).filter((x) => !eu.contains(x)).map((x) => x.closest('[data-alvo]')).find(Boolean); if (el) onSoltar(id, +el.dataset.alvo); } ini.current = null; setD(null); }}
      onPointerCancel={() => { ini.current = null; setD(null); }}
      onClick={(e) => { e.stopPropagation(); if (moveu.current) { moveu.current = false; return; } som('toque'); onSel(sel ? null : id); }}>{children}</button>
  );
}
const LETRAS = 'ABCDEFG';
const T_ = {
  mc: ({ q, v, set, dis }) => <div className="opcoes" role="radiogroup">{q._o.map((o, i) => <button type="button" key={o} role="radio" aria-checked={v === o} disabled={dis} className={v === o ? 'on' : ''} onClick={() => { som('toque'); set(o); }}><i>{LETRAS[i]}</i><T>{q.o[o]}</T></button>)}</div>,
  vf: ({ v, set, dis }) => <div className="opcoes duas" role="radiogroup">{[[true, 'Verdadeiro'], [false, 'Falso']].map(([b, t]) => <button type="button" key={t} role="radio" aria-checked={v === b} disabled={dis} className={v === b ? 'on' : ''} onClick={() => { som('toque'); set(b); }}>{t}</button>)}</div>,
  erro: ({ q, v, set, dis }) => <ol className="linhas" role="radiogroup">{q.s.map((s, i) => <li key={i}><button type="button" role="radio" aria-checked={v === i} disabled={dis} className={v === i ? 'on' : ''} onClick={() => { som('toque'); set(i); }}><T>{s}</T></button></li>)}</ol>,
  fill: ({ q, v, set, dis }) => (<div className="resposta"><label><span className="so">Sua resposta</span><input value={v} disabled={dis} inputMode="none" autoComplete="off" placeholder="?" maxLength={12} onChange={(e) => set(e.target.value.replace(/[^\d,./+\-− ]/g, ''))} />{q.suf && <b>{q.suf}</b>}</label>
    <div className="teclado">{['7', '8', '9', '4', '5', '6', '1', '2', '3', '−', '0', ',', '/'].map((k) => <button type="button" key={k} disabled={dis} onClick={() => { som('toque'); if (v.length < 12) set(k === '−' && v ? (v[0] === '−' ? v.slice(1) : '−' + v) : v + k); }} aria-label={{ '−': 'sinal de menos', ',': 'vírgula', '/': 'barra de fração' }[k]}>{k}</button>)}<button type="button" className="ap" disabled={dis} onClick={() => set(v.slice(0, -1))}>Apagar</button></div></div>),
  match: ({ q, v, set, dis }) => { const [s, setS] = useState(null); const cor = (i) => ({ '--k': `var(--p${i % 5})` });
    const liga = (e, d) => { set(v.map((x, i) => (i === e ? d : x === d ? null : x))); setS(null); som('toque'); };
    return <><p className="como">Toque em um item da esquerda e depois no seu par.</p><div className="ligar"><div>{q.p.map((p, i) => <button type="button" key={i} disabled={dis} aria-pressed={s === i} className={`${s === i ? 'sel' : ''} ${v[i] !== null ? 'lig' : ''}`} style={cor(i)} onClick={() => { som('toque'); if (v[i] !== null) set(v.map((x, k) => (k === i ? null : x))); setS(s === i ? null : i); }}><T>{p[0]}</T><i>{i + 1}</i></button>)}</div><div>{q._o.map((d) => { const e = v.indexOf(d); return <button type="button" key={d} disabled={dis || (s === null && e < 0)} className={e >= 0 ? 'lig' : ''} style={e >= 0 ? cor(e) : undefined} onClick={() => (s === null ? set(v.map((x) => (x === d ? null : x))) : liga(s, d))}><i>{e >= 0 ? e + 1 : ''}</i><T>{q.p[d][1]}</T></button>; })}</div></div></>; },
  ord: ({ q, v, set, dis }) => <><p className="como">Toque nos itens na ordem certa. Toque de novo para tirar.</p><ol className="ordem">{q.i.map((_, i) => <li key={i} className={v[i] === undefined ? 'vazio' : ''}>{v[i] !== undefined ? <button type="button" className="peca" disabled={dis} onClick={() => { som('toque'); set(v.filter((x) => x !== v[i])); }}><T>{q.i[v[i]]}</T></button> : <span>{i + 1}º</span>}</li>)}</ol><div className="banco">{q._o.filter((x) => !v.includes(x)).map((x) => <button type="button" key={x} className="peca" disabled={dis} onClick={() => { som('toque'); set([...v, x]); }}><T>{q.i[x]}</T></button>)}</div></>,
  cls: ({ q, v, set, dis }) => { const [s, setS] = useState(null); const por = (id, g) => { set(v.map((x, i) => (i === id ? (g < 0 ? null : g) : x))); setS(null); som('toque'); };
    const P = (x) => <Peca key={x} id={x} sel={s === x} onSel={setS} onSoltar={por} dis={dis}><T>{q.i[x][0]}</T></Peca>;
    return <><p className="como">Arraste cada peça para o lugar certo. Ou toque na peça e depois no destino.</p><div className="banco" data-alvo="-1">{q._o.filter((x) => v[x] === null).map(P)}{v.every((x) => x !== null) && <em>Todas as peças foram colocadas.</em>}</div><div className="cestos">{q.g.map((g, k) => <div key={k} data-alvo={k} className={`cesto ${s !== null ? 'aberto' : ''}`} onClick={() => s !== null && !dis && por(s, k)}><button type="button" disabled={dis || s === null} onClick={(e) => { e.stopPropagation(); por(s, k); }}><T>{g}</T></button><div>{q._o.filter((x) => v[x] === k).map(P)}</div></div>)}</div></>; },
  lac: ({ q, v, set, dis }) => { const [s, setS] = useState(null); const b = bancoLac(q), ps = q.x.split('___'); const por = (id, g) => { set(v.map((x, i) => (i === g ? id : x === id ? null : x))); setS(null); som('toque'); };
    const toque = (id) => { if (id === null) return setS(null); const livre = v.indexOf(null); livre >= 0 ? por(id, livre) : setS(id); };
    return <><p className="como">Arraste ou toque nas peças para preencher os espaços.</p><p className="lacunas">{ps.map((t, i) => <span key={i}><T>{t}</T>{i < v.length && <button type="button" data-alvo={i} disabled={dis} className={`vao ${v[i] !== null ? 'cheio' : ''}`} aria-label={v[i] !== null ? `Espaço ${i + 1}: ${b[v[i]]}. Toque para esvaziar` : `Espaço ${i + 1}, vazio`} onClick={() => (s !== null ? por(s, i) : set(v.map((x, k) => (k === i ? null : x))))}>{v[i] !== null ? <T>{b[v[i]]}</T> : '?'}</button>}</span>)}</p><div className="banco">{q._o.filter((x) => !v.includes(x)).map((x) => <Peca key={x} id={x} sel={s === x} onSel={toque} onSoltar={(id, g) => g >= 0 && por(id, g)} dis={dis}><T>{b[x]}</T></Peca>)}</div></>; },
};
export default function Questao({ q, v, set, dis }) {
  const C = T_[q.t];
  return <div className={`questao q-${q.t}`}><p className="enunciado"><T>{q.q}</T></p><Visual v={q.vis} /><C q={q} v={v} set={set} dis={dis} /></div>;
}

/* Exercício com retorno pedagógico em camadas: pista, conceito e resolução comentada. */
const ANIMO = ['Boa tentativa. Vamos olhar com calma.', 'Ainda não, mas você está chegando mais perto.', 'Tudo bem errar aqui. Veja o raciocínio completo.'];
export function Exercicio({ q: base, id, m, l, onAcerto, onDesistir, humor }) {
  const q = useMemo(() => preparar(base), [base]);
  const [v, setV] = useState(() => valorInicial(q)); const [tent, setTent] = useState(0); const [fb, setFb] = useState(null);
  const set = (x) => { setV(x); if (fb && !fb.ok && fb.n < 3) setFb(null); };
  const lic = mundo(m).licoes[l];
  const conferir = () => {
    if (correto(q, v)) { som('certo'); superarErro(id); setFb({ ok: true }); humor?.('feliz'); }
    else { const n = tent + 1; som('errado'); setTent(n); anotarErro(id); setFb({ n: Math.min(n, 3) }); humor?.('pensa'); }
  };
  const fim = fb?.n === 3;
  return (
    <div className="exercicio">
      <Questao q={q} v={v} set={set} dis={fb?.ok || (fim && !!onDesistir)} />
      <div aria-live="polite">
        {fb?.ok && <div className="retorno bom"><b>{tent ? 'Você persistiu e conseguiu!' : 'Muito bem!'}</b> <T>{q.r}</T></div>}
        {fb && !fb.ok && <div className="retorno dica"><b>{ANIMO[fb.n - 1]}</b>
          {!fim && <p><b>Pista:</b> <T>{q.d}</T></p>}
          {fb.n >= 2 && <p><b>Relembre ({lic.t}):</b> <T>{lic.rs}</T></p>}
          {fim && <p><b>Resolução:</b> <T>{q.r}</T></p>}</div>}
      </div>
      <div className="acoes">
        {fb?.ok ? <button type="button" className="bt" onClick={() => onAcerto(tent + 1)} autoFocus>Continuar</button>
          : fim && onDesistir ? <button type="button" className="bt" onClick={onDesistir}>Entendi. Tentar de novo mais tarde</button>
            : <button type="button" className="bt" disabled={!completo(q, v)} onClick={conferir}>{fb && !fb.ok ? 'Conferir de novo' : 'Conferir'}</button>}
      </div>
    </div>
  );
}
