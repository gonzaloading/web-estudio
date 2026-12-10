// Widgets interactivos: el ejecutor paso a paso y los laboratorios de cada tema.
import { esc, md, ide, hlLinea, jd, J } from './java.js';
import { montarTerminal, LIBRE } from './git.js';

export const WIDGETS = {
  operadores: ['Laboratorio de operadores', 'Cambia a y b: cada expresión se recalcula como lo haría Java'],
  scanner: ['Dentro del Scanner', 'Mira qué consume cada lectura del búfer de entrada'],
  si: ['Trazador de if', 'Mueve la nota y mira qué condiciones se evalúan'],
  switch: ['Simulador de switch', 'Quita algún break y provoca el efecto cascada'],
  bucle: ['Ejecutor paso a paso', 'Avanza línea a línea y vigila las variables'],
  array: ['Visualizador de arrays', 'Elige un algoritmo y ejecútalo casilla a casilla'],
  matriz: ['Visualizador de matrices', 'Recorridos, sumas, diagonales y búsqueda con flag'],
  cadena: ['Recorrer un String', 'Un for con charAt(i), carácter a carácter'],
  string: ['Explorador de String', 'Escribe un texto y prueba sus métodos'],
  random: ['Calculadora de rangos Random', 'De [min, max] a la fórmula, y 1.000 tiradas de prueba'],
  terminal: ['Terminal Git de práctica', 'Escribe comandos de verdad; aquí no puedes romper nada'],
};

export function montarWidget(host, w) {
  const f = { operadores: wOperadores, scanner: wScanner, si: wSi, switch: wSwitch, bucle: wBucle, array: wArray,
    matriz: wMatriz, cadena: wCadena, string: wString, random: wRandom, terminal: h => montarTerminal(h, w.escenario || LIBRE) }[w.widget];
  if (f) f(host, w);
}

// ---------------------------------------------------------------- ejecutor paso a paso
// Graba los pasos de un programa: línea activa, variables, consola y una nota que explica qué pasa.
export function grabador(code) {
  const lineas = code.split('\n');
  const L = (s, n = 0) => {
    let k = -1;
    for (let i = 0; i < lineas.length; i++) if (lineas[i].includes(s) && ++k === n) return i;
    throw new Error('Línea no encontrada: ' + s);
  };
  const pasos = []; let out = '';
  return {
    L, pasos,
    print: s => { out += s; },
    println: (s = '') => { out += s + '\n'; },
    paso(l, v, n, extra = {}) { pasos.push({ l: typeof l === 'number' ? l : L(l), v: { ...v }, o: out, n, ...extra }); },
  };
}

const fmt = v => (typeof v === 'number' ? (Number.isInteger(v) ? String(v) : jd(v)) : String(v));
const q = s => `"${s}"`;

export function stepper(host, { code, pasos, visual, titulo, consola = true }) {
  host.innerHTML = `<div class="stp">
    <div class="stp-code">${ide(code, { titulo })}</div>
    <div class="stp-side">
      ${visual ? '<div class="stp-vis"></div>' : ''}
      <div><div class="mini-h">Variables</div><div class="vars"></div></div>
      ${consola ? '<div class="stp-con"><div class="mini-h">Consola</div><pre></pre></div>' : ''}
    </div>
    <div class="stp-nota"></div>
    <div class="stp-ctrl">
      <button type="button" class="btn peq" data-a="ini" title="Volver al principio">⏮</button>
      <button type="button" class="btn peq" data-a="ant" title="Paso anterior">◀</button>
      <button type="button" class="btn peq neon" data-a="sig">Paso ▶</button>
      <button type="button" class="btn peq" data-a="play">▶ Auto</button>
      <button type="button" class="btn peq" data-a="fin" title="Ir al final">⏭</button>
      <div class="stp-bar"><i></i></div><span class="stp-n"></span>
    </div>
  </div>`;
  let i = 0, timer = null;
  const lns = host.querySelectorAll('.ln'), bt = host.querySelector('[data-a="play"]');
  const parar = () => { clearInterval(timer); timer = null; bt.textContent = '▶ Auto'; };
  const pintar = () => {
    const p = pasos[i], prev = pasos[i - 1];
    lns.forEach(x => { x.classList.remove('on'); x.querySelector('.bd')?.remove(); });
    const ln = lns[p.l];
    if (ln) {
      ln.classList.add('on');
      if (p.b) ln.querySelector('.ln-c').insertAdjacentHTML('beforeend', `<span class="bd ${p.bt || ''}">${esc(p.b)}</span>`);
      const pre = ln.closest('.ide-code');
      if (pre && (ln.offsetTop < pre.scrollTop || ln.offsetTop > pre.scrollTop + pre.clientHeight - 24)) pre.scrollTop = ln.offsetTop - 30;
    }
    host.querySelector('.vars').innerHTML = Object.keys(p.v).length
      ? Object.entries(p.v).map(([k, v]) => `<span class="var ${!prev || !(k in prev.v) || fmt(prev.v[k]) !== fmt(v) ? 'cambia' : ''}"><b>${esc(k)}</b> = ${esc(fmt(v))}</span>`).join('')
      : '<span class="tenue">— sin variables todavía —</span>';
    const con = host.querySelector('.stp-con pre');
    if (con) { con.innerHTML = `${esc(p.o)}<span class="cursor"></span>`; con.scrollTop = con.scrollHeight; }
    host.querySelector('.stp-nota').innerHTML = p.n ? md(p.n) : '';
    if (visual) visual(host.querySelector('.stp-vis'), p);
    host.querySelector('.stp-bar i').style.width = `${pasos.length > 1 ? (i / (pasos.length - 1)) * 100 : 100}%`;
    host.querySelector('.stp-n').textContent = `${i + 1}/${pasos.length}`;
  };
  host.querySelector('.stp-ctrl').onclick = e => {
    const a = e.target.closest('[data-a]')?.dataset.a;
    if (!a) return;
    if (a === 'play') {
      if (timer) return parar();
      if (i >= pasos.length - 1) i = 0;
      bt.textContent = '⏸ Pausa';
      timer = setInterval(() => { if (!host.isConnected || i >= pasos.length - 1) return parar(); i++; pintar(); }, 750);
      return;
    }
    parar();
    i = a === 'ini' ? 0 : a === 'fin' ? pasos.length - 1 : a === 'ant' ? Math.max(0, i - 1) : Math.min(pasos.length - 1, i + 1);
    pintar();
  };
  pintar();
}

// Barra de opciones tipo "segmented control"
const seg = (k, ops, on) => `<div class="seg" data-seg="${k}">${ops.map(([v, t]) => `<button type="button" data-v="${v}" class="${String(v) === String(on) ? 'on' : ''}">${t}</button>`).join('')}</div>`;
const leerSeg = (host, k) => host.querySelector(`[data-seg="${k}"] .on`)?.dataset.v;
function conSeg(host, cb) {
  host.addEventListener('click', e => {
    const b = e.target.closest('.seg button');
    if (!b || !host.contains(b)) return;
    b.parentElement.querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b));
    cb(b.parentElement.dataset.seg, b.dataset.v);
  });
}

// ---------------------------------------------------------------- operadores
function wOperadores(host) {
  host.innerHTML = `<div class="w-ctrl">
      <label class="f">int a<input class="in" type="number" value="17" data-k="a"></label>
      <label class="f">int b<input class="in" type="number" value="5" data-k="b"></label>
      <span class="tenue peq">Prueba b = 0, números negativos o a = b.</span></div>
    <div class="opt"></div>`;
  const calc = () => {
    const a = (parseInt(host.querySelector('[data-k=a]').value, 10) || 0) | 0, b = (parseInt(host.querySelector('[data-k=b]').value, 10) || 0) | 0;
    const err = 'ArithmeticException: / by zero';
    const div = b === 0 ? null : Math.trunc(a / b), mod = b === 0 ? null : a % b || 0;
    let x1 = a; const y1 = x1++; let x2 = a; const y2 = ++x2;
    const dd = b === 0 ? (a === 0 ? 'NaN' : a > 0 ? 'Infinity' : '-Infinity') : jd(a / b);
    const filas = [
      ['a + b', (a + b) | 0, 'int'],
      ['a - b', (a - b) | 0, 'int'],
      ['a * b', Math.imul(a, b), 'int'],
      ['a / b', div ?? err, 'int', 'División entera: la parte decimal se corta (no se redondea).'],
      ['a % b', mod ?? err, 'int', 'El resto de la división entera.'],
      ['(double) a / b', dd, 'double', 'Convierte a ANTES de dividir: división con decimales.'],
      ['(double) (a / b)', div === null ? err : jd(div), 'double', 'Primero divide enteros y después convierte: llega tarde.'],
      ['a > b && b != 0', a > b && b !== 0, 'boolean', '&& es true solo si las dos son true.'],
      ['a == b || a % 2 == 0', a === b || a % 2 === 0, 'boolean', '|| es true si al menos una es true.'],
      ['"a+b = " + a + b', `a+b = ${a}${b}`, 'String', 'Con un String a la izquierda, + concatena (no suma).'],
      ['"a+b = " + (a + b)', `a+b = ${(a + b) | 0}`, 'String', 'El paréntesis obliga a sumar primero.'],
      ['int y = a++;   // ¿y?', y1, 'int', `Post-incremento: y recibe ${y1} y después a pasa a ${x1}.`],
      ['int y = ++a;   // ¿y?', y2, 'int', `Pre-incremento: a pasa a ${x2} y y recibe ${y2}.`],
    ];
    host.querySelector('.opt').innerHTML = filas.map(([e, v, t, n]) => `<div class="opt-f">
      <code class="code-chip">${hlLinea(e)}</code>
      <span class="opt-v ${String(v).includes('Exception') ? 'err' : ''}">${esc(String(v))}</span>
      <span class="tipo">${t}</span>${n ? `<small>${esc(n)}</small>` : ''}</div>`).join('');
  };
  host.oninput = calc; calc();
}

