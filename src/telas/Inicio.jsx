import { useEffect, useState } from 'react';
import Cenario from '../comp/Cenario.jsx';
import Personagem from '../comp/Personagem.jsx';
import { Dialogo, Ic, ir } from '../comp/ui.jsx';
import { PROLOGO } from '../dados/historia.js';
import { acordar, aplicar, musica, som } from '../nucleo/audio.js';
import { concluidos, mudar, mundoAtual, proximaEtapa, resumo, useJogo } from '../nucleo/progresso.js';

export const CAPAS = [['#f25f4c', 'coral'], ['#2e9e6b', 'verde'], ['#2f7fb5', 'azul'], ['#8a3f8f', 'roxa'], ['#ffc93c', 'amarela']];
export default function Inicio() {
  const s = useJogo(); const [tela, setTela] = useState('menu'); const [nome, setNome] = useState(s.nome); const [voz, setVoz] = useState(s.audio.narracao);
  useEffect(() => { musica(0); }, []);
  const comecou = !!s.nome, livre = concluidos(s).length === 7, r = resumo(s), at = mundoAtual(s);
  const bt = (f) => () => { acordar(); som('abrir'); f(); };
  if (tela === 'prologo') return <Dialogo falas={PROLOGO} botao="Ver o mapa" onFim={() => ir('mapa')} />;
  return (
    <main className="inicio">
      <Cenario id={0} />
      <div className="numeros" aria-hidden="true">{['7', 'π', '½', '+', 'x²', '√', '3', '÷'].map((t, i) => <span key={i} style={{ '--i': i }}>{t}</span>)}</div>
      <div className="logo"><h1><span>A Grande Aventura</span><span>da Matemática</span></h1></div>
      <Personagem id="heroi" capa={s.capa} c="heroi-inicio" />
      {tela === 'menu' ? (
        <nav className="menu" aria-label="Menu principal">
          {comecou && <button type="button" className="bt grande-bt" onClick={bt(() => ir(at ? `mundo/${at.id}` : 'mapa'))}>Continuar Aventura<small>{at ? `${at.nome}: ${proximaEtapa(s, at.id)?.n}` : `${s.nome}, ${r.pct}% concluído`}</small></button>}
          <button type="button" className={`bt grande-bt ${comecou ? 'claro' : ''}`} onClick={bt(() => (comecou ? setTela('novo') : setTela('nome')))}>Começar Aventura{comecou && <small>Criar um novo aprendiz</small>}</button>
          <button type="button" className="bt claro" onClick={bt(() => (comecou ? ir('mapa') : setTela('nome')))}><Ic n="mapa" />Explorar Mundos</button>
          <button type="button" className="bt claro" onClick={bt(() => (comecou ? ir('biblioteca') : setTela('nome')))}><Ic n="livro" />Minha Biblioteca</button>
          <button type="button" className="bt claro" disabled={!livre} onClick={bt(() => ir('prova'))}><Ic n={livre ? 'trofeu' : 'cadeado'} />Prova Final{!livre && <small>Conclua os sete mundos para abrir</small>}</button>
        </nav>
      ) : tela === 'novo' ? (
        <div className="menu cartao"><h2>Começar do zero?</h2><p>A aventura de {s.nome} está {r.pct}% concluída. Um novo começo apaga esse progresso neste aparelho.</p><button type="button" className="bt" onClick={() => setTela('menu')}>Manter meu progresso</button><button type="button" className="bt claro perigo" onClick={() => { setNome(''); setTela('nome-zerar'); }}>Apagar e recomeçar</button></div>
      ) : (
        <form className="menu cartao" onSubmit={(e) => { e.preventDefault(); const n = nome.trim(); if (!n) return; acordar(); const zera = tela === 'nome-zerar'; mudar((a) => ({ ...(zera ? { xp: 0, etapas: {}, estrelas: {}, revisados: {}, desafio: {}, erros: {}, hist: [], achados: {}, insignias: {}, ganhos: {}, epilogo: false, prova: { atual: null, resultados: [] } } : {}), nome: n, audio: { ...a.audio, narracao: voz } })); aplicar(); som('conquista'); setTela('prologo'); }}>
          <label className="campo">Como você quer se chamar?<input value={nome} onChange={(e) => setNome(e.target.value)} maxLength={18} autoFocus autoComplete="off" /></label>
          <fieldset className="capas"><legend>Cor da sua capa</legend>{CAPAS.map(([c, n]) => <button type="button" key={c} style={{ background: c }} aria-label={`Capa ${n}`} aria-pressed={s.capa === c} onClick={() => mudar(() => ({ capa: c }))} />)}</fieldset>
          <label className="marcar"><input type="checkbox" checked={voz} onChange={(e) => setVoz(e.target.checked)} />Quero que os textos sejam lidos em voz alta</label>
          <button className="bt" disabled={!nome.trim()}>Entrar no Reino</button><button type="button" className="bt fino" onClick={() => setTela('menu')}>Voltar</button>
        </form>
      )}
    </main>
  );
}
