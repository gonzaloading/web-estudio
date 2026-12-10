// Minijuegos de SYS//LAB. Dos motores:
//  · tipo 'rapido': contrarreloj con 3 vidas. Cada pregunta la da j.gen() → { q, ops, ok, exp } o, para escribir, { q, resp: [...], exp }.
//    Si el juego trae { grupos, items: [[texto, grupo, explicación?]] } es de clasificar: las opciones son los grupos.
//    Puntos: 10 por acierto, ×2 con 3 seguidos y ×3 con 6. Se supera llegando a j.meta.
//  · tipo 'tabla': rellenar de memoria la tabla del 0 al 15 en binario, octal y hexadecimal (las «tablitas» del profe).
import { esc, md, barajar } from '../../programacion/lab/java.js';

export function montarJuego(host, j, { mejor, onFin }) {
  if (j.tipo === 'tabla') return tabla(host, j, { mejor, onFin });
  return rapido(host, j, { mejor, onFin });
}

const norm = s => String(s).trim().toLowerCase().replace(/\s+/g, '').replace(/^0+(?=.)/, '');

function genClasificar(j) {
  let cola = [];
  return () => {
    if (!cola.length) cola = barajar(j.items);
    const [t, g, exp] = cola.pop();
    return { q: t, ops: j.grupos, ok: g, exp: exp || `Es ${j.grupos[g]}.`, fijas: true };
  };
}

