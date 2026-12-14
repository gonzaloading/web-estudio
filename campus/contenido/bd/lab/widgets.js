// Simuladores de BD//LAB: cada uno explica «con las manos» un concepto de los temas 1 y 2.
// En el temario: { widget: 'nombre' }.
import { esc, md } from '../../programacion/lab/java.js';
import { dibujarER, PALETA_CSS } from './er.js';

export const WIDGETS = {
  codifica: ['Del carácter a los bytes', 'Escribe un texto y mira cuántos bits necesita cada carácter en ASCII y en Unicode'],
  acceso: ['Busca un registro en un fichero', 'El mismo fichero con organización secuencial, directa e indexada'],
  arbol: ['El árbol binario de un índice', 'Inserta claves, busca y mira el factor de equilibrio de cada nodo'],
  tabla: ['Anatomía de una base de datos', 'Pulsa cada concepto y mira dónde está en una tabla de verdad'],
  linea: ['La evolución de las bases de datos', 'Pulsa cada época: soporte, tipo de base de datos e hitos'],
  transaccion: ['Una transacción en un banco', 'Lanza sentencias SQL, confírmalas o deshazlas, y mira qué sublenguaje es cada una'],
  sgbd: ['¿Qué tipo de SGBD necesita?', 'Elige un caso y mira qué gestor le conviene'],
  modelos: ['Del problema a la base de datos', 'Una biblioteca, del documento SRS al SQL, modelo a modelo'],
  participacion: ['Calculadora de participación y cardinalidad', 'Responde las dos preguntas y mira dónde va cada (mín,máx)'],
  debil: ['¿Débil por existencia o por identificación?', 'Dos preguntas bastan para saberlo'],
  jerarquia: ['Total o parcial, exclusiva o inclusiva', 'Cambia la jerarquía y mira qué personas caben en ella'],
};

export function montarWidget(host, w) {
  const f = { codifica, acceso, arbol, tabla, linea, transaccion, sgbd, modelos, participacion, debil, jerarquia }[w.widget];
  if (f) f(host, w);
}

const seg = (k, ops, v) => `<div class="seg">${ops.map(([id, t]) => `<button type="button" data-${k}="${id}" class="${String(id) === String(v) ? 'on' : ''}">${t}</button>`).join('')}</div>`;
const er = d => `<div class="er-w">${dibujarER(d, { paleta: PALETA_CSS })}</div>`;

// ------------------------------------------------------------------ B1 · codificación de caracteres
function codifica(host) {
  host.innerHTML = `<div class="w-ctrl"><input class="in" data-t value="Año 2€ 😀" aria-label="Texto" style="max-width:260px" spellcheck="false">
      ${['Hola', 'Año', 'café', '2€', '😀'].map(t => `<button type="button" class="btn peq" data-p="${t}">${t}</button>`).join('')}</div>
    <div class="bd-leyenda"><span><i style="border-color:var(--ok)"></i>ASCII (0–127, 7 bits)</span><span><i style="border-color:var(--amb);background:var(--amb-t)"></i>ASCII extendido (128–255, 8 bits)</span><span><i style="border-color:var(--mor);background:var(--mor-t)"></i>Solo Unicode</span></div>
    <div class="w-out"></div>`;
  const out = host.querySelector('.w-out'), inp = host.querySelector('[data-t]');
  const pintar = () => {
    const cs = [...inp.value].slice(0, 24);
    let u8 = 0, u16 = 0, ascii = true, ext = true;
    const fichas = cs.map(c => {
      const cp = c.codePointAt(0), b8 = [...new TextEncoder().encode(c)];
      u8 += b8.length; u16 += cp > 0xffff ? 2 : 1;
      if (cp > 127) ascii = false; if (cp > 255) ext = false;
      const cl = cp < 128 ? 'ascii' : cp < 256 ? 'ext' : 'uni';
      const cod = cp < 128 ? `${cp} = ${cp.toString(2).padStart(7, '0')}` : cp < 256 ? `${cp} = ${cp.toString(2)}` : `U+${cp.toString(16).toUpperCase().padStart(4, '0')}`;
      return `<div class="bd-char ${cl}"><b>${c === ' ' ? '␣' : esc(c)}</b><code>${cod}</code><span>UTF-8: ${b8.length} B</span></div>`;
    }).join('');
    const n = cs.length;
    out.innerHTML = `<div class="bd-chars">${fichas || '<span class="tenue">Escribe algo.</span>'}</div>
      <div class="ed-ficha"><div><span>ASCII (7 bits)</span><b>${ascii ? `${n} caracteres · ${n * 7} bits` : '✗ No se puede: hay caracteres de fuera'}</b></div>
        <div><span>ASCII extendido (8 bits)</span><b>${ext ? `${n} bytes` : '✗ No se puede: hay caracteres de fuera'}</b></div>
        <div><span>Unicode · UTF-8</span><b>${u8} bytes (de 1 a 4 por carácter)</b></div>
        <div><span>Unicode · UTF-16</span><b>${u16 * 2} bytes (1 o 2 unidades de 16 bits)</b></div>
        <div><span>Unicode · UTF-32</span><b>${n * 4} bytes (siempre 1 unidad de 32 bits)</b></div></div>
      <p class="w-msg">${ascii ? 'Todo es ASCII: letras sin tilde, números y signos. En UTF-8 cada uno ocupa <b>1 byte</b>, igual que en ASCII.' : ext ? 'La <b>ñ</b>, las tildes o la ç no están en el ASCII de 7 bits: hacen falta los <b>8 bits del ASCII extendido</b> (el de los alfabetos europeos) o Unicode.' : 'Hay caracteres (el <b>€</b>, emojis, otros alfabetos…) que solo caben en <b>Unicode</b>, que hoy usa hasta <b>21 bits</b>.'}</p>`;
  };
  inp.addEventListener('input', pintar);
  host.addEventListener('click', ev => { const b = ev.target.closest('[data-p]'); if (b) { inp.value = b.dataset.p; pintar(); } });
  pintar();
}

