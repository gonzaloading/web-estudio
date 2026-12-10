// Utilidades compartidas: escapar HTML, mini-markdown y resaltado de código Java con estilo de IDE.

export const J = String.raw; // para escribir código Java sin que JS toque las barras: J`printf("%d\n")`

export const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

// `código` y **negrita** (el código se protege primero para que sus * no se conviertan en negrita)
export function md(s) {
  const codes = [];
  let t = esc(s).replace(/`([^`]+)`/g, (_, c) => `\u0000${codes.push(c) - 1}\u0000`);
  t = t.replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
  return t.replace(/\u0000(\d+)\u0000/g, (_, i) => `<code>${codes[i]}</code>`).replace(/\n/g, '<br>');
}

const KW = new Set(('abstract boolean break byte case catch char class continue default do double else extends final float for if ' +
  'import int long new package private protected public return short static switch this throw throws try var void while true false null').split(' '));

// Resalta una línea de Java. Los huecos ▢ de los ejercicios se dejan tal cual para sustituirlos después.
export function hlLinea(l) {
  const re = /(\/\/.*$)|("(?:\\.|[^"\\])*")|('(?:\\.|[^'\\])')|(\b\d+(?:\.\d+)?[fFdDlL]?\b)|([A-Za-z_]\w*)|(\s+)|([\s\S])/g;
  let out = '', m;
  while ((m = re.exec(l))) {
    const [t, com, str, ch, num, id] = m;
    if (com) out += `<span class="t-com">${esc(com)}</span>`;
    else if (str || ch) out += `<span class="t-str">${esc(t)}</span>`;
    else if (num) out += `<span class="t-num">${t}</span>`;
    else if (id) {
      if (KW.has(id)) out += `<span class="t-kw">${id}</span>`;
      else if (/^[A-Z]/.test(id)) out += `<span class="t-type">${id}</span>`;
      else if (l[re.lastIndex] === '(') out += `<span class="t-fn">${id}</span>`;
      else out += id;
    } else out += esc(t);
  }
  return out;
}

// Panel de código con barra de ventana, números de línea, botón copiar y salida opcional.
// opts: { titulo, salida, clic (líneas pulsables), huecos (sustituye ▢ por inputs) }
export function ide(code, opts = {}) {
  const lineas = code.replace(/^\n/, '').replace(/\s+$/, '').split('\n');
  let k = 0;
  const html = lineas.map((l, i) => {
    let h = hlLinea(l) || ' ';
    if (opts.huecos) h = h.replace(/▢/g, () => `<input class="hueco" data-h="${k++}" spellcheck="false" autocomplete="off" autocapitalize="off" aria-label="Hueco ${k}">`);
    return `<span class="ln${opts.clic ? ' clic' : ''}" data-l="${i}"><span class="ln-n">${i + 1}</span><span class="ln-c">${h}</span></span>`;
  }).join('');
  const raw = opts.huecos ? '' : `<button type="button" class="ide-copy" data-copiar="${esc(lineas.join('\n'))}">copiar</button>`;
  return `<div class="ide">
    <div class="ide-bar"><i></i><i></i><i></i><span class="ide-tab">${esc(opts.titulo || 'Main.java')}</span>${raw}</div>
    <pre class="ide-code"><code>${html}</code></pre>
    ${opts.salida !== undefined ? `<div class="ide-out"><div class="ide-out-h">▸ SALIDA</div><pre>${esc(opts.salida)}</pre></div>` : ''}
  </div>`;
}

// Formato de un double como lo imprime Java (3.0, 3.5, 1.0E7…)
export function jd(x) {
  if (Number.isNaN(x)) return 'NaN';
  if (!Number.isFinite(x)) return x > 0 ? 'Infinity' : '-Infinity';
  const a = Math.abs(x);
  if (a !== 0 && (a >= 1e7 || a < 1e-3)) {
    let [m, e] = x.toExponential().split('e');
    if (!m.includes('.')) m += '.0';
    return `${m}E${Number(e)}`;
  }
  return Number.isInteger(x) ? x.toFixed(1) : String(x);
}

// Divide un bloque de código en líneas (para los ejercicios de ordenar)
export const lineas = s => s.replace(/^\n/, '').replace(/\s+$/, '').split('\n');

export const barajar = a => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
