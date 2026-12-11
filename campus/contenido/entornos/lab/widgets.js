// Simuladores de DEV//LAB: cada uno explica «con las manos» un concepto del Tema 1.
// En el temario: { widget: 'nombre' }. 'compila' es el mismo de SYS//LAB (Sistemas también lo da).
import { esc } from '../../programacion/lab/java.js';
import { montarWidget as montarSys, WIDGETS as SYS } from '../../sistemas/lab/widgets.js';

export const WIDGETS = {
  niveles: ['La misma suma en tres niveles', 'Cambia de nivel y mira quién lo entiende y qué traductor necesita'],
  objeto: ['Una cuenta bancaria como objeto', 'Envía mensajes al objeto y mira cómo cambia su estado'],
  compila: SYS.compila,
  java: ['El viaje de un programa en Java', 'Compila una vez y ejecuta el mismo .class en cualquier sistema'],
  fases: ['Las fases con un proyecto real', 'Una app de reservas de pistas de pádel, fase a fase'],
  pruebas: ['Caja negra contra caja blanca', 'Prueba la función que calcula el precio de una entrada'],
  cascada: ['¿Cuánto cuesta un error en cascada?', 'Elige dónde nace el error y dónde lo descubres'],
  modelos: ['Cascada contra incremental', '¿Cuándo tiene el cliente algo que funcione?'],
  espiral: ['Da vueltas a la espiral', 'Cuatro tareas por vuelta; cada vuelta, una versión más completa'],
  rup: ['El mapa del RUP', 'Pulsa una fase o un flujo de trabajo'],
  manifiesto: ['El manifiesto ágil', 'En cada pareja, elige lo que se valora más'],
  pareja: ['Programación por parejas', 'El conductor escribe; el navegador revisa. Y cambian'],
  scrum: ['Vive un sprint', 'Avanza día a día por un sprint de dos semanas'],
  gcs: ['Llega una petición de cambio', 'Sigue los 4 objetivos de la GCS y mira cómo cambia la configuración'],
};

export function montarWidget(host, w) {
  if (w.widget === 'compila') return montarSys(host, w);
  const f = { niveles, objeto, java, fases, pruebas, cascada, modelos, espiral, rup, manifiesto, pareja, scrum, gcs }[w.widget];
  if (f) f(host, w);
}

const seg = (k, ops, v) => `<div class="seg">${ops.map(([id, t]) => `<button type="button" data-${k}="${id}" class="${id === v ? 'on' : ''}">${t}</button>`).join('')}</div>`;

// ------------------------------------------------------------------ B2 · niveles de lenguaje
function niveles(host) {
  const N = [
    { id: 'maquina', t: 'Máquina', cod: ['10110000 00000101', '00000100 00000011', '10100010 00000000'], lee: 'Directamente el procesador (ceros y unos)', trad: 'Ninguno', port: 'No: depende de cada procesador', leg: 1, nota: 'El único lenguaje que entiende el ordenador sin traducir. Muy difícil de escribir y de corregir.' },
    { id: 'ensamblador', t: 'Ensamblador', cod: ['MOV AL, 5', 'ADD AL, 3', 'MOV [r], AL'], lee: 'Personas expertas (mnemotécnicos)', trad: 'Un ensamblador', port: 'No: sigue atado a la arquitectura', leg: 2, nota: 'Sustituye los ceros y unos por palabras cortas (MOV, ADD). Sigue siendo de bajo nivel.' },
    { id: 'alto', t: 'Alto nivel', cod: ['int r = 5 + 3;'], lee: 'Cualquier programador (parecido al lenguaje humano)', trad: 'Un compilador o un intérprete', port: 'Sí: el mismo código sirve en distintas máquinas', leg: 3, nota: 'Java, Python, C… Más fácil de aprender, escribir y mantener, a cambio de necesitar traducción.' },
  ];
  let v = 'alto';
  const pintar = () => {
    const n = N.find(x => x.id === v);
    host.innerHTML = `<div class="w-ctrl">${seg('n', N.map(x => [x.id, x.t]), v)}</div>
      <p class="tenue peq">La operación: <b>r = 5 + 3</b>.</p>
      <ol class="cod">${n.cod.map(l => `<li><code>${esc(l)}</code></li>`).join('')}</ol>
      <div class="ed-ficha">
        <div><span>¿Quién lo entiende?</span><b>${n.lee}</b></div>
        <div><span>¿Necesita traductor?</span><b>${n.trad}</b></div>
        <div><span>¿Portable?</span><b>${n.port}</b></div>
        <div><span>Cercanía a las personas</span><b class="ed-medidor" style="--v:${n.leg}">${'●'.repeat(n.leg)}${'○'.repeat(3 - n.leg)}</b></div>
      </div>
      <p class="w-msg">${n.nota}</p>`;
  };
  host.addEventListener('click', ev => { const b = ev.target.closest('[data-n]'); if (b) { v = b.dataset.n; pintar(); } });
  pintar();
}