// ------------------------------------------------------------------ B2 · acceso secuencial, directo e indexado
function acceso(host) {
  const NOM = ['Lucía', 'Hugo', 'Martina', 'Mateo', 'Sofía', 'Leo', 'Paula', 'Daniel', 'Valeria', 'Pablo', 'Julia', 'Álvaro'];
  const regs = NOM.map((n, i) => ({ num: i + 1, nombre: n }));
  const LONG = 50; // bytes por registro en el fichero directo (longitud fija)
  let org = 'sec', obj = 7, t = null;
  const INFO = {
    sec: ['Secuencial', 'Para llegar a un registro hay que **leer todos los anteriores**, siempre hacia delante. Los registros tienen **longitud variable**, así que no se puede calcular dónde empieza cada uno. Es lo que hacía una **cinta magnética**.'],
    dir: ['Directo (aleatorio)', 'Los registros tienen **longitud fija** (aquí 50 bytes), así que la posición se **calcula**: (n.º − 1) × 50. El puntero salta a ese **byte** y lee solo ese registro.'],
    idx: ['Indexado', 'Es un fichero directo con un **índice** cargado en la **RAM**. Aquí el índice es por **nombre**, que **no es la clave**: se busca en el índice (rápido, está ordenado) y con el n.º de registro se salta al dato.'],
  };
  const pintar = () => {
    const ordenados = [...regs].sort((a, b) => a.nombre.localeCompare(b.nombre, 'es'));
    host.innerHTML = `<div class="w-ctrl">${seg('o', [['sec', 'Secuencial'], ['dir', 'Directo'], ['idx', 'Indexado']], org)}
        <label>Buscar ${org === 'idx' ? 'a' : 'el registro n.º'} <select class="in" data-obj style="width:auto">${regs.map(r => `<option value="${r.num}" ${r.num === obj ? 'selected' : ''}>${org === 'idx' ? r.nombre : r.num}</option>`).join('')}</select></label>
        <button type="button" class="btn neon peq" data-go>▶ Buscar</button></div>
      <p class="peq">${md(`**${INFO[org][0]}.** ${INFO[org][1]}`)}</p>
      ${org === 'idx' ? `<div class="bd-cont"><span>Índice en RAM (por nombre): ${ordenados.map(r => `<b data-ix="${r.num}">${r.nombre}→${r.num}</b>`).join(' · ')}</span></div>` : ''}
      <div class="bd-reg">${regs.map(r => `<div class="bd-r" data-r="${r.num}"><small>${org === 'dir' ? `byte ${(r.num - 1) * LONG}` : `reg. ${r.num}`}</small>${r.num} · ${r.nombre}</div>`).join('')}</div>
      <div class="bd-cont"><span>Lecturas en disco: <b data-lec>0</b></span><span>Comparaciones en el índice: <b data-cmp>${org === 'idx' ? 0 : '—'}</b></span></div>
      <p class="w-msg" data-msg>Elige un registro y pulsa Buscar.</p>`;
  };
  const buscar = () => {
    clearInterval(t);
    host.querySelectorAll('.bd-r').forEach(x => x.classList.remove('leido', 'diana'));
    const lec = host.querySelector('[data-lec]'), msg = host.querySelector('[data-msg]'), cmp = host.querySelector('[data-cmp]');
    const marcar = (n, cl) => host.querySelector(`[data-r="${n}"]`)?.classList.add(cl);
    if (org === 'sec') {
      let i = 0;
      t = setInterval(() => {
        i++; lec.textContent = i; marcar(i, i === obj ? 'diana' : 'leido');
        if (i === obj) { clearInterval(t); msg.innerHTML = `Encontrado tras <b>${i} lecturas</b>: ha tenido que pasar por los ${i - 1} anteriores. Con el último registro serían ${regs.length}.`; }
      }, 260);
    } else if (org === 'dir') {
      lec.textContent = 1; marcar(obj, 'diana');
      msg.innerHTML = `Posición = (${obj} − 1) × ${LONG} = <b>byte ${(obj - 1) * LONG}</b>. El puntero salta ahí y lee <b>1 registro</b>, sin pasar por los anteriores.`;
    } else {
      // búsqueda binaria en el índice ordenado por nombre
      const ord = [...regs].sort((a, b) => a.nombre.localeCompare(b.nombre, 'es')), meta = regs[obj - 1].nombre;
      let lo = 0, hi = ord.length - 1, c = 0;
      while (lo <= hi) { const m = (lo + hi) >> 1; c++; const k = ord[m].nombre.localeCompare(meta, 'es'); if (!k) break; if (k < 0) lo = m + 1; else hi = m - 1; }
      cmp.textContent = c; lec.textContent = 1; marcar(obj, 'diana');
      host.querySelector(`[data-ix="${obj}"]`)?.classList.add('pass');
      msg.innerHTML = `En el índice (en RAM, ordenado) bastan <b>${c} comparaciones</b> para encontrar «${meta}» → registro ${obj}. Luego <b>1 lectura</b> en disco, como en el directo.`;
    }
  };
  host.addEventListener('click', ev => {
    const o = ev.target.closest('[data-o]'); if (o) { org = o.dataset.o; clearInterval(t); pintar(); return; }
    if (ev.target.closest('[data-go]')) buscar();
  });
  host.addEventListener('change', ev => { if (ev.target.matches('[data-obj]')) { obj = Number(ev.target.value); clearInterval(t); pintar(); } });
  pintar();
}

