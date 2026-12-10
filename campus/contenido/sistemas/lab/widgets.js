// Simuladores de SYS//LAB: cada uno explica con las manos un concepto difícil del temario.
// En el temario: { widget: 'nombre' } (más opciones propias de cada uno).
import { esc, md } from '../../programacion/lab/java.js';

export const WIDGETS = {
  turing: ['Máquina de Turing', 'Ejecuta la máquina paso a paso: invierte los bits de la cinta'],
  bits: ['Los 8 interruptores de un byte', 'Enciende bits y mira el número en las cuatro bases'],
  conversor: ['Conversor paso a paso', 'Escribe un número y mira cada paso, como en el examen'],
  bitsN: ['¿Cuántos bits necesito?', 'El menor n con 2ⁿ ≥ número de símbolos'],
  capas: ['Las capas del sistema', 'Sigue el viaje de «Guardar» desde el usuario hasta el disco'],
  fuente: ['Elige la fuente de alimentación', 'Suma lo que piden los componentes y prueba fuentes'],
  nucleos: ['Carrera de procesadores', 'Más núcleos contra más GHz: ¿quién acaba antes?'],
  ranuras: ['Monta la RAM en la placa', 'Pon módulos en las ranuras y mira si hay Dual Channel'],
  disco: ['Anatomía de un disco duro', 'Pulsa cada término para verlo en el plato'],
  particiones: ['Particiona un disco', 'Crea particiones y choca con las reglas de MBR y GPT'],
  periferico: ['¿Qué tipo de periférico es?', 'Responde qué hace y te dice su tipo'],
  compila: ['Compilador contra intérprete', 'El mismo programa con un error en la línea 3'],
};

export function montarWidget(host, w) {
  const f = { turing, bits, conversor, bitsN, capas, fuente, nucleos, ranuras, disco, particiones, periferico, compila }[w.widget];
  if (f) f(host, w);
}

const sel = (id, ops, v) => `<select class="in" data-k="${id}">${ops.map(o => `<option value="${o[0] ?? o}" ${(o[0] ?? o) == v ? 'selected' : ''}>${esc(o[1] ?? o)}</option>`).join('')}</select>`;