// ---------------------------------------------------------------- Scanner
const SC = {
  trampa: { t: '⚠ La trampa', entrada: '25\nAna López\n', code: J`Scanner sc = new Scanner(System.in);
System.out.print("Edad: ");
int edad = sc.nextInt();
System.out.print("Nombre: ");
String nombre = sc.nextLine();
System.out.println("Hola " + nombre + ", tienes " + edad);`,
    acc: [['Scanner sc', 'nota'], ['"Edad: "', 'out', 'Edad: '], ['sc.nextInt()', 'nextInt', 'edad'], ['"Nombre: "', 'out', 'Nombre: '],
      ['sc.nextLine()', 'nextLine', 'nombre'], ['"Hola "', 'fin', v => `Hola ${v.nombre}, tienes ${v.edad}`]] },
  solucion: { t: '✓ La solución', entrada: '25\nAna López\n', code: J`Scanner sc = new Scanner(System.in);
System.out.print("Edad: ");
int edad = sc.nextInt();
sc.nextLine(); // limpia el salto de línea que dejó nextInt()
System.out.print("Nombre: ");
String nombre = sc.nextLine();
System.out.println("Hola " + nombre + ", tienes " + edad);`,
    acc: [['Scanner sc', 'nota'], ['"Edad: "', 'out', 'Edad: '], ['sc.nextInt()', 'nextInt', 'edad'], ['sc.nextLine(); //', 'nextLine', null],
      ['"Nombre: "', 'out', 'Nombre: '], ['String nombre', 'nextLine', 'nombre'], ['"Hola "', 'fin', v => `Hola ${v.nombre}, tienes ${v.edad}`]] },
  next: { t: 'next() vs nextLine()', entrada: 'Ana López\n', code: J`Scanner sc = new Scanner(System.in);
System.out.print("Nombre completo: ");
String nombre = sc.next();
String resto = sc.nextLine();
System.out.println("[" + nombre + "][" + resto + "]");`,
    acc: [['Scanner sc', 'nota'], ['"Nombre completo: "', 'out', 'Nombre completo: '], ['sc.next()', 'next', 'nombre'], ['sc.nextLine()', 'nextLine', 'resto'],
      ['"["', 'fin', v => `[${v.nombre}][${v.resto}]`]] },
  decimal: { t: 'Decimales: ¿coma o punto?', entrada: '8,5\n', code: J`Scanner sc = new Scanner(System.in);
System.out.print("Precio: ");
double precio = sc.nextDouble();
System.out.println("El doble: " + precio * 2);`,
    acc: [['Scanner sc', 'nota'], ['"Precio: "', 'out', 'Precio: '], ['sc.nextDouble()', 'nextDouble', 'precio'], ['"El doble: "', 'fin', v => `El doble: ${jd(v.precio * 2)}`]] },
};

function simScanner(pre, buf, coma) {
  const g = grabador(pre.code), v = {}, raw = {};
  let pos = 0;
  const ws = c => c === ' ' || c === '\n' || c === '\t';
  const vis = (ini, fin, err) => ({ buf, pos, ini, fin, err });
  const mostrar = () => ({ ...v });
  for (const [linea, tipo, extra] of pre.acc) {
    if (tipo === 'nota') { g.paso(linea, mostrar(), 'Se crea el Scanner. Todo lo que escribes va a un **búfer** (abajo); cada lectura consume un trozo.', { vis: vis(0, 0) }); continue; }
    if (tipo === 'out') { g.print(extra); g.paso(linea, mostrar(), '`print` escribe sin saltar de línea.', { vis: vis(pos, pos) }); continue; }
    if (tipo === 'fin') { g.println(extra(raw)); g.paso(linea, mostrar(), 'Fin del programa.', { vis: vis(pos, pos) }); continue; }
    if (tipo === 'nextLine') {
      if (pos >= buf.length) { g.println('Exception in thread "main" java.util.NoSuchElementException: No line found'); g.paso(linea, mostrar(), 'No queda nada en el búfer. En la consola real el programa se quedaría **esperando** a que escribas.', { vis: vis(pos, pos, true) }); break; }
      const nl = buf.indexOf('\n', pos), ini = pos, fin = nl < 0 ? buf.length : nl + 1, txt = buf.slice(pos, nl < 0 ? buf.length : nl);
      pos = fin;
      if (extra) { v[extra] = q(txt); raw[extra] = txt; }
      const vacio = txt === '';
      g.paso(linea, mostrar(), vacio
        ? `⚠ \`nextLine()\` lee **hasta el siguiente ⏎**… y lo primero que encuentra es el ⏎ que dejó la lectura anterior. Devuelve un texto **vacío** \`""\`${extra ? '' : ' (justo lo que queríamos: limpiar el búfer)'}.`
        : `\`nextLine()\` lee todo hasta el ⏎ (incluidos los espacios) y **se come el ⏎**: ${q(txt)}.`, { vis: vis(ini, fin), b: vacio ? '← ""' : '', bt: vacio ? 'f' : '' });
      continue;
    }
    // lecturas por "token": nextInt, nextDouble, next
    let j = pos; while (j < buf.length && ws(buf[j])) j++;
    if (j >= buf.length) { g.println('Exception in thread "main" java.util.NoSuchElementException'); g.paso(linea, mostrar(), 'No queda ningún dato. En la consola real el programa se quedaría **esperando**.', { vis: vis(pos, pos, true) }); break; }
    let k = j; while (k < buf.length && !ws(buf[k])) k++;
    const t = buf.slice(j, k);
    const ok = tipo === 'nextInt' ? /^[+-]?\d+$/.test(t) : tipo === 'nextDouble' ? (coma ? /^[+-]?\d+(,\d+)?$/ : /^[+-]?\d+(\.\d+)?$/).test(t) : true;
    if (!ok) {
      g.println('Exception in thread "main" java.util.InputMismatchException');
      g.paso(linea, mostrar(), tipo === 'nextDouble'
        ? `💥 \`InputMismatchException\`: con el ordenador en ${coma ? '**español** el decimal se escribe con **coma** (`8,5`)' : '**inglés** el decimal se escribe con **punto** (`8.5`)'} y has escrito \`${t}\`.`
        : `💥 \`InputMismatchException\`: \`${t}\` no es un entero.`, { vis: vis(j, k, true), b: '💥', bt: 'f' });
      break;
    }
    pos = k;
    if (tipo === 'nextInt') v[extra] = raw[extra] = parseInt(t, 10);
    else if (tipo === 'nextDouble') { raw[extra] = parseFloat(t.replace(',', '.')); v[extra] = jd(raw[extra]); }
    else { v[extra] = q(t); raw[extra] = t; }
    const nota = tipo === 'next'
      ? `\`next()\` lee **una palabra**: se para en el primer espacio. Lee ${q(t)} y el resto sigue en el búfer.`
      : `\`${tipo}()\` salta espacios y ⏎, lee \`${t}\` y **se para justo antes del ⏎**, que se queda en el búfer.`;
    g.paso(linea, mostrar(), nota, { vis: vis(j, k) });
  }
  return g.pasos;
}

function visBuffer(el, p) {
  const { buf, pos, ini, fin, err } = p.vis;
  const celdas = [...buf].map((c, i) => {
    const cls = i >= ini && i < fin ? (err ? 'err' : 'leido') : i < pos ? 'usado' : '';
    const ch = c === '\n' ? '⏎' : c === ' ' ? '␣' : c;
    return `<span class="bc ${cls} ${i === pos ? 'pos' : ''} ${c === '\n' ? 'nl' : ''}">${esc(ch)}</span>`;
  }).join('');
  el.innerHTML = `<div class="mini-h">Búfer de entrada</div><div class="buf">${celdas}<span class="bc fin ${pos >= buf.length ? 'pos' : ''}">·</span></div>
    <div class="leyenda"><span class="bc leido">x</span> lo que lee este paso <span class="bc usado">x</span> ya consumido <span class="bc pos">x</span> siguiente carácter</div>`;
}

function wScanner(host) {
  host.innerHTML = `<div class="w-ctrl">${seg('p', Object.entries(SC).map(([k, p]) => [k, p.t]), 'trampa')}</div>
    <div class="w-ctrl"><label class="f grow">Lo que escribe el usuario (cada Intro es un ⏎)<textarea class="in" rows="2" data-k="in"></textarea></label>
    <span class="decimal-sw" hidden>${seg('loc', [['es', '🇪🇸 Mac en español'], ['en', '🇬🇧 En inglés']], 'es')}</span></div>
    <div class="w-run"></div>`;
  const ta = host.querySelector('[data-k=in]');
  let p = SC.trampa; ta.value = p.entrada;
  const run = () => {
    host.querySelector('.decimal-sw').hidden = p !== SC.decimal;
    let buf = ta.value; if (!buf.endsWith('\n')) buf += '\n';
    stepper(host.querySelector('.w-run'), { code: p.code, pasos: simScanner(p, buf, leerSeg(host, 'loc') !== 'en'), visual: visBuffer });
  };
  conSeg(host, k => { if (k === 'p') { p = SC[leerSeg(host, 'p')]; ta.value = p.entrada; } run(); });
  ta.oninput = run; run();
}

