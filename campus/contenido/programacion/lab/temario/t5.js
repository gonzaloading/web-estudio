// T5 · Tutorial de Git: configuración, terminal y flujo de trabajo
import { J, lineas } from '../java.js';

const SH = 'zsh';   // título de las «ventanas» de terminal en los ejercicios

// Escenarios de terminal propios de este tema (los retos de commit viven en git.js)
const CONFIG = {
  estado: { repo: false, sinConfig: true, archivos: { 'README.md': 'nuevo' } },
  objetivos: [
    ['Tu nombre: `git config --global user.name "Tu Nombre"`', s => !!s.config['user.name']],
    ['Tu correo (el de GitHub): `git config --global user.email "tu@correo.com"`', s => /@/.test(s.config['user.email'] || '')],
    ['Compruébalo: `git config --global --list`', s => s.hechos.has('config-list')],
  ],
  fin: '✔ Configurado. En tu Mac se hace una sola vez y vale para todos tus proyectos.',
};
const BASH = {
  estado: { repo: true, commits: ['Primer commit'], archivos: { 'README.md': 'limpio', 'src/Main.java': 'limpio' } },
  objetivos: [
    ['Crea la carpeta `apuntes`: `mkdir apuntes`', s => s.dirs.has('apuntes')],
    ['Entra en ella: `cd apuntes`', s => s.cwd.endsWith('/apuntes')],
    ['Crea `resumen.txt` con una línea: `echo "Tema 1" > resumen.txt`', s => !!s.f['apuntes/resumen.txt']?.txt],
    ['Añade otra línea **sin borrar** la primera (`>>`)', s => (s.f['apuntes/resumen.txt']?.txt || '').split('\n').filter(Boolean).length >= 2],
  ],
  fin: '✔ Perfecto. Usa `cat resumen.txt` para ver el contenido y `cd ..` para volver.',
};

