import { useEffect, useRef, useState } from 'react';
import T from './Texto.jsx';
import Personagem from './Personagem.jsx';
import Cenario, { CORES } from './Cenario.jsx';
import { PERSONAGENS } from '../dados/personagens.js';
import { calar, falar, musica, podeFalar, som } from '../nucleo/audio.js';
import { useJogo } from '../nucleo/progresso.js';

export const ir = (h) => { location.hash = '#/' + h; };
export const Ic = ({ n }) => <svg viewBox="0 0 24 24" className="ic" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.500" strokeLinecap="round" strokeLinejoin="round">{{
  casa: <path d="M3 11 L12 4 L21 11 M6 10 V20 H18 V10" />, mapa: <path d="M3 6 L9 4 L15 6 L21 4 V18 L15 20 L9 18 L3 20z M9 4 V18 M15 6 V20" />, livro: <path d="M12 6 Q8 3 3 4 V19 Q8 18 12 21 Q16 18 21 19 V4 Q16 3 12 6z M12 6 V21" />,
  ajuste: <><path d="M4 7 h9 M17 7 h3 M4 17 h3 M11 17 h9" /><circle cx="15" cy="7" r="2" /><circle cx="9" cy="17" r="2" /></>, som: <path d="M4 9 v6 h4 l5 4 V5 L8 9z M16.500 9 q2 3 0 6 M19 6.500 q4 5.500 0 11" />, pare: <path d="M7 7 h10 v10 h-10z" />, volta: <path d="M19 12 H5 M11 6 L5 12 L11 18" />,
  cadeado: <path d="M6 11 h12 v9 h-12z M8 11 V8 a4 4 0 0 1 8 0 v3" />, certo: <path d="M5 13 L10 18 L19 7" />, x: <path d="M6 6 L18 18 M18 6 L6 18" />, marca: <path d="M7 4 h10 v16 l-5 -4 l-5 4z" />, trofeu: <path d="M7 4 h10 v6 a5 5 0 0 1 -10 0z M7 6 H4 q0 5 3.500 5 M17 6 h3 q0 5 -3.500 5 M12 15 v4 M8 20 h8" />,
}[n]}</svg>;
export const Estrelas = ({ n }) => <span className="estrelas" role="img" aria-label={`${n} de 3 estrelas`}>{[1, 2, 3].map((k) => <svg key={k} viewBox="0 0 24 24"><path d="M12 2 l3 6.500 7 .8 -5.200 4.800 1.400 7 -6.200 -3.500 -6.200 3.500 1.400 -7 L2 9.300l7 -.8z" fill={k <= n ? '#ffc93c' : 'none'} stroke={k <= n ? '#b67d0a' : '#8fa1b3'} strokeWidth="1.800" strokeLinejoin="round" /></svg>)}</span>;
/* Lê o texto da tela ao entrar (se a narração estiver ligada) e oferece o botão de ouvir. */
export function useNarracao(textos, chave) {
  const ref = useRef(textos); ref.current = textos;
  useEffect(() => { falar(ref.current); return calar; }, [chave]);
}
export function Ouvir({ textos }) {
  const [on, set] = useState(false); if (!podeFalar(textos)) return null;
  return <button type="button" className="bt fino ouvir" onClick={() => { if (on) { calar(); set(false); } else { set(true); falar(textos, { pedido: true, fim: () => set(false) }); } }}><Ic n={on ? 'pare' : 'som'} />{on ? 'Parar' : 'Ouvir'}</button>;
}
export const comNome = (t, nome) => t.replaceAll('{nome}', nome || 'aprendiz');
/* Palco: cenário do mundo ao fundo, personagem de um lado, painel do outro. */
export function Palco({ m, quem, humor = 'feliz', fala, voltar, titulo, children, larg }) {
  const { capa } = useJogo();
  useEffect(() => { musica(m || 0); }, [m]);
  return (
    <main className="palco" style={{ '--acento': CORES[m || 0].acento, '--escura': CORES[m || 0].escura }}>
      <Cenario id={m || 0} />
      <div className="palco-topo">{voltar && <button type="button" className="bt fino volta" onClick={voltar}><Ic n="volta" />Voltar</button>}<h1>{titulo}</h1></div>
      <div className={`palco-corpo ${larg ? 'larg' : ''}`}>
        {quem && <aside className="lado"><Personagem id={quem} humor={humor} fala capa={capa} c="entra-esq" />{fala && <p className="balao" key={fala}><T>{fala}</T></p>}</aside>}
        <section className="painel">{children}</section>
      </div>
    </main>
  );
}
const HUMOR = (t) => (/\?$/.test(t) && t.length < 60 ? 'uau' : /(sumiu|perdi|ninguém|não sei|apagou|embaralhou|vergonha|errado)/i.test(t) ? 'triste' : 'feliz');
/* Cena de história: personagens entram, falam e reagem. */
export function Dialogo({ m = 0, falas, onFim, botao = 'Continuar', cinza }) {
  const { nome, capa } = useJogo(); const [i, setI] = useState(0);
  const [q, t0] = falas[i], t = comNome(t0, nome); const elenco = [...new Set(falas.slice(0, i + 1).map((f) => f[0]))].slice(-2);
  const dita = { chave: t0, texto: t };
  useNarracao([dita], i);
  useEffect(() => { musica(m); }, [m]);
  const seguir = () => { som('abrir'); i + 1 < falas.length ? setI(i + 1) : onFim(); };
  return (
    <main className="cena" style={{ '--acento': CORES[m].acento }}>
      <Cenario id={m} cinza={cinza} />
      <div className="atores"><Personagem id="heroi" capa={capa} humor={HUMOR(t)} c="entra-esq" />{elenco.filter((x) => x !== 'heroi').map((x) => <div key={x} className={`ator ${x === q ? 'ativo' : ''}`}><Personagem id={x} humor={x === q ? HUMOR(t) : 'feliz'} fala={x === q} c="entra-dir" /></div>)}</div>
      <div className="fala"><h2>{q === 'heroi' ? nome : PERSONAGENS[q].nome}<small>{PERSONAGENS[q].jeito}</small></h2><p key={i} aria-live="polite"><T>{t}</T></p>
        <div className="acoes"><span className="conta">{i + 1} de {falas.length}</span>{i > 0 && <button type="button" className="bt fino" onClick={() => setI(i - 1)}>Fala anterior</button>}<Ouvir key={i} textos={[dita]} /><button type="button" className="bt" onClick={seguir}>{i + 1 < falas.length ? 'Continuar' : botao}</button></div></div>
    </main>
  );
}
export const Confete = () => <div className="confete" aria-hidden="true">{Array.from({ length: 44 }, (_, i) => <i key={i} style={{ left: `${(i * 37) % 100}%`, background: ['#ffc93c', '#e8563f', '#2f7fb5', '#2e9e6b', '#8a3f8f'][i % 5], animationDelay: `${(i % 11) * 0.11}s`, animationDuration: `${2.2 + (i % 5) * 0.35}s`, borderRadius: i % 3 ? 2 : 99 }} />)}</div>;
export function Janela({ aberta, fechar, titulo, children }) {
  const r = useRef(); useEffect(() => { const d = r.current; if (aberta && !d.open) d.showModal(); if (!aberta && d.open) d.close(); }, [aberta]);
  return <dialog ref={r} className="janela" onClose={fechar} onClick={(e) => e.target === r.current && fechar()}><div><header><h2>{titulo}</h2><button type="button" className="bt fino" onClick={fechar} aria-label="Fechar"><Ic n="x" /></button></header>{children}</div></dialog>;
}
