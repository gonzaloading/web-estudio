// B3 · Código fuente, objeto y ejecutable. Herramientas. Máquinas virtuales (Tema 1, apartados 4 y 5, págs. 8–11).
export default {
  num: 3, titulo: 'Del código fuente al ejecutable', corto: 'Código y VM', color: '#5eead4', colorClaro: '#0f766e',
  desc: 'Código fuente, objeto y ejecutable; compiladores e intérpretes; editor, enlazador e IDE; máquinas virtuales y la JVM.',
  lecciones: [
    {
      id: 'codigos', titulo: 'Fuente, objeto y ejecutable. Compilador e intérprete', apdo: '4', pag: '8–9', esencial: true, min: 12,
      resumen: [
        '**Código fuente**: el que escribe el programador, en un lenguaje de alto nivel. Hay que transformarlo en **código objeto**.',
        '**Compilador**: traduce **todo el programa de una vez** y guarda el resultado. Si hay errores **no genera código objeto** y muestra mensajes. Puede necesitar **ensamblado, enlazado y carga**. El ejecutable se usa **las veces que quieras sin recompilar**.',
        '**Intérprete**: **simultanea traducción y ejecución**: analiza un **bloque**, genera su código objeto, lo ejecuta y repite. El código objeto solo se guarda **provisionalmente**.',
        '**Java combina los dos**: se **compila** a un formato intermedio (**bytecode**) que **interpreta** la máquina virtual de Java.',
      ],
      teoria: [
        { p: 'El ordenador solo entiende binario, pero programamos en alto nivel. Hace falta un proceso que **transforme** el programa, y en él aparecen tres códigos:' },
        { tabla: [['Código', 'Qué es'], ['**Fuente**', 'El que **escribe el programador**, casi siempre en un lenguaje de **alto nivel**. El ordenador no lo entiende.'], ['**Objeto**', 'El resultado de **traducir** el código fuente (lo genera el compilador o el intérprete).'], ['**Ejecutable**', 'El que el ordenador puede **ejecutar directamente**. A veces el código objeto ya lo es; otras hace falta **enlazarlo**.']] },
        { h: 'Los dos tipos de traductores' },
        { tabla: [['', '**Compilador**', '**Intérprete**'], ['Cómo traduce', '**Global**: analiza **todo** el programa fuente en un único proceso', 'Por **bloques**: analiza un bloque, genera su código objeto y lo **ejecuta**; repite hasta el final'], ['Traducción y ejecución', 'Separadas: primero traduce y **almacena** el resultado', '**Simultáneas**'], ['Si hay errores', 'No genera código objeto y muestra **mensajes de error**', 'Se ejecuta hasta llegar al bloque con el error'], ['Código objeto', 'Se guarda. Puede necesitar **ensamblado, enlazado y carga** para ser ejecutable', 'Cada fragmento se guarda solo **provisionalmente**'], ['Ejecutar otra vez', 'Las veces que quieras **sin volver a compilar**', 'Hay que volver a traducir']] },
        { widget: 'compila' },
        { caja: 'clave', t: '**Java combina compilación e interpretación**: primero se **compila** y se genera un formato intermedio, el **bytecode**; después lo **interpreta** la **máquina virtual de Java (JVM)**.' },
        { caja: 'trampa', t: 'El intérprete **sí** genera código objeto (de cada bloque), pero **no lo guarda** de forma permanente. Y «el compilador ejecuta el programa» es falso: solo lo **traduce**.' },
      ],
      ejercicios: [
        { tipo: 'test', e: true, enunciado: 'El código que escribe directamente el programador se llama…', opciones: ['Código fuente', 'Código objeto', 'Código ejecutable', 'Bytecode'], ok: 0 },
        { tipo: 'clasificar', e: true, enunciado: '¿Compilador o intérprete?', grupos: ['Compilador', 'Intérprete'], items: [['Analiza todo el programa fuente en un único proceso', 0], ['Simultanea la traducción y la ejecución', 1], ['Si hay errores, no genera el código objeto', 0], ['Traduce y ejecuta bloque a bloque', 1], ['El resultado se ejecuta muchas veces sin volver a traducir', 0], ['Cada fragmento traducido se guarda solo provisionalmente', 1]] },
        { tipo: 'test', e: true, enunciado: '¿Cómo funciona Java?', opciones: ['Se compila a bytecode, que luego interpreta la JVM', 'Solo se interpreta, línea a línea', 'Se compila directamente a código máquina de cada procesador', 'Se ensambla y se enlaza como el lenguaje ensamblador'], ok: 0 },
        { tipo: 'test', e: true, enunciado: 'Si el programa fuente tiene errores de sintaxis, el **compilador**…', opciones: ['No genera el código objeto y muestra mensajes de error', 'Genera el código objeto y avisa al ejecutar', 'Ejecuta las líneas correctas y se salta las demás', 'Lo corrige automáticamente'], ok: 0 },
        { tipo: 'test', enunciado: 'Según el compilador, antes de tener el ejecutable pueden hacer falta los pasos de…', opciones: ['Ensamblado, enlazado y carga', 'Análisis, diseño y pruebas', 'Edición, depuración e interpretación', 'Compilación, interpretación y bytecode'], ok: 0 },
      ],
    },
    {
      id: 'herramientas', titulo: 'Herramientas: editor, traductor, enlazador e IDE', apdo: '4', pag: '9–10', esencial: true, min: 6,
      resumen: [
        '**Editor**: para escribir el código fuente. Notepad++ o Sublime colorean los elementos del código.',
        '**Compilador o intérprete**: transforma el fuente en código objeto, según el lenguaje.',
        '**Enlazador**: si el código objeto no es ejecutable, le **inserta rutinas y librerías** para que lo sea.',
        '**IDE** (entorno de desarrollo integrado): junta las herramientas → **editor con ayudas visuales + compilador o intérprete + depurador + control de versiones + constructor de interfaz gráfica**.',
      ],
      teoria: [
        { p: 'Para ir desde el código fuente hasta la ejecución hacen falta varias herramientas:' },
        { ol: ['**Editor de textos**: para escribir el código fuente. Uno simple vale, pero los de programación (**Notepad++**, **Sublime**) marcan cada elemento del código con un **color**, lo que facilita mucho escribir.', '**Compilador o intérprete**: según el lenguaje, transforma el código fuente en código objeto.', '**Enlazador**: si el código objeto no es directamente ejecutable, le **inserta una serie de rutinas y librerías** para que el ordenador lo pueda ejecutar.'] },
        { p: 'En lugar de usar estas herramientas por separado, hoy se usa un **entorno de desarrollo integrado (IDE)**: una aplicación con un conjunto de herramientas que facilitan el trabajo y permiten crear programas **más rápido**.' },
        { tabla: [['Un IDE suele incluir', 'Para qué'], ['Editor de textos con **ayudas visuales**', 'Escribir el código'], ['**Compilador o intérprete**', 'Traducirlo'], ['**Depurador**', 'Detectar y corregir errores de programación'], ['Herramienta de **control de versiones**', 'Guardar y gestionar las versiones (lo verás en el apartado 11)'], ['**Constructor de interfaz gráfica**', 'Diseñar ventanas y botones']] },
        { caja: 'ejemplo', t: 'IntelliJ IDEA, el que usas en Programación, es un IDE: escribes, compila al pulsar ▶, tiene depurador (el bichito 🐞) y se conecta con Git.' },
        { caja: 'trampa', t: 'El **enlazador** no traduce: **añade rutinas y librerías** al código objeto. Y el **depurador** no compila: ayuda a encontrar y corregir errores.' },
      ],
      ejercicios: [
        { tipo: 'test', e: true, enunciado: '¿Qué hace el **enlazador**?', opciones: ['Inserta rutinas y librerías en el código objeto para que sea ejecutable', 'Traduce el código fuente a código objeto', 'Colorea el código fuente', 'Busca y corrige errores de programación'], ok: 0 },
        { tipo: 'test', e: true, enunciado: '¿Cuál de estas herramientas NO aparece en tus apuntes como parte habitual de un IDE?', opciones: ['Un sistema gestor de bases de datos', 'Un depurador', 'Un constructor de interfaz gráfica', 'Una herramienta de control de versiones'], ok: 0 },
        { tipo: 'ordenar', e: true, enunciado: 'Ordena el camino cuando el código objeto no es ejecutable directamente.', lineas: ['Escribir el código fuente con un **editor**', 'Traducirlo con un **compilador**', 'Obtener el **código objeto**', 'El **enlazador** añade rutinas y librerías', 'Código **ejecutable**'] },
        { tipo: 'escribe', enunciado: '¿Qué siglas tiene el «entorno de desarrollo integrado»?', respuesta: ['IDE'] },
      ],
    },
    {
      id: 'maquinas-virtuales', titulo: 'Máquinas virtuales y la JVM', apdo: '5', pag: '10–11', esencial: true, min: 12,
      resumen: [
        '**Máquina virtual**: aplicación que ejecuta programas como si fuese una máquina real, sin serlo.',
        '**De sistema**: emula un **ordenador completo** donde instalas otro SO (VMware Workstation, VirtualBox). Sirve para tener varios SO y probar; **carga mucho** el equipo (RAM y disco).',
        '**De proceso**: ejecuta **un proceso** concreto; arranca al lanzarlo y se detiene al terminar. Da un entorno **independiente del hardware y del SO** → la **JVM**.',
        'La **JVM** da **portabilidad** a Java: el programa no lo ejecuta el procesador, sino la JVM. Forma parte del **JRE** (= JVM + librerías + otros componentes).',
        'Proceso Java: editor → **.java** → **javac** → **.class** (**bytecode**, independiente de la plataforma) → la **JVM** lo traduce a binario en Windows, Linux o macOS.',
      ],
      teoria: [
        { p: 'Una **máquina virtual** es una aplicación que ejecuta los programas **como si fuese una máquina real**, aunque no lo sea. Hay dos tipos:' },
        { tabla: [['', '**De sistema**', '**De proceso**'], ['Qué hace', 'Emula un **ordenador completo**: dentro instalas otro SO con su disco, memoria, tarjeta gráfica…', 'Ejecuta **un proceso concreto** dentro de un sistema operativo'], ['Cuándo funciona', 'Trabajas en ella como en una máquina real', 'Se **inicia** al lanzar el proceso y se **detiene** cuando termina'], ['Para qué', 'Tener **varios SO** en un mismo ordenador, evaluar SO nuevos, probar aplicaciones en distintos SO', 'Que un programa se ejecute **igual en cualquier plataforma**, ocultando el hardware y el SO'], ['Ejemplos', '**VMware Workstation**, **VirtualBox**', 'La **máquina virtual de Java (JVM)**'], ['Ojo', 'Suponen una **carga importante** para el equipo: necesita mucha **RAM** y **disco**', '—']] },
        { h: 'La JVM y el JRE' },
        { p: 'La **JVM** (Java Virtual Machine) es el ejemplo típico de máquina virtual de proceso. Su ventaja es la **portabilidad**: un programa compilado en Java se ejecuta en **cualquier plataforma**, porque realmente **no lo ejecuta el procesador, sino la JVM**.' },
        { p: 'La JVM forma parte del **JRE** (Java Runtime Environment, entorno en tiempo de ejecución), que incluye además de la JVM un conjunto de **librerías de Java** y otros componentes necesarios para ejecutar programas Java.' },
        { h: 'Cómo se ejecuta un programa Java' },
        { widget: 'java' },
        { ol: ['El programador escribe el código fuente en Java con un editor (el del IDE) → archivo **.java**.', 'Se compila con **javac** (también viene en el IDE) → si no hay errores, archivo **.class** con **bytecode**, un lenguaje intermedio **independiente** del ordenador y del SO.', 'La **JVM** traduce el .class a **código binario** para ejecutarlo. Como hay JVM para muchos SO, el mismo .class funciona en **Windows, Linux, macOS**…'] },
        { caja: 'trampa', t: 'VirtualBox y VMware son de **sistema**; la JVM es de **proceso**. El .class **no** es código máquina: es **bytecode**. Y JRE ≠ JVM: el JRE **contiene** la JVM.' },
      ],
      ejercicios: [
        { tipo: 'clasificar', e: true, enunciado: '¿Máquina virtual de sistema o de proceso?', grupos: ['De sistema', 'De proceso'], items: [['VirtualBox', 0], ['VMware Workstation', 0], ['La JVM', 1], ['Emula un ordenador completo con su disco y su memoria', 0], ['Se inicia al lanzar un proceso y se detiene cuando termina', 1], ['Permite instalar otro sistema operativo', 0], ['Da un entorno independiente del hardware y del SO', 1]] },
        { tipo: 'ordenar', e: true, enunciado: 'Ordena cómo se ejecuta un programa en Java.', lineas: ['Escribir el código fuente → archivo **.java**', 'Compilar con **javac**', 'Se genera el **.class** con **bytecode**', 'La **JVM** traduce el bytecode a binario y se ejecuta'] },
        { tipo: 'test', e: true, enunciado: '¿Qué contiene un archivo **.class**?', opciones: ['Bytecode, independiente del ordenador y del SO', 'Código máquina de un procesador concreto', 'El código fuente en Java', 'Las librerías del JRE'], ok: 0 },
        { tipo: 'test', e: true, enunciado: 'El **JRE** está formado por…', opciones: ['La JVM, las librerías de Java y otros componentes', 'Solo el compilador javac', 'El IDE y el depurador', 'VirtualBox y un sistema operativo'], ok: 0 },
        { tipo: 'test', enunciado: '¿Por qué Java es portable?', opciones: ['Porque el programa lo ejecuta la JVM, que existe para muchos sistemas operativos', 'Porque se compila a código máquina de todos los procesadores', 'Porque no necesita traducirse', 'Porque usa direcciones de memoria simbólicas'], ok: 0 },
        { tipo: 'test', enunciado: '¿Qué inconveniente tienen las máquinas virtuales **de sistema**?', opciones: ['Suponen mucha carga para el equipo, sobre todo en RAM y disco', 'Solo pueden ejecutar programas en Java', 'No permiten instalar otro sistema operativo', 'Se detienen cuando termina el proceso'], ok: 0 },
        { tipo: 'escribe', enunciado: '¿Cómo se llama el compilador de Java?', respuesta: ['javac'] },
      ],
    },
  ],
  juegos: [
    {
      id: 'traductores', titulo: 'Compila, interpreta o virtualiza', tiempo: 60, meta: 150,
      desc: 'Te sale una frase: ¿habla de un **compilador**, de un **intérprete** o de una **máquina virtual**? 60 s y 3 vidas.',
      grupos: ['Compilador', 'Intérprete', 'Máquina virtual'],
      items: [
        ['Analiza todo el programa fuente de una vez', 0], ['Si hay errores, no genera código objeto', 0], ['Su resultado se ejecuta sin volver a traducir', 0, 'El ejecutable se usa tantas veces como quieras.'], ['javac', 0, 'javac es el compilador de Java.'],
        ['Puede necesitar ensamblado, enlazado y carga', 0], ['Traduce un bloque, lo ejecuta y pasa al siguiente', 1], ['Simultanea traducción y ejecución', 1], ['Guarda cada fragmento traducido solo provisionalmente', 1],
        ['Interpreta el bytecode de Java', 2, 'La JVM interpreta el bytecode.'], ['VirtualBox', 2], ['Ejecuta programas como si fuese una máquina real', 2], ['Da portabilidad a Java', 2],
        ['Emula un ordenador completo', 2, 'Es una máquina virtual de sistema.'], ['VMware Workstation', 2], ['Forma parte del JRE', 2, 'La JVM forma parte del JRE.'],
      ],
    },
    {
      id: 'herramientas-par', titulo: 'Relaciona: del fuente al ejecutable', tipo: 'parejas', meta: 140,
      desc: 'Une cada **herramienta o archivo** con lo que es. 3 rondas de 5 parejas.',
      pares: [
        ['Código fuente', 'Lo escribe el programador en alto nivel'], ['Código objeto', 'Resultado de traducir el código fuente'], ['Código ejecutable', 'Lo puede ejecutar directamente el ordenador'],
        ['Compilador', 'Traduce todo el programa de una vez'], ['Intérprete', 'Traduce y ejecuta por bloques'], ['Enlazador', 'Añade rutinas y librerías al código objeto'],
        ['Editor', 'Herramienta para escribir el código fuente'], ['Depurador', 'Ayuda a detectar y corregir errores'], ['IDE', 'Entorno que integra editor, traductor, depurador…'],
        ['.java', 'Archivo con el código fuente de Java'], ['.class', 'Archivo con el bytecode'], ['Bytecode', 'Formato intermedio independiente de la plataforma'],
        ['JVM', 'Máquina virtual de proceso de Java'], ['JRE', 'JVM + librerías de Java + otros componentes'], ['VirtualBox', 'Máquina virtual de sistema'],
      ],
    },
  ],
};
