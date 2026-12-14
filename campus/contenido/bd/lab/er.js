// Dibuja diagramas Entidad/Relación como SVG, con la notación de los apuntes de Bases de datos (UD 2):
//  · entidad = rectángulo (débil: doble) · relación = rombo con «E» o «I» arriba si es de dependencia
//  · atributo = elipse (clave: subrayado; opcional: línea de puntos; compuesto: elipse doble con sus partes)
//  · participación (mín,máx) junto a cada entidad = cuántas ocurrencias DE ESA entidad hay por cada una de la otra
//  · cardinalidad (1:1, 1:N, N:M) junto al rombo · jerarquía = triángulo (círculo antes = total, arco después = exclusiva)
// Sin dependencias: lo usan BD//LAB (en el navegador) y herramientas/bd-er.js (para los apuntes del Drive).
//
// Formato de un diagrama (todas las coordenadas son el centro de la figura; el tamaño del SVG se calcula solo):
// {
//   E: { CLAVE: { x, y, n: 'NOMBRE' (opcional), debil: true, at: ['*clave', 'nombre', '?opcional', 'fecha(dia,mes,año)', 'otro@dx,dy'], lado: 'n', at2, lado2 } },
//   R: [{ n: 'NOMBRE', x, y, dep: 'E'|'I', card: '1:N', cp: 's', at: [...], lado: 's',
//         c: [['ENTIDAD', '1,n', { rol, via: [[x,y]...], ancla: [dx,dy] desde el centro de la entidad, pos: 'arr'|'aba'|'izq'|'der', d: distancia }], ...] }],
//   H: [{ sup: 'ENTIDAD', x, y (centro del triángulo, que apunta a la superclase), sub: ['A', 'B'], total: true, excl: true, attr: 'tipo', attrPos: [dx,dy] }],
// }
// lado: dónde van los atributos alrededor de la figura: 'n', 's', 'e', 'o', 'ne', 'no', 'se', 'so' o [ángulo inicial, ángulo final] en grados (0 = derecha, 90 = abajo).

export const PALETA = { fondo: '#ffffff', tinta: '#0d3a2b', linea: '#3e5347', ent: '#e4f1e6', rel: '#ffffff', at: '#ffffff', card: '#1f7a4c', suave: '#56645b' };
// En la web: colores de las variables CSS (cambian con el modo oscuro)
export const PALETA_CSS = { fondo: 'var(--er-bg)', tinta: 'var(--er-ink)', linea: 'var(--er-line)', ent: 'var(--er-ent)', rel: 'var(--er-rel)', at: 'var(--er-at)', card: 'var(--er-card)', suave: 'var(--er-suave)' };

