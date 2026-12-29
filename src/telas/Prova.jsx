import { useEffect, useState } from 'react';
import T from '../comp/Texto.jsx';
import Questao from '../comp/Questao.jsx';
import Personagem from '../comp/Personagem.jsx';
import { Confete, Dialogo, Ic, Ouvir, Palco, ir, useNarracao } from '../comp/ui.jsx';
import { MUNDOS, mundo } from '../dados/mundos.js';
import { EPILOGO } from '../dados/historia.js';
import { NIVEIS, classificacao, gerarProva, marca } from '../dados/prova.js';
import { completo, correto, gabarito, respostaTexto, valorInicial } from '../nucleo/correcao.js';
import { concluidos, darInsignia, ganharXP, mudar, registrar, useJogo } from '../nucleo/progresso.js';
import { som } from '../nucleo/audio.js';
const at = (f) => mudar((s) => ({ prova: { ...s.prova, atual: f(s.prova.atual) } }));
function Resultado({ res }) {
  const s = useJogo(), [ver, setVer] = useState(false), [ep, setEp] = useState(false);
  if (ep) return <Dialogo falas={EPILOGO} botao="Fim da história" onFim={() => { mudar(() => ({ epilogo: true })); setEp(false); }} />;
  const dom = res.itens.filter((x) => x.ok), rev = res.itens.filter((x) => !x.ok);
  const fracos = MUNDOS.map((m) => [m, res.itens.filter((x) => x.m === m.id && x.ok).length]).sort((a, b) => a[1] - b[1]).filter(([, n]) => n < 4);
  return (
    <Palco m={7} titulo="Resultado do Grande Desafio">
      {res.pct >= 60 && <Confete />}
      <div className="premio"><Personagem id="heroi" capa={s.capa} humor={res.pct >= 60 ? 'feliz' : 'pensa'} /><p>Sua classificação</p><h2>{res.classe}</h2>
        <p>{res.pct >= 80 ? 'Você domina os conteúdos da aventura e sabe aplicá-los. Parabéns!' : res.pct >= 60 ? 'Você tem uma base firme. Com mais uma revisão, chega a Mestre.' : 'Você já percorreu os sete mundos. Agora é hora de fortalecer alguns pontos e tentar de novo.'}</p></div>
      <dl className="placar"><div><dt>Nota final</dt><dd>{(res.acertos / 3.5).toFixed(1).replace('.', ',')}</dd></div><div><dt>Acertos</dt><dd>{res.pct}%</dd></div><div><dt>Certas</dt><dd>{res.acertos}</dd></div><div><dt>Erradas ou em branco</dt><dd>{35 - res.acertos}</dd></div></dl>
      <h2>Desempenho em cada mundo</h2>
      <ul className="desemp">{MUNDOS.map((m) => { const n = res.itens.filter((x) => x.m === m.id && x.ok).length; return <li key={m.id}><span>{m.nome}</span><i><b style={{ width: n * 20 + '%' }} /></i><span>{n} de 5</span></li>; })}</ul>
      <div className="dupla"><div><h2>Conceitos dominados</h2>{dom.length ? <ul>{dom.map((x) => <li key={x.k}>{x.k}</li>)}</ul> : <p>Nenhum desta vez. A biblioteca é um ótimo ponto de partida.</p>}</div><div><h2>Para revisar</h2>{rev.length ? <ul>{rev.map((x) => <li key={x.k}><button type="button" className="link" onClick={() => ir(`mundo/${x.m}/l${x.l}/b`)}>{x.k}</button></li>)}</ul> : <p>Nada pendente: você acertou tudo!</p>}</div></div>
      <h2>Recomendações para você</h2>
      <ul className="ideias">{fracos.length ? fracos.slice(0, 3).map(([m, n]) => { const l = [...new Set(res.itens.filter((x) => x.m === m.id && !x.ok).map((x) => m.licoes[x.l].t))]; return <li key={m.id}><b>{m.nome} ({n} de 5).</b> Reveja {l.map((t) => `"${t}"`).join(' e ')} e depois refaça o desafio desse mundo. <button type="button" className="link" onClick={() => ir('biblioteca/' + m.id)}>Abrir na biblioteca</button></li>; }) : <li>Seu desempenho foi equilibrado em todos os mundos. Para manter a memória afiada, use a Revisão Rápida de vez em quando.</li>}</ul>
      {ver && <ol className="correcao">{res.itens.map((x, i) => <li key={i} className={x.ok ? 'ok' : 'nao'}><p><b><T>{x.q}</T></b></p><p>Sua resposta: <T>{x.sua}</T></p>{!x.ok && <p>Resposta correta: <T>{x.certa}</T></p>}<p><T>{x.r}</T></p></li>)}</ol>}
      <footer className="rodape">{res.itens[0].q && <button type="button" className="bt claro" onClick={() => setVer(!ver)}>{ver ? 'Esconder a correção' : 'Ver a correção comentada'}</button>}<button type="button" className="bt claro" onClick={() => setEp(true)}>{s.epilogo ? 'Rever o final da história' : 'Ver o final da história'}</button><button type="button" className="bt claro" onClick={() => ir('biblioteca')}>Ir para a biblioteca</button><button type="button" className="bt" onClick={() => { iniciar(); scrollTo(0, 0); }}>Fazer uma nova prova</button></footer>
    </Palco>
  );
}
/* A prova nova não repete nenhuma questão da anterior. */
const iniciar = () => mudar((s) => { const qs = gerarProva(Math.random, s.prova.ultima); return { prova: { ...s.prova, ultima: qs.map(marca), atual: { qs, v: qs.map(valorInicial), marc: {}, i: 0 } } }; });
export default function Prova() {
  const s = useJogo(), a = s.prova.atual, [grade, setGrade] = useState(false), [conf, setConf] = useState(false), [ver, setVer] = useState(false);
  const q = a?.qs[a.i]; useNarracao(q && !grade ? [q.q] : [], a ? a.i + '' + grade : 'x');
  useEffect(() => { scrollTo(0, 0); }, [a?.i, grade]);
  if (concluidos(s).length < 7) return <Palco m={0} quem="coruja" humor="pensa" fala="Ainda não é a hora, mas falta pouco!" titulo="O Grande Desafio" voltar={() => ir('mapa')}><h2>A Prova Final está bloqueada</h2><p>Conclua os sete mundos para abrir. Você já concluiu {concluidos(s).length}.</p></Palco>;
  if (!a && s.prova.resultados.length && !ver) return <Resultado res={s.prova.resultados[0]} />;
  if (!a) return (
    <Palco m={7} quem="borrao" fala="Prometo não borrar nada desta vez. Boa sorte!" titulo="O Grande Desafio da Matemática" voltar={() => ir('mapa')}>
      <h2>Como funciona</h2><ul className="ideias"><li>São 35 questões, 5 de cada mundo, em três níveis de dificuldade.</li><li>Você pode avançar, voltar e marcar questões para revisar.</li><li>As respostas certas só aparecem depois que você finalizar.</li><li>Não há limite de tempo. Se fechar o jogo, a prova continua de onde parou.</li><li>Cada prova é diferente: os números e as situações mudam.</li></ul>
      <footer className="rodape"><button type="button" className="bt" onClick={() => { som('conquista'); iniciar(); }}>Iniciar a prova</button></footer>
    </Palco>);
  const resp = a.qs.map((x, i) => completo(x, a.v[i])), n = resp.filter(Boolean).length, vai = (i) => { at((p) => ({ ...p, i })); setGrade(false); setConf(false); };
  const finalizar = () => {
    const itens = a.qs.map((x, i) => ({ m: x.m, l: x.l, k: x.k, n: x.n, ok: correto(x, a.v[i]), q: x.q, sua: respostaTexto(x, a.v[i]), certa: gabarito(x), r: x.r }));
    const acertos = itens.filter((x) => x.ok).length, pct = Math.round((100 * acertos) / 35), classe = classificacao(pct);
    /* Só a prova mais recente guarda a correção completa, para não lotar o armazenamento. */
    mudar((z) => ({ prova: { ...z.prova, atual: null, resultados: [{ ts: Date.now(), acertos, pct, classe, itens }, ...z.prova.resultados.map((r) => ({ ...r, itens: r.itens.map(({ m, l, k, n: nv, ok }) => ({ m, l, k, n: nv, ok })) }))].slice(0, 20) } }));
    registrar(`Prova final: ${acertos} de 35 (${pct}%)`); ganharXP('prova', 100, 'Prova final concluída'); if (pct >= 80) darInsignia('mestre'); som('conquista'); setConf(false); setGrade(false); setVer(false); scrollTo(0, 0);
  };
  if (grade) return (
    <Palco m={7} titulo="Revisar respostas"><p>{n} de 35 respondidas. Toque em um número para voltar à questão.</p>
      <div className="grade-prova">{MUNDOS.map((m) => <div key={m.id}><span>{m.nome}</span>{a.qs.map((x, i) => x.m === m.id && <button type="button" key={i} className={`${resp[i] ? 'on' : ''} ${a.marc[i] ? 'marc' : ''}`} aria-label={`Questão ${i + 1}, ${resp[i] ? 'respondida' : 'em branco'}${a.marc[i] ? ', marcada para revisar' : ''}`} onClick={() => vai(i)}>{i + 1}{a.marc[i] && <Ic n="marca" />}</button>)}</div>)}</div>
      {conf ? <div className="extra"><b>Finalizar a prova?</b><p>{n < 35 ? `Há ${35 - n} ${35 - n === 1 ? 'questão' : 'questões'} em branco, que ${35 - n === 1 ? 'contará' : 'contarão'} como erro. ` : ''}Depois de finalizar, as respostas não podem ser mudadas.</p><div className="linha"><button type="button" className="bt claro" onClick={() => setConf(false)}>Continuar revisando</button><button type="button" className="bt" onClick={finalizar}>Finalizar agora</button></div></div>
        : <footer className="rodape"><button type="button" className="bt claro" onClick={() => setGrade(false)}>Voltar às questões</button><button type="button" className="bt" onClick={() => setConf(true)}>Finalizar prova</button></footer>}
    </Palco>);
  return (
    <Palco m={7} titulo="O Grande Desafio" voltar={() => ir('mapa')}>
      <div className="prova-cab"><b>Questão {a.i + 1} de 35</b><span>{mundo(q.m).nome}</span><span className={`nivel n${q.n}`}>{NIVEIS[q.n]}</span><button type="button" className={`bt fino ${a.marc[a.i] ? 'marcado' : ''}`} aria-pressed={!!a.marc[a.i]} onClick={() => at((p) => ({ ...p, marc: { ...p.marc, [p.i]: !p.marc[p.i] } }))}><Ic n="marca" />{a.marc[a.i] ? 'Marcada' : 'Marcar para revisar'}</button></div>
      <progress value={n} max={35} aria-label="Questões respondidas" />
      <div className="pagina" key={a.i}><Questao q={q} v={a.v[a.i]} set={(x) => at((p) => ({ ...p, v: p.v.map((y, i) => (i === p.i ? x : y)) }))} /></div>
      <footer className="rodape"><Ouvir key={a.i} textos={[q.q, ...(q.o || q.s || [])]} /><button type="button" className="bt claro" disabled={!a.i} onClick={() => vai(a.i - 1)}>Anterior</button><button type="button" className="bt claro" onClick={() => setGrade(true)}>Ver todas</button><button type="button" className="bt" onClick={() => (a.i < 34 ? vai(a.i + 1) : setGrade(true))}>{a.i < 34 ? 'Próxima' : 'Revisar e finalizar'}</button></footer>
    </Palco>
  );
}