function rapido(host, j, { mejor, onFin }) {
  const gen = j.items ? genClasificar(j) : j.gen, tiempo = j.tiempo || 60;
  let pts, vidas, racha, fin, timer, actual, bloqueado, fallos, aciertos;
  const portada = () => {
    host.innerHTML = `<div class="jg"><div class="jg-portada">
      <div class="jg-reglas"><span>⏱ ${tiempo} s</span><span>❤️ 3 vidas</span><span>🔥 Racha: ×2 con 3 seguidas, ×3 con 6</span><span>🏆 Meta: ${j.meta} puntos</span></div>
      ${mejor ? `<p class="tenue">Tu récord: <b>${mejor}</b> puntos.</p>` : ''}
      <button type="button" class="btn neon jg-go">▶ Empezar</button></div></div>`;
    host.querySelector('.jg-go').onclick = empezar;
  };
  const empezar = () => {
    pts = 0; vidas = 3; racha = 0; fallos = []; aciertos = 0; bloqueado = false; fin = Date.now() + tiempo * 1000;
    host.innerHTML = `<div class="jg jugando"><div class="jg-hud"><span class="jg-vidas"></span><span class="jg-pts"></span><span class="jg-racha"></span><span class="jg-t"></span></div>
      <div class="jg-tbar"><i></i></div><div class="jg-q" aria-live="polite"></div><div class="jg-ops"></div><div class="jg-fb" aria-live="polite"></div></div>`;
    clearInterval(timer); timer = setInterval(tic, 200);
    siguiente(); hud();
  };
  const hud = () => {
    if (!host.querySelector('.jg-hud')) return;
    host.querySelector('.jg-vidas').textContent = '❤️'.repeat(vidas) + '🖤'.repeat(3 - vidas);
    host.querySelector('.jg-pts').innerHTML = `<b>${pts}</b> pts`;
    host.querySelector('.jg-racha').textContent = racha >= 3 ? `🔥 ×${racha >= 6 ? 3 : 2}` : '';
  };
  const tic = () => {
    if (!host.isConnected) return clearInterval(timer);
    const s = Math.max(0, (fin - Date.now()) / 1000);
    host.querySelector('.jg-t').textContent = `${Math.ceil(s)} s`;
    host.querySelector('.jg-tbar i').style.width = `${(s / tiempo) * 100}%`;
    host.querySelector('.jg-tbar').classList.toggle('bajo', s < 10);
    if (s <= 0) terminar();
  };
  const siguiente = () => {
    actual = gen(); bloqueado = false;
    host.querySelector('.jg-q').innerHTML = md(actual.q);
    host.querySelector('.jg-fb').innerHTML = '';
    const ops = host.querySelector('.jg-ops');
    if (actual.resp) {
      ops.innerHTML = `<form class="jg-in"><input class="in" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="${esc(actual.ph || 'Respuesta')}" inputmode="${actual.teclado || 'text'}"><button class="btn neon">OK ⏎</button></form>`;
      const f = ops.querySelector('form'); f.onsubmit = ev => { ev.preventDefault(); const v = f.querySelector('input').value; if (v.trim()) responder([].concat(actual.resp).some(r => norm(r) === norm(v))); };
      f.querySelector('input').focus({ preventScroll: true });
    } else {
      const orden = actual.fijas ? actual.ops.map((o, i) => [o, i]) : barajar(actual.ops.map((o, i) => [o, i]));
      ops.className = `jg-ops ${actual.ops.length > 4 ? 'muchas' : ''}`;
      ops.innerHTML = orden.map(([o, i]) => `<button type="button" class="jg-op" data-i="${i}">${md(o)}</button>`).join('');
      ops.querySelectorAll('.jg-op').forEach(b => { b.onclick = () => { if (bloqueado) return; const ok = Number(b.dataset.i) === actual.ok; b.classList.add(ok ? 'bien' : 'mal'); if (!ok) ops.querySelector(`[data-i="${actual.ok}"]`).classList.add('bien'); responder(ok); }; });
    }
  };
  const responder = ok => {
    if (bloqueado) return; bloqueado = true;
    const fb = host.querySelector('.jg-fb');
    if (ok) {
      racha++; aciertos++; const mult = racha >= 6 ? 3 : racha >= 3 ? 2 : 1; pts += 10 * mult;
      fb.className = 'jg-fb ok'; fb.innerHTML = `✔ +${10 * mult}`;
      hud(); setTimeout(() => host.isConnected && fin > Date.now() && siguiente(), 380);
    } else {
      racha = 0; vidas--; fallos.push(actual);
      fb.className = 'jg-fb ko'; fb.innerHTML = `✗ ${actual.resp ? `Era <b>${esc([].concat(actual.resp)[0])}</b>. ` : ''}${md(actual.exp || '')}`;
      host.querySelector('.jg').classList.remove('tiembla'); void host.offsetWidth; host.querySelector('.jg').classList.add('tiembla');
      hud();
      if (vidas <= 0) setTimeout(terminar, 1500); else setTimeout(() => host.isConnected && fin > Date.now() && siguiente(), 1700);
    }
  };
  const terminar = () => {
    if (!host.querySelector('.jugando')) return;
    clearInterval(timer);
    const superado = pts >= j.meta, record = onFin(pts, superado);
    const nuevoRecord = pts > 0 && pts >= record && pts > (mejor || 0);
    mejor = record;
    host.innerHTML = `<div class="jg jg-fin ${superado ? 'win' : ''}">
      <div class="jg-big">${superado ? '🏆' : vidas <= 0 ? '💀' : '⏱'} ${pts} <small>puntos</small></div>
      <p>${superado ? `<b>¡Superado!</b> La meta eran ${j.meta}.` : `La meta son <b>${j.meta}</b> puntos. ¡Otra!`} ${aciertos} aciertos.${nuevoRecord ? ' <b>Nuevo récord.</b>' : ` Récord: <b>${record}</b>.`}</p>
      ${fallos.length ? `<div class="jg-repaso"><h4>Repasa lo que fallaste</h4><ul>${fallos.map(f => `<li><b>${md(f.q)}</b> → ${f.resp ? esc([].concat(f.resp)[0]) : md(f.ops[f.ok])}. <span class="tenue">${md(f.exp || '')}</span></li>`).join('')}</ul></div>` : ''}
      <button type="button" class="btn neon jg-go">↻ Otra vez</button></div>`;
    host.querySelector('.jg-go').onclick = empezar;
  };
  portada();
}