// ---------------------------------------------------------------- if
function wSi(host) {
  host.innerHTML = `<div class="w-ctrl">
    <label class="f">double nota<input class="in rango" type="range" min="0" max="10" step="0.5" value="7.5" data-k="n"></label><b class="nota-v"></b>
    ${seg('v', [['cadena', 'if - else if - else'], ['sueltos', 'if independientes']], 'cadena')}</div><div class="w-run"></div>`;
  const run = () => {
    const nota = Number(host.querySelector('[data-k=n]').value), cadena = leerSeg(host, 'v') === 'cadena';
    host.querySelector('.nota-v').textContent = jd(nota);
    const code = cadena ? J`double nota = ${jd(nota)};
if (nota < 5) {
    System.out.println("Suspenso");
} else if (nota < 7) {
    System.out.println("Aprobado");
} else if (nota < 9) {
    System.out.println("Notable");
} else {
    System.out.println("Sobresaliente");
}` : J`double nota = ${jd(nota)};
if (nota >= 5) {
    System.out.println("Aprobado");
}
if (nota >= 7) {
    System.out.println("Notable");
}
if (nota >= 9) {
    System.out.println("Sobresaliente");
}`;
    const bd = {}, on = new Set([0]), out = [];
    if (cadena) {
      const conds = [[1, nota < 5, 'nota < 5', 2, 'Suspenso'], [3, nota < 7, 'nota < 7', 4, 'Aprobado'], [5, nota < 9, 'nota < 9', 6, 'Notable']];
      let hecho = false;
      for (const [l, c, txt, lp, s] of conds) {
        if (hecho) { bd[l] = ['no se evalúa', 'n']; continue; }
        bd[l] = [`${txt} → ${c}`, c ? 't' : 'f']; on.add(l);
        if (c) { on.add(lp); out.push(s); hecho = true; }
      }
      if (!hecho) { bd[7] = ['ninguna se cumplió → else', 't']; on.add(7).add(8); out.push('Sobresaliente'); }
    } else {
      for (const [l, c, txt, lp, s] of [[1, nota >= 5, 'nota >= 5', 2, 'Aprobado'], [4, nota >= 7, 'nota >= 7', 5, 'Notable'], [7, nota >= 9, 'nota >= 9', 8, 'Sobresaliente']]) {
        bd[l] = [`${txt} → ${c}`, c ? 't' : 'f']; on.add(l);
        if (c) { on.add(lp); out.push(s); }
      }
    }
    const aviso = !cadena && out.length > 1
      ? `<div class="caja trampa"><span class="caja-t">⚠ Se han impreso ${out.length} mensajes</span>Con if independientes se comprueban <b>todos</b>. Para rangos excluyentes usa la cadena <code>else if</code>: en cuanto una rama se cumple, el resto se ignora.</div>`
      : cadena ? '<p class="tenue peq">En la cadena, Java para en la <b>primera</b> condición verdadera: las siguientes ni se miran.</p>' : '';
    host.querySelector('.w-run').innerHTML = `${ide(code)}<div class="w-con"><div class="mini-h">Consola</div><pre>${esc(out.join('\n'))}</pre></div>${aviso}`;
    decorar(host, on, bd);
  };
  host.oninput = run; conSeg(host, run); run();
}

// Marca líneas ejecutadas (on), apagadas (off) y añade insignias (bd = { línea: [texto, clase] })
function decorar(host, on, bd, extra = {}) {
  host.querySelectorAll('.w-run .ln').forEach((ln, i) => {
    ln.classList.toggle('on2', on.has(i)); ln.classList.toggle('off', !on.has(i));
    if (extra[i]) ln.classList.add(extra[i]);
    if (bd[i]) ln.querySelector('.ln-c').insertAdjacentHTML('beforeend', `<span class="bd ${bd[i][1]}">${esc(bd[i][0])}</span>`);
  });
}

// ---------------------------------------------------------------- switch
function wSwitch(host) {
  const br = { 1: true, 2: true, 3: true };
  host.innerHTML = `<div class="w-ctrl"><span class="mini-h">opcion =</span>${seg('o', [[1, '1'], [2, '2'], [3, '3'], [7, '7']], 2)}
    <span class="mini-h">break en:</span><span class="toggles">${[1, 2, 3].map(k => `<button type="button" class="tg on" data-br="${k}">case ${k}</button>`).join('')}</span></div><div class="w-run"></div>`;
  const textos = { 1: 'Nuevo juego', 2: 'Cargar partida', 3: 'Opciones' };
  const run = () => {
    const op = Number(leerSeg(host, 'o'));
    const L = [`int opcion = ${op};`, 'switch (opcion) {'], pos = {};
    for (const k of [1, 2, 3]) {
      pos[k] = { c: L.length, p: L.length + 1, b: L.length + 2 };
      L.push(`    case ${k}:`, `        System.out.println("${textos[k]}");`, br[k] ? '        break;' : '        // (sin break)');
    }
    pos.d = { c: L.length, p: L.length + 1 };
    L.push('    default:', '        System.out.println("Opción no válida");', '}');
    const on = new Set([0, 1]), bd = {}, extra = {}, out = [];
    for (const k of [1, 2, 3]) if (!br[k]) extra[pos[k].b] = 'nobreak';
    let k = [1, 2, 3].indexOf(op);
    if (k < 0) { on.add(pos.d.c).add(pos.d.p); bd[pos.d.c] = ['← ningún case coincide', 't']; out.push('Opción no válida'); }
    else {
      bd[pos[op].c] = ['← entra aquí', 't'];
      for (; k < 3; k++) {
        const c = [1, 2, 3][k];
        on.add(pos[c].c).add(pos[c].p); out.push(textos[c]);
        if (k > [1, 2, 3].indexOf(op)) bd[pos[c].c] = ['↓ cae en cascada', 'f'];
        if (br[c]) { on.add(pos[c].b); bd[pos[c].b] = ['sale del switch', 'n']; break; }
      }
      if (k === 3) { on.add(pos.d.c).add(pos.d.p); bd[pos.d.c] = ['↓ cae en cascada', 'f']; out.push('Opción no válida'); }
    }
    const cascada = out.length > 1;
    host.querySelector('.w-run').innerHTML = `${ide(L.join('\n'))}<div class="w-con"><div class="mini-h">Consola</div><pre>${esc(out.join('\n'))}</pre></div>
      ${cascada ? `<div class="caja trampa"><span class="caja-t">⚠ Fall-through (efecto cascada)</span>Sin <code>break</code>, Java no sale del switch: sigue ejecutando los case de abajo <b>sin comprobar</b> si coinciden, hasta el primer break o el final.</div>` : ''}`;
    decorar(host, on, bd, extra);
  };
  host.addEventListener('click', e => {
    const t = e.target.closest('[data-br]');
    if (!t) return;
    br[t.dataset.br] = !br[t.dataset.br]; t.classList.toggle('on', br[t.dataset.br]); run();
  });
  conSeg(host, run); run();
}

// ---------------------------------------------------------------- bucles
const BUCLES = {
  for: { t: 'for (sumar)', params: [['ini', 'inicio', 1], ['fin', 'fin', 5], ['paso', 'paso', 1]] },
  while: { t: 'while (centinela)', params: [['datos', 'números que escribe el usuario', '5 8 -3 0 7', 'text']] },
  dowhile: { t: 'while vs do-while', params: [['n', 'n inicial', 5]], seg: ['tipo', [['while', 'while'], ['dowhile', 'do-while']], 'dowhile'] },
  anidado: { t: 'for anidado', params: [['n', 'filas', 3]] },
};

function genFor({ ini, fin, paso }) {
  paso = Math.max(1, paso);
  const upd = paso === 1 ? 'i++' : `i += ${paso}`;
  const code = J`int suma = 0;
for (int i = ${ini}; i <= ${fin}; ${upd}) {
    suma += i;
    System.out.println("i = " + i + "  suma = " + suma);
}
System.out.println("Total: " + suma);`;
  const g = grabador(code); let suma = 0, i = ini, n = 0;
  g.paso(0, { suma }, 'El acumulador empieza en 0 **antes** del bucle.');
  g.paso(1, { suma, i }, `① **Inicialización**: \`int i = ${ini}\`. Solo ocurre una vez.`, { b: '① inicio' });
  for (;;) {
    const c = i <= fin;
    g.paso(1, { suma, i }, `② **Condición**: \`${i} <= ${fin}\` es **${c}**${c ? ' → entra en el cuerpo' : ' → sale del bucle'}.`, { b: `② ${i} <= ${fin} → ${c}`, bt: c ? 't' : 'f' });
    if (!c || ++n > 30) break;
    suma += i; g.paso(2, { suma, i }, `\`suma += i\` → suma vale **${suma}**.`);
    g.println(`i = ${i}  suma = ${suma}`); g.paso(3, { suma, i }, 'Imprime la vuelta.');
    i += paso; g.paso(1, { suma, i }, `③ **Actualización**: \`${upd}\` → i vale **${i}**. Y otra vez a la condición.`, { b: `③ ${upd}` });
  }
  g.println(`Total: ${suma}`); g.paso(5, { suma }, `Fuera del bucle, \`i\` ya no existe (su ámbito era el for). Resultado: **${suma}**.`);
  return { code, pasos: g.pasos };
}

