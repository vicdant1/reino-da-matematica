/* Lista tudo o que tem voz gravada: histórias, lições, exemplos, desafios e curiosidades.
   A prova fica de fora, porque os números mudam a cada tentativa. */
import { MUNDOS } from '../src/dados/mundos.js';
import { PROLOGO, EPILOGO } from '../src/dados/historia.js';
import { chave, paraFala, semNome } from '../src/nucleo/fala.js';
const V = { zero: ['pf_dora', 1], loga: ['pf_dora', 0.94], fatia: ['pf_dora', 1.05], coruja: ['pf_dora', 0.92], caixa: ['pf_dora', 1.08], trena: ['pf_dora', 0.92], telha: ['pf_dora', 1], dezena: ['pf_dora', 1.1], abaco: ['pm_alex', 1], nino: ['pm_alex', 1.05], cerca: ['pm_alex', 1.08], cavaleiro: ['pm_alex', 0.94], broto: ['pm_alex', 1.1], coco: ['pm_santa', 1], borrao: ['pm_santa', 0.95] };
const NARRA = ['pf_dora', 0.96], lista = new Map();
const por = (t, [v, s] = NARRA) => { if (typeof t !== 'string' || !t) return; const k = chave(t); const a = lista.get(k); if (a && a.o !== t) throw new Error('chave repetida: ' + t); if (!a) lista.set(k, { k, v, s, o: t, t: paraFala(semNome(t)) }); };
const conversa = (fs) => fs.forEach(([q, t]) => { if (!V[q]) throw new Error('sem voz: ' + q); por(t, V[q]); });
conversa(PROLOGO); conversa(EPILOGO);
['No dia a dia.', 'Na Matemática.', 'O que você aprendeu.', 'O que é?', 'Para que serve?', 'Como funciona?', 'Onde aparece no dia a dia?', 'Por que aprender?', 'Narração ligada.', 'Esta é a velocidade da minha voz.', 'Olá! Vamos aprender Matemática juntos?'].forEach((t) => por(t));
for (const w of MUNDOS) {
  conversa(w.intro); conversa(w.final);
  Object.values(w.descoberta).forEach((t) => por(t));
  for (const l of w.licoes) [l.t, ...l.e, l.x, l.dia, l.mat, l.pq, ...l.ps.flat(), l.at.q || l.at.m[0].q, l.rs].forEach((t) => por(t));
  for (const e of w.exemplos) [e.t, e.q, ...e.ps.flat(), e.a].forEach((t) => por(t));
  for (const q of w.desafio) [q.q, ...(q.o || q.s || [])].forEach((t) => por(t));
  w.curiosidades.flat().forEach((t) => por(t));
}
export const FALAS = [...lista.values()];
if (process.argv[1]?.endsWith('falas.mjs')) console.log(JSON.stringify(FALAS));
