// BD//LAB · Base de datos interactiva dentro de Mi campus.
// Examen: 8 preguntas tipo test del Tema 1 (0,5 puntos cada una) + 2 diagramas E/R del Tema 2.
// Mismo motor y diseño que DEV//LAB (Entornos) y SYS//LAB (Sistemas). Dos modos sobre el mismo contenido:
// "esencial" (lo que más cae) y "completo" (los dos temas en orden). Después de cada bloque, minijuegos.
// Además: #/er, todos los diagramas E/R resueltos con un entrenador de participaciones y cardinalidades.
// El progreso va en el progreso del campus (clave `lab`, con el prefijo `bd/`), así se sincroniza como lo demás.
import { esc, md, barajar } from '../../programacion/lab/java.js';
import { montarWidget, WIDGETS } from './widgets.js';
import { montarJuego } from '../../entornos/lab/juegos.js';
import { BANCO } from './banco.js';
import { DIAGRAMAS } from './diagramas.js';
import { dibujarER, PALETA_CSS } from './er.js';
import b1 from './temario/b1.js';
import b2 from './temario/b2.js';
import b3 from './temario/b3.js';
import b4 from './temario/b4.js';
import b5 from './temario/b5.js';
import b6 from './temario/b6.js';
import b7 from './temario/b7.js';
import b8 from './temario/b8.js';
import b9 from './temario/b9.js';
import b10 from './temario/b10.js';

const MODULOS = [b1, b2, b3, b4, b5, b6, b7, b8, b9, b10];
const TEMAS = { 1: 'Tema 1 · Sistemas de almacenamiento de la información', 2: 'Tema 2 · Diseño conceptual: el modelo E/R' };
const LEC = {}, EJ = {}, JUEGO = {}, TODAS = [], DIA = {};
const hash = s => { let h = 5381; for (const c of s) h = (h * 33 + c.codePointAt(0)) >>> 0; return h.toString(36); };
MODULOS.forEach(m => {
  m.lecciones.forEach((l, i) => {
    l.mod = m; l.num = `${m.num}.${i + 1}`; LEC[l.id] = l; TODAS.push(l);
    l.ejercicios.forEach(e => { e.lec = l; e.uid = `${l.id}.${hash(e.tipo + (e.enunciado || '') + JSON.stringify(e.opciones || e.items || e.lineas || ''))}`; EJ[e.uid] = e; });
  });
  (m.juegos || []).forEach(j => { j.mod = m; JUEGO[j.id] = j; });
});
DIAGRAMAS.forEach(d => { DIA[d.id] = d; });
const svgER = (er, titulo) => dibujarER(er, { paleta: PALETA_CSS, titulo });