function genWhile({ datos }) {
  const nums = String(datos).split(/[\s,;]+/).filter(Boolean).map(Number).filter(Number.isFinite).map(Math.trunc);
  const code = J`Scanner sc = new Scanner(System.in);
int suma = 0, contador = 0;
System.out.print("Número (0 = fin): ");
int n = sc.nextInt();
while (n != 0) {
    suma += n;
    contador++;
    System.out.print("Número (0 = fin): ");
    n = sc.nextInt();
}
System.out.println(contador + " números, suma = " + suma);`;
  const g = grabador(code); let suma = 0, contador = 0, k = 0;
  g.paso(0, {}, 'Leeremos números hasta el **valor centinela** 0.');
  g.paso(1, { suma, contador }, '**Acumulador** (suma) y **contador** empiezan en 0.');
  g.print('Número (0 = fin): '); g.paso(2, { suma, contador }, 'Primera pregunta, **antes** del bucle.');
  const leer = () => (k < nums.length ? nums[k++] : null);
  let n = leer();
  if (n === null) { g.paso(3, { suma, contador }, 'No hay datos: el programa se quedaría esperando.'); return { code, pasos: g.pasos }; }
  g.println(n); g.paso(3, { suma, contador, n }, `Lee **${n}**.`);
  for (let vueltas = 0; ; vueltas++) {
    const c = n !== 0;
    g.paso(4, { suma, contador, n }, c ? `\`${n} != 0\` → true: entra.` : '`0 != 0` → **false**: ha llegado el centinela y el bucle termina.', { b: `${n} != 0 → ${c}`, bt: c ? 't' : 'f' });
    if (!c || vueltas > 25) break;
    suma += n; g.paso(5, { suma, contador, n }, `Acumula: suma = **${suma}**.`);
    contador++; g.paso(6, { suma, contador, n }, `Cuenta: contador = **${contador}**.`);
    g.print('Número (0 = fin): '); g.paso(7, { suma, contador, n }, 'Vuelve a preguntar **dentro** del bucle (si no, sería infinito).');
    n = leer();
    if (n === null) { g.paso(8, { suma, contador }, 'Se acabaron tus datos y no había ningún 0: en la consola real se quedaría esperando. Añade un 0 al final.'); return { code, pasos: g.pasos }; }
    g.println(n); g.paso(8, { suma, contador, n }, `Lee **${n}**.`);
  }
  g.println(`${contador} números, suma = ${suma}`);
  const sobran = nums.slice(k);
  g.paso(10, { suma, contador, n }, `El 0 no se suma ni se cuenta.${sobran.length ? ` Lo que venía después (${sobran.join(', ')}) **nunca se lee**.` : ''}`);
  return { code, pasos: g.pasos };
}

function genDoWhile({ n: n0 }, tipo) {
  const dw = tipo === 'dowhile';
  const code = dw ? J`int n = ${n0};
do {
    System.out.println("Vuelta con n = " + n);
    n++;
} while (n < 3);
System.out.println("Fin: n = " + n);` : J`int n = ${n0};
while (n < 3) {
    System.out.println("Vuelta con n = " + n);
    n++;
}
System.out.println("Fin: n = " + n);`;
  const g = grabador(code); let n = n0, vueltas = 0;
  g.paso(0, { n }, `n empieza en ${n0}.`);
  if (dw) {
    g.paso(1, { n }, '`do`: entra **sin comprobar** nada.');
    for (;;) {
      g.println(`Vuelta con n = ${n}`); vueltas++; g.paso(2, { n, vueltas }, 'Ejecuta el cuerpo.');
      n++; g.paso(3, { n, vueltas }, '`n++`');
      const c = n < 3;
      g.paso(4, { n, vueltas }, `Comprueba **al final**: \`${n} < 3\` → ${c}.`, { b: `${n} < 3 → ${c}`, bt: c ? 't' : 'f' });
      if (!c || vueltas > 10) break;
    }
  } else {
    for (;;) {
      const c = n < 3;
      g.paso(1, { n, vueltas }, `Comprueba **antes**: \`${n} < 3\` → ${c}.${!c && !vueltas ? ' ¡No entra ni una vez!' : ''}`, { b: `${n} < 3 → ${c}`, bt: c ? 't' : 'f' });
      if (!c || vueltas > 10) break;
      g.println(`Vuelta con n = ${n}`); vueltas++; g.paso(2, { n, vueltas }, 'Ejecuta el cuerpo.');
      n++; g.paso(3, { n, vueltas }, '`n++`');
    }
  }
  g.println(`Fin: n = ${n}`);
  g.paso(5, { n, vueltas }, `${dw ? 'do-while' : 'while'}: **${vueltas} vuelta${vueltas === 1 ? '' : 's'}**. ${n0 >= 3 ? (dw ? 'Aunque la condición era falsa desde el principio, el do-while ejecuta el cuerpo **una vez**.' : 'Como la condición es falsa desde el principio, el while no entra.') : 'Prueba con n = 5 en los dos.'}`);
  return { code, pasos: g.pasos };
}

function genAnidado({ n }) {
  n = Math.min(Math.max(1, n), 5);
  const code = J`for (int i = 1; i <= ${n}; i++) {
    for (int j = 1; j <= i; j++) {
        System.out.print("*");
    }
    System.out.println();
}`;
  const g = grabador(code);
  for (let i = 1; i <= n; i++) {
    g.paso(0, { i }, `Fila **i = ${i}**: el bucle de dentro hará ${i} vuelta${i > 1 ? 's' : ''}.`, { b: `i = ${i}` });
    for (let j = 1; j <= i; j++) {
      g.paso(1, { i, j }, `\`${j} <= ${i}\` → true`, { b: `j = ${j}`, bt: 't' });
      g.print('*'); g.paso(2, { i, j }, 'Imprime un asterisco (sin saltar de línea).');
    }
    g.paso(1, { i, j: i + 1 }, `\`${i + 1} <= ${i}\` → false: termina el bucle interno.`, { b: `j = ${i + 1} → false`, bt: 'f' });
    g.println(); g.paso(4, { i }, '`println()` vacío: salta de línea al acabar la fila.');
  }
  g.paso(0, { i: n + 1 }, `\`${n + 1} <= ${n}\` → false: fin. En total el print se ejecutó ${(n * (n + 1)) / 2} veces.`, { b: 'fin', bt: 'f' });
  return { code, pasos: g.pasos };
}

function wBucle(host, w) {
  const inicial = w.variante || 'for';
  host.innerHTML = `<div class="w-ctrl">${seg('var', Object.entries(BUCLES).map(([k, b]) => [k, b.t]), inicial)}</div><div class="w-par w-ctrl"></div><div class="w-run"></div>`;
  const pintarParams = () => {
    const b = BUCLES[leerSeg(host, 'var')];
    host.querySelector('.w-par').innerHTML = b.params.map(([k, t, v, tipo]) => `<label class="f">${t}<input class="in" ${tipo === 'text' ? 'type="text" size="16"' : 'type="number" min="0" max="30"'} value="${v}" data-p="${k}"></label>`).join('')
      + (b.seg ? seg(b.seg[0], b.seg[1], b.seg[2]) : '');
  };
  const run = () => {
    const k = leerSeg(host, 'var'), p = {};
    host.querySelectorAll('[data-p]').forEach(i => { p[i.dataset.p] = i.type === 'number' ? Math.min(30, Math.max(0, Number(i.value) || 0)) : i.value; });
    const r = k === 'for' ? genFor(p) : k === 'while' ? genWhile(p) : k === 'dowhile' ? genDoWhile(p, leerSeg(host, 'tipo')) : genAnidado(p);
    stepper(host.querySelector('.w-run'), r);
  };
  conSeg(host, s => { if (s === 'var') pintarParams(); run(); });
  host.querySelector('.w-par').oninput = run;
  pintarParams(); run();
}

// ---------------------------------------------------------------- arrays
const ALG_ARR = { recorrer: 'Recorrer', suma: 'Suma y media', maximo: 'Máximo', buscar: 'Buscar (flag)', pares: 'Contar pares', invertir: 'Invertir' };

