// Terminal simulado (zsh + git) para practicar sin miedo, y los retos de commit que aparecen entre los ejercicios.
import { esc, md } from './java.js';

const RAIZ = '~/IdeaProjects/Programacion';
const T1 = 'src/T1_TiposDeDatosYEstructurasDeControl', T2 = 'src/T2_EstructurasDeControl2YBucles', T3 = 'src/T3_Matrices', T4 = 'src/T4_ClaseString';
const hex = n => Array.from({ length: n }, () => '0123456789abcdef'[Math.floor(Math.random() * 16)]).join('');

// ---------------------------------------------------------------- estado del simulador
function crearSim(e) {
  const s = {
    repo: !!e.repo, cwd: RAIZ, dirs: new Set(), f: {}, commits: [], alias: {}, remoto: e.remoto || null, subidos: 0, hechos: new Set(),
    config: e.sinConfig ? {} : { 'user.name': 'Tu Nombre', 'user.email': 'tu@correo.com' },
  };
  for (const [p, est] of Object.entries(e.archivos)) {
    s.f[p] = { tracked: !['nuevo', 'stage-nuevo'].includes(est), mod: ['modificado', 'stage-mod'].includes(est), staged: est.startsWith('stage'), borrado: false, txt: '' };
  }
  (e.commits || []).forEach(msg => s.commits.push({ hash: hex(7), msg, archivos: [], borrados: [] }));
  s.subidos = e.remoto ? s.commits.length : 0;
  return s;
}

const rel = abs => (abs === RAIZ ? '' : abs.startsWith(RAIZ + '/') ? abs.slice(RAIZ.length + 1) : null);
function resolver(cwd, p) {
  const casa = p === '~' || p.startsWith('~/');
  const partes = casa ? ['~'] : cwd.split('/');
  for (const x of (casa ? p.slice(1) : p).split('/')) {
    if (!x || x === '.') continue;
    if (x === '..') { if (partes.length > 1) partes.pop(); } else partes.push(x);
  }
  return partes.join('/');
}
const vivos = s => Object.keys(s.f).filter(p => !s.f[p].borrado);
const esDir = (s, abs) => {
  if (['~', '~/IdeaProjects', RAIZ].includes(abs)) return true;
  const r = rel(abs);
  return r !== null && r !== '' && (s.dirs.has(r) || vivos(s).some(p => p.startsWith(r + '/')));
};
const cambiado = f => !f.tracked || f.mod || f.borrado;
const sucio = s => Object.values(s.f).some(f => f.staged || cambiado(f));

// ---------------------------------------------------------------- colores de la salida
const R = t => `<span class="t-red">${esc(t)}</span>`, G = t => `<span class="t-ok">${esc(t)}</span>`, Y = t => `<span class="t-yel">${esc(t)}</span>`;
const D = t => `<span class="t-dim">${esc(t)}</span>`, C = t => `<span class="t-cian">${esc(t)}</span>`;

const SUBS = ['init', 'status', 'add', 'commit', 'log', 'reset', 'restore', 'remote', 'push', 'clone', 'config', 'branch', 'pull', 'help'];
function parecido(a, lista) {
  const d = (x, y) => { const m = Array.from({ length: x.length + 1 }, (_, i) => [i, ...Array(y.length).fill(0)]); for (let j = 1; j <= y.length; j++) m[0][j] = j; for (let i = 1; i <= x.length; i++) for (let j = 1; j <= y.length; j++) m[i][j] = Math.min(m[i - 1][j] + 1, m[i][j - 1] + 1, m[i - 1][j - 1] + (x[i - 1] === y[j - 1] ? 0 : 1)); return m[x.length][y.length]; };
  return lista.filter(x => d(a, x) <= 2).sort((x, y) => d(a, x) - d(a, y))[0];
}

function tokens(linea) { const out = [], re = /"([^"]*)"|'([^']*)'|(\S+)/g; let m; while ((m = re.exec(linea))) out.push(m[1] ?? m[2] ?? m[3]); return out; }