// ------------------------------------------------------------------ B2 · objetos
function objeto(host) {
  let objs, sel, log;
  const reset = () => { objs = [{ nombre: 'cuentaAna', titular: 'Ana', iban: 'ES15 0025 1318 0312 3455 4321', saldo: 4323.65 }]; sel = 0; log = ['Se ha creado el objeto <b>cuentaAna</b> a partir de la clase <b>CuentaBancaria</b>.']; pintar(); };
  const eur = n => n.toLocaleString('es-ES', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' €';
  const pintar = () => {
    const o = objs[sel];
    host.innerHTML = `<div class="ed-oo">
      <div class="ed-clase"><div class="ed-clase-t">clase <b>CuentaBancaria</b> <span class="tenue">(el molde)</span></div>
        <div class="ed-clase-s"><span class="tenue">atributos → estado</span><code>titular</code><code>iban</code><code>saldo</code></div>
        <div class="ed-clase-s"><span class="tenue">métodos → comportamiento</span><code>ingresar(cantidad)</code><code>retirar(cantidad)</code><code>consultarSaldo()</code></div></div>
      <div class="ed-objs">${objs.map((x, i) => `<button type="button" class="ed-obj ${i === sel ? 'on' : ''}" data-o="${i}"><span class="tenue peq">objeto (instancia)</span><b>${x.nombre}</b>
        <span class="peq">titular = "${esc(x.titular)}"</span><span class="peq">iban = ${esc(x.iban)}</span><span class="peq">saldo = <b>${eur(x.saldo)}</b></span></button>`).join('')}</div></div>
      <div class="w-ctrl"><span class="tenue peq">Enviar un mensaje a <b>${o.nombre}</b>:</span>
        <button type="button" class="btn peq" data-a="ing">${o.nombre}.ingresar(100)</button>
        <button type="button" class="btn peq" data-a="ret">${o.nombre}.retirar(50)</button>
        <button type="button" class="btn peq" data-a="con">${o.nombre}.consultarSaldo()</button></div>
      <div class="w-ctrl">${objs.length < 2 ? '<button type="button" class="btn neon peq" data-a="nuevo">+ Crear otra instancia</button>' : ''}<button type="button" class="btn peq" data-a="r">↺</button></div>
      <div class="w-msg">${log.slice(-3).reverse().map((l, i) => `<div class="${i ? 'tenue' : ''}">${l}</div>`).join('')}</div>`;
  };
  host.addEventListener('click', ev => {
    const ob = ev.target.closest('[data-o]'); if (ob) { sel = Number(ob.dataset.o); pintar(); return; }
    const a = ev.target.closest('[data-a]')?.dataset.a; if (!a) return;
    const o = objs[sel];
    if (a === 'ing') { o.saldo += 100; log.push(`Mensaje <code>ingresar(100)</code> → el objeto ejecuta su <b>método</b> y cambia su <b>estado</b>: saldo = ${eur(o.saldo)}.`); }
    if (a === 'ret') { if (o.saldo >= 50) { o.saldo -= 50; log.push(`Mensaje <code>retirar(50)</code> → saldo = ${eur(o.saldo)}.`); } else log.push('El método <code>retirar</code> no deja quedarse en negativo: el estado no cambia.'); }
    if (a === 'con') log.push(`Mensaje <code>consultarSaldo()</code> → responde ${eur(o.saldo)}. Consultar <b>no cambia</b> el estado.`);
    if (a === 'nuevo') { objs.push({ nombre: 'cuentaLuis', titular: 'Luis', iban: 'ES76 2100 0418 4502 0005 1332', saldo: 120 }); sel = 1; log.push('Nueva <b>instancia</b> de la misma clase: <b>cuentaLuis</b> tiene los mismos atributos y métodos, pero <b>su propio estado</b>.'); }
    if (a === 'r') return reset();
    pintar();
  });
  reset();
}

// ------------------------------------------------------------------ B3 · Java y la JVM
function java(host) {
  const P = [
    { k: 'fuente', t: 'Hola.java', s: 'código fuente', m: 'Escribes el <b>código fuente</b> en Java con un editor o un IDE.' },
    { k: 'javac', t: 'javac', s: 'compilador', m: 'El compilador <b>javac</b> revisa el código y lo traduce… pero <b>no</b> a código máquina.' },
    { k: 'class', t: 'Hola.class', s: 'bytecode', m: 'Sale el <b>bytecode</b> (.class): un código intermedio que no depende del procesador ni del sistema operativo.' },
    { k: 'jvm', t: 'JVM', s: 'máquina virtual de proceso', m: 'La <b>máquina virtual de Java</b> de cada sistema traduce (interpreta) el bytecode a código máquina de ese ordenador y lo ejecuta.' },
  ];
  const SO = ['Windows', 'Linux', 'macOS'];
  let paso = 0, so = 'Windows';
  const pintar = () => {
    host.innerHTML = `<div class="ed-tubo">${P.map((p, i) => `<div class="ed-paso ${i < paso ? 'hecho' : ''} ${i === paso - 1 ? 'on' : ''}"><b>${p.t}</b><span>${p.s}</span></div>${i < P.length - 1 ? '<i>→</i>' : ''}`).join('')}</div>
      ${paso >= 4 ? `<div class="w-ctrl"><span class="tenue peq">El mismo Hola.class en…</span>${seg('so', SO.map(s => [s, s]), so)}</div>
        <div class="w-msg ok">La JVM de <b>${so}</b> ejecuta el mismo <code>Hola.class</code> → «Hola, mundo». <b>Compilas una vez y lo ejecutas en cualquier sistema</b> que tenga JVM.</div>` : `<p class="w-msg">${paso ? P[paso - 1].m : 'Pulsa «Siguiente» para seguir el programa.'}</p>`}
      <div class="w-ctrl"><button type="button" class="btn neon peq" data-a="sig" ${paso >= 4 ? 'disabled' : ''}>Siguiente ▸</button><button type="button" class="btn peq" data-a="r">↺</button></div>
      <p class="tenue peq"><b>JRE</b> = JVM + bibliotecas para <b>ejecutar</b>. Java es compilado <b>e</b> interpretado. La JVM es una máquina virtual <b>de proceso</b>; VirtualBox o VMware, <b>de sistema</b>.</p>`;
  };
  host.addEventListener('click', ev => {
    const s = ev.target.closest('[data-so]'); if (s) { so = s.dataset.so; pintar(); return; }
    const a = ev.target.closest('[data-a]')?.dataset.a; if (a === 'sig') paso = Math.min(4, paso + 1); if (a === 'r') paso = 0; if (a) pintar();
  });
  pintar();
}

// ------------------------------------------------------------------ B4 · fases
function fases(host) {
  const F = [
    { t: 'Análisis', q: '¿QUÉ debe hacer?', r: 'Analista + expertos del dominio', h: 'Entrevistas con el club: reservar pista, pagar, cancelar hasta 24 h antes. No funcional: que aguante 500 socios a la vez.', s: 'ERS con diagramas de casos de uso y de clases' },
    { t: 'Diseño', q: '¿CÓMO se hace?', r: 'Arquitecto y diseñador', h: 'Tablas Socio, Pista y Reserva en MySQL; clases y métodos; un diagrama de interacción para «reservar pista».', s: 'Diseño de los componentes' },
    { t: 'Programación', q: 'Escribir el código', r: 'Programador', h: 'Se programa cada clase siguiendo las normas de estilo del equipo (nombres, sangrados, comentarios).', s: 'Código ejecutable' },
    { t: 'Pruebas', q: '¿Funciona? ¿Es lo que querían?', r: 'Probador', h: 'Unitarias (método calcularPrecio), de integración (reserva + pago) y de validación con el club.', s: 'Errores detectados y corregidos' },
    { t: 'Explotación', q: 'Instalar y poner en marcha', r: 'Encargado de la implantación', h: 'Se instala en el servidor del club, pruebas beta con socios reales, se configura y pasa a producción.', s: 'App en producción' },
    { t: 'Mantenimiento', q: 'Cambios tras la entrega', r: 'Todo el equipo', h: 'Correctivo: no deja cancelar en domingo. Adaptativo: nueva versión de Android. Perfectivo: pago con Bizum.', s: 'Nuevas versiones (más del 50 % del esfuerzo)' },
  ];
  let i = 0;
  const pintar = () => {
    const f = F[i];
    host.innerHTML = `<div class="ed-fases">${F.map((x, k) => `<button type="button" class="ed-fase ${k === i ? 'on' : ''} ${k < i ? 'hecho' : ''}" data-f="${k}"><small>${k + 1}</small>${x.t}</button>`).join('')}</div>
      <div class="ed-ficha">
        <div><span>Pregunta clave</span><b>${f.q}</b></div>
        <div><span>Rol principal</span><b>${f.r}</b></div>
        <div class="ancho"><span>En la app de pádel</span><b>${f.h}</b></div>
        <div class="ancho"><span>Resultado</span><b>${f.s}</b></div>
      </div>
      <div class="ed-esfuerzo" title="Esfuerzo total del software a lo largo de su vida"><i style="width:48%">Desarrollo</i><i class="mant" style="width:52%">Mantenimiento &gt; 50 %</i></div>
      <div class="w-ctrl"><button type="button" class="btn peq" data-a="ant" ${i ? '' : 'disabled'}>◂</button><button type="button" class="btn neon peq" data-a="sig" ${i < F.length - 1 ? '' : 'disabled'}>Siguiente fase ▸</button></div>`;
  };
  host.addEventListener('click', ev => {
    const b = ev.target.closest('[data-f]'); if (b) { i = Number(b.dataset.f); pintar(); return; }
    const a = ev.target.closest('[data-a]')?.dataset.a; if (a === 'sig') i++; if (a === 'ant') i--; if (a) pintar();
  });
  pintar();
}

// ------------------------------------------------------------------ B4 · caja negra y caja blanca
function pruebas(host) {
  // Requisito del cliente: menores de 12 → 5 €; desde 65 años → 6 €; el resto → 10 €. El código tiene un error en el límite (> en vez de >=).
  const COD = ['funcion precioEntrada(edad)', '  si edad < 12 entonces', '    devolver 5', '  sino si edad > 65 entonces', '    devolver 6', '  sino', '    devolver 10'];
  const esperado = e => (e < 12 ? 5 : e >= 65 ? 6 : 10);
  const real = e => (e < 12 ? 5 : e > 65 ? 6 : 10);
  const camino = e => (e < 12 ? 2 : e > 65 ? 4 : 6);
  let modo = 'negra', hist = [], cubiertos = new Set();
  const pintar = (msg = '') => {
    const ult = hist[hist.length - 1];
    host.innerHTML = `<div class="w-ctrl">${seg('m', [['negra', '⬛ Caja negra'], ['blanca', '⬜ Caja blanca']], modo)}</div>
      <p class="tenue peq"><b>Requisito del cliente:</b> menores de 12 años pagan 5 €; <b>desde 65 años</b>, 6 €; el resto, 10 €.</p>
      ${modo === 'blanca' ? `<ol class="cod">${COD.map((l, k) => `<li class="${ult && camino(ult.e) === k ? 'on' : ''}"><code>${esc(l).replace(/ /g, '&nbsp;')}</code></li>`).join('')}</ol>
        <p class="peq">Caminos cubiertos: <b>${cubiertos.size} de 3</b> ${cubiertos.size === 3 ? '✔' : ''}</p>`
        : '<div class="ed-caja">⬛<span>precioEntrada(edad)</span><small>No ves el código: solo entradas y salidas</small></div>'}
      <form class="w-ctrl ed-prueba"><label class="peq">Edad <input class="in" type="number" min="0" max="120" value="${ult ? ult.e : 30}" style="width:6em"></label><button class="btn neon peq">Probar ▸</button>
        <span class="tenue peq">Ideas: 5 · 11 · 12 · 40 · 64 · 65 · 70</span></form>
      ${hist.length ? `<div class="tabla-w"><table class="tabla"><thead><tr><th>Edad</th><th>Esperado</th><th>Obtenido</th><th></th></tr></thead><tbody>${hist.slice(-5).reverse().map(h => `<tr><td>${h.e}</td><td>${esperado(h.e)} €</td><td>${real(h.e)} €</td><td>${esperado(h.e) === real(h.e) ? '✔' : '✗ <b>error</b>'}</td></tr>`).join('')}</tbody></table></div>` : ''}
      ${msg ? `<p class="w-msg ${msg.startsWith('¡') ? 'ok' : ''}">${msg}</p>` : ''}
      <div class="w-ctrl"><button type="button" class="btn peq" data-a="r">↺ Borrar pruebas</button></div>`;
  };
  host.addEventListener('submit', ev => {
    ev.preventDefault();
    const e = Math.max(0, Math.min(120, Math.round(Number(host.querySelector('.ed-prueba input').value) || 0)));
    hist.push({ e }); cubiertos.add(camino(e));
    const fallo = esperado(e) !== real(e);
    pintar(fallo
      ? `¡Prueba con éxito! Con ${e} años debería salir ${esperado(e)} € y sale ${real(e)} €: <b>has detectado un error</b>. Ahora toca <b>depurar</b>: localizarlo (la línea 4 usa <code>&gt;</code> en vez de <code>&gt;=</code>) y corregirlo.`
      : modo === 'negra' ? 'Coincide con el requisito. Prueba los <b>valores límite</b> (11, 12, 64, 65…): ahí se esconden los errores.' : 'Mira la línea marcada: es el camino que ha seguido. Intenta cubrir los 3 caminos.');
  });
  host.addEventListener('click', ev => {
    const m = ev.target.closest('[data-m]'); if (m) { modo = m.dataset.m; pintar(); return; }
    if (ev.target.closest('[data-a="r"]')) { hist = []; cubiertos = new Set(); pintar(); }
  });
  pintar();
}

// ------------------------------------------------------------------ B6 · cascada
function cascada(host) {
  const F = ['Análisis', 'Diseño', 'Programación', 'Pruebas', 'Mantenimiento'];
  let origen = 1, detecta = 4;
  const pintar = () => {
    const rehacer = detecta - origen + 1, coste = Math.round((2 ** (detecta - origen)) * 10) / 10;
    host.innerHTML = `<div class="ed-casc">${F.map((f, k) => `<div class="ed-esc ${k === origen ? 'origen' : ''} ${k === detecta ? 'detecta' : ''} ${k >= origen && k <= detecta ? 'rehacer' : ''}" style="--k:${k}"><b>${f}</b>${k === origen ? '<small>nace el error</small>' : ''}${k === detecta ? '<small>se descubre</small>' : ''}<span class="ed-rev">revisión formal ✓</span></div>`).join('')}</div>
      <div class="w-ctrl"><label class="peq">El error nace en ${sel('o', F.slice(0, 4), origen)}</label><label class="peq">y lo descubres en ${sel('d', F, detecta)}</label></div>
      <p class="w-msg ${rehacer > 2 ? 'ko' : ''}">Hay que <b>volver a ${F[origen]}</b> y rehacer <b>${rehacer} fase${rehacer > 1 ? 's' : ''}</b>${rehacer > 1 ? ` (${F.slice(origen, detecta + 1).join(' → ')})` : ''}. Coste relativo del arreglo: <b>×${coste}</b>.<br>
      <span class="tenue peq">Las cifras son orientativas; la idea de tus apuntes es que <b>cuanto más tarde se detecta un fallo, más caro es</b>.</span></p>`;
  };
  const sel = (k, ops, v) => `<select class="in" data-s="${k}">${ops.map((o, i) => `<option value="${i}" ${i === v ? 'selected' : ''}>${o}</option>`).join('')}</select>`;
  host.addEventListener('change', ev => {
    const s = ev.target.closest('[data-s]'); if (!s) return;
    if (s.dataset.s === 'o') origen = Number(s.value); else detecta = Number(s.value);
    if (detecta < origen) detecta = origen;
    pintar();
  });
  pintar();
}

// ------------------------------------------------------------------ B6 · cascada contra incremental
function modelos(host) {
  let m = 'cascada', sem = 0;
  const T = 12;
  const func = (mod, s) => mod === 'cascada' ? (s >= 12 ? 100 : 0) : Math.floor(s / 4) * 33 + (s >= 12 ? 1 : 0);
  const fase = (mod, s) => {
    if (mod === 'cascada') return s < 3 ? 'Análisis' : s < 5 ? 'Diseño' : s < 9 ? 'Programación' : s < 12 ? 'Pruebas' : 'Entregado';
    const r = s % 4; return s >= 12 ? 'Entregado' : `Incremento ${Math.floor(s / 4) + 1}: ${['análisis', 'diseño', 'programación', 'pruebas'][r]}`;
  };
  const pintar = () => {
    const f = func(m, sem);
    host.innerHTML = `<div class="w-ctrl">${seg('m', [['cascada', 'Cascada'], ['incremental', 'Incremental']], m)}</div>
      <div class="ed-linea">${Array.from({ length: T }, (_, k) => `<i class="${k < sem ? 'hecho' : ''} ${m === 'incremental' && (k + 1) % 4 === 0 ? 'entrega' : ''} ${m === 'cascada' && k === 11 ? 'entrega' : ''}" title="Semana ${k + 1}"></i>`).join('')}</div>
      <p class="peq">Semana <b>${sem}</b> de ${T} · ${fase(m, sem)}</p>
      <div class="ed-barra"><i style="width:${Math.min(100, f)}%"></i><span>El cliente puede usar: <b>${Math.min(100, f)} %</b></span></div>
      <p class="w-msg">${m === 'cascada' ? 'En cascada el cliente <b>no tiene nada que funcione hasta el final</b>: necesita paciencia, y si al verlo no es lo que quería, el cambio sale caro.' : 'En el incremental cada 4 semanas hay un <b>entregable</b> que funciona (y cada incremento sigue las fases de la cascada). El cliente da <b>retroalimentación</b> pronto.'}</p>
      <div class="w-ctrl"><button type="button" class="btn neon peq" data-a="sig" ${sem >= T ? 'disabled' : ''}>+1 semana ▸</button><button type="button" class="btn peq" data-a="fin">⏭</button><button type="button" class="btn peq" data-a="r">↺</button></div>`;
  };
  host.addEventListener('click', ev => {
    const b = ev.target.closest('[data-m]'); if (b) { m = b.dataset.m; pintar(); return; }
    const a = ev.target.closest('[data-a]')?.dataset.a; if (a === 'sig') sem++; if (a === 'fin') sem = T; if (a === 'r') sem = 0; if (a) pintar();
  });
  pintar();
}

// ------------------------------------------------------------------ B6 · espiral
function espiral(host) {
  const Q = ['Planificación', 'Análisis de riesgo', 'Ingeniería', 'Evaluación'];
  const V = [
    ['Objetivo: ver si a los socios les sirve. Alternativas: web o app. Plazo: 2 semanas.', 'Riesgo: que el club no sepa lo que quiere → hacemos un prototipo.', 'Prototipo 1: pantallas sin funcionalidad.', 'El club lo prueba: «falta poder elegir la hora».'],
    ['Objetivo: reservas reales. Restricción: el servidor del club es antiguo.', 'Riesgo: rendimiento → probamos el algoritmo de huecos libres.', 'Prototipo 2: reservar y cancelar.', 'Lo usan 10 socios; piden pagar en la app.'],
    ['Objetivo: pagos. Alternativas: tarjeta o Bizum.', 'Riesgo: seguridad de los pagos → elegimos una pasarela conocida.', 'Versión 1: reservas + pagos.', 'Todo bien: se decide seguir.'],
    ['Objetivo: versión final y notificaciones.', 'Riesgo: plazo de la temporada → recortamos lo no esencial.', 'Versión final.', 'El club la acepta: fin del proyecto.'],
  ];
  let s = -1;
  const C = 150, rr = t => 16 + t * 7.6, pt = t => { const a = Math.PI + t * Math.PI / 2; return [C + rr(t) * Math.cos(a), C + rr(t) * Math.sin(a)]; };
  const camino = n => { let d = ''; for (let t = 0; t <= n; t += 0.05) { const [x, y] = pt(t); d += `${d ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`; } return d; };
  const pintar = () => {
    const q = s >= 0 ? s % 4 : -1, v = s >= 0 ? Math.floor(s / 4) : -1;
    const [dx, dy] = s >= 0 ? pt(s + 0.5) : pt(0);
    const POS = [[8, 22, 'start'], [292, 22, 'end'], [292, 288, 'end'], [8, 288, 'start']];
    host.innerHTML = `<div class="ed-esp"><svg viewBox="0 0 300 300" role="img" aria-label="Modelo en espiral">
      <line x1="150" y1="6" x2="150" y2="294" class="eje"/><line x1="6" y1="150" x2="294" y2="150" class="eje"/>
      ${Q.map((n, k) => `<rect class="cuad ${k === q ? 'on' : ''}" x="${k === 1 || k === 2 ? 150 : 0}" y="${k >= 2 ? 150 : 0}" width="150" height="150"/>`).join('')}
      ${Q.map((n, k) => `<text x="${POS[k][0]}" y="${POS[k][1]}" text-anchor="${POS[k][2]}" class="${k === q ? 'on' : ''}">${n}</text>`).join('')}
      <path d="${camino(16)}" class="esp-f"/>${s >= 0 ? `<path d="${camino(s + 0.5)}" class="esp-r"/>` : ''}
      <circle cx="${dx.toFixed(1)}" cy="${dy.toFixed(1)}" r="7" class="esp-p"/></svg>
      <div class="ed-esp-t">${s < 0 ? '<p>Pulsa «Siguiente tarea» para empezar la primera vuelta. Proyecto: la app de reservas de un club de pádel.</p>' : `<p class="eyebrow">Vuelta ${v + 1} de 4 · ${Q[q]}</p><p>${V[v][q]}</p>`}
        <ul class="peq">${V.map((x, k) => { const hecho = k < v || (k === v && q >= 2); return `<li class="${hecho ? '' : 'tenue'}">Vuelta ${k + 1}: ${hecho ? x[2] : '…'}</li>`; }).join('')}</ul></div></div>
      <div class="w-ctrl"><button type="button" class="btn neon peq" data-a="sig" ${s >= 15 ? 'disabled' : ''}>Siguiente tarea ▸</button><button type="button" class="btn peq" data-a="r">↺</button></div>
      <p class="tenue peq">Lo que distingue a la espiral: el <b>análisis de riesgo</b> en cada vuelta. Su pega: exige <b>mucha experiencia</b> evaluando riesgos.</p>`;
  };
  host.addEventListener('click', ev => { const a = ev.target.closest('[data-a]')?.dataset.a; if (a === 'sig') s = Math.min(15, s + 1); if (a === 'r') s = -1; if (a) pintar(); });
  pintar();
}

// ------------------------------------------------------------------ B7 · RUP
function rup(host) {
  const F = [
    ['Comienzo', 'inception', 'Viabilidad: objetivo, alcance, recursos, plan con hitos, finanzas, riesgos y criterios de éxito.', 'Hito: ¿continuamos con el proyecto?'],
    ['Elaboración', 'elaboration', 'Analizar el dominio, base de la arquitectura, plan del proyecto y eliminar los riesgos más importantes.', 'Hito: prototipo validado de la arquitectura.'],
    ['Construcción', 'construction', 'Desarrollo iterativo e incremental: en cada iteración se eligen casos de uso, se analizan, diseñan, implementan y prueban.', 'Hito: sistema integrado, manuales de usuario y descripción de la versión.'],
    ['Transición', 'transition', 'Poner el sistema en funcionamiento con los usuarios; ajustes y correcciones.', 'Empieza con una versión beta y acaba en producción.'],
  ];
  const W = [
    ['Modelado del negocio', 0, [3, 2, 1, 0], 'Entender los procesos de la empresa (casos de uso y objetos del negocio).'], ['Requisitos', 0, [2, 3, 1, 0], 'Funcionales (casos de uso) y no funcionales.'], ['Análisis y diseño', 0, [1, 3, 2, 0], 'Refinar requisitos y crear el modelo de diseño.'],
    ['Implementación', 0, [0, 1, 3, 1], 'Programar el sistema en componentes.'], ['Pruebas', 0, [0, 1, 3, 2], 'Casos de prueba, ejecutarlas y evaluar.'], ['Implantación', 0, [0, 0, 1, 3], 'Preparar, ajustar y entregar el producto.'],
    ['Gestión de la configuración', 1, [1, 1, 2, 2], 'Control de cambios sobre los productos intermedios.'], ['Gestión de proyecto', 1, [2, 2, 2, 2], 'Planificación, riesgos y seguimiento.'], ['Entorno', 1, [2, 2, 1, 1], 'Infraestructura para desarrollar.'],
  ];
  let f = -1, w = -1;
  const pintar = () => {
    const msg = f >= 0 ? `<b>${F[f][0]}</b> (<i>${F[f][1]}</i>): ${F[f][2]}<br><b>${F[f][3]}</b>` : w >= 0 ? `<b>${W[w][0]}</b> · flujo <b>${W[w][1] ? 'de apoyo' : 'de ingeniería'}</b>: ${W[w][3]}` : 'Pulsa una fase (columna) o un flujo de trabajo (fila). Cuanto más intensa la celda, más trabajo de ese flujo en esa fase.';
    host.innerHTML = `<div class="tabla-w"><table class="ed-rup"><thead><tr><th></th>${F.map((x, k) => `<th><button type="button" class="${k === f ? 'on' : ''}" data-f="${k}">${x[0]}</button></th>`).join('')}</tr></thead><tbody>
      ${W.map((x, k) => `${k === 6 ? '<tr class="sep"><td colspan="5">Flujos de apoyo</td></tr>' : ''}${k === 0 ? '<tr class="sep"><td colspan="5">Flujos de ingeniería</td></tr>' : ''}<tr class="${k === w ? 'on' : ''}"><th><button type="button" data-w="${k}">${x[0]}</button></th>${x[2].map((n, c) => `<td><i class="${c === f ? 'col' : ''}" style="--n:${n}"></i></td>`).join('')}</tr>`).join('')}
      </tbody></table></div>
      <p class="w-msg">${msg}</p>
      <p class="tenue peq">Las 4 fases forman un <b>ciclo</b> (una vuelta de la espiral); cada fase se divide en <b>iteraciones</b> y acaba en un <b>hito</b>. Las intensidades son orientativas.</p>`;
  };
  host.addEventListener('click', ev => {
    const a = ev.target.closest('[data-f]'), b = ev.target.closest('[data-w]');
    if (a) { f = Number(a.dataset.f); w = -1; pintar(); } else if (b) { w = Number(b.dataset.w); f = -1; pintar(); }
  });
  pintar();
}

// ------------------------------------------------------------------ B7 · manifiesto ágil
function manifiesto(host) {
  const P = [['Individuos e interacciones', 'Procesos y herramientas'], ['Software que funciona', 'Documentación exhaustiva'], ['Colaboración con el cliente', 'Negociación del contrato'], ['Responder al cambio', 'Seguir un plan']];
  let r = P.map(() => -1), orden = P.map(() => Math.random() < 0.5);
  const pintar = () => {
    const hechas = r.filter(x => x >= 0).length;
    host.innerHTML = `<div class="ed-manif">${P.map((p, i) => {
      const lados = orden[i] ? [1, 0] : [0, 1];
      return `<div class="ed-par ${r[i] === 0 ? 'bien' : r[i] === 1 ? 'mal' : ''}">${lados.map(l => `<button type="button" data-p="${i}" data-l="${l}" class="${r[i] >= 0 ? (l === 0 ? 'mas' : 'menos') : ''}">${p[l]}</button>`).join('<span>vs</span>')}</div>`;
    }).join('')}</div>
      <p class="w-msg ${hechas === 4 ? 'ok' : ''}">${hechas === 4 ? `${r.filter(x => x === 0).length} de 4 a la primera. <b>Firmado en 2001 por la Alianza Ágil (Kent Beck).</b> Ojo: lo de la derecha <b>también tiene valor</b>; solo se valora menos.` : 'Pulsa, en cada fila, lo que el manifiesto valora <b>más</b>.'}</p>
      <div class="w-ctrl"><button type="button" class="btn peq" data-a="r">↺ Barajar</button></div>`;
  };
  host.addEventListener('click', ev => {
    const b = ev.target.closest('[data-p]');
    if (b) { const i = Number(b.dataset.p); if (r[i] < 0) { r[i] = Number(b.dataset.l); pintar(); } return; }
    if (ev.target.closest('[data-a="r"]')) { r = P.map(() => -1); orden = P.map(() => Math.random() < 0.5); pintar(); }
  });
  pintar();
}

// ------------------------------------------------------------------ B7 · programación por parejas
function pareja(host) {
  const PASOS = [
    { q: 'A', l: 'public boolean validarCredenciales(String usuario, String clave) {', n: 'Vale. Piensa que esto lo llamará la pantalla de login: que devuelva false si algo falla.' },
    { q: 'A', l: '  String sql = "SELECT * FROM usuarios WHERE nombre=\'" + usuario + "\'";', n: '⚠ Así, alguien puede escribir <code>\' OR \'1\'=\'1</code> en el usuario: <b>inyección SQL</b>. Usa una consulta preparada con <code>?</code>.' },
    { q: 'A', l: '  PreparedStatement ps = con.prepareStatement("SELECT clave_hash FROM usuarios WHERE nombre = ?");', n: 'Mejor. Y no compares la clave en texto plano: en la base de datos solo debe estar su <b>hash</b>.' },
    { q: 'cambio', n: '🔄 <b>Cambian los roles</b>: ahora B escribe y A navega.' },
    { q: 'B', l: '  ps.setString(1, usuario);  ResultSet rs = ps.executeQuery();', n: 'Bien. ¿Y si el usuario no existe? Controla que <code>rs.next()</code> sea falso.' },
    { q: 'B', l: '  return rs.next() && BCrypt.checkpw(clave, rs.getString("clave_hash"));', n: '✔ Perfecto: si no existe devuelve false y la clave se compara con <b>bcrypt</b>. Antes de seguir, una <b>prueba unitaria</b> (en XP se diseña antes de codificar).' },
    { q: 'B', l: '}', n: '' },
  ];
  let p = 0;
  const pintar = () => {
    const hechos = PASOS.slice(0, p), cambio = hechos.some(x => x.q === 'cambio');
    const cond = cambio ? 'B' : 'A', nav = cambio ? 'A' : 'B', ult = PASOS[p - 1];
    host.innerHTML = `<div class="ed-par-roles"><div class="ed-rol"><b>🧑‍💻 ${cond}</b><span>Conductor (driver)</span><small>Escribe; se fija en la sintaxis, las APIs y lo inmediato</small></div>
      <div class="ed-rol nav"><b>🧭 ${nav}</b><span>Navegador (navigator)</span><small>Revisa; piensa en errores, arquitectura y buenas prácticas</small></div></div>
      <ol class="cod">${hechos.filter(x => x.l).map((x, k, arr) => `<li class="${k === arr.length - 1 ? 'on' : ''}"><code>${esc(x.l).replace(/ {2}/g, '&nbsp;&nbsp;')}</code></li>`).join('') || '<li><code>// (vacío)</code></li>'}</ol>
      <p class="w-msg">${ult ? (ult.q === 'cambio' ? ult.n : ult.n ? `<b>${ult.q === 'A' ? 'B' : 'A'} (navegador):</b> ${ult.n}` : 'Terminado. Ahora el código de la pareja se <b>integra</b> con el del resto del equipo.') : 'Una estación de trabajo, dos programadores. Pulsa «Siguiente».'}</p>
      <div class="w-ctrl"><button type="button" class="btn neon peq" data-a="sig" ${p >= PASOS.length ? 'disabled' : ''}>Siguiente ▸</button><button type="button" class="btn peq" data-a="r">↺</button></div>
      <p class="tenue peq">Beneficios: más <b>calidad</b>, se <b>comparte el conocimiento</b>, diseño más robusto y equipo más unido. Sobre todo en tareas complejas o críticas y para aprender.</p>`;
  };
  host.addEventListener('click', ev => { const a = ev.target.closest('[data-a]')?.dataset.a; if (a === 'sig') p++; if (a === 'r') p = 0; if (a) pintar(); });
  pintar();
}

// ------------------------------------------------------------------ B7 · Scrum
function scrum(host) {
  const DIAS = 10;
  const DAILY = [
    ['Preparé la base de datos de reservas.', 'Haré la pantalla de reservar.', 'Ninguno.'], ['Pantalla de reservar casi lista.', 'Terminarla y probarla.', 'No sé qué horario tiene el club en verano.'],
    ['Terminé la pantalla de reservar.', 'Empiezo la de cancelar.', 'Ninguno.'], ['Cancelar hecho.', 'Pruebas unitarias.', 'Una prueba falla con las 00:00.'], ['Arreglé el fallo de las 00:00.', 'Listado de mis reservas.', 'Ninguno.'],
    ['Listado hecho.', 'Ayudar a Marta con el diseño.', 'Ninguno.'], ['Diseño revisado.', 'Integración.', 'La integración tarda más de lo previsto.'], ['Integración casi terminada.', 'Acabarla.', 'Ninguno.'],
    ['Todo integrado.', 'Pruebas de validación.', 'Ninguno.'], ['Validación hecha.', 'Preparar la demo para la review.', 'Ninguno.'],
  ];
  let paso = 0; // 0 planning · 1..10 días · 11 review · 12 retrospectiva
  const pintar = () => {
    const etapas = [['Sprint planning', 0], ...Array.from({ length: DIAS }, (_, k) => [`Día ${k + 1}`, k + 1]), ['Sprint review', 11], ['Retrospectiva', 12]];
    let msg;
    if (paso === 0) msg = '<b>Sprint planning:</b> todo el equipo decide <b>qué tareas</b> entran en el sprint, cuál es el <b>objetivo</b> («poder reservar y cancelar pistas») y <b>cómo</b> se harán.';
    else if (paso <= DIAS) { const d = DAILY[paso - 1]; msg = `<b>Reunión diaria (≤ 15 min)</b> · día ${paso}<br>¿Qué hicimos ayer? <i>${d[0]}</i><br>¿Qué vamos a hacer hoy? <i>${d[1]}</i><br>¿Tenemos algún problema? <i>${d[2]}</i>`; }
    else if (paso === 11) msg = '<b>Sprint review:</b> se entrega y presenta al <b>cliente</b> lo construido. Lo valida y da retroalimentación: «queremos pagar desde la app» → nueva tarea.';
    else msg = '<b>Retrospectiva:</b> el equipo evalúa <b>cómo ha trabajado</b> y propone mejoras: «la integración la empezaremos antes». Después, el siguiente sprint.';
    host.innerHTML = `<div class="ed-sprint">${etapas.map(([t, k]) => `<span class="${k === paso ? 'on' : ''} ${k < paso ? 'hecho' : ''} ${k === 0 || k > DIAS ? 'reu' : ''}" title="${t}">${k === 0 ? 'P' : k === 11 ? 'R' : k === 12 ? 'Re' : k}</span>`).join('')}</div>
      <p class="peq tenue">Sprint de <b>2 semanas</b> (10 días laborables). Máximo permitido: <b>un mes</b>; aconsejable, 1 o 2 semanas.</p>
      <p class="w-msg">${msg}</p>
      <div class="w-ctrl"><button type="button" class="btn neon peq" data-a="sig" ${paso >= 12 ? 'disabled' : ''}>${paso === 0 ? 'Empezar el sprint ▸' : paso < DIAS ? 'Siguiente día ▸' : 'Siguiente ▸'}</button><button type="button" class="btn peq" data-a="r">↺</button></div>
      <p class="tenue peq">Pilares: <b>transparencia</b> (todos saben qué pasa), <b>inspección</b> (revisan el progreso) y <b>adaptación</b> (cambian si hace falta).</p>`;
  };
  host.addEventListener('click', ev => { const a = ev.target.closest('[data-a]')?.dataset.a; if (a === 'sig') paso = Math.min(12, paso + 1); if (a === 'r') paso = 0; if (a) pintar(); });
  pintar();
}

// ------------------------------------------------------------------ B8 · GCS
function gcs(host) {
  const EC0 = [['ERS (requisitos)', 3], ['Diagrama de clases', 2], ['Factura.java', 5], ['Manual de usuario', 1]];
  const PASOS = [
    ['Identificar', 'Llega una petición: «el IVA reducido ha cambiado». Se <b>identifica</b> el cambio y a qué elementos de configuración afecta: <b>Factura.java</b> y el <b>manual</b>.'],
    ['Controlar', 'Se <b>controla</b>: se evalúa el impacto, se aprueba y se decide quién lo hace y cuándo. Nadie toca el código «por su cuenta».'],
    ['Garantizar', 'Se <b>garantiza que se implementa bien</b>: se programa, se prueba y se revisa. Salen nuevas versiones de los EC afectados.'],
    ['Informar', 'Se <b>informa</b> a todos los afectados (equipo, probadores, cliente): hay una <b>nueva configuración</b>.'],
  ];
  let p = 0;
  const pintar = () => {
    const nueva = p >= 3, ec = EC0.map(([n, v], k) => [n, nueva && (k === 2 || k === 3) ? v + 1 : v, nueva && (k === 2 || k === 3)]);
    host.innerHTML = `<div class="ed-fases">${PASOS.map((x, k) => `<span class="ed-fase ${k === p - 1 ? 'on' : ''} ${k < p - 1 ? 'hecho' : ''}"><small>${k + 1}</small>${x[0]}</span>`).join('')}</div>
      <div class="ed-conf"><div class="ed-conf-t">Configuración <b>v${nueva ? '1.1' : '1.0'}</b> <span class="tenue peq">= elementos de configuración (EC) aprobados</span></div>
        ${ec.map(([n, v, cambia]) => `<div class="ed-ec ${cambia ? 'nuevo' : ''} ${p >= 1 && !nueva && (n.startsWith('Factura') || n.startsWith('Manual')) ? 'marcado' : ''}"><span>${n}</span><b>v${v}</b></div>`).join('')}</div>
      <p class="w-msg ${p === 4 ? 'ok' : ''}">${p ? PASOS[p - 1][1] : 'El software cambia durante y después del desarrollo. Pulsa «Siguiente» para gestionar un cambio.'}</p>
      <div class="w-ctrl"><button type="button" class="btn neon peq" data-a="sig" ${p >= 4 ? 'disabled' : ''}>Siguiente ▸</button><button type="button" class="btn peq" data-a="r">↺</button></div>
      <p class="tenue peq">Pressman lo llamaba <b>administración de la configuración</b> (actividad sombrilla). Es más de <b>gestión</b> que técnica y va <b>en paralelo</b> al desarrollo.</p>`;
  };
  host.addEventListener('click', ev => { const a = ev.target.closest('[data-a]')?.dataset.a; if (a === 'sig') p = Math.min(4, p + 1); if (a === 'r') p = 0; if (a) pintar(); });
  pintar();
}

