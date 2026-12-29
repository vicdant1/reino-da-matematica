# Matriz de conteúdos

Fonte: MACEDO, L. R. D. de; CASTANHEIRA, N. P.; ROCHA, A. *Tópicos de Matemática Aplicada*. Ibpex.
As páginas citadas são as **impressas** no livro (página do PDF = impressa + 2).
"Complemento" indica explicação didática adicional, que aparece identificada assim também dentro do jogo.
Este arquivo é gerado por `npm run matriz`.

## Mundo 1: Reino dos Números

**Tema:** Teoria dos números e conjuntos numéricos. **Fonte:** Capítulos 1 e 2, p. 10 a 26.

| Conceito | Definição usada no jogo | Exemplo | Livro | Exercícios relacionados no livro |
|---|---|---|---|---|
| O que é um conjunto? | Conjunto é uma coleção de elementos. Usamos ∈ (pertence) e ∉ (não pertence) entre um elemento e um conjunto. | Se V = {a, e, i, o, u} é o conjunto das vogais, então e ∈ V e b ∉ V. | p. 10–11 | — |
| Subconjuntos, igualdade e conjunto vazio | A ⊂ B quando todo elemento de A está em B. Conjuntos iguais têm os mesmos elementos. O conjunto vazio (∅) não tem elementos. | A = {1, 2, 3} e B = {0, 1, 2, 3, 4}. Todo elemento de A está em B, logo A ⊂ B. | p. 11–13 | p. 27, nº 3 a 5 |
| União, interseção, diferença e complementar | União junta (ou). Interseção pega o que é comum (e). Diferença retira. Complementar é o que falta. | A = {4, 5, 6} e B = {0, 2, 4, 6}: A ∪ B = {0, 2, 4, 5, 6}, A ∩ B = {4, 6} e A − B = {5}. | p. 14–18 | p. 19, nº 1 a 3; p. 20, nº 4 a 8 |
| Produto cartesiano e pares ordenados | A × B reúne todos os pares (a, b) com a em A e b em B. A ordem dentro do par importa. | A = {5, 1} e B = {4}: A × B = {(5, 4), (1, 4)}. | p. 18–19 | — |
| Naturais, inteiros, opostos e módulo | ℕ = {0, 1, 2, …}. ℤ inclui os negativos. Opostos ficam à mesma distância do zero. Módulo é essa distância. | O oposto de −7 é +7, e os dois têm o mesmo módulo: \|−7\| = \|+7\| = 7. | p. 22–23 | p. 27, nº 1 e 2 |
| Racionais e irracionais | Racional pode virar fração. Irracional não pode: é decimal infinito e não periódico, como π e √(2). | 0,25 = (25)/(100) = (1)/(4), então 0,25 ∈ ℚ. Já √(3) = 1,7320508… ∈ 𝕀. | p. 23–25 | p. 28, nº 6 a 10 |
| Reais, complexos e o mapa das moradas | ℝ = ℚ ∪ 𝕀. E a grande fila: ℕ ⊂ ℤ ⊂ ℚ ⊂ ℝ ⊂ ℂ. | −2 ∉ ℕ, mas −2 ∈ ℤ, −2 ∈ ℚ, −2 ∈ ℝ e −2 ∈ ℂ. | p. 25–26 | p. 27–28, nº 3 a 10 |

**Fórmulas e regras**

- Pertinência: elemento ∈ conjunto
- Inclusão: conjunto ⊂ conjunto
- União: A ∪ B: em A ou em B
- Interseção: A ∩ B: em A e em B
- Diferença: A − B: em A e não em B
- Racionais: ℚ: números da forma (a)/(b), b ≠ 0
- Reais: ℝ = ℚ ∪ 𝕀
- A grande fila: ℕ ⊂ ℤ ⊂ ℚ ⊂ ℝ ⊂ ℂ
- Módulo: \|+5\| = 5 e \|−5\| = 5

**Exemplos resolvidos**

- Duas turmas, um passeio. Exemplo próprio, baseado nas p. 14–16.
- Escolhendo por uma regra. Exercício do livro, p. 27, nº 1b.
- A dívida e o depósito. Exemplo próprio, baseado na p. 23.

## Mundo 2: Planeta dos Sistemas Numéricos

**Tema:** Números relativos, fatores, m.m.c. e potências de 10. **Fonte:** Capítulos 2 e 3, p. 26 e 30 a 39, com duas lições complementares.