// Ejecuta una línea y devuelve las líneas de salida (HTML)
function ejecutar(s, linea) {
  const t = tokens(linea);
  if (!t.length) return [];
  const [cmd, ...a] = t;
  const dentro = rel(s.cwd) !== null;
  switch (cmd) {
    case 'help': return [D('Comandos de este laboratorio:'), '  cd  ls  pwd  mkdir  touch  echo  cat  rm  clear  history', '  git init | status | add | reset | commit -m | log | remote add | push | clone | config',
      D('Pista: Tab completa rutas y ↑ recupera comandos anteriores.')];
    case 'pwd': return [s.cwd.replace('~', '/Users/tu-usuario')];
    case 'cd': {
      const dest = resolver(s.cwd, a[0] || '~');
      if (!esDir(s, dest)) return [`cd: no such file or directory: ${esc(a[0])}`];
      s.cwd = dest; return [];
    }
    case 'ls': {
      const fl = a.filter(x => x.startsWith('-')).join(''), dir = resolver(s.cwd, a.find(x => !x.startsWith('-')) || '.');
      let hijos;
      if (dir === '~') hijos = [['Desktop', 1], ['Documents', 1], ['IdeaProjects', 1]];
      else if (dir === '~/IdeaProjects') hijos = [['Programacion', 1]];
      else {
        const r = rel(dir);
        if (r === null || !esDir(s, dir)) return [`ls: ${esc(a.find(x => !x.startsWith('-')) || '.')}: No such file or directory`];
        const pre = r ? r + '/' : '', m = new Map();
        for (const p of [...vivos(s), ...[...s.dirs].map(d => d + '/')]) if (p.startsWith(pre)) { const resto = p.slice(pre.length), [n, ...mas] = resto.split('/'); if (n) m.set(n, m.get(n) || mas.length > 0); }
        hijos = [...m.entries()].sort();
        if (fl.includes('a')) { hijos = hijos.filter(([n]) => !n.startsWith('.')).concat(hijos.filter(([n]) => n.startsWith('.'))); if (s.repo && r === '') hijos.unshift(['.git', 1]); hijos.unshift(['.', 1], ['..', 1]); }
        else hijos = hijos.filter(([n]) => !n.startsWith('.'));
      }
      const nom = ([n, d]) => (d ? `<span class="t-cian"><b>${esc(n)}</b></span>` : esc(n));
      return fl.includes('l') ? [`total ${hijos.length * 8}`, ...hijos.map(h => `${h[1] ? 'drwxr-xr-x' : '-rw-r--r--'}  1 tu  staff  ${h[1] ? ' 128' : '1024'} 16 dic 08:30 ${nom(h)}`)] : [hijos.map(nom).join('   ')];
    }
    case 'mkdir': { const r = rel(resolver(s.cwd, a[0] || '')); if (!a[0] || r === null) return ['usage: mkdir directory']; s.dirs.add(r); return []; }
    case 'touch': {
      const r = rel(resolver(s.cwd, a[0] || ''));
      if (!a[0] || r === null) return ['usage: touch file'];
      if (!s.f[r] || s.f[r].borrado) s.f[r] = { tracked: !!s.f[r]?.tracked, mod: !!s.f[r]?.tracked, staged: false, borrado: false, txt: '' };
      return [];
    }
    case 'echo': {
      const i = a.findIndex(x => x === '>' || x === '>>');
      if (i < 0) return [esc(a.join(' '))];
      const r = rel(resolver(s.cwd, a[i + 1] || '')), txt = a.slice(0, i).join(' ');
      if (r === null || !a[i + 1]) return ['zsh: parse error'];
      const f = s.f[r] && !s.f[r].borrado ? s.f[r] : (s.f[r] = { tracked: !!s.f[r]?.tracked, mod: false, staged: false, borrado: false, txt: '' });
      f.txt = a[i] === '>' ? txt + '\n' : f.txt + txt + '\n';
      if (f.tracked) f.mod = true;
      return [];
    }
    case 'cat': { const r = rel(resolver(s.cwd, a[0] || '')), f = s.f[r]; if (!f || f.borrado) return [`cat: ${esc(a[0] || '')}: No such file or directory`]; return [esc(f.txt || '// (contenido del archivo)').replace(/\n$/, '')]; }
    case 'rm': {
      const rec = a.some(x => /^-[a-z]*r/.test(x)), obj = a.find(x => !x.startsWith('-'));
      const r = rel(resolver(s.cwd, obj || ''));
      if (!obj || r === null) return ['usage: rm [-r] file'];
      const afect = rec ? vivos(s).filter(p => p === r || p.startsWith(r + '/')) : vivos(s).filter(p => p === r);
      if (!afect.length) return [s.dirs.has(r) && !rec ? `rm: ${esc(obj)}: is a directory` : `rm: ${esc(obj)}: No such file or directory`];
      if (!rec && esDir(s, resolver(s.cwd, obj))) return [`rm: ${esc(obj)}: is a directory`];
      for (const p of afect) { if (s.f[p].tracked) Object.assign(s.f[p], { borrado: true, staged: false }); else delete s.f[p]; }
      s.dirs.delete(r); return [];
    }
    case 'git': return git(s, a, dentro);
    default: return [`zsh: command not found: ${esc(cmd)}`];
  }
}