function genArray(alg, v, buscado) {
  const lit = `int[] v = {${v.join(', ')}};`;
  const A = (o = {}) => ({ arr: [...(o.arr || v)], ...o });
  let code, g;
  if (alg === 'recorrer') {
    code = `${lit}\nfor (int i = 0; i < v.length; i++) {\n    System.out.print(v[i] + " ");\n}`;
    g = grabador(code); g.paso(0, { 'v.length': v.length }, `Un array de **${v.length}** casillas: índices de 0 a ${v.length - 1}.`, { vis: A() });
    for (let i = 0; i < v.length; i++) {
      g.paso(1, { i }, `\`${i} < ${v.length}\` → true`, { b: 'true', bt: 't', vis: A({ cur: i }) });
      g.print(v[i] + ' '); g.paso(2, { i, [`v[${i}]`]: v[i] }, `Imprime \`v[${i}]\` = ${v[i]}.`, { vis: A({ cur: i, hecho: range(i) }) });
    }
    g.paso(1, { i: v.length }, `\`${v.length} < ${v.length}\` → false. Si pusieras \`<=\`, intentaría leer \`v[${v.length}]\` → **ArrayIndexOutOfBoundsException**.`, { b: 'false', bt: 'f', vis: A({ hecho: range(v.length) }) });
  } else if (alg === 'suma') {
    code = `${lit}\nint suma = 0;\nfor (int i = 0; i < v.length; i++) {\n    suma += v[i];\n}\ndouble media = (double) suma / v.length;\nSystem.out.println("Suma: " + suma + "  Media: " + media);`;
    g = grabador(code); let s = 0;
    g.paso(1, { suma: s }, 'Acumulador a 0.', { vis: A() });
    for (let i = 0; i < v.length; i++) { s += v[i]; g.paso(3, { i, suma: s }, `suma += v[${i}] (${v[i]}) → **${s}**`, { vis: A({ cur: i, acc: range(i + 1) }) }); }
    const media = s / v.length;
    g.paso(5, { suma: s, media: jd(media) }, '`(double)` antes de dividir para no perder los decimales.', { vis: A({ acc: range(v.length) }) });
    g.println(`Suma: ${s}  Media: ${jd(media)}`); g.paso(6, { suma: s, media: jd(media) }, 'Listo.', { vis: A({ acc: range(v.length) }) });
  } else if (alg === 'maximo') {
    code = `${lit}\nint max = v[0];\nint pos = 0;\nfor (int i = 1; i < v.length; i++) {\n    if (v[i] > max) {\n        max = v[i];\n        pos = i;\n    }\n}\nSystem.out.println("Máximo: " + max + " en la posición " + pos);`;
    g = grabador(code); let max = v[0], pos = 0;
    g.paso(1, { max }, 'El máximo empieza siendo **el primer elemento** (no 0: ¿y si todos fueran negativos?).', { vis: A({ mark: 0 }) });
    g.paso(2, { max, pos }, '', { vis: A({ mark: 0 }) });
    for (let i = 1; i < v.length; i++) {
      const c = v[i] > max;
      g.paso(4, { i, max, pos }, `¿\`v[${i}]\` (${v[i]}) > ${max}? **${c}**`, { b: String(c), bt: c ? 't' : 'f', vis: A({ cur: i, mark: pos }) });
      if (c) { max = v[i]; pos = i; g.paso(5, { i, max, pos }, `Nuevo máximo: **${max}** en la posición ${pos}.`, { vis: A({ cur: i, mark: pos }) }); }
    }
    g.println(`Máximo: ${max} en la posición ${pos}`); g.paso(9, { max, pos }, 'Fin.', { vis: A({ mark: pos }) });
  } else if (alg === 'buscar') {
    code = `${lit}\nint buscado = ${buscado};\nboolean encontrado = false;\nint i = 0;\nwhile (i < v.length && !encontrado) {\n    if (v[i] == buscado) {\n        encontrado = true;\n    } else {\n        i++;\n    }\n}\nif (encontrado) {\n    System.out.println("Está en la posición " + i);\n} else {\n    System.out.println("No está");\n}`;
    g = grabador(code); let i = 0, e = false;
    g.paso(2, { buscado, encontrado: e }, 'El **flag** empieza en false: todavía no lo hemos visto.', { vis: A() });
    for (;;) {
      const c = i < v.length && !e;
      g.paso(4, { buscado, encontrado: e, i }, `\`${i} < ${v.length} && !${e}\` → ${c}`, { b: String(c), bt: c ? 't' : 'f', vis: A({ cur: i < v.length ? i : -1, hecho: range(i), ok: e ? [i] : [] }) });
      if (!c) break;
      if (v[i] === buscado) { e = true; g.paso(6, { buscado, encontrado: e, i }, `¡\`v[${i}]\` es ${buscado}! El flag pasa a **true** y el bucle parará.`, { vis: A({ ok: [i], hecho: range(i) }) }); }
      else { g.paso(8, { buscado, encontrado: e, i: i + 1 }, `${v[i]} no es ${buscado}: siguiente.`, { vis: A({ cur: i, hecho: range(i + 1) }) }); i++; }
    }
    g.println(e ? `Está en la posición ${i}` : 'No está');
    g.paso(e ? 12 : 14, { buscado, encontrado: e, i }, e ? 'Después del bucle se pregunta por el flag.' : 'Recorrido completo sin encontrarlo.', { vis: A({ ok: e ? [i] : [], hecho: range(e ? i : v.length) }) });
  } else if (alg === 'pares') {
    code = `${lit}\nint pares = 0;\nfor (int i = 0; i < v.length; i++) {\n    if (v[i] % 2 == 0) {\n        pares++;\n    }\n}\nSystem.out.println("Hay " + pares + " pares");`;
    g = grabador(code); let n = 0; const ok = [];
    g.paso(1, { pares: n }, 'Contador a 0.', { vis: A() });
    for (let i = 0; i < v.length; i++) {
      const c = v[i] % 2 === 0;
      g.paso(3, { i, pares: n }, `\`${v[i]} % 2\` = ${Math.abs(v[i] % 2)} → ${c ? 'par' : 'impar'}`, { b: String(c), bt: c ? 't' : 'f', vis: A({ cur: i, ok: [...ok] }) });
      if (c) { n++; ok.push(i); g.paso(4, { i, pares: n }, `pares++ → **${n}**`, { vis: A({ cur: i, ok: [...ok] }) }); }
    }
    g.println(`Hay ${n} pares`); g.paso(7, { pares: n }, 'Fin.', { vis: A({ ok }) });
  } else {
    code = `${lit}\nfor (int i = 0; i < v.length / 2; i++) {\n    int aux = v[i];\n    v[i] = v[v.length - 1 - i];\n    v[v.length - 1 - i] = aux;\n}\nfor (int x : v) {\n    System.out.print(x + " ");\n}`;
    g = grabador(code); const w = [...v], n = w.length;
    g.paso(0, {}, `Solo hay que llegar a la **mitad** (\`v.length / 2\` = ${Math.floor(n / 2)}); si no, lo volverías a dejar como estaba.`, { vis: A({ arr: w }) });
    for (let i = 0; i < Math.floor(n / 2); i++) {
      const j = n - 1 - i, aux = w[i];
      g.paso(2, { i, aux }, `Guarda \`v[${i}]\` en **aux** para no perderlo.`, { vis: A({ arr: [...w], cur: i, cmp: [j] }) });
      w[i] = w[j]; g.paso(3, { i, aux }, `\`v[${i}] = v[${j}]\``, { vis: A({ arr: [...w], cur: i, cmp: [j] }) });
      w[j] = aux; g.paso(4, { i, aux }, `\`v[${j}] = aux\`: intercambio hecho.`, { vis: A({ arr: [...w], ok: [i, j] }) });
    }
    w.forEach(x => g.print(x + ' '));
    g.paso(7, {}, 'for-each para imprimir: perfecto cuando solo hay que **leer**.', { vis: A({ arr: w }) });
  }
  return { code, pasos: g.pasos };
}
const range = n => Array.from({ length: Math.max(0, n) }, (_, i) => i);

function visArray(el, p) {
  const s = p.vis; if (!s) { el.innerHTML = ''; return; }
  el.innerHTML = `<div class="arr">${s.arr.map((x, i) => `<div class="cel ${s.cur === i ? 'cur' : ''} ${s.cmp?.includes(i) ? 'cmp' : ''} ${s.ok?.includes(i) ? 'ok' : ''}
    ${s.mark === i ? 'mark' : ''} ${s.acc?.includes(i) ? 'acc' : ''} ${s.hecho?.includes(i) && s.cur !== i ? 'hecho' : ''}">${esc(x)}<small>${i}</small>
    ${s.cur === i ? '<em class="ptr">i</em>' : s.cmp?.includes(i) ? '<em class="ptr b">j</em>' : s.mark === i ? '<em class="ptr m">max</em>' : ''}</div>`).join('')}</div>`;
}

function wArray(host, w) {
  host.innerHTML = `<div class="w-ctrl">${seg('a', Object.entries(ALG_ARR), w.alg || 'recorrer')}</div>
    <div class="w-ctrl"><label class="f grow">int[] v<input class="in" data-k="v" value="4, 8, 1, 9, 3, 6"></label>
    <label class="f buscado">buscado<input class="in" type="number" data-k="b" value="9"></label>
    <button type="button" class="btn peq" data-dado>🎲 Aleatorio</button></div><div class="w-run"></div>`;
  const run = () => {
    const alg = leerSeg(host, 'a');
    host.querySelector('.buscado').hidden = alg !== 'buscar';
    let v = host.querySelector('[data-k=v]').value.split(/[\s,;]+/).filter(Boolean).map(Number).filter(Number.isFinite).map(Math.trunc).slice(0, 10);
    if (!v.length) v = [0];
    stepper(host.querySelector('.w-run'), { ...genArray(alg, v, Math.trunc(Number(host.querySelector('[data-k=b]').value) || 0)), visual: visArray });
  };
  host.querySelector('[data-dado]').onclick = () => {
    host.querySelector('[data-k=v]').value = Array.from({ length: 6 + Math.floor(Math.random() * 3) }, () => Math.floor(Math.random() * 20) + 1).join(', '); run();
  };
  host.querySelector('[data-k=v]').oninput = run; host.querySelector('[data-k=b]').oninput = run;
  conSeg(host, run); run();
}

