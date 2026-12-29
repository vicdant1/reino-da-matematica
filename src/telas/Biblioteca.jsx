import { useEffect, useState } from 'react';
import T from '../comp/Texto.jsx';
import Lab from '../comp/Labs.jsx';
import { Emblema, Medalha } from '../comp/Cenario.jsx';
import { Exercicio } from '../comp/Questao.jsx';
import { Estrelas, Ic, Ouvir, ir } from '../comp/ui.jsx';
import { MUNDOS, mundo, questaoPorId } from '../dados/mundos.js';
import { INSIGNIAS, NOME_SITUACAO, concluido, feita, liberado, resumo, situacao, useJogo } from '../nucleo/progresso.js';
import { musica } from '../nucleo/audio.js';
import { Exemplo, RevisaoRapida, marcarRevisado } from './Etapa.jsx';
const ABAS = [['rapida', 'Revisão Rápida'], ['aulas', 'Aulas'], ['exemplos', 'Exemplos'], ['formulas', 'Fórmulas'], ['praticar', 'Atividades'], ['desafio', 'Desafio'], ['erros', 'Para rever']];
const Vazio = ({ children }) => <p className="vazio">{children}</p>;
function Prateleira({ w }) {
  const s = useJogo(), [aba, setAba] = useState('rapida'), [at, setAt] = useState(null), [err, setErr] = useState(null);
  const vistas = w.licoes.map((l, i) => [l, i]).filter(([, i]) => feita(s, w.id, 'l' + i));
  const erros = Object.entries(s.erros).filter(([k]) => k.startsWith(`m${w.id}.`)).sort((a, b) => a[1].superado - b[1].superado || b[1].ts - a[1].ts);
  const abrir = (a) => { setAba(a); setAt(null); setErr(null); };
  useEffect(() => { if (aba === 'rapida' || aba === 'aulas') marcarRevisado(w.id); }, [aba, w.id]);
  const corpo = {
    rapida: () => <><RevisaoRapida w={w} /><Ouvir textos={w.licoes.map((l) => l.rs)} /></>,
    aulas: () => (vistas.length ? <ul className="lista">{vistas.map(([l, i]) => <li key={i}><button type="button" onClick={() => ir(`mundo/${w.id}/l${i}/b`)}><b>{l.t}</b><span><T>{l.rs}</T></span><small>{l.f ? `Livro, ${l.f}` : 'Explicação didática adicional'}</small></button></li>)}</ul> : <Vazio>As aulas aparecem aqui assim que você concluir a primeira lição deste mundo.</Vazio>),
    exemplos: () => (feita(s, w.id, 'ex') ? w.exemplos.map((e) => <div key={e.t}><Exemplo e={e} tudo /><p className="final"><b>Resposta:</b> <T>{e.a}</T></p></div>) : <Vazio>Os exemplos resolvidos aparecem aqui depois da etapa Exemplos deste mundo.</Vazio>),
    formulas: () => <dl className="formulas">{w.formulas.map(([a, b]) => <div key={a}><dt>{a}</dt><dd><T>{b}</T></dd></div>)}</dl>,
    praticar: () => (at !== null ? <><h2>{w.licoes[at].t}</h2>{w.licoes[at].at.t ? <Exercicio key={at} q={w.licoes[at].at} id={`m${w.id}.l${at}.0`} m={w.id} l={at} onAcerto={() => setAt(null)} /> : <Lab key={at} lab={w.licoes[at].at} onFim={() => setAt(null)} />}<button type="button" className="bt fino" onClick={() => setAt(null)}><Ic n="volta" />Todas as atividades</button></> : vistas.length ? <ul className="lista">{vistas.map(([l, i]) => <li key={i}><button type="button" onClick={() => setAt(i)}><b>{l.t}</b><span><T>{l.at.q || l.at.m[0].q}</T></span></button></li>)}</ul> : <Vazio>Conclua uma lição para poder repetir a atividade dela.</Vazio>),
    desafio: () => (feita(s, w.id, 'des') ? <div className="premio"><Estrelas n={s.estrelas[w.id] || 1} /><p>Seu melhor resultado no desafio de {w.nome}. Refazer não apaga nada: só pode melhorar suas estrelas.</p><button type="button" className="bt" onClick={() => ir(`mundo/${w.id}/des/b`)}>Refazer o desafio</button></div> : <Vazio>O desafio pode ser refeito aqui depois da primeira conclusão.</Vazio>),
    erros: () => { if (err) { const { q, licao } = questaoPorId(err); return <><Exercicio key={err} q={q} id={err} m={w.id} l={licao} onAcerto={() => setErr(null)} /><button type="button" className="bt fino" onClick={() => setErr(null)}><Ic n="volta" />Todas as questões</button></>; } return erros.length ? <ul className="lista">{erros.map(([k, e]) => <li key={k}><button type="button" onClick={() => setErr(k)}><b><T>{questaoPorId(k).q.q}</T></b><small className={e.superado ? 'ok' : 'pend'}>{e.superado ? 'Superada: você já acertou depois' : 'Ainda para superar'}. {e.n} {e.n === 1 ? 'tentativa errada' : 'tentativas erradas'}</small></button></li>)}</ul> : <Vazio>Nenhuma questão para rever neste mundo. Quando você errar alguma, ela fica guardada aqui para uma nova tentativa.</Vazio>; },
  }[aba]();
  return <section className="painel"><header className="bib-cab"><Emblema id={w.id} /><div><h2>{w.nome}</h2><p>{w.tema}. {w.fonte}.</p></div></header><nav className="abas" aria-label="Conteúdos do mundo">{ABAS.map(([k, t]) => <button type="button" key={k} aria-current={aba === k ? 'page' : undefined} onClick={() => abrir(k)}>{t}{k === 'erros' && erros.some(([, e]) => !e.superado) ? ` (${erros.filter(([, e]) => !e.superado).length})` : ''}</button>)}</nav><div className="pagina" key={aba}>{corpo}</div></section>;
}
export default function Biblioteca({ m }) {
  const s = useJogo(), r = resumo(s); useEffect(() => { musica(0); scrollTo(0, 0); }, [m]);
  const w = m && liberado(s, m) ? mundo(m) : null;
  return (
    <main className="bib">
      <div className="mapa-topo">{w && <button type="button" className="bt fino volta" onClick={() => ir('biblioteca')}><Ic n="volta" />Estante</button>}<h1>Minha Biblioteca de Aprendizagem</h1></div>
      {w ? <Prateleira key={w.id} w={w} /> : <>
        <div className="estante">{MUNDOS.map((x) => { const ok = liberado(s, x.id); return <button type="button" key={x.id} disabled={!ok} onClick={() => ir('biblioteca/' + x.id)}><Emblema id={x.id} /><b>{x.nome}</b><small>{ok ? NOME_SITUACAO[situacao(s, x.id)] : 'Abre quando você chegar a este mundo'}</small></button>; })}</div>
        <section className="painel"><h2>Medalhas</h2><div className="medalhas">{MUNDOS.map((x) => <figure key={x.id}><Medalha id={x.id} apagada={!concluido(s, x.id)} /><figcaption>{x.medalha}{concluido(s, x.id) ? <Estrelas n={s.estrelas[x.id] || 1} /> : <small>Ainda não conquistada</small>}</figcaption></figure>)}</div>
          <h2>Insígnias</h2><ul className="insignias">{Object.entries(INSIGNIAS).map(([k, [n, d]]) => <li key={k} className={s.insignias[k] ? 'tem' : ''}><Ic n={s.insignias[k] ? 'trofeu' : 'cadeado'} /><div><b>{n}</b><small>{d}</small></div></li>)}</ul></section>
        <section className="painel"><h2>Histórico de aprendizagem</h2><p>{r.licoes} de {r.totalLicoes} lições, {r.desafios} de 7 desafios e {s.xp} pontos.</p>
          {s.prova.resultados.length > 0 && <><h3>Provas realizadas</h3><ul className="hist-l">{s.prova.resultados.map((p) => <li key={p.ts}><time>{new Date(p.ts).toLocaleString('pt-BR', { dateStyle: 'short', timeStyle: 'short' })}</time>{p.acertos} de 35 acertos ({p.pct}%), {p.classe}</li>)}</ul></>}
          {s.hist.length ? <ul className="hist-l">{s.hist.map((h, i) => <li key={i}><time>{new Date(h.ts).toLocaleString('pt-BR', { dateStyle: 'short', timeStyle: 'short' })}</time>{h.txt}</li>)}</ul> : <Vazio>Seu histórico começa com a primeira etapa concluída.</Vazio>}</section></>}
    </main>
  );
}