function git(s, a, dentro) {
  let [sub, ...r] = a;
  if (!sub || sub === 'help' || sub === '--help') return ['usage: git <command> [<args>]', D('Prueba: git status, git add, git commit -m "mensaje", git log --oneline')];
  if (sub === '--version') return ['git version 2.39.5 (Apple Git-154)'];
  if (s.alias[sub]) { s.hechos.add('alias-' + sub); [sub, ...r] = [...tokens(s.alias[sub]), ...r]; }
  if (!SUBS.includes(sub)) {
    const p = parecido(sub, SUBS);
    return [`git: '${esc(sub)}' is not a git command. See 'git --help'.`, ...(p ? ['', 'The most similar command is', `\t${p}`] : [])];
  }
  if (sub === 'config') return config(s, r);
  if (sub === 'clone') return r[0] ? [`Cloning into '${esc((r[0].split('/').pop() || 'repo').replace(/\.git$/, ''))}'...`, 'remote: Enumerating objects: 42, done.', 'Receiving objects: 100% (42/42), done.', D('(En la vida real crearía esa carpeta con el proyecto descargado.)')] : ['fatal: You must specify a repository to clone.'];
  if (sub === 'init') {
    if (rel(s.cwd) !== '') return [Y('En este laboratorio haz git init en la carpeta del proyecto: cd ' + RAIZ)];
    const ya = s.repo; s.repo = true; s.hechos.add('init');
    return [`${ya ? 'Reinitialized existing' : 'Initialized empty'} Git repository in /Users/tu-usuario/IdeaProjects/Programacion/.git/`];
  }
  if (!dentro || !s.repo) return ['fatal: not a git repository (or any of the parent directories): .git'];
  const base = rel(s.cwd);
  const conPrefijo = p => (base ? `${base}/${p}` : p);
  switch (sub) {
    case 'status': {
      s.hechos.add('status');
      const st = [], no = [], nuevos = [];
      for (const [p, f] of Object.entries(s.f).sort()) {
        const mostrar = base && p.startsWith(base + '/') ? p.slice(base.length + 1) : base ? '../'.repeat(base.split('/').length) + p : p;
        if (f.staged) st.push(`\t${G((f.borrado ? 'deleted:    ' : f.tracked ? 'modified:   ' : 'new file:   ') + mostrar)}`);
        else if (f.borrado) no.push(`\t${R('deleted:    ' + mostrar)}`);
        else if (f.tracked && f.mod) no.push(`\t${R('modified:   ' + mostrar)}`);
        else if (!f.tracked) nuevos.push(`\t${R(mostrar)}`);
      }
      const o = ['On branch main'];
      if (!s.commits.length) o.push('', 'No commits yet');
      else if (s.remoto && s.subidos > 0) o.push(s.subidos === s.commits.length ? "Your branch is up to date with 'origin/main'." : `Your branch is ahead of 'origin/main' by ${s.commits.length - s.subidos} commit${s.commits.length - s.subidos > 1 ? 's' : ''}.`);
      if (st.length) o.push('', 'Changes to be committed:', D('  (use "git reset <file>..." to unstage)'), ...st);
      if (no.length) o.push('', 'Changes not staged for commit:', D('  (use "git add <file>..." to update what will be committed)'), ...no);
      if (nuevos.length) o.push('', 'Untracked files:', D('  (use "git add <file>..." to include in what will be committed)'), ...nuevos);
      if (!st.length && !no.length && !nuevos.length) o.push(s.commits.length ? 'nothing to commit, working tree clean' : 'nothing to commit (create/copy files and use "git add" to track)');
      return o;
    }
    case 'add': {
      if (!r.length) return ['Nothing specified, nothing added.', D('hint: Maybe you wanted to say \'git add .\'?')];
      const todo = r.some(x => x === '-A' || x === '--all'), specs = r.filter(x => !x.startsWith('-'));
      const cand = Object.keys(s.f).filter(p => cambiado(s.f[p]));
      let elegidos = [];
      if (todo) elegidos = cand;
      for (const sp of specs) {
        const ab = rel(resolver(s.cwd, sp));
        if (ab === null) return [`fatal: ${esc(sp)}: '${esc(sp)}' is outside repository`];
        const m = ab === '' ? cand : cand.filter(p => p === ab || p.startsWith(ab + '/'));
        const existe = ab === '' || s.f[ab] || Object.keys(s.f).some(p => p.startsWith(ab + '/'));
        if (!existe) return [`fatal: pathspec '${esc(sp)}' did not match any files`];
        elegidos.push(...m);
      }
      elegidos.forEach(p => { s.f[p].staged = true; });
      s.hechos.add('add'); if (todo) s.hechos.add('add-A'); if (specs.includes('.')) s.hechos.add('add-punto');
      return [];
    }
    case 'reset': case 'restore': {
      const specs = r.filter(x => !x.startsWith('-') && x !== 'HEAD');
      if (sub === 'restore' && !r.includes('--staged')) return [D('En este laboratorio usa git restore --staged <archivo> o git reset <archivo>.')];
      const ps = specs.length ? specs.map(x => rel(resolver(s.cwd, x))) : [''];
      let n = 0;
      for (const [p, f] of Object.entries(s.f)) if (f.staged && ps.some(x => x === '' || p === x || p.startsWith(x + '/'))) { f.staged = false; n++; }
      s.hechos.add('reset');
      return n ? ['Unstaged changes after reset:', ...Object.entries(s.f).filter(([, f]) => cambiado(f) && f.tracked).map(([p, f]) => `${f.borrado ? 'D' : 'M'}\t${esc(p)}`)] : [];
    }
    case 'commit': {
      const i = r.findIndex(x => x === '-m' || x === '-am');
      if (r.includes('-am') || r.includes('-a')) return [Y('-a no aparece en tus apuntes: usa git add y después git commit -m "mensaje".')];
      if (i < 0) return [Y('Sin -m, Git abriría un editor (Vim) para escribir el mensaje.'), Y('Aquí usa: git commit -m "tu mensaje"')];
      const msg = (r[i + 1] || '').trim();
      if (!msg) return ['Aborting commit due to empty commit message.'];
      if (!s.config['user.name'] || !s.config['user.email']) return ['Author identity unknown', '', '*** Please tell me who you are.', '', 'Run', '', '  git config --global user.email "you@example.com"', '  git config --global user.name "Your Name"'];
      const st = Object.keys(s.f).filter(p => s.f[p].staged);
      if (!st.length) return Object.values(s.f).some(cambiado) ? ['On branch main', 'no changes added to commit (use "git add" and/or "git commit -a")'] : ['On branch main', 'nothing to commit, working tree clean'];
      const c = { hash: hex(7), msg, archivos: st.filter(p => !s.f[p].borrado), borrados: st.filter(p => s.f[p].borrado) };
      const raiz = !s.commits.length;
      for (const p of st) { if (s.f[p].borrado) delete s.f[p]; else Object.assign(s.f[p], { tracked: true, mod: false, staged: false }); }
      s.commits.push(c); s.hechos.add('commit');
      return [`[main${raiz ? ' (root-commit)' : ''} ${c.hash}] ${esc(msg)}`, ` ${st.length} file${st.length > 1 ? 's' : ''} changed${c.borrados.length ? `, ${c.borrados.length} deletion${c.borrados.length > 1 ? 's' : ''}(-)` : ''}`,
        ...c.archivos.slice(0, 6).map(p => ` create mode 100644 ${esc(p)}`), ...c.borrados.map(p => ` delete mode 100644 ${esc(p)}`)];
    }
    case 'log': {
      if (!s.commits.length) return ["fatal: your current branch 'main' does not have any commits yet"];
      const corto = r.includes('--oneline'), graf = r.includes('--graph');
      s.hechos.add('log'); if (corto) s.hechos.add(`log-oneline@${s.commits.length}`);
      const lista = [...s.commits].reverse();
      return lista.flatMap((c, k) => {
        const idx = s.commits.length - 1 - k;
        const deco = [k === 0 ? '<span class="t-cian">HEAD -&gt; </span><span class="t-ok">main</span>' : '', s.remoto && idx === s.subidos - 1 ? '<span class="t-red">origin/main</span>' : ''].filter(Boolean).join(', ');
        const d = deco ? ` (${deco})` : '';
        if (corto) return [`${graf ? '* ' : ''}${Y(c.hash)}${d} ${esc(c.msg)}`];
        return [Y(`commit ${c.hash}${hex(33)}`) + d, `Author: ${esc(s.config['user.name'] || 'Tu Nombre')} <${esc(s.config['user.email'] || 'tu@correo.com')}>`, 'Date:   Wed Dec 16 08:30:00 2026 +0100', '', `    ${esc(c.msg)}`, ''];
      });
    }
    case 'remote': {
      if (r[0] === 'add') {
        if (r[1] !== 'origin' || !r[2]) return ['usage: git remote add origin <URL_DEL_REPOSITORIO>'];
        if (s.remoto) return ['error: remote origin already exists.'];
        s.remoto = r[2]; s.hechos.add('remote'); return [];
      }
      if (r[0] === '-v') return s.remoto ? [`origin\t${esc(s.remoto)} (fetch)`, `origin\t${esc(s.remoto)} (push)`] : [];
      return s.remoto ? ['origin'] : [];
    }
    case 'push': {
      const args = r.filter(x => !x.startsWith('-'));
      if (!s.remoto) return args[0] ? [`fatal: '${esc(args[0])}' does not appear to be a git repository`, 'fatal: Could not read from remote repository.'] : ['fatal: No configured push destination.', D('Primero: git remote add origin <URL>')];
      if (args[1] && args[1] !== 'main') return [`error: src refspec ${esc(args[1])} does not match any`, Y(`Tu rama se llama main, no ${args[1]}.`)];
      if (!s.commits.length) return ['error: src refspec main does not match any'];
      if (s.subidos === s.commits.length) return ['Everything up-to-date'];
      const prim = s.subidos === 0, antes = s.commits[s.subidos - 1]?.hash, n = s.commits.length - s.subidos;
      s.subidos = s.commits.length; s.hechos.add('push');
      return [`Enumerating objects: ${n * 4 + 3}, done.`, `Writing objects: 100% (${n * 3 + 2}/${n * 3 + 2}), done.`, `To ${esc(s.remoto)}`,
        prim ? ' * [new branch]      main -> main' : `   ${antes}..${s.commits.at(-1).hash}  main -> main`, ...(r.includes('-u') ? ["branch 'main' set up to track 'origin/main'."] : [])];
    }
    case 'branch': return [`* <span class="t-ok">main</span>`];
    case 'pull': return s.remoto ? ['Already up to date.'] : ['There is no tracking information for the current branch.'];
    default: return [];
  }
}

