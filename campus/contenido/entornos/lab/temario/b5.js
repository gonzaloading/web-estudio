// B5 · Roles que intervienen en el desarrollo de software (Tema 1, apartado 8, págs. 18–19).
export default {
  num: 5, titulo: 'Roles en el desarrollo de software', corto: 'Roles', color: '#f9a8d4', colorClaro: '#a3326b',
  desc: 'Jefe de proyecto, expertos del dominio, analista, arquitecto, diseñador, programador, probador y encargado de la implantación.',
  lecciones: [
    {
      id: 'roles', titulo: 'Quién hace qué', apdo: '8', pag: '18–19', esencial: true, min: 9,
      resumen: [
        '**Jefe de proyecto**: planifica, pone en marcha, ejecuta, sigue, controla y cierra. Más **gestión** que técnica; **máximo responsable**.',
        '**Expertos del dominio**: trabajan en la empresa del cliente y **conocen el problema** (los requisitos).',
        '**Analista** (o **analista funcional**): hace el **análisis**, un modelo claro con ayuda de los expertos. **Arquitecto**: define la **arquitectura** (cómo se divide en componentes).',
        '**Diseñador** (o **analista orgánico / técnico**): diseña las partes hasta el detalle para programarlas. **Programador**: escribe el código desde el diseño detallado.',
        '**Probador**: hace las pruebas y garantiza la calidad. **Encargado de la implantación**: empaqueta, instala en el cliente y gestiona la **configuración y las versiones**.',
        'Un rol lo pueden hacer **varias personas** y una persona puede tener **varios roles**.',
      ],
      teoria: [
        { p: 'Como el desarrollo se divide en tareas, lo habitual es tener una persona experta para cada una. De ahí los **roles**:' },
        { tabla: [['Rol', 'Qué hace', 'Fase'], ['**Jefe de proyecto**', 'La **planificación** del proyecto: planificar, ponerlo en marcha, ejecución, **seguimiento, control y cierre**. Es más de **gestión** que técnica, pero decisiva: es el **máximo responsable** de que el proyecto salga adelante.', 'Todo el proyecto'], ['**Expertos del dominio**', 'Personas que trabajan en la **empresa u organismo** para el que se hace la aplicación y **conocen el dominio** del problema (la parte de la realidad que va a cubrir). Los técnicos deben hablar con ellos: conocen los **requisitos**.', 'Análisis'], ['**Analista**', 'Hace el **análisis**: crea un **modelo claro y consistente** del problema con ayuda de los expertos del dominio. También se llama **analista funcional**.', 'Análisis'], ['**Arquitecto**', 'A partir del trabajo del analista define las **líneas maestras del diseño**: la **arquitectura** del sistema, es decir, cómo se **divide en componentes**. Es la referencia para el resto.', 'Diseño'], ['**Diseñador**', 'Con una parte de los requisitos y la arquitectura, **diseña las partes** del sistema con el detalle suficiente para programarlas. También se llama **analista orgánico** o **analista técnico**.', 'Diseño'], ['**Programador**', 'Escribe el **código fuente** a partir del **diseño detallado**.', 'Programación'], ['**Probador**', 'Hace las **pruebas** y garantiza la **calidad**: decide si los programas están en condiciones de **entregarse** al usuario final.', 'Pruebas'], ['**Encargado de la implantación**', '**Empaqueta** los programas y los **instala** en el entorno del cliente. También gestiona la **configuración** y las **versiones** que van surgiendo con los cambios.', 'Explotación y mantenimiento']] },
        { caja: 'trampa', t: 'Ojo a los nombres dobles: **analista = analista funcional** (análisis) y **diseñador = analista orgánico o técnico** (diseño). Son roles **distintos**.' },
        { caja: 'clave', t: 'Los roles son **papeles**, no personas: un rol lo pueden hacer **varias personas** y **una persona puede tener varios roles**. Depende de la aplicación, del equipo y de la empresa.' },
        { caja: 'ejemplo', t: 'En una empresa pequeña, la misma persona puede ser **analista y diseñador**, y otra, **programador y probador**. En un banco grande, cada rol lo hace un equipo entero.' },
      ],
      ejercicios: [
        { tipo: 'test', e: true, enunciado: '¿Quién es el **máximo responsable** de que el proyecto salga adelante?', opciones: ['El jefe de proyecto', 'El arquitecto', 'El analista', 'El encargado de la implantación'], ok: 0 },
        { tipo: 'test', e: true, enunciado: 'El **diseñador** también se conoce como…', opciones: ['Analista orgánico o analista técnico', 'Analista funcional', 'Arquitecto del sistema', 'Experto del dominio'], ok: 0, explicacion: 'Analista funcional es el **analista**.' },
        { tipo: 'test', e: true, enunciado: '¿Qué rol define **cómo se divide el sistema en componentes**?', opciones: ['El arquitecto', 'El diseñador', 'El programador', 'El jefe de proyecto'], ok: 0 },
        { tipo: 'test', e: true, enunciado: '¿Qué rol gestiona la **configuración y las versiones** de la aplicación?', opciones: ['El encargado de la implantación', 'El probador', 'El programador', 'El experto del dominio'], ok: 0 },
        { tipo: 'clasificar', e: true, enunciado: '¿Quién lo hace?', grupos: ['Experto del dominio', 'Analista', 'Programador', 'Probador'], items: [['Trabaja en la empresa del cliente y conoce el problema', 0], ['Crea un modelo claro y consistente del problema', 1], ['Escribe el código a partir del diseño detallado', 2], ['Decide si los programas se pueden entregar', 3]] },
        { tipo: 'test', enunciado: '¿Qué dicen tus apuntes sobre roles y personas?', opciones: ['Un rol puede hacerlo varias personas y una persona puede tener varios roles', 'Cada rol lo hace siempre una sola persona', 'Una persona solo puede tener un rol', 'Los roles solo existen en Scrum'], ok: 0 },
      ],
    },
  ],
  juegos: [
    {
      id: 'quien', titulo: '¿Quién lo hace?', tiempo: 75, meta: 160,
      desc: 'Te digo una tarea y eliges el **rol**. Hay 8 botones: lee rápido. 75 s y 3 vidas.',
      grupos: ['Jefe de proyecto', 'Experto del dominio', 'Analista', 'Arquitecto', 'Diseñador', 'Programador', 'Probador', 'Implantación'],
      items: [
        ['Planifica el proyecto y controla que se cumpla el plan', 0], ['Cierra el proyecto', 0], ['Es el máximo responsable del éxito o fracaso', 0],
        ['Trabaja en la empresa del cliente y conoce el problema', 1], ['Le explica al analista cómo funciona su negocio', 1],
        ['También se le llama analista funcional', 2], ['Crea un modelo claro del problema con los expertos', 2],
        ['Define las líneas maestras del diseño', 3], ['Decide cómo se divide el sistema en componentes', 3],
        ['También se le llama analista orgánico o técnico', 4], ['Diseña las partes con detalle suficiente para programarlas', 4],
        ['Escribe el código fuente desde el diseño detallado', 5], ['Hace las pruebas y garantiza la calidad', 6], ['Decide si los programas se pueden entregar al usuario', 6],
        ['Empaqueta los programas y los instala en el cliente', 7], ['Gestiona las versiones que surgen con los cambios', 7, 'El encargado de la implantación gestiona la configuración.'],
      ],
    },
  ],
};
