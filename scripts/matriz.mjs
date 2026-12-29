/* Gera docs/matriz-de-conteudos.md a partir do conteúdo do jogo, para os dois nunca divergirem. */
import { writeFileSync } from 'node:fs';
import { MUNDOS } from '../src/dados/mundos.js';
/* Exercícios do livro relacionados a cada lição (página impressa e número). */
const EX = [
  ['—', 'p. 27, nº 3 a 5', 'p. 19, nº 1 a 3; p. 20, nº 4 a 8', '—', 'p. 27, nº 1 e 2', 'p. 28, nº 6 a 10', 'p. 27–28, nº 3 a 10'],
  ['p. 43, nº 1 e 3', 'p. 43, nº 2 e 3', 'p. 43, nº 4', 'p. 43, nº 4', 'p. 45–46, nº 14 e 15', '—', '—'],
  ['—', 'p. 44, nº 5 e 6', 'p. 44, nº 7', '—', 'p. 44, nº 8', 'p. 44, nº 8', 'p. 44, nº 8'],
  ['—', 'p. 53, nº 1', 'p. 53, nº 1a e 1b', 'p. 53, nº 1c a 1g', 'p. 53, nº 2', 'p. 53, nº 3', 'p. 64–65, nº 1 e 5 a 12'],
  ['p. 89–90, nº 13', '—', 'p. 88, nº 1 a 3', 'p. 88, nº 4', 'p. 88, nº 5; p. 89, nº 9', '—'],
  ['—', 'p. 88, nº 1 a 3; p. 89, nº 11 e 12', 'p. 88, nº 4', 'p. 88, nº 5 e 6', 'p. 88, nº 7 e 8; p. 89, nº 9', 'p. 89–90, nº 10, 14 e 15'],
  ['p. 45, nº 11', 'p. 45–46, nº 12, 13 e 16', 'p. 47, nº 21 a 23', 'p. 73, nº 1 e 2', 'p. 73–74, nº 3 e 4', 'p. 74, nº 6 a 8', 'p. 74, nº 9 e 10'],
];
const c = (t) => String(t).replace(/\*\*/g, '').replace(/\{([^{}/]+)\/([^{}]+)\}/g, '($1)/($2)').replace(/\|/g, '\\|');
let o = `# Matriz de conteúdos

Fonte: MACEDO, L. R. D. de; CASTANHEIRA, N. P.; ROCHA, A. *Tópicos de Matemática Aplicada*. Ibpex.
As páginas citadas são as **impressas** no livro (página do PDF = impressa + 2).
"Complemento" indica explicação didática adicional, que aparece identificada assim também dentro do jogo.
Este arquivo é gerado por \`npm run matriz\`.

`;
MUNDOS.forEach((w, k) => {
  if (EX[k].length !== w.licoes.length) throw new Error('exercícios faltando no mundo ' + w.id);
  o += `## Mundo ${w.id}: ${w.nome}\n\n**Tema:** ${w.tema}. **Fonte:** ${w.fonte}.\n\n${w.aviso ? `> ${c(w.aviso)}\n\n` : ''}| Conceito | Definição usada no jogo | Exemplo | Livro | Exercícios relacionados no livro |\n|---|---|---|---|---|\n`;
  w.licoes.forEach((l, i) => { o += `| ${c(l.t)} | ${c(l.rs)} | ${c(l.mat)} | ${l.f || '**Complemento**'}${l.x ? ' (com nota complementar)' : ''} | ${EX[k][i]} |\n`; });
  o += `\n**Fórmulas e regras**\n\n${w.formulas.map(([a, b]) => `- ${a}: ${c(b)}`).join('\n')}\n\n**Exemplos resolvidos**\n\n${w.exemplos.map((e) => `- ${e.t}. ${e.f}.`).join('\n')}\n\n`;
});
o += `## Limites e observações

### Mundo 2: limite do material
O livro não desenvolve sistemas de numeração em um tópico próprio. O núcleo do mundo usa o que o livro traz
(números relativos, primos, m.m.c. e potências de 10). As lições de sistema decimal, binário e romano são complemento.

### Outros complementos
- Comparação de frações (Mundo 3) e unidades de comprimento (Mundo 5).
- Conversão de m² para cm² e validade da fórmula da área para qualquer triângulo (Mundo 6).
- As curiosidades escondidas nos cenários.

### No livro, mas fora dos sete temas
Sistemas de equações, equações do 2º grau e inequações (cap. 5, p. 58 a 63) e os capítulos 8 a 13
(volume, funções, limites, derivadas e integrais) não viraram lições.

### Pontos do livro que merecem atenção
| Página | O que está no livro | Como o jogo trata |
|---|---|---|
| 38 | Propriedade impressa como (a · b)ⁿ = aⁿ · aⁿ | Usa (a · b)ⁿ = aⁿ · bⁿ |
| 40 | √81 = +9 ou −9 | Usa a convenção atual, √81 = 9, e explica a diferença |
| 72 | "log5 256", em que o expoente se confunde com o número | Lê como log₅ 25⁶ |
| 78 | "b = 6" descrito como altura | Trata b como base |
| Respostas | Cap. 5, nº 13h: −4 | A equação 2x² − 8x = 0 tem raízes 0 e 4. Não é usada no jogo |

### Direitos autorais
O livro proíbe a reprodução sem autorização. As explicações do jogo foram escritas para ele, com indicação de página.
Alguns exemplos usam enunciados adaptados ou números do livro e trazem o crédito. Vale obter autorização da editora
antes de publicar ou distribuir o jogo.
`;
writeFileSync(new URL('../docs/matriz-de-conteudos.md', import.meta.url), o);
console.log('docs/matriz-de-conteudos.md gerado');