function config(s, r) {
  const a = r.filter(x => x !== '--global');
  if (a[0] === '--list' || a[0] === '-l') return s.hechos.add('config-list'), [...Object.entries(s.config).map(([k, v]) => `${k}=${esc(v)}`), ...Object.entries(s.alias).map(([k, v]) => `alias.${k}=${esc(v)}`)];
  if (!a[0]) return ['usage: git config [<options>]'];
  if (a[0].startsWith('alias.')) { const n = a[0].slice(6); if (!a[1]) return s.alias[n] ? [esc(s.alias[n])] : []; s.alias[n] = a[1]; s.hechos.add('alias'); return []; }
  if (['user.name', 'user.email'].includes(a[0])) { if (!a[1]) return s.config[a[0]] ? [esc(s.config[a[0]])] : []; s.config[a[0]] = a[1]; s.hechos.add('config'); return []; }
  return [`error: key does not contain a section: ${esc(a[0])}`];
}

// ---------------------------------------------------------------- interfaz
function prompt(s) {
  const r = rel(s.cwd), dir = s.cwd === '~' ? '~' : s.cwd.split('/').pop();
  const g = s.repo && r !== null ? ` <span class="p-git">git:(</span><span class="p-br">main</span><span class="p-git">)</span>${sucio(s) ? ' <span class="t-yel">✗</span>' : ''}` : '';
  return `<span class="p-arrow">➜</span>  <span class="p-dir">${esc(dir)}</span>${g}`;
}