export default {
  num: 5, titulo: 'Git y GitHub', corto: 'Git', color: '#f07a7a', colorClaro: '#c43c3c',
  desc: 'Configurar Git, la clave SSH con GitHub, la terminal básica y el ciclo status → add → commit → push.',
  lecciones: [
    // ------------------------------------------------------------------ 5.1
    {
      id: 'git-config', titulo: 'Configurar Git y GitHub', esencial: true, min: 20,
      resumen: [
        'Git guarda **quién** hace cada commit: `git config --global user.name "…"` y `user.email "…"` (el mismo correo que en GitHub).',
        'Comprobar: `git config --global --list`. `--global` = para todos tus proyectos; se hace **una sola vez** por ordenador.',
        'SSH conecta con GitHub sin contraseña: `ssh-keygen -t ed25519 -C "correo"` crea una pareja de claves.',
        'La **privada** (`id_ed25519`) nunca sale de tu ordenador. La **pública** (`id_ed25519.pub`) se pega en GitHub → Settings → SSH and GPG keys.',
        'Probar la conexión: `ssh -T git@github.com` → «Hi usuario! You\'ve successfully authenticated…».',
      ],
      teoria: [
        { p: '**Git** es un programa que guarda «fotos» (commits) de tu proyecto para poder volver atrás y ver qué cambió. **GitHub** es una web donde subes esas fotos para tenerlas en la nube y compartirlas. Git funciona sin GitHub; GitHub necesita Git.' },
        { h: '1 · Dile a Git quién eres' },
        { sh: 'git config --global user.name "Tu Nombre"\ngit config --global user.email "tu-correo@ejemplo.com"\ngit config --global --list', titulo: 'Terminal · una sola vez' },
        { caja: 'clave', t: 'El correo tiene que ser **el mismo que usas en GitHub**: así GitHub reconoce tus commits como tuyos.' },
        { widget: 'terminal', escenario: CONFIG, titulo: 'Practica la configuración' },
        { h: '2 · Conectar con GitHub por SSH' },
        { p: 'Con SSH tu ordenador y GitHub se reconocen con una **pareja de claves**: no tienes que escribir la contraseña en cada `push`. Pasos:' },
        { sh: '# ① ¿Ya tienes claves?\nls -al ~/.ssh\n\n# ② Crear una pareja nueva (Enter para la ruta por defecto)\nssh-keygen -t ed25519 -C "tu-correo@ejemplo.com"\n\n# ③ Arrancar el agente y añadir la clave privada\neval "$(ssh-agent -s)"\nssh-add ~/.ssh/id_ed25519\n\n# ④ Copiar la clave PÚBLICA al portapapeles (Mac)\npbcopy < ~/.ssh/id_ed25519.pub', titulo: 'Terminal · clave SSH' },
        { ul: ['⑤ En GitHub: tu foto → **Settings** → **SSH and GPG keys** → **New SSH key** → pon un título («Mi Mac») y pega la clave → **Add SSH key**.', '⑥ Prueba la conexión: `ssh -T git@github.com`. La primera vez pregunta si te fías del host: escribe `yes`.'] },
        { sh: 'ssh -T git@github.com\nHi tu-usuario! You\'ve successfully authenticated, but GitHub does not provide shell access.', titulo: 'Si todo ha ido bien' },
        { caja: 'trampa', t: 'A GitHub se sube **solo la pública** (`.pub`). La privada (`id_ed25519`, sin extensión) es como la llave de tu casa: no se copia a ningún sitio.' },
        { completo: true, caja: 'nota', t: 'En Windows (Git Bash) se copia con `cat ~/.ssh/id_ed25519.pub | clip`; en Linux, con `xclip`. Si nada funciona, abre el `.pub` con un editor de texto y copia su contenido.' },
      ],
      ejercicios: [
        { tipo: 'escribe', e: true, archivo: SH, enunciado: 'Escribe el comando que muestra toda tu configuración global de Git.', respuesta: ['git config --global --list', 'git config --list', 'git config --global -l', 'git config -l'], pista: 'Es `git config` con la opción que **lista** todo.' },
        { tipo: 'hueco', e: true, archivo: SH, enunciado: 'Completa la configuración inicial.', code: J`git config ▢ user.name "Lucía Pérez"
git config --global ▢ "lucia@ejemplo.com"`, huecos: [['--global'], ['user.email']], pista: ['Para todos los proyectos del ordenador.', 'Nombre → `user.name`; correo → …'] },
        { tipo: 'test', e: true, enunciado: '¿Qué clave pegas en GitHub → SSH and GPG keys?', opciones: ['`~/.ssh/id_ed25519.pub`', '`~/.ssh/id_ed25519`', 'Tu contraseña de GitHub', 'El resultado de `git config --list`'], ok: 0, pista: 'La que se puede enseñar es la **pública**.' },
        { tipo: 'ordenar', e: true, archivo: SH, enunciado: 'Ordena los pasos para conectar tu Mac con GitHub por SSH. **Sobra una línea.**', lineas: lineas(J`ssh-keygen -t ed25519 -C "tu-correo@ejemplo.com"
eval "$(ssh-agent -s)"
ssh-add ~/.ssh/id_ed25519
pbcopy < ~/.ssh/id_ed25519.pub
ssh -T git@github.com`), distractores: ['pbcopy < ~/.ssh/id_ed25519'],
          pista: ['Crear la clave → agente → añadirla → copiar la pública → (pegarla en GitHub) → probar.', 'Lo que copias para GitHub termina en `.pub`.'] },
        { tipo: 'test', enunciado: '¿Qué significa `--global` en `git config --global user.name "…"`?', opciones: ['Que vale para todos los repositorios de tu usuario en ese ordenador', 'Que se sube a GitHub', 'Que se aplica a todos los usuarios de GitHub', 'Que solo vale para el repositorio actual'], ok: 0, pista: 'Global frente a local (un solo proyecto).' },
        { tipo: 'test', enunciado: 'Haces `git commit` en un ordenador nuevo y aparece *Author identity unknown — Please tell me who you are*. ¿Qué falta?', opciones: ['Configurar `user.name` y `user.email`', 'Hacer `git init`', 'Crear la clave SSH', 'Hacer `git push`'], ok: 0, pista: 'Git quiere saber **quién** firma la foto.' },
      ],
    },
    // ------------------------------------------------------------------ 5.2
    {
      id: 'bash', titulo: 'La terminal: comandos básicos', esencial: false, min: 15,
      resumen: [
        'Moverte: `cd carpeta`, `cd ..` (sube un nivel), `cd ~` o `cd` (tu carpeta personal), `cd /` (raíz). `pwd` dice dónde estás.',
        'Ver: `ls`, `ls -l` (detalles), `ls -a` (también ocultos, los que empiezan por punto), `ls -lha`.',
        'Crear: `mkdir carpeta`, `touch archivo`. Escribir: `echo "texto" > a.txt` (**sobrescribe**) y `>>` (**añade**).',
        'Borrar: `rm archivo`, `rmdir carpetaVacia`, `rm -r carpeta` (¡sin papelera ni confirmación!).',
        'Ejecutar un script: `chmod +x script.sh` y `./script.sh`.',
      ],
      teoria: [
        { p: 'Git se maneja sobre todo desde la **terminal** (en tu Mac, la app Terminal o la pestaña Terminal de IntelliJ). Estos son los comandos de bash/zsh que necesitas para moverte.' },
        { tabla: [['Quiero…', 'Comando'], ['Saber dónde estoy', '`pwd`'], ['Ver qué hay', '`ls` · `ls -l` · `ls -a` · `ls -lha`'], ['Entrar / salir', '`cd carpeta` · `cd ..` · `cd ~` · `cd /`'], ['Crear carpeta / archivo vacío', '`mkdir apuntes` · `touch notas.txt`'],
          ['Escribir en un archivo', '`echo "hola" > notas.txt` (sobrescribe) · `echo "más" >> notas.txt` (añade)'], ['Ver un archivo', '`cat notas.txt`'], ['Borrar', '`rm notas.txt` · `rmdir vacia` · `rm -r carpeta`'], ['Ejecutar', '`chmod +x script.sh` → `./script.sh`']] },
        { sh: 'cd ~/IdeaProjects/Programacion\nmkdir apuntes\ncd apuntes\necho "Tema 1: tipos de datos" > resumen.txt\necho "Tema 2: bucles" >> resumen.txt\ncat resumen.txt\nTema 1: tipos de datos\nTema 2: bucles', titulo: 'Ejemplo' },
        { widget: 'terminal', escenario: BASH, titulo: 'Practica en el terminal' },
        { caja: 'trampa', t: '`>` **borra** lo que hubiera en el archivo antes de escribir. Y `rm -r` (o `rm -rf`) borra sin papelera ni confirmación: revisa dos veces la ruta.' },
        { caja: 'truco', t: 'Pulsa **Tab** para autocompletar nombres de carpetas y archivos, y **↑** para recuperar el comando anterior. (Funcionan también en el terminal de práctica.)' },
      ],
      ejercicios: [
        { tipo: 'test', enunciado: 'Estás en `~/IdeaProjects/Programacion/src`. ¿Qué haces para volver a `Programacion`?', opciones: ['`cd ..`', '`cd /`', '`cd ~`', '`cd src`'], ok: 0, pista: '`..` es la carpeta de arriba.' },
        { tipo: 'salida', archivo: SH, enunciado: '¿Qué muestra el último comando?', code: J`echo "uno" > a.txt
echo "dos" > a.txt
echo "tres" >> a.txt
cat a.txt`, opciones: ['dos\ntres', 'uno\ndos\ntres', 'tres', 'uno\ntres'], ok: 0, pista: '`>` sobrescribe y `>>` añade al final.' },
        { tipo: 'escribe', archivo: SH, enunciado: 'Escribe el comando que lista **todo**, incluidos los archivos ocultos, con detalles.', respuesta: ['ls -la', 'ls -al', 'ls -lha', 'ls -lah', 'ls -alh', 'ls -hla', 'ls -l -a', 'ls -a -l'], pista: '`-l` detalles, `-a` ocultos (all).' },
        { tipo: 'test', enunciado: '¿Por qué `ls` no muestra la carpeta `.git` de tu proyecto?', opciones: ['Porque empieza por punto: es oculta. Se ve con `ls -a`', 'Porque solo existe en GitHub', 'Porque hay que hacer `git status` antes', 'Porque está vacía'], ok: 0, pista: 'En Unix, los nombres que empiezan por `.` son ocultos.' },
        { tipo: 'test', enunciado: '¿Qué comando borra una carpeta que **tiene** archivos dentro?', opciones: ['`rm -r carpeta`', '`rmdir carpeta`', '`rm carpeta`', '`cd .. carpeta`'], ok: 0, pista: '`rmdir` solo funciona con carpetas vacías.' },
      ],
    },
    // ------------------------------------------------------------------ 5.3
    {
      id: 'git-flujo', titulo: 'El flujo de trabajo con Git', esencial: true, min: 30, git: 'c10',
      resumen: [
        'Los **3 estados**: ① modificado (working directory) → `git add` → ② preparado (staging area) → `git commit` → ③ confirmado (repositorio, carpeta `.git`).',
        '`git init` (una vez) · `git status` (el que más usarás) · `git add archivo` / `.` (esta carpeta) / `-A` (todo, también borrados).',
        'Sacar del stage: `git reset archivo` (o `git reset HEAD archivo`); sin archivo, vacía el stage. No borra nada.',
        '`git commit -m "mensaje"` · `git log` / `git log --oneline --graph --decorate --all`.',
        'GitHub: `git remote add origin URL` (una vez) · `git push origin main` (o `-u` la primera vez) · `git clone URL` para descargar.',
        'Alias: `git config --global alias.tree "log --oneline --graph --decorate --all"` → `git tree`.',
      ],
      teoria: [
        { p: 'Piensa en Git como una **cámara de fotos** para tu proyecto. No guarda cada vez que pulsas ⌘S: guarda cuando tú haces una foto (commit), y tú decides qué sale en ella.' },
        { h: 'Los tres estados' },
        { tabla: [['Estado', 'Dónde está', 'Cómo llega ahí'], ['① **Modified** (modificado)', 'Working directory: tu carpeta', 'Editas, creas o borras un archivo'], ['② **Staged** (preparado)', 'Staging area (index)', '`git add archivo`'], ['③ **Committed** (confirmado)', 'Repositorio local (`.git`)', '`git commit -m "…"`']] },
        { caja: 'clave', t: 'El **staging area** es la zona donde colocas lo que saldrá en la foto. Puedes tener 5 archivos cambiados y hacer un commit solo con 2: añades esos 2 y haces commit.' },
        { h: 'Los comandos del día a día' },
        { sh: 'git init                      # convierte la carpeta en repositorio (una vez)\ngit status                    # ¿qué ha cambiado? ¿qué hay en el stage?\ngit add Main.java             # un archivo al stage\ngit add .                     # lo nuevo y modificado de ESTA carpeta (y subcarpetas)\ngit add -A                    # TODO el proyecto, incluidos los borrados\ngit reset Main.java           # sacarlo del stage (vuelve a ①, no se pierde nada)\ngit commit -m "Ejercicios de bucles"\ngit log --oneline             # historia, un commit por línea', titulo: 'Terminal · local' },
        { h: 'Con GitHub' },
        { sh: 'git remote add origin git@github.com:tu-usuario/Programacion.git   # una vez\ngit push -u origin main       # la primera vez (-u recuerda el destino)\ngit push                      # las siguientes\ngit clone git@github.com:tu-usuario/Programacion.git   # descargar un repo entero', titulo: 'Terminal · remoto' },
        { ul: ['`origin` es solo un **nombre** (el habitual) para la URL del repositorio de GitHub.', '`main` (o `master` en repos antiguos) es la **rama**.', '`git clone` es para **descargar** un repo que aún no tienes. Si ya lo tienes, no hace falta.'] },
        { h: 'Un alias para ver la historia como un árbol' },
        { sh: 'git config --global alias.tree "log --oneline --graph --decorate --all"\ngit tree', titulo: 'Terminal · alias' },
        { widget: 'terminal', titulo: 'Terminal libre: prueba todo lo de arriba' },
        { caja: 'truco', t: 'Rutina para el examen y para siempre: **status → add → commit → push**. Mira `git status` antes y después de cada paso: te dice exactamente qué está pasando.' },
        { completo: true, caja: 'extra', t: 'Un buen mensaje de commit dice **qué** cambia, en presente y breve: «Añade ejercicios de matrices», «Corrige el bucle del menú». Evita «cambios» o «asdf».' },
      ],
      ejercicios: [
        { tipo: 'test', e: true, enunciado: 'Has modificado `Main.java` y has hecho `git add Main.java`. ¿En qué estado está?', opciones: ['Staged (preparado)', 'Modified (modificado)', 'Committed (confirmado)', 'Subido a GitHub'], ok: 0, pista: '`add` lo pasa del ① al ②.' },
        { tipo: 'escribe', e: true, archivo: SH, enunciado: 'Escribe el comando que crea un commit con el mensaje **Ejercicios de matrices**.', respuesta: ['git commit -m "Ejercicios de matrices"', "git commit -m 'Ejercicios de matrices'"], pista: 'La opción del mensaje es `-m` y el mensaje va entre comillas.' },
        { tipo: 'ordenar', e: true, archivo: SH, enunciado: 'Primer día: subir tu proyecto a un repositorio **vacío** de GitHub. **Sobra una línea.**', lineas: lineas(J`git init
git add -A
git commit -m "Primer commit"
git remote add origin git@github.com:tu-usuario/Programacion.git
git push -u origin main`), distractores: ['git clone git@github.com:tu-usuario/Programacion.git'],
          pista: ['Primero repo local y commit; después conectar con GitHub y subir.', '`clone` sirve para descargar, no para subir.'] },
        { tipo: 'test', e: true, enunciado: 'Se te ha colado `claves.txt` en el stage. ¿Qué haces?', opciones: ['`git reset claves.txt`', '`rm claves.txt`', '`git commit -m "sin claves"`', '`git push`'], ok: 0, pista: 'Quieres sacarlo del stage, no borrarlo del disco.' },
        { tipo: 'bug', e: true, archivo: SH, enunciado: 'Una de estas líneas da error. ¿Cuál?', code: J`git status
git add -A
git commit "Ejercicios de String"
git push origin main`, linea: 3, pista: '¿Cómo se indica el mensaje del commit?', explicacion: 'Falta `-m`: `git commit -m "Ejercicios de String"`.' },
        { tipo: 'test', e: true, enunciado: '¿Qué diferencia hay entre `git add .` y `git add -A`?', opciones: ['`.` añade lo de la carpeta actual (y subcarpetas); `-A`, todo el proyecto, incluidos los borrados', 'Ninguna', '`-A` solo añade archivos nuevos', '`.` también hace commit'], ok: 0, pista: 'El punto es «esta carpeta».' },
        { tipo: 'hueco', e: true, archivo: SH, enunciado: 'Crea el alias `tree` de tus apuntes.', code: J`git config --global ▢.tree "log --oneline --graph --decorate --all"
git ▢`, huecos: [['alias'], ['tree']], pista: 'Sintaxis: `git config --global alias.NOMBRE "comando sin git"`.' },
        { tipo: 'test', enunciado: 'Has hecho commit pero en GitHub no aparece. `git status` dice *Your branch is ahead of \'origin/main\' by 1 commit*. ¿Qué falta?', opciones: ['`git push`', '`git add`', '`git init`', '`git clone`'], ok: 0, pista: '«ahead» = tienes commits que GitHub todavía no tiene.' },
        { tipo: 'test', enunciado: '¿Para qué sirve `git clone URL`?', opciones: ['Descargar un repositorio remoto completo a tu ordenador', 'Copiar un archivo dentro del proyecto', 'Subir tus commits', 'Duplicar el último commit'], ok: 0, pista: 'Es lo que harías para traerte el repo de ejercicios del profe.' },
        { tipo: 'escribe', archivo: SH, enunciado: 'Escribe el comando que muestra la historia en **una línea por commit** (sin el árbol).', respuesta: ['git log --oneline'], pista: '`git log` + la opción «una línea».' },
      ],
    },
  ],
};
