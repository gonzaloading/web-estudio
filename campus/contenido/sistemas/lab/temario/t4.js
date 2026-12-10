// T4 · Hardware: primeros componentes (PDF 4). El profe: los tipos de refrigeración entran.
const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const pick = a => a[R(0, a.length - 1)];

// Minijuego: alterna sumas de potencia y preguntas rápidas de refrigeración
const REFRI = [
  ['Disipador', 0, 'Pasivo: ayuda a refrigerar sin hacer nada activamente.'], ['Ventilador del procesador', 1, 'Activo, por aire.'], ['Refrigeración líquida', 1, 'Activa: el líquido absorbe calor y se enfría en el radiador.'],
  ['Láminas metálicas en paralelo', 0, 'Es el disipador: pasivo.'], ['Ventilador de la gráfica', 1, 'Activo, por aire.'], ['Radiador ventilado con tubos', 1, 'Parte de la refrigeración líquida: activa.'],
];
function fuenteJusta() {
  if (Math.random() < 0.45) { const [t, g, exp] = pick(REFRI); return { q: `¿Pasivo o activo? **${t}**`, ops: ['Pasivo', 'Activo'], ok: g, exp, fijas: true }; }
  const c = [R(6, 17) * 10 + 5, R(15, 45) * 10 - 5, R(6, 12) * 10], tot = c[0] + c[1] + c[2];
  const ops = [tot, tot - 50, tot - 100, tot + 100].map(x => `${x} W`);
  return { q: `Procesador ${c[0]} W, gráfica ${c[1]} W y el resto ${c[2]} W. ¿Potencia **mínima** de la fuente?`, ops, ok: 0, exp: `${c[0]} + ${c[1]} + ${c[2]} = ${tot} W: la fuente tiene que dar al menos la suma.` };
}