function pintarEstados(el, s) {
  const icon = f => (f.borrado ? 'D' : f.tracked ? 'M' : 'U');
  const corto = p => p.split('/').pop();
  const work = Object.entries(s.f).filter(([, f]) => !f.staged && cambiado(f));
  const stage = Object.entries(s.f).filter(([, f]) => f.staged);
  el.innerHTML = `
    <div class="est"><h5>① Working directory <small>modificado</small></h5>${work.map(([p, f]) => `<span class="fch red" title="${esc(p)}"><b>${icon(f)}</b> ${esc(corto(p))}</span>`).join('') || '<span class="tenue peq">limpio ✓</span>'}</div>
    <div class="est"><h5>② Staging area <small>preparado</small></h5>${stage.map(([p, f]) => `<span class="fch green" title="${esc(p)}"><b>${f.borrado ? 'D' : f.tracked ? 'M' : 'A'}</b> ${esc(corto(p))}</span>`).join('') || '<span class="tenue peq">vacío · usa git add</span>'}</div>
    <div class="est"><h5>③ Repositorio <small>confirmado</small></h5>${s.repo ? ([...s.commits].reverse().slice(0, 5).map((c, k) => `<span class="fch commit"><code>${c.hash}</code> ${esc(c.msg)} ${s.remoto && s.commits.length - 1 - k < s.subidos ? '<span title="Subido a GitHub">☁</span>' : ''}</span>`).join('') || '<span class="tenue peq">sin commits</span>') : '<span class="tenue peq">no es un repositorio · git init</span>'}
      ${s.remoto ? `<div class="remoto">☁ origin · ${s.subidos}/${s.commits.length} subidos</div>` : ''}</div>`;
}

// Monta un terminal. escenario: { estado, objetivos?: [[texto, fn(s)]], bienvenida? }. onCompletado se llama una vez al cumplir todos.
export function montarTerminal(host, esc_, { onCompletado, hecho } = {}) {
  const s = crearSim(esc_.estado);
  const objs = esc_.objetivos || [];
  host.innerHTML = `${objs.length ? `<ol class="objs">${objs.map(([t]) => `<li>${md(t)}</li>`).join('')}</ol>` : ''}
    <div class="term" tabindex="-1"><div class="term-bar"><i></i><i></i><i></i><span>zsh — Programacion</span></div>
      <div class="term-out" aria-live="polite"></div>
      <label class="term-in"><span class="prompt"></span><input spellcheck="false" autocomplete="off" autocapitalize="off" aria-label="Comando"></label></div>
    <div class="estados"></div>`;
  const out = host.querySelector('.term-out'), inp = host.querySelector('input'), est = host.querySelector('.estados');
  const hist = []; let hi = 0, completado = !!hecho;
  const escribir = lineas => { out.insertAdjacentHTML('beforeend', lineas.map(l => `<div>${l || '&nbsp;'}</div>`).join('')); out.scrollTop = out.scrollHeight; };
  const refrescar = () => {
    host.querySelector('.prompt').innerHTML = prompt(s);
    pintarEstados(est, s);
    const lis = host.querySelectorAll('.objs li');
    let todos = objs.length > 0;
    objs.forEach(([, ok], i) => { const v = !!ok(s); lis[i].classList.toggle('ok', v); todos = todos && v; });
    if (todos && !completado) { completado = true; escribir(['', G(esc_.fin || '✔ ¡Reto superado! Ahora hazlo de verdad en tu proyecto (abajo).')]); onCompletado?.(); }
  };
  escribir([D(esc_.bienvenida || (objs.length ? '# Cumple los objetivos de arriba. ¿Perdido? Escribe help.' : '# Terminal de práctica: prueba cualquier comando. help para ver la lista.'))]);
  inp.addEventListener('keydown', e => {
    if (e.key === 'Enter') {
      const l = inp.value.trim(); inp.value = '';
      escribir([`${prompt(s)} ${esc(l)}`]);
      if (l) { hist.push(l); hi = hist.length; }
      if (l === 'clear') out.innerHTML = '';
      else if (l === 'history') escribir(hist.map((h, i) => `  ${i + 1}  ${esc(h)}`));
      else escribir(ejecutar(s, l));
      refrescar();
    } else if (e.key === 'ArrowUp') { e.preventDefault(); if (hi > 0) inp.value = hist[--hi]; }
    else if (e.key === 'ArrowDown') { e.preventDefault(); hi = Math.min(hist.length, hi + 1); inp.value = hist[hi] || ''; }
    else if (e.key === 'Tab') { e.preventDefault(); completar(s, inp, escribir); }
  });
  host.querySelector('.term').addEventListener('click', () => { if (!getSelection().toString()) inp.focus({ preventScroll: true }); });
  refrescar();
  return s;
}

function completar(s, inp, escribir) {
  const v = inp.value, i = v.lastIndexOf(' ') + 1, frag = v.slice(i), ts = tokens(v);
  let cands;
  if (ts[0] === 'git' && ts.length <= 2 && i === 4) cands = SUBS.filter(x => x.startsWith(frag)).map(x => x + ' ');
  else {
    const base = rel(s.cwd); if (base === null) return;
    const dirPart = frag.includes('/') ? frag.slice(0, frag.lastIndexOf('/') + 1) : '', pref = rel(resolver(s.cwd, dirPart || '.'));
    const set = new Set();
    for (const p of [...vivos(s), ...[...s.dirs].map(d => d + '/x')]) {
      const r = pref ? (p.startsWith(pref + '/') ? p.slice(pref.length + 1) : null) : p;
      if (r === null) continue;
      const [n, ...mas] = r.split('/');
      set.add(dirPart + n + (mas.length ? '/' : ' '));
    }
    cands = [...set].filter(x => x.startsWith(frag));
  }
  if (!cands.length) return;
  if (cands.length === 1) { inp.value = v.slice(0, i) + cands[0]; return; }
  let com = cands[0]; for (const c of cands) while (!c.startsWith(com)) com = com.slice(0, -1);
  if (com.length > frag.length) inp.value = v.slice(0, i) + com;
  else escribir([D(cands.map(x => x.trim()).join('   '))]);
}

