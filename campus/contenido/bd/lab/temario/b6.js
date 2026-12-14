// B6 · Del problema a la base de datos: representación del problema, SRS y los tres modelos (UD 2, diapositivas 2–9).
export default {
  num: 6, tema: 2, titulo: 'Del problema al modelo', corto: 'Modelos', color: '#f9a8d4', colorClaro: '#9d174d',
  desc: 'Cómo se pasa de un problema real a una base de datos: análisis, documento SRS y los modelos conceptual, lógico y físico.',
  lecciones: [
    {
      id: 'problema', titulo: 'Representar el problema: análisis y SRS', pag: '2–6', esencial: true, min: 7,
      resumen: [
        'Una BD representa la información de un **dominio del mundo real**. Diseñarla es **extraer los datos relevantes** del problema con un **análisis en profundidad**.',
        'Hay que saber qué datos son **esenciales** y cuáles se **descartan**. Después viene la **modelización**: un **esquema** que exprese **con exactitud** los datos que hay que almacenar.',
        'Se hacen **reuniones** entre **analistas y/o programadores** y los **futuros usuarios**. De ellas sale el documento **SRS** (*Especificación de Requisitos Software*).',
        'Quien modela suele ser un **analista** que **no es experto** en el problema; necesita a un **futuro usuario** que conozca los datos, que **no tendrá conocimientos técnicos**. Por eso se siguen **estándares** y se adapta el modelo al **SGBD**.',
      ],
      teoria: [
        { p: 'Una base de datos representa la información de un **dominio del mundo real**: una biblioteca, un gimnasio, un circo… **Diseñarla** consiste en **extraer todos los datos relevantes** del problema, y para eso hay que hacer un **análisis en profundidad** de ese dominio.' },
        { ol: ['**Analizar**: decidir qué datos son **esenciales** y cuáles se pueden **descartar**.', '**Modelizar**: hacer un **esquema** que exprese **con exactitud** los datos que el problema necesita almacenar.'] },
        { h: 'Reuniones y documento SRS' },
        { p: 'Esta primera fase requiere **reuniones** entre los **analistas y/o programadores** y los **futuros usuarios**. De esas reuniones sale un documento con las especificaciones que tendrá que cumplir la base de datos: la **Especificación de Requisitos Software (SRS)**.' },
        { h: 'Lo que hay que tener en cuenta al modelar' },
        { ul: ['Quien modela suele ser un **analista informático** que puede **no ser experto** en el dominio del problema.', 'Hay que contar con un **futuro usuario** que conozca **todos los datos** del dominio…', '…que probablemente **no tenga conocimientos técnicos**.', 'Hay que modelar siguiendo **estándares** para que el modelo sea **fácil de interpretar**.', 'La BD la gestionará un **SGBD**, así que habrá que **adaptar el modelo** a sus características.'] },
        { caja: 'ejemplo', t: 'Te encargan la BD de un gimnasio. Tú sabes de bases de datos, pero no de gimnasios; la gerente sabe todo del gimnasio, pero nada de bases de datos. En las reuniones descubrís que importa el **horario de cada sala** pero no el **color de las toallas**: lo primero entra en el SRS y lo segundo se **descarta**.' },
        { caja: 'clave', t: '**SRS** = **Especificación de Requisitos Software**: el documento que sale de las reuniones entre analistas y futuros usuarios.' },
      ],
      ejercicios: [
        { tipo: 'test', e: true, enunciado: 'El documento con las especificaciones que sale de las reuniones con los futuros usuarios se llama…', opciones: ['Especificación de Requisitos Software (SRS)', 'Diagrama Entidad/Relación', 'Modelo físico', 'Diccionario de datos'], ok: 0 },
        { tipo: 'test', e: true, enunciado: '¿Quién suele hacer la modelización, según los apuntes?', opciones: ['Un analista informático, que puede no ser experto en el dominio del problema', 'El futuro usuario, que conoce todos los datos', 'El administrador del SGBD', 'El programador de la aplicación final'], ok: 0 },
        { tipo: 'test', e: true, enunciado: 'Una vez extraídos los **datos esenciales** del problema, ¿qué empieza?', opciones: ['La modelización: un esquema que exprese con exactitud los datos a almacenar', 'La creación de las tablas en el SGBD', 'Las reuniones con los futuros usuarios', 'La copia de seguridad'], ok: 0 },
        { tipo: 'test', enunciado: '¿Por qué hay que modelar siguiendo **estándares**?', opciones: ['Para que el modelo sea fácilmente interpretable', 'Para que el SGBD sea más rápido', 'Para no tener que hablar con el usuario', 'Para poder saltarse el análisis'], ok: 0 },
      ],
    },
    {
      id: 'modelos', titulo: 'Los tres modelos: conceptual, lógico y físico', pag: '7–9', esencial: true, min: 9,
      resumen: [
        '**Conceptual**: **fácil de comprender**, para hablar con un usuario **no experto**; representa el problema **como lo concibe el usuario final**. El más común: **Entidad/Relación (E/R)**.',
        '**Lógico**: **más técnico**, **más difícil** para los usuarios, de **fácil traducción** al físico y **depende del SGBD**. El más común: **Relacional**.',
        '**Físico**: el resultado de aplicar el lógico a un **SGBD concreto**; se expresa en **SQL** (sublenguaje **DDL**).',
        'Se hacen **en ese orden**; en problemas **sencillos** se puede **saltar el conceptual** y empezar por el lógico.',
      ],
      teoria: [
        { p: 'Diseñar una base de datos es como construir una casa: primero un **boceto** que entienda el cliente, luego los **planos** del arquitecto y por último la **obra** con unos materiales concretos. En bases de datos son tres **modelos**.' },
        { tabla: [['Modelo', 'Cómo es', 'El más común'],
          ['**Conceptual**', '**Fácil de comprender**: sirve para comunicarse con un usuario **no experto** en informática. Representa el dominio del problema **tal y como lo concibe el usuario final**.', '**Modelo Entidad/Relación (E/R)**'],
          ['**Lógico**', '**Más técnico** que el conceptual y **más difícil** de comprender para los usuarios. Tiene **fácil traducción al modelo físico**. **Depende del SGBD**.', '**Modelo Relacional**'],
          ['**Físico**', 'Es el resultado de **aplicar el modelo lógico a un SGBD concreto**. Se suele expresar en **SQL**, concretamente con el sublenguaje **DDL**.', 'Sentencias **CREATE TABLE**']] },
        { widget: 'modelos' },
        { caja: 'clave', t: 'Orden: **conceptual → lógico → físico**. En **problemas sencillos** se puede **obviar el conceptual** y empezar directamente por el **lógico**.' },
        { caja: 'trampa', t: 'El que **depende del SGBD** es el **lógico** (y el físico, que es para **uno concreto**). El **conceptual no** depende del SGBD: es el del usuario. Y el E/R es **conceptual**; el relacional, **lógico**.' },
        { caja: 'extra', t: 'Muchos libros dicen que el modelo lógico depende del **tipo** de SGBD (relacional, documental…) pero no de un producto concreto (MySQL u Oracle); el físico sí depende del producto concreto. Para el examen, quédate con lo de los apuntes: «depende del SGBD».' },
      ],
      ejercicios: [
        { tipo: 'clasificar', e: true, enunciado: '¿De qué modelo es cada característica?', grupos: ['Conceptual', 'Lógico', 'Físico'], items: [['Para comunicarse con un usuario no experto', 0], ['Representa el problema como lo ve el usuario final', 0], ['El más común es el E/R', 0], ['Más técnico y más difícil para el usuario', 1], ['El más común es el relacional', 1], ['Fácil traducción al modelo físico', 1], ['Se aplica a un SGBD concreto', 2], ['Se escribe en SQL (DDL)', 2]] },
        { tipo: 'test', e: true, enunciado: 'El modelo **Entidad/Relación** es el más común de los modelos…', opciones: ['Conceptuales', 'Lógicos', 'Físicos', 'Relacionales'], ok: 0 },
        { tipo: 'test', e: true, enunciado: '¿Qué sublenguaje de SQL se usa para expresar el modelo **físico**?', opciones: ['DDL', 'DML', 'DCL', 'TCL'], ok: 0, explicacion: 'Crea la estructura: CREATE TABLE…' },
        { tipo: 'test', e: true, enunciado: '¿Cuándo se puede **saltar** el modelo conceptual?', opciones: ['En problemas sencillos: se empieza directamente por el lógico', 'Nunca', 'Cuando el SGBD es corporativo', 'Cuando ya existe el modelo físico'], ok: 0 },
        { tipo: 'ordenar', enunciado: 'Ordena los modelos en el orden en que se hacen.', lineas: ['Modelo conceptual (E/R)', 'Modelo lógico (relacional)', 'Modelo físico (SQL, DDL)'] },
      ],
    },
  ],
  juegos: [
    {
      id: 'modelos-rapido', titulo: '¿Conceptual, lógico o físico?', tiempo: 60, meta: 140,
      desc: 'Te sale una característica y eliges el **modelo**. **60 s**, 3 vidas y racha que multiplica.',
      grupos: ['Conceptual', 'Lógico', 'Físico'],
      items: [
        ['Modelo Entidad/Relación', 0], ['Lo entiende un usuario no experto', 0], ['El problema tal y como lo concibe el usuario final', 0], ['Se dibuja con rectángulos y rombos', 0], ['Se puede saltar en problemas sencillos', 0], ['No depende del SGBD', 0],
        ['Modelo Relacional', 1], ['Algo más técnico que el conceptual', 1], ['Fácil traducción al modelo físico', 1], ['Depende del SGBD (según los apuntes)', 1], ['Más difícil para los usuarios', 1],
        ['CREATE TABLE', 2], ['Sublenguaje DDL', 2], ['Un SGBD concreto (MySQL, Oracle…)', 2], ['El último que se hace', 2],
      ],
    },
  ],
};
