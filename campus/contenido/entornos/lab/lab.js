// DEV//LAB · Entornos de desarrollo interactivo dentro de Mi campus.
// Examen del 1.er trimestre: Tema 1 «Desarrollo de software» hasta el apartado 11 (pág. 35) + 1 diagrama de flujo.
// Mismo motor y diseño que SYS//LAB (Sistemas). Dos modos sobre el mismo contenido: "esencial" (lo que más cae)
// y "completo" (todo el tema en orden). Después de cada bloque, minijuegos.
// El progreso va en el progreso del campus (clave `lab`, con el prefijo `ed/`), así se sincroniza como lo demás.
import { esc, md, barajar } from '../../programacion/lab/java.js';
import { montarWidget, WIDGETS } from './widgets.js';
import { montarJuego } from './juegos.js';
import { BANCO } from './banco.js';
import { DIAGRAMAS, RUBRICA } from './diagramas.js';
import b1 from './temario/b1.js';
import b2 from './temario/b2.js';
import b3 from './temario/b3.js';
import b4 from './temario/b4.js';
import b5 from './temario/b5.js';
import b6 from './temario/b6.js';
import b7 from './temario/b7.js';
import b8 from './temario/b8.js';
import b9 from './temario/b9.js';

const MODULOS = [b1, b2, b3, b4, b5, b6, b7, b8, b9];
const LEC = {}, EJ = {}, JUEGO = {}, TODAS = [];
const hash = s => { let h = 5381; for (const c of s) h = (h * 33 + c.codePointAt(0)) >>> 0; return h.toString(36); };
MODULOS.forEach(m => {
  m.lecciones.forEach((l, i) => {
    l.mod = m; l.num = `${m.num}.${i + 1}`; LEC[l.id] = l; TODAS.push(l);
    l.ejercicios.forEach(e => { e.lec = l; e.uid = `${l.id}.${hash(e.tipo + (e.enunciado || '') + JSON.stringify(e.opciones || e.items || e.lineas || ''))}`; EJ[e.uid] = e; });
  });
  (m.juegos || []).forEach(j => { j.mod = m; JUEGO[j.id] = j; });
});

