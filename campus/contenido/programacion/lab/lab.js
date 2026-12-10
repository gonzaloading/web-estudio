// JAVA//LAB · Programación interactiva dentro de Mi campus.
// Dos modos sobre el mismo contenido: "esencial" (lo que más cae) y "completo" (todo el temario en orden).
// El progreso se guarda en el progreso del campus (clave `lab` de gonzaloading-campus-v1), así se sincroniza como lo demás.
import { esc, md, ide, barajar } from './java.js';
import { montarWidget, WIDGETS } from './widgets.js';
import { montarReto, montarTerminal, RETOS, LIBRE } from './git.js';
import t1 from './temario/t1.js';
import t2 from './temario/t2.js';
import t3 from './temario/t3.js';
import t4 from './temario/t4.js';
import t5 from './temario/t5.js';

const MODULOS = [t1, t2, t3, t4, t5];
const LEC = {}, EJ = {}, TODAS = [];
const hash = s => { let h = 5381; for (const c of s) h = (h * 33 + c.codePointAt(0)) >>> 0; return h.toString(36); };
MODULOS.forEach(m => m.lecciones.forEach((l, i) => {
  l.mod = m; l.num = `${m.num}.${i + 1}`; LEC[l.id] = l; TODAS.push(l);
  l.ejercicios.forEach(e => { e.lec = l; e.uid = `${l.id}.${hash(e.tipo + (e.titulo || '') + (e.enunciado || '') + (e.code || ''))}`; EJ[e.uid] = e; });
  if (l.git) { l.reto = RETOS[l.git]; l.reto.id = l.git; }
}));

