// B4 · Evolución y tipos de bases de datos (UD 1, diapositivas 39–48).
export default {
  num: 4, tema: 1, titulo: 'Evolución y tipos de bases de datos', corto: 'Evolución y tipos', color: '#fcd34d', colorClaro: '#92400e',
  desc: 'De las cintas magnéticas a las BBDD distribuidas: cada época con su soporte y su tipo de base de datos, y la tabla de tipos.',
  lecciones: [
    {
      id: 'evolucion', titulo: 'La evolución de las bases de datos', pag: '39–47', esencial: true, min: 13,
      resumen: [
        '**1950**: **cintas magnéticas** (lectura **secuencial**), ficheros maestros y de movimientos: «**aplicaciones basadas en sistemas de ficheros**» = **generación cero**.',
        '**1960**: **discos magnéticos** (acceso **directo**) → BBDD **jerárquicas** y **en red** (listas enlazadas y árboles).',
        '**1970**: BBDD **relacionales**. **Larry Ellison** (Oracle) se inspira en un artículo de **Edgar F. Codd**; Oracle nace como proyecto para la **CIA**. El modelo de Codd sigue siendo el más usado.',
        '**1980**: IBM lanza **DB2** y, según los apuntes, más tarde **SQL**, hoy el estándar de las BBDD relacionales.',
        '**Mediados de los 90**: DB2 divide una BD en **varios servidores** → **paralelas** · **finales de los 90**: IBM y Oracle → **orientadas a objetos**.',
        '**Internet**: **distribuidas** (varios **nodos**) y **multidimensionales** (**cubos**, ayuda a la decisión) · **últimos años**: **espaciales o geográficas**, **documentales** y **deductivas**.',
      ],
      teoria: [
        { widget: 'linea' },
        { h: 'Las épocas, una a una' },
        { tabla: [['Época', 'Qué pasa'],
          ['**Años 50**', 'Se inventan las **cintas magnéticas**, de **lectura secuencial**. Guardan **ficheros maestros y de movimientos**. Son las «**aplicaciones basadas en sistemas de ficheros**», la **generación cero** de las BBDD.'],
          ['**Años 60**', 'Se generalizan los **discos magnéticos**, de **acceso directo**. Aparecen las BBDD **jerárquicas** y **en red**, que estructuran la información en **listas enlazadas** y **árboles**.'],
          ['**Años 70**', 'Surgen las BBDD **relacionales**. **Larry Ellison** (fundador de **Oracle**) se inspira en un artículo de **Edgar Frank Codd** para su SGBD, que nace como proyecto para la **CIA** y luego se comercializa. El **modelo relacional** de Codd **sigue siendo el más usado**.'],
          ['**Años 80**', '**IBM** lanza su SGBD **DB2** y, unos años más tarde según los apuntes, el lenguaje **SQL** (*Structured Query Language*), hoy el **estándar** para manipular BBDD relacionales.'],
          ['**Mediados de los 90**', 'IBM saca una versión de DB2 capaz de **dividir una BD grande en varios servidores** comunicados por líneas de alta velocidad: BBDD **paralelas**.'],
          ['**Finales de los 90**', '**IBM y Oracle** añaden a sus SGBD la capacidad de manipular **objetos**: BBDD **orientadas a objetos**. En vez de tablas, guardan **colecciones de objetos** que contienen **datos e instrucciones** para procesarlos.'],
          ['**Llega Internet**', 'La información crece de forma **exponencial**. Surgen las **distribuidas** (más **ordenadores o nodos** controlando la BD) y las **multidimensionales** (datos en **cubos**, para el software de **ayuda a la decisión**).'],
          ['**Últimos años**', '**Espaciales o geográficas** (mapas y símbolos de superficies), **documentales** (búsquedas complejas en **textos largos**) y **deductivas** (guardan **hechos** y, con la **lógica**, extraen **hechos nuevos** por **inferencia**).']] },
        { caja: 'nota', t: 'La **diapositiva 41** dice que las BBDD **en red** son las de «un padre con varios hijos» y que las **jerárquicas** evolucionaron de ellas y permiten que «un hijo tenga varios padres». **Está al revés**: las **jerárquicas** son árboles (cada hijo tiene **un solo padre**) y las **en red** son la evolución que permite que **un hijo tenga varios padres** (grafos). La propia tabla de la diapositiva 48 lo pone bien: jerárquicas = árboles; en red = grafos. Si te lo preguntan tal cual, piensa en qué te piden: si citan la diapositiva, responde como los apuntes.' },
        { caja: 'nota', t: 'Los apuntes dicen que IBM creó **SQL** «unos años más tarde» que **DB2** (años 80). En realidad IBM desarrolló **SQL** (entonces «SEQUEL») **en los años 70**, antes que DB2. **En el examen**, si preguntan por el orden, responde como los apuntes.' },
        { caja: 'extra', t: 'Las «orientadas a objetos» de Oracle e IBM son en realidad **objeto-relacionales**: siguen siendo relacionales y añaden objetos. Y lo que hoy se llama **NoSQL** (MongoDB, por ejemplo) es la familia de las documentales y parecidas.' },
        { caja: 'truco', t: 'Orden de soportes y modelos: **cinta** → **disco** → **jerárquicas y en red** → **relacionales (Codd)** → **DB2 + SQL** → **paralelas** → **objetos** → **distribuidas y multidimensionales** → **geográficas, documentales y deductivas**.' },
      ],
      ejercicios: [
        { tipo: 'ordenar', e: true, enunciado: 'Ordena de **más antiguo a más moderno**.', lineas: ['Cintas magnéticas y sistemas de ficheros', 'Discos magnéticos: BBDD jerárquicas y en red', 'BBDD relacionales (Codd)', 'DB2 de IBM', 'BBDD paralelas', 'BBDD orientadas a objetos', 'BBDD distribuidas y multidimensionales'] },
        { tipo: 'test', e: true, enunciado: 'La «**generación cero**» de las bases de datos son…', opciones: ['Las aplicaciones basadas en sistemas de ficheros', 'Las BBDD jerárquicas', 'Las BBDD relacionales', 'Las BBDD en red'], ok: 0 },
        { tipo: 'test', e: true, enunciado: '¿En qué artículo se inspiró **Larry Ellison** para desarrollar el SGBD de Oracle?', opciones: ['En uno de Edgar Frank Codd', 'En uno de IBM sobre DB2', 'En el estándar SQL', 'En uno de la CIA'], ok: 0, explicacion: 'Oracle nació como un proyecto para la CIA, pero la idea del modelo relacional es de Codd.' },
        { tipo: 'test', e: true, enunciado: 'Las BBDD que organizan los datos en **cubos** y se usan en el software de **ayuda a la decisión** son…', opciones: ['Multidimensionales', 'Distribuidas', 'Deductivas', 'Paralelas'], ok: 0 },
        { tipo: 'test', enunciado: 'Las BBDD **paralelas** surgen cuando…', opciones: ['IBM saca una versión de DB2 que divide una BD grande en varios servidores', 'Aparece Internet', 'Se inventan los discos magnéticos', 'Oracle añade objetos a su SGBD'], ok: 0 },
        { tipo: 'test', enunciado: 'Las BBDD **deductivas**…', opciones: ['Guardan hechos y, con la lógica, extraen hechos nuevos por inferencia', 'Permiten búsquedas complejas en textos largos', 'Guardan mapas y símbolos geográficos', 'Dividen la BD entre varios nodos'], ok: 0 },
        { tipo: 'test', nivel: 2, enunciado: '¿Qué tienen en común las BBDD **jerárquicas** y **en red**?', opciones: ['Aparecieron en los años 60 con los discos y usan listas enlazadas y árboles', 'Las inventó Codd en los años 70', 'Guardan colecciones de objetos', 'Funcionan solo sobre cintas magnéticas'], ok: 0 },
      ],
    },
    {
      id: 'tipos-bd', titulo: 'Tipos de bases de datos', pag: '48', esencial: true, min: 6,
      resumen: [
        'Guardadas en **varios ficheros**: sistemas de ficheros (**datos en ficheros**), jerárquicas (**listas y árboles**) y en red (**árboles y grafos**).',
        'En **una o varias BBDD**: relacionales (**tablas y relaciones**), orientadas a objetos (**objetos complejos con comportamiento**), geográficas (**puntos, líneas y polígonos**), deductivas (**hechos y reglas**) y documentales (**documentos**).',
        'En **varias BBDD en varios ordenadores**: distribuidas (**gran cantidad de información**) y multidimensionales (**cubos**).',
      ],
      teoria: [
        { tabla: [['Tipo de BD', 'Datos almacenados', 'Almacenamiento'],
          ['Sistemas de ficheros', 'Datos en ficheros', '**Varios ficheros**'], ['Jerárquicas', 'Estructuras de datos (**listas y árboles**)', '**Varios ficheros**'], ['En red', 'Estructuras de datos (**árboles y grafos**)', '**Varios ficheros**'],
          ['Relacionales', '**Tablas y relaciones**', '**Una o varias BBDD**'], ['Orientadas a objetos', '**Objetos complejos con comportamiento**', '**Una o varias BBDD**'], ['Geográficas', '**Puntos, líneas y polígonos**', '**Una o varias BBDD**'], ['Deductivas', '**Hechos y reglas**', '**Una o varias BBDD**'], ['Documentales', '**Documentos**', '**Una o varias BBDD**'],
          ['Distribuidas', '**Gran cantidad de información**', '**Varias BBDD en varios ordenadores**'], ['Multidimensionales', '**Cubos**', '**Varias BBDD en varios ordenadores**']] },
        { caja: 'truco', t: 'Tres grupos según dónde se guardan: las **antiguas** (ficheros, jerárquicas, en red) en **varios ficheros**; las **del medio** (relacionales, objetos, geográficas, deductivas, documentales) en **una o varias BBDD**; las **grandes** (distribuidas y multidimensionales) en **varias BBDD en varios ordenadores**.' },
        { caja: 'ejemplo', t: 'Google Maps encaja con las **geográficas** (puntos, líneas y polígonos). Un buscador de sentencias judiciales, con las **documentales**. Los informes de ventas por año × tienda × producto de una cadena, con las **multidimensionales** (un cubo de tres dimensiones).' },
      ],
      ejercicios: [
        { tipo: 'clasificar', e: true, enunciado: '¿Qué guarda cada tipo de base de datos?', grupos: ['Tablas y relaciones', 'Puntos, líneas y polígonos', 'Hechos y reglas', 'Cubos'], items: [['Relacionales', 0], ['Geográficas', 1], ['Deductivas', 2], ['Multidimensionales', 3]] },
        { tipo: 'test', e: true, enunciado: 'Según la tabla de los apuntes, las BBDD **jerárquicas** guardan…', opciones: ['Estructuras de datos: listas y árboles', 'Estructuras de datos: árboles y grafos', 'Tablas y relaciones', 'Objetos complejos con comportamiento'], ok: 0, explicacion: 'Árboles y grafos son las de en red.' },
        { tipo: 'test', e: true, enunciado: '¿Qué tipos se almacenan en **varias BBDD en varios ordenadores**?', opciones: ['Distribuidas y multidimensionales', 'Relacionales y documentales', 'Jerárquicas y en red', 'Deductivas y geográficas'], ok: 0 },
        { tipo: 'test', enunciado: 'Las BBDD orientadas a objetos guardan…', opciones: ['Objetos complejos con comportamiento', 'Documentos', 'Hechos y reglas', 'Datos en ficheros'], ok: 0 },
      ],
    },
  ],
  juegos: [
    {
      id: 'tipos-par', titulo: 'Relaciona: tipos e hitos', tipo: 'parejas', meta: 140,
      desc: 'Une cada **tipo de BD o protagonista** con lo que le corresponde. 3 rondas de 5 parejas.',
      pares: [
        ['Jerárquicas', 'Listas y árboles'], ['En red', 'Árboles y grafos'], ['Relacionales', 'Tablas y relaciones'], ['Orientadas a objetos', 'Objetos complejos con comportamiento'], ['Geográficas', 'Puntos, líneas y polígonos'],
        ['Deductivas', 'Hechos y reglas'], ['Documentales', 'Búsquedas complejas en textos largos'], ['Multidimensionales', 'Cubos para la ayuda a la decisión'], ['Distribuidas', 'Varios nodos controlan la BD'], ['Paralelas', 'Una BD grande en varios servidores'],
        ['Edgar F. Codd', 'Definió el modelo relacional'], ['Larry Ellison', 'Fundador de Oracle'], ['DB2', 'SGBD de IBM de los años 80'], ['Cintas magnéticas', 'Años 50, lectura secuencial'], ['Discos magnéticos', 'Años 60, acceso directo'],
      ],
    },
  ],
};