// ------------------------------------------------------------------ las tablitas
function tabla(host, j, { mejor, onFin }) {
  const oct = n => n.toString(8), hex = n => n.toString(16).toUpperCase(), bin = n => n.toString(2).padStart(4, '0');
  const COLS = [['Binario (4 bits)', bin], ['Octal', oct], ['Hexadecimal', hex]];
  let t0, timer;
  const portada = () => {
    host.innerHTML = `<div class="jg"><div class="jg-portada"><div class="jg-reglas"><span>✍️ 48 casillas</span><span>⏱ Contra tu récord</span><span>🏆 Todo bien = superado</span></div>
      <p>Escribe de memoria el binario (con 4 bits), el octal y el hexadecimal del 0 al 15. Cuando acabes, pulsa <b>Comprobar</b>: lo que esté mal se marca en rojo y sigues corrigiendo con el reloj en marcha.</p>
      ${mejor ? `<p class="tenue">Tu mejor tiempo: <b>${mejor} s</b>.</p>` : ''}
      <button type="button" class="btn neon jg-go">▶ Empezar</button></div></div>`;
    host.querySelector('.jg-go').onclick = empezar;
  };
  const empezar = () => {
    t0 = Date.now();
    host.innerHTML = `<div class="jg jugando"><div class="jg-hud"><span>Las tablitas</span><span class="jg-t">0 s</span></div>
      <div class="tabla-w"><table class="tabla jg-tabla"><thead><tr><th>Dec</th>${COLS.map(c => `<th>${c[0]}</th>`).join('')}</tr></thead><tbody>
      ${Array.from({ length: 16 }, (_, n) => `<tr><td><b>${n}</b></td>${COLS.map((c, k) => `<td><input class="in" data-n="${n}" data-k="${k}" autocomplete="off" autocapitalize="characters" spellcheck="false" inputmode="${k === 2 ? 'text' : 'numeric'}" aria-label="${c[0]} de ${n}"></td>`).join('')}</tr>`).join('')}
      </tbody></table></div><div class="acc"><button type="button" class="btn neon jg-ok">Comprobar ▸</button><span class="jg-fb"></span></div></div>`;
    clearInterval(timer); timer = setInterval(() => { const el = host.querySelector('.jg-t'); if (!el) return clearInterval(timer); el.textContent = `${Math.round((Date.now() - t0) / 1000)} s`; }, 500);
    host.querySelector('.jg-ok').onclick = comprobar;
    host.querySelector('input').focus({ preventScroll: true });
  };
  const comprobar = () => {
    let mal = 0, vacias = 0;
    host.querySelectorAll('.jg-tabla input').forEach(i => {
      const n = Number(i.dataset.n), f = COLS[i.dataset.k][1], v = i.value.trim().toUpperCase();
      if (!v) { vacias++; i.classList.remove('bien', 'mal'); return; }
      const ok = i.dataset.k === '0' ? v === bin(n) : norm(v) === norm(f(n));
      i.classList.toggle('bien', ok); i.classList.toggle('mal', !ok); if (!ok) mal++;
    });
    const fb = host.querySelector('.jg-fb');
    if (mal || vacias) { fb.className = 'jg-fb ko'; fb.textContent = `${mal ? `${mal} mal` : ''}${mal && vacias ? ' · ' : ''}${vacias ? `${vacias} sin rellenar` : ''}. ${host.querySelector('.jg-tabla input:not(.bien)') ? 'Sigue.' : ''}`; return; }
    clearInterval(timer);
    const s = Math.round((Date.now() - t0) / 1000), record = onFin(s, true);
    const nuevo = !mejor || s < mejor; mejor = record;
    host.innerHTML = `<div class="jg jg-fin win"><div class="jg-big">🏆 ${s} <small>segundos</small></div>
      <p><b>¡Tabla perfecta!</b> ${nuevo ? 'Nuevo récord.' : `Tu récord: <b>${record} s</b>.`} En el examen, escríbela en una esquina del folio antes de empezar las conversiones.</p>
      <button type="button" class="btn neon jg-go">↻ Otra vez</button></div>`;
    host.querySelector('.jg-go').onclick = empezar;
  };
  portada();
}
