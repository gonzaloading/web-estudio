// B1 · El software y su relación con el ordenador (Tema 1, apartados 1 y 2, págs. 2–4).
// Formato de lecciones, ejercicios y juegos: ver lab.js y juegos.js. e: true → sale en «Lo esencial».
export default {
  num: 1, titulo: 'El software y el ordenador', corto: 'El software', color: '#7dd3fc', colorClaro: '#0e6a8f',
  desc: 'Qué es el software, las partes del hardware que lo ejecutan y los tres tipos de software.',
  lecciones: [
    {
      id: 'software', titulo: 'Qué es el software y dónde se ejecuta', apdo: '1–2', pag: '2–3', esencial: true, min: 10,
      resumen: [
        '**Software** (RAE): conjunto de programas, instrucciones y reglas para ejecutar tareas en una computadora.',
        '**Pressman**: software = **instrucciones** (programas) + **estructuras de datos** + **información descriptiva** (documentación, en papel o digital).',
        '**CPU** = **ALU** (operaciones aritméticas y lógicas) + **unidad de control** (coge instrucciones de la RAM y da órdenes) + **registros** (almacenamiento interno: contador de programa, registro de instrucción).',
        '**RAM** = memoria principal: instrucciones y datos del programa. Es **volátil**.',
        '**Unidad de E/S** con periféricos de **entrada**, **salida** y **entrada/salida** (módem, tarjeta de red, discos = memoria secundaria). Todo se une con **buses**.',
      ],
      teoria: [
        { p: 'El tema estudia el software y el proceso para crearlo, que es el objeto de la **ingeniería del software**. Una de sus etapas es la **programación**, donde entran los **lenguajes de programación** y las herramientas que llevan del **código fuente** al **código ejecutable**.' },
        { h: 'Tres definiciones de software' },
        { tabla: [['Quién', 'Qué dice'], ['RAE', 'Conjunto de **programas, instrucciones y reglas** informáticas para ejecutar ciertas tareas en una computadora.'], ['Pressman (2010)', '1) **instrucciones** (programas) que al ejecutarse dan la función buscada; 2) **estructuras de datos** para manejar la información; 3) **información descriptiva** (documentación) en papel o digital.'], ['Otra', 'Conjunto de programas que **actúan sobre el hardware** para ejecutar lo que el usuario desea.']] },
        { caja: 'clave', t: 'Para Pressman el software **no es solo el programa**: también son los **datos** con los que trabaja y la **documentación**. Esta idea vuelve en el apartado 6 (ingeniería del software).' },
        { h: 'Las tres partes del hardware' },
        { p: '**I. Unidad central de proceso (CPU).** Ejecuta las instrucciones de los programas. Por complejas que sean, al final se convierten en operaciones **aritméticas** (sumas, restas…) y **lógicas** (OR, AND…) sobre bits. Tiene tres partes:' },
        { tabla: [['Parte', 'Qué hace'], ['**ALU** (unidad aritmético-lógica)', 'Ejecuta las operaciones aritméticas y lógicas que le encarga la UC con los datos que recibe y devuelve el resultado.'], ['**UC** (unidad de control)', 'Recoge las instrucciones de la **memoria principal** y ordena su ejecución enviando señales a la ALU y a los registros.'], ['**Registros**', 'El **almacenamiento interno** de la CPU. Por ejemplo, el **contador de programa** y el **registro de instrucción**.']] },
        { p: '**II. Memoria principal (RAM).** Contiene las **instrucciones** del programa y los **datos** con los que operan. La CPU coge de aquí las instrucciones. Es **volátil**: se borra al apagar el ordenador.' },
        { p: '**III. Unidad de entrada/salida.** Comunica el ordenador con el exterior a través de **periféricos**:' },
        { ul: ['**De entrada**: dan datos e instrucciones al ordenador → teclado, ratón.', '**De salida**: muestran información al usuario → pantalla, impresora.', '**De entrada/salida**: hacen las dos cosas → módem, tarjeta de red. Aquí entran también los que **guardan información de forma permanente** (memoria secundaria): discos duros, memorias flash, DVD.'] },
        { p: 'Todos estos elementos se interconectan con **buses**, que en los esquemas se dibujan como **flechas**.' },
        { caja: 'ejemplo', t: 'Calculas una media en un programa: los números entran por el **teclado** (entrada) → se guardan en la **RAM** junto con las instrucciones → la **UC** coge cada instrucción y manda a la **ALU** sumar y dividir → el resultado sale por la **pantalla** (salida) y, si lo guardas, va al **disco** (E/S, permanente).' },
        { caja: 'trampa', t: 'Los **discos** no son de «salida» ni de «entrada»: en los apuntes son periféricos de **entrada/salida** (memoria secundaria). Y la RAM no guarda nada al apagar: es **volátil**.' },
      ],
      ejercicios: [
        { tipo: 'test', e: true, enunciado: 'Según **Pressman**, el software está formado por…', opciones: ['Instrucciones, estructuras de datos e información descriptiva', 'Solo los programas que se pueden ejecutar', 'Hardware, programas y usuarios', 'Código fuente, código objeto y código ejecutable'], ok: 0, explicacion: 'La «información descriptiva» es la documentación, en papel o en formato digital.' },
        { tipo: 'clasificar', e: true, enunciado: 'Une cada función con la parte de la CPU que la hace.', grupos: ['ALU', 'Unidad de control', 'Registros'], items: [['Ejecuta operaciones aritméticas y lógicas', 0], ['Recoge las instrucciones de la memoria principal', 1], ['Almacenamiento interno de la CPU', 2], ['Envía señales a la ALU y a los registros', 1], ['El contador de programa es uno de ellos', 2]], explicacion: 'La UC manda; la ALU calcula; los registros guardan dentro de la CPU (contador de programa, registro de instrucción).' },
        { tipo: 'test', e: true, enunciado: '¿Qué pasa con el contenido de la memoria RAM al apagar el ordenador?', opciones: ['Desaparece, porque es volátil', 'Se queda guardado, porque es memoria principal', 'Se copia solo al disco duro', 'Solo se borran los datos, no las instrucciones'], ok: 0 },
        { tipo: 'clasificar', e: true, enunciado: 'Clasifica estos periféricos como en tus apuntes.', grupos: ['Entrada', 'Salida', 'Entrada/salida'], items: [['Teclado', 0], ['Ratón', 0], ['Impresora', 1], ['Pantalla', 1], ['Módem', 2], ['Tarjeta de red', 2], ['Disco duro', 2], ['Memoria flash (USB)', 2]], explicacion: 'Los dispositivos que guardan información de forma permanente (memoria secundaria) van con los de entrada/salida.' },
        { tipo: 'escribe', enunciado: '¿Cómo se llaman las conexiones que unen la CPU, la memoria y la unidad de E/S? (una palabra)', respuesta: ['buses', 'bus'], explicacion: 'En los esquemas se representan con flechas.' },
        { tipo: 'test', enunciado: 'Las instrucciones de un programa, por complejas que sean, al final se traducen en…', opciones: ['Operaciones aritméticas y lógicas sobre bits', 'Llamadas a periféricos de salida', 'Accesos al disco duro', 'Instrucciones en lenguaje ensamblador que ejecuta la RAM'], ok: 0 },
      ],
    },
    {
      id: 'tipos-software', titulo: 'Tipos de software', apdo: '2', pag: '4', esencial: true, min: 6,
      resumen: [
        'El software es el conjunto de instrucciones que resuelve un problema a partir de **datos de entrada** para obtener **resultados**. Instrucciones y datos están en la **RAM**.',
        '**De sistemas**: permite usar el ordenador, se comunica con el hardware → **sistemas operativos, drivers, herramientas de diagnóstico**.',
        '**De programación o desarrollo**: sirve para crear programas → **editores, compiladores, depuradores**; lo habitual es un **IDE** que los integra.',
        '**De aplicación**: todo lo demás, para que el usuario haga tareas → ofimática, gestión empresarial, diseño, webs, videojuegos.',
      ],
      teoria: [
        { p: 'El software es el conjunto de instrucciones que el ordenador ejecuta para **resolver un problema** a partir de unos **datos de entrada** y obtener unos **resultados**. Instrucciones y datos deben estar en la **RAM**; la **UC** las coge y la **ALU** hace las operaciones. Lo que hay que guardar para siempre va a un periférico de E/S (disco, memoria flash).' },
        { h: 'Los tres tipos de software según su uso' },
        { tabla: [['Tipo', 'Para qué sirve', 'Ejemplos'], ['**De sistemas**', 'Permite **usar el ordenador**: se comunica con el hardware y hace posible la interacción usuario–ordenador.', 'Sistemas operativos, **controladores (drivers)**, herramientas de diagnóstico'], ['**De programación o desarrollo**', 'Permite **crear programas**.', 'Editores, compiladores, depuradores… y sobre todo los **entornos de desarrollo integrados (IDE)**, que lo juntan todo'], ['**De aplicación**', 'Todo lo que **no** está en los grupos anteriores: programas que ayudan al usuario a hacer tareas.', 'Ofimática, gestión empresarial, herramientas de diseño, desarrollo de sitios web, videojuegos']] },
        { caja: 'clave', t: 'El software de **aplicación** existe gracias a los otros dos: se **crea** con software de **programación** y para **usarlo** hace falta software de **sistemas**.' },
        { caja: 'trampa', t: 'Un **driver** es software de **sistemas**, no de aplicación. Y un **IDE** (IntelliJ, Eclipse, NetBeans) es software de **programación**, aunque «sea una aplicación».' },
      ],
      ejercicios: [
        { tipo: 'clasificar', e: true, enunciado: 'Clasifica cada programa por su tipo.', grupos: ['Sistemas', 'Programación', 'Aplicación'], items: [['Windows o Linux', 0], ['El driver de la tarjeta gráfica', 0], ['Una herramienta de diagnóstico del disco', 0], ['Un compilador', 1], ['Un depurador', 1], ['IntelliJ IDEA (un IDE)', 1], ['LibreOffice Writer', 2], ['Un programa de nóminas de una empresa', 2], ['Un videojuego', 2]], explicacion: 'Sistemas = hacer funcionar el ordenador; programación = crear programas; aplicación = el resto.' },
        { tipo: 'test', e: true, enunciado: '¿Por qué se dice que el software de aplicación depende de los otros dos tipos?', opciones: ['Porque se crea con software de programación y necesita software de sistemas para funcionar', 'Porque incluye dentro un sistema operativo y un compilador', 'Porque solo funciona dentro de un IDE', 'Porque se comunica directamente con el hardware'], ok: 0 },
        { tipo: 'test', enunciado: 'Un **entorno de desarrollo integrado** es software de…', opciones: ['Programación', 'Sistemas', 'Aplicación', 'Diagnóstico'], ok: 0, explicacion: 'Integra editor, compilador o intérprete, depurador… en un solo programa.' },
        { tipo: 'test', enunciado: '¿Dónde tienen que estar las instrucciones de un programa y sus datos para que la CPU trabaje con ellos?', opciones: ['En la memoria principal (RAM)', 'En el disco duro', 'En los registros de la ALU', 'En el periférico de entrada'], ok: 0 },
      ],
    },
  ],
  juegos: [
    {
      id: 'tipos', titulo: 'Sistemas, programación o aplicación', tiempo: 60, meta: 150,
      desc: 'Te sale un programa y dices de qué tipo es. **60 s**, 3 vidas y racha que multiplica.',
      grupos: ['Sistemas', 'Programación', 'Aplicación'],
      items: [
        ['macOS', 0, 'Un sistema operativo es software de sistemas.'], ['Android', 0, 'Sistema operativo → sistemas.'], ['El driver de la impresora', 0, 'Los controladores son software de sistemas.'],
        ['Una herramienta de diagnóstico del hardware', 0, 'Las herramientas de diagnóstico son de sistemas.'], ['Linux', 0], ['El controlador del ratón', 0],
        ['javac (el compilador de Java)', 1, 'Los compiladores son software de programación.'], ['Un depurador', 1, 'Los depuradores son de programación.'], ['Notepad++ para escribir código', 1, 'Los editores de código son de programación.'],
        ['Eclipse', 1, 'Un IDE es software de programación.'], ['PSeInt', 1, 'Sirve para crear algoritmos y diagramas: programación.'], ['NetBeans', 1],
        ['Microsoft Excel', 2, 'Ofimática → aplicación.'], ['Un programa de gestión de almacén', 2, 'Gestión empresarial → aplicación.'], ['Photoshop', 2, 'Herramienta de diseño → aplicación.'],
        ['Minecraft', 2, 'Los videojuegos son software de aplicación.'], ['Spotify', 2], ['Un navegador web', 2], ['Google Docs', 2],
      ],
    },
  ],
};
