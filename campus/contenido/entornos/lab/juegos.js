// Minijuegos de DEV//LAB. Reutiliza el contrarreloj de SYS//LAB ('rapido', con grupos+items o gen) y añade dos:
//  · tipo 'parejas': { pares: [[término, definición], ...] } → 3 rondas de 5 parejas. +10 por pareja, −4 por fallo y bonus por rapidez.
//  · tipo 'orden':   { secuencias: [{ titulo, pasos: [...] }] } → 5 rondas: toca los pasos en orden. +10 por paso, −5 por fallo y bonus.
import { esc, md, barajar } from '../../programacion/lab/java.js';
import { montarJuego as montarSys } from '../../sistemas/lab/juegos.js';

export function montarJuego(host, j, opts) {
  host.classList.add('j-' + j.id);
  if (j.tipo === 'parejas') return parejas(host, j, opts);
  if (j.tipo === 'orden') return orden(host, j, opts);
  return montarSys(host, j, opts);
}

// Portada y pantalla final comunes a los dos juegos nuevos
function portada(host, reglas, texto, mejor, go) {
  host.innerHTML = `<div class="jg"><div class="jg-portada"><div class="jg-reglas">${reglas.map(r => `<span>${r}</span>`).join('')}</div>
    <p>${texto}</p>${mejor ? `<p class="tenue">Tu récord: <b>${mejor}</b> puntos.</p>` : ''}
    <button type="button" class="btn neon jg-go">▶ Empezar</button></div></div>`;
  host.querySelector('.jg-go').onclick = go;
}
function final(host, j, pts, extra, { mejor, onFin }, go) {
  const superado = pts >= j.meta, record = onFin(pts, superado), nuevo = pts > 0 && pts > (mejor || 0);
  host.innerHTML = `<div class="jg jg-fin ${superado ? 'win' : ''}"><div class="jg-big">${superado ? '🏆' : '⏱'} ${pts} <small>puntos</small></div>
    <p>${superado ? `<b>¡Superado!</b> La meta eran ${j.meta}.` : `La meta son <b>${j.meta}</b> puntos. ¡Otra!`}${nuevo ? ' <b>Nuevo récord.</b>' : ` Récord: <b>${record}</b>.`}</p>
    ${extra}<button type="button" class="btn neon jg-go">↻ Otra vez</button></div>`;
  host.querySelector('.jg-go').onclick = go;
  return record;
}
const segs = t0 => Math.round((Date.now() - t0) / 1000);

// ------------------------------------------------------------------ parejas
function parejas(host, j, opts) {
  const RONDAS = 3, POR = 5;
  let pts, ronda, lote, hechas, fallos, t0, tRonda, selIzq, timer, errores;
  const empezar = () => {
    pts = 0; ronda = 0; errores = []; t0 = Date.now();
    const todas = barajar(j.pares);
    lote = Array.from({ length: RONDAS }, (_, r) => todas.slice(r * POR, r * POR + POR)).filter(x => x.length);
    clearInterval(timer); timer = setInterval(() => { const el = host.querySelector('.jg-t'); if (!el) return clearInterval(timer); el.textContent = `${segs(tRonda)} s`; }, 500);
    nuevaRonda();
  };
  const nuevaRonda = () => {
    hechas = new Set(); fallos = 0; selIzq = null; tRonda = Date.now();
    const pares = lote[ronda], izq = barajar(pares.map((p, i) => [p[0], i])), der = barajar(pares.map((p, i) => [p[1], i]));
    host.innerHTML = `<div class="jg jugando"><div class="jg-hud"><span>Ronda ${ronda + 1}/${lote.length}</span><span class="jg-pts"><b>${pts}</b> pts</span><span class="jg-t">0 s</span></div>
      <div class="jg-tbar"><i style="width:${(ronda / lote.length) * 100}%"></i></div>
      <div class="pj"><div class="pj-col">${izq.map(([t, i]) => `<button type="button" class="pj-b izq" data-i="${i}">${md(t)}</button>`).join('')}</div>
      <div class="pj-col">${der.map(([t, i]) => `<button type="button" class="pj-b der" data-i="${i}">${md(t)}</button>`).join('')}</div></div>
      <div class="jg-fb" aria-live="polite">Toca un término de la izquierda y luego su pareja.</div></div>`;
    host.querySelectorAll('.pj-b').forEach(b => { b.onclick = () => tocar(b); });
  };
  const tocar = b => {
    const i = Number(b.dataset.i);
    if (hechas.has(i) && b.classList.contains('hecha')) return;
    const fb = host.querySelector('.jg-fb');
    if (b.classList.contains('izq')) { host.querySelectorAll('.pj-b.izq').forEach(x => x.classList.toggle('sel', x === b)); selIzq = i; return; }
    if (selIzq === null) { fb.className = 'jg-fb'; fb.textContent = 'Primero toca un término de la izquierda.'; return; }
    const izq = host.querySelector(`.pj-b.izq[data-i="${selIzq}"]`);
    if (i === selIzq) {
      hechas.add(i); pts += 10; [izq, b].forEach(x => { x.classList.remove('sel'); x.classList.add('hecha'); x.disabled = true; });
      fb.className = 'jg-fb ok'; fb.textContent = '✔ +10';
      selIzq = null;
      if (hechas.size === lote[ronda].length) {
        const s = segs(tRonda), bonus = Math.max(0, 25 - s); pts += bonus;
        fb.textContent = `✔ Ronda completa en ${s} s${bonus ? ` · bonus +${bonus}` : ''}`;
        ronda++;
        setTimeout(() => { if (!host.isConnected) return; if (ronda < lote.length) nuevaRonda(); else terminar(); }, 900);
      }
    } else {
      pts = Math.max(0, pts - 4); fallos++;
      errores.push(lote[ronda][selIzq]);
      b.classList.add('mal'); setTimeout(() => b.classList.remove('mal'), 450);
      fb.className = 'jg-fb ko'; fb.innerHTML = `✗ −4. «${md(lote[ronda][selIzq][0])}» no es eso.`;
    }
    const p = host.querySelector('.jg-pts'); if (p) p.innerHTML = `<b>${pts}</b> pts`;
  };
  const terminar = () => {
    clearInterval(timer);
    const unicos = [...new Map(errores.map(e => [e[0], e])).values()];
    opts.mejor = final(host, j, pts, `<p class="tenue">Tiempo total: ${segs(t0)} s.</p>${unicos.length ? `<div class="jg-repaso"><h4>Repasa las que fallaste</h4><ul>${unicos.map(e => `<li><b>${md(e[0])}</b> → ${md(e[1])}</li>`).join('')}</ul></div>` : ''}`, opts, empezar);
  };
  portada(host, ['🔗 3 rondas de 5', '✔ +10 por pareja', '✗ −4 por fallo', '⚡ Bonus por rapidez', `🏆 Meta: ${j.meta}`], 'Toca un elemento de la izquierda y después su pareja de la derecha.', opts.mejor, empezar);
}