// ------------------------------------------------------------------ B2 · árbol binario y factor de equilibrio
function arbol(host) {
  const PRESETS = { eq: [50, 30, 70, 20, 40, 60, 80], des: [10, 20, 30, 40, 50], casi: [40, 20, 60, 10, 30, 25] };
  let claves = [...PRESETS.eq], sel = null, buscada = null;
  const fe = v => (v > 0 ? `+${v}` : v < 0 ? `−${-v}` : '0');
  const construir = () => {
    let raiz = null;
    claves.forEach((k, i) => {
      const n = { k, reg: i + 1, izq: null, der: null };
      if (!raiz) { raiz = n; return; }
      let p = raiz;
      for (;;) { const lado = k < p.k ? 'izq' : 'der'; if (!p[lado]) { p[lado] = n; break; } p = p[lado]; }
    });
    const alt = n => (n ? (n.h = 1 + Math.max(alt(n.izq), alt(n.der))) : 0);
    alt(raiz);
    const calcFE = n => { if (!n) return; n.fe = (n.izq?.h || 0) - (n.der?.h || 0); calcFE(n.izq); calcFE(n.der); };
    calcFE(raiz);
    return raiz;
  };
  const pintar = () => {
    const raiz = construir(), nodos = [];
    let i = 0;
    const rec = (n, d) => { if (!n) return; rec(n.izq, d + 1); n.i = i++; n.d = d; nodos.push(n); rec(n.der, d + 1); };
    rec(raiz, 0);
    const W = 640, H = (raiz ? raiz.h : 1) * 74 + 20, X = n => ((n.i + 1) * W) / (nodos.length + 1), Y = n => 34 + n.d * 74;
    const camino = new Set(); let comps = 0, hallado = null;
    if (buscada != null) { let p = raiz; while (p) { camino.add(p); comps++; if (p.k === buscada) { hallado = p; break; } p = buscada < p.k ? p.izq : p.der; } }
    const lineas = nodos.flatMap(n => [n.izq, n.der].filter(Boolean).map(h => `<line class="ar-l" x1="${X(n)}" y1="${Y(n)}" x2="${X(h)}" y2="${Y(h)}"/>`)).join('');
    const circ = nodos.map(n => `<g data-n="${n.k}" style="cursor:pointer"><circle class="ar-n ${Math.abs(n.fe) > 1 ? 'mal' : ''} ${camino.has(n) ? 'camino' : ''} ${n === hallado ? 'hallado' : ''}" cx="${X(n)}" cy="${Y(n)}" r="21"/>
      <text x="${X(n)}" y="${Y(n) + 5}">${n.k}</text><text class="fe ${Math.abs(n.fe) > 1 ? 'mal' : ''}" x="${X(n)}" y="${Y(n) + 36}">FE ${fe(n.fe)}</text></g>`).join('');
    const malos = nodos.filter(n => Math.abs(n.fe) > 1), s = nodos.find(n => n.k === sel);
    host.innerHTML = `<div class="w-ctrl"><input class="in" data-k type="number" placeholder="Clave" style="width:90px"><button type="button" class="btn neon peq" data-a="ins">Insertar</button>
        <button type="button" class="btn peq" data-a="bus">Buscar</button>
        ${seg('pr', [['eq', 'Equilibrado'], ['casi', 'Casi'], ['des', 'Lista ordenada']], '')}<button type="button" class="btn peq" data-a="vaciar">Vaciar</button></div>
      <div class="bd-arbol">${raiz ? `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Árbol binario">${lineas}${circ}</svg>` : '<p class="tenue">Árbol vacío: inserta una clave.</p>'}</div>
      <p class="tenue peq">Orden de inserción: ${claves.join(', ') || '—'}. Pulsa un nodo para ver lo que guarda.</p>
      ${s ? `<div class="ed-ficha"><div><span>Clave</span><b>${s.k}</b></div><div><span>N.º de registro</span><b>${s.reg}</b></div><div><span>Puntero a clave menor</span><b>${s.izq ? s.izq.k : 'nulo'}</b></div><div><span>Puntero a clave mayor</span><b>${s.der ? s.der.k : 'nulo'}</b></div><div><span>Altura del nodo</span><b>${s.h}</b></div><div><span>Factor de equilibrio</span><b>${s.izq?.h || 0} − ${s.der?.h || 0} = ${fe(s.fe)}</b></div></div>` : ''}
      <p class="w-msg">${!raiz ? '' : `FE global (desde la raíz) = altura izquierda − altura derecha = <b>${fe(raiz.fe)}</b>. ${malos.length ? `<b>No está equilibrado</b>: ${malos.map(n => n.k).join(', ')} ${malos.length > 1 ? 'tienen' : 'tiene'} un FE fuera de −1…1.` : raiz.fe === 0 ? '<b>Óptimo</b>: FE 0.' : '<b>Admisible</b>: ningún nodo pasa de ±1.'}`}
        ${buscada != null ? ` Buscar ${buscada}: <b>${comps} comparaciones</b> ${hallado ? `→ registro ${hallado.reg}` : '→ no está'} (en una lista habría que mirar hasta ${claves.filter(k => k <= buscada).length || claves.length}).` : ''}</p>`;
  };
  host.addEventListener('click', ev => {
    const pr = ev.target.closest('[data-pr]'); if (pr) { claves = [...PRESETS[pr.dataset.pr]]; sel = buscada = null; pintar(); return; }
    const g = ev.target.closest('[data-n]'); if (g) { sel = Number(g.dataset.n); pintar(); return; }
    const a = ev.target.closest('[data-a]')?.dataset.a; if (!a) return;
    const v = Number(host.querySelector('[data-k]').value);
    if (a === 'vaciar') { claves = []; sel = buscada = null; }
    if (a === 'ins' && Number.isFinite(v) && host.querySelector('[data-k]').value !== '' && !claves.includes(v) && claves.length < 15) { claves.push(v); buscada = null; }
    if (a === 'bus' && host.querySelector('[data-k]').value !== '') buscada = v;
    pintar();
  });
  host.addEventListener('keydown', ev => { if (ev.key === 'Enter' && ev.target.matches('[data-k]')) host.querySelector('[data-a="ins"]').click(); });
  pintar();
}

// ------------------------------------------------------------------ B3 · conceptos sobre una tabla
function tabla(host) {
  const COL = [['dni', 'Alfanumérico'], ['nombre', 'Alfanumérico'], ['ciudad', 'Alfanumérico'], ['nota', 'Numérico']];
  const FIL = [['11111111A', 'Ana', 'Sevilla', 7.5], ['22222222B', 'Luis', 'Málaga', 4], ['33333333C', 'Eva', 'Sevilla', 9], ['44444444D', 'Raúl', 'Cádiz', 6], ['55555555E', 'Irene', 'Málaga', 3.5]];
  const C = {
    dato: ['Dato', 'información concreta sobre algún concepto.', 'La celda «Sevilla» es un dato.'],
    campo: ['Campo (columna)', 'identificador para toda una familia de datos. Pertenece a un tipo de datos.', 'La columna «ciudad».'],
    tipo: ['Tipo de datos', 'indica la naturaleza del campo: numérico o alfanumérico.', 'Mira la segunda fila de la cabecera.'],
    registro: ['Registro (tupla, fila)', 'recolección de datos referentes a un mismo concepto.', 'Todo lo que se sabe de Eva.'],
    clave: ['Campo clave', 'campo especial que identifica de forma única a cada registro.', 'El dni (subrayado): no hay dos iguales.'],
    tabla: ['Tabla', 'conjunto de registros bajo un mismo nombre.', 'La tabla se llama ALUMNOS.'],
    consulta: ['Consulta', 'instrucción para hacer peticiones a una base de datos.', ''],
    indice: ['Índice', 'estructura que almacena ciertos datos de una tabla y hace más fácil buscar y ordenar sus registros.', ''],
    vista: ['Vista', 'transformación de una o más tablas para obtener una tabla nueva, virtual: no se guardan sus datos, solo su definición.', ''],
    informe: ['Informe', 'listado ordenado de campos y registros seleccionados en un formato fácil de leer.', ''],
    guion: ['Guion (script)', 'conjunto de instrucciones que, ejecutadas en orden, hacen operaciones avanzadas de mantenimiento de los datos.', ''],
    proc: ['Procedimiento', 'tipo especial de script que se guarda en la base de datos y forma parte de su esquema.', ''],
    esquema: ['Esquema (metadatos)', 'todo lo necesario para organizar la información (tablas, campos…) y otros objetos (vistas, índices, procedimientos). Los SGBD modernos lo guardan en tablas que se pueden consultar.', ''],
  };
  let v = 'dato';
  const t = (filas, cols, extra = '') => `<div class="tabla-w"><table class="tabla bd-tabla">${extra}<thead><tr>${cols.map(c => `<th>${c}</th>`).join('')}</tr></thead><tbody>${filas.map(f => `<tr>${f.map(c => `<td>${esc(String(c).replace('.', ','))}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  const pintar = () => {
    const [nom, def, nota] = C[v];
    let cuerpo;
    if (['dato', 'campo', 'tipo', 'registro', 'clave', 'tabla'].includes(v)) {
      cuerpo = `<p class="tenue peq">Tabla <b>ALUMNOS</b>. Pulsa una celda, una cabecera o un n.º de fila.</p><div class="tabla-w"><table class="tabla bd-tabla ${v === 'tabla' ? 'sel' : ''}"><thead><tr><th></th>${COL.map(([c], j) => `<th data-c="${j}" class="${v === 'campo' && j === 2 ? 'sel' : ''} ${j === 0 ? 'clave' : ''} ${v === 'clave' && j === 0 ? 'sel' : ''}">${c}</th>`).join('')}</tr>
        ${v === 'tipo' ? `<tr><th></th>${COL.map(([, ti]) => `<th class="sel" style="font-weight:500">${ti}</th>`).join('')}</tr>` : ''}</thead>
        <tbody>${FIL.map((f, i) => `<tr><th data-f="${i}" class="${v === 'registro' && i === 2 ? 'sel' : ''}">${i + 1}</th>${f.map((c, j) => `<td data-d="${i},${j}" class="${(v === 'dato' && i === 0 && j === 2) || (v === 'campo' && j === 2) || (v === 'registro' && i === 2) || (v === 'clave' && j === 0) ? 'sel' : ''}">${esc(String(c).replace('.', ','))}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
    } else if (v === 'consulta') cuerpo = `<pre class="ed-cod">SELECT nombre, nota FROM alumnos WHERE nota >= 5;</pre>${t(FIL.filter(f => f[3] >= 5).map(f => [f[1], f[3]]), ['nombre', 'nota'])}`;
    else if (v === 'indice') cuerpo = `<p class="peq">Índice por <b>nombre</b>: guarda solo el nombre y en qué fila está, ordenado. Para buscar a «Luis» no hace falta recorrer la tabla.</p>${t(FIL.map((f, i) => [f[1], i + 1]).sort((a, b) => a[0].localeCompare(b[0], 'es')), ['nombre (ordenado)', 'n.º de fila'])}`;
    else if (v === 'vista') cuerpo = `<pre class="ed-cod">CREATE VIEW aprobados_sevilla AS\n  SELECT nombre, nota FROM alumnos\n  WHERE ciudad = 'Sevilla' AND nota >= 5;</pre>${t(FIL.filter(f => f[2] === 'Sevilla' && f[3] >= 5).map(f => [f[1], f[3]]), ['nombre', 'nota'])}<p class="tenue peq">Esta tabla no existe en el disco: se calcula cada vez que se consulta la vista. Si cambia la nota de Ana en ALUMNOS, la vista ya sale cambiada.</p>`;
    else if (v === 'informe') cuerpo = `<div class="bd-def" style="font-family:var(--mono);white-space:pre;overflow:auto">LISTADO DE ALUMNOS POR CIUDAD          Curso 2026/27\n${['Cádiz', 'Málaga', 'Sevilla'].map(c => `\n${c.toUpperCase()}\n${FIL.filter(f => f[2] === c).sort((a, b) => b[3] - a[3]).map(f => `   ${f[1].padEnd(10)} ${String(f[3]).replace('.', ',').padStart(4)}`).join('\n')}`).join('\n')}</div>`;
    else if (v === 'guion') cuerpo = `<pre class="ed-cod">-- fin de curso: guardar el histórico y vaciar las notas\nINSERT INTO historico SELECT dni, nota, 2026 FROM alumnos;\nUPDATE alumnos SET nota = NULL;\nDELETE FROM alumnos WHERE baja = 'S';</pre><p class="tenue peq">Tres instrucciones que se ejecutan en orden. Es un fichero aparte (por ejemplo <code>fin_curso.sql</code>).</p>`;
    else if (v === 'proc') cuerpo = `<pre class="ed-cod">CREATE PROCEDURE fin_de_curso()\nBEGIN\n  INSERT INTO historico SELECT dni, nota, 2026 FROM alumnos;\n  UPDATE alumnos SET nota = NULL;\nEND;\n\nCALL fin_de_curso();</pre><p class="tenue peq">El mismo guion, pero <b>guardado dentro de la base de datos</b>: forma parte del esquema y se llama por su nombre.</p>`;
    else cuerpo = `<pre class="ed-cod">SELECT table_name, column_name, data_type\nFROM information_schema.columns WHERE table_name = 'alumnos';</pre>${t(COL.map(([c, ti]) => ['alumnos', c, ti === 'Numérico' ? 'decimal' : 'varchar']), ['table_name', 'column_name', 'data_type'])}<p class="tenue peq">Los <b>metadatos</b> son «datos sobre los datos»: el SGBD guarda el esquema en tablas como estas, y se consultan con SQL como cualquier otra.</p>`;
    host.innerHTML = `<div class="w-ctrl">${seg('v', Object.entries(C).map(([k, [n]]) => [k, n.split(' (')[0]]), v)}</div>
      <div class="bd-def"><b>${nom}</b>: ${def} ${nota ? `<span class="tenue">${nota}</span>` : ''}</div>${cuerpo}`;
  };
  host.addEventListener('click', ev => {
    const b = ev.target.closest('[data-v]'); if (b) { v = b.dataset.v; pintar(); return; }
    if (ev.target.closest('[data-d]')) { v = 'dato'; pintar(); }
    else if (ev.target.closest('[data-c]')) { v = ev.target.closest('[data-c]').dataset.c === '0' ? 'clave' : 'campo'; pintar(); }
    else if (ev.target.closest('[data-f]')) { v = 'registro'; pintar(); }
  });
  pintar();
}

// ------------------------------------------------------------------ B4 · evolución
function linea(host) {
  const E = [
    ['1950', 'Cintas', 'Cintas magnéticas (lectura **secuencial**)', '**Generación cero**: «aplicaciones basadas en sistemas de ficheros». Se guardaban ficheros **maestros** y de **movimientos**.'],
    ['1960', 'Discos', 'Discos magnéticos (acceso **directo**)', 'Aparecen las BBDD **jerárquicas** y **en red**: la información en **listas enlazadas** y **árboles**.'],
    ['1970', 'Relacional', 'Discos', 'BBDD **relacionales**. **Edgar F. Codd** define el modelo relacional; **Larry Ellison** se inspira en su artículo y crea el SGBD de **Oracle**, que nace como proyecto para la **CIA**. El modelo de Codd sigue siendo el más usado.'],
    ['1980', 'DB2 y SQL', 'Discos', '**IBM** lanza su SGBD **DB2** y, según los apuntes, unos años más tarde el lenguaje **SQL**, hoy el estándar para las BBDD relacionales.'],
    ['~1995', 'Paralelas', 'Varios servidores', 'IBM saca una versión de DB2 que **divide una BD grande en varios servidores** unidos por líneas de alta velocidad: BBDD **paralelas**.'],
    ['~1999', 'Objetos', 'Discos', 'IBM y Oracle añaden a sus SGBD la manipulación de **objetos**: BBDD **orientadas a objetos**. Se guardan colecciones de objetos con datos **e instrucciones** para procesarlos.'],
    ['Internet', 'Distribuidas', 'Muchos ordenadores (nodos)', 'La información crece de forma exponencial: BBDD **distribuidas** (más **nodos** controlando la BD) y **multidimensionales** (**cubos** de información para el software de **ayuda a la decisión**).'],
    ['Hoy', 'Otros tipos', 'De todo', 'BBDD **espaciales o geográficas** (mapas), **documentales** (búsquedas complejas en textos largos) y **deductivas** (hechos + lógica para **inferir** hechos nuevos).'],
  ];
  let v = 0;
  const pintar = () => {
    const [a, t, sop, txt] = E[v];
    host.innerHTML = `<div class="bd-linea">${E.map(([a2, t2], i) => `<button type="button" data-i="${i}" class="${i === v ? 'on' : ''}">${a2}<small>${t2}</small></button>`).join('')}</div>
      <div class="ed-ficha"><div><span>Época</span><b>${a}</b></div><div><span>Soporte</span><b>${md(sop)}</b></div></div>
      <p class="w-msg">${md(txt)}</p>
      ${v === 1 ? '<p class="peq" style="color:var(--ko)">⚠ Ojo: en la diapositiva 41 los apuntes intercambian red y jerárquicas. Mira la nota de la lección.</p>' : ''}
      <div class="acc"><button type="button" class="btn peq" data-m="-1" ${v ? '' : 'disabled'}>← Antes</button><button type="button" class="btn neon peq" data-m="1" ${v < E.length - 1 ? '' : 'disabled'}>Después →</button></div>`;
  };
  host.addEventListener('click', ev => {
    const b = ev.target.closest('[data-i]'); if (b) { v = Number(b.dataset.i); pintar(); return; }
    const m = ev.target.closest('[data-m]'); if (m) { v = Math.max(0, Math.min(E.length - 1, v + Number(m.dataset.m))); pintar(); }
  });
  pintar();
}

// ------------------------------------------------------------------ B5 · transacciones y sublenguajes de SQL
function transaccion(host) {
  let conf, trab, log, tablas, permiso;
  const reset = () => { conf = { ana: 500, luis: 200 }; trab = { ...conf }; log = []; tablas = ['cuentas']; permiso = false; };
  const S = [
    ['sel', 'DML', 'SELECT * FROM cuentas;'],
    ['menos', 'DML', "UPDATE cuentas SET saldo = saldo - 100 WHERE titular = 'ana';"],
    ['mas', 'DML', "UPDATE cuentas SET saldo = saldo + 100 WHERE titular = 'luis';"],
    ['commit', 'TCL', 'COMMIT;'],
    ['rollback', 'TCL', 'ROLLBACK;'],
    ['luz', '', '💥 Se va la luz a mitad'],
    ['grant', 'DCL', 'GRANT SELECT ON cuentas TO pepe;'],
    ['revoke', 'DCL', 'REVOKE SELECT ON cuentas FROM pepe;'],
    ['create', 'DDL', 'CREATE TABLE movimientos (...);'],
    ['drop', 'DDL', 'DROP TABLE movimientos;'],
  ];
  const pend = () => trab.ana !== conf.ana || trab.luis !== conf.luis;
  const pintar = () => {
    host.innerHTML = `<div class="bd-cuentas">${['ana', 'luis'].map(t => `<div class="${trab[t] !== conf[t] ? 'cambia' : ''}"><small>Cuenta de ${t === 'ana' ? 'Ana' : 'Luis'}</small><b>${trab[t]} €</b><small>${trab[t] !== conf[t] ? `pendiente de COMMIT (confirmado: ${conf[t]} €)` : 'confirmado'}</small></div>`).join('')}
        <div><small>Tablas (DDL)</small><b style="font-size:14px">${tablas.join(', ')}</b><small>pepe ${permiso ? '<b class="bd-msg-ok">puede</b>' : 'no puede'} leer cuentas (DCL)</small></div></div>
      <div class="bd-pasos">${S.map(([id, , s]) => `<button type="button" class="btn peq" data-s="${id}" style="font-family:var(--mono);font-size:12px">${esc(s)}</button>`).join('')}</div>
      <div class="bd-log">${log.length ? log.map(l => `<div>${l}</div>`).join('') : '<span style="opacity:.6">-- Pasa 100 € de Ana a Luis: los dos UPDATE y luego COMMIT. Prueba también ROLLBACK o que se vaya la luz entre los dos UPDATE.</span>'}</div>
      <div class="acc"><button type="button" class="btn peq" data-s="reset">↺ Empezar de nuevo</button></div>`;
    const l = host.querySelector('.bd-log'); l.scrollTop = l.scrollHeight;
  };
  const tag = s => `<span class="tag ${s}">${s}</span>`;
  host.addEventListener('click', ev => {
    const b = ev.target.closest('[data-s]'); if (!b) return;
    const id = b.dataset.s, [, sub, txt] = S.find(x => x[0] === id) || [];
    if (id === 'reset') { reset(); pintar(); return; }
    let r = '';
    if (id === 'sel') r = `ana ${trab.ana} € · luis ${trab.luis} €`;
    if (id === 'menos') { trab.ana -= 100; r = '1 fila modificada (aún sin confirmar)'; }
    if (id === 'mas') { trab.luis += 100; r = '1 fila modificada (aún sin confirmar)'; }
    if (id === 'commit') { r = pend() ? 'cambios confirmados: ya son definitivos' : 'nada que confirmar'; conf = { ...trab }; }
    if (id === 'rollback') { r = pend() ? 'cambios deshechos: vuelve a lo último confirmado' : 'nada que deshacer'; trab = { ...conf }; }
    if (id === 'luz') { const p = pend(); trab = { ...conf }; log.push(`<span class="err">💥 Fallo del sistema. ${p ? 'Al volver, el SGBD <b>deshace</b> lo que no estaba confirmado: ni se pierden ni aparecen 100 €.' : 'No había nada pendiente: no se pierde nada.'}</span>`); pintar(); return; }
    if (id === 'grant') { permiso = true; r = 'pepe ya puede consultar cuentas'; }
    if (id === 'revoke') { permiso = false; r = 'pepe ya no puede consultar cuentas'; }
    if (id === 'create') { if (tablas.includes('movimientos')) r = '<span class="err">ERROR: la tabla ya existe</span>'; else { tablas.push('movimientos'); r = 'tabla creada'; } }
    if (id === 'drop') { if (!tablas.includes('movimientos')) r = '<span class="err">ERROR: la tabla no existe</span>'; else { tablas = tablas.filter(t => t !== 'movimientos'); r = 'tabla borrada'; } }
    log.push(`${tag(sub)}<span class="${sub}">${esc(txt)}</span><br><span style="opacity:.75">→ ${r}</span>`);
    pintar();
  });
  reset(); pintar();
}

// ------------------------------------------------------------------ B5 · tipos de SGBD
function sgbd(host) {
  const T = [['ofi', 'Ofimático', 'Bases de datos pequeñas, datos domésticos o de pequeñas empresas. Ej.: **Microsoft Access**.'],
    ['int', 'Intermedio', 'Más potente que el ofimático y mucho más barato que el corporativo. Ej.: **MySQL**, **PostgreSQL**.'],
    ['cor', 'Corporativo', 'Bases de datos muy grandes, de empresas grandes o medianas, con mucha carga: necesita un **servidor de altas prestaciones**. Ej.: **Oracle**, **DB2**, **SQL Server**.']];
  const C = [['La colección de vinilos de tu casa', 'ofi', 'Pocos datos y un solo usuario: basta con algo como Access, que además te deja hacer formularios sencillos.'],
    ['Las citas de una peluquería de barrio', 'ofi', 'Pequeña empresa, pocos datos y una pequeña aplicación para manejarlos.'],
    ['La tienda online de una pyme', 'int', 'Necesita aguantar varios usuarios a la vez en la web, pero no puede pagar un gestor corporativo: MySQL o PostgreSQL.'],
    ['Una app con miles de usuarios y poco presupuesto', 'int', 'Potencia de sobra y sin licencias caras.'],
    ['Un banco con millones de operaciones al día', 'cor', 'Base de datos enorme, muchísimas transacciones y un servidor de altas prestaciones: Oracle o DB2.'],
    ['La gestión de una gran cadena de hospitales', 'cor', 'Empresa grande, datos críticos y mucha carga.']];
  let v = 0;
  const pintar = () => {
    const [, t, e] = C[v];
    host.innerHTML = `<div class="w-ctrl">${seg('c', C.map(([n], i) => [i, n]), v)}</div>
      <div class="bd-sgbd">${T.map(([id, n, d]) => `<div class="${id === t ? 'on' : ''}"><b>${n}</b><small>${md(d)}</small></div>`).join('')}</div>
      <p class="w-msg">${md(e)}</p>`;
  };
  host.addEventListener('click', ev => { const b = ev.target.closest('[data-c]'); if (b) { v = Number(b.dataset.c); pintar(); } });
  pintar();
}

// ------------------------------------------------------------------ B6 · los tres modelos
function modelos(host) {
  const P = [
    ['SRS', 'El problema (documento SRS)', `<div class="bd-def">«Una biblioteca presta <b>libros</b> a sus <b>socios</b>. De cada socio interesa su número, nombre y teléfono. De cada libro, el ISBN y el título. Un socio puede llevarse varios libros y un libro, con el tiempo, lo lleva mucha gente. Hay que saber la <b>fecha</b> de cada préstamo.»</div>`,
      [['Lo hace', 'Analistas con los futuros usuarios, en reuniones'], ['Lo entiende', 'Cualquiera'], ['¿Depende del SGBD?', 'No']]],
    ['Conceptual', 'Modelo conceptual: diagrama E/R', er({ E: { SOCIO: { x: 0, y: 0, at: ['*num_socio', 'nombre', 'telefono'], lado: 'n' }, LIBRO: { x: 440, y: 0, at: ['*isbn', 'titulo'], lado: 'n' } }, R: [{ n: 'TOMA\nPRESTADO', x: 220, y: 0, c: [['SOCIO', '0,n'], ['LIBRO', '0,n']], card: 'N:M', at: ['fecha'], lado: 's', cp: 'n' }] }),
      [['Para qué', 'Hablar con el usuario no experto: el problema tal y como lo ve él'], ['Lo entiende', 'El usuario y el analista'], ['¿Depende del SGBD?', 'No'], ['El más común', 'Modelo Entidad/Relación']]],
    ['Lógico', 'Modelo lógico: modelo relacional', `<pre class="ed-cod">SOCIO    (<u>num_socio</u>, nombre, telefono)\nLIBRO    (<u>isbn</u>, titulo)\nPRESTAMO (<u>num_socio</u>, <u>isbn</u>, <u>fecha</u>)</pre><p class="tenue peq">Cómo se pasa del E/R a tablas lo veréis en el tema siguiente.</p>`,
      [['Para qué', 'Más técnico; se traduce fácil al físico'], ['Lo entiende', 'Sobre todo el informático'], ['¿Depende del SGBD?', 'Sí (en los apuntes)'], ['El más común', 'Modelo Relacional']]],
    ['Físico', 'Modelo físico: SQL (DDL)', `<pre class="ed-cod">CREATE TABLE socio (\n  num_socio INT PRIMARY KEY,\n  nombre    VARCHAR(60),\n  telefono  VARCHAR(15)\n);\nCREATE TABLE libro (\n  isbn   VARCHAR(13) PRIMARY KEY,\n  titulo VARCHAR(120)\n);\nCREATE TABLE prestamo ( ... );</pre>`,
      [['Para qué', 'Aplicar el modelo lógico a un SGBD concreto (MySQL, Oracle…)'], ['Se escribe en', 'SQL, sublenguaje DDL (CREATE)'], ['¿Depende del SGBD?', 'Sí, de uno concreto']]],
  ];
  let v = 0;
  const pintar = () => {
    const [, t, cont, ficha] = P[v];
    host.innerHTML = `<div class="ed-fases">${P.map(([n], i) => `<button type="button" class="ed-fase ${i === v ? 'on' : i < v ? 'hecho' : ''}" data-i="${i}"><small>${i}</small>${n}</button>`).join('')}</div>
      <h4 style="margin:4px 0 8px">${t}</h4>${cont}
      <div class="ed-ficha">${ficha.map(([a, b]) => `<div><span>${a}</span><b>${b}</b></div>`).join('')}</div>
      <p class="w-msg">${v === 0 ? 'Primero se hace el análisis: qué datos son esenciales y cuáles se descartan.' : v === 3 ? 'Orden: conceptual → lógico → físico. En problemas sencillos se puede saltar el conceptual y empezar por el lógico.' : 'Pulsa «siguiente» para bajar un nivel de abstracción.'}</p>
      <div class="acc"><button type="button" class="btn peq" data-m="-1" ${v ? '' : 'disabled'}>← Anterior</button><button type="button" class="btn neon peq" data-m="1" ${v < 3 ? '' : 'disabled'}>Siguiente →</button></div>`;
  };
  host.addEventListener('click', ev => {
    const b = ev.target.closest('[data-i]'); if (b) { v = Number(b.dataset.i); pintar(); return; }
    const m = ev.target.closest('[data-m]'); if (m) { v = Math.max(0, Math.min(3, v + Number(m.dataset.m))); pintar(); }
  });
  pintar();
}

// ------------------------------------------------------------------ B7 · participación y cardinalidad
function participacion(host) {
  const C = [
    { a: 'EMPLEADO', r: 'DIRIGE', b: 'DEPARTAMENTO', va: 'dirige', vb: 'es dirigido por', pa: '1,1', pb: '0,1' },
    { a: 'REPRESENTANTE', r: 'REPRESENTA', b: 'ACTOR', va: 'representa a', vb: 'es representado por', pa: '1,1', pb: '1,n' },
    { a: 'EMPLEADO', r: 'TRABAJA EN', b: 'PROYECTO', va: 'trabaja en', vb: 'tiene trabajando a', pa: '1,n', pb: '0,n' },
    { a: 'CLIENTE', r: 'HACE', b: 'PEDIDO', va: 'hace', vb: 'es hecho por', pa: '1,1', pb: '0,n' },
  ];
  let k = 0, r = { bmin: '', bmax: '', amin: '', amax: '' };
  const opt = (id, ops) => `<select class="in" data-q="${id}" style="width:auto"><option value="">?</option>${ops.map(o => `<option ${r[id] === o ? 'selected' : ''}>${o}</option>`).join('')}</select>`;
  const pintar = () => {
    const c = C[k], pb = r.bmin && r.bmax ? `${r.bmin},${r.bmax}` : '?,?', pa = r.amin && r.amax ? `${r.amin},${r.amax}` : '?,?';
    const ma = r.amax, mb = r.bmax, card = ma && mb ? (ma === '1' && mb === '1' ? '1:1' : ma === 'n' && mb === 'n' ? 'N:M' : '1:N') : '?';
    host.innerHTML = `<div class="w-ctrl">${seg('k', C.map((x, i) => [i, `${x.a.toLowerCase()} ${x.r.toLowerCase()} ${x.b.toLowerCase()}`]), k)}</div>
      <div class="bd-preg">
        <div><span>Fija <b>un ${c.a.toLowerCase()}</b>: ${c.va} como mínimo ${opt('bmin', ['0', '1'])} y como máximo ${opt('bmax', ['1', 'n'])} ${c.b.toLowerCase()}s.</span></div>
        <div><span>Fija <b>un ${c.b.toLowerCase()}</b>: ${c.vb} como mínimo ${opt('amin', ['0', '1'])} y como máximo ${opt('amax', ['1', 'n'])} ${c.a.toLowerCase()}s.</span></div>
      </div>
      ${er({ E: { A: { x: 0, y: 0, n: c.a }, B: { x: 470, y: 0, n: c.b } }, R: [{ n: c.r, x: 235, y: 0, c: [['A', pa], ['B', pb]], card }] })}
      <p class="w-msg">La respuesta a la 1.ª pregunta (cuántos ${c.b.toLowerCase()}s por cada ${c.a.toLowerCase()}) se escribe <b>junto a ${c.b}</b>; la de la 2.ª, <b>junto a ${c.a}</b>.
        ${card !== '?' ? `Cardinalidad: se cogen los <b>máximos</b> (${ma} y ${mb}) → <b>${card}</b>.` : 'Contesta las dos preguntas para ver la cardinalidad.'}</p>
      <div class="acc"><button type="button" class="btn peq" data-sol>Ver una solución razonable</button></div>`;
  };
  host.addEventListener('click', ev => {
    const b = ev.target.closest('[data-k]'); if (b) { k = Number(b.dataset.k); r = { bmin: '', bmax: '', amin: '', amax: '' }; pintar(); return; }
    if (ev.target.closest('[data-sol]')) { const c = C[k]; [r.bmin, r.bmax] = c.pb.split(','); [r.amin, r.amax] = c.pa.split(','); pintar(); }
  });
  host.addEventListener('change', ev => { const s = ev.target.closest('[data-q]'); if (s) { r[s.dataset.q] = s.value; pintar(); } });
  pintar();
}

// ------------------------------------------------------------------ B8 · entidades débiles
function debil(host) {
  const C = [
    { f: 'EMPLEADO', d: 'FAMILIAR', r: 'TIENE', q1: false, q2: true, pf: '1,1', pd: '0,n', card: '1:N', nota: 'Si se borra el empleado, sus familiares no pintan nada en la BD. Pero un familiar se identifica con su propio DNI.' },
    { f: 'LIBRO', d: 'EJEMPLAR', r: 'TIENE', q1: false, q2: false, pf: '1,1', pd: '1,n', card: '1:N', nota: 'El ejemplar n.º 3 solo se distingue dentro de su libro: hace falta la clave del libro + el n.º de ejemplar.' },
    { f: 'GANADERÍA', d: 'TORO', r: 'PERTENECE', q1: false, q2: false, pf: '1,1', pd: '1,n', card: '1:N', nota: 'Puede haber toros con el mismo nombre en ganaderías distintas: clave = ganadería + nombre del toro.' },
    { f: 'EMPLEADO', d: 'VEHÍCULO', r: 'TIENE', q1: false, q2: true, pf: '1,1', pd: '0,1', card: '1:1', nota: 'Si el empleado se va, su vehículo sale de la lista. Pero el vehículo se identifica por su matrícula.' },
    { f: 'ALUMNO', d: 'MÓDULO', r: 'CURSA', q1: true, q2: true, pf: '1,n', pd: '1,n', card: 'N:M', nota: 'Un módulo existe aunque se borre un alumno: no hay dependencia.' },
  ];
  let k = 0, a1 = null, a2 = null;
  const pintar = () => {
    const c = C[k], res = a1 === null ? null : a1 ? 'normal' : a2 === null ? null : a2 ? 'E' : 'I';
    const bien = res && (res === (c.q1 ? 'normal' : c.q2 ? 'E' : 'I'));
    const d = { E: { F: { x: 0, y: 0, n: c.f }, D: { x: 460, y: 0, n: c.d, debil: res === 'E' || res === 'I' } }, R: [{ n: c.r, x: 230, y: 0, dep: res === 'E' || res === 'I' ? res : undefined, c: [['F', bien ? c.pf : '?,?'], ['D', bien ? c.pd : '?,?']], card: bien ? c.card : '' }] };
    host.innerHTML = `<div class="w-ctrl">${seg('k', C.map((x, i) => [i, `${x.f.toLowerCase()} – ${x.d.toLowerCase()}`]), k)}</div>
      <div class="bd-preg">
        <div><span>1. Si borras un <b>${c.f.toLowerCase()}</b>, ¿tiene sentido seguir guardando sus <b>${c.d.toLowerCase()}s</b>?</span>${seg('a1', [['s', 'Sí'], ['n', 'No']], a1 === null ? '' : a1 ? 's' : 'n')}</div>
        ${a1 === false ? `<div><span>2. ¿Se puede identificar un <b>${c.d.toLowerCase()}</b> solo con sus atributos, sin la clave de ${c.f.toLowerCase()}?</span>${seg('a2', [['s', 'Sí'], ['n', 'No, la necesita']], a2 === null ? '' : a2 ? 's' : 'n')}</div>` : ''}
      </div>
      ${er(d)}
      <p class="w-msg">${!res ? 'Contesta las preguntas.' : `${res === 'normal' ? 'Relación <b>normal</b>: no hay entidad débil.' : res === 'E' ? 'Dependencia de <b>existencia</b>: «E» en el rombo, rectángulo doble y <b>(1,1)</b> junto a la fuerte.' : 'Dependencia de <b>identificación</b>: «I» en el rombo. La débil también depende en existencia y su clave lleva la de la fuerte.'}
        ${bien ? '<b class="bd-msg-ok">✔ Bien.</b>' : '<b style="color:var(--ko)">✗ Para este caso no.</b>'} ${esc(c.nota)}`}</p>`;
  };
  host.addEventListener('click', ev => {
    const b = ev.target.closest('[data-k]'); if (b) { k = Number(b.dataset.k); a1 = a2 = null; pintar(); return; }
    const x = ev.target.closest('[data-a1]'); if (x) { a1 = x.dataset.a1 === 's'; a2 = null; pintar(); return; }
    const y = ev.target.closest('[data-a2]'); if (y) { a2 = y.dataset.a2 === 's'; pintar(); }
  });
  pintar();
}

// ------------------------------------------------------------------ B9 · jerarquías
function jerarquia(host) {
  let total = true, excl = true;
  const P = [['Ana', 'estudia 1.º de DAM', ['ALUMNO']], ['Luis', 'da clase de Bases de datos', ['PROFESOR']], ['Marta', 'da clase y además estudia un curso de inglés del centro', ['ALUMNO', 'PROFESOR']], ['Pedro', 'es el conserje: ni estudia ni da clase', []]];
  const pintar = () => {
    host.innerHTML = `<div class="w-ctrl">${seg('t', [['1', 'Total'], ['0', 'Parcial']], total ? '1' : '0')}${seg('e', [['1', 'Exclusiva'], ['0', 'Inclusiva']], excl ? '1' : '0')}</div>
      ${er({ E: { PERSONA: { x: 0, y: 0, at: ['*dni', 'nombre'], lado: 'e' }, ALUMNO: { x: -150, y: 230, at: ['curso'], lado: 's' }, PROFESOR: { x: 150, y: 230, at: ['departamento'], lado: 's' } }, H: [{ sup: 'PERSONA', x: 0, y: 115, sub: ['ALUMNO', 'PROFESOR'], total, excl, attr: 'tipo' }] })}
      <div class="bd-cuentas">${P.map(([n, d, en]) => {
        const ok = en.length === 0 ? !total : en.length > 1 ? !excl : true;
        return `<div class="${ok ? '' : 'cambia'}" style="${ok ? '' : 'border-color:var(--ko);background:var(--ko-t)'}"><small>${esc(d)}</small><b style="font-size:15px">${ok ? '✓' : '✗'} ${n}</b><small>${en.length ? `→ ${en.join(' y ')}` : '→ en ninguna subclase'}${ok ? '' : en.length ? ': con <b>exclusiva</b> solo puede estar en una' : ': con <b>total</b> tiene que estar en alguna'}</small></div>`;
      }).join('')}</div>
      <p class="w-msg"><b>${total ? 'Total' : 'Parcial'}</b>: ${total ? 'toda persona es obligatoriamente alumno o profesor (círculo <b>antes</b> del triángulo).' : 'puede haber personas que no sean ni lo uno ni lo otro (sin círculo).'}
        <b>${excl ? 'Exclusiva' : 'Inclusiva'}</b>: ${excl ? 'cada persona está en <b>una sola</b> subclase (arco <b>después</b> del triángulo).' : 'una persona puede estar en <b>varias</b> subclases a la vez (sin arco).'}</p>`;
  };
  host.addEventListener('click', ev => {
    const t = ev.target.closest('[data-t]'); if (t) { total = t.dataset.t === '1'; pintar(); return; }
    const e = ev.target.closest('[data-e]'); if (e) { excl = e.dataset.e === '1'; pintar(); }
  });
  pintar();
}
