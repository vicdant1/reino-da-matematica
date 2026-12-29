"""Grava as falas do jogo com o Kokoro (https://github.com/thewh1teagle/kokoro-onnx).
Uso: node scripts/falas.mjs > falas.json
     python scripts/gravar-vozes.py falas.json PASTA_DO_MODELO public/voz
Só grava o que falta. Divide o trabalho em 4 processos e, no fim, apaga o que não é mais usado."""
import json, sys, subprocess, pathlib
falas, modelo, saida = json.load(open(sys.argv[1])), pathlib.Path(sys.argv[2]), pathlib.Path(sys.argv[3])
saida.mkdir(parents=True, exist_ok=True)
PARTES, THREADS = 4, 2
if len(sys.argv) < 5:
    ps = [subprocess.Popen([sys.executable, __file__, *sys.argv[1:4], str(i)]) for i in range(PARTES)]
    if any([p.wait() for p in ps]): sys.exit('uma das partes falhou')
    usados = {f['k'] + '.mp3' for f in falas}
    for a in saida.glob('*'):
        if a.name not in usados: a.unlink()
    print('pronto', len(usados)); sys.exit()
import numpy as np, onnxruntime as ort
from kokoro_onnx import Kokoro
parte = int(sys.argv[4])
falas = sorted(falas, key=lambda f: -len(f['t']))[parte::PARTES]
op = ort.SessionOptions(); op.intra_op_num_threads = THREADS; op.inter_op_num_threads = 1
k = Kokoro.from_session(ort.InferenceSession(str(modelo / 'kokoro-v1.0.onnx'), op, providers=['CPUExecutionProvider']), str(modelo / 'voices-v1.0.bin'))
for i, f in enumerate(falas):
    alvo = saida / (f['k'] + '.mp3')
    if alvo.exists(): continue
    t = f['t'] if f['t'][-1] in '.!?' else f['t'] + '.'
    x, sr = k.create(t, voice=f['v'], speed=f['s'], lang='pt-br')
    x = x / max(1e-6, float(np.sqrt((x ** 2).mean()))) * 0.1          # mesmo volume para todas
    x = np.tanh(x * 1.0) if abs(x).max() > .98 else x
    x = np.concatenate([x, np.zeros(int(sr * .22), dtype=np.float32)])
    pcm = (np.clip(x, -1, 1) * 32767).astype('<i2').tobytes()
    tmp = alvo.with_suffix('.tmp')
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 's16le', '-ar', str(sr), '-ac', '1', '-i', '-', '-b:a', '48k', '-write_xing', '0', '-map_metadata', '-1', '-f', 'mp3', str(tmp)], input=pcm, check=True)
    tmp.rename(alvo)
    if i % 50 == 0: print('parte', parte, i, 'de', len(falas), flush=True)