// ------------------------------------------------------------------ secuencias en orden
function orden(host, j, opts) {
  const RONDAS = Math.min(5, j.secuencias.length);
  let pts, ronda, lista, sig, fallos, tRonda, t0, timer, errores;
  const empezar = () => {
    pts = 0; ronda = 0; errores = []; t0 = Date.now(); lista = barajar(j.secuencias).slice(0, RONDAS);
    clearInterval(timer); timer = setInterval(() => { const el = host.querySelector('.jg-t'); if (!el) return clearInterval(timer); el.textContent = `${segs(tRonda)} s`; }, 500);
    nuevaRonda();
  };
  const nuevaRonda = () => {
    const s = lista[ronda]; sig = 0; fallos = 0; tRonda = Date.now();
    host.innerHTML = `<div class="jg jugando"><div class="jg-hud"><span>Ronda ${ronda + 1}/${RONDAS}</span><span class="jg-pts"><b>${pts}</b> pts</span><span class="jg-t">0 s</span></div>
      <div class="jg-tbar"><i style="width:${(ronda / RONDAS) * 100}%"></i></div>
      <div class="jg-q">${md(s.titulo)}</div>
      <ol class="or-sol"></ol>
      <div class="or-ops">${barajar(s.pasos.map((p, i) => [p, i])).map(([p, i]) => `<button type="button" class="jg-op" data-i="${i}">${md(p)}</button>`).join('')}</div>
      <div class="jg-fb" aria-live="polite">Toca el <b>primer</b> paso.</div></div>`;
    host.querySelectorAll('.or-ops .jg-op').forEach(b => { b.onclick = () => tocar(b); });
  };
  const tocar = b => {
    const s = lista[ronda], i = Number(b.dataset.i), fb = host.querySelector('.jg-fb');
    if (i === sig) {
      sig++; pts += 10; b.remove();
      host.querySelector('.or-sol').insertAdjacentHTML('beforeend', `<li>${md(s.pasos[i])}</li>`);
      fb.className = 'jg-fb ok'; fb.textContent = '✔ +10';
      if (sig === s.pasos.length) {
        const t = segs(tRonda), bonus = Math.max(0, 20 - t); pts += bonus;
        fb.textContent = `✔ ¡Secuencia completa!${bonus ? ` Bonus +${bonus}` : ''}`;
        ronda++;
        setTimeout(() => { if (!host.isConnected) return; if (ronda < RONDAS) nuevaRonda(); else terminar(); }, 1000);
      }
    } else {
      pts = Math.max(0, pts - 5); fallos++;
      if (!errores.includes(s)) errores.push(s);
      b.classList.add('mal'); setTimeout(() => b.classList.remove('mal'), 450);
      host.querySelector('.jg').classList.remove('tiembla'); void host.offsetWidth; host.querySelector('.jg').classList.add('tiembla');
      fb.className = 'jg-fb ko'; fb.innerHTML = `✗ −5. Ese no va ${sig ? `después de «${md(s.pasos[sig - 1])}»` : 'primero'}.`;
    }
    const p = host.querySelector('.jg-pts'); if (p) p.innerHTML = `<b>${pts}</b> pts`;
  };
  const terminar = () => {
    clearInterval(timer);
    opts.mejor = final(host, j, pts, `<p class="tenue">Tiempo total: ${segs(t0)} s.</p>${errores.length ? `<div class="jg-repaso"><h4>Repasa estas secuencias</h4><ul>${errores.map(s => `<li><b>${esc(s.titulo)}</b>: ${s.pasos.map(p => md(p)).join(' → ')}</li>`).join('')}</ul></div>` : ''}`, opts, empezar);
  };
  portada(host, [`🔢 ${RONDAS} secuencias`, '✔ +10 por paso', '✗ −5 por fallo', '⚡ Bonus por rapidez', `🏆 Meta: ${j.meta}`], 'Te salen los pasos desordenados: tócalos en el orden correcto.', opts.mejor, empezar);
}
