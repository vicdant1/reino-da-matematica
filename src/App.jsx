import { useEffect, useRef, useState } from 'react';
import Inicio, { CAPAS } from './telas/Inicio.jsx';
import Mapa from './telas/Mapa.jsx';
import Mundo from './telas/Mundo.jsx';
import Etapa from './telas/Etapa.jsx';
import Biblioteca from './telas/Biblioteca.jsx';
import Prova from './telas/Prova.jsx';
import { Ic, Janela, ir } from './comp/ui.jsx';
import { CORES } from './comp/Cenario.jsx';
import { mundo } from './dados/mundos.js';
import { acordar, aplicar, calar, falar, som, temVoz, vozesBR } from './nucleo/audio.js';
import { apagarTudo, etapaLiberada, liberado, mudar, mundoAtual, ouvirAvisos, resumo, salvamentoOk, useJogo } from './nucleo/progresso.js';

const ler = () => location.hash.replace(/^#\/?/, '').split('/').filter(Boolean);
function Topo({ rota, ajustes }) {
  const s = useJogo(), r = resumo(s), at = rota[0] === 'mundo' && mundo(+rota[1]) && liberado(s, +rota[1]) ? mundo(+rota[1]) : mundoAtual(s);
  return (
    <header className="topo">
      <nav aria-label="Navegação"><button type="button" onClick={() => ir('')} aria-label="Página inicial"><Ic n="casa" /></button><button type="button" onClick={() => ir('mapa')} aria-label="Mapa dos mundos" aria-current={rota[0] === 'mapa' ? 'page' : undefined}><Ic n="mapa" /></button><button type="button" onClick={() => ir('biblioteca')} aria-label="Minha biblioteca" aria-current={rota[0] === 'biblioteca' ? 'page' : undefined}><Ic n="livro" /></button></nav>
      <div className="progresso"><span className="pg-t"><b><span className="longo">Sua aventura está </span>{r.pct}% concluída!</b><span className="pg-m">{at ? at.nome : 'Sete mundos concluídos'}</span></span><span className="barra" role="progressbar" aria-valuenow={r.pct} aria-valuemin={0} aria-valuemax={100} aria-label="Progresso da aventura"><i style={{ width: r.pct + '%' }} /></span></div>
      <dl className="nums"><div><dt>Mundos</dt><dd>{r.mundos}/7</dd></div><div><dt>Lições</dt><dd>{r.licoes}/{r.totalLicoes}</dd></div><div><dt>Desafios</dt><dd>{r.desafios}/7</dd></div><div><dt>Pontos</dt><dd>{s.xp}</dd></div></dl>
      <button type="button" className="eng" onClick={ajustes} aria-label="Configurações"><Ic n="ajuste" /></button>
    </header>
  );
}
function Ajustes({ aberta, fechar }) {
  const s = useJogo(), a = s.audio, [ap, setAp] = useState(false), [vozes, setVozes] = useState(vozesBR);
  /* Alguns navegadores entregam a lista de vozes só depois de abrir a página. */
  useEffect(() => { if (!temVoz()) return; const f = () => setVozes(vozesBR()); f(); speechSynthesis.addEventListener?.('voiceschanged', f); return () => speechSynthesis.removeEventListener?.('voiceschanged', f); }, [aberta]);
  const au = (o) => { mudar((x) => ({ audio: { ...x.audio, ...o } })); acordar(); aplicar(); };
  const L = ({ k, t, v }) => <div className="aj"><label className="marcar"><input type="checkbox" checked={a[k]} onChange={(e) => { au({ [k]: e.target.checked }); if (k === 'narracao') e.target.checked ? falar('Narração ligada.') : calar(); }} />{t}</label>{v}</div>;
  return (
    <Janela aberta={aberta} fechar={() => { setAp(false); fechar(); }} titulo="Configurações">
      <h3>Som</h3>
      {L({ k: 'musica', t: 'Música', v: <input type="range" min="0" max="1" step="0.05" value={a.vMusica} disabled={!a.musica} aria-label="Volume da música" onChange={(e) => au({ vMusica: +e.target.value })} /> })}
      {L({ k: 'efeitos', t: 'Efeitos sonoros', v: <input type="range" min="0" max="1" step="0.05" value={a.vEfeitos} disabled={!a.efeitos} aria-label="Volume dos efeitos" onChange={(e) => au({ vEfeitos: +e.target.value })} onPointerUp={() => som('certo')} /> })}
      {L({ k: 'narracao', t: 'Narração automática', v: <label className="vel">Velocidade<select value={a.vel} onChange={(e) => { au({ vel: +e.target.value }); falar('Esta é a velocidade da minha voz.', { pedido: true }); }}><option value="0.8">Lenta</option><option value="1">Normal</option><option value="1.2">Rápida</option></select></label> })}
      <label className="campo">Voz da narração<select value={vozes.some((v) => v.voiceURI === a.narrador) ? a.narrador : ''} onChange={(e) => { au({ narrador: e.target.value }); falar('Olá! Vamos aprender Matemática juntos?', { pedido: true }); }}><option value="">Vozes do jogo (recomendada)</option>{vozes.map((v) => <option key={v.voiceURI} value={v.voiceURI}>Do aparelho: {v.name.replace(/ \(Portuguese.*$/, '')}</option>)}</select></label>
      <p>As questões da prova usam sempre a voz do aparelho, porque mudam a cada tentativa.</p>
      {s.nome && <><h3>Aprendiz</h3><label className="campo">Nome<input value={s.nome} maxLength={18} onChange={(e) => e.target.value.trim() && mudar(() => ({ nome: e.target.value }))} /></label>
        <div className="capas">{CAPAS.map(([c, n]) => <button type="button" key={c} style={{ background: c }} aria-label={`Capa ${n}`} aria-pressed={s.capa === c} onClick={() => mudar(() => ({ capa: c }))} />)}</div>
        <h3>Progresso</h3><p>{salvamentoOk ? 'Tudo é salvo automaticamente neste aparelho e neste navegador.' : 'Este navegador bloqueou o salvamento. O progresso será perdido ao fechar a página.'}</p>
        {ap ? <div className="linha"><button type="button" className="bt claro" onClick={() => setAp(false)}>Manter progresso</button><button type="button" className="bt perigo" onClick={() => { apagarTudo(); setAp(false); fechar(); ir(''); }}>Apagar definitivamente</button></div> : <button type="button" className="bt claro" onClick={() => setAp(true)}>Apagar meu progresso</button>}</>}
    </Janela>
  );
}
export default function App() {
  const s = useJogo(), [rota, setRota] = useState(ler), primeira = useRef(rota), [aj, setAj] = useState(false), [av, setAv] = useState([]);
  useEffect(() => { const f = () => { calar(); setRota(ler()); scrollTo(0, 0); }; addEventListener('hashchange', f); return () => removeEventListener('hashchange', f); }, []);
  /* O áudio só é liberado depois do primeiro gesto do jogador. */
  useEffect(() => { const f = () => acordar(); addEventListener('pointerdown', f, { once: true }); addEventListener('keydown', f, { once: true }); return () => { removeEventListener('pointerdown', f); removeEventListener('keydown', f); }; }, []);
  useEffect(() => { let n = 0; return ouvirAvisos((a) => { const id = ++n; setAv((l) => [...l.slice(-2), { ...a, id }]); setTimeout(() => setAv((l) => l.filter((x) => x.id !== id)), a.t === 'insignia' ? 4200 : 2400); }); }, []);
  const [a, b, c, d] = rota, m = +b, mOk = Number.isInteger(m) && m >= 1 && m <= 7;
  let tela = <Inicio />, cor = 0, ini = true;
  if (s.nome && a) {
    ini = false;
    if (a === 'mundo' && mOk && liberado(s, m)) { cor = m; tela = c && etapaLiberada(s, m, c) ? <Etapa key={rota.join()} m={m} k={c} bib={d === 'b'} /> : <Mundo key={m} id={m} />; }
    else if (a === 'biblioteca') tela = <Biblioteca m={mOk ? m : null} />;
    else if (a === 'prova') tela = <Prova />;
    else tela = <Mapa />;
  }
  return (
    <div className="app">
      {!ini && <Topo rota={rota} ajustes={() => setAj(true)} />}
      {ini && <button type="button" className="eng solta" onClick={() => setAj(true)} aria-label="Configurações"><Ic n="ajuste" /></button>}
      {tela}
      {rota !== primeira.current && <div className="cortina" key={rota.join('/')} style={{ background: CORES[cor].acento }} aria-hidden="true" />}
      <div className="avisos" aria-live="polite">{av.map((x) => <div key={x.id} className={x.t}>{x.t === 'xp' ? <><b>+{x.n} pontos</b> {x.motivo}</> : <><Ic n="trofeu" /><b>Nova insígnia:</b> {x.nome}</>}</div>)}</div>
      <Ajustes aberta={aj} fechar={() => setAj(false)} />
    </div>
  );
}