// ---------------------------------------------------------------- progreso (compartido con el campus)
const CLAVE = 'gonzaloading-campus-v1', VISTA = 'gonzaloading-vista', PREF = 'gonzaloading-devlab';
const leerJSON = (k, d) => { try { return JSON.parse(localStorage.getItem(k) || 'null') ?? d; } catch { return d; } };
const escribirJSON = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* sin almacenamiento: se juega igual */ } };
const pad = n => String(n).padStart(2, '0');
const hoy = () => { const d = new Date(); return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`; };
let lab = leerJSON(CLAVE, {}).lab || {};
function guardarLab(k, v) {
  // Se relee justo antes de escribir para no pisar nada del campus
  const s = leerJSON(CLAVE, {}) || {};
  s.v ??= 1; s.lab = { ...(s.lab || {}), ['ed/' + k]: v };
  s.dias ||= {}; const h = hoy(); s.dias[h] = (s.dias[h] || 0) + 1;
  escribirJSON(CLAVE, s); lab = s.lab;
}
const estadoEj = e => lab['ed/ej/' + e.uid]?.estado;
const juegoDe = j => lab['ed/juego/' + j.id];

const pref = leerJSON(PREF, {});
const modo = () => pref.modo || 'esencial';
const setModo = m => { pref.modo = m; escribirJSON(PREF, pref); };
const leccionesModo = () => (modo() === 'completo' ? TODAS : TODAS.filter(l => l.esencial));
const ejerciciosModo = l => (modo() === 'completo' || !l.esencial ? l.ejercicios : l.ejercicios.filter(e => e.e));
const progLec = l => { const ej = ejerciciosModo(l); return { hechos: ej.filter(estadoEj).length, total: ej.length }; };

function xp() {
  let x = 0;
  for (const e of Object.values(EJ)) { const s = estadoEj(e); if (s === 'correcto') x += 10; else if (s === 'hecho') x += 5; }
  for (const j of Object.values(JUEGO)) if (juegoDe(j)?.superado) x += 30;
  return x;
}
const NIVELES = ['Hola, mundo', 'Código fuente', 'Compilado sin errores', 'Superviviente de la cascada', 'Analista en prácticas', 'Arquitecto del sistema', 'Navegador de parejas', 'Scrum Master', 'Listo para el examen'];
const nivel = x => { const n = Math.min(NIVELES.length - 1, Math.floor(x / 150)); return { n: n + 1, nombre: NIVELES[n], pct: Math.round(((x % 150) / 150) * 100) }; };

// Próximo examen de Entornos guardado en el campus (Calendario). Si no hay ninguno, el del lunes 14 de diciembre.
const EXAMEN_DEFECTO = { fecha: '2026-12-14', hora: '08:30', titulo: 'Examen de Entornos de desarrollo' };
function examen() {
  const guardados = (leerJSON(CLAVE, {}).examenes || []).filter(e => e.asig === 'entornos' && e.fecha >= hoy()).sort((a, b) => a.fecha.localeCompare(b.fecha));
  const ex = guardados[0] || EXAMEN_DEFECTO;
  const f = new Date(`${ex.fecha}T${ex.hora || '08:00'}`);
  return f > new Date() ? { f, titulo: ex.titulo || EXAMEN_DEFECTO.titulo } : null;
}

// ---------------------------------------------------------------- utilidades de interfaz
const app = document.getElementById('app'), nav = document.getElementById('nav');
function toast(t) { const el = document.getElementById('toast'); el.textContent = t; el.classList.add('on'); clearTimeout(toast.t); toast.t = setTimeout(() => el.classList.remove('on'), 2400); }
const barra = p => `<div class="barra"><i style="width:${p}%"></i></div>`;
const estiloMod = m => `--mc:${m.color};--mcl:${m.colorClaro}`;
const etiqueta = m => (m.practica ? 'DF' : `B${m.num}`);
function pintarXP() {
  const x = xp(), nv = nivel(x);
  document.getElementById('xp').innerHTML = `<b>${x}</b> XP · <span title="${esc(nv.nombre)}">Nv ${nv.n}</span>`;
}
const CAJAS = { clave: '◆ Clave · lo que tienes que saber', profe: '★ Lo que ha dicho el profe', trampa: '⚠ Trampa típica', truco: '✦ Truco', nota: 'ℹ Ojo', extra: '+ Ampliación · no viene en tus apuntes', ejemplo: '▸ Ejemplo' };
const TIPOS = { test: 'Test', escribe: 'Escribe', ordenar: 'Ordena', clasificar: 'Clasifica' };

// ---------------------------------------------------------------- menú lateral
function pintarNav(actual) {
  nav.innerHTML = `<div class="nv-top"><a href="#/" class="${!actual ? 'on' : ''}">⌂ Inicio</a><a href="#/examen">📝 Examen</a><a href="#/arcade">🕹 Juegos</a><a href="#/chuleta">🧾 Chuleta</a></div>
    ${MODULOS.map(m => {
      const ls = leccionesModo().filter(l => l.mod === m);
      if (!ls.length) return '';
      const t = ls.reduce((a, l) => { const p = progLec(l); return [a[0] + p.hechos, a[1] + p.total]; }, [0, 0]);
      return `<div class="nv-mod" style="${estiloMod(m)}"><div class="nv-mod-h"><i></i>${etiqueta(m)} · ${esc(m.corto)}<span>${t[1] ? Math.round((t[0] / t[1]) * 100) : 0}%</span></div>
        ${ls.map(l => { const p = progLec(l), ok = p.total && p.hechos === p.total; return `<a class="nv-l ${actual === l ? 'on' : ''}" href="#/l/${l.id}">
          <span class="nv-n">${l.num}</span><span class="nv-t">${esc(l.titulo)}</span>
          <span class="nv-p ${ok ? 'ok' : ''}">${ok ? '✓' : `${p.hechos}/${p.total}`}</span></a>`; }).join('')}
        ${(m.juegos || []).map(j => `<a class="nv-l nv-j ${actual === j ? 'on' : ''}" href="#/j/${j.id}"><span class="nv-n">🕹</span><span class="nv-t">${esc(j.titulo)}</span><span class="nv-p ${juegoDe(j)?.superado ? 'ok' : ''}">${juegoDe(j)?.superado ? '✓' : ''}</span></a>`).join('')}</div>`;
    }).join('')}`;
  document.querySelectorAll('.modo-sw button').forEach(b => b.classList.toggle('on', b.dataset.modo === modo()));
  pintarXP();
}

// ---------------------------------------------------------------- inicio
function vistaInicio() {
  const todos = Object.values(EJ), hechos = todos.filter(estadoEj), primera = todos.filter(e => estadoEj(e) === 'correcto').length;
  const juegos = Object.values(JUEGO), superados = juegos.filter(j => juegoDe(j)?.superado).length, x = xp(), nv = nivel(x);
  const resumenModo = m => {
    const ls = m === 'completo' ? TODAS : TODAS.filter(l => l.esencial);
    const ej = ls.flatMap(l => (m === 'completo' ? l.ejercicios : l.ejercicios.filter(e => e.e)));
    const sig = ls.find(l => (m === 'completo' ? l.ejercicios : l.ejercicios.filter(e => e.e)).some(e => !estadoEj(e))) || ls[0];
    return { ls, ej, min: ls.reduce((a, l) => a + l.min, 0), pct: ej.length ? Math.round((ej.filter(estadoEj).length / ej.length) * 100) : 0, sig };
  };
  const E = resumenModo('esencial'), T = resumenModo('completo');
  const fallos = todos.filter(e => estadoEj(e) === 'hecho');
  const ultimas = (leerJSON(PREF, {}).notas || []).slice(0, 5);
  app.innerHTML = `<div class="wrap">
    <section class="hero">
      <div class="hero-term"><span class="p-arrow">➜</span> <span class="typed" data-typed="javac Examen.java && java Examen --tema 1 --hasta pag35"></span><span class="cursor"></span></div>
      <h1>Entornos de desarrollo,<br><span class="grad">compilado y depurado.</span></h1>
      <p class="lead">Todo el <b>Tema 1 · Desarrollo de software</b> hasta el apartado 11 (pág. 35), con <b>simuladores</b> para lo que cuesta imaginar,
        <b>${todos.length} ejercicios</b> después de cada lección, <b>${juegos.length} minijuegos</b> para cerrar cada bloque y un <b>examen aleatorio</b> con el formato real.</p>
      <div class="cuenta-w"></div>
    </section>
    <div class="stats">
      <div class="stat"><span>Nivel ${nv.n}</span><b>${x} XP</b><small>${esc(nv.nombre)}</small>${barra(nv.pct)}</div>
      <div class="stat"><span>Ejercicios</span><b>${hechos.length}<small>/${todos.length}</small></b><small>completados</small></div>
      <div class="stat"><span>A la primera</span><b>${hechos.length ? Math.round((primera / hechos.length) * 100) : 0}%</b><small>${primera} sin fallar</small></div>
      <div class="stat"><span>Minijuegos</span><b>${superados}<small>/${juegos.length}</small></b><small>superados</small></div>
    </div>
    <div class="profe-card"><b>★ Así es el examen</b> (lunes 14, 8:30): <b>20–25 preguntas tipo test</b> (≈70 %) de la teoría del Tema 1 hasta el apartado 11 «Control de versiones» (pág. 35)
      y <b>1 diagrama de flujo</b> (≈30 %) de <b>dificultad media</b>: más que los dos fáciles del control 1 y menos que el de buscar en el array.
      Lo que más pesa en el test: <a href="#/l/niveles">niveles de lenguaje</a>, <a href="#/l/codigos">compilador e intérprete</a>, <a href="#/l/fases">las fases</a>, <a href="#/l/pruebas">las pruebas</a>, <a href="#/l/cascada">los ciclos de vida</a> y <a href="#/l/scrum">las metodologías ágiles</a>.</div>
    <h2 class="sec-h">Elige cómo repasar</h2>
    <div class="modos">
      ${[['esencial', '⚡', 'Lo esencial', 'Lo que más cae en el test, con un TL;DR al principio de cada lección y los ejercicios tipo examen.', E],
        ['completo', '📚', 'Temario en orden', 'Del apartado 1 al 11, toda la teoría con todos los ejercicios y un minijuego al final de cada bloque.', T]].map(([k, ico, t, d, R]) => `
        <a class="modo-c ${modo() === k ? 'on' : ''}" data-set-modo="${k}" href="#/l/${R.sig.id}">
          <span class="modo-ico">${ico}</span><h3>${t}</h3><p>${d}</p>
          <div class="modo-meta"><span>${R.ls.length} lecciones</span><span>${R.ej.length} ejercicios</span><span>~${Math.round(R.min / 60 * 10) / 10} h</span></div>
          ${barra(R.pct)}<span class="btn ${modo() === k ? 'neon' : ''}">${R.pct ? 'Continuar' : 'Empezar'}: ${R.sig.num} ${esc(R.sig.titulo)} →</span></a>`).join('')}
    </div>
    <a class="examen-card" href="#/examen"><span class="modo-ico">📝</span><div><h3>Examen aleatorio</h3>
      <p>25 preguntas sacadas de ${BANCO.length}, repartidas por apartados, y un diagrama de flujo de dificultad media con su autoevaluación. O 10 preguntas de un solo bloque.</p>
      ${ultimas.length ? `<p class="tenue peq">Tus últimas notas de test: ${ultimas.map(esc).join(' · ')}</p>` : ''}</div><span class="btn neon">Empezar →</span></a>
    <h2 class="sec-h">Bloques del tema</h2>
    <div class="mods">${MODULOS.map(m => {
      const ej = m.lecciones.flatMap(l => ejerciciosModo(l)), h = ej.filter(estadoEj).length, p = ej.length ? Math.round((h / ej.length) * 100) : 0;
      const l0 = leccionesModo().find(l => l.mod === m) || m.lecciones[0];
      return `<a class="mod-c" style="${estiloMod(m)}" href="#/l/${l0.id}"><span class="mod-n">${etiqueta(m)}</span><h3>${esc(m.titulo)}</h3>
        <p class="tenue peq">${esc(m.desc)}</p><div class="mod-f">${barra(p)}<span>${h}/${ej.length}</span></div></a>`;
    }).join('')}</div>
    ${fallos.length ? `<h2 class="sec-h">Te costaron · vuelve a intentarlo</h2><div class="repaso-l">${fallos.slice(0, 12).map(e => `<a href="#/l/${e.lec.id}/${e.uid}"><span class="nv-n">${e.lec.num}</span>${esc(TIPOS[e.tipo])}: ${esc((e.enunciado || '').replace(/[`*]/g, '').slice(0, 80))}</a>`).join('')}</div>` : ''}
    <div class="home-links"><a class="btn" href="#/arcade">🕹 Todos los minijuegos</a><a class="btn" href="#/chuleta">🧾 Chuleta de todo el tema</a><a class="btn" href="../../../#/asignatura/entornos">← Volver a Mi campus</a></div>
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
  if (b.ol) return `<ol>${b.ol.map(x => `<li>${md(x)}</li>`).join('')}</ol>`;
  if (b.codigo) return `<pre class="ed-cod">${esc(b.codigo)}</pre>`;
  if (b.tabla) return `<div class="tabla-w"><table class="tabla"><thead><tr>${b.tabla[0].map(h => `<th>${md(h)}</th>`).join('')}</tr></thead>
    <tbody>${b.tabla.slice(1).map(f => `<tr>${f.map(c => `<td>${md(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  if (b.caja) return `<div class="caja ${b.caja}"><span class="caja-t">${CAJAS[b.caja]}</span>${md(b.t)}</div>`;
  if (b.widget) return `<div class="widget" data-w="${i}"><div class="w-h"><span class="w-tag">▶ Simulador</span><b>${esc(b.titulo || WIDGETS[b.widget][0])}</b><span class="w-sub">${esc(WIDGETS[b.widget][1])}</span></div><div class="w-b"></div></div>`;
  return '';
}
const tldr = (l, t) => `<div class="tldr"><h4>${t}</h4><ul>${l.resumen.map(x => `<li>${md(x)}</li>`).join('')}</ul></div>`;

function vistaLeccion(id, foco) {
  const l = LEC[id];
  if (!l) { location.hash = '#/'; return; }
  const m = l.mod, lista = leccionesModo(), idx = lista.indexOf(l);
  const prev = idx >= 0 ? lista[idx - 1] : null, nextL = idx >= 0 ? lista[idx + 1] : lista.find(x => TODAS.indexOf(x) > TODAS.indexOf(l));
  // al acabar la última lección de un bloque, el siguiente paso es su minijuego
  const ultimaDelTema = !nextL || nextL.mod !== m, juego = ultimaDelTema && m.juegos?.[0];
  const ejs = ejerciciosModo(l), bloques = l.teoria.filter(b => modo() === 'completo' || !b.completo);
  const p = progLec(l), esen = modo() === 'esencial';
  app.innerHTML = `<div class="wrap" style="${estiloMod(m)}">
    <div class="crumb"><a href="#/">DEV//LAB</a> / ${etiqueta(m)} · ${esc(m.corto)} / ${l.num}</div>
    ${idx < 0 ? `<div class="aviso">Esta lección es del <b>temario completo</b> (no está en Lo esencial). <button type="button" class="btn peq" data-set-modo="completo">Cambiar a Temario</button></div>` : ''}
    <div class="eyebrow">// ${m.practica ? 'Parte práctica' : `Bloque ${m.num}`} · ${esc(m.titulo)}${l.apdo ? ` · apartado ${esc(l.apdo)}` : ''}</div>
    <h1>${l.num} · ${esc(l.titulo)}</h1>
    <div class="chips">${l.esencial ? '<span class="chip ess">⚡ Esencial</span>' : '<span class="chip">📚 Temario completo</span>'}
      ${l.pag ? `<span class="chip">📄 pág. ${esc(l.pag)}</span>` : ''}<span class="chip">⏱ ${l.min} min</span><span class="chip">🧩 ${ejs.length} ejercicios</span></div>
    ${esen ? tldr(l, '⚡ TL;DR · lo que tienes que saber') : ''}
    <section class="teo">${bloques.map((b, i) => htmlBloque(b, i)).join('')}</section>
    ${esen ? '' : tldr(l, '▤ Resumen de la lección')}
    <h2 class="sec-h" id="ejercicios"><span>▶ Ejercicios</span><span class="sec-p">${p.hechos}/${p.total}</span></h2>
    <p class="tenue peq">Hazlos en orden. Si fallas, vuelve a intentarlo: cuenta como «hecho», y a la primera da más XP.</p>
    ${ejs.map((e, i) => htmlEj(e, i + 1)).join('')}
    ${juego ? `<a class="juego-next" href="#/j/${juego.id}"><span>🕹</span><div><b>Cierra el bloque con un minijuego</b><small>${esc(juego.titulo)} · ${esc(juego.desc.replace(/\*\*/g, ''))}</small></div><span class="btn neon peq">Jugar →</span></a>` : ''}
    <nav class="pie">${prev ? `<a class="btn" href="#/l/${prev.id}">← ${prev.num} ${esc(prev.titulo)}</a>` : '<span></span>'}
      ${nextL ? `<a class="btn neon" href="#/l/${nextL.id}">${nextL.num} ${esc(nextL.titulo)} →</a>` : '<a class="btn neon" href="#/examen">📝 Fin del tema · Examen aleatorio</a>'}</nav>
  </div>`;
  app.querySelectorAll('.widget').forEach(w => montarWidget(w.querySelector('.w-b'), bloques[w.dataset.w]));
  app.querySelectorAll('.ej').forEach(n => montarEj(n, EJ[n.dataset.ej]));
  if (foco) setTimeout(() => document.getElementById('ej-' + foco)?.scrollIntoView({ behavior: 'smooth', block: 'center' }), 60);
  else window.scrollTo(0, 0);
}

// ---------------------------------------------------------------- ejercicios
// test:       { enunciado, opciones: [...], ok: índice de la correcta, explicacion }
// escribe:    { enunciado, respuesta: 'x' | ['x','y'], explicacion }   (sin distinguir mayúsculas, tildes ni espacios)
// ordenar:    { enunciado, lineas: [en el orden correcto], explicacion }
// clasificar: { enunciado, grupos: [...], items: [[texto, índice del grupo], ...], explicacion }
// e: true → sale también en «Lo esencial»
function htmlEj(e, n) {
  const est = estadoEj(e), niv = e.nivel || 1;
  let cuerpo = '';
  const botones = (extra = '') => `<div class="acc"><button type="button" class="btn neon peq" data-a="comprobar">Comprobar ▸</button>${extra}<button type="button" class="btn peq" data-a="ver" hidden>Ver respuesta</button></div>`;
  if (e.tipo === 'test') {
    cuerpo = `<div class="ops">${barajar(e.opciones.map((o, i) => [o, i])).map(([o, i], k) => `<button type="button" class="op" data-op="${i}">
      <span class="op-l">${'ABCD'[k]}</span><span>${md(o)}</span></button>`).join('')}</div>`;
  } else if (e.tipo === 'escribe') {
    cuerpo = `<div class="esc-in"><input class="in" data-in placeholder="${esc(e.placeholder || 'Tu respuesta')}" spellcheck="false" autocomplete="off" autocapitalize="off">${botones()}</div>`;
  } else if (e.tipo === 'ordenar') {
    const ls = barajar(e.lineas.map((t, i) => [t, i]));
    cuerpo = `<div class="ord"><div class="ord-col pool"><h5>Pasos</h5>${ls.map(([t, i]) => `<button type="button" class="ord-l" data-i="${i}">${md(t)}</button>`).join('')}</div>
      <div class="ord-col sol"><h5>Tu orden</h5><div class="sol-l"></div><span class="tenue peq vacio-sol">Pulsa los pasos en orden.</span></div></div>
      ${botones('<button type="button" class="btn peq" data-a="vaciar">Vaciar</button>')}`;
  } else if (e.tipo === 'clasificar') {
    cuerpo = `<div class="cls">${barajar(e.items.map((it, i) => [it, i])).map(([[t], i]) => `<div class="cls-f" data-i="${i}"><span class="cls-t">${md(t)}</span>
      <span class="cls-g">${e.grupos.map((g, k) => `<button type="button" data-g="${k}">${esc(g)}</button>`).join('')}</span></div>`).join('')}</div>${botones()}`;
  }
  return `<article class="ej ${est ? 'resuelto' : ''}" id="ej-${e.uid}" data-ej="${e.uid}">
    <header class="ej-h"><span class="ej-num">#${pad(n)}</span><span class="ej-tipo t-${e.tipo === 'test' ? 'salida' : e.tipo === 'escribe' ? 'escribe' : e.tipo === 'ordenar' ? 'ordenar' : 'hueco'}">${TIPOS[e.tipo]}</span>
      <span class="nivel" title="Dificultad ${niv}/3">${'●'.repeat(niv)}${'○'.repeat(3 - niv)}</span>
      ${modo() === 'completo' && e.e && e.lec.esencial ? '<span class="ess" title="También está en Lo esencial">⚡</span>' : ''}
      <span class="ej-est">${est === 'correcto' ? '<span class="pass">PASS ✓</span>' : est === 'hecho' ? '<span class="retry">HECHO</span>' : ''}</span></header>
    <div class="ej-b">
      <div class="enun">${md(e.enunciado)}</div>
      ${cuerpo}<div class="fb" aria-live="polite"></div>
      ${e.explicacion ? `<div class="expl" hidden><b>¿Por qué?</b> ${md(e.explicacion)}</div>` : ''}
    </div></article>`;
}

const norm = s => String(s).trim().toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/\s+/g, '').replace(/^0+(?=.)/, '');

function montarEj(n, e) {
  let fallos = 0, cerrado = false;
  const fb = (t, ok) => { const f = n.querySelector('.fb'); f.className = `fb ${ok ? 'ok' : 'ko'}`; f.innerHTML = t; };
  const expl = () => { const x = n.querySelector('.expl'); if (x) x.hidden = false; };
  const resolver = (primera, txt) => {
    if (cerrado) return; cerrado = true;
    const antes = estadoEj(e), nuevo = primera ? 'correcto' : 'hecho';
    if (antes !== 'correcto') guardarLab('ej/' + e.uid, { estado: antes === 'hecho' && !primera ? 'hecho' : nuevo, fecha: hoy() });
    n.classList.add('resuelto');
    n.querySelector('.ej-est').innerHTML = primera ? '<span class="pass">PASS ✓</span>' : '<span class="retry">HECHO</span>';
    fb(txt || (primera ? '✔ ¡Correcto a la primera!' : '✔ Correcto. Repásalo otro día: te costó.'), true);
    expl();
    if (!antes) pop(n, primera ? '+10 XP' : '+5 XP');
    pintarNav(e.lec);
    const p = progLec(e.lec);
    if (!antes && p.total && p.hechos === p.total) toast(`🎉 Lección ${e.lec.num} completada`);
    const sp = app.querySelector('.sec-p'); if (sp) sp.textContent = `${p.hechos}/${p.total}`;
  };
  const fallo = t => { fallos++; fb(t, false); n.querySelector('[data-a="ver"]')?.removeAttribute('hidden'); };

  n.addEventListener('click', ev => {
    const op = ev.target.closest('.op');
    if (op && !cerrado) {
      if (Number(op.dataset.op) === e.ok) { op.classList.add('bien'); n.querySelectorAll('.op').forEach(o => { o.disabled = true; }); resolver(fallos === 0); }
      else { op.classList.remove('mal'); void op.offsetWidth; op.classList.add('mal'); op.disabled = true; fallo('✗ Esa no es. Prueba otra vez.'); }
      return;
    }
    const ol = ev.target.closest('.ord-l');
    if (ol && !cerrado) {
      const destino = ol.closest('.pool') ? n.querySelector('.sol-l') : n.querySelector('.pool');
      destino.appendChild(ol); ol.classList.remove('mal');
      n.querySelector('.vacio-sol').hidden = n.querySelectorAll('.sol-l .ord-l').length > 0;
      return;
    }
    const g = ev.target.closest('.cls-g button');
    if (g && !cerrado) { g.parentElement.querySelectorAll('button').forEach(b => b.classList.toggle('on', b === g)); g.closest('.cls-f').classList.remove('mal', 'bien'); return; }
    const a = ev.target.closest('[data-a]')?.dataset.a;
    if (!a) return;
    if (a === 'comprobar' && !cerrado) comprobar();
    else if (a === 'ver') verRespuesta();
    else if (a === 'vaciar') { n.querySelectorAll('.sol-l .ord-l').forEach(x => n.querySelector('.pool').appendChild(x)); n.querySelector('.vacio-sol').hidden = false; }
  });
  n.addEventListener('keydown', ev => { if (ev.key === 'Enter' && ev.target.matches('[data-in]')) { ev.preventDefault(); if (!cerrado) comprobar(); } });

  function comprobar() {
    if (e.tipo === 'escribe') {
      const v = n.querySelector('[data-in]').value;
      if (!v.trim()) return fb('Escribe algo primero.', false);
      [].concat(e.respuesta).some(r => norm(r) === norm(v)) ? resolver(fallos === 0) : fallo('✗ No es eso. Piénsalo otra vez.');
    } else if (e.tipo === 'ordenar') {
      const sol = [...n.querySelectorAll('.sol-l .ord-l')].map(x => Number(x.dataset.i));
      if (sol.length === e.lineas.length && sol.every((v, i) => v === i)) { resolver(fallos === 0, '✔ ¡Orden correcto!'); return; }
      const k = sol.findIndex((v, i) => v !== i);
      n.querySelectorAll('.sol-l .ord-l').forEach((x, i) => x.classList.toggle('mal', i === k));
      fallo(k < 0 ? `✗ Faltan pasos: son ${e.lineas.length}.` : `✗ El paso ${k + 1} no va ahí.`);
    } else if (e.tipo === 'clasificar') {
      const filas = [...n.querySelectorAll('.cls-f')];
      if (filas.some(f => !f.querySelector('button.on'))) return fb('Clasifica todos antes de comprobar.', false);
      let mal = 0;
      filas.forEach(f => { const ok = Number(f.querySelector('button.on').dataset.g) === e.items[f.dataset.i][1]; f.classList.toggle('bien', ok); f.classList.toggle('mal', !ok); if (!ok) mal++; });
      mal ? fallo(`✗ ${mal} mal colocado${mal > 1 ? 's' : ''} (en rojo). Corrígelo${mal > 1 ? 's' : ''}.`) : resolver(fallos === 0, '✔ ¡Todo bien clasificado!');
    }
  }
  function verRespuesta() {
    if (e.tipo === 'escribe') { n.querySelector('[data-in]').value = [].concat(e.respuesta)[0]; resolver(false, `Respuesta: <code>${esc([].concat(e.respuesta)[0])}</code>`); }
    else if (e.tipo === 'ordenar') {
      const sol = n.querySelector('.sol-l'), pool = n.querySelector('.pool');
      e.lineas.forEach((_, i) => sol.appendChild(n.querySelector(`.ord-l[data-i="${i}"]`)));
      pool.querySelectorAll('.ord-l').forEach(x => sol.appendChild(x));
      n.querySelectorAll('.ord-l').forEach(x => x.classList.remove('mal')); n.querySelector('.vacio-sol').hidden = true;
      resolver(false, 'Este es el orden correcto.');
    } else if (e.tipo === 'clasificar') {
      n.querySelectorAll('.cls-f').forEach(f => { const g = e.items[f.dataset.i][1]; f.querySelectorAll('button').forEach(b => b.classList.toggle('on', Number(b.dataset.g) === g)); f.classList.remove('mal'); f.classList.add('bien'); });
      resolver(false, 'Así es como se clasifican.');
    }
  }
}

function pop(host, t) {
  const r = host.getBoundingClientRect(), el = document.createElement('div');
  el.className = 'xp-pop'; el.textContent = t;
  el.style.left = `${r.right - 90}px`; el.style.top = `${r.top + 10}px`;
  document.body.appendChild(el); setTimeout(() => el.remove(), 1300);
}

// ---------------------------------------------------------------- minijuegos
function vistaJuego(id) {
  const j = JUEGO[id];
  if (!j) { location.hash = '#/arcade'; return; }
  const m = j.mod, g = juegoDe(j), sig = MODULOS[MODULOS.indexOf(m) + 1];
  app.innerHTML = `<div class="wrap" style="${estiloMod(m)}">
    <div class="crumb"><a href="#/">DEV//LAB</a> / <a href="#/arcade">Juegos</a> / ${etiqueta(m)} · ${esc(m.corto)}</div>
    <div class="eyebrow">// Minijuego · ${etiqueta(m)}</div>
    <h1>🕹 ${esc(j.titulo)}</h1>
    <p class="lead">${md(j.desc)}</p>
    <div class="juego-host"></div>
    <nav class="pie"><a class="btn" href="#/l/${m.lecciones[m.lecciones.length - 1].id}">← Volver al bloque</a>
      ${sig ? `<a class="btn neon" href="#/l/${sig.lecciones[0].id}">${etiqueta(sig)}: ${esc(sig.corto)} →</a>` : '<a class="btn neon" href="#/examen">📝 Examen aleatorio →</a>'}</nav>
  </div>`;
  montarJuego(app.querySelector('.juego-host'), j, {
    mejor: g?.mejor,
    onFin: (puntos, superado) => {
      const antes = juegoDe(j) || {};
      const nuevo = { mejor: Math.max(antes.mejor || 0, puntos), superado: !!(antes.superado || superado), fecha: hoy() };
      guardarLab('juego/' + j.id, nuevo);
      if (superado && !antes.superado) { pop(app.querySelector('.juego-host'), '+30 XP'); toast(`🏆 ${j.titulo} superado`); }
      pintarNav(j);
      return nuevo.mejor;
    },
  });
  window.scrollTo(0, 0);
}
function vistaArcade() {
  app.innerHTML = `<div class="wrap"><div class="crumb"><a href="#/">DEV//LAB</a> / Juegos</div>
    <div class="eyebrow">// Arcade</div><h1>🕹 Minijuegos</h1>
    <p class="tenue">Uno o dos por bloque, para aplicar lo aprendido después de la teoría. Hay contrarreloj con vidas, parejas y secuencias para ordenar. Supéralos para ganar 30 XP; luego intenta batir tu récord.</p>
    <div class="arcade">${Object.values(JUEGO).map(j => { const g = juegoDe(j); return `<a class="arc-c" style="${estiloMod(j.mod)}" href="#/j/${j.id}">
      <span class="mod-n">${etiqueta(j.mod)} · ${j.tipo === 'parejas' ? 'Parejas' : j.tipo === 'orden' ? 'Secuencias' : 'Contrarreloj'}</span><h3>${esc(j.titulo)}</h3><p class="tenue peq">${md(j.desc)}</p>
      <div class="arc-f">${g?.superado ? '<span class="pass">SUPERADO ✓</span>' : '<span class="tenue peq">Sin superar</span>'}${g?.mejor ? `<span class="peq">Récord: <b>${g.mejor}</b></span>` : ''}</div></a>`; }).join('')}</div></div>`;
  window.scrollTo(0, 0);
}

// ---------------------------------------------------------------- examen aleatorio
// Parte 1: test (≈70 %). 25 preguntas repartidas por bloques según lo que pesa cada uno en el tema.
// Parte 2: un diagrama de flujo de dificultad media (≈30 %), con autoevaluación.
const TEMAS_EX = { B1: 'El software', B2: 'Lenguajes', B3: 'Código y máquinas virtuales', B4: 'Ingeniería y fases', B5: 'Roles', B6: 'Ciclos de vida', B7: 'Metodologías', B8: 'Control de versiones' };
const REPARTO = { B1: 2, B2: 4, B3: 4, B4: 5, B5: 2, B6: 3, B7: 4, B8: 1 };
const N_TEST = Object.values(REPARTO).reduce((a, b) => a + b, 0);
let EX = null;
const coma = x => x.toFixed(2).replace(/\.?0+$/, '').replace('.', ',');
function vistaExamen() {
  app.innerHTML = `<div class="wrap examen"><div class="crumb"><a href="#/">DEV//LAB</a> / Examen</div>
    <div class="eyebrow">// Simulacro</div><h1>📝 Examen aleatorio</h1>
    <p class="lead">Cada vez sale uno distinto. <b>Parte 1 · test</b>: ${N_TEST} preguntas de ${BANCO.length}, repartidas por bloques, que valen <b>7 puntos</b> (como el ≈70 % del real).
      <b>Parte 2 · diagrama de flujo</b>: un ejercicio de dificultad media que haces en PSeInt o en papel y te autoevalúas sobre <b>3 puntos</b>.</p>
    <h2 class="sec-h">Parte 1 · Test</h2>
    <div class="ex-modos"><button type="button" class="btn peq" data-m="full">Test completo · ${N_TEST}</button>${Object.keys(TEMAS_EX).map(t => `<button type="button" class="btn peq" data-m="${t}" title="${TEMAS_EX[t]}">${t} · ${TEMAS_EX[t]}</button>`).join('')}</div>
    <label class="ex-inst"><input type="checkbox" id="ex-inst"> Corregir cada pregunta al momento, con la explicación (sin reloj)</label>
    <div class="ex-bar"><span id="ex-info"></span><span id="ex-reloj" class="ex-reloj" title="Reloj orientativo para el test: deja tiempo para el diagrama"></span>
      <span><button type="button" class="btn peq" id="ex-nuevo">Nuevo</button> <button type="button" class="btn neon peq" id="ex-corregir">Corregir</button></span></div>
    <ol class="ex-qs" id="ex-qs"></ol><div id="ex-res" class="ex-res" hidden aria-live="polite"></div>
    <h2 class="sec-h" id="df">Parte 2 · Diagrama de flujo</h2>
    <div id="df-host"></div></div>`;
  EX = { modo: 'full', qs: [], marc: [], hecho: false, fin: 0, t: null, nota: null };
  const $ = s => app.querySelector(s);
  const inst = () => $('#ex-inst').checked;
  const nuevo = () => {
    let list;
    if (EX.modo === 'full') {
      const by = {}; for (const q of BANCO) (by[q.t] ??= []).push(q);
      list = barajar(Object.keys(REPARTO).flatMap(t => barajar(by[t] || []).slice(0, REPARTO[t])));
      // que no salgan seguidas dos del mismo bloque, como en un examen bien hecho
      for (let k = 0; k < 500; k++) { const i = list.findIndex((q, i) => i && q.t === list[i - 1].t); if (i < 0) break; const j = Math.floor(Math.random() * list.length); [list[i], list[j]] = [list[j], list[i]]; }
    } else list = barajar(BANCO.filter(q => q.t === EX.modo)).slice(0, 10);
    montar(list);
  };
  const montar = list => {
    EX.qs = list.map(q => ({ ...q, o: barajar(q.o.map((t, i) => ({ t, ok: i === 0 }))) }));
    EX.marc = EX.qs.map(() => -1); EX.hecho = false;
    app.querySelectorAll('.ex-modos .btn').forEach(b => b.classList.toggle('neon', b.dataset.m === EX.modo));
    $('#ex-qs').innerHTML = EX.qs.map((q, i) => `<li class="ex-q" data-i="${i}"><div class="ex-qh"><span class="ex-n">${i + 1}</span><span>${md(q.q)}</span><span class="ex-ref">${esc(q.r)}</span></div>
      <div class="ops">${q.o.map((o, k) => `<button type="button" class="op" data-k="${k}"><span class="op-l">${'abcd'[k]}</span><span>${md(o.t)}</span></button>`).join('')}</div><div class="expl" hidden></div></li>`).join('');
    $('#ex-res').hidden = true; $('#ex-corregir').hidden = inst();
    clearInterval(EX.t); $('#ex-reloj').textContent = '';
    if (EX.modo === 'full' && !inst()) { EX.fin = Date.now() + 30 * 60e3; EX.t = setInterval(tic, 1000); tic(); }
    cuenta(); window.scrollTo(0, 0);
  };
  const tic = () => {
    const el = $('#ex-reloj'); if (!el) return clearInterval(EX.t);
    const s = Math.max(0, Math.round((EX.fin - Date.now()) / 1000));
    el.textContent = `⏱ ${pad(Math.floor(s / 60))}:${pad(s % 60)}`; el.classList.toggle('bajo', s < 300);
    if (!s && !EX.hecho) corregir();
  };
  const aciertos = () => EX.qs.filter((q, i) => EX.marc[i] >= 0 && q.o[EX.marc[i]].ok).length;
  const cuenta = () => {
    const n = EX.marc.filter(m => m >= 0).length;
    $('#ex-info').innerHTML = inst() || EX.hecho ? `Aciertos <b>${aciertos()}</b> de <b>${n}</b> (de ${EX.qs.length})` : `Respondidas <b>${n}</b> de ${EX.qs.length}`;
  };
  const mostrar = i => {
    const li = $('#ex-qs').children[i], q = EX.qs[i], m = EX.marc[i], buena = q.o.findIndex(o => o.ok);
    li.querySelectorAll('.op').forEach((b, k) => { b.disabled = true; if (q.o[k].ok) b.classList.add('bien'); else if (k === m) b.classList.add('mal'); });
    const x = li.querySelector('.expl');
    x.innerHTML = (m < 0 ? `<b>Sin contestar.</b> Era la ${'abcd'[buena]}. ` : q.o[m].ok ? '<b>Bien.</b> ' : `<b>Era la ${'abcd'[buena]}.</b> `) + md(q.e || '');
    x.hidden = false;
  };
  const corregir = () => {
    if (EX.hecho) return; EX.hecho = true; clearInterval(EX.t);
    EX.qs.forEach((q, i) => mostrar(i));
    const ok = aciertos(), ko = EX.marc.filter((m, i) => m >= 0 && !EX.qs[i].o[m].ok).length, full = EX.modo === 'full' && EX.qs.length === N_TEST;
    const nota = (ok / EX.qs.length) * 7;
    const by = {}; EX.qs.forEach((q, i) => { const r = by[q.t] ??= { n: 0, ok: 0 }; r.n++; if (EX.marc[i] >= 0 && q.o[EX.marc[i]].ok) r.ok++; });
    if (full) { EX.nota = nota; const p = leerJSON(PREF, {}); p.notas = [`${coma(nota)}/7`, ...(p.notas || [])].slice(0, 8); escribirJSON(PREF, p); }
    const notas = leerJSON(PREF, {}).notas || [];
    $('#ex-res').innerHTML = `<div class="ex-big">${ok} / ${EX.qs.length}</div>
      <p>Nota del test: <b>${coma(nota)} / 7</b> (sin restar los fallos). ${ko} fallos y ${EX.qs.length - ok - ko} sin contestar.</p>
      <div class="tabla-w"><table class="tabla"><thead><tr><th>Bloque</th><th>Aciertos</th></tr></thead><tbody>${Object.keys(by).sort((a, b) => a.slice(1) - b.slice(1)).map(t => `<tr><td>${t} · ${TEMAS_EX[t]}</td><td>${by[t].ok} / ${by[t].n}${by[t].ok < by[t].n ? ` · <a class="lnk" href="#/l/${MODULOS[t.slice(1) - 1].lecciones[0].id}">repasar</a>` : ''}</td></tr>`).join('')}</tbody></table></div>
      <div class="acc"><button type="button" class="btn neon peq" data-x="nuevo">Nuevo test</button>${ok < EX.qs.length ? '<button type="button" class="btn peq" data-x="fallos">Repetir solo los fallos</button>' : ''}<a class="btn peq" href="#df">Ir al diagrama ↓</a></div>
      ${full && notas.length ? `<p class="tenue peq">Tus últimas notas de test: ${notas.join(' · ')}</p>` : ''}`;
    $('#ex-res').hidden = false; $('#ex-corregir').hidden = true; cuenta(); pintarTotal();
    $('#ex-res').scrollIntoView({ behavior: 'smooth' });
  };
  app.querySelector('.examen').addEventListener('click', ev => {
    const op = ev.target.closest('.ex-q .op');
    if (op && !op.disabled && !EX.hecho) {
      const i = Number(op.closest('.ex-q').dataset.i), k = Number(op.dataset.k);
      if (inst()) { EX.marc[i] = k; mostrar(i); cuenta(); if (EX.marc.every(m => m >= 0)) corregir(); return; }
      EX.marc[i] = EX.marc[i] === k ? -1 : k;
      op.parentElement.querySelectorAll('.op').forEach((b, j) => b.classList.toggle('elegida', j === EX.marc[i]));
      cuenta(); return;
    }
    const m = ev.target.closest('[data-m]'); if (m) { EX.modo = m.dataset.m; nuevo(); return; }
    const x = ev.target.closest('[data-x]')?.dataset.x;
    if (x === 'nuevo') nuevo();
    if (x === 'fallos') { EX.modo = EX.modo === 'full' ? 'fallos' : EX.modo; montar(EX.qs.filter((q, i) => !(EX.marc[i] >= 0 && q.o[EX.marc[i]].ok)).map(q => BANCO.find(b => b.q === q.q))); }
    if (ev.target.closest('#ex-nuevo')) { if (EX.modo === 'fallos') EX.modo = 'full'; nuevo(); }
    if (ev.target.closest('#ex-corregir')) { const n = EX.marc.filter(m => m < 0).length; if (!n || confirm(`Te quedan ${n} sin contestar. ¿Corregir ya?`)) corregir(); }
  });
  $('#ex-inst').addEventListener('change', nuevo);
  nuevo();
  parteDiagrama($('#df-host'));
}

// Parte 2: un diagrama de dificultad media al azar (o el que elijas), con reloj opcional y autoevaluación.
function parteDiagrama(host) {
  const medios = DIAGRAMAS.filter(d => d.nivel === 2);
  let d = medios[Math.floor(Math.random() * medios.length)], t = null, fin = 0;
  const pintar = () => {
    host.innerHTML = `<p class="tenue">Hazlo en <b>PSeInt</b> (o en papel) sin mirar tus soluciones y luego marca lo que has cumplido. Son ejercicios del aula virtual y otros nuevos del mismo estilo.</p>
      <div class="df-sel">${DIAGRAMAS.map(x => `<button type="button" class="btn peq ${x === d ? 'neon' : ''}" data-df="${x.id}" title="${esc(x.titulo)}">${esc(x.corto)} ${'●'.repeat(x.nivel)}</button>`).join('')}</div>
      <article class="df-card"><div class="df-h"><span class="mod-n">${esc(x2(d))}</span><span class="nivel" title="Dificultad ${d.nivel}/3">${'●'.repeat(d.nivel)}${'○'.repeat(3 - d.nivel)}</span>
        <button type="button" class="btn peq" data-a="azar">🎲 Otro al azar</button><button type="button" class="btn peq" data-a="reloj">${t ? '⏹ Parar reloj' : '⏱ Reloj de 25 min'}</button><span class="df-reloj"></span></div>
        <h3>${esc(d.titulo)}</h3><div class="df-enun">${md(d.enunciado)}</div>
        ${d.ejemplos?.length ? `<div class="df-ej"><b>Pruébalo con:</b><ul>${d.ejemplos.map(x => `<li>${md(x)}</li>`).join('')}</ul></div>` : ''}
        <details class="df-pistas"><summary>💡 Pistas (si te atascas)</summary><ul>${d.pistas.map(x => `<li>${md(x)}</li>`).join('')}</ul></details>
        ${d.solucion ? `<details class="df-pistas"><summary>👀 Ver una solución en PSeInt</summary><pre class="ed-cod">${esc(d.solucion)}</pre><p class="tenue peq">Probada en PSeInt con tu perfil (arrays desde 0). Hay más de una forma correcta.</p></details>` : ''}
        <h4>Autoevaluación (orientativa, no es la rúbrica del profe)</h4>
        <div class="df-rub">${RUBRICA.map((r, i) => `<label class="chk"><input type="checkbox" data-r="${i}"> <span>${md(r[0])} <b class="tenue">(${coma(r[1])})</b></span></label>`).join('')}</div>
        <p class="df-nota"></p></article>
      <div class="ex-total" id="ex-total"></div>`;
    host.querySelector('.df-reloj').textContent = t ? '' : '';
    notaDF(); if (t) tic();
  };
  const x2 = x => x.origen;
  const notaDF = () => {
    const v = [...host.querySelectorAll('[data-r]')].reduce((a, c) => a + (c.checked ? RUBRICA[c.dataset.r][1] : 0), 0);
    host.querySelector('.df-nota').innerHTML = `Diagrama: <b>${coma(v)} / 3</b>`;
    EX && (EX.df = v); pintarTotal();
  };
  const tic = () => {
    const el = host.querySelector('.df-reloj'); if (!el || !t) return;
    const s = Math.max(0, Math.round((fin - Date.now()) / 1000));
    el.textContent = `${pad(Math.floor(s / 60))}:${pad(s % 60)}`; el.classList.toggle('bajo', s < 300);
    if (!s) { clearInterval(t); t = null; toast('⏱ Tiempo del diagrama'); }
  };
  host.addEventListener('click', ev => {
    const b = ev.target.closest('[data-df]'); if (b) { d = DIAGRAMAS.find(x => x.id === b.dataset.df); pintar(); return; }
    const a = ev.target.closest('[data-a]')?.dataset.a;
    if (a === 'azar') { const otros = medios.filter(x => x !== d); d = otros[Math.floor(Math.random() * otros.length)]; pintar(); }
    if (a === 'reloj') { if (t) { clearInterval(t); t = null; } else { fin = Date.now() + 25 * 60e3; t = setInterval(tic, 1000); } pintar(); }
  });
  host.addEventListener('change', ev => { if (ev.target.matches('[data-r]')) notaDF(); });
  pintar();
}
function pintarTotal() {
  const el = app.querySelector('#ex-total'); if (!el || !EX) return;
  el.innerHTML = EX.nota != null ? `<b>Nota estimada del examen:</b> ${coma(EX.nota)} (test) + ${coma(EX.df || 0)} (diagrama) = <b>${coma(EX.nota + (EX.df || 0))} / 10</b>` : '<span class="tenue peq">Cuando corrijas el test completo, aquí verás la nota estimada de los dos ejercicios juntos.</span>';
}

// ---------------------------------------------------------------- chuleta
function vistaChuleta() {
  app.innerHTML = `<div class="wrap chuleta"><div class="crumb"><a href="#/">DEV//LAB</a> / Chuleta</div>
    <div class="eyebrow">// Repaso exprés</div><h1>Chuleta de todo el tema</h1>
    <p class="tenue">Los resúmenes de todas las lecciones, en orden. ⚡ = está en Lo esencial. <button type="button" class="btn peq" onclick="print()">🖨 Imprimir</button></p>
    ${MODULOS.map(m => `<section class="ch-mod" style="${estiloMod(m)}"><h2><span class="mod-n">${etiqueta(m)}</span> ${esc(m.titulo)}</h2>
      <div class="ch-grid">${m.lecciones.map(l => `<div class="ch-l"><h4><a href="#/l/${l.id}">${l.num} ${esc(l.titulo)}</a> ${l.esencial ? '⚡' : ''}</h4><ul>${l.resumen.map(x => `<li>${md(x)}</li>`).join('')}</ul></div>`).join('')}</div></section>`).join('')}
  </div>`;
  window.scrollTo(0, 0);
}

// ---------------------------------------------------------------- router y barra superior
function render() {
  const [, a, b, c] = (location.hash.slice(1) || '/').split('/');
  document.body.classList.remove('nav-abierto');
  clearInterval(EX?.t);
  if (a === 'l') { vistaLeccion(b, c); pintarNav(LEC[b]); document.title = `${LEC[b]?.num ?? ''} ${LEC[b]?.titulo ?? ''} · DEV//LAB`; return; }
  if (a === 'j') { vistaJuego(b); pintarNav(JUEGO[b]); document.title = `${JUEGO[b]?.titulo ?? 'Juego'} · DEV//LAB`; return; }
  if (a === 'chuleta') vistaChuleta();
  else if (a === 'examen' || a === 'df') { vistaExamen(); if (a === 'df') setTimeout(() => app.querySelector('#df')?.scrollIntoView(), 60); }
  else if (a === 'arcade') vistaArcade();
  else vistaInicio();
  pintarNav(null);
  document.title = 'DEV//LAB · Entornos de desarrollo · Mi campus';
}

addEventListener('hashchange', ev => { if (location.hash === '#df') { history.replaceState(null, '', new URL(ev.oldURL).hash || '#/examen'); app.querySelector('#df')?.scrollIntoView({ behavior: 'smooth' }); return; } render(); });
document.addEventListener('click', ev => {
  const m = ev.target.closest('[data-modo], [data-set-modo]');
  if (m) {
    const nuevo = m.dataset.modo || m.dataset.setModo;
    const cambia = nuevo !== modo(); setModo(nuevo);
    if (m.dataset.modo || (m.tagName === 'BUTTON')) { render(); if (cambia) toast(nuevo === 'esencial' ? '⚡ Modo Lo esencial' : '📚 Modo Temario en orden'); }
    return;
  }
  if (ev.target.closest('#menu')) document.body.classList.toggle('nav-abierto');
  else if (!ev.target.closest('#nav')) document.body.classList.remove('nav-abierto');
  if (ev.target.closest('#tema')) {
    const v = leerJSON(VISTA, {}) || {}, nuevo = document.documentElement.dataset.tema === 'oscuro' ? 'claro' : 'oscuro';
    v.tema = nuevo; escribirJSON(VISTA, v); document.documentElement.dataset.tema = nuevo;
  }
});
addEventListener('storage', ev => { if (ev.key === CLAVE) { lab = leerJSON(CLAVE, {}).lab || {}; pintarXP(); } });
render();