// ---------------------------------------------------------------- tarjeta de reto de commit
export function montarReto(host, r, { hecho, onHecho }) {
  host.innerHTML = `<div class="gitcp ${hecho ? 'hecho' : ''}">
    <div class="gitcp-h"><span class="gitcp-ico" aria-hidden="true">⎇</span><div><div class="eyebrow">Reto git commit · ${r.n}/10</div><h3>${esc(r.titulo)}</h3></div>
      <span class="gitcp-est">${hecho ? '<span class="pass">✔ SUPERADO</span>' : '<span class="pend">+25 XP</span>'}</span></div>
    <p>${md(r.intro)}</p>
    <div class="gitcp-t"></div>
    <div class="pistas">${(r.pista || []).map((p, i) => `<div class="pista" data-n="${i + 1}"><span class="pt">${md(p)}</span></div>`).join('')}</div>
    <details class="real"><summary>💻 Ahora de verdad, en tu proyecto de IntelliJ</summary>
      <p>Abre la pestaña <b>Terminal</b> de IntelliJ (abajo a la izquierda) con el proyecto <code>Programacion</code> abierto y escribe:</p>
      <pre class="real-cmd">${r.real.map(esc).join('\n')}</pre><button type="button" class="btn peq" data-copiar="${esc(r.real.join('\n'))}">Copiar comandos</button>
      ${r.realNota ? `<p class="tenue peq">${md(r.realNota)}</p>` : ''}</details>
  </div>`;
  montarTerminal(host.querySelector('.gitcp-t'), r, {
    hecho,
    onCompletado: () => {
      host.querySelector('.gitcp').classList.add('hecho');
      host.querySelector('.gitcp-est').innerHTML = '<span class="pass">✔ SUPERADO</span>';
      host.querySelector('.real').open = true;
      onHecho?.();
    },
  });
}

// ---------------------------------------------------------------- escenarios
export const LIBRE = {
  estado: { repo: true, commits: ['Primer commit'], archivos: { 'README.md': 'limpio', '.gitignore': 'limpio', [`${T1}/Main.java`]: 'limpio', [`${T2}/Bucles.java`]: 'modificado', 'notas.txt': 'nuevo' } },
};

const ultimo = s => s.commits.at(-1) || { archivos: [], borrados: [], msg: '' };
const hizo = (s, h) => s.hechos.has(h);
const SCANNER = `${T1}/Scanner/FichaAlumno.java`, AREA = `${T1}/EjerciciosClase/Ej2_AreaTriangulo.java`;
const SW1 = `${T1}/Switch/MenuCalculadora.java`, SW2 = `${T1}/Switch/DiaSemana.java`;
const PRUEBA = `${T4}/Prueba.java`;
const sincronizado = (s, n) => s.commits.length >= n && s.subidos === s.commits.length;