> O livro não tem um capítulo sobre sistemas de numeração. As cinco primeiras lições deste mundo vêm do material (operações com números relativos, fatoração, m.m.c. e potências de 10). As duas últimas, sobre o sistema decimal e outros sistemas, são explicação didática adicional.

| Conceito | Definição usada no jogo | Exemplo | Livro | Exercícios relacionados no livro |
|---|---|---|---|---|
| Adição e subtração com sinais | Sinais iguais: some e repita o sinal. Sinais diferentes: subtraia e use o sinal do maior módulo. Subtrair é somar o oposto. | (−5) − (−3) = (−5) + (+3) = −2. | p. 26 e 30–31 | p. 43, nº 1 e 3 |
| Multiplicação e divisão: a regra dos sinais | Na multiplicação e na divisão: sinais iguais dão mais, sinais diferentes dão menos. | (−3) · (−2) · (−5): primeiro (+6), depois (+6) · (−5) = −30. | p. 31 | p. 43, nº 2 e 3 |
| Números primos e decomposição | Primo só se divide por 1 e por ele mesmo. Para decompor, divida pelos primos em ordem até chegar a 1. | 252 = 2 · 2 · 3 · 3 · 7 = 2^2 · 3^2 · 7. | p. 31–32 | p. 43, nº 4 |
| Mínimo múltiplo comum (m.m.c.) | m.m.c. é o menor múltiplo comum. Divida todos por primos até chegar a 1 e multiplique os primos usados. | m.m.c.(12, 16, 45) = 2^4 · 3^2 · 5 = 720. | p. 32–33 | p. 43, nº 4 |
| Potências de 10 e notação científica | 10^n tem n zeros. Expoente negativo dá número pequeno. Notação científica: (número de 1 a 10) · 10^n. | 5 · 10^(−4) = 0,0005 e 5 · 10^3 = 5.000. | p. 39 | p. 45–46, nº 14 e 15 |
| O sistema decimal: o valor da posição | O sistema decimal agrupa de 10 em 10, e o valor de cada algarismo depende da posição (uma potência de 10). | 4.070 = 4 · 1.000 + 0 · 100 + 7 · 10 + 0 · 1. O zero guarda o lugar das posições vazias. | **Complemento** | — |
| Binário e romano: outros sistemas | Binário: base 2, com 0 e 1. Romano: letras com valor fixo. O número é o mesmo; muda a forma de escrever. | XIV = 10 + 4 = 14 e, em binário, 1110 = 8 + 4 + 2 = 14. O mesmo número com roupas diferentes! | **Complemento** | — |

**Fórmulas e regras**

- Soma, sinais iguais: some os módulos, repita o sinal
- Soma, sinais diferentes: subtraia, use o sinal do maior módulo
- Subtração: a − b = a + (−b)
- Produto e divisão: iguais: + e diferentes: −
- Decomposição: 30 = 2 · 3 · 5
- m.m.c.: produto dos primos usados no algoritmo
- Notação científica: n · 10^k, com n de 1 até menos que 10
- Valor posicional (complemento): 352 = 3 · 10^2 + 5 · 10^1 + 2 · 10^0

**Exemplos resolvidos**

- O extrato confuso. Exemplo próprio, baseado nas p. 30–31.
- Os faróis da órbita. Contexto próprio com os números do exercício 4c, p. 43.
- Contas de cientista. Exemplo do livro, p. 39.

## Mundo 3: Ilha das Frações

**Tema:** Frações e operações com números racionais. **Fonte:** Capítulo 3, p. 33 a 36.

| Conceito | Definição usada no jogo | Exemplo | Livro | Exercícios relacionados no livro |
|---|---|---|---|---|
| Numerador e denominador | Numerador: partes que pegamos. Denominador: em quantas partes iguais o inteiro foi dividido. | (3)/(4) lê-se "três quartos" e vale 3 : 4 = 0,75. | p. 33–34 | — |
| Própria, imprópria, aparente e número misto | Própria: menor que 1. Imprópria: maior que 1. Aparente: é um inteiro disfarçado. Imprópria vira misto pela divisão. | (23)/(6): 23 : 6 dá 3 e sobram 5. Então (23)/(6) = 3 (5)/(6). | p. 34 | p. 44, nº 5 e 6 |
| Frações equivalentes e simplificação | Multiplicar ou dividir os dois termos pelo mesmo número gera uma fração equivalente. Simplificar é dividir até não poder mais. | (20)/(30): dividindo os dois por 10, temos (2)/(3). | p. 34–35 | p. 44, nº 7 |
| Como comparar frações | Deixe as frações com o mesmo denominador e compare os numeradores. | (2)/(3) e (3)/(4): com m.m.c. 12, viram (8)/(12) e (9)/(12). Logo (2)/(3) < (3)/(4). | **Complemento** | — |
| Adição e subtração de frações | Reduza ao mesmo denominador com o m.m.c. e some (ou subtraia) apenas os numeradores. | (1)/(2) + (1)/(3) − (1)/(4) = (6)/(12) + (4)/(12) − (3)/(12) = (7)/(12). | p. 35 | p. 44, nº 8 |
| Multiplicação de frações | Multiplique em cima, multiplique embaixo e simplifique. "De" quer dizer vezes. | (1)/(3) · (4)/(7) = (4)/(21). | p. 35 | p. 44, nº 8 |
| Divisão de frações | Conserve a primeira, inverta a segunda e multiplique. | 5 : (3)/(4) = 5 · (4)/(3) = (20)/(3). | p. 35–36 | p. 44, nº 8 |

