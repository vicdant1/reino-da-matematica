/* Música e efeitos sintetizados na hora (WebAudio) e leitura em voz alta (gravada ou do aparelho).
   Nada toca antes do primeiro clique do jogador. */
import { obter } from './progresso.js';
import { chave, paraFala } from './fala.js';
import GRAVADAS from '../dados/gravadas.js';
let ctx = null, gMus, gEfe, tema = null, relogio = null, passo = 0, prox = 0;
export function acordar() {
  if (!ctx) {
    const C = window.AudioContext || window.webkitAudioContext; if (!C) return;
    ctx = new C(); gMus = ctx.createGain(); gEfe = ctx.createGain(); gMus.connect(ctx.destination); gEfe.connect(ctx.destination);
    document.addEventListener('visibilitychange', () => { if (!ctx) return; document.hidden ? ctx.suspend() : ctx.resume(); });
    /* A música da tela atual já tinha sido pedida: começa agora, no primeiro gesto. */
    if (tema !== null) { const t = tema; tema = null; musica(t); }
  }
  if (ctx.state === 'suspended') ctx.resume();
  aplicar();
}
export function aplicar() {
  const a = obter().audio;
  if (ctx) { gMus.gain.setTargetAtTime(a.musica ? a.vMusica * 0.32 : 0, ctx.currentTime, 0.1); gEfe.gain.setTargetAtTime(a.efeitos ? a.vEfeitos * 0.6 : 0, ctx.currentTime, 0.02); }
  if (!a.narracao && !falaPedida) calar();
}
const hz = (n) => 440 * 2 ** ((n - 69) / 12);
function nota(dest, n, t, d, tipo = 'triangle', v = 0.3) {
  const o = ctx.createOscillator(), g = ctx.createGain();
  o.type = tipo; o.frequency.value = hz(n); o.connect(g); g.connect(dest);
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(v, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + d);
  o.start(t); o.stop(t + d + 0.05);
}
/* Cada mundo tem andamento, tom, escala, timbre, melodia (graus da escala) e baixo próprios. */
const MA = [0, 2, 4, 5, 7, 9, 11], ME = [0, 2, 3, 5, 7, 8, 10], PE = [0, 2, 4, 7, 9], LI = [0, 2, 4, 6, 7, 9, 11], DO = [0, 2, 3, 5, 7, 9, 10], MI = [0, 2, 4, 5, 7, 9, 10];
const _ = null;
const TEMAS = {
  0: { bpm: 92, tom: 60, e: MA, o: 'triangle', m: [0, _, 2, _, 4, _, 2, _, 5, _, 4, 2, 1, _, _, _, 0, _, 2, _, 4, _, 7, _, 6, _, 4, _, 4, _, _, _], b: [0, 3, 4, 0] },
  1: { bpm: 100, tom: 62, e: MA, o: 'triangle', m: [0, 2, 4, _, 4, 5, 4, _, 2, _, 1, 2, 3, _, 1, _, 0, 2, 4, _, 7, _, 5, 4, 3, _, 1, _, 0, _, _, _], b: [0, 4, 5, 3] },
  2: { bpm: 116, tom: 57, e: DO, o: 'square', v: 0.45, m: [0, _, 0, 4, _, 3, _, 2, 0, _, 0, 5, _, 4, _, _, 0, _, 0, 6, _, 5, _, 4, 3, _, 2, _, 1, _, _, _], b: [0, 0, 5, 6] },
  3: { bpm: 108, tom: 67, e: PE, o: 'triangle', m: [0, _, 2, 3, _, 2, 4, _, 3, _, 2, _, 1, 2, _, _, 0, _, 2, 3, _, 4, 5, _, 4, 3, 2, _, 0, _, _, _], b: [0, 3, 0, 3] },
  4: { bpm: 80, tom: 57, e: ME, o: 'sine', v: 1.3, m: [0, _, _, 2, 4, _, _, _, 3, _, _, 2, 1, _, _, _, 2, _, _, 4, 6, _, 5, _, 4, _, _, _, _, _, _, _], b: [0, 5, 3, 4] },
  5: { bpm: 112, tom: 65, e: MI, o: 'triangle', m: [0, 2, _, 4, _, 6, 5, _, 4, _, 2, _, 4, _, _, _, 3, 5, _, 7, _, 5, 4, _, 2, _, 1, _, 0, _, _, _], b: [0, 0, 3, 4] },
  6: { bpm: 90, tom: 60, e: DO, o: 'triangle', m: [4, _, 4, 5, 4, _, 2, _, 3, _, 3, 4, 3, _, 1, _, 2, _, 2, 3, 4, _, 6, _, 5, 4, 2, _, 0, _, _, _], b: [0, 6, 3, 0] },
  7: { bpm: 74, tom: 64, e: LI, o: 'sine', v: 1.3, m: [0, _, 4, _, 7, _, 8, _, 6, _, _, _, 4, _, _, _, 1, _, 5, _, 8, _, 9, _, 7, _, _, _, _, _, _, _], b: [0, 1, 0, 4] },
  8: { bpm: 120, tom: 62, e: ME, o: 'triangle', m: [0, _, 0, _, 4, _, _, 3, 2, _, 0, _, 2, _, _, _, 5, _, 4, _, 3, _, 2, _, 1, _, _, 1, 0, _, _, _], b: [0, 5, 3, 4] },
};
export function musica(id) {
  if (tema === id && relogio) return;
  tema = id; passo = 0; if (!ctx) return;
  clearInterval(relogio); prox = ctx.currentTime + 0.1; relogio = setInterval(tocar, 60);
}
function tocar() {
  const T = TEMAS[tema]; if (!T || ctx.state !== 'running') return;
  if (prox < ctx.currentTime - 1) prox = ctx.currentTime + 0.05;
  while (prox < ctx.currentTime + 0.25) {
    const p = passo % 32, c = 30 / T.bpm, g = T.m[p], n = T.e.length, grau = (x) => T.tom + T.e[((x % n) + n) % n] + 12 * Math.floor(x / n);
    /* A melodia descansa em uma a cada três voltas para não cansar. */
    if (obter().audio.musica) {
      if (g !== null && Math.floor(passo / 32) % 3 !== 2) nota(gMus, grau(g), prox, c * 1.8, T.o, 0.16 * (T.v || 1));
      const b = T.b[Math.floor(p / 8)];
      if (p % 8 === 0) nota(gMus, grau(b) - 24, prox, c * 6, 'sine', 0.4);
      if (p % 4 === 2) [0, 2, 4].forEach((x) => nota(gMus, grau(b + x) - 12, prox, c * 2.6, 'sine', 0.07));
    }
    prox += c; passo++;
  }
}
const EF = {
  toque: () => [[76, 0, 0.07, 'sine', 0.25]],
  abrir: () => [[67, 0, 0.12, 'triangle', 0.3], [72, 0.06, 0.16, 'triangle', 0.3]],
  certo: () => [[72, 0, 0.16, 'triangle', 0.4], [76, 0.09, 0.16, 'triangle', 0.4], [79, 0.18, 0.3, 'triangle', 0.4]],
  errado: () => [[62, 0, 0.18, 'sine', 0.4], [58, 0.14, 0.3, 'sine', 0.4]],
  achado: () => [[84, 0, 0.12, 'sine', 0.3], [88, 0.07, 0.12, 'sine', 0.3], [91, 0.14, 0.12, 'sine', 0.3], [96, 0.21, 0.4, 'sine', 0.3]],
  conquista: () => [60, 64, 67, 72, 76, 79, 84].map((n, i) => [n, i * 0.1, 0.5, 'triangle', 0.35]).concat([72, 76, 79].map((n) => [n, 0.8, 1.2, 'triangle', 0.25])),
};
export function som(k) { if (!ctx || !obter().audio.efeitos) return; EF[k]().forEach(([n, t, d, o, v]) => nota(gEfe, n, ctx.currentTime + t, d, o, v)); }