export const RETOS = {
  c1: {
    titulo: 'Nace tu repositorio', intro: 'Tu proyecto de IntelliJ todavía no usa Git. Conviértelo en repositorio y guarda la primera «foto» con todo lo que llevas.',
    estado: { repo: false, archivos: { 'README.md': 'nuevo', '.gitignore': 'nuevo', 'Programacion.iml': 'nuevo', [`${T1}/EjerciciosClase/InstruccionesBasicas.java`]: 'nuevo', [`${T1}/EjerciciosClase/Ej1_DatosPersonales.java`]: 'nuevo' } },
    objetivos: [['Convierte la carpeta en repositorio: `git init`', s => s.repo], ['Mira qué ve Git: `git status`', s => hizo(s, 'status')],
      ['Prepara todo para la foto: `git add -A`', s => hizo(s, 'add')], ['Haz la foto: `git commit -m "Primer commit"`', s => s.commits.length >= 1]],
    pista: ['El orden es siempre: `init` (una sola vez) → `status` → `add` → `commit`.', 'El mensaje va entre comillas justo después de `-m`.'],
    real: ['cd ~/IdeaProjects/Programacion', 'git init', 'git status', 'git add -A', 'git commit -m "Primer commit: proyecto de Programación"'],
    realNota: 'Si Git te pide tu nombre y correo, haz antes la lección **5.1** (`git config --global user.name` y `user.email`).',
  },
  c2: {
    titulo: 'Elige qué entra en la foto', intro: 'Has hecho ejercicios de Scanner, pero en la carpeta también está `notas-privadas.txt`, que **no** debe guardarse. Haz un commit solo con los dos `.java`.',
    estado: { repo: true, commits: ['Primer commit'], archivos: { 'README.md': 'limpio', [AREA]: 'modificado', [SCANNER]: 'nuevo', 'notas-privadas.txt': 'nuevo' } },
    objetivos: [['Consulta el estado: `git status`', s => hizo(s, 'status')],
      ['Añade solo los `.java` (con su ruta, o la carpeta: `git add src`)', s => (s.f[AREA]?.staged && s.f[SCANNER]?.staged) || ultimo(s).archivos.includes(SCANNER)],
      ['Commit **sin** `notas-privadas.txt`', s => s.commits.length >= 2 && ultimo(s).archivos.includes(SCANNER) && ultimo(s).archivos.includes(AREA) && !ultimo(s).archivos.includes('notas-privadas.txt')]],
    pista: ['Pulsa **Tab** para completar las rutas largas.', '`git add src` prepara todo lo que hay dentro de la carpeta src (y nada de fuera).', 'Si se te coló el .txt: `git reset notas-privadas.txt`.'],
    real: ['git status', 'git add src', 'git status', 'git commit -m "Ejercicios de Scanner"'],
  },
  c3: {
    titulo: 'Sácalo del stage', intro: 'Con las prisas hiciste `git add -A` y en el stage se ha colado `claves.txt`. Sácalo y guarda solo los ejercicios de switch.',
    estado: { repo: true, commits: ['Primer commit', 'Ejercicios de Scanner'], archivos: { 'README.md': 'limpio', [SW1]: 'stage-nuevo', [SW2]: 'stage-nuevo', 'claves.txt': 'stage-nuevo' } },
    objetivos: [['Mira el estado: hay 3 archivos en verde', s => hizo(s, 'status')], ['Saca `claves.txt` del stage: `git reset claves.txt`', s => s.f['claves.txt'] && !s.f['claves.txt'].staged],
      ['Commit con los dos ejercicios de switch', s => s.commits.length >= 3 && ultimo(s).archivos.includes(SW1) && !ultimo(s).archivos.includes('claves.txt')]],
    pista: ['`git reset <archivo>` lo devuelve de ② a ①: no borra nada.', 'En tus apuntes también aparece la forma larga: `git reset HEAD claves.txt`.'],
    real: ['git status', 'git reset claves.txt', 'git commit -m "Ejercicios de switch"'],
  },
  c4: {
    titulo: 'Viaja por la historia', intro: 'Guarda tus ejercicios de while y do-while y luego mira la historia de tu proyecto en una línea por commit.',
    estado: { repo: true, commits: ['Primer commit', 'Ejercicios de Scanner', 'Ejercicios de switch'], archivos: { 'README.md': 'limpio', [`${T2}/EjerciciosClase/NumeroSecreto.java`]: 'nuevo', [`${T2}/EjerciciosClase/MenuEstadisticas.java`]: 'nuevo' } },
    objetivos: [['`add` + `commit` de los ejercicios de bucles', s => s.commits.length >= 4], ['Historia resumida: `git log --oneline`', s => [...s.hechos].some(h => h.startsWith('log-oneline@') && Number(h.split('@')[1]) >= 4)]],
    pista: ['Primero el commit y después el log, para que salga tu commit nuevo arriba del todo.', '`HEAD -> main` marca dónde estás ahora.'],
    real: ['git add -A', 'git commit -m "Ejercicios de while y do-while"', 'git log --oneline'],
  },
  c5: {
    titulo: 'Crea un atajo (alias)', intro: 'Escribir `git log --oneline --graph --decorate --all` cansa. Guarda tus ejercicios de arrays y crea el alias `tree` de tus apuntes.',
    estado: { repo: true, commits: ['Primer commit', 'Ejercicios de Scanner', 'Ejercicios de switch', 'Ejercicios de while y do-while'], archivos: { 'README.md': 'limpio', [`${T2}/Arrays/MayorAleatorio.java`]: 'nuevo', [`${T2}/Arrays/InvertirArray.java`]: 'nuevo' } },
    objetivos: [['Commit de los ejercicios de arrays', s => s.commits.length >= 5], ['Crea el alias: `git config --global alias.tree "log --oneline --graph --decorate --all"`', s => /log/.test(s.alias.tree || '')], ['Úsalo: `git tree`', s => hizo(s, 'alias-tree')]],
    pista: ['El comando largo va entre comillas y **sin** la palabra git delante.'],
    real: ['git add -A', 'git commit -m "Ejercicios de arrays"', 'git config --global alias.tree "log --oneline --graph --decorate --all"', 'git tree'],
  },
  c6: {
    titulo: 'Sube tu repo a GitHub', intro: 'En GitHub has creado un repositorio **vacío** llamado `Programacion`. Guarda los ejercicios de matrices, conecta el remoto y súbelo todo.',
    estado: { repo: true, commits: ['Primer commit', 'Ejercicios de Scanner', 'Ejercicios de switch', 'Ejercicios de while y do-while', 'Ejercicios de arrays'], archivos: { 'README.md': 'limpio', [`${T3}/MatrizPares.java`]: 'nuevo', [`${T3}/BuscarEnMatriz.java`]: 'nuevo' } },
    objetivos: [['Commit de los ejercicios de matrices', s => s.commits.length >= 6], ['Conecta: `git remote add origin git@github.com:tu-usuario/Programacion.git`', s => !!s.remoto], ['Sube: `git push -u origin main`', s => sincronizado(s, 6)]],
    pista: ['`origin` es solo el nombre (por convención) que le das a la URL de GitHub.', 'Tu rama se llama `main`: `git push origin main`.', '`-u` recuerda el destino: la próxima vez bastará con `git push`.'],
    real: ['git add -A', 'git commit -m "Ejercicios de matrices"', 'git remote add origin git@github.com:TU-USUARIO/Programacion.git', 'git push -u origin main'],
    realNota: 'Antes: en GitHub → **New repository** → nombre `Programacion` → sin README. Copia la URL **SSH** (necesitas la clave SSH de la lección 5.1). Si tu rama se llama master, usa `git push -u origin master`.',
  },
  c7: {
    titulo: 'El ciclo completo', intro: 'A partir de ahora, cada vez que termines algo: **status → add → commit → push**. Hazlo con lo nuevo de diagonales.',
    estado: { repo: true, remoto: 'git@github.com:tu-usuario/Programacion.git', commits: ['Primer commit', 'Ejercicios de Scanner', 'Ejercicios de switch', 'Ejercicios de while y do-while', 'Ejercicios de arrays', 'Ejercicios de matrices'],
      archivos: { 'README.md': 'limpio', [`${T3}/Diagonales.java`]: 'nuevo', [`${T3}/MatrizPares.java`]: 'modificado' } },
    objetivos: [['`git status`', s => hizo(s, 'status')], ['`git add` + `git commit -m`', s => s.commits.length >= 7], ['`git push`', s => sincronizado(s, 7)]],
    pista: ['Fíjate en el aviso de `git status` después del commit: «ahead of origin/main by 1 commit». Significa que falta el push.'],
    real: ['git status', 'git add -A', 'git commit -m "Diagonales y borde"', 'git push'],
  },
  c8: {
    titulo: 'Solo esta carpeta', intro: 'Tienes cambios en Strings (T4) y en bucles (T2). Quieres un commit **solo** con lo de Strings: entra en su carpeta y usa `git add .` (el punto es «esta carpeta»).',
    estado: { repo: true, remoto: 'git@github.com:tu-usuario/Programacion.git', commits: ['Primer commit', 'Ejercicios de Scanner', 'Ejercicios de switch', 'Ejercicios de while y do-while', 'Ejercicios de arrays', 'Ejercicios de matrices', 'Diagonales y borde'],
      archivos: { 'README.md': 'limpio', [`${T4}/ClaveSecreta.java`]: 'nuevo', [`${T4}/PalabraEnFrase.java`]: 'nuevo', [`${T2}/EjerciciosClase/NumeroSecreto.java`]: 'modificado' } },
    objetivos: [['Entra: `cd src/T4_ClaseString`', s => s.cwd.endsWith('T4_ClaseString') || s.commits.length >= 8],
      ['`git add .` y commit solo con los de Strings', s => s.commits.length >= 8 && ultimo(s).archivos.includes(`${T4}/ClaveSecreta.java`) && !ultimo(s).archivos.some(p => p.startsWith(T2))],
      ['Súbelo con `git push`', s => sincronizado(s, 8)]],
    pista: ['`ls` te enseña dónde estás; `cd ..` sube un nivel.', 'Desde dentro de la carpeta, `git status` muestra las rutas de fuera con `../`.'],
    real: ['cd src/T4_ClaseString', 'git add .', 'git commit -m "Ejercicios de String"', 'git push', 'cd ../..'],
  },
  c9: {
    titulo: 'Un borrado también es un cambio', intro: 'Sobra el archivo `Prueba.java`. Bórralo, prepara **todos** los cambios (incluido el borrado) con `git add -A`, haz commit y súbelo.',
    estado: { repo: true, remoto: 'git@github.com:tu-usuario/Programacion.git', commits: ['Primer commit', 'Ejercicios de Scanner', 'Ejercicios de switch', 'Ejercicios de while y do-while', 'Ejercicios de arrays', 'Ejercicios de matrices', 'Diagonales y borde', 'Ejercicios de String'],
      archivos: { 'README.md': 'limpio', [PRUEBA]: 'limpio', [`${T4}/NombresMayusculas.java`]: 'nuevo' } },
    objetivos: [['Bórralo: `rm src/T4_ClaseString/Prueba.java`', s => !s.f[PRUEBA] || s.f[PRUEBA].borrado], ['`git add -A` (verás `deleted:` en verde)', s => s.f[PRUEBA]?.staged || ultimo(s).borrados.includes(PRUEBA)],
      ['Commit + push', s => ultimo(s).borrados.includes(PRUEBA) && sincronizado(s, 9)]],
    pista: ['Después de `rm`, `git status` lo muestra en rojo como `deleted:`.', '`git add -A` prepara TODO el proyecto: nuevos, modificados y borrados.'],
    real: ['rm src/T4_ClaseString/Prueba.java', 'git add -A', 'git commit -m "Borra Prueba.java y añade ejercicios"', 'git push'],
  },
  c10: {
    titulo: 'Listo para el examen', intro: 'Último commit: guarda la chuleta de Git y el README con un mensaje que contenga la palabra **examen**, y súbelo.',
    estado: { repo: true, remoto: 'git@github.com:tu-usuario/Programacion.git', commits: ['Primer commit', 'Ejercicios de Scanner', 'Ejercicios de switch', 'Ejercicios de while y do-while', 'Ejercicios de arrays', 'Ejercicios de matrices', 'Diagonales y borde', 'Ejercicios de String', 'Borra Prueba.java y añade ejercicios'],
      archivos: { 'README.md': 'modificado', 'src/T5_TutorialGit/ChuletaGit.md': 'modificado' } },
    objetivos: [['`git status`', s => hizo(s, 'status')], ['Commit con «examen» en el mensaje', s => /examen/i.test(ultimo(s).msg) && s.commits.length >= 10], ['`git push`', s => sincronizado(s, 10)],
      ['Admira tu historia: `git log --oneline`', s => [...s.hechos].some(h => h.startsWith('log-oneline@') && Number(h.split('@')[1]) >= 10)]],
    pista: ['10 commits: cada uno es una foto a la que puedes volver.'],
    real: ['git status', 'git add -A', 'git commit -m "Repaso completo para el examen"', 'git push', 'git log --oneline'],
  },
};
Object.values(RETOS).forEach((r, i) => { r.n = i + 1; });