**Fórmulas e regras**

- Fração: (a)/(b) = a : b, com b ≠ 0
- Equivalência: (a)/(b) = (a·n)/(b·n)
- Soma (denominadores iguais): (a)/(b) + (c)/(b) = (a+c)/(b)
- Soma (denominadores diferentes): reduza ao m.m.c. primeiro
- Multiplicação: (a)/(b) · (c)/(d) = (a·c)/(b·d)
- Divisão: (a)/(b) : (c)/(d) = (a)/(b) · (d)/(c)

**Exemplos resolvidos**

- A soma do livro. Exemplo do livro, p. 35.
- O combustível do navio. Exemplo próprio.
- Fitas para o tesouro. Exemplo próprio, baseado na p. 35.

## Mundo 4: Floresta da Álgebra

**Tema:** Expressões algébricas e equações do 1º grau. **Fonte:** Capítulo 4, p. 50 a 52, e Capítulo 5, p. 56 a 58.

| Conceito | Definição usada no jogo | Exemplo | Livro | Exercícios relacionados no livro |
|---|---|---|---|---|
| Variáveis e expressões algébricas | Variável é uma letra que guarda lugar para números. Expressão algébrica mistura letras, números e operações. | Para x = 4: 3x + 5 = 3 · 4 + 5 = 17. | p. 12 e 50 | — |
| Termos, coeficientes e termos semelhantes | Termo = coeficiente e parte literal. São semelhantes os termos com a mesma parte literal, com os mesmos expoentes. | Em 5a − b: coeficientes 5 e −1; partes literais a e b. | p. 50 | p. 53, nº 1 |
| Somar e subtrair expressões | Some os coeficientes dos semelhantes e repita a parte literal. Menos antes de parênteses troca todos os sinais. | 3x^2y − 4xy^2 + 7x^2y + 5xy^2 = 10x^2y + xy^2. | p. 50 | p. 53, nº 1a e 1b |
| Multiplicação e divisão de expressões | Multiplicar: cada um com todos, somando expoentes. Dividir por um termo: divida cada termo, subtraindo expoentes. | 2x · (3x − 5y + z) = 6x^2 − 10xy + 2xz. | p. 50–51 | p. 53, nº 1c a 1g |
| Produtos notáveis | (a ± b)^2 = a^2 ± 2ab + b^2 e (a + b)(a − b) = a^2 − b^2. | (x + 3)^2 = x^2 + 6x + 9 e (x + 3) · (x − 3) = x^2 − 9. | p. 51–52 | p. 53, nº 2 |
| Fatoração: fator comum | Ache o que é comum a todos os termos, ponha em evidência e divida cada termo por ele. | 4ax^2 + 8a^2x^3 = 4ax^2 · (1 + 2ax). | p. 52 | p. 53, nº 3 |
| Incógnitas e equações do 1º grau | Isole a incógnita usando operações inversas. Troque o x pelo resultado para conferir. | x − 5 = 11 → x = 11 + 5 → x = 16. | p. 56–58 | p. 64–65, nº 1 e 5 a 12 |

**Fórmulas e regras**

- Termo: −7x^2y: coeficiente −7, parte literal x^2y
- Soma algébrica: ax + bx = (a + b)x
- Quadrado da soma: (a + b)^2 = a^2 + 2ab + b^2
- Quadrado da diferença: (a − b)^2 = a^2 − 2ab + b^2
- Soma pela diferença: (a + b) · (a − b) = a^2 − b^2
- Fator comum: ax + ay = a · (x + y)
- Equação do 1º grau: ax + b = c → x = (c − b)/(a)

