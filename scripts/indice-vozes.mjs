/* Atualiza src/dados/gravadas.js com os áudios que existem em public/voz. */
import { readdirSync, writeFileSync } from 'node:fs';
const l = readdirSync(new URL('../public/voz', import.meta.url)).filter((f) => f.endsWith('.mp3')).map((f) => f.slice(0, -4)).sort();
writeFileSync(new URL('../src/dados/gravadas.js', import.meta.url), `/* Gerado por scripts/indice-vozes.mjs: falas que têm áudio gravado. */\nexport default new Set('${l.join(' ')}'.split(' '));\n`);
console.log(l.length, 'falas gravadas');
