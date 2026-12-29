import { useSyncExternalStore } from 'react';
import { MUNDOS, etapasDe, mundo } from '../dados/mundos.js';

const CHAVE = 'aventura-matematica-v1';
export const ESTADO_INICIAL = {
  nome: '', capa: '#f25f4c', xp: 0, etapas: {}, estrelas: {}, revisados: {}, desafio: {}, erros: {}, hist: [], achados: {}, insignias: {}, ganhos: {},
  prova: { atual: null, resultados: [] }, epilogo: false,
  audio: { musica: true, efeitos: true, narracao: false, vMusica: 0.5, vEfeitos: 0.7, vel: 1, narrador: '' },
};
function carregar() {
  try {
    const s = JSON.parse(localStorage.getItem(CHAVE));
    if (s && typeof s === 'object') return { ...ESTADO_INICIAL, ...s, audio: { ...ESTADO_INICIAL.audio, ...s.audio }, prova: { ...ESTADO_INICIAL.prova, ...s.prova } };
  } catch { /* sem armazenamento ou dado corrompido: começa do zero */ }
  return ESTADO_INICIAL;
}
let estado = carregar();
export let salvamentoOk = true;
const ouvintes = new Set(), avisos = new Set();
export const obter = () => estado;
export function mudar(fn) {
  estado = { ...estado, ...fn(estado) };
  try { localStorage.setItem(CHAVE, JSON.stringify(estado)); salvamentoOk = true; } catch { salvamentoOk = false; }
  ouvintes.forEach((f) => f());
}
export const useJogo = () => useSyncExternalStore((f) => { ouvintes.add(f); return () => ouvintes.delete(f); }, obter);
/* Avisos rápidos na tela (XP, insígnias) */
export const ouvirAvisos = (f) => { avisos.add(f); return () => avisos.delete(f); };
const avisar = (a) => avisos.forEach((f) => f(a));

export function registrar(txt) { mudar((s) => ({ hist: [{ ts: Date.now(), txt }, ...s.hist].slice(0, 200) })); }
/* Cada conquista dá pontos uma vez só: repetir atividades é livre, mas não infla a pontuação. */
export function ganharXP(id, n, motivo) {
  if (estado.ganhos[id]) return false;
  mudar((s) => ({ xp: s.xp + n, ganhos: { ...s.ganhos, [id]: 1 } }));
  avisar({ t: 'xp', n, motivo }); return true;
}
export const INSIGNIAS = {
  primeira: ['Primeiro passo', 'Conclua a primeira lição'],
  recomeco: ['Nova tentativa', 'Acerte uma questão que você havia errado'],
  curioso: ['Olhos atentos', 'Encontre 7 curiosidades escondidas nos cenários'],
  tresestrelas: ['Três estrelas', 'Termine um mundo com 3 estrelas'],
  metade: ['Meio caminho', 'Conclua 4 mundos'],
  sete: ['As sete Páginas', 'Conclua os sete mundos'],
  revisor: ['Memória afiada', 'Revise um mundo já concluído'],
  mestre: ['Mestre da Matemática', 'Alcance 80% ou mais na prova final'],
};
export function darInsignia(id) {
  if (estado.insignias[id]) return;
  mudar((s) => ({ insignias: { ...s.insignias, [id]: Date.now() } }));
  avisar({ t: 'insignia', nome: INSIGNIAS[id][0] });
}
export const feita = (s, m, k) => !!s.etapas[m]?.[k];
export function concluirEtapa(m, k, nome) {
  if (feita(estado, m, k)) return;
  mudar((s) => ({ etapas: { ...s.etapas, [m]: { ...s.etapas[m], [k]: Date.now() } } }));
  registrar(`${mundo(m).nome}: ${nome}`);
  ganharXP(`m${m}.${k}`, { l: 20, r: 50 }[k[0]] || 10, nome);
  if (k[0] === 'l') darInsignia('primeira');
  const c = concluidos(estado).length;
  if (c >= 4) darInsignia('metade');
  if (c >= 7) darInsignia('sete');
}
export function anotarErro(id) {
  mudar((s) => ({ erros: { ...s.erros, [id]: { n: (s.erros[id]?.n || 0) + 1, superado: false, ts: Date.now() } } }));
}
export function superarErro(id) {
  if (!estado.erros[id] || estado.erros[id].superado) return;
  mudar((s) => ({ erros: { ...s.erros, [id]: { ...s.erros[id], superado: true } } }));
  darInsignia('recomeco');
}
export const concluido = (s, m) => feita(s, m, 'rev');
export const concluidos = (s) => MUNDOS.filter((m) => concluido(s, m.id));
export const liberado = (s, m) => m === 1 || concluido(s, m - 1);
export function situacao(s, m) {
  if (s.revisados[m] && concluido(s, m)) return 'revisado';
  if (concluido(s, m)) return 'concluido';
  if (!liberado(s, m)) return 'bloqueado';
  return Object.keys(s.etapas[m] || {}).length ? 'andamento' : 'disponivel';
}
export const NOME_SITUACAO = { bloqueado: 'Bloqueado', disponivel: 'Disponível', andamento: 'Em andamento', concluido: 'Concluído', revisado: 'Revisado' };
export const etapaLiberada = (s, m, k) => {
  const es = etapasDe(mundo(m)), i = es.findIndex((e) => e.k === k);
  return liberado(s, m) && i >= 0 && es.slice(0, i).every((e) => feita(s, m, e.k));
};
export const proximaEtapa = (s, m) => etapasDe(mundo(m)).find((e) => !feita(s, m, e.k));
export const mundoAtual = (s) => MUNDOS.find((m) => !concluido(s, m.id)) || null;
const TOTAL = MUNDOS.reduce((t, m) => t + etapasDe(m).length, 0) + 1;
export function resumo(s) {
  const f = MUNDOS.reduce((t, m) => t + etapasDe(m).filter((e) => feita(s, m.id, e.k)).length, 0) + (s.prova.resultados.length ? 1 : 0);
  return {
    pct: f === TOTAL ? 100 : Math.min(99, Math.round((100 * f) / TOTAL)),
    mundos: concluidos(s).length,
    licoes: MUNDOS.reduce((t, m) => t + m.licoes.filter((_, i) => feita(s, m.id, 'l' + i)).length, 0),
    totalLicoes: MUNDOS.reduce((t, m) => t + m.licoes.length, 0),
    desafios: MUNDOS.filter((m) => feita(s, m.id, 'des')).length,
    questoes: Object.values(s.desafio).reduce((t, d) => t + Object.keys(d).length, 0),
  };
}
export const apagarTudo = () => mudar((s) => ({ ...ESTADO_INICIAL, audio: s.audio }));