const FUENTE = 'system-ui, -apple-system, Segoe UI, Roboto, sans-serif';
const xml = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
export function ancho(t, px = 12, negrita = false) {
  let w = 0;
  for (const c of String(t)) {
    w += /[A-ZÁÉÍÓÚÑÜ]/.test(c) ? (/[MW]/.test(c) ? 0.86 : /[IJ]/.test(c) ? 0.34 : 0.68)
      : /[mw]/.test(c) ? 0.82 : /[il.,:;'|!íìjtfr() _]/.test(c) ? 0.34 : /[0-9]/.test(c) ? 0.57 : 0.55;
  }
  return w * px * (negrita ? 1.07 : 1);
}
const SECTOR = { n: [-158, -22], s: [22, 158], e: [-62, 62], o: [118, 242], ne: [-112, 8], no: [-188, -68], se: [-8, 112], so: [68, 188] };
const rad = g => (g * Math.PI) / 180;

// distancia desde el centro hasta el borde de cada figura en la dirección (dx, dy)
const tRect = (f, dx, dy) => Math.min(dx ? f.w / 2 / Math.abs(dx) : Infinity, dy ? f.h / 2 / Math.abs(dy) : Infinity);
const tRombo = (f, dx, dy) => 1 / (Math.abs(dx) / f.hw + Math.abs(dy) / f.hh);
const tElipse = (f, dx, dy) => 1 / Math.hypot(dx / f.rx, dy / f.ry);
const borde = (f, dx, dy) => (f.tipo === 'rombo' ? tRombo : f.tipo === 'elipse' ? tElipse : tRect)(f, dx, dy);
function puntoBorde(f, hacia, desp = [0, 0]) {
  const cx = f.x + desp[0], cy = f.y + desp[1], dx = hacia[0] - cx, dy = hacia[1] - cy;
  // en un rectángulo el punto de salida puede no ser el centro (líneas ancladas a un lado)
  const t = f.tipo === 'rect' ? Math.min(dx ? ((dx > 0 ? f.x + f.w / 2 : f.x - f.w / 2) - cx) / dx : Infinity, dy ? ((dy > 0 ? f.y + f.h / 2 : f.y - f.h / 2) - cy) / dy : Infinity) : borde(f, dx, dy);
  return [cx + dx * t, cy + dy * t];
}

export function dibujarER(d, op = {}) {
  const P = { ...PALETA, ...(op.paleta || {}) };
  const fig = {}, lineas = [], formas = [], textos = [];
  let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
  const caja = (a, b, c, e) => { x0 = Math.min(x0, a); y0 = Math.min(y0, b); x1 = Math.max(x1, c); y1 = Math.max(y1, e); };
  const txt = (x, y, t, { px = 12, peso = 400, anc = 'middle', col = P.tinta, halo = false, sub = false } = {}) => {
    const w = ancho(t, px, peso > 500);
    const ax = anc === 'middle' ? x - w / 2 : anc === 'end' ? x - w : x;
    caja(ax, y - px * 0.8, ax + w, y + px * 0.35);
    textos.push(`<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" font-size="${px}" font-weight="${peso}" text-anchor="${anc}" style="fill:${col}${halo ? `;stroke:${P.fondo};stroke-width:4px;paint-order:stroke;stroke-linejoin:round` : ''}">${xml(t)}</text>`);
    if (sub) lineas.push(`<line x1="${ax.toFixed(1)}" y1="${(y + 3).toFixed(1)}" x2="${(ax + w).toFixed(1)}" y2="${(y + 3).toFixed(1)}" style="stroke:${col};stroke-width:1.2"/>`);
  };
  const linea = (pts, { puntos = false } = {}) => {
    lineas.push(`<polyline points="${pts.map(p => p.map(v => v.toFixed(1)).join(',')).join(' ')}" style="fill:none;stroke:${P.linea};stroke-width:1.6${puntos ? ';stroke-dasharray:4 4' : ''}"/>`);
    pts.forEach(p => caja(p[0], p[1], p[0], p[1]));
  };

  // ---- entidades
  for (const [k, e] of Object.entries(d.E || {})) {
    const n = e.n || k, w = Math.max(104, ancho(n, 13, true) + 34), h = 42;
    const f = fig[k] = { tipo: 'rect', x: e.x, y: e.y, w, h };
    caja(e.x - w / 2, e.y - h / 2, e.x + w / 2, e.y + h / 2);
    formas.push(`<rect x="${e.x - w / 2}" y="${e.y - h / 2}" width="${w}" height="${h}" style="fill:${P.ent};stroke:${P.tinta};stroke-width:2"/>`);
    if (e.debil) formas.push(`<rect x="${e.x - w / 2 + 5}" y="${e.y - h / 2 + 5}" width="${w - 10}" height="${h - 10}" style="fill:none;stroke:${P.tinta};stroke-width:1.4"/>`);
    txt(e.x, e.y + 4.5, n, { px: 13, peso: 700 });
    f.def = e;
  }
  // ---- relaciones
  for (const r of d.R || []) {
    const ls = String(r.n).split('\n'), tw = Math.max(...ls.map(l => ancho(l, 12, true)));
    const hh = ls.length > 1 || r.dep ? 36 : 29, hw = Math.max(52, tw * 0.74 + (r.dep ? 22 : 16));
    const f = { tipo: 'rombo', x: r.x, y: r.y, hw, hh };
    r._f = f;
    caja(r.x - hw, r.y - hh, r.x + hw, r.y + hh);
    formas.push(`<polygon points="${r.x},${r.y - hh} ${r.x + hw},${r.y} ${r.x},${r.y + hh} ${r.x - hw},${r.y}" style="fill:${P.rel};stroke:${P.tinta};stroke-width:2"/>`);
    const dy0 = r.dep ? 7 : 0, y0l = r.y + 4.5 - (ls.length - 1) * 7.5 + dy0;
    ls.forEach((l, i) => txt(r.x, y0l + i * 15, l, { px: 12, peso: 700 }));
    if (r.dep) txt(r.x, r.y - hh + 18, r.dep, { px: 13, peso: 800, col: P.card });
    // conexiones
    const vistas = {};
    r.c.forEach(([ek, part, o = {}]) => {
      const e = fig[ek]; if (!e) throw new Error(`Falta la entidad ${ek} en ${r.n}`);
      const rep = (vistas[ek] = (vistas[ek] || 0) + 1);
      const via = o.via || [];
      let dsp = o.ancla || [0, 0];
      const dup = r.c.filter(c => c[0] === ek).length > 1 && !via.length;
      if (dup && !o.ancla) { // reflexiva sin camino: dos líneas paralelas
        const dx = e.x - r.x, dy = e.y - r.y, l = Math.hypot(dx, dy) || 1, s = rep === 1 ? -16 : 16;
        dsp = [(-dy / l) * s, (dx / l) * s];
      }
      const ini = puntoBorde(f, via[0] || [e.x + dsp[0], e.y + dsp[1]], o.ancla ? [0, 0] : dsp);
      const fin = puntoBorde(e, via.length ? via[via.length - 1] : [r.x + dsp[0], r.y + dsp[1]], dsp);
      const pts = [ini, ...via, fin];
      linea(pts);
      // etiqueta junto a la entidad
      const prev = pts[pts.length - 2], dx = prev[0] - fin[0], dy = prev[1] - fin[1], L = Math.hypot(dx, dy) || 1, u = [dx / L, dy / L];
      const lado = o.pos || (Math.abs(u[0]) >= Math.abs(u[1]) ? 'arr' : 'der');
      const t = (o.rol ? o.rol + ' ' : '') + `(${part})`;
      // encima o debajo de una línea horizontal: que el texto no se meta en la entidad
      const extra = (lado === 'arr' || lado === 'aba') && Math.abs(u[0]) > 0.5 ? Math.max(0, ancho(t, 12, true) / 2 - 14) : 0;
      const dist = o.d ?? Math.min(26 + extra, L * 0.45 + extra / 2);
      const base = [fin[0] + u[0] * dist, fin[1] + u[1] * dist];
      const [ox, oy, anc] = { arr: [0, -9, 'middle'], aba: [0, 19, 'middle'], izq: [-9, 5, 'end'], der: [9, 5, 'start'] }[lado];
      txt(base[0] + ox, base[1] + oy, t, { px: 12, peso: 600, anc, halo: true });
    });
    if (r.card) {
      const cp = r.cp || 's';
      const [cx, cy, anc] = Array.isArray(cp) ? [r.x + cp[0], r.y + cp[1], 'middle']
        : { s: [r.x, r.y + hh + 17, 'middle'], n: [r.x, r.y - hh - 8, 'middle'], e: [r.x + hw + 8, r.y + 5, 'start'], o: [r.x - hw - 8, r.y + 5, 'end'] }[cp];
      txt(cx, cy, r.card, { px: 13, peso: 800, anc, col: P.card, halo: true });
    }
  }
  // ---- jerarquías (generalización / especialización)
  for (const h of d.H || []) {
    const s = fig[h.sup], dv = [s.x - h.x, s.y - h.y], lv = Math.hypot(...dv) || 1, u = [dv[0] / lv, dv[1] / lv], pv = [-u[1], u[0]];
    const ap = [h.x + u[0] * 17, h.y + u[1] * 17], bc = [h.x - u[0] * 14, h.y - u[1] * 14];
    const bl = [bc[0] - pv[0] * 20, bc[1] - pv[1] * 20], br = [bc[0] + pv[0] * 20, bc[1] + pv[1] * 20];
    const top = puntoBorde(s, ap);
    linea([top, ap]);
    if (h.total) { const m = [(top[0] + ap[0]) / 2, (top[1] + ap[1]) / 2]; formas.push(`<circle cx="${m[0]}" cy="${m[1]}" r="5.5" style="fill:${P.tinta}"/>`); }
    const angs = [];
    h.sub.forEach(k => {
      const e = fig[k], p = puntoBorde(e, bc);
      linea([bc, p]); angs.push(Math.atan2(p[1] - bc[1], p[0] - bc[0]));
    });
    formas.push(`<polygon points="${ap.join(',')} ${br.join(',')} ${bl.join(',')}" style="fill:${P.rel};stroke:${P.tinta};stroke-width:2"/>`);
    caja(Math.min(bl[0], br[0], ap[0]), Math.min(bl[1], br[1], ap[1]), Math.max(bl[0], br[0], ap[0]), Math.max(bl[1], br[1], ap[1]));
    if (h.excl) {
      const a = Math.min(...angs) - 0.12, b = Math.max(...angs) + 0.12, R = 30;
      const p1 = [bc[0] + R * Math.cos(a), bc[1] + R * Math.sin(a)], p2 = [bc[0] + R * Math.cos(b), bc[1] + R * Math.sin(b)];
      lineas.push(`<path d="M${p1[0].toFixed(1)},${p1[1].toFixed(1)} A${R},${R} 0 ${b - a > Math.PI ? 1 : 0} 1 ${p2[0].toFixed(1)},${p2[1].toFixed(1)}" style="fill:none;stroke:${P.tinta};stroke-width:2"/>`);
    }
    if (h.attr) txt(h.x + (h.attrPos || [26, 2])[0], h.y + (h.attrPos || [26, 2])[1], h.attr, { px: 12, peso: 600, anc: 'start', col: P.suave, halo: true });
  }
  // ---- atributos (de entidades y de relaciones)
  const atributos = (f, lista, lado) => {
    if (!lista?.length) return;
    const sec = Array.isArray(lado) ? lado : SECTOR[lado || 'n'];
    const items = lista.map(a => {
      // «nombre@dx,dy»: posición fija respecto al centro de la figura (para los casos apretados)
      const [txt0, fija] = a.trim().split('@');
      const m = /^([*?]*)([^(]+?)\s*(?:\((.*)\))?$/.exec(txt0.trim());
      const nombre = m[2], hijos = m[3] ? m[3].split(',').map(s => s.trim()) : null;
      return { clave: m[1].includes('*'), opc: m[1].includes('?'), nombre, hijos, rx: ancho(nombre, 12, false) / 2 + 13, ry: 13, fija: fija && fija.split(',').map(Number) };
    });
    // con pocos atributos no se abren tanto: como mucho 42° entre uno y el siguiente
    const n = items.length, mid = (sec[0] + sec[1]) / 2, abre = Math.min(sec[1] - sec[0], (n - 1) * 42);
    const angs = items.map((_, i) => rad(n === 1 ? mid : mid - abre / 2 + (abre * i) / (n - 1)));
    const fw = f.tipo === 'rombo' ? f.hw * 2 : f.w, fh = f.tipo === 'rombo' ? f.hh * 2 : f.h;
    let pos = null;
    const choca = ps => ps.some((p, i) => ps.some((q, j) => j > i && Math.abs(p.x - q.x) < p.rx + q.rx + 4 && Math.abs(p.y - q.y) < p.ry + q.ry + 3));
    if (lado === 'n' || lado === 's' || (!lado && f.tipo !== 'rombo') || (!lado && f.tipo === 'rombo')) {
      // en fila, por encima o por debajo; si no caben, en dos alturas al tresbolillo
      const sg = lado === 'n' || (!lado && f.tipo !== 'rombo') ? -1 : 1;
      const xs = [0];
      for (let i = 1; i < n; i++) xs[i] = xs[i - 1] + items[i - 1].rx + items[i].rx + 10;
      const ancho1 = n ? xs[n - 1] + items[0].rx + items[n - 1].rx : 0, tres = n > 3 && ancho1 > Math.max(fw * 3.4, 560);
      if (tres) {
        // si no caben en fila, en arco alrededor de la figura (las líneas salen en abanico y no se cruzan)
        for (let R = Math.max(fw / 2 + 70, 160); R < 700 && !pos; R += 8) {
          const Ry = fh / 2 + 53 + R * 0.25;
          const ps = items.map((a, i) => { const t = rad(155 - (130 * i) / (n - 1)); return { ...a, x: f.x + R * Math.cos(t), y: f.y + sg * Ry * Math.sin(t) }; });
          if (!choca(ps)) pos = ps;
        }
      } else {
        const c = (xs[0] - items[0].rx + xs[n - 1] + items[n - 1].rx) / 2, W = Math.max(1, xs[n - 1] - xs[0]);
        pos = items.map((a, i) => {
          const x = f.x + xs[i] - c, k = n > 1 ? 1 - ((2 * (x - f.x)) / W) ** 2 : 1;
          return { ...a, x, y: f.y + sg * (fh / 2 + a.ry + 16 + 16 * k) };
        });
      }
    } else if (lado === 'e' || lado === 'o') {
      // en columna, a la derecha o a la izquierda
      const sg = lado === 'e' ? 1 : -1, H = (n - 1) * 32;
      pos = items.map((a, i) => {
        const y = f.y - H / 2 + i * 32, k = n > 1 ? 1 - ((2 * (y - f.y)) / Math.max(H, 1)) ** 2 : 1;
        return { ...a, y, x: f.x + sg * (fw / 2 + a.rx + 24 + 14 * k) };
      });
    } else {
      // en abanico, para las esquinas o un ángulo dado
      const colocar = (hueco, alt) => items.map((a, i) => {
        const u = [Math.cos(angs[i]), Math.sin(angs[i])], tb = borde(f, u[0], u[1]), ta = tElipse(a, u[0], u[1]);
        const g = hueco + (alt && i % 2 ? 30 : 0);
        return { ...a, x: f.x + u[0] * (tb + g + ta), y: f.y + u[1] * (tb + g + ta) };
      });
      for (let g = 16; g <= 140 && !pos; g += 6) for (const alt of [false, true]) { const ps = colocar(g, alt); if (!choca(ps)) { pos = ps; break; } }
      pos ||= colocar(140, true);
    }
    pos = pos.map((a, i) => (a.fija ? { ...a, x: f.x + a.fija[0], y: f.y + a.fija[1] } : a));
    pos.forEach((a, i) => {
      const ang = a.fija ? Math.atan2(a.fija[1], a.fija[0]) : Math.atan2(a.y - f.y, a.x - f.x);
      const fa = { tipo: 'elipse', x: a.x, y: a.y, rx: a.rx, ry: a.ry };
      linea([puntoBorde(fa, [f.x, f.y]), puntoBorde(f, [a.x, a.y])], { puntos: a.opc });
      formas.push(`<ellipse cx="${a.x.toFixed(1)}" cy="${a.y.toFixed(1)}" rx="${a.rx.toFixed(1)}" ry="${a.ry}" style="fill:${P.at};stroke:${P.tinta};stroke-width:1.5"/>`);
      if (a.hijos) formas.push(`<ellipse cx="${a.x.toFixed(1)}" cy="${a.y.toFixed(1)}" rx="${(a.rx - 4).toFixed(1)}" ry="${a.ry - 4}" style="fill:none;stroke:${P.tinta};stroke-width:1.1"/>`);
      caja(a.x - a.rx, a.y - a.ry, a.x + a.rx, a.y + a.ry);
      txt(a.x, a.y + 4, a.nombre, { px: 12, sub: a.clave });
      if (a.hijos) {
        const u = [Math.cos(ang), Math.sin(ang)], k = a.hijos.length;
        a.hijos.forEach((h, j) => {
          const g = ang + rad((j - (k - 1) / 2) * 34), r = Math.max(a.rx, 40) + 46;
          const hx = a.x + Math.cos(g) * r + u[0] * 10, hy = a.y + Math.sin(g) * r * 0.9 + u[1] * 10, hr = ancho(h, 12) / 2 + 11;
          const fh = { tipo: 'elipse', x: hx, y: hy, rx: hr, ry: 12 };
          linea([puntoBorde(fh, [a.x, a.y]), puntoBorde(fa, [hx, hy])]);
          formas.push(`<ellipse cx="${hx.toFixed(1)}" cy="${hy.toFixed(1)}" rx="${hr.toFixed(1)}" ry="12" style="fill:${P.at};stroke:${P.tinta};stroke-width:1.3"/>`);
          caja(hx - hr, hy - 12, hx + hr, hy + 12);
          txt(hx, hy + 4, h, { px: 12 });
        });
      }
    });
  };
  for (const [k, e] of Object.entries(d.E || {})) { atributos(fig[k], e.at, e.lado); atributos(fig[k], e.at2, e.lado2); }
  for (const r of d.R || []) atributos(r._f, r.at, r.lado || 's');

  const m = op.margen ?? 10, W = Math.ceil(x1 - x0 + 2 * m), H = Math.ceil(y1 - y0 + 2 * m);
  const tx = (m - x0).toFixed(1), ty = (m - y0).toFixed(1);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="${xml(op.titulo || 'Diagrama E/R')}" font-family="${FUENTE}" class="er-svg">`
    + `<rect width="${W}" height="${H}" style="fill:${P.fondo}"/><g transform="translate(${tx},${ty})">${lineas.join('')}${formas.join('')}${textos.join('')}</g></svg>`;
}