// ---------------------------------------------------------------- progreso (compartido con el campus)
const CLAVE = 'gonzaloading-campus-v1', VISTA = 'gonzaloading-vista', PREF = 'gonzaloading-lab';
const leerJSON = (k, d) => { try { return JSON.parse(localStorage.getItem(k) || 'null') ?? d; } catch { return d; } };
const pad = n => String(n).padStart(2, '0');
const hoy = () => { const d = new Date(); return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`; };
let lab = leerJSON(CLAVE, {}).lab || {};
function guardarLab(k, v) {
  // Se relee justo antes de escribir para no pisar nada del campus
  const s = leerJSON(CLAVE, {}) || {};
  s.v ??= 1; s.lab = { ...(s.lab || {}), [k]: v };
  s.dias ||= {}; const h = hoy(); s.dias[h] = (s.dias[h] || 0) + 1;
  localStorage.setItem(CLAVE, JSON.stringify(s)); lab = s.lab;
}
const estadoEj = e => lab['ej/' + e.uid]?.estado;
const retoHecho = l => !!lab['git/' + l.git];

const pref = leerJSON(PREF, {});
const modo = () => pref.modo || 'esencial';
const setModo = m => { pref.modo = m; localStorage.setItem(PREF, JSON.stringify(pref)); };
const leccionesModo = () => (modo() === 'completo' ? TODAS : TODAS.filter(l => l.esencial));
const ejerciciosModo = l => (modo() === 'completo' || !l.esencial ? l.ejercicios : l.ejercicios.filter(e => e.e));
const progLec = l => { const ej = ejerciciosModo(l); return { hechos: ej.filter(estadoEj).length, total: ej.length }; };

function xp() {
  let x = 0;
  for (const e of Object.values(EJ)) { const s = estadoEj(e); if (s === 'correcto') x += 10; else if (s === 'hecho') x += 5; }
  for (const l of TODAS) if (l.git && retoHecho(l)) x += 25;
  return x;
}
const NIVELES = ['Hola Mundo', 'Compilando…', 'Cero errores de sintaxis', 'Domador de bucles', 'Señor de los arrays', 'Rey de las matrices', 'Maestro de los Strings', 'Commit legendario', 'Listo para el examen'];
const nivel = x => { const n = Math.min(NIVELES.length - 1, Math.floor(x / 150)); return { n: n + 1, nombre: NIVELES[n], pct: Math.round(((x % 150) / 150) * 100) }; };

// Próximo examen de Programación guardado en el campus (Calendario); si no hay, el del 16/12/2026
function examen() {
  const ex = (leerJSON(CLAVE, {}).examenes || []).filter(e => e.asig === 'programacion' && e.fecha >= hoy()).sort((a, b) => a.fecha.localeCompare(b.fecha))[0];
  const f = ex ? new Date(`${ex.fecha}T${ex.hora || '08:00'}`) : new Date('2026-12-16T08:30');
  return f > new Date() ? { f, titulo: ex?.titulo || 'Examen de Programación' } : null;
}

// ---------------------------------------------------------------- utilidades de interfaz
const app = document.getElementById('app'), nav = document.getElementById('nav');
function toast(t) { const el = document.getElementById('toast'); el.textContent = t; el.classList.add('on'); clearTimeout(toast.t); toast.t = setTimeout(() => el.classList.remove('on'), 2400); }
const barra = p => `<div class="barra"><i style="width:${p}%"></i></div>`;
const estiloMod = m => `--mc:${m.color};--mcl:${m.colorClaro}`;
function pintarXP() {
  const x = xp(), nv = nivel(x);
  document.getElementById('xp').innerHTML = `<b>${x}</b> XP · <span title="${esc(nv.nombre)}">Nv ${nv.n}</span>`;
}
const CAJAS = { clave: '◆ Clave · lo que tienes que saber', trampa: '⚠ Trampa típica', truco: '✦ Truco', nota: 'ℹ Ojo', extra: '+ Ampliación · no viene en tus apuntes', ejemplo: '▸ Ejemplo' };
const TIPOS = { salida: 'Predice la salida', test: 'Test', escribe: 'Escribe la salida', hueco: 'Completa el código', ordenar: 'Ordena las líneas', bug: 'Caza el bug', reto: 'Reto IntelliJ' };

// ---------------------------------------------------------------- menú lateral
function pintarNav(actual) {
  nav.innerHTML = `<div class="nv-top"><a href="#/" class="${!actual ? 'on' : ''}">⌂ Inicio</a><a href="#/chuleta">🧾 Chuleta</a><a href="#/terminal">⎇ Terminal</a></div>
    ${MODULOS.map(m => {
      const ls = leccionesModo().filter(l => l.mod === m);
      if (!ls.length) return '';
      const t = ls.reduce((a, l) => { const p = progLec(l); return [a[0] + p.hechos, a[1] + p.total]; }, [0, 0]);
      return `<div class="nv-mod" style="${estiloMod(m)}"><div class="nv-mod-h"><i></i>T${m.num} · ${esc(m.corto)}<span>${t[1] ? Math.round((t[0] / t[1]) * 100) : 0}%</span></div>
        ${ls.map(l => { const p = progLec(l), ok = p.total && p.hechos === p.total; return `<a class="nv-l ${actual === l ? 'on' : ''}" href="#/l/${l.id}">
          <span class="nv-n">${l.num}</span><span class="nv-t">${esc(l.titulo)}</span>${l.git ? `<span class="nv-git ${retoHecho(l) ? 'ok' : ''}" title="Reto de commit">⎇</span>` : ''}
          <span class="nv-p ${ok ? 'ok' : ''}">${ok ? '✓' : `${p.hechos}/${p.total}`}</span></a>`; }).join('')}</div>`;
    }).join('')}`;
  document.querySelectorAll('.modo-sw button').forEach(b => b.classList.toggle('on', b.dataset.modo === modo()));
  pintarXP();
}

// ---------------------------------------------------------------- inicio
function vistaInicio() {
  const todos = Object.values(EJ), hechos = todos.filter(estadoEj), primera = todos.filter(e => estadoEj(e) === 'correcto').length;
  const commits = TODAS.filter(l => l.git && retoHecho(l)).length, x = xp(), nv = nivel(x);
  const resumenModo = m => {
    const ls = m === 'completo' ? TODAS : TODAS.filter(l => l.esencial);
    const ej = ls.flatMap(l => (m === 'completo' ? l.ejercicios : l.ejercicios.filter(e => e.e)));
    const sig = ls.find(l => (m === 'completo' ? l.ejercicios : l.ejercicios.filter(e => e.e)).some(e => !estadoEj(e)) || (l.git && !retoHecho(l))) || ls[0];
    return { ls, ej, min: ls.reduce((a, l) => a + l.min, 0), pct: ej.length ? Math.round((ej.filter(estadoEj).length / ej.length) * 100) : 0, sig };
  };
  const E = resumenModo('esencial'), T = resumenModo('completo');
  const fallos = todos.filter(e => estadoEj(e) === 'hecho');
  app.innerHTML = `<div class="wrap">
    <section class="hero">
      <div class="hero-term"><span class="p-arrow">➜</span> <span class="typed" data-typed="java JavaLab --repaso --sin-metodos"></span><span class="cursor"></span></div>
      <h1>Programación en Java,<br><span class="grad">en modo interactivo.</span></h1>
      <p class="lead">La teoría de tu aula virtual (todo menos Métodos), visualizadores paso a paso, <b>${todos.length} ejercicios</b> con pistas que destapas si te atascas y <b>10 retos de git commit</b>.</p>
      <div class="cuenta-w"></div>
    </section>
    <div class="stats">
      <div class="stat"><span>Nivel ${nv.n}</span><b>${x} XP</b><small>${esc(nv.nombre)}</small>${barra(nv.pct)}</div>
      <div class="stat"><span>Ejercicios</span><b>${hechos.length}<small>/${todos.length}</small></b><small>completados</small></div>
      <div class="stat"><span>A la primera</span><b>${hechos.length ? Math.round((primera / hechos.length) * 100) : 0}%</b><small>${primera} sin fallar</small></div>
      <div class="stat"><span>Commits</span><b>${commits}<small>/10</small></b><small>retos de git</small></div>
    </div>
    <h2 class="sec-h">Elige cómo repasar</h2>
    <div class="modos">
      ${[['esencial', '⚡', 'Lo esencial', 'Lo que más cae: el resumen de cada lección, la teoría clave y los ejercicios tipo examen (★ = basado en los que corrigió el profe).', E],
        ['completo', '📚', 'Temario en orden', 'Desde el principio: toda la teoría del aula virtual en orden, con todos los ejercicios después de cada tema.', T]].map(([k, ico, t, d, R]) => `
        <a class="modo-c ${modo() === k ? 'on' : ''}" data-set-modo="${k}" href="#/l/${R.sig.id}">
          <span class="modo-ico">${ico}</span><h3>${t}</h3><p>${d}</p>
          <div class="modo-meta"><span>${R.ls.length} lecciones</span><span>${R.ej.length} ejercicios</span><span>~${Math.round(R.min / 60 * 10) / 10} h</span></div>
          ${barra(R.pct)}<span class="btn ${modo() === k ? 'neon' : ''}">${R.pct ? 'Continuar' : 'Empezar'}: ${R.sig.num} ${esc(R.sig.titulo)} →</span></a>`).join('')}
    </div>
    <h2 class="sec-h">Módulos</h2>
    <div class="mods">${MODULOS.map(m => {
      const ej = m.lecciones.flatMap(l => ejerciciosModo(l)), h = ej.filter(estadoEj).length, p = ej.length ? Math.round((h / ej.length) * 100) : 0;
      const l0 = leccionesModo().find(l => l.mod === m) || m.lecciones[0];
      return `<a class="mod-c" style="${estiloMod(m)}" href="#/l/${l0.id}"><span class="mod-n">T${m.num}</span><h3>${esc(m.titulo)}</h3>
        <p class="tenue peq">${esc(m.desc)}</p><div class="mod-f">${barra(p)}<span>${h}/${ej.length}</span></div></a>`;
    }).join('')}</div>
    ${fallos.length ? `<h2 class="sec-h">Te costaron · vuelve a intentarlo</h2><div class="repaso-l">${fallos.slice(0, 12).map(e => `<a href="#/l/${e.lec.id}/${e.uid}"><span class="nv-n">${e.lec.num}</span>${esc(TIPOS[e.tipo])}: ${esc(e.titulo || (e.enunciado || '').replace(/[`*]/g, '').slice(0, 70))}</a>`).join('')}</div>` : ''}
    <div class="home-links"><a class="btn" href="#/chuleta">🧾 Chuleta de todo el temario</a><a class="btn" href="#/terminal">⎇ Terminal Git libre</a><a class="btn" href="../../../#/asignatura/programacion">← Volver a Mi campus</a></div>
  </div>`;
  teclear(app.querySelector('.typed'));
  cuentaAtras();
}

function teclear(el) {
  if (!el) return;
  const t = el.dataset.typed;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) { el.textContent = t; return; }
  let i = 0; const go = () => { if (!el.isConnected) return; el.textContent = t.slice(0, ++i); if (i < t.length) setTimeout(go, 38 + Math.random() * 50); }; go();
}
let reloj;
function cuentaAtras() {
  clearInterval(reloj);
  const pintar = () => {
    const w = app.querySelector('.cuenta-w'); if (!w) return clearInterval(reloj);
    const ex = examen(); if (!ex) { w.innerHTML = ''; return; }
    const ms = ex.f - new Date(), d = Math.floor(ms / 864e5), h = Math.floor((ms % 864e5) / 36e5), m = Math.floor((ms % 36e5) / 6e4);
    w.innerHTML = `<div class="cuenta-t">${esc(ex.titulo)} · ${ex.f.toLocaleDateString('es-ES', { weekday: 'long', day: 'numeric', month: 'long' })}, ${ex.f.toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' })}</div>
      <div class="cuenta"><div>${d}<small>días</small></div><div>${pad(h)}<small>horas</small></div><div>${pad(m)}<small>min</small></div></div>`;
  };
  pintar(); reloj = setInterval(pintar, 30000);
}

// ---------------------------------------------------------------- lección
function htmlBloque(b, i) {
  if (b.p) return `<p>${md(b.p)}</p>`;
  if (b.h) return `<h3>${md(b.h)}</h3>`;
  if (b.ul) return `<ul>${b.ul.map(x => `<li>${md(x)}</li>`).join('')}</ul>`;
  if (b.code) return ide(b.code, { titulo: b.titulo, salida: b.out });
  if (b.sh) return `<div class="sh"><div class="term-bar"><i></i><i></i><i></i><span>${esc(b.titulo || 'Terminal')}</span></div><pre>${esc(b.sh)}</pre><button type="button" class="ide-copy" data-copiar="${esc(b.sh)}">copiar</button></div>`;
  if (b.tabla) return `<div class="tabla-w"><table class="tabla"><thead><tr>${b.tabla[0].map(h => `<th>${md(h)}</th>`).join('')}</tr></thead>
    <tbody>${b.tabla.slice(1).map(f => `<tr>${f.map(c => `<td>${md(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  if (b.caja) return `<div class="caja ${b.caja}"><span class="caja-t">${CAJAS[b.caja]}</span>${md(b.t)}</div>`;
  if (b.widget) return `<div class="widget" data-w="${i}"><div class="w-h"><span class="w-tag">▶ Interactivo</span><b>${esc(b.titulo || WIDGETS[b.widget][0])}</b><span class="w-sub">${esc(WIDGETS[b.widget][1])}</span></div><div class="w-b"></div></div>`;
  return '';
}
const tldr = (l, t) => `<div class="tldr"><h4>${t}</h4><ul>${l.resumen.map(x => `<li>${md(x)}</li>`).join('')}</ul></div>`;

function vistaLeccion(id, foco) {
  const l = LEC[id];
  if (!l) { location.hash = '#/'; return; }
  const m = l.mod, lista = leccionesModo(), idx = lista.indexOf(l);
  const prev = idx >= 0 ? lista[idx - 1] : null, next = idx >= 0 ? lista[idx + 1] : lista.find(x => TODAS.indexOf(x) > TODAS.indexOf(l));
  const ejs = ejerciciosModo(l), bloques = l.teoria.filter(b => modo() === 'completo' || !b.completo);
  const p = progLec(l), esen = modo() === 'esencial';
  app.innerHTML = `<div class="wrap" style="${estiloMod(m)}">
    <div class="crumb"><a href="#/">JAVA//LAB</a> / T${m.num} · ${esc(m.corto)} / ${l.num}</div>
    ${idx < 0 ? `<div class="aviso">Esta lección es del <b>temario completo</b> (no está en Lo esencial). <button type="button" class="btn peq" data-set-modo="completo">Cambiar a Temario</button></div>` : ''}
    <div class="eyebrow">// T${m.num} · ${esc(m.titulo)}</div>
    <h1>${l.num} · ${esc(l.titulo)}</h1>
    <div class="chips">${l.esencial ? '<span class="chip ess">⚡ Esencial</span>' : '<span class="chip">📚 Temario completo</span>'}
      <span class="chip">⏱ ${l.min} min</span><span class="chip">🧩 ${ejs.length} ejercicios</span>${l.git ? `<span class="chip git">⎇ Reto commit ${l.reto.n}/10</span>` : ''}</div>
    ${esen ? tldr(l, '⚡ TL;DR · lo que tienes que saber') : ''}
    <section class="teo">${bloques.map((b, i) => htmlBloque(b, i)).join('')}</section>
    ${esen ? '' : tldr(l, '▤ Resumen de la lección')}
    <h2 class="sec-h" id="ejercicios"><span>▶ Ejercicios</span><span class="sec-p">${p.hechos}/${p.total}</span></h2>
    <p class="tenue peq">Hazlos en orden. Las pistas están <b>bloqueadas</b>: destápalas solo si te atascas. ${ejs.some(e => e.tipo === 'reto') ? 'Los <b>Retos IntelliJ</b> se programan en tu proyecto (crea la clase en su carpeta).' : ''}</p>
    ${ejs.map((e, i) => htmlEj(e, i + 1)).join('')}
    ${l.git ? '<div class="reto-host"></div>' : ''}
    <nav class="pie">${prev ? `<a class="btn" href="#/l/${prev.id}">← ${prev.num} ${esc(prev.titulo)}</a>` : '<span></span>'}
      ${next ? `<a class="btn neon" href="#/l/${next.id}">${next.num} ${esc(next.titulo)} →</a>` : '<a class="btn neon" href="#/">🏁 Fin del recorrido · Inicio</a>'}</nav>
  </div>`;
  app.querySelectorAll('.widget').forEach(w => montarWidget(w.querySelector('.w-b'), bloques[w.dataset.w]));
  app.querySelectorAll('.ej').forEach(n => montarEj(n, EJ[n.dataset.ej]));
  if (l.git) {
    montarReto(app.querySelector('.reto-host'), l.reto, {
      hecho: retoHecho(l),
      onHecho: () => { if (!retoHecho(l)) { guardarLab('git/' + l.git, hoy()); pop(app.querySelector('.reto-host'), '+25 XP'); toast(`⎇ Reto de commit ${l.reto.n}/10 superado`); pintarNav(l); } },
    });
  }
  if (foco) setTimeout(() => document.getElementById('ej-' + foco)?.scrollIntoView({ behavior: 'smooth', block: 'center' }), 60);
  else window.scrollTo(0, 0);
}

// ---------------------------------------------------------------- ejercicios
function htmlEj(e, n) {
  const est = estadoEj(e), niv = e.nivel || 1;
  let cuerpo = '';
  const codigo = e.code ? ide(e.code, { titulo: e.archivo || 'Main.java', huecos: e.tipo === 'hueco', clic: e.tipo === 'bug' }) : '';
  const entrada = e.entrada ? `<div class="entrada">⌨ El usuario escribe: ${e.entrada.split('\n').filter(Boolean).map(x => `<kbd>${esc(x)}</kbd>`).join(' <span class="tenue">⏎</span> ')} <span class="tenue">⏎</span></div>` : '';
  const botones = (ver = true) => `<div class="acc"><button type="button" class="btn neon peq" data-a="comprobar">Comprobar ▸</button>${ver ? '<button type="button" class="btn peq" data-a="ver" hidden>Ver respuesta</button>' : ''}</div>`;
  if (e.tipo === 'salida' || e.tipo === 'test') {
    cuerpo = `${codigo}${entrada}<div class="ops">${barajar(e.opciones.map((o, i) => [o, i])).map(([o, i], k) => `<button type="button" class="op" data-op="${i}">
      <span class="op-l">${'ABCD'[k]}</span>${e.tipo === 'salida' ? `<pre>${esc(o)}</pre>` : `<span>${md(o)}</span>`}</button>`).join('')}</div>`;
  } else if (e.tipo === 'escribe') {
    cuerpo = `${codigo}${entrada}<div class="esc-in"><input class="in" data-in placeholder="${esc(e.placeholder || 'Escribe exactamente lo que se imprime')}" spellcheck="false" autocomplete="off">${botones()}</div>`;
  } else if (e.tipo === 'hueco') {
    cuerpo = `${codigo}${botones()}`;
  } else if (e.tipo === 'bug') {
    cuerpo = `<p class="tenue peq">👆 Pulsa la línea donde está el error.</p>${codigo}`;
  } else if (e.tipo === 'ordenar') {
    const ls = barajar([...e.lineas, ...(e.distractores || [])].map((t, i) => [t.trim(), i]));
    cuerpo = `<div class="ord"><div class="ord-col pool"><h5>Líneas disponibles</h5>${ls.map(([t, i]) => `<button type="button" class="ord-l" data-i="${i}">${esc(t)}</button>`).join('')}</div>
      <div class="ord-col sol"><h5>Tu programa</h5><div class="sol-l"></div><span class="tenue peq vacio-sol">Pulsa las líneas en el orden correcto.</span></div></div>
      ${e.distractores ? `<p class="tenue peq">⚠ Sobra${e.distractores.length > 1 ? 'n' : ''} ${e.distractores.length} línea${e.distractores.length > 1 ? 's' : ''} trampa.</p>` : ''}
      <div class="acc"><button type="button" class="btn neon peq" data-a="comprobar">Comprobar ▸</button><button type="button" class="btn peq" data-a="vaciar">Vaciar</button><button type="button" class="btn peq" data-a="ver" hidden>Ver solución</button></div><div class="ord-ok"></div>`;
  } else if (e.tipo === 'reto') {
    cuerpo = `${e.ejemplos ? `<div class="ejemplos"><div class="mini-h">Ejemplos de ejecución</div>${e.ejemplos.map(x => `<pre>${esc(x)}</pre>`).join('')}</div>` : ''}
      ${e.clase ? `<p class="tenue peq">📁 Sugerencia: crea <code>${esc(e.clase)}</code> en tu proyecto.</p>` : ''}
      <div class="acc"><button type="button" class="btn neon peq" data-a="resuelto">✓ Lo he resuelto</button><button type="button" class="btn peq" data-a="sol">👁 Ver solución</button>
      <button type="button" class="btn peq" data-a="claude">📋 Copiar para Claude Code</button></div><div class="sol" hidden>${ide(e.solucion, { titulo: (e.clase || 'Main.java').split('/').pop() })}</div>`;
  }
  const pistas = [].concat(e.pista || []);
  return `<article class="ej ${est ? 'resuelto' : ''}" id="ej-${e.uid}" data-ej="${e.uid}">
    <header class="ej-h"><span class="ej-num">#${pad(n)}</span><span class="ej-tipo t-${e.tipo}">${TIPOS[e.tipo]}</span>
      <span class="nivel" title="Dificultad ${niv}/3">${'●'.repeat(niv)}${'○'.repeat(3 - niv)}</span>
      ${e.prof ? '<span class="prof" title="Basado en un ejercicio que el profe corrigió en GitHub">★ tipo examen</span>' : ''}
      ${modo() === 'completo' && e.e && e.lec.esencial ? '<span class="ess" title="También está en Lo esencial">⚡</span>' : ''}
      <span class="ej-est">${est === 'correcto' ? '<span class="pass">PASS ✓</span>' : est === 'hecho' ? '<span class="retry">HECHO</span>' : ''}</span></header>
    <div class="ej-b">
      ${e.titulo ? `<h4>${esc(e.titulo)}</h4>` : ''}${e.enunciado ? `<div class="enun">${md(e.enunciado)}</div>` : ''}
      ${cuerpo}<div class="fb" aria-live="polite"></div>
      ${pistas.length ? `<div class="pistas">${pistas.map((p, i) => `<div class="pista" data-n="${i + 1}" role="button" tabindex="0"><span class="pt">${md(p)}</span></div>`).join('')}</div>` : ''}
      ${e.explicacion ? `<div class="expl" hidden><b>¿Por qué?</b> ${md(e.explicacion)}</div>` : ''}
    </div></article>`;
}

const norm = s => String(s).trim().replace(/\s+/g, ' ');
const sinEsp = s => String(s).replace(/\s+/g, '');

function montarEj(n, e) {
  let fallos = 0, cerrado = false, vioSol = false;
  const fb = (t, ok) => { const f = n.querySelector('.fb'); f.className = `fb ${ok ? 'ok' : 'ko'}`; f.innerHTML = t; };
  const expl = () => { const x = n.querySelector('.expl'); if (x) x.hidden = false; };
  const resolver = (primera, txt) => {
    if (cerrado) return; cerrado = true;
    const antes = estadoEj(e), nuevo = primera ? 'correcto' : 'hecho';
    if (antes !== 'correcto') guardarLab('ej/' + e.uid, { estado: antes === 'hecho' && !primera ? 'hecho' : nuevo, fecha: hoy() });
    n.classList.add('resuelto');
    n.querySelector('.ej-est').innerHTML = primera ? '<span class="pass">PASS ✓</span>' : '<span class="retry">HECHO</span>';
    fb(txt || (primera ? '✔ PASS · ¡a la primera!' : '✔ Correcto. Repásalo otro día: te costó.'), true);
    expl();
    if (!antes) pop(n, primera ? '+10 XP' : '+5 XP');
    pintarNav(e.lec);
    const p = progLec(e.lec);
    if (!antes && p.total && p.hechos === p.total) toast(`🎉 Lección ${e.lec.num} completada`);
    const sp = app.querySelector('.sec-p'); if (sp) sp.textContent = `${p.hechos}/${p.total}`;
  };
  const fallo = t => { fallos++; fb(t, false); n.querySelector('[data-a="ver"]')?.removeAttribute('hidden'); };

  n.addEventListener('click', ev => {
    const pista = ev.target.closest('.pista');
    if (pista && !pista.classList.contains('abierta')) {
      const ant = pista.previousElementSibling;
      if (ant && !ant.classList.contains('abierta')) { toast('Destapa antes la pista anterior'); return; }
      pista.classList.add('abierta'); return;
    }
    const op = ev.target.closest('.op');
    if (op && !cerrado) {
      if (Number(op.dataset.op) === e.ok) {
        op.classList.add('bien'); n.querySelectorAll('.op').forEach(o => { o.disabled = true; });
        resolver(fallos === 0);
      } else { op.classList.remove('mal'); void op.offsetWidth; op.classList.add('mal'); op.disabled = true; fallo('✗ FAIL · Esa no es. Prueba otra vez.'); }
      return;
    }
    const ln = ev.target.closest('.ln.clic');
    if (ln && e.tipo === 'bug' && !cerrado) {
      const nl = Number(ln.dataset.l) + 1, buenas = [].concat(e.linea);
      if (buenas.includes(nl)) { ln.classList.add('bien'); resolver(fallos === 0, `✔ ¡Bug cazado en la línea ${nl}!`); }
      else { ln.classList.add('mal'); fallo(`✗ La línea ${nl} está bien. Sigue buscando.`); }
      return;
    }
    const ol = ev.target.closest('.ord-l');
    if (ol && !cerrado) {
      const destino = ol.closest('.pool') ? n.querySelector('.sol-l') : n.querySelector('.pool');
      destino.appendChild(ol);
      n.querySelector('.vacio-sol').hidden = n.querySelectorAll('.sol-l .ord-l').length > 0;
      return;
    }
    const a = ev.target.closest('[data-a]')?.dataset.a;
    if (!a) return;
    if (a === 'comprobar' && !cerrado) comprobar();
    else if (a === 'ver') verRespuesta();
    else if (a === 'vaciar') { n.querySelectorAll('.sol-l .ord-l').forEach(x => n.querySelector('.pool').appendChild(x)); n.querySelector('.vacio-sol').hidden = false; }
    else if (a === 'sol') {
      const s = n.querySelector('.sol');
      if (s.hidden && !vioSol && !confirm('¿Seguro? Intenta resolverlo antes en IntelliJ: la solución no se olvida igual de rápido si la has peleado.')) return;
      s.hidden = !s.hidden; vioSol = true; ev.target.textContent = s.hidden ? '👁 Ver solución' : '🙈 Ocultar solución';
    } else if (a === 'resuelto') resolver(!vioSol, vioSol ? '✔ Hecho (con la solución delante: vuelve a hacerlo mañana sin mirar).' : '✔ ¡Reto superado! Si quieres que lo revise, usa «Copiar para Claude Code».');
    else if (a === 'claude') {
      const txt = `Corrige mi ejercicio de Programación (Java, DAM1, sin métodos propios). Dime si es correcto, dame una pista en vez de la solución si falla, sugiere mejoras y ponle nota.\n\nEjercicio: ${e.titulo}\n${(e.enunciado || '').replace(/[`*]/g, '')}\n${e.ejemplos ? '\nEjemplos:\n' + e.ejemplos.join('\n\n') + '\n' : ''}\nMi solución está en ~/IdeaProjects/Programacion${e.clase ? '/src/' + e.clase : ''} (o la pego aquí):\n`;
      navigator.clipboard?.writeText(txt).then(() => toast('📋 Copiado: pégalo en Claude Code'), () => toast('No se pudo copiar'));
    }
  });
  n.addEventListener('keydown', ev => {
    if (ev.key === 'Enter' && ev.target.matches('[data-in], .hueco')) { ev.preventDefault(); if (!cerrado) comprobar(); }
    if ((ev.key === 'Enter' || ev.key === ' ') && ev.target.matches('.pista')) { ev.preventDefault(); ev.target.click(); }
  });

  function comprobar() {
    if (e.tipo === 'escribe') {
      const v = n.querySelector('[data-in]').value;
      if (!v.trim()) return fb('Escribe algo primero.', false);
      const ok = [].concat(e.respuesta).some(r => (e.mayus === false ? norm(r).toLowerCase() === norm(v).toLowerCase() : norm(r) === norm(v)));
      ok ? resolver(fallos === 0) : fallo('✗ FAIL · No es eso. Fíjate en los espacios y en cada operación.');
    } else if (e.tipo === 'hueco') {
      const ins = [...n.querySelectorAll('.hueco')];
      if (ins.some(i => !i.value.trim())) return fb('Rellena todos los huecos.', false);
      let todo = true;
      ins.forEach((i, k) => { const ok = [].concat(e.huecos[k]).some(r => sinEsp(r) === sinEsp(i.value)); i.classList.toggle('bien', ok); i.classList.toggle('mal', !ok); todo = todo && ok; });
      todo ? (ins.forEach(i => { i.readOnly = true; }), resolver(fallos === 0)) : fallo('✗ Hay huecos en rojo. Corrígelos.');
    } else if (e.tipo === 'ordenar') {
      const sol = [...n.querySelectorAll('.sol-l .ord-l')].map(x => x.textContent);
      const ok = e.lineas.map(x => x.trim());
      if (sol.length === ok.length && sol.every((t, i) => t === ok[i])) {
        n.querySelector('.ord').classList.add('hecho');
        n.querySelector('.ord-ok').innerHTML = ide(e.lineas.join('\n'), { titulo: e.archivo, salida: e.salida });
        resolver(fallos === 0);
      } else {
        const k = sol.findIndex((t, i) => t !== ok[i]);
        n.querySelectorAll('.sol-l .ord-l').forEach((x, i) => x.classList.toggle('mal', i === k));
        fallo(sol.length < ok.length && k < 0 ? `✗ Faltan líneas: van ${ok.length}.` : `✗ La línea ${k + 1} no va ahí.`);
      }
    }
  }
  function verRespuesta() {
    if (e.tipo === 'escribe') { n.querySelector('[data-in]').value = [].concat(e.respuesta)[0]; resolver(false, `Respuesta: <code>${esc([].concat(e.respuesta)[0])}</code>`); }
    else if (e.tipo === 'hueco') { n.querySelectorAll('.hueco').forEach((i, k) => { i.value = [].concat(e.huecos[k])[0]; i.classList.add('bien'); i.classList.remove('mal'); i.readOnly = true; }); resolver(false, 'Esta es la respuesta.'); }
    else if (e.tipo === 'ordenar') { n.querySelector('.ord-ok').innerHTML = ide(e.lineas.join('\n'), { titulo: e.archivo, salida: e.salida }); resolver(false, 'Este es el orden correcto.'); }
  }
}

function pop(host, t) {
  const r = host.getBoundingClientRect(), el = document.createElement('div');
  el.className = 'xp-pop'; el.textContent = t;
  el.style.left = `${r.right - 90}px`; el.style.top = `${r.top + 10}px`;
  document.body.appendChild(el); setTimeout(() => el.remove(), 1300);
}

// ---------------------------------------------------------------- chuleta y terminal
function vistaChuleta() {
  app.innerHTML = `<div class="wrap chuleta"><div class="crumb"><a href="#/">JAVA//LAB</a> / Chuleta</div>
    <div class="eyebrow">// Repaso exprés</div><h1>Chuleta de todo el temario</h1>
    <p class="tenue">Los resúmenes de todas las lecciones, en orden. ⚡ = está en Lo esencial. <button type="button" class="btn peq" onclick="print()">🖨 Imprimir</button></p>
    ${MODULOS.map(m => `<section class="ch-mod" style="${estiloMod(m)}"><h2><span class="mod-n">T${m.num}</span> ${esc(m.titulo)}</h2>
      <div class="ch-grid">${m.lecciones.map(l => `<div class="ch-l"><h4><a href="#/l/${l.id}">${l.num} ${esc(l.titulo)}</a> ${l.esencial ? '⚡' : ''}</h4><ul>${l.resumen.map(x => `<li>${md(x)}</li>`).join('')}</ul></div>`).join('')}</div></section>`).join('')}
  </div>`;
  window.scrollTo(0, 0);
}
function vistaTerminal() {
  app.innerHTML = `<div class="wrap"><div class="crumb"><a href="#/">JAVA//LAB</a> / Terminal</div>
    <div class="eyebrow">// Sandbox</div><h1>Terminal Git libre</h1>
    <p>Un proyecto de mentira con un commit, un archivo modificado y otro nuevo. Practica lo que quieras: aquí no puedes romper nada. Recarga la página para empezar de cero.</p>
    <div class="term-libre"></div>
    <div class="tabla-w"><table class="tabla"><thead><tr><th>Para…</th><th>Comando</th></tr></thead><tbody>
      ${[['Ver el estado', '`git status`'], ['Preparar un archivo / todo', '`git add archivo` · `git add .` · `git add -A`'], ['Sacar del stage', '`git reset archivo`'], ['Confirmar', '`git commit -m "mensaje"`'],
        ['Ver la historia', '`git log --oneline`'], ['Conectar con GitHub', '`git remote add origin URL`'], ['Subir', '`git push origin main`'], ['Moverte / listar', '`cd carpeta` · `cd ..` · `ls -la`'], ['Crear', '`mkdir carpeta` · `touch archivo`'], ['Escribir en un archivo', '`echo "hola" > a.txt` (sobrescribe) · `>>` (añade)']]
        .map(([a, b]) => `<tr><td>${a}</td><td>${md(b)}</td></tr>`).join('')}</tbody></table></div></div>`;
  montarTerminal(app.querySelector('.term-libre'), LIBRE);
  window.scrollTo(0, 0);
}

// ---------------------------------------------------------------- router y barra superior
function render() {
  const [, a, b, c] = (location.hash.slice(1) || '/').split('/');
  document.body.classList.remove('nav-abierto');
  if (a === 'l') { vistaLeccion(b, c); pintarNav(LEC[b]); document.title = `${LEC[b]?.num ?? ''} ${LEC[b]?.titulo ?? ''} · JAVA//LAB`; return; }
  if (a === 'chuleta') vistaChuleta();
  else if (a === 'terminal') vistaTerminal();
  else vistaInicio();
  pintarNav(null);
  document.title = 'JAVA//LAB · Programación · Mi campus';
}

addEventListener('hashchange', render);
document.addEventListener('click', ev => {
  const m = ev.target.closest('[data-modo], [data-set-modo]');
  if (m) {
    const nuevo = m.dataset.modo || m.dataset.setModo;
    const cambia = nuevo !== modo(); setModo(nuevo);
    if (m.dataset.modo || (m.tagName === 'BUTTON')) { render(); if (cambia) toast(nuevo === 'esencial' ? '⚡ Modo Lo esencial' : '📚 Modo Temario en orden'); }
    return;
  }
  const cp = ev.target.closest('[data-copiar]');
  if (cp) { navigator.clipboard?.writeText(cp.dataset.copiar).then(() => { const t = cp.textContent; cp.textContent = '¡copiado!'; setTimeout(() => { cp.textContent = t; }, 1300); }); return; }
  if (ev.target.closest('#menu')) document.body.classList.toggle('nav-abierto');
  else if (!ev.target.closest('#nav')) document.body.classList.remove('nav-abierto');
  if (ev.target.closest('#tema')) {
    const v = leerJSON(VISTA, {}) || {}, nuevo = document.documentElement.dataset.tema === 'oscuro' ? 'claro' : 'oscuro';
    v.tema = nuevo; localStorage.setItem(VISTA, JSON.stringify(v)); document.documentElement.dataset.tema = nuevo;
  }
});
addEventListener('storage', ev => { if (ev.key === CLAVE) { lab = leerJSON(CLAVE, {}).lab || {}; pintarXP(); } });
render();
