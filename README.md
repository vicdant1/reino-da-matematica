# A Grande Aventura da Matemática

Jogo educativo em português, com sete mundos, biblioteca de revisão e prova final.

## Abrir o jogo
Abra `dist/index.html` com dois cliques. Funciona sem internet e sem instalação.
Para levar o jogo a outro computador, copie a pasta `dist` **inteira**: as vozes ficam em `dist/voz`.
Sem essa pasta o jogo continua funcionando, com a voz do aparelho.
O progresso fica salvo no navegador usado.

## Desenvolver
```
npm install
npm run dev      # abre em http://localhost:5199
npm test         # confere gabaritos, cálculos, atividades e provas geradas
npm run build    # gera dist/index.html
npm run matriz   # atualiza docs/matriz-de-conteudos.md
```

## Onde fica cada coisa
- `src/dados/`: conteúdo dos mundos (`m1.js` a `m7.js`), personagens e modelos da prova
- `src/nucleo/`: correção, atividades, progresso, áudio e narração
- `src/comp/` e `src/telas/`: interface
- `docs/matriz-de-conteudos.md`: conceitos, fórmulas, páginas do livro e complementos

## Vozes
As falas foram geradas com o [Kokoro](https://huggingface.co/hexgrad/Kokoro-82M) (licença Apache 2.0), vozes Dora, Alex e Santa.
Se mudar algum texto do jogo, `npm test` avisa quais falas ficaram sem áudio. Para regravar, instale `kokoro-onnx` e o
`ffmpeg`, baixe o modelo e rode:
```
node scripts/falas.mjs > falas.json
python scripts/gravar-vozes.py falas.json PASTA_DO_MODELO public/voz
npm run vozes
```

## Publicação
Cada envio para a `main` testa, gera e publica o jogo em https://vicdant1.github.io/reino-da-matematica/
(`.github/workflows/publicar.yml`). Em Settings, Pages, a opção Source precisa estar em "GitHub Actions".
