// SYS//LAB · Sistemas informáticos interactivo dentro de Mi campus (examen del 1.er trimestre: temas 1–7 y 9).
// Mismo diseño que JAVA//LAB (Programación). Dos modos sobre el mismo contenido: "esencial" (pistas del profe
// y lo que más cae) y "completo" (todo el temario en orden). Después de cada tema, minijuegos.
// El progreso va en el progreso del campus (clave `lab`, con el prefijo `si/`), así se sincroniza como lo demás.
import { esc, md, barajar } from '../../programacion/lab/java.js';
import { montarWidget, WIDGETS } from './widgets.js';
import { montarJuego } from './juegos.js';
import { BANCO } from './banco.js';
import t1 from './temario/t1.js';
import t2 from './temario/t2.js';
import t3 from './temario/t3.js';
import t4 from './temario/t4.js';
import t5 from './temario/t5.js';
import t6 from './temario/t6.js';
import t7 from './temario/t7.js';
import t9 from './temario/t9.js';

const MODULOS = [t1, t2, t3, t4, t5, t6, t7, t9];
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
const CLAVE = 'gonzaloading-campus-v1', VISTA = 'gonzaloading-vista', PREF = 'gonzaloading-syslab';
const leerJSON = (k, d) => { try { return JSON.parse(localStorage.getItem(k) || 'null') ?? d; } catch { return d; } };
const pad = n => String(n).padStart(2, '0');
const hoy = () => { const d = new Date(); return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`; };
let lab = leerJSON(CLAVE, {}).lab || {};
function guardarLab(k, v) {
  // Se relee justo antes de escribir para no pisar nada del campus
  const s = leerJSON(CLAVE, {}) || {};
  s.v ??= 1; s.lab = { ...(s.lab || {}), ['si/' + k]: v };
  s.dias ||= {}; const h = hoy(); s.dias[h] = (s.dias[h] || 0) + 1;
  localStorage.setItem(CLAVE, JSON.stringify(s)); lab = s.lab;
}
const estadoEj = e => lab['si/ej/' + e.uid]?.estado;
const juegoDe = j => lab['si/juego/' + j.id];

const pref = leerJSON(PREF, {});
const modo = () => pref.modo || 'esencial';
const setModo = m => { pref.modo = m; localStorage.setItem(PREF, JSON.stringify(pref)); };
const leccionesModo = () => (modo() === 'completo' ? TODAS : TODAS.filter(l => l.esencial));
const ejerciciosModo = l => (modo() === 'completo' || !l.esencial ? l.ejercicios : l.ejercicios.filter(e => e.e));
const progLec = l => { const ej = ejerciciosModo(l); return { hechos: ej.filter(estadoEj).length, total: ej.length }; };

function xp() {
  let x = 0;
  for (const e of Object.values(EJ)) { const s = estadoEj(e); if (s === 'correcto') x += 10; else if (s === 'hecho') x += 5; }
  for (const j of Object.values(JUEGO)) if (juegoDe(j)?.superado) x += 30;
  return x;
}
const NIVELES = ['Bit suelto', 'Byte completo', 'Montador novato', 'Domador de la BIOS', 'Maestro del Dual Channel', 'Particionador experto', 'Cazador de malware', 'Arquitecto Von Neumann', 'Listo para el examen'];
const nivel = x => { const n = Math.min(NIVELES.length - 1, Math.floor(x / 150)); return { n: n + 1, nombre: NIVELES[n], pct: Math.round(((x % 150) / 150) * 100) }; };

// Próximo examen de Sistemas guardado en el campus (Calendario)
function examen() {
  const ex = (leerJSON(CLAVE, {}).examenes || []).filter(e => e.asig === 'sistemas' && e.fecha >= hoy()).sort((a, b) => a.fecha.localeCompare(b.fecha))[0];
  if (!ex) return null;
  const f = new Date(`${ex.fecha}T${ex.hora || '08:00'}`);
  return f > new Date() ? { f, titulo: ex.titulo || 'Examen de Sistemas informáticos' } : null;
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
const CAJAS = { clave: '◆ Clave · lo que tienes que saber', profe: '★ Pista del profe', trampa: '⚠ Trampa típica', truco: '✦ Truco', nota: 'ℹ Ojo', extra: '+ Ampliación · no viene en tus apuntes', ejemplo: '▸ Ejemplo' };
const TIPOS = { test: 'Test', escribe: 'Escribe', ordenar: 'Ordena', clasificar: 'Clasifica', caso: 'Caso práctico' };

// ---------------------------------------------------------------- menú lateral
function pintarNav(actual) {
  nav.innerHTML = `<div class="nv-top"><a href="#/" class="${!actual ? 'on' : ''}">⌂ Inicio</a><a href="#/examen">📝 Examen</a><a href="#/arcade">🕹 Juegos</a><a href="#/chuleta">🧾 Chuleta</a></div>
    ${MODULOS.map(m => {
      const ls = leccionesModo().filter(l => l.mod === m);
      if (!ls.length) return '';
      const t = ls.reduce((a, l) => { const p = progLec(l); return [a[0] + p.hechos, a[1] + p.total]; }, [0, 0]);
      return `<div class="nv-mod" style="${estiloMod(m)}"><div class="nv-mod-h"><i></i>T${m.num} · ${esc(m.corto)}<span>${t[1] ? Math.round((t[0] / t[1]) * 100) : 0}%</span></div>
        ${ls.map(l => { const p = progLec(l), ok = p.total && p.hechos === p.total; return `<a class="nv-l ${actual === l ? 'on' : ''}" href="#/l/${l.id}">
          <span class="nv-n">${l.num}</span><span class="nv-t">${esc(l.titulo)}</span>${l.profe ? '<span class="nv-git" title="Pista del profe">★</span>' : ''}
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
      <div class="hero-term"><span class="p-arrow">➜</span> <span class="typed" data-typed="sudo ./examen-si --trimestre 1 --temas 1-7,9"></span><span class="cursor"></span></div>
      <h1>Sistemas informáticos,<br><span class="grad">desmontado pieza a pieza.</span></h1>
      <p class="lead">Toda la teoría del 1.<sup>er</sup> trimestre (temas 1–7 y 9; el 8 no entra) con <b>simuladores</b> para lo difícil,
        <b>${todos.length} ejercicios</b> después de cada lección, <b>${juegos.length} minijuegos</b> para cerrar cada tema y un <b>examen aleatorio</b> con el formato real.</p>
      <div class="cuenta-w"></div>
    </section>
    <div class="stats">
      <div class="stat"><span>Nivel ${nv.n}</span><b>${x} XP</b><small>${esc(nv.nombre)}</small>${barra(nv.pct)}</div>
      <div class="stat"><span>Ejercicios</span><b>${hechos.length}<small>/${todos.length}</small></b><small>completados</small></div>
      <div class="stat"><span>A la primera</span><b>${hechos.length ? Math.round((primera / hechos.length) * 100) : 0}%</b><small>${primera} sin fallar</small></div>
      <div class="stat"><span>Minijuegos</span><b>${superados}<small>/${juegos.length}</small></b><small>superados</small></div>
    </div>
    <div class="profe-card"><b>★ Las pistas del profe.</b> Entran seguro: <a href="#/l/turing">Turing (solo teoría)</a>, <a href="#/l/a-decimal">conversiones</a> y <a href="#/l/agrupar">las tablitas</a>,
      <a href="#/l/refrigeracion">refrigeración</a>, <a href="#/l/cpu">núcleos</a>, <a href="#/l/dual">Dual Channel</a> y <a href="#/l/particiones">MBR y GPT</a>.
      Examen: <b>30 preguntas tipo test</b> (6 puntos, 3–4 por tema) y <b>4 a desarrollar</b> (4 puntos), en 1 hora. El T1 seguramente no entra.</div>
    <h2 class="sec-h">Elige cómo repasar</h2>
    <div class="modos">
      ${[['esencial', '⚡', 'Lo esencial', 'Las pistas del profe y lo que más cae, con el resumen de cada lección y los ejercicios tipo examen.', E],
        ['completo', '📚', 'Temario en orden', 'Del tema 1 al 9, toda la teoría con todos los ejercicios y un minijuego al final de cada tema.', T]].map(([k, ico, t, d, R]) => `
        <a class="modo-c ${modo() === k ? 'on' : ''}" data-set-modo="${k}" href="#/l/${R.sig.id}">
          <span class="modo-ico">${ico}</span><h3>${t}</h3><p>${d}</p>
          <div class="modo-meta"><span>${R.ls.length} lecciones</span><span>${R.ej.length} ejercicios</span><span>~${Math.round(R.min / 60 * 10) / 10} h</span></div>
          ${barra(R.pct)}<span class="btn ${modo() === k ? 'neon' : ''}">${R.pct ? 'Continuar' : 'Empezar'}: ${R.sig.num} ${esc(R.sig.titulo)} →</span></a>`).join('')}
    </div>
    <a class="examen-card" href="#/examen"><span class="modo-ico">📝</span><div><h3>Examen aleatorio</h3>
      <p>30 preguntas sacadas de ${BANCO.length}, repartidas por tema como en el real, con 1 hora de reloj. O 10 de un solo tema.</p>
      ${ultimas.length ? `<p class="tenue peq">Tus últimas notas de test: ${ultimas.map(esc).join(' · ')}</p>` : ''}</div><span class="btn neon">Empezar →</span></a>
    <h2 class="sec-h">Temas</h2>
    <div class="mods">${MODULOS.map(m => {
      const ej = m.lecciones.flatMap(l => ejerciciosModo(l)), h = ej.filter(estadoEj).length, p = ej.length ? Math.round((h / ej.length) * 100) : 0;
      const l0 = leccionesModo().find(l => l.mod === m) || m.lecciones[0];
      return `<a class="mod-c" style="${estiloMod(m)}" href="#/l/${l0.id}"><span class="mod-n">T${m.num}</span><h3>${esc(m.titulo)}</h3>
        <p class="tenue peq">${esc(m.desc)}</p><div class="mod-f">${barra(p)}<span>${h}/${ej.length}</span></div></a>`;
    }).join('')}</div>
    ${fallos.length ? `<h2 class="sec-h">Te costaron · vuelve a intentarlo</h2><div class="repaso-l">${fallos.slice(0, 12).map(e => `<a href="#/l/${e.lec.id}/${e.uid}"><span class="nv-n">${e.lec.num}</span>${esc(TIPOS[e.tipo])}: ${esc((e.enunciado || '').replace(/[`*]/g, '').slice(0, 80))}</a>`).join('')}</div>` : ''}
    <div class="home-links"><a class="btn" href="#/arcade">🕹 Todos los minijuegos</a><a class="btn" href="#/chuleta">🧾 Chuleta de todo el temario</a><a class="btn" href="../../../#/asignatura/sistemas">← Volver a Mi campus</a></div>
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
  // al acabar la última lección de un tema, el siguiente paso es su minijuego
  const ultimaDelTema = !nextL || nextL.mod !== m, juego = ultimaDelTema && m.juegos?.[0];
  const ejs = ejerciciosModo(l), bloques = l.teoria.filter(b => modo() === 'completo' || !b.completo);
  const p = progLec(l), esen = modo() === 'esencial';
  app.innerHTML = `<div class="wrap" style="${estiloMod(m)}">
    <div class="crumb"><a href="#/">SYS//LAB</a> / T${m.num} · ${esc(m.corto)} / ${l.num}</div>
    ${idx < 0 ? `<div class="aviso">Esta lección es del <b>temario completo</b> (no está en Lo esencial). <button type="button" class="btn peq" data-set-modo="completo">Cambiar a Temario</button></div>` : ''}
    <div class="eyebrow">// T${m.num} · ${esc(m.titulo)}</div>
    <h1>${l.num} · ${esc(l.titulo)}</h1>
    <div class="chips">${l.esencial ? '<span class="chip ess">⚡ Esencial</span>' : '<span class="chip">📚 Temario completo</span>'}
      ${l.profe ? '<span class="chip git">★ Pista del profe</span>' : ''}<span class="chip">⏱ ${l.min} min</span><span class="chip">🧩 ${ejs.length} ejercicios</span></div>
    ${esen ? tldr(l, '⚡ TL;DR · lo que tienes que saber') : ''}
    <section class="teo">${bloques.map((b, i) => htmlBloque(b, i)).join('')}</section>
    ${esen ? '' : tldr(l, '▤ Resumen de la lección')}
    <h2 class="sec-h" id="ejercicios"><span>▶ Ejercicios</span><span class="sec-p">${p.hechos}/${p.total}</span></h2>
    <p class="tenue peq">Hazlos en orden. Si fallas, vuelve a intentarlo: cuenta como «hecho», y a la primera da más XP.</p>
    ${ejs.map((e, i) => htmlEj(e, i + 1)).join('')}
    ${juego ? `<a class="juego-next" href="#/j/${juego.id}"><span>🕹</span><div><b>Cierra el tema ${m.num} con un minijuego</b><small>${esc(juego.titulo)} · ${esc(juego.desc)}</small></div><span class="btn neon peq">Jugar →</span></a>` : ''}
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
// escribe:    { enunciado, respuesta: 'x' | ['x','y'], explicacion }   (sin distinguir mayúsculas ni espacios)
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
      ${e.profe ? '<span class="prof" title="Sobre una pista del profe">★ pista del profe</span>' : ''}
      ${modo() === 'completo' && e.e && e.lec.esencial ? '<span class="ess" title="También está en Lo esencial">⚡</span>' : ''}
      <span class="ej-est">${est === 'correcto' ? '<span class="pass">PASS ✓</span>' : est === 'hecho' ? '<span class="retry">HECHO</span>' : ''}</span></header>
    <div class="ej-b">
      <div class="enun">${md(e.enunciado)}</div>
      ${cuerpo}<div class="fb" aria-live="polite"></div>
      ${e.explicacion ? `<div class="expl" hidden><b>¿Por qué?</b> ${md(e.explicacion)}</div>` : ''}
    </div></article>`;
}

const norm = s => String(s).trim().toLowerCase().replace(/\s+/g, '').replace(/^0+(?=.)/, '');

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
      [].concat(e.respuesta).some(r => norm(r) === norm(v)) ? resolver(fallos === 0) : fallo('✗ No es eso. Revisa el procedimiento paso a paso.');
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
    <div class="crumb"><a href="#/">SYS//LAB</a> / <a href="#/arcade">Juegos</a> / T${m.num} · ${esc(m.corto)}</div>
    <div class="eyebrow">// Minijuego · T${m.num}</div>
    <h1>🕹 ${esc(j.titulo)}</h1>
    <p class="lead">${md(j.desc)}</p>
    <div class="juego-host"></div>
    <nav class="pie"><a class="btn" href="#/l/${m.lecciones[m.lecciones.length - 1].id}">← Volver al tema ${m.num}</a>
      ${sig ? `<a class="btn neon" href="#/l/${sig.lecciones[0].id}">Tema ${sig.num}: ${esc(sig.corto)} →</a>` : '<a class="btn neon" href="#/examen">📝 Examen aleatorio →</a>'}</nav>
  </div>`;
  montarJuego(app.querySelector('.juego-host'), j, {
    mejor: g?.mejor,
    onFin: (puntos, superado) => {
      const antes = juegoDe(j) || {};
      const nuevo = { mejor: Math.max(antes.mejor || 0, puntos), superado: !!(antes.superado || superado), fecha: hoy() };
      if (j.menosEsMejor) nuevo.mejor = antes.mejor ? Math.min(antes.mejor, puntos) : puntos;
      if (j.menosEsMejor && !superado) nuevo.mejor = antes.mejor || 0;
      guardarLab('juego/' + j.id, nuevo);
      if (superado && !antes.superado) { pop(app.querySelector('.juego-host'), '+30 XP'); toast(`🏆 ${j.titulo} superado`); }
      pintarNav(j);
      return nuevo.mejor;
    },
  });
  window.scrollTo(0, 0);
}
function vistaArcade() {
  app.innerHTML = `<div class="wrap"><div class="crumb"><a href="#/">SYS//LAB</a> / Juegos</div>
    <div class="eyebrow">// Arcade</div><h1>🕹 Minijuegos</h1>
    <p class="tenue">Uno o dos por tema, para aplicar lo aprendido después de la teoría. Supéralos para ganar 30 XP; luego intenta batir tu récord.</p>
    <div class="arcade">${Object.values(JUEGO).map(j => { const g = juegoDe(j); return `<a class="arc-c" style="${estiloMod(j.mod)}" href="#/j/${j.id}">
      <span class="mod-n">T${j.mod.num}</span><h3>${esc(j.titulo)}</h3><p class="tenue peq">${md(j.desc)}</p>
      <div class="arc-f">${g?.superado ? '<span class="pass">SUPERADO ✓</span>' : '<span class="tenue peq">Sin superar</span>'}${g?.mejor ? `<span class="peq">Récord: <b>${g.mejor}${j.menosEsMejor ? ' s' : ''}</b></span>` : ''}</div></a>`; }).join('')}</div></div>`;
  window.scrollTo(0, 0);
}

// ---------------------------------------------------------------- examen aleatorio
const TEMAS_EX = { T1: 'Introducción', T2: 'Numeración', T3: 'Componentes', T4: 'Caja, refrigeración y fuente', T5: 'Placa base y procesador', T6: 'Memoria y discos', T7: 'Periféricos', T9: 'Software' };
let EX = null;
function vistaExamen() {
  app.innerHTML = `<div class="wrap examen"><div class="crumb"><a href="#/">SYS//LAB</a> / Examen</div>
    <div class="eyebrow">// Simulacro</div><h1>📝 Examen aleatorio</h1>
    <p class="lead">Cada vez sale un test distinto, de <b>${BANCO.length} preguntas</b> (las de los simulacros y el dosier de tus apuntes).
      El completo es como el real: <b>30 preguntas</b>, 2 del T1 y 4 de cada otro tema, <b>1 hora</b>, y se corrige al final. Los fallos no restan.</p>
    <div class="ex-modos"><button type="button" class="btn peq" data-m="full">Examen completo · 30</button>${Object.keys(TEMAS_EX).map(t => `<button type="button" class="btn peq" data-m="${t}" title="${TEMAS_EX[t]}">${t}</button>`).join('')}</div>
    <label class="ex-inst"><input type="checkbox" id="ex-inst"> Corregir cada pregunta al momento, con la explicación (sin reloj)</label>
    <div class="ex-bar"><span id="ex-info"></span><span id="ex-reloj" class="ex-reloj"></span>
      <span><button type="button" class="btn peq" id="ex-nuevo">Nuevo</button> <button type="button" class="btn neon peq" id="ex-corregir">Corregir</button></span></div>
    <ol class="ex-qs" id="ex-qs"></ol><div id="ex-res" class="ex-res" hidden aria-live="polite"></div>
    <p class="tenue peq">Recuerda la parte 2 del examen: 4 preguntas a desarrollar (1 punto cada una). Practícalas con los <a href="../../../#/asignatura/sistemas/casos">casos prácticos</a> del campus.</p></div>`;
  EX = { modo: 'full', qs: [], marc: [], hecho: false, fin: 0, t: null };
  const $ = s => app.querySelector(s);
  const inst = () => $('#ex-inst').checked;
  const nuevo = () => {
    let list;
    if (EX.modo === 'full') {
      const by = {}; for (const q of BANCO) (by[q.t] ??= []).push(q);
      list = Object.keys(TEMAS_EX).flatMap(t => barajar(by[t] || []).slice(0, t === 'T1' ? 2 : 4));
      list = barajar(list);
      for (let k = 0; k < 500; k++) { const i = list.findIndex((q, i) => i && q.t === list[i - 1].t); if (i < 0) break; const j = Math.floor(Math.random() * list.length); [list[i], list[j]] = [list[j], list[i]]; }
    } else list = barajar(BANCO.filter(q => q.t === EX.modo)).slice(0, 10);
    montar(list);
  };
  const montar = list => {
    EX.qs = list.map(q => { let o = q.o.map((t, i) => ({ t, ok: i === 0 })); o = q.n ? o.sort((a, b) => parseFloat(a.t.replace(',', '.')) - parseFloat(b.t.replace(',', '.'))) : barajar(o); return { ...q, o }; });
    EX.marc = EX.qs.map(() => -1); EX.hecho = false;
    app.querySelectorAll('.ex-modos .btn').forEach(b => b.classList.toggle('neon', b.dataset.m === EX.modo));
    $('#ex-qs').innerHTML = EX.qs.map((q, i) => `<li class="ex-q" data-i="${i}"><div class="ex-qh"><span class="ex-n">${i + 1}</span><span>${esc(q.q)}</span><span class="ex-ref">${esc(q.r)}</span></div>
      <div class="ops">${q.o.map((o, k) => `<button type="button" class="op" data-k="${k}"><span class="op-l">${'abcd'[k]}</span><span>${esc(o.t)}</span></button>`).join('')}</div><div class="expl" hidden></div></li>`).join('');
    $('#ex-res').hidden = true; $('#ex-corregir').hidden = inst();
    clearInterval(EX.t); $('#ex-reloj').textContent = '';
    if (EX.modo === 'full' && !inst()) { EX.fin = Date.now() + 3600e3; EX.t = setInterval(tic, 1000); tic(); }
    cuenta(); window.scrollTo(0, 0);
  };
  const tic = () => {
    const el = $('#ex-reloj'); if (!el) return clearInterval(EX.t);
    const s = Math.max(0, Math.round((EX.fin - Date.now()) / 1000));
    el.textContent = `${pad(Math.floor(s / 60))}:${pad(s % 60)}`; el.classList.toggle('bajo', s < 300);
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
    x.innerHTML = (m < 0 ? `<b>Sin contestar.</b> Era la ${'abcd'[buena]}. ` : q.o[m].ok ? '<b>Bien.</b> ' : `<b>Era la ${'abcd'[buena]}.</b> `) + esc(q.e || '');
    x.hidden = false;
  };
  const corregir = () => {
    if (EX.hecho) return; EX.hecho = true; clearInterval(EX.t);
    EX.qs.forEach((q, i) => mostrar(i));
    const ok = aciertos(), ko = EX.marc.filter((m, i) => m >= 0 && !EX.qs[i].o[m].ok).length, full = EX.modo === 'full' && EX.qs.length === 30;
    const nota = (ok * 0.2).toFixed(1).replace('.', ',');
    const by = {}; EX.qs.forEach((q, i) => { const r = by[q.t] ??= { n: 0, ok: 0 }; r.n++; if (EX.marc[i] >= 0 && q.o[EX.marc[i]].ok) r.ok++; });
    if (full) { const p = leerJSON(PREF, {}); p.notas = [nota, ...(p.notas || [])].slice(0, 8); localStorage.setItem(PREF, JSON.stringify(p)); }
    const notas = leerJSON(PREF, {}).notas || [];
    $('#ex-res').innerHTML = `<div class="ex-big">${ok} / ${EX.qs.length}</div>
      ${full ? `<p>Nota del test: <b>${nota} / 6</b> (aciertos × 0,2).</p>` : ''}<p>${ko} fallos y ${EX.qs.length - ok - ko} sin contestar.</p>
      <div class="tabla-w"><table class="tabla"><thead><tr><th>Tema</th><th>Aciertos</th></tr></thead><tbody>${Object.keys(by).sort((a, b) => a.slice(1) - b.slice(1)).map(t => `<tr><td>${t} · ${TEMAS_EX[t]}</td><td>${by[t].ok} / ${by[t].n}</td></tr>`).join('')}</tbody></table></div>
      <div class="acc"><button type="button" class="btn neon peq" data-x="nuevo">Nuevo examen</button>${ok < EX.qs.length ? '<button type="button" class="btn peq" data-x="fallos">Repetir solo los fallos</button>' : ''}</div>
      ${full && notas.length ? `<p class="tenue peq">Tus últimas notas de test: ${notas.join(' · ')}</p>` : ''}`;
    $('#ex-res').hidden = false; $('#ex-corregir').hidden = true; cuenta();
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
}

// ---------------------------------------------------------------- chuleta
function vistaChuleta() {
  app.innerHTML = `<div class="wrap chuleta"><div class="crumb"><a href="#/">SYS//LAB</a> / Chuleta</div>
    <div class="eyebrow">// Repaso exprés</div><h1>Chuleta de todo el temario</h1>
    <p class="tenue">Los resúmenes de todas las lecciones, en orden. ⚡ = está en Lo esencial · ★ = pista del profe. <button type="button" class="btn peq" onclick="print()">🖨 Imprimir</button></p>
    ${MODULOS.map(m => `<section class="ch-mod" style="${estiloMod(m)}"><h2><span class="mod-n">T${m.num}</span> ${esc(m.titulo)}</h2>
      <div class="ch-grid">${m.lecciones.map(l => `<div class="ch-l"><h4><a href="#/l/${l.id}">${l.num} ${esc(l.titulo)}</a> ${l.esencial ? '⚡' : ''}${l.profe ? '★' : ''}</h4><ul>${l.resumen.map(x => `<li>${md(x)}</li>`).join('')}</ul></div>`).join('')}</div></section>`).join('')}
  </div>`;
  window.scrollTo(0, 0);
}

// ---------------------------------------------------------------- router y barra superior
function render() {
  const [, a, b, c] = (location.hash.slice(1) || '/').split('/');
  document.body.classList.remove('nav-abierto');
  clearInterval(EX?.t);
  if (a === 'l') { vistaLeccion(b, c); pintarNav(LEC[b]); document.title = `${LEC[b]?.num ?? ''} ${LEC[b]?.titulo ?? ''} · SYS//LAB`; return; }
  if (a === 'j') { vistaJuego(b); pintarNav(JUEGO[b]); document.title = `${JUEGO[b]?.titulo ?? 'Juego'} · SYS//LAB`; return; }
  if (a === 'chuleta') vistaChuleta();
  else if (a === 'examen') vistaExamen();
  else if (a === 'arcade') vistaArcade();
  else vistaInicio();
  pintarNav(null);
  document.title = 'SYS//LAB · Sistemas informáticos · Mi campus';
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
  if (ev.target.closest('#menu')) document.body.classList.toggle('nav-abierto');
  else if (!ev.target.closest('#nav')) document.body.classList.remove('nav-abierto');
  if (ev.target.closest('#tema')) {
    const v = leerJSON(VISTA, {}) || {}, nuevo = document.documentElement.dataset.tema === 'oscuro' ? 'claro' : 'oscuro';
    v.tema = nuevo; localStorage.setItem(VISTA, JSON.stringify(v)); document.documentElement.dataset.tema = nuevo;
  }
});
addEventListener('storage', ev => { if (ev.key === CLAVE) { lab = leerJSON(CLAVE, {}).lab || {}; pintarXP(); } });
render();
