// T7 · Hardware: componentes externos, periféricos (PDF 7).
export default {
  num: 7, titulo: 'Periféricos', corto: 'Periféricos', color: '#fda4af', colorClaro: '#a3243b',
  desc: 'Los 5 tipos de periféricos, casos que confunden, PS/2 frente a USB y los tipos de impresora.',
  lecciones: [
    {
      id: 'tipos-perifericos', titulo: 'Tipos de periféricos', esencial: true, min: 10,
      resumen: [
        'Periférico = componente **externo** (en la periferia). Es **hardware**.',
        '**5 tipos**: entrada, salida, entrada/salida (mixtos), almacenamiento y comunicación.',
        'Pregunta clave: ¿**solo mete** datos, **solo los saca**, o **las dos cosas**? Si mete y saca, es E/S.',
        'Entrada: teclado (texto), micrófono (audio), webcam (vídeo), escáner (documentos digitalizados).',
      ],
      teoria: [
        { p: 'Lo importante no es estudiarlos uno a uno, sino **saber clasificarlos**.' },
        { tabla: [['Tipo', 'Función', 'Ejemplos'], ['Entrada', 'Introducir datos', 'Teclado, ratón, micrófono, webcam, escáner'], ['Salida', 'Obtener información', 'Monitor, cascos, impresora'], ['Entrada y salida', 'Introducen y obtienen a la vez', 'Pantalla táctil, cascos con micrófono, impresora multifunción'], ['Almacenamiento', 'Guardar de forma permanente', 'Disco duro externo, pendrive, SD, microSD'], ['Comunicación', 'Conectar ordenadores en red', 'Router, switch, punto de acceso']] },
        { widget: 'periferico' },
        { caja: 'trampa', t: 'Auriculares → **salida**. Auriculares **con micrófono** → **E/S**. Impresora → salida; **multifunción** (imprime y escanea) → E/S.' },
      ],
      ejercicios: [
        { tipo: 'clasificar', e: true, enunciado: 'Clasifica cada periférico.', grupos: ['Entrada', 'Salida', 'E/S', 'Almacenamiento', 'Comunicación'], items: [['Escáner', 0], ['Monitor', 1], ['Pantalla táctil', 2], ['microSD', 3], ['Switch', 4], ['Cascos con micrófono', 2], ['Altavoces', 1]] },
        { tipo: 'test', e: true, enunciado: '¿Cuántos tipos de periféricos hay?', opciones: ['5', '3', '4', '6'], ok: 0 },
        { tipo: 'test', e: true, enunciado: 'Una cámara web introduce datos de tipo…', opciones: ['Vídeo', 'Texto', 'Audio', 'Documentos digitalizados'], ok: 0 },
        { tipo: 'test', enunciado: 'Para clasificar un periférico, la pregunta clave es…', opciones: ['¿Solo mete datos, solo los saca o las dos cosas?', '¿Cuánto cuesta?', '¿Es inalámbrico?', '¿Lleva USB?'], ok: 0 },
      ],
    },
    {
      id: 'impresoras', titulo: 'Teclado, ratón e impresoras', esencial: true, min: 10,
      resumen: [
        'Teclado y ratón: hoy por **USB** (**plug & play**: funciona al conectarlo); antes **PS/2** (si no estaba al arrancar, no funcionaba).',
        '**Matricial**: por impacto, como una máquina de escribir (en desuso). **Inyección**: gotas de tinta (las más populares).',
        '**Láser**: tóner (tinta en polvo) fijado con calor y presión. **Térmica**: agujas calientes sobre papel termosensible (tickets). **3D**: crea objetos (prótesis).',
      ],
      teoria: [
        { tabla: [['Conector', 'Comportamiento'], ['PS/2', 'Si no estaba conectado al arrancar, no funcionaba'], ['USB', 'Funciona en cualquier momento: **plug & play**']] },
        { tabla: [['Impresora', 'Cómo imprime', 'Dato clave'], ['Matricial', 'Por **impacto**: aprieta una cinta con tinta contra el papel', 'Antigua, en desuso'], ['Inyección de tinta', 'Expulsa **gotas** muy pequeñas de tinta', 'Las más populares: buena calidad/precio'], ['Láser', 'Fija con **calor y presión** el **tóner** (tinta en polvo)', 'Tinta en polvo'], ['Térmica', '**Agujas calientes** sobre papel termosensible', 'Tickets: supermercados, cajeros'], ['3D', 'Crea **objetos** a partir de un diseño', 'Disruptiva: prótesis, ingeniería']] },
        { caja: 'truco', t: 'Impacto → **matricial**. Gotas → **inyección**. Tóner → **láser**. Ticket → **térmica**. Objeto → **3D**.' },
      ],
      ejercicios: [
        { tipo: 'clasificar', e: true, enunciado: 'Une cada pista con su impresora.', grupos: ['Matricial', 'Inyección', 'Láser', 'Térmica', '3D'], items: [['Por impacto', 0], ['Gotas de tinta', 1], ['Tóner con calor y presión', 2], ['Tickets del supermercado', 3], ['Prótesis en medicina', 4]] },
        { tipo: 'test', e: true, enunciado: 'Que un periférico sea plug & play significa que…', opciones: ['Funciona en cuanto lo conectas', 'Hay que reiniciar para usarlo', 'Solo funciona por PS/2', 'Necesita un driver de pago'], ok: 0 },
        { tipo: 'test', enunciado: 'La impresora más popular por su relación calidad/precio es la…', opciones: ['De inyección de tinta', 'Matricial', 'Térmica', '3D'], ok: 0 },
      ],
    },
  ],
  juegos: [
    {
      id: 't7-clasifica', tipo: 'rapido', titulo: 'Clasificador de periféricos', meta: 150, tiempo: 60,
      desc: 'Te sale un periférico y eliges su tipo. Cuidado con los mixtos.',
      grupos: ['Entrada', 'Salida', 'E/S', 'Almacenamiento', 'Comunicación'],
      items: [['Teclado', 0], ['Ratón', 0], ['Micrófono', 0], ['Webcam', 0], ['Escáner', 0], ['Monitor', 1], ['Auriculares', 1, 'Solo sacan sonido.'], ['Impresora', 1, 'Solo imprime.'], ['Altavoces', 1],
        ['Pantalla táctil', 2, 'Muestra y recibe toques.'], ['Auriculares con micrófono', 2, 'Sacan sonido y meten voz.'], ['Impresora multifunción', 2, 'Imprime y escanea.'],
        ['Disco duro externo', 3], ['Pendrive', 3], ['Tarjeta SD', 3], ['microSD', 3], ['Router', 4], ['Switch', 4], ['Punto de acceso', 4]],
    },
  ],
};