// ---------------------------------------------------------------- matrices
const ALG_MAT = { filas: 'Imprimir por filas', sumaFilas: 'Suma por filas', columnas: 'Suma por columnas', diagP: 'Diagonal principal', diagS: 'Diagonal secundaria', borde: 'Borde', buscar: 'Buscar (flag)' };
const MAT0 = { '3x3': [[4, 9, 2], [3, 5, 7], [8, 1, 6]], '3x4': [[2, 7, 1, 5], [6, 0, 3, 9], [4, 8, 2, 1]], '4x4': [[1, 3, 5, 7], [2, 4, 6, 8], [9, 7, 5, 3], [8, 6, 4, 2]] };

function genMatriz(alg, m, buscado) {
  const F = m.length, C = m[0].length;
  const lit = `int[][] m = {${m.map(f => `{${f.join(', ')}}`).join(', ')}};`;
  const M = (o = {}) => ({ m, ...o });
  const k = (i, j) => `${i},${j}`;
  let code, g;
  if (alg === 'filas' || alg === 'sumaFilas') {
    const suma = alg === 'sumaFilas';
    code = suma
      ? `${lit}\nfor (int i = 0; i < m.length; i++) {\n    int sumaFila = 0;\n    for (int j = 0; j < m[i].length; j++) {\n        sumaFila += m[i][j];\n    }\n    System.out.println("Fila " + i + ": " + sumaFila);\n}`
      : `${lit}\nfor (int i = 0; i < m.length; i++) {\n    for (int j = 0; j < m[i].length; j++) {\n        System.out.print(m[i][j] + "\\t");\n    }\n    System.out.println();\n}`;
    g = grabador(code); const vis = [];
    g.paso(0, { 'm.length': F, 'm[0].length': C }, `**${F} filas** (\`m.length\`) y **${C} columnas** (\`m[0].length\`).`, { vis: M() });
    for (let i = 0; i < F; i++) {
      let s = 0;
      g.paso(1, { i }, `Fila **i = ${i}**. El bucle de fuera recorre las filas.`, { b: `i = ${i}`, vis: M({ fila: i, vis: [...vis] }) });
      if (suma) g.paso(2, { i, sumaFila: 0 }, 'El acumulador **vuelve a 0** en cada fila (por eso se declara entre los dos for).', { vis: M({ fila: i, vis: [...vis] }) });
      for (let j = 0; j < C; j++) {
        vis.push(k(i, j));
        if (suma) { s += m[i][j]; g.paso(4, { i, j, sumaFila: s }, `sumaFila += m[${i}][${j}] (${m[i][j]}) → ${s}`, { vis: M({ cur: [i, j], vis: [...vis], acc: range(C).slice(0, j + 1).map(x => k(i, x)) }) }); }
        else { g.print(m[i][j] + '\t'); g.paso(3, { i, j }, `Imprime \`m[${i}][${j}]\` = ${m[i][j]}`, { vis: M({ cur: [i, j], vis: [...vis] }) }); }
      }
      if (suma) { g.println(`Fila ${i}: ${s}`); g.paso(6, { i, sumaFila: s }, `Fila ${i} terminada: **${s}**.`, { vis: M({ vis: [...vis], acc: range(C).map(x => k(i, x)) }) }); }
      else { g.println(); g.paso(5, { i }, '`println()`: salto de línea al terminar la fila.', { vis: M({ vis: [...vis] }) }); }
    }
  } else if (alg === 'columnas') {
    code = `${lit}\nfor (int j = 0; j < m[0].length; j++) {\n    int sumaCol = 0;\n    for (int i = 0; i < m.length; i++) {\n        sumaCol += m[i][j];\n    }\n    System.out.println("Columna " + j + ": " + sumaCol);\n}`;
    g = grabador(code); const vis = [];
    g.paso(0, {}, 'Para ir **por columnas** se intercambian los bucles: `j` fuera, `i` dentro.', { vis: M() });
    for (let j = 0; j < C; j++) {
      let s = 0;
      g.paso(1, { j }, `Columna **j = ${j}**.`, { b: `j = ${j}`, vis: M({ col: j, vis: [...vis] }) });
      for (let i = 0; i < F; i++) { vis.push(k(i, j)); s += m[i][j]; g.paso(4, { j, i, sumaCol: s }, `sumaCol += m[${i}][${j}] (${m[i][j]}) → ${s}`, { vis: M({ cur: [i, j], vis: [...vis], acc: range(i + 1).map(x => k(x, j)) }) }); }
      g.println(`Columna ${j}: ${s}`); g.paso(6, { j, sumaCol: s }, `Columna ${j}: **${s}**.`, { vis: M({ vis: [...vis], acc: range(F).map(x => k(x, j)) }) });
    }
  } else if (alg === 'diagP' || alg === 'diagS') {
    const sec = alg === 'diagS';
    code = `${lit}\nint suma = 0;\nfor (int i = 0; i < m.length; i++) {\n    suma += m[i][${sec ? 'm.length - 1 - i' : 'i'}];\n}\nSystem.out.println("Diagonal ${sec ? 'secundaria' : 'principal'}: " + suma);`;
    g = grabador(code); let s = 0; const acc = [], obj = range(F).map(i => k(i, sec ? F - 1 - i : i));
    g.paso(1, { suma: s }, sec ? 'Diagonal secundaria: la columna es `m.length - 1 - i`. **Un solo bucle**.' : 'Diagonal principal: fila y columna coinciden (`i == j`), así que basta **un solo bucle** con `m[i][i]`.', { vis: M({ obj }) });
    for (let i = 0; i < F; i++) {
      const j = sec ? F - 1 - i : i; s += m[i][j]; acc.push(k(i, j));
      g.paso(3, { i, suma: s }, `\`m[${i}][${j}]\` = ${m[i][j]} → suma = **${s}**`, { vis: M({ cur: [i, j], acc: [...acc], obj }) });
    }
    g.println(`Diagonal ${sec ? 'secundaria' : 'principal'}: ${s}`); g.paso(5, { suma: s }, 'Fin.', { vis: M({ acc, obj }) });
  } else if (alg === 'borde') {
    code = `${lit}\nint suma = 0;\nfor (int i = 0; i < m.length; i++) {\n    for (int j = 0; j < m[i].length; j++) {\n        if (i == 0 || i == m.length - 1 || j == 0 || j == m[i].length - 1) {\n            suma += m[i][j];\n        }\n    }\n}\nSystem.out.println("Suma del borde: " + suma);`;
    g = grabador(code); let s = 0; const acc = [], vis = [];
    g.paso(1, { suma: s }, 'Una casilla es del borde si está en la primera/última fila o en la primera/última columna.', { vis: M() });
    for (let i = 0; i < F; i++) for (let j = 0; j < C; j++) {
      const c = i === 0 || i === F - 1 || j === 0 || j === C - 1; vis.push(k(i, j));
      g.paso(4, { i, j, suma: s }, c ? `[${i}][${j}] está en el borde.` : `[${i}][${j}] es interior: no se suma.`, { b: String(c), bt: c ? 't' : 'f', vis: M({ cur: [i, j], acc: [...acc], vis: [...vis] }) });
      if (c) { s += m[i][j]; acc.push(k(i, j)); g.paso(5, { i, j, suma: s }, `suma = **${s}**`, { vis: M({ cur: [i, j], acc: [...acc], vis: [...vis] }) }); }
    }
    g.println(`Suma del borde: ${s}`); g.paso(9, { suma: s }, 'Cada casilla del borde se suma una sola vez (las esquinas también).', { vis: M({ acc }) });
  } else {
    code = `${lit}\nint buscado = ${buscado};\nboolean encontrado = false;\nfor (int i = 0; i < m.length && !encontrado; i++) {\n    for (int j = 0; j < m[i].length && !encontrado; j++) {\n        if (m[i][j] == buscado) {\n            encontrado = true;\n            System.out.println("Está en [" + i + "][" + j + "]");\n        }\n    }\n}\nif (!encontrado) {\n    System.out.println("No está");\n}`;
    g = grabador(code); let e = false; const vis = [];
    g.paso(2, { buscado, encontrado: e }, 'El flag en las **dos** condiciones (`&& !encontrado`) hace que, al encontrarlo, salgan ambos bucles.', { vis: M() });
    for (let i = 0; i < F && !e; i++) for (let j = 0; j < C && !e; j++) {
      vis.push(k(i, j));
      const c = m[i][j] === buscado;
      g.paso(5, { buscado, encontrado: e, i, j }, `¿m[${i}][${j}] (${m[i][j]}) == ${buscado}? ${c}`, { b: String(c), bt: c ? 't' : 'f', vis: M({ cur: [i, j], vis: [...vis] }) });
      if (c) { e = true; g.println(`Está en [${i}][${j}]`); g.paso(7, { buscado, encontrado: e, i, j }, '¡Encontrado! En la próxima comprobación los dos for terminan.', { vis: M({ ok: [i, j], vis: [...vis] }) }); }
    }
    if (!e) { g.println('No está'); g.paso(12, { buscado, encontrado: e }, 'Se recorrió toda la matriz sin encontrarlo.', { vis: M({ vis }) }); }
    else g.paso(11, { buscado, encontrado: e }, 'Como encontrado es true, `!encontrado` es false y no se imprime "No está".', { vis: M({ vis }) });
  }
  return { code, pasos: g.pasos };
}