**Exemplos resolvidos**

- As idades. Exercício do livro, p. 65, nº 6.
- Os meninos e as meninas. Exercício do livro, p. 65, nº 7.
- Equação com frações. Exemplo próprio, com o método da p. 57–58.

## Mundo 5: Cidade dos Perímetros

**Tema:** Perímetro de figuras planas. **Fonte:** Capítulo 7, p. 76 a 87.

| Conceito | Definição usada no jogo | Exemplo | Livro | Exercícios relacionados no livro |
|---|---|---|---|---|
| O contorno das figuras | Perímetro é a soma de todos os lados: a medida da volta. Área é a medida de dentro. | Um triângulo com lados de 3 cm, 4 cm e 5 cm tem perímetro 3 + 4 + 5 = 12 cm. | p. 76 | p. 89–90, nº 13 |
| Unidades de comprimento | Use unidades de comprimento e deixe tudo na mesma unidade antes de somar. | 3,5 m = 3,5 · 100 = 350 cm. | **Complemento** | — |
| Perímetro do retângulo e do quadrado | Retângulo: P = 2 · b + 2 · h. Quadrado: P = 4 · ℓ. | Quadrado de lado 8 cm: P = 4 · 8 = 32 cm. | p. 76–79 | p. 88, nº 1 a 3 |
| Perímetro do paralelogramo e do losango | Paralelogramo: P = 2 · b + 2 · ℓ. Losango: P = 4 · ℓ. Altura e diagonais não entram. | Losango de lado 10 cm: P = 4 · 10 = 40 cm. | p. 79–83 | p. 88, nº 4 |
| Perímetro do triângulo e do trapézio | Triângulo: P = a + b + c. Trapézio: some as duas bases e os outros dois lados. | Trapézio isósceles com B = 10, b = 4 e ℓ = 5: P = 2 · 5 + 10 + 4 = 24. | p. 81–87 | p. 88, nº 5; p. 89, nº 9 |
| O contorno do círculo | C = 2 · π · r. O contorno do círculo é pouco mais de 3 vezes o diâmetro. | r = 3 cm: C = 2 · 3,14 · 3 = 18,84 cm. | p. 86–87 | — |

**Fórmulas e regras**

- Polígono qualquer: P = soma dos lados
- Retângulo: P = 2 · b + 2 · h
- Quadrado: P = 4 · ℓ
- Paralelogramo: P = 2 · b + 2 · ℓ
- Losango: P = 4 · ℓ
- Triângulo retângulo: P = a + b + c
- Trapézio isósceles: P = 2 · ℓ + B + b
- Trapézio retângulo: P = ℓ + B + b + h
- Circunferência: C = 2 · π · r

**Exemplos resolvidos**

- A razão entre os lados. Exemplo do livro, p. 77–78.
- A corrida no parque. Exemplo próprio, baseado na p. 76.
- Moldura econômica. Exemplo próprio, baseado na p. 78.

## Mundo 6: Reino das Áreas

**Tema:** Área de figuras planas. **Fonte:** Capítulo 7, p. 76 a 87.

| Conceito | Definição usada no jogo | Exemplo | Livro | Exercícios relacionados no livro |
|---|---|---|---|---|
| Área: contar quadradinhos | Área é quantos quadradinhos cabem dentro. Mede-se em unidades quadradas: cm^2, m^2. | Retângulo de 5 cm por 3 cm: 15 quadradinhos de 1 cm^2, ou seja, S = 15 cm^2. | p. 76 (com nota complementar) | — |
| Área do retângulo e do quadrado | Retângulo: S = b · h. Quadrado: S = ℓ^2. | Quadrado de lado 8 cm: S = 8^2 = 64 cm^2. | p. 76–79 | p. 88, nº 1 a 3; p. 89, nº 11 e 12 |
| Área do paralelogramo | O paralelogramo vira um retângulo: S = b · h, com a altura reta. | b = 60 cm e h = 43 cm: S = 60 · 43 = 2.580 cm^2. | p. 79–81 | p. 88, nº 4 |
| Área do triângulo | S = (b · h)/(2): metade do retângulo de mesma base e altura. | Catetos 12 cm e 5 cm: S = (12 · 5)/(2) = 30 cm^2. | p. 81–82 (com nota complementar) | p. 88, nº 5 e 6 |
| Área do losango e do trapézio | Losango: S = (D · d)/(2). Trapézio: S = ((B + b) · h)/(2). | Trapézio com B = 35 m, b = 24 m e h = 22 m: S = ((35 + 24) · 22)/(2) = 649 m^2. | p. 83–86 | p. 88, nº 7 e 8; p. 89, nº 9 |
| Área do círculo | S = π · r^2. Primeiro eleve o raio ao quadrado, depois multiplique por π. | r = 3 cm: S = 3,14 · 3^2 = 3,14 · 9 = 28,26 cm^2. | p. 86–87 | p. 89–90, nº 10, 14 e 15 |