export default {
  num: 4, titulo: 'Caja, refrigeración y fuente', corto: 'Caja y fuente', color: '#fcd34d', colorClaro: '#8a5a00',
  desc: 'Formatos de caja, refrigeración pasiva y activa (aire y líquida) y la fuente de alimentación.',
  lecciones: [
    {
      id: 'caja', titulo: 'La caja', esencial: false, min: 5,
      resumen: [
        'Protege los componentes internos. Hecha sobre todo de **plástico y metal**.',
        'Su tamaño **depende de la placa base**; los nombres son los de los formatos de placa: **XL-ATX** (la más grande), ATX, micro-ATX y **mini-ITX** (la más pequeña).',
      ],
      teoria: [
        { p: 'La **caja, torre o chasis** es la protección externa de los componentes internos. No se elige a la ligera: el tamaño depende de la **placa base** que vaya dentro.' },
        { tabla: [['Formato', 'Tamaño'], ['XL-ATX', 'La más grande'], ['ATX', 'Grande'], ['micro-ATX', 'Mediana'], ['mini-ITX', 'La más pequeña']] },
      ],
      ejercicios: [
        { tipo: 'ordenar', enunciado: 'Ordena las cajas de la más grande a la más pequeña.', lineas: ['XL-ATX', 'ATX', 'micro-ATX', 'mini-ITX'] },
        { tipo: 'test', enunciado: 'El tamaño de la caja depende de…', opciones: ['La placa base', 'La potencia de la fuente', 'El número de ventiladores', 'La RAM'], ok: 0 },
      ],
    },
    {
      id: 'refrigeracion', titulo: 'Refrigeración', esencial: true, profe: true, min: 10,
      resumen: [
        'Mantiene la temperatura adecuada: tanto el **calor** como el **frío** excesivos hacen que los componentes funcionen mal.',
        '**Pasiva**: el **disipador**, pieza metálica con láminas en paralelo por las que circula el aire.',
        '**Activa**: por **aire** (ventiladores en procesador, fuente y gráfica) y **líquida**. El ventilador **no genera aire frío**: mueve y renueva el aire.',
        'Líquida: tubos con líquido que absorbe el calor en el procesador y se enfría en un **radiador ventilado** (convección y conducción). Es **mejor que la de aire**: el líquido conduce mejor el calor.',
        'Líquidos: **agua destilada** (nunca del grifo: cal, sal y bacterias), biodegradables o con partículas (por aspecto, pero dejan sedimentos).',
      ],
      teoria: [
        { caja: 'profe', t: 'Los **tipos de refrigeración** entran. Es una pregunta típica para desarrollar: pasiva frente a activa, y dentro de la activa, aire y líquida.' },
        { tabla: [['Tipo', 'Cómo actúa', 'Ejemplos'], ['Pasivo', 'Ayuda a refrigerar sin hacer nada activamente', 'Disipador'], ['Activo', 'Trabaja activamente para controlar la temperatura', 'Ventiladores (aire) y refrigeración líquida']] },
        { p: '**Disipador:** pieza metálica con láminas en paralelo que dejan circular el aire, para que el aire caliente no se quede estancado sobre el componente.' },
        { p: '**Por aire:** ventiladores en el **procesador**, la **fuente** y la **tarjeta gráfica**. Le ayudan los disipadores y las ranuras de ventilación, por donde sale el aire caliente.' },
        { caja: 'trampa', t: 'El ventilador **no enfría el aire**: lo **mueve** para renovarlo.' },
        { p: '**Líquida:** un circuito de tubos con líquido refrigerante. En el **bloque del procesador** el líquido absorbe el calor; en el **radiador ventilado** se enfría; y vuelve: un **bucle**. Se basa en la **convección** y la **conducción**.' },
        { tabla: [['Líquido', 'Nota'], ['Agua destilada', 'Sí. **Nunca agua normal**: tiene cal, sal e incluso bacterias'], ['Biodegradables', 'Sí'], ['Con partículas', 'Por su aspecto, pero pueden dejar **sedimentos**']] },
      ],
      ejercicios: [
        { tipo: 'clasificar', e: true, profe: true, enunciado: '¿Pasivo o activo?', grupos: ['Pasivo', 'Activo'], items: [['Disipador', 0], ['Ventilador', 1], ['Refrigeración líquida', 1]] },
        { tipo: 'test', e: true, profe: true, enunciado: 'El ventilador no genera aire frío. Entonces, ¿cómo refrigera?', opciones: ['Mueve el aire para renovarlo', 'Enfría el aire con un gas', 'Absorbe el calor con un líquido', 'Bajando el voltaje'], ok: 0 },
        { tipo: 'test', e: true, profe: true, enunciado: 'La refrigeración líquida es mejor que la de aire porque…', opciones: ['El líquido conduce mejor el calor', 'No necesita radiador', 'Es pasiva', 'No usa ventiladores'], ok: 0 },
        { tipo: 'ordenar', e: true, profe: true, enunciado: 'Ordena el ciclo de la refrigeración líquida.', lineas: ['El líquido pasa por el bloque del procesador', 'Absorbe el calor del procesador', 'Llega al radiador ventilado y se enfría', 'Vuelve al procesador: es un bucle'] },
        { tipo: 'test', enunciado: 'En la refrigeración líquida no se usa agua del grifo porque…', opciones: ['Tiene cal, sal e incluso bacterias', 'Conduce peor que el aire', 'Es demasiado fría', 'Se evapora enseguida'], ok: 0 },
      ],
    },
    {
      id: 'fuente', titulo: 'Fuente de alimentación', esencial: true, min: 8,
      resumen: [
        'Conectada a la corriente, **reparte la energía** a todos los componentes.',
        'Transforma la corriente **alterna (AC)** del enchufe en **continua (DC)**; la del ejemplo del tema solo toma 0 V y 5 V, como el binario.',
        'Se mide en **vatios (W)** y tiene que dar **≥ la suma** de lo que piden los componentes. Si da menos, puede no encender o apagarse cuando sube el trabajo.',
      ],
      teoria: [
        { p: 'La **fuente de alimentación** reparte la energía a todos y cada uno de los componentes. Antes de elegirla hay que consultar lo que pide cada componente.' },
        { caja: 'clave', t: '**Potencia de la fuente ≥ suma de lo que piden todos los componentes.** Ejemplo real: para la gráfica RTX 4090 el fabricante recomienda una fuente de **1000 W**.' },
        { widget: 'fuente' },
      ],
      ejercicios: [
        { tipo: 'escribe', e: true, enunciado: 'Procesador 125 W, gráfica 320 W y el resto 105 W. ¿Cuántos vatios debe dar la fuente como mínimo?', respuesta: ['550', '550w', '550 w'], explicacion: '125 + 320 + 105 = 550 W.' },
        { tipo: 'test', e: true, enunciado: 'La fuente transforma la corriente…', opciones: ['Alterna en continua', 'Continua en alterna', 'Alterna en alterna de más voltaje', 'De la batería en alterna'], ok: 0 },
        { tipo: 'test', enunciado: 'Si la fuente da menos potencia de la que piden los componentes…', opciones: ['Puede no encender o apagarse al subir el trabajo', 'Va más lento pero nunca se apaga', 'No pasa nada', 'Se quema la placa al instante'], ok: 0 },
      ],
    },
  ],
  juegos: [
    { id: 't4-fuente', tipo: 'rapido', titulo: 'Fuente justa', meta: 120, tiempo: 60, gen: fuenteJusta, desc: 'Suma vatios a toda velocidad y separa la refrigeración pasiva de la activa.' },
  ],
};