// ---------------------------------------------------------------- progreso (compartido con el campus)
const CLAVE = 'gonzaloading-campus-v1', VISTA = 'gonzaloading-vista', PREF = 'gonzaloading-bdlab';
const leerJSON = (k, d) => { try { return JSON.parse(localStorage.getItem(k) || 'null') ?? d; } catch { return d; } };
const escribirJSON = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* sin almacenamiento: se juega igual */ } };
const pad = n => String(n).padStart(2, '0');
const hoy = () => { const d = new Date(); return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`; };
let lab = leerJSON(CLAVE, {}).lab || {};
function guardarLab(k, v) {
  // Se relee justo antes de escribir para no pisar nada del campus
  const s = leerJSON(CLAVE, {}) || {};
  s.v ??= 1; s.lab = { ...(s.lab || {}), ['bd/' + k]: v };
  s.dias ||= {}; const h = hoy(); s.dias[h] = (s.dias[h] || 0) + 1;
  escribirJSON(CLAVE, s); lab = s.lab;
}
const estadoEj = e => lab['bd/ej/' + e.uid]?.estado;
const juegoDe = j => lab['bd/juego/' + j.id];
const diaDe = d => lab['bd/er/' + d.id];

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
  for (const d of DIAGRAMAS) if (diaDe(d)?.hecho) x += 20;
  return x;
}
const NIVELES = ['Fichero plano', 'Registro suelto', 'Tabla con clave', 'Índice equilibrado', 'Consulta sin errores', 'Esquema completo', 'Diagrama E/R limpio', 'Administrador del SGBD', 'Listo para el examen'];
const nivel = x => { const n = Math.min(NIVELES.length - 1, Math.floor(x / 150)); return { n: n + 1, nombre: NIVELES[n], pct: Math.round(((x % 150) / 150) * 100) }; };

// Próximo examen de Base de datos guardado en el campus (Calendario). Si no hay ninguno, no hay cuenta atrás.
function examen() {
  const ex = (leerJSON(CLAVE, {}).examenes || []).filter(e => e.asig === 'bd' && e.fecha >= hoy()).sort((a, b) => a.fecha.localeCompare(b.fecha))[0];
  if (!ex) return null;
  const f = new Date(`${ex.fecha}T${ex.hora || '08:00'}`);
  return f > new Date() ? { f, titulo: ex.titulo || 'Examen de Base de datos' } : null;
}

// ---------------------------------------------------------------- utilidades de interfaz
const app = document.getElementById('app'), nav = document.getElementById('nav');
function toast(t) { const el = document.getElementById('toast'); el.textContent = t; el.classList.add('on'); clearTimeout(toast.t); toast.t = setTimeout(() => el.classList.remove('on'), 2400); }
const barra = p => `<div class="barra"><i style="width:${p}%"></i></div>`;
const estiloMod = m => `--mc:${m.color};--mcl:${m.colorClaro}`;
const etiqueta = m => (m.practica ? 'E/R' : `B${m.num}`);
function pintarXP() {
  const x = xp(), nv = nivel(x);
  document.getElementById('xp').innerHTML = `<b>${x}</b> XP · <span title="${esc(nv.nombre)}">Nv ${nv.n}</span>`;
}
const CAJAS = { clave: '◆ Clave · lo que tienes que saber', profe: '★ Lo que dicen tus apuntes', trampa: '⚠ Trampa típica', truco: '✦ Truco', nota: 'ℹ Ojo: error en los apuntes', extra: '+ Ampliación · no viene en tus apuntes', ejemplo: '▸ Ejemplo' };
const TIPOS = { test: 'Test', escribe: 'Escribe', ordenar: 'Ordena', clasificar: 'Clasifica' };
const NIVEL_DIA = { 1: 'Corto', 2: 'Tipo examen', 3: 'Largo' };

// ---------------------------------------------------------------- menú lateral
function pintarNav(actual) {
  const hechos = DIAGRAMAS.filter(diaDe).length;
  nav.innerHTML = `<div class="nv-top"><a href="#/" class="${!actual ? 'on' : ''}">⌂ Inicio</a><a href="#/examen">📝 Examen</a><a href="#/er" class="${actual === 'er' ? 'on' : ''}">◇ Diagramas <small>${hechos}/${DIAGRAMAS.length}</small></a><a href="#/arcade">🕹 Juegos</a><a href="#/chuleta">🧾 Chuleta</a></div>
    ${MODULOS.map((m, k) => {
      const ls = leccionesModo().filter(l => l.mod === m);
      if (!ls.length) return '';
      const t = ls.reduce((a, l) => { const p = progLec(l); return [a[0] + p.hechos, a[1] + p.total]; }, [0, 0]);
      const cab = !k || MODULOS[k - 1].tema !== m.tema ? `<div class="nv-tema">${esc(TEMAS[m.tema])}</div>` : '';
      return `${cab}<div class="nv-mod" style="${estiloMod(m)}"><div class="nv-mod-h"><i></i>${etiqueta(m)} · ${esc(m.corto)}<span>${t[1] ? Math.round((t[0] / t[1]) * 100) : 0}%</span></div>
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
  const dHechos = DIAGRAMAS.filter(diaDe).length;
  const resumenModo = m => {
    const ls = m === 'completo' ? TODAS : TODAS.filter(l => l.esencial);
    const ej = ls.flatMap(l => (m === 'completo' ? l.ejercicios : l.ejercicios.filter(e => e.e)));
    const sig = ls.find(l => (m === 'completo' ? l.ejercicios : l.ejercicios.filter(e => e.e)).some(e => !estadoEj(e))) || ls[0];
    return { ls, ej, min: ls.reduce((a, l) => a + l.min, 0), pct: ej.length ? Math.round((ej.filter(estadoEj).length / ej.length) * 100) : 0, sig };
  };
  const E = resumenModo('esencial'), T = resumenModo('completo');
  const fallos = todos.filter(e => estadoEj(e) === 'hecho');
  const ultimas = (leerJSON(PREF, {}).notas || []).slice(0, 5);
  const tarjetaMod = m => {
    const ej = m.lecciones.flatMap(l => ejerciciosModo(l)), h = ej.filter(estadoEj).length, p = ej.length ? Math.round((h / ej.length) * 100) : 0;
    const l0 = leccionesModo().find(l => l.mod === m) || m.lecciones[0];
    return `<a class="mod-c" style="${estiloMod(m)}" href="#/l/${l0.id}"><span class="mod-n">${etiqueta(m)}</span><h3>${esc(m.titulo)}</h3>
      <p class="tenue peq">${esc(m.desc)}</p><div class="mod-f">${barra(p)}<span>${h}/${ej.length}</span></div></a>`;
  };
  app.innerHTML = `<div class="wrap">
    <section class="hero">
      <div class="hero-term"><span class="p-arrow">➜</span> <span class="typed" data-typed="SELECT * FROM examen WHERE tema IN (1, 2);"></span><span class="cursor"></span></div>
      <h1>Bases de datos,<br><span class="grad">bien normalizadas.</span></h1>
      <p class="lead">El <b>Tema 1 · Sistemas de almacenamiento</b> y el <b>Tema 2 · Modelo Entidad/Relación</b>, con <b>simuladores</b> para lo que cuesta imaginar,
        <b>${todos.length} ejercicios</b> después de cada lección, <b>${juegos.length} minijuegos</b>, <b>${DIAGRAMAS.length} diagramas E/R resueltos</b> y un <b>examen aleatorio</b> con el formato real.</p>
      <div class="cuenta-w"></div>
    </section>
    <div class="stats">
      <div class="stat"><span>Nivel ${nv.n}</span><b>${x} XP</b><small>${esc(nv.nombre)}</small>${barra(nv.pct)}</div>
      <div class="stat"><span>Ejercicios</span><b>${hechos.length}<small>/${todos.length}</small></b><small>${hechos.length ? Math.round((primera / hechos.length) * 100) : 0}% a la primera</small></div>
      <div class="stat"><span>Diagramas E/R</span><b>${dHechos}<small>/${DIAGRAMAS.length}</small></b><small>resueltos</small></div>
      <div class="stat"><span>Minijuegos</span><b>${superados}<small>/${juegos.length}</small></b><small>superados</small></div>
    </div>
    <div class="profe-card"><b>★ Así es el examen:</b> <b>8 preguntas tipo test del Tema 1</b> (0,5 puntos cada una: <b>4 puntos</b>) y <b>2 diagramas E/R del Tema 2</b> (los otros <b>6 puntos</b>).
      Del test, lo que más pesa: <a href="#/l/organizacion">secuenciales, directos e indexados</a>, <a href="#/l/conceptos">los conceptos de BBDD</a>, <a href="#/l/funciones">las funciones del SGBD</a> y <a href="#/l/sql">los sublenguajes de SQL</a>.
      De los diagramas: <a href="#/l/participacion">participación y cardinalidad</a>, <a href="#/l/debiles">entidades débiles</a> y <a href="#/l/jerarquias">jerarquías</a>. ${examen() ? '' : '<span class="tenue">Si apuntas la fecha en el Calendario de Mi campus, aquí saldrá la cuenta atrás.</span>'}</div>
    <h2 class="sec-h">Elige cómo repasar</h2>
    <div class="modos">
      ${[['esencial', '⚡', 'Lo esencial', 'Lo que más cae en el examen, con un TL;DR al principio de cada lección y los ejercicios tipo examen.', E],
        ['completo', '📚', 'Temario en orden', 'Los dos temas de principio a fin, con todos los ejercicios y un minijuego al final de cada bloque.', T]].map(([k, ico, t, d, R]) => `
        <a class="modo-c ${modo() === k ? 'on' : ''}" data-set-modo="${k}" href="#/l/${R.sig.id}">
          <span class="modo-ico">${ico}</span><h3>${t}</h3><p>${d}</p>
          <div class="modo-meta"><span>${R.ls.length} lecciones</span><span>${R.ej.length} ejercicios</span><span>~${Math.round(R.min / 60 * 10) / 10} h</span></div>
          ${barra(R.pct)}<span class="btn ${modo() === k ? 'neon' : ''}">${R.pct ? 'Continuar' : 'Empezar'}: ${R.sig.num} ${esc(R.sig.titulo)} →</span></a>`).join('')}
    </div>
    <a class="examen-card" href="#/examen"><span class="modo-ico">📝</span><div><h3>Examen aleatorio</h3>
      <p>8 preguntas del Tema 1 sacadas de ${BANCO.length} y 2 diagramas E/R al azar con su solución y autoevaluación. Cada vez sale uno distinto.</p>
      ${ultimas.length ? `<p class="tenue peq">Tus últimas notas de test: ${ultimas.map(esc).join(' · ')}</p>` : ''}</div><span class="btn neon">Empezar →</span></a>
    <a class="examen-card er-card" href="#/er"><span class="modo-ico">◇</span><div><h3>Diagramas E/R resueltos</h3>
      <p>Los ${DIAGRAMAS.length} ejercicios de tus apuntes (UD 2 y «Ejercicios ER»): enunciado, pistas, un entrenador de participaciones y la solución dibujada.</p>
      <div class="mod-f">${barra(Math.round((dHechos / DIAGRAMAS.length) * 100))}<span>${dHechos}/${DIAGRAMAS.length}</span></div></div><span class="btn neon">Practicar →</span></a>
    ${[1, 2].map(t => `<h2 class="sec-h">${esc(TEMAS[t])}</h2><div class="mods">${MODULOS.filter(m => m.tema === t).map(tarjetaMod).join('')}</div>`).join('')}
    ${fallos.length ? `<h2 class="sec-h">Te costaron · vuelve a intentarlo</h2><div class="repaso-l">${fallos.slice(0, 12).map(e => `<a href="#/l/${e.lec.id}/${e.uid}"><span class="nv-n">${e.lec.num}</span>${esc(TIPOS[e.tipo])}: ${esc((e.enunciado || '').replace(/[`*]/g, '').slice(0, 80))}</a>`).join('')}</div>` : ''}
    <div class="home-links"><a class="btn" href="#/arcade">🕹 Todos los minijuegos</a><a class="btn" href="#/chuleta">🧾 Chuleta de los dos temas</a><a class="btn" href="../../../#/asignatura/bd">← Volver a Mi campus</a></div>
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
  if (b.er) return `<figure class="er-fig">${zoomER(svgER(b.er, b.pie))}${b.pie ? `<figcaption>${md(b.pie)}</figcaption>` : ''}</figure>`;
  if (b.widget) return `<div class="widget" data-w="${i}"><div class="w-h"><span class="w-tag">▶ Simulador</span><b>${esc(b.titulo || WIDGETS[b.widget][0])}</b><span class="w-sub">${esc(WIDGETS[b.widget][1])}</span></div><div class="w-b"></div></div>`;
  return '';
}
// Contenedor de un diagrama: se ajusta al ancho y con «Ampliar» se ve a tamaño real (con scroll en el móvil)
const zoomER = svg => `<div class="er-w">${svg}<button type="button" class="er-zoom" title="Ver a tamaño real">⤢</button></div>`;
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
    <div class="crumb"><a href="#/">BD//LAB</a> / Tema ${m.tema} / ${etiqueta(m)} · ${esc(m.corto)} / ${l.num}</div>
    ${idx < 0 ? `<div class="aviso">Esta lección es del <b>temario completo</b> (no está en Lo esencial). <button type="button" class="btn peq" data-set-modo="completo">Cambiar a Temario</button></div>` : ''}
    <div class="eyebrow">// Tema ${m.tema} · ${m.practica ? 'Parte práctica' : `Bloque ${m.num}`} · ${esc(m.titulo)}</div>
    <h1>${l.num} · ${esc(l.titulo)}</h1>
    <div class="chips">${l.esencial ? '<span class="chip ess">⚡ Esencial</span>' : '<span class="chip">📚 Temario completo</span>'}
      ${l.pag ? `<span class="chip">📄 UD ${m.tema} · diap. ${esc(l.pag)}</span>` : ''}<span class="chip">⏱ ${l.min} min</span><span class="chip">🧩 ${ejs.length} ejercicios</span></div>
    ${esen ? tldr(l, '⚡ TL;DR · lo que tienes que saber') : ''}
    <section class="teo">${bloques.map((b, i) => htmlBloque(b, i)).join('')}</section>
    ${esen ? '' : tldr(l, '▤ Resumen de la lección')}
    ${ejs.length ? `<h2 class="sec-h" id="ejercicios"><span>▶ Ejercicios</span><span class="sec-p">${p.hechos}/${p.total}</span></h2>
    <p class="tenue peq">Hazlos en orden. Si fallas, vuelve a intentarlo: cuenta como «hecho», y a la primera da más XP.</p>
    ${ejs.map((e, i) => htmlEj(e, i + 1)).join('')}` : ''}
    ${l.diagramas ? `<h2 class="sec-h">◇ Practica con diagramas</h2><div class="er-lista">${l.diagramas.map(id => tarjetaDia(DIA[id])).join('')}</div>` : ''}
    ${juego ? `<a class="juego-next" href="#/j/${juego.id}"><span>🕹</span><div><b>Cierra el bloque con un minijuego</b><small>${esc(juego.titulo)} · ${esc(juego.desc.replace(/\*\*/g, ''))}</small></div><span class="btn neon peq">Jugar →</span></a>` : ''}
    <nav class="pie">${prev ? `<a class="btn" href="#/l/${prev.id}">← ${prev.num} ${esc(prev.titulo)}</a>` : '<span></span>'}
      ${nextL ? `<a class="btn neon" href="#/l/${nextL.id}">${nextL.num} ${esc(nextL.titulo)} →</a>` : '<a class="btn neon" href="#/examen">📝 Fin del temario · Examen aleatorio</a>'}</nav>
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
    <div class="crumb"><a href="#/">BD//LAB</a> / <a href="#/arcade">Juegos</a> / ${etiqueta(m)} · ${esc(m.corto)}</div>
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
  const tipoJ = j => (j.tipo === 'parejas' ? 'Parejas' : j.tipo === 'orden' ? 'Secuencias' : 'Contrarreloj');
  app.innerHTML = `<div class="wrap"><div class="crumb"><a href="#/">BD//LAB</a> / Juegos</div>
    <div class="eyebrow">// Arcade</div><h1>🕹 Minijuegos</h1>
    <p class="tenue">Uno por bloque, para aplicar lo aprendido después de la teoría: contrarreloj con vidas, parejas y secuencias para ordenar. Supéralos para ganar 30 XP; luego intenta batir tu récord.</p>
    ${[1, 2].map(t => `<h2 class="sec-h">${esc(TEMAS[t])}</h2><div class="arcade">${Object.values(JUEGO).filter(j => j.mod.tema === t).map(j => { const g = juegoDe(j); return `<a class="arc-c" style="${estiloMod(j.mod)}" href="#/j/${j.id}">
      <span class="mod-n">${etiqueta(j.mod)} · ${tipoJ(j)}</span><h3>${esc(j.titulo)}</h3><p class="tenue peq">${md(j.desc)}</p>
      <div class="arc-f">${g?.superado ? '<span class="pass">SUPERADO ✓</span>' : '<span class="tenue peq">Sin superar</span>'}${g?.mejor ? `<span class="peq">Récord: <b>${g.mejor}</b></span>` : ''}</div></a>`; }).join('')}</div>`).join('')}</div>`;
  window.scrollTo(0, 0);
}

// ---------------------------------------------------------------- diagramas E/R
function tarjetaDia(d) {
  if (!d) return '';
  const h = diaDe(d)?.hecho;
  return `<a class="er-c ${h ? 'hecho' : ''}" href="#/er/${d.id}"><span class="mod-n">${esc(d.corto)} · ${NIVEL_DIA[d.nivel]}</span><b>${esc(d.titulo)}</b>
    <span class="er-c-f"><span class="nivel" title="Dificultad ${d.nivel}/3">${'●'.repeat(d.nivel)}${'○'.repeat(3 - d.nivel)}</span>${h ? '<span class="pass">HECHO ✓</span>' : ''}</span></a>`;
}
function vistaDiagramas() {
  const grupos = [[1, 'Cortos', 'Los ejercicios 1–19 de la UD 2: una o dos relaciones para fijar participaciones, reflexivas, dependencias y jerarquías.'],
    [2, 'Tipo examen', 'Enunciados de media página como los del examen: 4–7 entidades, atributos y algún caso especial.'],
    [3, 'Largos', 'Los más completos: muchas entidades y de todo un poco. Si te salen estos, el examen está hecho.']];
  app.innerHTML = `<div class="wrap"><div class="crumb"><a href="#/">BD//LAB</a> / Diagramas E/R</div>
    <div class="eyebrow">// Tema 2 · Práctica</div><h1>◇ Diagramas E/R resueltos</h1>
    <p class="lead">Todos los ejercicios de tus apuntes con una solución razonada. <b>Hazlos primero en papel</b>, pasa el entrenador de participaciones y luego compara con la solución.
      Antes de empezar, repasa <a href="#/l/metodo">el método paso a paso</a>.</p>
    <div class="caja nota"><span class="caja-t">ℹ Sobre las soluciones</span>No son del profe: son una solución razonada con la notación de tus apuntes. Cuando el enunciado deja dudas, la solución dice qué se ha supuesto. Si tu diagrama supone otra cosa razonable y lo explicas, también vale.</div>
    ${grupos.map(([n, t, d]) => { const ds = DIAGRAMAS.filter(x => x.nivel === n); return `<h2 class="sec-h"><span>${t}</span><span class="sec-p">${ds.filter(diaDe).length}/${ds.length}</span></h2><p class="tenue peq">${d}</p><div class="er-lista">${ds.map(tarjetaDia).join('')}</div>`; }).join('')}
  </div>`;
  window.scrollTo(0, 0);
}

const nomE = (d, k) => d.er.E[k]?.n || k;
const PARTS = ['0,1', '1,1', '0,n', '1,n'];
// Entrenador: para cada relación binaria (o reflexiva) se eligen las dos participaciones, la cardinalidad y si es de dependencia
function htmlEntrenador(d) {
  const rels = d.er.R.filter(r => r.c.length === 2);
  if (!rels.length) return '';
  const sel = (k, i) => `<select class="in er-sel" data-k="${k}" data-i="${i}"><option value="">(?,?)</option>${PARTS.map(p => `<option value="${p}">(${p})</option>`).join('')}</select>`;
  return `<div class="er-ent"><h3>🎯 Antes de mirar: ¿qué pondrías?</h3>
    <p class="tenue peq">Elige la participación que va <b>junto a cada entidad</b>, la cardinalidad y si la relación es de dependencia. Luego comprueba.</p>
    ${rels.map((r, k) => `<div class="er-fila" data-k="${k}">
      <div class="er-rel">${sel(k, 0)}<b>${esc(nomE(d, r.c[0][0]))}</b>${r.c[0][2]?.rol ? `<small>${esc(r.c[0][2].rol)}</small>` : ''}
        <span class="er-rombo">${esc(r.n.replace('\n', ' '))}</span>
        <b>${esc(nomE(d, r.c[1][0]))}</b>${r.c[1][2]?.rol ? `<small>${esc(r.c[1][2].rol)}</small>` : ''}${sel(k, 1)}</div>
      <div class="er-ops"><span class="seg">${['1:1', '1:N', 'N:M'].map(c => `<button type="button" data-card="${c}">${c}</button>`).join('')}</span>
        <span class="seg">${[['', 'Normal'], ['E', 'E'], ['I', 'I']].map(([v, t]) => `<button type="button" data-dep="${v}" class="${v === '' ? 'on' : ''}" title="${v ? `Dependencia de ${v === 'E' ? 'existencia' : 'identificación'}` : 'No es de dependencia'}">${t}</button>`).join('')}</span></div></div>`).join('')}
    ${d.er.R.some(r => r.c.length > 2) ? '<p class="tenue peq">La relación ternaria no entra en el entrenador: mírala en la solución.</p>' : ''}
    <div class="acc"><button type="button" class="btn neon peq" data-x="comprobar-er">Comprobar ▸</button><span class="er-res" aria-live="polite"></span></div></div>`;
}
function montarEntrenador(host, d) {
  const rels = d.er.R.filter(r => r.c.length === 2);
  host.addEventListener('click', ev => {
    const b = ev.target.closest('.er-fila .seg button');
    if (b) { b.parentElement.querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b)); b.closest('.er-fila').classList.remove('bien', 'mal'); return; }
    if (!ev.target.closest('[data-x="comprobar-er"]')) return;
    let ok = 0, tot = 0;
    host.querySelectorAll('.er-fila').forEach(f => {
      const r = rels[f.dataset.k];
      const marca = (el, bien) => { tot++; if (bien) ok++; el.classList.toggle('bien', bien); el.classList.toggle('mal', !bien); };
      f.querySelectorAll('.er-sel').forEach(s => marca(s, s.value === r.c[s.dataset.i][1]));
      const c = f.querySelector('[data-card].on'); marca(f.querySelector('[data-card]').parentElement, !!c && c.dataset.card === r.card);
      const dep = f.querySelector('[data-dep].on'); marca(f.querySelector('[data-dep]').parentElement, (dep?.dataset.dep || '') === (r.dep || ''));
    });
    host.querySelector('.er-res').innerHTML = ok === tot ? `<b class="pass">✔ ${ok}/${tot}: todo bien</b>` : `<b>${ok}/${tot}</b> bien. Lo rojo, revísalo con la solución (y mira los supuestos).`;
  });
}
function vistaDiagrama(id) {
  const d = DIA[id];
  if (!d) { location.hash = '#/er'; return; }
  const i = DIAGRAMAS.indexOf(d), prev = DIAGRAMAS[i - 1], next = DIAGRAMAS[i + 1], h = diaDe(d)?.hecho;
  app.innerHTML = `<div class="wrap er-v">
    <div class="crumb"><a href="#/">BD//LAB</a> / <a href="#/er">Diagramas E/R</a> / ${esc(d.corto)}</div>
    <div class="eyebrow">// ${esc(d.origen)} · ${NIVEL_DIA[d.nivel]}</div>
    <h1>${esc(d.titulo)}</h1>
    <div class="df-card"><div class="df-enun">${md(d.enunciado)}</div>
      ${d.pistas?.length ? `<details class="df-pistas"><summary>💡 Pistas (si te atascas)</summary><ul>${d.pistas.map(x => `<li>${md(x)}</li>`).join('')}</ul></details>` : ''}</div>
    ${htmlEntrenador(d)}
    <div class="acc"><button type="button" class="btn neon" data-x="sol">👀 Ver la solución</button>
      <button type="button" class="btn ${h ? 'on' : ''}" data-x="hecho">${h ? '✓ Hecho' : '☐ Marcar como hecho (+20 XP)'}</button></div>
    <section class="er-sol" hidden>
      <h2 class="sec-h">Solución</h2>
      ${zoomER(svgER(d.er, d.titulo))}
      ${d.supuestos?.length ? `<div class="caja profe"><span class="caja-t">✎ Supuestos de esta solución</span><ul>${d.supuestos.map(x => `<li>${md(x)}</li>`).join('')}</ul></div>` : ''}
      <h3>Lo que tiene que estar en tu diagrama</h3><ul class="er-claves">${d.claves.map(x => `<li>${md(x)}</li>`).join('')}</ul>
    </section>
    <nav class="pie">${prev ? `<a class="btn" href="#/er/${prev.id}">← ${esc(prev.corto)}</a>` : '<a class="btn" href="#/er">← Todos</a>'}
      ${next ? `<a class="btn neon" href="#/er/${next.id}">${esc(next.corto)}: ${esc(next.titulo)} →</a>` : '<a class="btn neon" href="#/examen">📝 Examen aleatorio →</a>'}</nav></div>`;
  montarEntrenador(app.querySelector('.er-v'), d);
  app.querySelector('.er-v').addEventListener('click', ev => {
    const x = ev.target.closest('[data-x]')?.dataset.x;
    if (x === 'sol') { const s = app.querySelector('.er-sol'); s.hidden = !s.hidden; ev.target.textContent = s.hidden ? '👀 Ver la solución' : '🙈 Ocultar la solución'; if (!s.hidden) s.scrollIntoView({ behavior: 'smooth' }); }
    if (x === 'hecho') {
      const antes = diaDe(d)?.hecho;
      guardarLab('er/' + d.id, antes ? { hecho: false, fecha: hoy() } : { hecho: true, fecha: hoy() });
      ev.target.textContent = antes ? '☐ Marcar como hecho (+20 XP)' : '✓ Hecho'; ev.target.classList.toggle('on', !antes);
      if (!antes) { pop(ev.target, '+20 XP'); toast(`◇ ${d.corto} hecho`); }
      pintarNav('er');
    }
  });
  window.scrollTo(0, 0);
}

// ---------------------------------------------------------------- examen aleatorio
// Parte 1: 8 preguntas del Tema 1 (0,5 cada una = 4 puntos), repartidas por bloques según lo que pesa cada uno.
// Parte 2: dos diagramas E/R del Tema 2 (3 puntos cada uno), con su solución y autoevaluación.
const TEMAS_EX = { B1: 'Ficheros', B2: 'Organización de ficheros', B3: 'Bases de datos', B4: 'Evolución y tipos', B5: 'SGBD y SQL' };
const REPARTO = { B1: 1, B2: 2, B3: 2, B4: 1, B5: 2 };
const N_TEST = Object.values(REPARTO).reduce((a, b) => a + b, 0), PUNTO = 0.5;
const RUBRICA = [
  ['Están **todas las entidades** y ninguna de más; las **débiles** con rectángulo doble', 0.75],
  ['Las **relaciones** unen las entidades correctas, con un **verbo**; las de dependencia con **E** o **I**', 0.75],
  ['**Participaciones** bien puestas en cada lado y **cardinalidades** correctas', 0.75],
  ['**Atributos** completos con la **clave subrayada**; los de relación en el rombo; opcionales y compuestos bien', 0.5],
  ['**Jerarquías** y casos especiales (reflexivas, ternarias) bien representados, o ninguno inventado si no hay', 0.25],
];
let EX = null;
const coma = x => (Math.round(x * 100) / 100).toFixed(2).replace(/\.?0+$/, '').replace('.', ',');
function vistaExamen() {
  app.innerHTML = `<div class="wrap examen"><div class="crumb"><a href="#/">BD//LAB</a> / Examen</div>
    <div class="eyebrow">// Simulacro</div><h1>📝 Examen aleatorio</h1>
    <p class="lead">Cada vez sale uno distinto. <b>Parte 1 · test</b>: ${N_TEST} preguntas del Tema 1 sacadas de ${BANCO.length}, a <b>0,5 puntos</b> cada una (<b>4 puntos</b>).
      <b>Parte 2 · diagramas E/R</b>: dos enunciados del Tema 2 que haces en papel y te autoevalúas sobre <b>3 puntos</b> cada uno.</p>
    <h2 class="sec-h">Parte 1 · Test del Tema 1</h2>
    <div class="ex-modos"><button type="button" class="btn peq" data-m="full">Como el examen · ${N_TEST}</button><button type="button" class="btn peq" data-m="largo">Repaso largo · 20</button>${Object.keys(TEMAS_EX).map(t => `<button type="button" class="btn peq" data-m="${t}" title="${TEMAS_EX[t]}">${t} · ${TEMAS_EX[t]}</button>`).join('')}</div>
    <label class="ex-inst"><input type="checkbox" id="ex-inst"> Corregir cada pregunta al momento, con la explicación (sin reloj)</label>
    <div class="ex-bar"><span id="ex-info"></span><span id="ex-reloj" class="ex-reloj" title="Reloj orientativo para el test: deja tiempo para los diagramas"></span>
      <span><button type="button" class="btn peq" id="ex-nuevo">Nuevo</button> <button type="button" class="btn neon peq" id="ex-corregir">Corregir</button></span></div>
    <ol class="ex-qs" id="ex-qs"></ol><div id="ex-res" class="ex-res" hidden aria-live="polite"></div>
    <h2 class="sec-h" id="df">Parte 2 · Dos diagramas E/R</h2>
    <div id="df-host"></div><div class="ex-total" id="ex-total"></div></div>`;
  EX = { modo: 'full', qs: [], marc: [], hecho: false, fin: 0, t: null, nota: null, df: [0, 0] };
  const $ = s => app.querySelector(s);
  const inst = () => $('#ex-inst').checked;
  const nuevo = () => {
    let list;
    if (EX.modo === 'full') {
      const by = {}; for (const q of BANCO) (by[q.t] ??= []).push(q);
      list = barajar(Object.keys(REPARTO).flatMap(t => barajar(by[t] || []).slice(0, REPARTO[t])));
      // que no salgan seguidas dos del mismo bloque, como en un examen bien hecho
      for (let k = 0; k < 500; k++) { const i = list.findIndex((q, i) => i && q.t === list[i - 1].t); if (i < 0) break; const j = Math.floor(Math.random() * list.length); [list[i], list[j]] = [list[j], list[i]]; }
    } else if (EX.modo === 'largo') list = barajar(BANCO).slice(0, 20);
    else list = barajar(BANCO.filter(q => q.t === EX.modo)).slice(0, 10);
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
    if (EX.modo === 'full' && !inst()) { EX.fin = Date.now() + 12 * 60e3; EX.t = setInterval(tic, 1000); tic(); }
    cuenta(); window.scrollTo(0, 0);
  };
  const tic = () => {
    const el = $('#ex-reloj'); if (!el) return clearInterval(EX.t);
    const s = Math.max(0, Math.round((EX.fin - Date.now()) / 1000));
    el.textContent = `⏱ ${pad(Math.floor(s / 60))}:${pad(s % 60)}`; el.classList.toggle('bajo', s < 120);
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
    const max = EX.qs.length * PUNTO, nota = ok * PUNTO, conResta = Math.max(0, nota - ko * PUNTO / 3);
    const by = {}; EX.qs.forEach((q, i) => { const r = by[q.t] ??= { n: 0, ok: 0 }; r.n++; if (EX.marc[i] >= 0 && q.o[EX.marc[i]].ok) r.ok++; });
    if (full) { EX.nota = nota; const p = leerJSON(PREF, {}); p.notas = [`${coma(nota)}/4`, ...(p.notas || [])].slice(0, 8); escribirJSON(PREF, p); }
    const notas = leerJSON(PREF, {}).notas || [];
    $('#ex-res').innerHTML = `<div class="ex-big">${ok} / ${EX.qs.length}</div>
      <p>Nota del test: <b>${coma(nota)} / ${coma(max)}</b> sin restar los fallos${ko ? ` · <span class="tenue">si cada fallo restara un tercio de pregunta: ${coma(conResta)}</span>` : ''}. ${ko} fallos y ${EX.qs.length - ok - ko} sin contestar.</p>
      <div class="tabla-w"><table class="tabla"><thead><tr><th>Bloque</th><th>Aciertos</th></tr></thead><tbody>${Object.keys(by).sort((a, b) => a.slice(1) - b.slice(1)).map(t => `<tr><td>${t} · ${TEMAS_EX[t]}</td><td>${by[t].ok} / ${by[t].n}${by[t].ok < by[t].n ? ` · <a class="lnk" href="#/l/${MODULOS[t.slice(1) - 1].lecciones[0].id}">repasar</a>` : ''}</td></tr>`).join('')}</tbody></table></div>
      <div class="acc"><button type="button" class="btn neon peq" data-x="nuevo">Nuevo test</button>${ok < EX.qs.length ? '<button type="button" class="btn peq" data-x="fallos">Repetir solo los fallos</button>' : ''}<button type="button" class="btn peq" data-x="ir-df">Ir a los diagramas ↓</button></div>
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
    if (x === 'ir-df') $('#df').scrollIntoView({ behavior: 'smooth' });
    if (x === 'fallos') { EX.modo = EX.modo === 'full' ? 'fallos' : EX.modo; montar(EX.qs.filter((q, i) => !(EX.marc[i] >= 0 && q.o[EX.marc[i]].ok)).map(q => BANCO.find(b => b.q === q.q))); }
    if (ev.target.closest('#ex-nuevo')) { if (EX.modo === 'fallos') EX.modo = 'full'; nuevo(); }
    if (ev.target.closest('#ex-corregir')) { const n = EX.marc.filter(m => m < 0).length; if (!n || confirm(`Te quedan ${n} sin contestar. ¿Corregir ya?`)) corregir(); }
  });
  $('#ex-inst').addEventListener('change', nuevo);
  nuevo();
  parteDiagramas($('#df-host'));
}

// Parte 2: dos diagramas al azar (tipo examen o largos), cada uno con pistas, reloj opcional, solución y autoevaluación.
function parteDiagramas(host) {
  const pool = DIAGRAMAS.filter(d => d.nivel >= 2);
  const azar = (sin = []) => { const ops = pool.filter(d => !sin.includes(d)); return ops[Math.floor(Math.random() * ops.length)]; };
  const ds = [azar()]; ds.push(azar(ds));
  const t = [null, null], fin = [0, 0];
  const pintar = k => {
    const d = ds[k], cont = host.querySelector(`[data-dk="${k}"]`);
    cont.innerHTML = `<article class="df-card"><div class="df-h"><span class="mod-n">Diagrama ${k + 1} · ${esc(d.origen)}</span><span class="nivel" title="Dificultad ${d.nivel}/3">${'●'.repeat(d.nivel)}${'○'.repeat(3 - d.nivel)}</span>
        <button type="button" class="btn peq" data-a="azar">🎲 Otro</button><button type="button" class="btn peq" data-a="reloj">${t[k] ? '⏹ Parar reloj' : '⏱ Reloj de 20 min'}</button><span class="df-reloj"></span></div>
      <h3>${esc(d.titulo)}</h3><div class="df-enun">${md(d.enunciado)}</div>
      <details class="df-pistas"><summary>💡 Pistas (si te atascas)</summary><ul>${d.pistas.map(x => `<li>${md(x)}</li>`).join('')}</ul></details>
      <details class="df-pistas df-sol"><summary>👀 Ver la solución</summary>${zoomER(svgER(d.er, d.titulo))}
        ${d.supuestos?.length ? `<p class="peq"><b>Supuestos:</b> ${d.supuestos.map(md).join(' ')}</p>` : ''}<p class="peq"><b>Lo que tiene que estar:</b></p><ul>${d.claves.map(x => `<li>${md(x)}</li>`).join('')}</ul>
        <p><a class="lnk" href="#/er/${d.id}">Abrirlo con el entrenador de participaciones →</a></p></details>
      <h4>Autoevaluación (orientativa, no es la rúbrica del profe)</h4>
      <div class="df-rub">${RUBRICA.map((r, i) => `<label class="chk"><input type="checkbox" data-r="${i}"> <span>${md(r[0])} <b class="tenue">(${coma(r[1])})</b></span></label>`).join('')}</div>
      <p class="df-nota"></p></article>`;
    nota(k); if (t[k]) tic(k);
  };
  const nota = k => {
    const cont = host.querySelector(`[data-dk="${k}"]`);
    const v = [...cont.querySelectorAll('[data-r]')].reduce((a, c) => a + (c.checked ? RUBRICA[c.dataset.r][1] : 0), 0);
    cont.querySelector('.df-nota').innerHTML = `Diagrama ${k + 1}: <b>${coma(v)} / 3</b>`;
    if (EX) EX.df[k] = v;
    pintarTotal();
  };
  const tic = k => {
    const el = host.querySelector(`[data-dk="${k}"] .df-reloj`); if (!el || !t[k]) return clearInterval(t[k]);
    const s = Math.max(0, Math.round((fin[k] - Date.now()) / 1000));
    el.textContent = `${pad(Math.floor(s / 60))}:${pad(s % 60)}`; el.classList.toggle('bajo', s < 180);
    if (!s) { clearInterval(t[k]); t[k] = null; toast(`⏱ Tiempo del diagrama ${k + 1}`); }
  };
  host.innerHTML = `<p class="tenue">Hazlos en <b>papel</b>, sin mirar la solución, y luego marca lo que has cumplido. Salen de los ejercicios de tus apuntes «tipo examen» y «largos».</p><div data-dk="0"></div><div data-dk="1"></div>`;
  host.addEventListener('click', ev => {
    const a = ev.target.closest('[data-a]')?.dataset.a; if (!a) return;
    const k = Number(ev.target.closest('[data-dk]').dataset.dk);
    if (a === 'azar') { ds[k] = azar(ds); if (t[k]) { clearInterval(t[k]); t[k] = null; } pintar(k); }
    if (a === 'reloj') { if (t[k]) { clearInterval(t[k]); t[k] = null; } else { fin[k] = Date.now() + 20 * 60e3; t[k] = setInterval(() => tic(k), 1000); } pintar(k); }
  });
  host.addEventListener('change', ev => { if (ev.target.matches('[data-r]')) nota(Number(ev.target.closest('[data-dk]').dataset.dk)); });
  pintar(0); pintar(1);
}
function pintarTotal() {
  const el = app.querySelector('#ex-total'); if (!el || !EX) return;
  const df = EX.df[0] + EX.df[1];
  el.innerHTML = EX.nota != null ? `<b>Nota estimada del examen:</b> ${coma(EX.nota)} (test) + ${coma(EX.df[0])} + ${coma(EX.df[1])} (diagramas) = <b>${coma(EX.nota + df)} / 10</b>` : `<span class="tenue peq">Cuando corrijas el test «como el examen», aquí verás la nota estimada con los dos diagramas. De momento, diagramas: <b>${coma(df)} / 6</b>.</span>`;
}

// ---------------------------------------------------------------- chuleta
function vistaChuleta() {
  app.innerHTML = `<div class="wrap chuleta"><div class="crumb"><a href="#/">BD//LAB</a> / Chuleta</div>
    <div class="eyebrow">// Repaso exprés</div><h1>Chuleta de los dos temas</h1>
    <p class="tenue">Los resúmenes de todas las lecciones, en orden. ⚡ = está en Lo esencial. <button type="button" class="btn peq" onclick="print()">🖨 Imprimir</button></p>
    ${MODULOS.map((m, k) => `${!k || MODULOS[k - 1].tema !== m.tema ? `<h2 class="sec-h">${esc(TEMAS[m.tema])}</h2>` : ''}<section class="ch-mod" style="${estiloMod(m)}"><h2><span class="mod-n">${etiqueta(m)}</span> ${esc(m.titulo)}</h2>
      <div class="ch-grid">${m.lecciones.map(l => `<div class="ch-l"><h4><a href="#/l/${l.id}">${l.num} ${esc(l.titulo)}</a> ${l.esencial ? '⚡' : ''}</h4><ul>${l.resumen.map(x => `<li>${md(x)}</li>`).join('')}</ul></div>`).join('')}</div></section>`).join('')}
  </div>`;
  window.scrollTo(0, 0);
}

// ---------------------------------------------------------------- router y barra superior
function render() {
  const [, a, b, c] = (location.hash.slice(1) || '/').split('/');
  document.body.classList.remove('nav-abierto');
  clearInterval(EX?.t);
  if (a === 'l') { vistaLeccion(b, c); pintarNav(LEC[b]); document.title = `${LEC[b]?.num ?? ''} ${LEC[b]?.titulo ?? ''} · BD//LAB`; return; }
  if (a === 'j') { vistaJuego(b); pintarNav(JUEGO[b]); document.title = `${JUEGO[b]?.titulo ?? 'Juego'} · BD//LAB`; return; }
  if (a === 'er') { if (b) vistaDiagrama(b); else vistaDiagramas(); pintarNav('er'); document.title = `${b && DIA[b] ? DIA[b].titulo : 'Diagramas E/R'} · BD//LAB`; return; }
  if (a === 'chuleta') vistaChuleta();
  else if (a === 'examen') vistaExamen();
  else if (a === 'arcade') vistaArcade();
  else vistaInicio();
  pintarNav(null);
  document.title = 'BD//LAB · Base de datos · Mi campus';
}

addEventListener('hashchange', render);
document.addEventListener('click', ev => {
  const z = ev.target.closest('.er-zoom');
  if (z) { z.parentElement.classList.toggle('real'); z.textContent = z.parentElement.classList.contains('real') ? '⤡' : '⤢'; return; }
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
