import { useEffect, useState } from 'react';
import T from '../comp/Texto.jsx';
import Visual from '../comp/Visuais.jsx';
import Lab from '../comp/Labs.jsx';
import Personagem from '../comp/Personagem.jsx';
import { Medalha } from '../comp/Cenario.jsx';
import { Exercicio } from '../comp/Questao.jsx';
import { Confete, Dialogo, Estrelas, Ouvir, Palco, ir, useNarracao } from '../comp/ui.jsx';
import { etapasDe, mundo } from '../dados/mundos.js';
import { concluirEtapa, concluido, darInsignia, feita, ganharXP, mudar, obter, registrar, useJogo } from '../nucleo/progresso.js';
import { falar, som } from '../nucleo/audio.js';

export const Extra = ({ children }) => <div className="extra"><b>Explicação didática adicional</b><p><T>{children}</T></p></div>;
export const marcarRevisado = (m) => { if (concluido(obter(), m) && !obter().revisados[m]) { mudar((s) => ({ revisados: { ...s.revisados, [m]: 1 } })); darInsignia('revisor'); registrar(`${mundo(m).nome}: revisão`); } };
/* Passos de uma resolução, revelados um de cada vez para dar tempo de pensar. */
export function Passos({ ps, tudo, onTudo }) {
  const [n, setN] = useState(tudo ? ps.length : 1);
  useEffect(() => { if (n >= ps.length) onTudo?.(); }, [n]);
  return <><ol className="resolucao">{ps.slice(0, n).map(([a, b], i) => <li key={i}><p><T>{a}</T></p><small><b>Por quê?</b> <T>{b}</T></small></li>)}</ol>{n < ps.length && <button type="button" className="bt claro" onClick={() => { som('toque'); falar(ps[n]); setN(n + 1); }}>Mostrar o próximo passo ({n} de {ps.length})</button>}</>;
}
const PAG = ['Entender', 'Ver na prática', 'Passo a passo', 'Experimentar', 'Resumo'];
function Licao({ m, i, sair, seguir }) {
  const w = mundo(m), l = w.licoes[i], s = useJogo(), ja = feita(s, m, 'l' + i);
  const [p, setP] = useState(0), [max, setMax] = useState(ja ? 4 : 0), [viu, setViu] = useState(ja), [humor, setHumor] = useState('feliz');
  const vai = (n) => { setP(n); setMax(Math.max(max, n)); setHumor('feliz'); som('abrir'); scrollTo({ top: 0 }); };
  const fim = () => { ganharXP(`m${m}.l${i}.at`, 10, 'Atividade concluída'); vai(4); };
  const textos = [[l.t, ...l.e, l.x], ['No dia a dia.', l.dia, 'Na Matemática.', l.mat], viu ? [l.pq, ...l.ps.flat()] : [l.pq, ...l.ps[0]], [l.at.q || l.at.m?.[0].q], ['O que você aprendeu.', l.rs]][p];
  useNarracao(textos, p);
  useEffect(() => { if (p === 4 && !ja) concluirEtapa(m, 'l' + i, `lição "${l.t}"`); if (ja) marcarRevisado(m); }, [p]);
  const fala = ['Leia com calma. Se precisar, toque em Ouvir.', 'Onde isso aparece de verdade? Veja só.', 'Tente adivinhar cada passo antes de mostrar.', 'Agora é com você. Pode mexer à vontade!', 'Lição concluída! Guarde esta ideia.'][p];
  return (
    <Palco m={m} quem={w.guia} humor={p === 3 ? humor : 'feliz'} fala={fala} voltar={sair} titulo={l.t}>
      <nav className="abas" aria-label="Partes da lição">{PAG.map((t, k) => <button type="button" key={t} disabled={k > max} aria-current={k === p ? 'step' : undefined} onClick={() => vai(k)}>{t}</button>)}</nav>
      <div className="pagina" key={p}>
        {l.extra && p === 0 && <div className="extra"><b>Explicação didática adicional</b><p>Esta lição complementa o livro, que não desenvolve este assunto em um tópico próprio.</p></div>}
        {p === 0 && <>{l.e.slice(0, 1).map((t) => <p key={t} className="destaque"><T>{t}</T></p>)}<Visual v={l.vis} />{l.e.slice(1).map((t) => <p key={t}><T>{t}</T></p>)}{l.x && <Extra>{l.x}</Extra>}</>}
        {p === 1 && <div className="dupla"><div><h2>No dia a dia</h2><p><T>{l.dia}</T></p></div><div><h2>Na Matemática</h2><p><T>{l.mat}</T></p></div></div>}
        {p === 2 && <><h2><T>{l.pq}</T></h2><Passos ps={l.ps} tudo={viu} onTudo={() => setViu(true)} /></>}
        {p === 3 && (l.at.t ? <Exercicio q={l.at} id={`m${m}.l${i}.0`} m={m} l={i} onAcerto={fim} humor={setHumor} /> : <Lab lab={l.at} onFim={fim} />)}
        {p === 4 && <div className="resumo-licao"><p className="destaque"><T>{l.rs}</T></p><Visual v={l.vis} /></div>}
      </div>
      <footer className="rodape">{l.f && <small>Baseado no livro, {l.f}</small>}<Ouvir key={p} textos={textos} />{p > 0 && p < 4 && <button type="button" className="bt claro" onClick={() => vai(p - 1)}>Anterior</button>}{p < 3 && <button type="button" className="bt" disabled={p === 2 && !viu} onClick={() => vai(p + 1)}>{p === 2 ? 'Experimentar' : 'Próximo'}</button>}{p === 4 && <><button type="button" className="bt claro" onClick={sair}>Voltar</button>{seguir && <button type="button" className="bt" onClick={seguir}>Próxima etapa</button>}</>}</footer>
    </Palco>
  );
}
function Descoberta({ m, sair, seguir }) {
  const w = mundo(m), d = w.descoberta, Q = [['O que é?', d.oque], ['Para que serve?', d.serve], ['Como funciona?', d.como], ['Onde aparece no dia a dia?', d.onde], ['Por que aprender?', d.porque]];
  const s = useJogo(), ja = feita(s, m, 'desc'), [ab, setAb] = useState([0]), [c, setC] = useState(0), tudo = ja || ab.length === 5;
  useNarracao(Q[c], c);
  return (
    <Palco m={m} quem={w.guia} fala={tudo ? 'Agora você já sabe para onde vamos!' : 'Escolha uma pergunta. Quero responder todas!'} voltar={sair} titulo="Descobrindo o conceito">
      {w.aviso && <div className="extra"><b>Sobre o conteúdo deste mundo</b><p><T>{w.aviso}</T></p></div>}
      <div className="cartas">{Q.map(([q], i) => <button type="button" key={q} aria-pressed={c === i} className={ab.includes(i) || ja ? 'vista' : ''} onClick={() => { som('abrir'); setC(i); setAb((a) => (a.includes(i) ? a : [...a, i])); }}>{q}</button>)}</div>
      <div className="pagina" key={c}><h2>{Q[c][0]}</h2><p className="destaque"><T>{Q[c][1]}</T></p></div>
      <footer className="rodape"><small>Baseado no livro: {w.fonte}</small><Ouvir key={c} textos={Q[c]} /><button type="button" className="bt" disabled={!tudo} onClick={() => { concluirEtapa(m, 'desc', 'descoberta do conceito'); seguir ? seguir() : sair(); }}>{tudo ? 'Ir para as lições' : `Faltam ${5 - ab.length} perguntas`}</button></footer>
    </Palco>
  );
}
export function Exemplo({ e, tudo, onTudo }) { return <article className="exemplo"><h2>{e.t}</h2><p className="destaque"><T>{e.q}</T></p><Passos ps={e.ps} tudo={tudo} onTudo={onTudo} /><p className="fonte">{e.f}</p></article>; }
function Exemplos({ m, sair, seguir }) {
  const w = mundo(m), ja = feita(useJogo(), m, 'ex'), [i, setI] = useState(0), [v, setV] = useState(ja ? [0, 1, 2] : []), e = w.exemplos[i];
  useNarracao([e.t, e.q], i);
  return (
    <Palco m={m} quem={w.morador} fala="Antes de abrir cada passo, pense: o que você faria agora?" voltar={sair} titulo="Exemplos resolvidos">
      <nav className="abas">{w.exemplos.map((x, k) => <button type="button" key={k} disabled={k > 0 && !v.includes(k - 1)} aria-current={k === i ? 'step' : undefined} onClick={() => setI(k)}>Exemplo {k + 1}</button>)}</nav>
      <div className="pagina" key={i}><Exemplo e={e} tudo={v.includes(i)} onTudo={() => setV((a) => (a.includes(i) ? a : [...a, i]))} />{v.includes(i) && <p className="final"><b>Resposta:</b> <T>{e.a}</T></p>}</div>
      <footer className="rodape"><Ouvir key={i} textos={v.includes(i) ? [e.t, e.q, ...e.ps.flat(), e.a] : [e.t, e.q]} />{i < 2 ? <button type="button" className="bt" disabled={!v.includes(i)} onClick={() => setI(i + 1)}>Próximo exemplo</button> : <button type="button" className="bt" disabled={v.length < 3} onClick={() => { concluirEtapa(m, 'ex', 'exemplos resolvidos'); seguir ? seguir() : sair(); }}>Ir para o desafio</button>}</footer>
    </Palco>
  );
}
function Desafio({ m, sair, seguir }) {
  const w = mundo(m), s = useJogo(), N = w.desafio.length;
  /* Refazer depois de concluído usa um placar à parte; na primeira vez, o avanço fica salvo. */
  const [refaz] = useState(() => feita(obter(), m, 'des')); const [local, setLocal] = useState({});
  const res = refaz ? local : s.desafio[m] || {};
  const [fila, setFila] = useState(() => w.desafio.map((_, i) => i).filter((i) => refaz || !(obter().desafio[m] || {})[i]));
  const [volta, setVolta] = useState(0), [humor, setHumor] = useState('feliz'), [st, setSt] = useState(null); const i = fila[0], q = w.desafio[i];
  useNarracao(q ? [q.q] : [], i + '.' + volta);
  const encerrar = (r) => {
    const bons = Object.values(r).filter((t) => t <= 2).length, e = bons === N ? 3 : bons >= N - 2 ? 2 : 1; setSt(e); som('conquista');
    mudar((a) => ({ estrelas: { ...a.estrelas, [m]: Math.max(e, a.estrelas[m] || 0) } }));
    if (e === 3) darInsignia('tresestrelas');
    if (refaz) { registrar(`${w.nome}: desafio refeito, ${bons} de ${N} em até duas tentativas`); marcarRevisado(m); } else concluirEtapa(m, 'des', 'Desafio do Mundo');
  };
  const acerto = (t0) => {
    /* Quem precisou da resolução volta à questão; isso conta como mais de duas tentativas. */
    const t = volta && desist.has(i) ? 3 : t0, r = { ...res, [i]: t };
    refaz ? setLocal(r) : mudar((a) => ({ desafio: { ...a.desafio, [m]: r } }));
    ganharXP(`m${m}.q${i}`, t === 1 ? 15 : t === 2 ? 12 : 10, 'Questão resolvida');
    const f = fila.slice(1); setFila(f); setHumor('feliz'); setVolta((v) => v + 1); if (!f.length) encerrar(r); scrollTo({ top: 0 });
  };
  const [desist] = useState(() => new Set());
  if (st || !q) return (
    <Palco m={m} quem={w.guia} fala={`Você demonstrou que aprendeu, ${s.nome}!`} titulo="Desafio concluído" voltar={sair}><Confete /><div className="premio"><Estrelas n={st || s.estrelas[m] || 1} /><h2>Todas as {N} questões resolvidas</h2><p>{(st || 1) === 3 ? 'Todas em até duas tentativas. Impressionante!' : 'As estrelas mostram quantas você resolveu em até duas tentativas. Refaça o desafio quando quiser para ganhar mais.'}</p></div><footer className="rodape"><button type="button" className="bt claro" onClick={sair}>Voltar</button>{seguir && <button type="button" className="bt" onClick={() => { if (!feita(obter(), m, 'des')) concluirEtapa(m, 'des', 'Desafio do Mundo'); seguir(); }}>Ir para a conquista</button>}</footer></Palco>);
  const missao = i >= N - 2;
  return (
    <Palco m={m} quem={missao ? w.morador : w.guia} humor={humor} fala={missao ? 'Missão final! Estamos quase recuperando a Página Perdida.' : 'Sem pressa. Aqui o que vale é entender.'} voltar={sair} titulo={missao ? 'Missão final' : 'Desafio do Mundo'}>
      <div className="pontos" role="img" aria-label={`${Object.keys(res).length} de ${N} questões resolvidas`}>{w.desafio.map((_, k) => <i key={k} className={res[k] ? 'ok' : k === i ? 'at' : ''} />)}</div>
      <Exercicio key={i + '.' + volta} q={q} id={`m${m}.des.${i}`} m={m} l={q.l} humor={setHumor} onAcerto={acerto} onDesistir={() => { desist.add(i); setFila([...fila.slice(1), i]); setVolta(volta + 1); setHumor('feliz'); }} />
      <footer className="rodape"><Ouvir key={i} textos={[q.q, ...(q.o || q.s || [])]} /></footer>
    </Palco>
  );
}
export function RevisaoRapida({ w }) {
  return <div className="rev"><section><h2>Ideias principais</h2><ul className="ideias">{w.licoes.map((l) => <li key={l.t}><b>{l.t}</b>{l.extra && <em> (complemento)</em>}<br /><T>{l.rs}</T></li>)}</ul></section><section><h2>Fórmulas e regras</h2><dl className="formulas">{w.formulas.map(([a, b]) => <div key={a}><dt>{a}</dt><dd><T>{b}</T></dd></div>)}</dl></section><section><h2>Erros frequentes</h2><ul className="ef">{w.errosFreq.map(([a, b]) => <li key={a}><p><T>{a}</T></p><p><T>{b}</T></p></li>)}</ul></section></div>;
}
function Conquista({ m, sair }) {
  const w = mundo(m), s = useJogo(), [p, setP] = useState(0);
  const ultimo = m === 7;
  if (p === 2) return <Dialogo m={m} falas={w.final} botao="Receber a medalha" onFim={() => { concluirEtapa(m, 'rev', `mundo concluído, medalha "${w.medalha}"`); som('conquista'); setP(3); }} />;
  if (p === 3) return (
    <Palco m={m} titulo="Mundo restaurado!"><Confete /><div className="premio"><Medalha id={m} /><h2>{w.medalha}</h2><Estrelas n={s.estrelas[m] || 1} /><p>Você recuperou a {m}ª Página Perdida e concluiu {w.nome}.</p><p>{ultimo ? 'As sete Páginas estão reunidas. O Grande Desafio da Matemática foi aberto no mapa!' : <>O caminho para <b>{mundo(m + 1).nome}</b> está aberto.</>}</p><div className="linha"><Personagem id={w.guia} /><Personagem id="heroi" capa={s.capa} /><Personagem id={w.morador} /></div></div><footer className="rodape"><button type="button" className="bt claro" onClick={() => ir(`biblioteca/${m}`)}>Ver na biblioteca</button><button type="button" className="bt" onClick={() => ir('mapa')}>Voltar ao mapa</button></footer></Palco>);
  return (
    <Palco m={m} quem={p ? w.morador : w.guia} fala={p ? 'Uma última atividade para juntar tudo o que você viu.' : 'Releia as ideias principais. Elas ficam sempre na sua biblioteca.'} voltar={sair} titulo={p ? 'Atividade de consolidação' : 'Revisão do mundo'}>
      {p ? <Exercicio q={w.consolida} id={`m${m}.con.0`} m={m} l={0} onAcerto={() => setP(2)} /> : <><RevisaoRapida w={w} /><footer className="rodape"><Ouvir textos={w.licoes.map((l) => l.rs)} /><button type="button" className="bt" onClick={() => { setP(1); scrollTo({ top: 0 }); }}>Fazer a atividade final</button></footer></>}
    </Palco>
  );
}
export default function Etapa({ m, k, bib }) {
  const w = mundo(m), es = etapasDe(w), i = es.findIndex((e) => e.k === k), e = es[i], px = es[i + 1];
  const sair = () => ir(bib ? `biblioteca/${m}` : `mundo/${m}`), seguir = !bib && px ? () => ir(`mundo/${m}/${px.k}`) : null;
  switch (e.tipo) {
    case 'entrada': return <Dialogo m={m} falas={w.intro} cinza={!feita(obter(), m, 'entrada')} botao="Aceitar a missão" onFim={() => { concluirEtapa(m, 'entrada', 'chegada'); seguir ? seguir() : sair(); }} />;
    case 'desc': return <Descoberta {...{ m, sair, seguir }} />;
    case 'licao': return <Licao key={k} i={e.i} {...{ m, sair, seguir }} />;
    case 'ex': return <Exemplos {...{ m, sair, seguir }} />;
    case 'des': return <Desafio {...{ m, sair, seguir }} />;
    default: return <Conquista {...{ m, sair }} />;
  }
}
