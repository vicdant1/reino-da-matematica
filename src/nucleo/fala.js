/* Transforma a notação do jogo em texto que a voz consiga ler. */
const ORD = { 2: 'meio', 3: 'terço', 4: 'quarto', 5: 'quinto', 6: 'sexto', 7: 'sétimo', 8: 'oitavo', 9: 'nono', 10: 'décimo' };
const UN = { mm: 'milímetro', cm: 'centímetro', dm: 'decímetro', km: 'quilômetro', m: 'metro' };
const SIM = { '∈': ' pertence a ', '∉': ' não pertence a ', '⊂': ' está contido em ', '⊄': ' não está contido em ', '∪': ' união ', '∩': ' interseção ', '∅': ' conjunto vazio ', '⇔': ' equivale a ', '↔': ' com ', '→': ', então ', '≠': ' diferente de ', '≤': ' menor ou igual a ', '≥': ' maior ou igual a ', '<': ' menor que ', '>': ' maior que ', '=': ' igual a ', '·': ' vezes ', '×': ' vezes ', '+': ' mais ', '±': ' mais ou menos ', '−': ' menos ', '≈': ' aproximadamente ', 'ℕ': 'naturais', 'ℤ': 'inteiros', 'ℚ': 'racionais', '𝕀': 'irracionais', 'ℝ': 'reais', 'ℂ': 'complexos', 'ℓ': 'lado', 'π': 'pi', '%': ' por cento', '°C': ' graus Celsius', '°': ' graus', '…': '... ' };
/* Frases que falam do próprio símbolo e não funcionam na troca automática. */
const FRASES = [['(m.m.c.)', ''], ['século IX', 'século nove'], ['100 (log 2) e 1.000 (log 3)', '100, de logaritmo igual a 2, e 1.000, de logaritmo igual a 3'], ['Euler, e = ', 'Euler, igual a '], ['ln é base e.', 'ln é na base do número de Euler.'], ['então e ∈ V', 'então a vogal "é" ∈ V'], ['∈ significa "pertence" e ∉ significa "não pertence"', 'um símbolo significa "pertence" e outro, riscado, significa "não pertence"'], ['Escrevemos A ⊂ B e lemos "A está contido em B"', 'Lemos "A está contido em B"'], ['∈ liga elemento', '"pertence" liga elemento'], ['⊂ liga conjunto', '"está contido" liga conjunto'], ['criou o =', 'criou o sinal de igual'], ['símbolo √ indica', 'símbolo de raiz indica'], ['O sinal < ', 'O sinal de menor '], ['O sinal ≤ ', 'O sinal de menor ou igual '], ['O símbolo ∉ ', 'O símbolo riscado '], ['O símbolo ⊂ ', 'O símbolo de "está contido" ']];
const plural = (n) => !/^(1|o|do|no|um|cada|por)$/i.test(n);
export function paraFala(s) {
  let t = String(s).replace(/\*\*/g, '');
  if (UN[t]) return UN[t] + 's';
  for (const [a, b] of FRASES) t = t.split(a).join(b);
  t = t.replace(/m\.m\.c\.(?=\s+[A-ZÀ-Ú]|$)/g, 'mínimo múltiplo comum.').replace(/m\.m\.c\.\(/g, 'mínimo múltiplo comum de (').replace(/m\.m\.c\./g, 'mínimo múltiplo comum');
  /* Símbolo entre parênteses logo depois da palavra: já foi dito. */
  t = t.replace(/ \((?:∅|ℕ|ℤ|ℚ|𝕀|ℝ|ℂ|∪|∩|⊂|ℓ|pi|mm|cm|m|km)\)/gu, '').replace(/[∈∉⊂⊄∪∩] \(([^()]*)\)/g, '$1').replace(/conjunto vazio: ∅/, 'conjunto vazio: um zero cortado').replace(/\{\s*\}/g, 'chaves vazias').replace(/lado inclinado ℓ/g, 'lado inclinado');
  t = t.replace(/\{…, /g, '{').replace(/(\d), …/g, '$1 e assim por diante').replace(/(\d)…/g, '$1 e assim por diante').replace(/ \| /g, ' tal que ').replace(/: → /g, ': ');
  t = t.replace(/(\d)\.(?=\d{3}(?!\d))/g, '$1').replace(/(\S) : (?=\S)/g, '$1 dividido por ');
  t = t.replace(/\b[01]{4}(?= em binário)|(?<=em binário, )[01]{4}/g, (x) => [...x].join(' ')).replace(/\b(XIV|IV|IX)\b/g, (x) => [...x].join(' '));
  t = t.replace(/(^|[^\d,.])(\d+) \{(\d+)\/(\d+)\}/g, (_, x, n, a, b) => `${x}${n} ${n === '1' ? 'inteiro' : 'inteiros'} e {${a}/${b}}`);
  t = t.replace(/\{(\d+)\/(\d+)\}/g, (_, a, b) => (ORD[b] ? `${a} ${ORD[b]}${+a > 1 ? 's' : ''}` : `${a} sobre ${b}`));
  t = t.replace(/\{([^{},\/]+)\/([^{},\/]+)\}/g, '$1 sobre $2');
  t = t.replace(/(co)?log_(\d+|[a-z]) \(([^()]*)\)/g, (_, c, b, x) => `${c || ''}logaritmo de ${x} na base ${b}`);
  t = t.replace(/(co)?log_(\d+|[a-z]) ([^\s()]+?)(?=[.,;:?!"]*(?:[\s)}]|$))/g, (_, c, b, x) => `${c || ''}logaritmo de ${x} na base ${b}`);
  t = t.replace(/√\[3\]\(([^()]*)\)/g, 'raiz cúbica de $1').replace(/√\[(.)\]\(([^()]*)\)/g, 'raiz de índice $1 de $2').replace(/√\(([^()]*)\)/g, 'raiz quadrada de $1');
  t = t.replace(/\blog (?=[\d(])/g, 'logaritmo de ').replace(/\blog\b/g, 'logaritmo').replace(/\bln (?=[\d(N])/g, 'logaritmo natural de ').replace(/\bln\b/g, 'logaritmo natural').replace(/_/g, ' ');
  t = t.replace(/(^|[^\p{L}\d,.])(?:([\d.,]+|[\p{L}]+) )?(mm|cm|dm|km|m)(\^2)?(?![\p{L}\d^])/gu, (tudo, x, n, u, q) => (!n && !q ? tudo : `${x}${n ? n + ' ' : ''}${UN[u]}${plural(n || '') ? 's' : ''}${q ? ` quadrado${plural(n || '') ? 's' : ''}` : ''}`));
  /* Letras de uma expressão são lidas uma a uma: 3xy vira "3 x y". */
  t = t.replace(/(\d)(?=[a-zA-Z])/g, '$1 ').replace(/(^|[^\p{L}])([abcxyz]{2,3})(?![\p{L}])/gu, (_, x, l) => x + [...l].join(' '));
  t = t.replace(/\^2(?!\d)/g, ' ao quadrado').replace(/\^3(?!\d)/g, ' ao cubo').replace(/\^\(([^()]*)\)/g, ' elevado a $1').replace(/\^/g, ' elevado a ');
  t = t.replace(/\|([^|]+)\|/g, 'módulo de $1').replace(/R\$ ?([\d.,]*\d)/g, '$1 reais');
  for (const [a, b] of Object.entries(SIM)) t = t.split(a).join(b);
  t = t.replace(/[{}]/g, ' ').replace(/\s+/g, ' ').replace(/ ([,.;:!?)])/g, '$1').replace(/\( /g, '(').trim();
  t = t.replace(/ diante (?=[A-ZÀ-Ú])/g, ' diante. ').replace(/(\d) min\b/g, '$1 minutos');
  return /diante$/.test(t) ? t + '.' : t;
}
/* A gravação não pode dizer o nome de cada jogador: a fala é adaptada sem ele. */
export const semNome = (t) => t.replace(/^\{nome\}, (.)/, (_, c) => c.toUpperCase()).replace(/,? ?\{nome\}/g, '');
/* Identificador curto de cada texto, usado como nome do arquivo de áudio. */
export const chave = (t) => { let a = 5381, b = 52711; for (const c of t) { const k = c.codePointAt(0); a = ((a * 33) ^ k) >>> 0; b = ((b * 31) ^ k) >>> 0; } return a.toString(36) + b.toString(36).slice(-3); };
