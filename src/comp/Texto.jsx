/* Notação: **negrito**, {a/b} fração, ^2 ou ^(n+m) expoente, _2 índice, √(x) e √[3](x) raízes. */
const RE = /\*\*(.+?)\*\*|\{([^{},\/]+)\/([^{},\/]+)\}|√(?:\[([^\]]+)\])?\(((?:[^()]|\([^()]*\))*)\)|\^\(([^()]*(?:\([^()]*\))?[^()]*)\)|\^(−?\d+|[a-z])|_(\d+|[a-z])/;
function partes(s, k = '') {
  const r = []; let t = s, i = 0;
  while (t) {
    const m = t.match(RE);
    if (!m) { r.push(t); break; }
    if (m.index) r.push(t.slice(0, m.index));
    const c = k + '.' + i++;
    if (m[1] !== undefined) r.push(<strong key={c}>{partes(m[1], c)}</strong>);
    else if (m[2] !== undefined) r.push(<span className="fr" key={c}><span>{partes(m[2].trim(), c)}</span><span className="so"> sobre </span><span>{partes(m[3].trim(), c + 'b')}</span></span>);
    else if (m[5] !== undefined) r.push(<span className="raiz" key={c}>{m[4] && <sup>{m[4]}</sup>}√<span>{partes(m[5], c)}</span></span>);
    else if (m[6] !== undefined || m[7] !== undefined) r.push(<sup key={c}>{partes(m[6] ?? m[7], c)}</sup>);
    else r.push(<sub key={c}>{m[8]}</sub>);
    t = t.slice(m.index + m[0].length);
  }
  return r;
}
export default function T({ children, c }) {
  const s = Array.isArray(children) ? children.join('') : String(children ?? '');
  return <span className={c}>{partes(s)}</span>;
}