function visMatriz(el, p) {
  const s = p.vis; if (!s) return;
  const { m } = s, C = m[0].length, has = (arr, i, j) => arr?.includes(`${i},${j}`);
  const cab = `<span class="mh"></span>${range(C).map(j => `<span class="mh ${s.col === j || s.cur?.[1] === j ? 'on' : ''}">${j}</span>`).join('')}`;
  const filas = m.map((f, i) => `<span class="mh ${s.fila === i || s.cur?.[0] === i ? 'on' : ''}">${i}</span>${f.map((x, j) => {
    const cur = s.cur && s.cur[0] === i && s.cur[1] === j, ok = s.ok && s.ok[0] === i && s.ok[1] === j;
    return `<span class="cel ${cur ? 'cur' : ''} ${ok ? 'ok' : ''} ${has(s.acc, i, j) ? 'acc' : ''} ${has(s.obj, i, j) ? 'obj' : ''} ${has(s.vis, i, j) && !cur ? 'hecho' : ''} ${s.fila === i || s.col === j ? 'fila' : ''}">${x}</span>`;
  }).join('')}`).join('');
  const c = s.cur || s.ok;
  el.innerHTML = `<div class="mat" style="grid-template-columns: 22px repeat(${C}, 44px)">${cab}${filas}</div>
    <div class="mat-l">${c ? `<code>m[${c[0]}][${c[1]}]</code> = <b>${m[c[0]][c[1]]}</b>` : '&nbsp;'}</div>`;
}

function wMatriz(host, w) {
  let tam = '3x3', m = MAT0[tam].map(f => [...f]);
  host.innerHTML = `<div class="w-ctrl">${seg('a', Object.entries(ALG_MAT), w.alg || 'filas')}</div>
    <div class="w-ctrl">${seg('t', [['3x3', '3 × 3'], ['3x4', '3 × 4'], ['4x4', '4 × 4']], tam)}
    <label class="f buscado">buscado<input class="in" type="number" data-k="b" value="5"></label>
    <button type="button" class="btn peq" data-dado>🎲 Rellenar aleatorio</button><span class="aviso-cuad peq"></span></div><div class="w-run"></div>`;
  const run = () => {
    let alg = leerSeg(host, 'a');
    const cuad = m.length === m[0].length;
    host.querySelectorAll('[data-seg="a"] button').forEach(b => { b.disabled = !cuad && b.dataset.v.startsWith('diag'); });
    host.querySelector('.aviso-cuad').textContent = cuad ? '' : 'Las diagonales solo existen en matrices cuadradas.';
    if (!cuad && alg.startsWith('diag')) { alg = 'filas'; host.querySelectorAll('[data-seg="a"] button').forEach(b => b.classList.toggle('on', b.dataset.v === 'filas')); }
    host.querySelector('.buscado').hidden = alg !== 'buscar';
    stepper(host.querySelector('.w-run'), { ...genMatriz(alg, m, Math.trunc(Number(host.querySelector('[data-k=b]').value) || 0)), visual: visMatriz });
  };
  host.querySelector('[data-dado]').onclick = () => { m = m.map(f => f.map(() => Math.floor(Math.random() * 9) + 1)); run(); };
  host.querySelector('[data-k=b]').oninput = run;
  conSeg(host, s => { if (s === 't') { tam = leerSeg(host, 't'); m = MAT0[tam].map(f => [...f]); } run(); });
  run();
}

// ---------------------------------------------------------------- recorrer un String
function genCadena(alg, s) {
  let code, g;
  const V = (o = {}) => ({ arr: [...s].map(c => (c === ' ' ? '␣' : c)), ...o });
  if (alg === 'vocales') {
    code = J`String s = "${s}";
String minus = s.toLowerCase();
int vocales = 0;
for (int i = 0; i < minus.length(); i++) {
    char c = minus.charAt(i);
    if (c == 'a' || c == 'e' || c == 'i' || c == 'o' || c == 'u') {
        vocales++;
    }
}
System.out.println("Vocales: " + vocales);`;
    g = grabador(code); const t = s.toLowerCase(); let n = 0; const ok = [];
    g.paso(1, { minus: q(t) }, '`toLowerCase()` devuelve un String **nuevo** en minúsculas: así basta con comparar con a, e, i, o, u.', { vis: V() });
    g.paso(2, { vocales: n }, 'Contador a 0.', { vis: V() });
    for (let i = 0; i < t.length; i++) {
      const c = t[i], es = 'aeiou'.includes(c);
      g.paso(4, { i, c: `'${c}'`, vocales: n }, `\`charAt(${i})\` → '${c}'`, { vis: V({ cur: i, ok: [...ok] }) });
      g.paso(5, { i, c: `'${c}'`, vocales: n }, es ? 'Es vocal.' : /[áéíóú]/.test(c) ? `⚠ '${c}' lleva tilde: para Java NO es igual que la vocal sin tilde.` : 'No es vocal.', { b: String(es), bt: es ? 't' : 'f', vis: V({ cur: i, ok: [...ok] }) });
      if (es) { n++; ok.push(i); g.paso(6, { i, c: `'${c}'`, vocales: n }, `vocales = **${n}**`, { vis: V({ cur: i, ok: [...ok] }) }); }
    }
    g.println(`Vocales: ${n}`); g.paso(9, { vocales: n }, 'Fin.', { vis: V({ ok }) });
  } else {
    code = J`String s = "${s}";
String invertida = "";
for (int i = s.length() - 1; i >= 0; i--) {
    invertida += s.charAt(i);
}
System.out.println(invertida);`;
    g = grabador(code); let r = '';
    g.paso(1, { invertida: q(r) }, `Empieza en la **última** posición: \`s.length() - 1\` = ${s.length - 1}.`, { vis: V() });
    for (let i = s.length - 1; i >= 0; i--) {
      r += s[i];
      g.paso(3, { i, invertida: q(r) }, `Añade \`charAt(${i})\` = '${s[i]}'. Cada \`+=\` crea un String nuevo (son inmutables).`, { vis: V({ cur: i, hecho: range(s.length).filter(x => x > i) }) });
    }
    g.println(r); g.paso(5, { invertida: q(r) }, 'Para textos largos, `new StringBuilder(s).reverse()` es más eficiente.', { vis: V() });
  }
  return { code, pasos: g.pasos };
}