**Fórmulas e regras**

- Retângulo: S = b · h
- Quadrado: S = ℓ^2
- Paralelogramo: S = b · h
- Triângulo: S = (b · h)/(2)
- Losango: S = (D · d)/(2)
- Trapézio: S = ((B + b) · h)/(2)
- Círculo: S = π · r^2

**Exemplos resolvidos**

- As cortinas da sala. Exercício do livro, p. 89, nº 11.
- A calçada da piscina. Exercício do livro, p. 90, nº 15.
- Um retângulo a descobrir. Exercício do livro, p. 88, nº 1.

## Mundo 7: Planeta dos Logaritmos

**Tema:** Potências, raízes e logaritmos. **Fonte:** Capítulo 3, p. 36 a 42, e Capítulo 6, p. 68 a 73.

| Conceito | Definição usada no jogo | Exemplo | Livro | Exercícios relacionados no livro |
|---|---|---|---|---|
| Potências: a base de tudo | Base: o que se repete. Expoente: quantas vezes. a^0 = 1 e a^(−n) = (1)/(a^n). | 2^(−3) = (1)/(2^3) = (1)/(8). | p. 36–37 | p. 45, nº 11 |
| Propriedades das potências | Mesma base: multiplicar soma expoentes, dividir subtrai, e potência de potência multiplica. | (2^2)^3 = 2^6 = 64 e (2^3)/(2^2) = 2^1 = 2. | p. 37–39 | p. 45–46, nº 12, 13 e 16 |
| Raízes e expoente fracionário | Raiz desfaz a potência. Expoente fracionário: embaixo o índice, em cima o expoente. | √(180) = √(2^2 · 3^2 · 5) = 2 · 3 · √(5) = 6√(5). | p. 40–42 (com nota complementar) | p. 47, nº 21 a 23 |
| O que é um logaritmo? | log_a N = x ⇔ a^x = N. O logaritmo é o expoente. | log_3 243 = x → 3^x = 243 → 3^x = 3^5 → x = 5. | p. 68–69 | p. 73, nº 1 e 2 |
| Quando o logaritmo existe e o que vem da definição | N > 0, a > 0 e a ≠ 1. log_b 1 = 0, log_b b = 1 e log_b b^x = x. | log_3 (x − 5) só existe se x − 5 > 0, ou seja, x > 5. | p. 68–69 | p. 73–74, nº 3 e 4 |
| Propriedades operatórias | Produto vira soma, quociente vira diferença, expoente vira multiplicador. | log_2 (4 · 8) = log_2 4 + log_2 8 = 2 + 3 = 5. Confere: log_2 32 = 5. | p. 69–70 | p. 74, nº 6 a 8 |
| Mudança de base e logaritmos famosos | log é base 10, ln é base e. Para mudar de base, divida os logaritmos na nova base. | log_8 32 = (log_2 32)/(log_2 8) = (5)/(3). | p. 70–71 | p. 74, nº 9 e 10 |

**Fórmulas e regras**

- Potências: a^0 = 1 e a^(−n) = (1)/(a^n)
- Produto e quociente: a^n · a^m = a^(n+m) e a^n : a^m = a^(n−m)
- Potência de potência: (a^n)^m = a^(n·m)
- Expoente fracionário: a^((m)/(n)) = √[n](a^m)
- Definição: log_a N = x ⇔ a^x = N
- Existência: N > 0, a > 0 e a ≠ 1
- Da definição: log_b 1 = 0, log_b b = 1, log_b b^x = x
- Produto: log_b (a · c) = log_b a + log_b c
- Quociente: log_b ((a)/(c)) = log_b a − log_b c
- Potência: log_b a^n = n · log_b a
- Mudança de base: log_a b = (log_c b)/(log_c a)

**Exemplos resolvidos**

- Logaritmo de número menor que 1. Exemplo do livro, p. 72.
- Quebrando em primos. Exercício do livro, p. 74, nº 7.
- Uma equação logarítmica. Exercício do livro, p. 74, nº 5b.

## Limites e observações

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