let falaPedida = false;
export const temVoz = () => typeof speechSynthesis !== 'undefined';
/* Da melhor para a pior: neurais do Edge, Google, versões aprimoradas, a Luciana comum e, por último, as robóticas da Apple. */
const nota_ = ({ name: n }) => (/natural|neural/i.test(n) ? 5 : /google/i.test(n) ? 4 : /premium|enhanced|aprimorad/i.test(n) ? 4.5 : /luciana|felipe|fernanda/i.test(n) ? 3 : /^(eddy|flo|grandma|grandpa|reed|rocko|sandy|shelley)\b/i.test(n) ? 0 : 2);
export const vozesBR = () => (temVoz() ? speechSynthesis.getVoices().filter((v) => /^pt[-_]BR/i.test(v.lang)).sort((a, b) => nota_(b) - nota_(a)) : []);
/* Voz gravada (pasta "voz", ao lado do jogo). Onde não há gravação, como na prova, fala a voz do aparelho. */
const temGravacao = (t) => !obter().audio.narrador && GRAVADAS.has(chave(t));
let toca = null, vez = 0;
const abaixar = (sim) => { if (ctx) { const a = obter().audio; gMus.gain.setTargetAtTime(a.musica ? a.vMusica * 0.32 * (sim ? 0.35 : 1) : 0, ctx.currentTime, 0.15); } };
export const podeFalar = (textos) => temVoz() || [].concat(textos).filter(Boolean).every((p) => temGravacao(p.chave || p));
export function calar() { vez++; falaPedida = false; if (toca) { toca.onended = toca.onerror = null; toca.pause(); } if (temVoz()) speechSynthesis.cancel(); abaixar(false); }
/* Cada parte é um texto, ou { chave, texto } quando o texto na tela leva o nome do jogador. */
export function falar(partes, { pedido = false, fim } = {}) {
  if (!pedido && !obter().audio.narracao) return false;
  calar(); falaPedida = pedido; const eu = vez, l = [].concat(partes).filter(Boolean);
  if (l.length) abaixar(true);
  const gravada = l.every((p) => temGravacao(p.chave || p)); // uma leitura não mistura duas vozes
  const seguir = (i) => {
    if (eu !== vez) return;
    if (i >= l.length) { falaPedida = false; abaixar(false); fim?.(); return; }
    const p = l[i], k = p.chave || p, prox = () => seguir(i + 1);
    const aparelho = () => {
      if (eu !== vez) return; if (!temVoz()) return prox();
      const u = new SpeechSynthesisUtterance(paraFala(p.texto || p)), vozes = vozesBR(), voz = vozes.find((v) => v.voiceURI === obter().audio.narrador) || vozes[0];
      u.lang = 'pt-BR'; if (voz) u.voice = voz; u.rate = obter().audio.vel; u.onend = u.onerror = prox; speechSynthesis.speak(u);
    };
    if (!gravada) return aparelho();
    let caiu = false; const falhou = () => { if (!caiu && eu === vez) { caiu = true; aparelho(); } };
    toca ||= new Audio(); toca.onended = prox; toca.onerror = falhou; toca.src = `./voz/${chave(k)}.mp3`; toca.playbackRate = toca.defaultPlaybackRate = obter().audio.vel;
    toca.play().catch((e) => e.name !== 'AbortError' && falhou());
  };
  seguir(0); return true;
}