function wCadena(host) {
  host.innerHTML = `<div class="w-ctrl">${seg('a', [['vocales', 'Contar vocales'], ['invertir', 'Invertir']], 'vocales')}
    <label class="f grow">String s<input class="in" data-k="s" maxlength="24" value="Hola Mundo"></label></div><div class="w-run"></div>`;
  const run = () => {
    const s = host.querySelector('[data-k=s]').value.replace(/["\\]/g, '').slice(0, 24) || 'Java';
    stepper(host.querySelector('.w-run'), { ...genCadena(leerSeg(host, 'a'), s), visual: visArray });
  };
  host.querySelector('[data-k=s]').oninput = run; conSeg(host, run); run();
}

// ---------------------------------------------------------------- explorador de String
const MET = [
  ['length()', 0], ['charAt(i)', 1, 'n'], ['indexOf(t)', 1], ['lastIndexOf(t)', 1], ['contains(t)', 1], ['startsWith(t)', 1], ['endsWith(t)', 1],
  ['substring(a)', 1, 'n'], ['substring(a, b)', 2, 'n'], ['toUpperCase()', 0], ['toLowerCase()', 0], ['trim()', 0], ['replace(a, b)', 2],
  ['repeat(n)', 1, 'n'], ['isEmpty()', 0], ['isBlank()', 0], ['equals(t)', 1], ['equalsIgnoreCase(t)', 1], ['compareTo(t)', 1], ['split(t)', 1], ['toCharArray()', 0],
];
const DEF = { 'charAt(i)': ['0'], 'indexOf(t)': ['o'], 'lastIndexOf(t)': ['o'], 'contains(t)': ['Mundo'], 'startsWith(t)': ['Ho'], 'endsWith(t)': ['do'],
  'substring(a)': ['5'], 'substring(a, b)': ['0', '4'], 'replace(a, b)': ['o', '0'], 'repeat(n)': ['2'], 'equals(t)': ['hola mundo'], 'equalsIgnoreCase(t)': ['hola mundo'], 'compareTo(t)': ['Hola'], 'split(t)': [' '] };

function compareTo(a, b) { for (let i = 0; i < Math.min(a.length, b.length); i++) if (a[i] !== b[i]) return a.charCodeAt(i) - b.charCodeAt(i); return a.length - b.length; }

function evalString(s, met, p) {
  const n = x => parseInt(x, 10), len = s.length, rg = (a, b) => range(b - a).map(x => x + a);
  const err = (tipo, msg) => ({ err: `${tipo}: ${msg}` });
  switch (met) {
    case 'length()': return { v: len, t: 'int' };
    case 'charAt(i)': { const i = n(p[0]); if (!(i >= 0 && i < len)) return err('StringIndexOutOfBoundsException', `Index ${p[0]} out of bounds for length ${len}`); return { v: `'${s[i]}'`, t: 'char', m: [i] }; }
    case 'indexOf(t)': case 'lastIndexOf(t)': { const i = met[0] === 'i' ? s.indexOf(p[0]) : s.lastIndexOf(p[0]); return { v: i, t: 'int', m: i >= 0 ? rg(i, i + p[0].length) : [] }; }
    case 'contains(t)': { const i = s.indexOf(p[0]); return { v: i >= 0, t: 'boolean', m: i >= 0 ? rg(i, i + p[0].length) : [] }; }
    case 'startsWith(t)': { const r = s.startsWith(p[0]); return { v: r, t: 'boolean', m: r ? rg(0, p[0].length) : [] }; }
    case 'endsWith(t)': { const r = s.endsWith(p[0]); return { v: r, t: 'boolean', m: r ? rg(len - p[0].length, len) : [] }; }
    case 'substring(a)': case 'substring(a, b)': {
      const a = n(p[0]), b = met === 'substring(a)' ? len : n(p[1]);
      if (!(a >= 0 && a <= b && b <= len)) return err('StringIndexOutOfBoundsException', `Range [${p[0]}, ${met === 'substring(a)' ? len : p[1]}) out of bounds for length ${len}`);
      return { v: q(s.slice(a, b)), t: 'String', m: rg(a, b), nota: met === 'substring(a, b)' ? `Desde ${a} hasta ${b} − 1 = ${b - 1}: la posición ${b} NO se incluye.` : '' };
    }
    case 'toUpperCase()': return { v: q(s.toUpperCase()), t: 'String', nota: 's no cambia: devuelve un String nuevo.' };
    case 'toLowerCase()': return { v: q(s.toLowerCase()), t: 'String', nota: 's no cambia: devuelve un String nuevo.' };
    case 'trim()': { const t = s.trim(), i = s.indexOf(t); return { v: q(t), t: 'String', m: t ? rg(i, i + t.length) : [], nota: 'Solo quita espacios del principio y del final, nunca los de en medio.' }; }
    case 'replace(a, b)': return { v: q(p[0] ? s.split(p[0]).join(p[1]) : s), t: 'String', nota: 'Cambia TODAS las apariciones.' };
    case 'repeat(n)': { const k = n(p[0]); if (!(k >= 0)) return err('IllegalArgumentException', `count is negative: ${p[0]}`); return { v: q(s.repeat(Math.min(k, 20))), t: 'String' }; }
    case 'isEmpty()': return { v: len === 0, t: 'boolean', nota: 'true solo si la longitud es 0.' };
    case 'isBlank()': return { v: s.trim() === '', t: 'boolean', nota: 'true si está vacío o solo tiene espacios.' };
    case 'equals(t)': return { v: s === p[0], t: 'boolean', nota: 'Distingue mayúsculas. Nunca compares Strings con ==.' };
    case 'equalsIgnoreCase(t)': return { v: s.toLowerCase() === p[0].toLowerCase(), t: 'boolean' };
    case 'compareTo(t)': { const c = compareTo(s, p[0]); return { v: c, t: 'int', nota: c === 0 ? 'Iguales.' : c < 0 ? 's va ANTES en orden alfabético (negativo).' : 's va DESPUÉS en orden alfabético (positivo).' }; }
    case 'split(t)': {
      if (/^[.$|()[\]{}^?*+\\]$/.test(p[0])) return { v: '{}', t: 'String[]', nota: `split usa expresiones regulares: para partir por "${p[0]}" escribe "\\\\${p[0]}".` };
      const r = (p[0] === '' ? [...s] : s.split(p[0])); while (r.length > 1 && r[r.length - 1] === '') r.pop();
      return { v: `{${r.map(q).join(', ')}}  (length ${r.length})`, t: 'String[]' };
    }
    case 'toCharArray()': return { v: `{${[...s].map(c => `'${c}'`).join(', ')}}`, t: 'char[]' };
    default: return { v: '' };
  }
}

function wString(host) {
  host.innerHTML = `<div class="w-ctrl"><label class="f grow">String s<input class="in" data-k="s" value="Hola Mundo" maxlength="40"></label>
    <label class="f">método<select class="in" data-k="m">${MET.map(([m]) => `<option>${m}</option>`).join('')}</select></label>
    <span class="params"></span></div><div class="str-vis"></div><div class="str-res"></div>`;
  const sel = host.querySelector('[data-k=m]'); sel.value = 'indexOf(t)';
  const pintarParams = () => {
    const [m, np, tipo] = MET.find(x => x[0] === sel.value);
    const nombres = m.match(/\(([^)]*)\)/)[1].split(', ').filter(Boolean);
    host.querySelector('.params').innerHTML = range(np).map(i => `<label class="f">${nombres[i]}<input class="in" data-p="${i}" ${tipo === 'n' ? 'type="number" style="width:5em"' : 'size="8"'} value="${esc(DEF[m]?.[i] ?? '')}"></label>`).join('');
  };
  const run = () => {
    const s = host.querySelector('[data-k=s]').value, m = sel.value;
    const p = [...host.querySelectorAll('[data-p]')].map(i => i.value);
    const r = evalString(s, m, p);
    host.querySelector('.str-vis').innerHTML = `<div class="arr">${[...s].map((c, i) => `<div class="cel ${r.m?.includes(i) ? 'acc' : ''}">${c === ' ' ? '␣' : esc(c)}<small>${i}</small></div>`).join('') || '<span class="tenue">"" (vacío, length 0)</span>'}</div>`;
    const llamada = `s.${m.replace(/\(.*\)/, '')}(${p.map((x, i) => (MET.find(y => y[0] === m)[2] === 'n' ? x : `"${x}"`)).join(', ')})`;
    host.querySelector('.str-res').innerHTML = `<div class="res-f"><code class="code-chip">${hlLinea(llamada)}</code><span class="flecha">→</span>
      ${r.err ? `<span class="opt-v err">${esc(r.err)}</span>` : `<span class="opt-v">${esc(String(r.v))}</span><span class="tipo">${r.t}</span>`}</div>${r.nota ? `<p class="tenue peq">${esc(r.nota)}</p>` : ''}`;
  };
  sel.onchange = () => { pintarParams(); run(); };
  host.oninput = e => { if (e.target !== sel) run(); };
  pintarParams(); run();
}

// ---------------------------------------------------------------- Random
function wRandom(host) {
  host.innerHTML = `<div class="w-ctrl"><label class="f">min<input class="in" type="number" data-k="a" value="1"></label>
    <label class="f">max<input class="in" type="number" data-k="b" value="6"></label>
    <button type="button" class="btn peq neon" data-tirar>🎲 Tirar 1.000 veces</button></div><div class="rnd"></div><div class="hist"></div>`;
  const leer = () => { let a = Math.trunc(Number(host.querySelector('[data-k=a]').value) || 0), b = Math.trunc(Number(host.querySelector('[data-k=b]').value) || 0); if (b < a) [a, b] = [b, a]; return [a, b]; };
  const run = () => {
    const [a, b] = leer(), n = b - a + 1;
    host.querySelector('.rnd').innerHTML = `
      <div class="res-f"><code class="code-chip">${hlLinea(`r.nextInt(${n})${a ? ` + ${a}` : ''}`)}</code><span class="flecha">→</span><span class="opt-v">[${a}, ${b}]</span><span class="tipo">✓ correcto</span></div>
      <div class="res-f"><code class="code-chip">${hlLinea(`r.nextInt(${a}, ${b + 1})`)}</code><span class="flecha">→</span><span class="opt-v">[${a}, ${b}]</span><span class="tipo">✓ Java 17+</span></div>
      <div class="res-f mal"><code class="code-chip">${hlLinea(`r.nextInt(${b})${a ? ` + ${a}` : ''}`)}</code><span class="flecha">→</span><span class="opt-v err">[${a}, ${b - 1 + a}]</span><span class="tipo">✗ error típico</span></div>
      <p class="tenue peq"><code>nextInt(n)</code> da de 0 a n − 1. Para [min, max] hay <b>max − min + 1</b> valores posibles: ${b} − ${a} + 1 = ${n}.</p>`;
    host.querySelector('.hist').innerHTML = '';
  };
  host.querySelector('[data-tirar]').onclick = () => {
    const [a, b] = leer(), n = b - a + 1;
    if (n > 30) { host.querySelector('.hist').innerHTML = '<p class="tenue peq">Para el histograma usa un rango de 30 valores como mucho.</p>'; return; }
    const c = new Array(n).fill(0);
    for (let i = 0; i < 1000; i++) c[Math.floor(Math.random() * n)]++;
    const mx = Math.max(...c);
    host.querySelector('.hist').innerHTML = `<div class="barras">${c.map((x, i) => `<div class="bb" title="${a + i}: ${x} veces"><i style="height:${(x / mx) * 100}%"></i><small>${a + i}</small></div>`).join('')}</div>
      <p class="tenue peq">Todas las barras salen parecidas: cada valor tiene la misma probabilidad. Nunca sale ${b + 1}.</p>`;
  };
  host.oninput = run; run();
}