// ------------------------------------------------------------------ T1 · Turing
function turing(host) {
  const INI = [1, 0, 1, 1, 'B'];
  let cinta, cab, estado, auto;
  const REGLAS = [['q0', '0', '1', 'derecha', 'q0'], ['q0', '1', '0', 'derecha', 'q0'], ['q0', 'B', 'B', '—', 'qF (para)']];
  const reset = () => { cinta = [...INI]; cab = 0; estado = 'q0'; clearInterval(auto); auto = null; pintar('Pulsa las celdas para cambiar los bits y luego «Paso».'); };
  const pintar = (msg, regla = -1) => {
    host.innerHTML = `<div class="tur">
      <div class="tur-cinta">${cinta.map((c, i) => `<button type="button" class="tur-c ${i === cab ? 'cab' : ''}" data-i="${i}" ${c === 'B' ? 'disabled' : ''}>${c}</button>`).join('')}<span class="tur-inf">… cinta infinita</span></div>
      <div class="tur-estado">Estado: <b>${estado}</b> · la cabeza lee <b>${cinta[cab] ?? 'B'}</b></div>
      <table class="tabla tur-r"><thead><tr><th>Estado</th><th>Lee</th><th>Escribe</th><th>Se mueve</th><th>Pasa a</th></tr></thead>
      <tbody>${REGLAS.map((r, i) => `<tr class="${i === regla ? 'on' : ''}">${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table>
      <div class="w-ctrl"><button type="button" class="btn neon peq" data-a="paso" ${estado !== 'q0' ? 'disabled' : ''}>Paso ▸</button>
        <button type="button" class="btn peq" data-a="auto" ${estado !== 'q0' ? 'disabled' : ''}>${auto ? '⏸ Pausa' : '▶ Automático'}</button><button type="button" class="btn peq" data-a="reset">↺ Reiniciar</button></div>
      <p class="w-msg">${msg}</p>
      <p class="tenue peq">Equivalencias de hoy: la <b>cinta</b> es la memoria y la <b>cabeza de L/E</b> el procesador. No hay periféricos. El profe: solo a nivel teórico.</p></div>`;
  };
  const paso = () => {
    if (estado !== 'q0') return;
    const lee = String(cinta[cab] ?? 'B'), i = REGLAS.findIndex(r => r[1] === lee);
    if (lee === 'B') { estado = 'qF'; clearInterval(auto); auto = null; pintar('Lee B (blanco): no hay más datos. La máquina <b>para</b> en el estado final con todos los bits invertidos.', i); return; }
    const escribe = REGLAS[i][2], antes = cab;
    cinta[cab] = Number(escribe); cab++;
    pintar(`En <b>q0</b> lee <b>${lee}</b> → escribe <b>${escribe}</b> en la celda ${antes + 1}, se mueve a la derecha y sigue en q0.`, i);
  };
  host.addEventListener('click', ev => {
    const c = ev.target.closest('.tur-c');
    if (c && estado === 'q0' && cab === 0) { const i = Number(c.dataset.i); cinta[i] = cinta[i] ? 0 : 1; pintar('Cinta cambiada. Pulsa «Paso».'); return; }
    const a = ev.target.closest('[data-a]')?.dataset.a;
    if (a === 'paso') paso();
    if (a === 'reset') reset();
    if (a === 'auto') { if (auto) { clearInterval(auto); auto = null; pintar('En pausa.'); } else { auto = setInterval(() => { if (!host.isConnected) return clearInterval(auto); paso(); }, 900); paso(); } }
  });
  reset();
}

// ------------------------------------------------------------------ T2 · bits de un byte
function bits(host) {
  const b = [0, 0, 1, 0, 1, 1, 0, 1];
  const pintar = () => {
    const n = b.reduce((a, v, i) => a + v * 2 ** (7 - i), 0), on = b.map((v, i) => (v ? 2 ** (7 - i) : 0)).filter(Boolean);
    const s = b.join(''), o = ('0' + s).match(/.{3}/g);
    host.innerHTML = `<div class="byte">${b.map((v, i) => `<button type="button" class="bit ${v ? 'on' : ''}" data-i="${i}" aria-pressed="${!!v}"><small>${2 ** (7 - i)}</small><b>${v}</b></button>`).join('')}</div>
      <div class="byte-r">
        <div><span>Decimal</span><b>${n}</b><small>${on.length ? on.join(' + ') : '0'}</small></div>
        <div><span>Hexadecimal</span><b>${n.toString(16).toUpperCase()}</b><small>${s.slice(0, 4)} | ${s.slice(4)} → ${parseInt(s.slice(0, 4), 2).toString(16).toUpperCase()} ${parseInt(s.slice(4), 2).toString(16).toUpperCase()}</small></div>
        <div><span>Octal</span><b>${n.toString(8)}</b><small>${o.join(' | ')} (relleno con un 0 a la izquierda)</small></div>
      </div>
      <div class="w-ctrl"><button type="button" class="btn peq" data-a="0">Todo a 0</button><button type="button" class="btn peq" data-a="255">Todo a 1 (255)</button><button type="button" class="btn peq" data-a="r">Al azar</button></div>
      <p class="tenue peq">Con 8 bits hay 2⁸ = <b>256</b> combinaciones (de 0 a 255). Fíjate: cada dígito hex son 4 bits y cada dígito octal, 3.</p>`;
  };
  host.addEventListener('click', ev => {
    const x = ev.target.closest('.bit'); if (x) { b[x.dataset.i] ^= 1; pintar(); return; }
    const a = ev.target.closest('[data-a]')?.dataset.a; if (a == null) return;
    const v = a === 'r' ? Math.floor(Math.random() * 256) : Number(a);
    for (let i = 0; i < 8; i++) b[i] = (v >> (7 - i)) & 1; pintar();
  });
  pintar();
}

// ------------------------------------------------------------------ T2 · conversor paso a paso
const DIG = '0123456789ABCDEF';
const sub = b => String(b).split('').map(c => '₀₁₂₃₄₅₆₇₈₉'[c]).join('');
const sup = n => String(n).split('').map(c => (c === '-' ? '⁻' : '⁰¹²³⁴⁵⁶⁷⁸⁹'[c])).join('');
function pasos(txt, de, a) {
  const v = txt.trim().toUpperCase().replace('.', ',');
  if (!v) return { err: 'Escribe un número.' };
  const [ent, dec = ''] = v.split(',');
  if (![...ent + dec].every(c => DIG.indexOf(c) >= 0 && DIG.indexOf(c) < de)) return { err: `En base ${de} solo valen los dígitos ${DIG.slice(0, de).split('').join(', ')}.` };
  if (dec && (de === 10 || a !== 10)) return { err: 'Con coma, prueba a pasar de binario, octal o hex a decimal (desarrollo polinomial).' };
  const P = [];
  const n = parseInt(ent, de);
  if (de === a) return { P: ['Es la misma base: no hay nada que convertir.'], res: v };
  if (de === 10) {
    let q = n; const filas = [];
    if (q === 0) filas.push([0, 0, 0]);
    while (q > 0) { filas.push([q, Math.floor(q / a), q % a]); q = Math.floor(q / a); }
    filas.forEach(([x, c, r]) => P.push(`${x} ÷ ${a} = <b>${c}</b>, resto <b class="resto">${r}${r > 9 ? ` = ${DIG[r]}` : ''}</b>`));
    const res = filas.map(f => DIG[f[2]]).reverse().join('');
    P.push(`Lee los restos <b>de abajo arriba</b>: (${res})${sub(a)}`);
    return { P, res };
  }
  if (a === 10) {
    const ds = [...ent].map((c, i) => [c, ent.length - 1 - i]).concat([...dec].map((c, i) => [c, -(i + 1)]));
    ds.forEach(([c, p]) => P.push(`${c}${DIG.indexOf(c) > 9 ? ` (=${DIG.indexOf(c)})` : ''} · ${de}${sup(p)} = <b>${+(DIG.indexOf(c) * de ** p).toFixed(6)}</b>`));
    const tot = ds.reduce((s, [c, p]) => s + DIG.indexOf(c) * de ** p, 0);
    const res = String(+tot.toFixed(6)).replace('.', ',');
    P.push(`Suma todo: <b>${res}</b>`);
    return { P, res };
  }
  // entre 2, 8 y 16: por binario
  const k = { 8: 3, 16: 4 };
  let b = ent;
  if (de !== 2) { P.push(`Cada dígito ${de === 8 ? 'octal son 3' : 'hexadecimal son 4'} bits: ${[...ent].map(c => `${c} → <b>${parseInt(c, 16).toString(2).padStart(k[de], '0')}</b>`).join(', ')}`); b = [...ent].map(c => parseInt(c, 16).toString(2).padStart(k[de], '0')).join(''); P.push(`Binario: <b>${b.replace(/^0+(?=.)/, '')}</b>`); }
  if (a === 2) return { P, res: b.replace(/^0+(?=.)/, '') };
  b = b.replace(/^0+(?=.)/, '');
  const g = k[a], rel = b.padStart(Math.ceil(b.length / g) * g, '0'), grupos = rel.match(new RegExp(`.{${g}}`, 'g'));
  P.push(`Agrupa de ${g} en ${g} <b>desde la derecha</b>${rel.length > b.length ? ' (rellena con ceros a la izquierda)' : ''}: ${grupos.join(' | ')}`);
  const res = grupos.map(x => DIG[parseInt(x, 2)]).join('').replace(/^0+(?=.)/, '');
  P.push(`Cambia cada grupo por su dígito: ${grupos.map(x => `${x} → <b>${DIG[parseInt(x, 2)]}</b>`).join(', ')} → (${res})${sub(a)}`);
  return { P, res };
}
function conversor(host, w) {
  let st = { v: w.v || '75', de: w.de || 10, a: w.a || 2 }, vistos = 1;
  const B = [[2, 'Binario (2)'], [8, 'Octal (8)'], [10, 'Decimal (10)'], [16, 'Hexadecimal (16)']];
  host.innerHTML = `<div class="conv-f"><input class="in" data-k="v" value="${esc(st.v)}" spellcheck="false" autocomplete="off" aria-label="Número">
    <label>de ${sel('de', B, st.de)}</label><label>a ${sel('a', B, st.a)}</label></div><div class="conv-p"></div>
    <div class="w-ctrl"><button type="button" class="btn neon peq" data-a="sig">Siguiente paso ▸</button><button type="button" class="btn peq" data-a="todo">Ver todo</button>
    <span class="conv-ej tenue peq">Ejemplos: ${[['75', 10, 2], ['1001011', 2, 10], ['10111100', 2, 16], ['A9', 16, 2], ['5E', 16, 8], ['171', 10, 16], ['101,01', 2, 10]].map(([v, d, a]) => `<button type="button" class="lnk" data-ej="${v}|${d}|${a}">${v}${sub(d)}→${sub(a)}</button>`).join(' ')}</span></div>`;
  const out = host.querySelector('.conv-p');
  const pintar = () => {
    const r = pasos(st.v, st.de, st.a);
    if (r.err) { out.innerHTML = `<p class="w-msg ko">${r.err}</p>`; return; }
    out.innerHTML = `<ol class="conv-l">${r.P.slice(0, vistos).map(p => `<li>${p}</li>`).join('')}</ol>
      ${vistos >= r.P.length ? `<div class="conv-res">(${esc(st.v.toUpperCase())})${sub(st.de)} = <b>(${r.res})${sub(st.a)}</b></div>` : `<p class="tenue peq">Paso ${vistos} de ${r.P.length}</p>`}`;
    host.querySelector('[data-a="sig"]').disabled = vistos >= r.P.length;
  };
  host.addEventListener('input', ev => { const k = ev.target.dataset.k; if (!k) return; st[k] = k === 'v' ? ev.target.value : Number(ev.target.value); vistos = 1; pintar(); });
  host.addEventListener('click', ev => {
    const a = ev.target.closest('[data-a]')?.dataset.a;
    if (a === 'sig') { vistos++; pintar(); }
    if (a === 'todo') { vistos = 99; pintar(); }
    const e = ev.target.closest('[data-ej]');
    if (e) { const [v, d, t] = e.dataset.ej.split('|'); st = { v, de: +d, a: +t }; vistos = 1; host.querySelector('[data-k="v"]').value = v; host.querySelector('[data-k="de"]').value = d; host.querySelector('[data-k="a"]').value = t; pintar(); }
  });
  pintar();
}

// ------------------------------------------------------------------ T2 · bits necesarios
function bitsN(host) {
  let N = 40;
  const pintar = () => {
    const n = Math.max(1, Math.ceil(Math.log2(Math.max(2, N))));
    host.querySelector('.bn-r').innerHTML = `<div class="pot">${Array.from({ length: 10 }, (_, i) => i + 1).map(i => `<span class="${i === n ? 'on' : i < n ? 'poco' : ''}">2${sup(i)} = ${2 ** i}</span>`).join('')}</div>
      <p>Para <b>${N}</b> símbolos: 2${sup(n - 1)} = ${2 ** (n - 1)} ${n > 1 ? 'no llega' : ''}${n > 1 ? ', ' : ''}2${sup(n)} = ${2 ** n} ≥ ${N} → necesitas <b>${n} bits</b>${2 ** n > N ? ` (sobran ${2 ** n - N} combinaciones)` : ''}.</p>`;
  };
  host.innerHTML = `<div class="conv-f"><label>Símbolos distintos <input class="in" type="number" min="2" max="1024" value="${N}"></label>
    ${[[10, 'dígitos 0–9'], [26, 'letras'], [128, 'ASCII'], [200, ''], [256, 'ASCII extendida']].map(([v, t]) => `<button type="button" class="btn peq" data-n="${v}">${v}${t ? ` · ${t}` : ''}</button>`).join('')}</div><div class="bn-r"></div>
    <p class="tenue peq">Por eso un byte son 8 bits: la tabla ASCII extendida tiene 256 caracteres y 2⁸ = 256.</p>`;
  host.addEventListener('input', ev => { N = Math.min(1024, Math.max(2, Number(ev.target.value) || 2)); pintar(); });
  host.addEventListener('click', ev => { const b = ev.target.closest('[data-n]'); if (b) { N = Number(b.dataset.n); host.querySelector('input').value = N; pintar(); } });
  pintar();
}

// ------------------------------------------------------------------ T3 · capas
function capas(host) {
  const C = [['👤 Usuario', 'Pulsa Ctrl+S en el procesador de textos.'], ['📝 Aplicaciones', 'Word no escribe en el disco: le pide al SO «guarda este archivo».'], ['⚙️ Sistema operativo', 'Gestiona los ficheros: decide dónde va y da la orden al hardware. Sin él no se puede guardar nada.'], ['🔩 Hardware', 'El disco duro (almacenamiento secundario) graba los datos: ya son permanentes.']];
  let k = -1;
  const pintar = () => {
    host.innerHTML = `<div class="capas">${C.map((c, i) => `<div class="capa ${i === k ? 'on' : i < k ? 'pasada' : ''}"><b>${c[0]}</b><span>${i <= k ? c[1] : ''}</span></div>`).join('')}</div>
      <div class="w-ctrl"><button type="button" class="btn neon peq" data-a="sig" ${k >= 3 ? 'disabled' : ''}>${k < 0 ? '💾 Guardar un archivo' : 'Bajar a la siguiente capa ▾'}</button><button type="button" class="btn peq" data-a="r">↺</button></div>
      <p class="tenue peq">Cada capa se apoya en la de abajo: <b>nada llega al hardware sin pasar por el SO</b>.</p>`;
  };
  host.addEventListener('click', ev => { const a = ev.target.closest('[data-a]')?.dataset.a; if (a === 'sig') k++; if (a === 'r') k = -1; if (a) pintar(); });
  pintar();
}

// ------------------------------------------------------------------ T4 · fuente
function fuente(host) {
  const st = { cpu: 105, gpu: 285, resto: 90, f: 0 };
  const F = [400, 450, 500, 550, 650, 750, 850, 1000];
  host.innerHTML = `<div class="conv-f">
    <label>Procesador ${sel('cpu', [[65, '65 W'], [105, '105 W'], [125, '125 W'], [170, '170 W']], st.cpu)}</label>
    <label>Gráfica ${sel('gpu', [[0, 'Integrada (0 W aparte)'], [150, '150 W'], [220, '220 W'], [285, '285 W'], [320, '320 W'], [450, '450 W']], st.gpu)}</label>
    <label>Resto (placa, RAM, discos, ventiladores) ${sel('resto', [[60, '60 W'], [90, '90 W'], [120, '120 W']], st.resto)}</label></div>
    <div class="fu-suma"></div><div class="fu-f">${F.map(f => `<button type="button" class="btn peq" data-f="${f}">${f} W</button>`).join('')}</div><p class="w-msg fu-r">Elige una fuente.</p>
    <p class="tenue peq">Recuerda: la fuente transforma la corriente <b>alterna</b> del enchufe en <b>continua</b>, y su potencia se mide en <b>vatios (W)</b>.</p>`;
  const pintar = () => {
    const tot = st.cpu + st.gpu + st.resto;
    host.querySelector('.fu-suma').innerHTML = `<b>${st.cpu} + ${st.gpu} + ${st.resto} = ${tot} W</b> es lo que piden todos los componentes juntos.`;
    host.querySelectorAll('[data-f]').forEach(b => { const f = Number(b.dataset.f); b.classList.toggle('neon', f === st.f); });
    const r = host.querySelector('.fu-r');
    if (!st.f) { r.className = 'w-msg fu-r'; r.textContent = 'Elige una fuente.'; return; }
    r.className = `w-msg fu-r ${st.f >= tot ? 'ok' : 'ko'}`;
    r.innerHTML = st.f >= tot ? `✔ Vale: ${st.f} W ≥ ${tot} W.${st.f === F.find(f => f >= tot) ? ' Es la más justa de la lista.' : ''}` : `✗ Se queda corta: ${st.f} W < ${tot} W. El ordenador puede <b>no encender</b> o <b>apagarse cuando sube el trabajo</b>.`;
  };
  host.addEventListener('input', ev => { const k = ev.target.dataset.k; if (k) { st[k] = Number(ev.target.value); pintar(); } });
  host.addEventListener('click', ev => { const b = ev.target.closest('[data-f]'); if (b) { st.f = Number(b.dataset.f); pintar(); } });
  pintar();
}

// ------------------------------------------------------------------ T5 · núcleos
function nucleos(host, w) {
  const st = { n: w.n || 24, a: { c: 8, t: 1 }, b: { c: 4, t: 0.75 } };
  let anim;
  const T = [[0.5, '0,5 s'], [0.75, '0,75 s'], [1, '1 s'], [1.5, '1,5 s'], [2, '2 s']], C = [1, 2, 4, 6, 8, 12, 16].map(c => [c, `${c} núcleo${c > 1 ? 's' : ''}`]);
  const fmt = x => String(+x.toFixed(2)).replace('.', ',');
  host.innerHTML = `<div class="conv-f"><label>Instrucciones del programa <input class="in" type="number" data-k="n" min="1" max="64" value="${st.n}"></label></div>
    <div class="cpus">${['a', 'b'].map((k, i) => `<div class="cpu" data-cpu="${k}"><div class="cpu-h"><b>Procesador ${'AB'[i]}</b>
      ${sel(k + 'c', C, st[k].c)} ${sel(k + 't', T, st[k].t)}<span class="tenue peq">por instrucción</span></div><div class="cpu-pista"><i></i></div><div class="cpu-r"></div></div>`).join('')}</div>
    <div class="w-ctrl"><button type="button" class="btn neon peq" data-a="go">🏁 ¡Carrera!</button><span class="tenue peq">Por defecto, el ejemplo del profe: 24 instrucciones; A con 8 núcleos (1 s cada una) y B con 4 núcleos más rápidos (0,75 s).</span></div>
    <p class="w-msg nu-r"></p>`;
  const calc = k => { const { c, t } = st[k], tandas = Math.ceil(st.n / c); return { tandas, tiempo: tandas * t }; };
  const pintar = (prog = null) => {
    ['a', 'b'].forEach(k => {
      const { c, t } = st[k], { tandas, tiempo } = calc(k), el = host.querySelector(`[data-cpu="${k}"]`);
      const hechas = prog == null ? 0 : Math.min(tandas, Math.floor(prog / t + 1e-9));
      el.querySelector('.cpu-pista i').style.width = `${prog == null ? 0 : Math.min(100, (prog / tiempo) * 100)}%`;
      el.querySelector('.cpu-r').innerHTML = `<div class="instr">${Array.from({ length: st.n }, (_, i) => `<span class="${Math.floor(i / c) < hechas ? 'hecha' : ''}"></span>`).join('')}</div>
        <span>${st.n} ÷ ${c} = <b>${tandas} tanda${tandas > 1 ? 's' : ''}</b>${st.n % c ? ' (la última incompleta, pero tarda igual)' : ''} × ${fmt(t)} s = <b>${fmt(tiempo)} s</b></span>`;
    });
    const A = calc('a').tiempo, B = calc('b').tiempo;
    host.querySelector('.nu-r').innerHTML = prog == null || prog < Math.max(A, B) ? '' : A === B ? `🤝 <b>Empate</b>: los dos tardan ${fmt(A)} s.` : `🏆 Gana <b>${A < B ? 'A' : 'B'}</b> (${fmt(Math.min(A, B))} s frente a ${fmt(Math.max(A, B))} s). Los núcleos hacen <b>varias instrucciones a la vez</b>; los GHz solo aceleran cada una.`;
  };
  host.addEventListener('input', ev => {
    const k = ev.target.dataset.k; if (!k) return; cancelAnimationFrame(anim);
    if (k === 'n') st.n = Math.min(64, Math.max(1, Number(ev.target.value) || 1)); else st[k[0]][k[1]] = Number(ev.target.value);
    pintar();
  });
  host.addEventListener('click', ev => {
    if (!ev.target.closest('[data-a="go"]')) return;
    cancelAnimationFrame(anim);
    const max = Math.max(calc('a').tiempo, calc('b').tiempo), escala = 2.6 / max, t0 = performance.now(); // la carrera dura ~2,6 s reales
    const f = now => { if (!host.isConnected) return; const p = ((now - t0) / 1000) / escala; pintar(Math.min(p, max)); if (p < max) anim = requestAnimationFrame(f); };
    anim = requestAnimationFrame(f);
  });
  pintar();
}

// ------------------------------------------------------------------ T6 · ranuras de RAM
function ranuras(host) {
  const st = { r: [true, false, true, false], iguales: true, chipset: true };
  const pintar = () => {
    const n = st.r.filter(Boolean).length, p13 = st.r[0] && st.r[2], p24 = st.r[1] && st.r[3];
    let modo, txt, cls = 'ok';
    if (!n) { modo = 'Sin RAM'; txt = 'Sin memoria principal el ordenador no puede arrancar: los procesos tienen que estar en la RAM.'; cls = 'ko'; }
    else if (!st.chipset) { modo = 'Single Channel'; txt = 'El chipset no admite Dual Channel: se accede a un módulo cada vez, pongas los que pongas.'; cls = 'ko'; }
    else if (p13 || p24) { modo = 'Dual Channel'; txt = `Los módulos de la ${p13 ? '1 y la 3' : '2 y la 4'}${p13 && p24 ? ' (y de la 2 y la 4)' : ''} se leen y escriben <b>a la vez</b>: más velocidad.`; }
    else if (n === 1) { modo = 'Single Channel'; txt = 'Con un solo módulo se accede a uno cada vez.'; cls = 'ko'; }
    else { modo = 'Single Channel'; txt = 'Estos módulos no forman pareja. Las parejas van del mismo color: la 1 y la 3, o la 2 y la 4.'; cls = 'ko'; }
    host.innerHTML = `<div class="placa"><span class="placa-cpu">CPU</span><div class="slots">${st.r.map((v, i) => `<button type="button" class="slot c${i % 2}" data-i="${i}" aria-pressed="${v}"><span>${i + 1}</span>${v ? '<i class="modulo"></i>' : ''}</button>`).join('')}</div></div>
      <div class="w-ctrl"><label class="chk"><input type="checkbox" data-k="iguales" ${st.iguales ? 'checked' : ''}> Módulos iguales (misma capacidad, velocidad, latencia y marca)</label>
        <label class="chk"><input type="checkbox" data-k="chipset" ${st.chipset ? 'checked' : ''}> El chipset admite Dual Channel</label></div>
      <p class="w-msg ${cls}"><b>${modo}.</b> ${txt}${n >= 2 && !st.iguales ? '<br>⚠ No mezcles módulos de distinta velocidad, latencia o marca.' : ''}</p>
      <p class="tenue peq">Pulsa las ranuras para poner o quitar módulos. Para 32 GB lo mejor: <b>dos módulos iguales de 16 GB</b> en la pareja.</p>`;
  };
  host.addEventListener('click', ev => { const s = ev.target.closest('.slot'); if (s) { st.r[s.dataset.i] = !st.r[s.dataset.i]; pintar(); } });
  host.addEventListener('change', ev => { const k = ev.target.dataset.k; if (k) { st[k] = ev.target.checked; pintar(); } });
  pintar();
}

// ------------------------------------------------------------------ T6 · disco duro
function disco(host) {
  const c = 100, R = [[86, 70], [68, 52], [50, 34]], N = 12;
  const pt = (r, a) => { const t = (a - 90) * Math.PI / 180; return `${(c + r * Math.cos(t)).toFixed(1)},${(c + r * Math.sin(t)).toFixed(1)}`; };
  const seg = (r2, r1, a1, a2, cls) => `<path class="${cls}" d="M${pt(r2, a1)} A${r2},${r2} 0 0 1 ${pt(r2, a2)} L${pt(r1, a2)} A${r1},${r1} 0 0 0 ${pt(r1, a1)}Z"/>`;
  const D = {
    pista: ['Pista', 'Cada una de las <b>circunferencias concéntricas</b> de una cara del plato.', (p, s) => p === 0],
    sector: ['Sector', 'Cada <b>parte de una pista</b>. Ahí se guarda la información. Un fichero ocupa en disco, como mínimo, un sector.', (p, s) => p === 0 && s === 2],
    geo: ['Sector geométrico', 'Sectores <b>contiguos de pistas diferentes</b> (una «porción de pizza»).', (p, s) => s === 2],
    cluster: ['Clúster', 'Sectores <b>contiguos de la misma pista</b>.', (p, s) => p === 1 && s >= 5 && s <= 7],
    cilindro: ['Cilindro', 'La <b>misma pista en todos los platos</b>. Es abstracto: no existe físicamente.', null],
    cara: ['Cara y cabeza L/E', 'Cada plato tiene <b>2 caras</b> y hay <b>una cabeza de lectura/escritura por cara</b>. El motor gira los platos y mueve los cabezales.', null],
  };
  let k = 'pista';
  const pintar = () => {
    const f = D[k][2];
    const plato = `<svg viewBox="0 0 200 200" class="hdd" role="img" aria-label="Plato de disco duro"><circle cx="100" cy="100" r="92" class="hdd-p"/>
      ${R.map(([r2, r1], p) => Array.from({ length: N }, (_, s) => seg(r2, r1, s * 30 + 1, s * 30 + 29, f && f(p, s) ? 'on' : 'off')).join('')).join('')}
      <circle cx="100" cy="100" r="14" class="hdd-eje"/></svg>`;
    const lateral = `<svg viewBox="0 0 200 200" class="hdd" role="img" aria-label="Vista lateral: tres platos">
      ${[50, 100, 150].map(y => `<ellipse cx="100" cy="${y}" rx="80" ry="16" class="hdd-p"/><ellipse cx="100" cy="${y}" rx="58" ry="11" class="${k === 'cilindro' ? 'cil' : 'off2'}"/>`).join('')}
      <rect x="96" y="40" width="8" height="122" class="hdd-eje"/>
      ${k === 'cara' ? [50, 100, 150].flatMap(y => [y - 9, y + 9]).map(y => `<line x1="190" y1="${y}" x2="128" y2="${y}" class="brazo"/><circle cx="128" cy="${y}" r="3.5" class="cabeza"/>`).join('') : ''}</svg>`;
    host.innerHTML = `<div class="disco"><div class="disco-vis">${['cilindro', 'cara'].includes(k) ? lateral : plato}</div>
      <div class="disco-i"><div class="disco-b">${Object.entries(D).map(([id, d]) => `<button type="button" class="btn peq ${id === k ? 'neon' : ''}" data-k="${id}">${d[0]}</button>`).join('')}</div>
      <p class="w-msg"><b>${D[k][0]}:</b> ${D[k][1]}</p><p class="tenue peq">Truco: sector geométrico = pistas <b>diferentes</b>; clúster = la <b>misma</b> pista.</p></div></div>`;
  };
  host.addEventListener('click', ev => { const b = ev.target.closest('[data-k]'); if (b) { k = b.dataset.k; pintar(); } });
  pintar();
}

// ------------------------------------------------------------------ T6 · particiones
function particiones(host) {
  const FS = ['Sin formato', 'NTFS', 'FAT32', 'Ext4'];
  const FSI = ['Todavía no tiene sistema de archivos: no se puede guardar nada.', 'NTFS: el predominante en Windows.', 'FAT32: antiguo de Windows, en desuso. Ficheros de 4 GB como máximo.', 'Ext4: la versión actual del sistema de archivos de Linux.'];
  let tabla = 'MBR', ps = [], msg = 'Añade particiones. Pulsa una partición para formatearla (darle un sistema de archivos).', ko = false;
  const prim = () => ps.filter(p => p.t === 'Primaria').length, ext = () => ps.some(p => p.t === 'Extendida'), log = () => ps.filter(p => p.t === 'Lógica').length;
  const add = t => {
    ko = true;
    if (tabla === 'GPT') { if (ps.length >= 128) { msg = 'GPT admite hasta 128 particiones en Windows.'; return; } ps.push({ t: 'Partición', fs: 0 }); ko = false; msg = `Partición ${ps.length}. En GPT no hay extendidas ni lógicas: no hacen falta.`; return; }
    if (t === 'Primaria' || t === 'Extendida') {
      if (prim() + (ext() ? 1 : 0) >= 4) { msg = '✗ MBR solo admite <b>4 primarias, o 3 primarias + 1 extendida</b>. Para más, crea lógicas dentro de la extendida.'; return; }
      if (t === 'Extendida' && ext()) { msg = '✗ Solo puede haber <b>una</b> partición extendida.'; return; }
    }
    if (t === 'Lógica') {
      if (!ext()) { msg = '✗ Las lógicas van <b>dentro de la extendida</b>: crea antes una extendida.'; return; }
      if (log() >= 23) { msg = '✗ La extendida admite hasta <b>23 lógicas</b>.'; return; }
    }
    ps.push({ t, fs: 0 }); ko = false;
    msg = { Primaria: 'Primaria: aquí se instala un sistema operativo (en la BIOS, Boot Sequence, eliges con cuál arrancar). Hasta 2 TB cada una.', Extendida: 'Extendida: ocupa el hueco de una primaria y es un contenedor para lógicas.', Lógica: 'Lógica: dentro de la extendida, para guardar archivos.' }[t];
  };
  const pintar = () => {
    const orden = tabla === 'MBR' ? [...ps.filter(p => p.t === 'Primaria'), ...ps.filter(p => p.t === 'Extendida')] : ps;
    host.innerHTML = `<div class="w-ctrl">${['MBR', 'GPT'].map(t => `<button type="button" class="btn peq ${t === tabla ? 'neon' : ''}" data-t="${t}">${t}</button>`).join('')}
      <span class="tenue peq">${tabla === 'MBR' ? 'Master Boot Record · BIOS antiguas' : 'GUID Partition Table · UEFI'}</span></div>
      <div class="disco-barra">${orden.length ? orden.map(p => p.t === 'Extendida'
        ? `<div class="part ext"><small>Extendida</small><div class="logicas">${ps.filter(x => x.t === 'Lógica').map(l => `<button type="button" class="part log" data-p="${ps.indexOf(l)}">Lógica<small>${FS[l.fs]}</small></button>`).join('') || '<span class="tenue peq">vacía</span>'}</div></div>`
        : `<button type="button" class="part ${p.t === 'Primaria' ? 'pri' : 'gpt'}" data-p="${ps.indexOf(p)}">${p.t}<small>${FS[p.fs]}</small></button>`).join('') : '<span class="tenue">Disco sin particionar</span>'}</div>
      <div class="w-ctrl">${tabla === 'MBR' ? ['Primaria', 'Extendida', 'Lógica'].map(t => `<button type="button" class="btn peq" data-add="${t}">+ ${t}</button>`).join('') : '<button type="button" class="btn peq" data-add="Partición">+ Partición</button>'}
        <button type="button" class="btn peq" data-a="quitar" ${ps.length ? '' : 'disabled'}>Quitar la última</button></div>
      <p class="w-msg ${ko ? 'ko' : ''}">${msg}</p>
      <p class="tenue peq">${tabla === 'MBR' ? `Primarias + extendida: <b>${prim() + (ext() ? 1 : 0)}/4</b> · Lógicas: <b>${log()}/23</b>` : `Particiones: <b>${ps.length}/128</b>. Una herramienta antigua que solo entiende MBR ve el disco GPT como <b>una sola partición</b> que ocupa todo.`}</p>`;
  };
  host.addEventListener('click', ev => {
    const t = ev.target.closest('[data-t]'); if (t) { tabla = t.dataset.t; ps = []; ko = false; msg = tabla === 'MBR' ? 'MBR: 4 primarias, o 3 primarias + 1 extendida con hasta 23 lógicas.' : 'GPT: hasta 128 particiones en Windows, sin extendidas ni lógicas.'; pintar(); return; }
    const a = ev.target.closest('[data-add]'); if (a) { add(a.dataset.add); pintar(); return; }
    const p = ev.target.closest('[data-p]'); if (p) { const x = ps[p.dataset.p]; x.fs = (x.fs + 1) % FS.length; ko = false; msg = `Formatear = dar un sistema de archivos (borra lo que hubiera). ${FSI[x.fs]}`; pintar(); return; }
    if (ev.target.closest('[data-a="quitar"]')) { const u = ps.pop(); if (u?.t === 'Extendida') ps = ps.filter(x => x.t !== 'Lógica'); ko = false; msg = 'Quitada.'; pintar(); }
  });
  pintar();
}

// ------------------------------------------------------------------ T7 · tipo de periférico
function periferico(host) {
  const Q = [['mete', 'Mete datos en el ordenador'], ['saca', 'Saca información del ordenador'], ['guarda', 'Guarda datos de forma permanente'], ['red', 'Conecta ordenadores entre sí, en red']];
  const EJ = { Teclado: ['mete'], Monitor: ['saca'], 'Pantalla táctil': ['mete', 'saca'], Pendrive: ['guarda'], Router: ['red'], 'Cascos con micro': ['mete', 'saca'], 'Impresora multifunción': ['mete', 'saca'], Escáner: ['mete'], Impresora: ['saca'] };
  let st = new Set(['mete', 'saca']);
  const pintar = () => {
    const tipo = st.has('red') ? ['Comunicación', 'Conecta equipos: router, switch, punto de acceso.'] : st.has('guarda') ? ['Almacenamiento', 'Guarda de forma permanente: disco externo, pendrive, SD.']
      : st.has('mete') && st.has('saca') ? ['Entrada/salida (mixto)', 'Mete y saca datos: pantalla táctil, cascos con micro, multifunción.'] : st.has('mete') ? ['Entrada', 'Solo mete datos: teclado, ratón, micrófono, webcam, escáner.']
      : st.has('saca') ? ['Salida', 'Solo saca información: monitor, cascos, impresora.'] : null;
    host.innerHTML = `<div class="per">${Q.map(([k, t]) => `<label class="chk"><input type="checkbox" data-k="${k}" ${st.has(k) ? 'checked' : ''}> ${t}</label>`).join('')}</div>
      <p class="w-msg ${tipo ? 'ok' : ''}">${tipo ? `Es un periférico de <b>${tipo[0]}</b>. ${tipo[1]}` : 'Marca lo que hace.'}</p>
      <div class="w-ctrl"><span class="tenue peq">Prueba con:</span>${Object.keys(EJ).map(e => `<button type="button" class="btn peq" data-e="${e}">${e}</button>`).join('')}</div>`;
  };
  host.addEventListener('change', ev => { const k = ev.target.dataset.k; if (k) { ev.target.checked ? st.add(k) : st.delete(k); pintar(); } });
  host.addEventListener('click', ev => { const e = ev.target.closest('[data-e]'); if (e) { st = new Set(EJ[e.dataset.e]); pintar(); } });
  pintar();
}

// ------------------------------------------------------------------ T9 · compilador e intérprete
function compila(host) {
  const L = ['print("Hola")', 'x = 5 * 2', 'print(x +)   ← error de sintaxis', 'print("Adiós")'];
  let modo = 'compilador', paso = 0;
  const pasosDe = m => m === 'compilador'
    ? [{ l: -1, t: 'El compilador <b>revisa todo el código antes</b> (errores léxicos y sintácticos)…' }, { l: 2, t: '✗ Encuentra el error de la línea 3. <b>No genera el ejecutable</b>: no se ejecuta ni una línea. Corriges y vuelves a compilar.', ko: true }]
    : [{ l: 0, t: 'Ejecuta la línea 1 → imprime «Hola».', out: 'Hola' }, { l: 1, t: 'Ejecuta la línea 2 → x vale 10.' }, { l: 2, t: '✗ Al llegar a la línea 3 encuentra el error y <b>se para ahí</b>. Las líneas 1 y 2 ya se ejecutaron.', ko: true }];
  const pintar = () => {
    const P = pasosDe(modo), p = P[paso - 1];
    host.innerHTML = `<div class="w-ctrl">${['compilador', 'intérprete'].map(m => `<button type="button" class="btn peq ${m === modo ? 'neon' : ''}" data-m="${m}">${m === 'compilador' ? 'Compilador (Java)' : 'Intérprete (Python)'}</button>`).join('')}</div>
      <ol class="cod">${L.map((l, i) => `<li class="${p && (p.l === i || (p.l === -1)) ? (p.ko && p.l === i ? 'ko' : 'on') : ''}"><code>${esc(l)}</code></li>`).join('')}</ol>
      <div class="w-ctrl"><button type="button" class="btn neon peq" data-a="sig" ${paso >= P.length ? 'disabled' : ''}>${paso ? 'Siguiente ▸' : '▶ Ejecutar'}</button><button type="button" class="btn peq" data-a="r">↺</button></div>
      <p class="w-msg ${p?.ko ? 'ko' : ''}">${p ? p.t : 'Pulsa Ejecutar.'}</p>
      <p class="tenue peq">Un <b>IDE</b> (Eclipse, IntelliJ) junta editor, compilador o intérprete y plugins en un solo programa.</p>`;
  };
  host.addEventListener('click', ev => {
    const m = ev.target.closest('[data-m]'); if (m) { modo = m.dataset.m; paso = 0; pintar(); return; }
    const a = ev.target.closest('[data-a]')?.dataset.a; if (a === 'sig') paso++; if (a === 'r') paso = 0; if (a) pintar();
  });
  pintar();
}
