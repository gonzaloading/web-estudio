// B8 · Control de versiones: solo la introducción del apartado 11 (pág. 35), que es donde acaba la materia del examen.
// El resto del apartado 11 (gestión de versiones, Git…) no entra en este examen.
export default {
  num: 8, titulo: 'Control de versiones (solo la pág. 35)', corto: 'Control de versiones', color: '#93c5fd', colorClaro: '#1f5fbf',
  desc: 'La gestión de la configuración del software (GCS): para qué sirve, sus cuatro objetivos y qué es un elemento de configuración.',
  lecciones: [
    {
      id: 'gcs', titulo: 'La gestión de la configuración del software', apdo: '11', pag: '35', esencial: true, min: 7,
      resumen: [
        'El software cambia **durante** y **después** del desarrollo → por eso existe el **mantenimiento** y una tarea de **gestión** paralela: la **gestión de la configuración del software (GCS)**.',
        '**4 objetivos ante cualquier cambio**: **identificarlo**, **controlarlo**, **garantizar que se implementa bien** e **informar** a todos los afectados.',
        'Es la misma tarea que Pressman llamó **administración de la configuración** (una actividad **sombrilla**): administrar los **efectos del cambio**.',
        'La **configuración** = conjunto de **elementos de configuración (EC)** aprobados en un momento del ciclo de vida. Un EC nuevo o una **nueva versión** de un EC → **nueva configuración**.',
      ],
      teoria: [
        { caja: 'profe', t: 'El examen llega **hasta la pág. 35**, que es donde **empieza** este apartado. Aprende bien esta introducción; la gestión de versiones y Git vienen después.' },
        { p: 'El software está sometido a **cambios continuos**: durante el desarrollo (análisis, diseño, programación, pruebas) y **después** de entregarlo. Por eso el **mantenimiento** es una fase más, y además ha surgido otra labor, más de **gestión** que técnica, que se hace **en paralelo** a las tareas técnicas: la **gestión de la configuración del software (GCS)**.' },
        { widget: 'gcs' },
        { caja: 'clave', t: 'Los **4 objetivos de la GCS** ante cualquier cambio: **1) identificar** el cambio, **2) controlar** el cambio, **3) garantizar** que se implementa de forma adecuada y **4) informar** a todos aquellos a los que pueda afectar.' },
        { p: 'Es la misma tarea que, en el apartado 7, Pressman llamó **administración de la configuración del software**: una de las **actividades sombrilla** (de apoyo, más de gestión que técnicas), cuyo objetivo es **administrar los efectos del cambio** a lo largo del desarrollo. **Misma tarea, distinto nombre.**' },
        { h: 'Configuración y elementos de configuración' },
        { p: 'Un desarrollo que no sea trivial se divide en tareas que dan **productos intermedios** hasta llegar al **producto final** (el ejecutable). Por eso, la **configuración del software** está formada por una serie de **elementos de configuración (EC)** **aprobados en un momento dado** del ciclo de vida.' },
        { p: 'Cuando el software evoluciona, porque se hace un EC nuevo o porque sale una **nueva versión** de uno o varios EC, aparece una **nueva configuración**. Normalmente se trabaja con la configuración formada por las **últimas versiones** de los EC.' },
        { caja: 'ejemplo', t: 'Configuración «v2.0» de una app = la ERS aprobada + el diagrama de clases + el código fuente + el manual, cada uno en su versión aprobada. Cambias el código de la clase `Pago` → nueva versión de ese EC → nueva configuración (v2.1).' },
        { caja: 'extra', t: 'En la pág. 36 (ya fuera del examen) se añade que los EC pueden ser **básicos** (el código de una clase) o **agregados** (el código de toda la aplicación), y que todo se guarda en un **repositorio**.' },
      ],
      ejercicios: [
        { tipo: 'ordenar', e: true, enunciado: 'Ordena los 4 objetivos de la GCS ante un cambio.', lineas: ['Identificar el cambio', 'Controlar el cambio', 'Garantizar que se implementa de forma adecuada', 'Informar a todos a los que pueda afectar'] },
        { tipo: 'test', e: true, enunciado: '¿Qué siglas tiene la gestión de la configuración del software?', opciones: ['GCS', 'ERS', 'CASE', 'RUP'], ok: 0 },
        { tipo: 'test', e: true, enunciado: 'La GCS es una tarea…', opciones: ['Más de gestión que técnica, en paralelo a las tareas técnicas', 'Técnica, que se hace solo en la fase de programación', 'Que hace el cliente al recibir el software', 'Que sustituye al mantenimiento'], ok: 0 },
        { tipo: 'test', e: true, enunciado: '¿Con qué nombre llamaba Pressman a la GCS?', opciones: ['Administración de la configuración del software', 'Aseguramiento de la calidad', 'Revisiones técnicas', 'Administración de la reutilización'], ok: 0, explicacion: 'Es una de las actividades sombrilla del apartado 7.' },
        { tipo: 'test', e: true, enunciado: 'La **configuración del software** está formada por…', opciones: ['Elementos de configuración aprobados en un momento dado', 'Los ajustes del IDE', 'Los parámetros del sistema operativo del cliente', 'Las ramas de un repositorio Git'], ok: 0 },
        { tipo: 'test', enunciado: '¿Cuándo surge una **nueva configuración**?', opciones: ['Cuando aparece un EC nuevo o una nueva versión de uno o varios EC', 'Cada vez que se compila', 'Solo cuando se entrega el producto final', 'Cuando cambia el jefe de proyecto'], ok: 0 },
      ],
    },
  ],
  juegos: [
    {
      id: 'secuencias', titulo: 'Pon en orden todo el tema', tipo: 'orden', meta: 260,
      desc: 'Las **secuencias** que más caen, desordenadas: tócalas en orden. 5 rondas; cada fallo resta.',
      secuencias: [
        { titulo: 'Fases del desarrollo', pasos: ['Análisis', 'Diseño', 'Programación', 'Pruebas', 'Explotación', 'Mantenimiento'] },
        { titulo: 'Ejecutar un programa en Java', pasos: ['Escribir el .java', 'Compilar con javac', 'Obtener el .class (bytecode)', 'La JVM lo traduce y ejecuta'] },
        { titulo: 'Del fuente al ejecutable (con enlazador)', pasos: ['Código fuente', 'Compilador', 'Código objeto', 'Enlazador', 'Código ejecutable'] },
        { titulo: 'Tipos de pruebas, de pequeño a grande', pasos: ['Unitarias', 'Integración', 'Validación'] },
        { titulo: 'Tareas de la explotación', pasos: ['Instalar en el cliente', 'Pruebas beta', 'Configurar y comprobar', 'Producción'] },
        { titulo: 'Una vuelta de la espiral', pasos: ['Planificación', 'Análisis de riesgo', 'Ingeniería', 'Evaluación'] },
        { titulo: 'Iteración de prototipos', pasos: ['Comunicación', 'Plan rápido', 'Modelado (diseño rápido)', 'Construcción', 'Entrega y evaluación'] },
        { titulo: 'Fases del RUP', pasos: ['Comienzo', 'Elaboración', 'Construcción', 'Transición'] },
        { titulo: 'Un sprint de Scrum', pasos: ['Sprint planning', 'Reuniones diarias', 'Sprint review', 'Retrospectiva'] },
        { titulo: 'Actividades de XP', pasos: ['Planificación', 'Diseño', 'Codificación', 'Pruebas'] },
        { titulo: 'Periodos de las metodologías', pasos: ['Desarrollo convencional', 'Estructuradas', 'Orientadas a objetos'] },
        { titulo: 'Objetivos de la GCS ante un cambio', pasos: ['Identificar', 'Controlar', 'Garantizar que se implementa bien', 'Informar'] },
        { titulo: 'Niveles de lenguaje, de la máquina a las personas', pasos: ['Máquina', 'Ensamblador', 'Alto nivel'] },
      ],
    },
  ],
};
