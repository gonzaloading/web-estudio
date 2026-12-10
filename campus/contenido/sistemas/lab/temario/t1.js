// T1 · Introducción a los sistemas informáticos (PDF 1). El profe: seguramente no entra; Turing, solo la teoría.
// Formato de lecciones, ejercicios y juegos: ver lab.js y juegos.js. e: true → sale en «Lo esencial».
export default {
  num: 1, titulo: 'Introducción a los sistemas informáticos', corto: 'Introducción', color: '#7dd3fc', colorClaro: '#0e6a8f',
  desc: 'Sistema informático, el ordenador, la máquina de Turing y las arquitecturas Harvard y Von Neumann.',
  lecciones: [
    {
      id: 'sistema', titulo: 'Sistema informático y ordenador', esencial: false, min: 8,
      resumen: [
        'Sistema informático = **hardware + software + usuarios** (los usuarios también son un componente).',
        'El ordenador es un sistema **digital binario**: todo son 0 (sin corriente) y 1 (con corriente).',
        'Toda operación sigue **Entrada → Procesamiento → Salida**, siempre en ese orden.',
        'Informática = **información + automática**.',
      ],
      teoria: [
        { caja: 'profe', t: 'El tema 1 **seguramente no entra**. Si cae algo, será la máquina de Turing a nivel teórico. Léelo rápido y ve a por los temas fuertes.' },
        { p: 'Un **sistema informático** es cualquier dispositivo electrónico en el que interactúan tres componentes: **hardware** (lo físico), **software** (los programas) y **usuarios** (sin ellos, lo demás no sirve). Móviles, consolas, Smart TV o neveras inteligentes lo son; el más extendido es el ordenador.' },
        { p: 'El **ordenador** es un sistema **digital binario** que procesa instrucciones o datos que llegan por dispositivos de entrada y muestra el resultado en dispositivos de salida. Procesan los componentes **internos**; la entrada y la salida, los **externos** (periféricos).' },
        { caja: 'ejemplo', t: 'Doble clic en un acceso directo (**entrada**) → el SO ejecuta el programa y crea el proceso (**procesamiento**) → lo ves en pantalla (**salida**).' },
        { caja: 'truco', t: 'El botón de encendido es un **1 dentro de un 0**: 1 = hay corriente, 0 = no hay.' },
      ],
      ejercicios: [
        { tipo: 'test', enunciado: '¿Cuáles son los tres componentes de un sistema informático?', opciones: ['Hardware, software y usuarios', 'Placa, procesador y RAM', 'Entrada, proceso y salida', 'Teclado, ratón y monitor'], ok: 0, explicacion: 'Los usuarios también son componente: sin ellos, hardware y software no sirven de nada.' },
        { tipo: 'ordenar', enunciado: 'Ordena lo que pasa al abrir un programa con doble clic.', lineas: ['**Entrada:** haces doble clic en el acceso directo', '**Procesamiento:** el SO ejecuta el programa y crea el proceso', '**Salida:** ves el programa en la pantalla'], explicacion: 'Siempre en este orden: entrada → procesamiento → salida.' },
        { tipo: 'test', enunciado: 'Un ordenador es un sistema…', opciones: ['Digital binario', 'Analógico', 'Digital decimal', 'Mecánico'], ok: 0 },
      ],
    },
    {
      id: 'turing', titulo: 'La máquina de Turing', esencial: true, profe: true, min: 10,
      resumen: [
        'Es un **modelo teórico**, no una arquitectura. La original no se puede construir: su **cinta es infinita**.',
        'Partes: **cinta** (hoy, la memoria), **alfabeto**, **cabeza de L/E** (hoy, el procesador) y **reglas y estados**.',
        'Según el **estado** y el **símbolo leído**, escribe, se mueve y cambia de estado.',
        '**No existe el concepto de periférico.** Alan Turing descifró Enigma: «padre de la computación moderna».',
      ],
      teoria: [
        { caja: 'profe', t: 'Entra **solo a nivel teórico**: qué es y qué partes tiene. No hay que interpretar ninguna máquina. Puede caer a desarrollar.' },
        { p: '**Alan Turing**, matemático inglés, descifró la máquina **Enigma** en la Segunda Guerra Mundial. Se le considera el padre de la computación moderna. Su máquina es un **modelo teórico** de cómo calcula un ordenador.' },
        { tabla: [['Parte', 'Qué es', 'Hoy sería'], ['Cinta infinita', 'Dividida en celdas, con un símbolo en cada una', 'La **memoria**'], ['Alfabeto', 'Los símbolos que se pueden grabar, definidos al principio', '—'], ['Cabeza de lectura/escritura', 'Lee y escribe; se mueve a izquierda y derecha', 'El **procesador**'], ['Reglas y estados', 'Según el estado y lo que lee: escribe, se mueve y cambia de estado', 'El programa']] },
        { widget: 'turing' },
        { caja: 'trampa', t: 'Decir que es una **arquitectura**. Es un modelo teórico; Harvard y Von Neumann sí son arquitecturas. Y en ella **no hay periféricos**.' },
      ],
      ejercicios: [
        { tipo: 'test', e: true, profe: true, enunciado: 'La máquina de Turing es…', opciones: ['Un modelo teórico', 'La primera arquitectura de ordenador', 'Un ordenador electromecánico de IBM', 'La máquina de cifrado alemana'], ok: 0, explicacion: 'La máquina de cifrado era Enigma, que Turing ayudó a descifrar. El electromecánico de IBM es el Harvard Mark I.' },
        { tipo: 'clasificar', e: true, profe: true, enunciado: 'Une cada parte de la máquina de Turing con lo que sería hoy.', grupos: ['Memoria', 'Procesador', 'No existe'], items: [['La cinta infinita', 0], ['La cabeza de lectura/escritura', 1], ['Un periférico', 2]], explicacion: 'Cinta ≈ memoria y cabeza ≈ procesador. En la máquina de Turing no hay periféricos.' },
        { tipo: 'test', e: true, enunciado: '¿Por qué no se puede construir la máquina de Turing original?', opciones: ['Porque su cinta es infinita', 'Porque no tiene alfabeto', 'Porque necesita periféricos', 'Porque trabaja en decimal'], ok: 0, explicacion: 'Sí existen versiones simplificadas, con cinta finita.' },
        { tipo: 'test', enunciado: 'En cada paso, la máquina decide qué hacer según…', opciones: ['Su estado y el símbolo que lee', 'Lo que escribe el usuario', 'El reloj del procesador', 'El periférico conectado'], ok: 0 },
        { tipo: 'test', enunciado: 'En el ejemplo del simulador, en el estado q0 la máquina…', opciones: ['Invierte cada bit y avanza a la derecha', 'Copia cada bit y retrocede', 'Borra la cinta entera', 'Suma 1 al número de la cinta'], ok: 0, explicacion: 'Lee 0 → escribe 1; lee 1 → escribe 0; y avanza. Al leer B (blanco), para.' },
      ],
    },
    {
      id: 'arquitecturas', titulo: 'Harvard y Von Neumann', esencial: false, min: 10,
      resumen: [
        '**Harvard** (Harvard Mark I, IBM, primer ordenador electromecánico): memoria **separada** en datos e instrucciones; E/S en un único módulo; sin almacenamiento permanente.',
        '**Von Neumann** (la de todos los ordenadores actuales): **memoria única** (volátil), **entrada y salida separadas** y **almacenamiento secundario** → programa almacenado.',
        'Procesador = **unidad de control + UAL** (operaciones aritméticas y lógicas).',
      ],
      teoria: [
        { p: '**Harvard** ya es una arquitectura real; su nombre viene del **Harvard Mark I** (IBM), el primer ordenador electromecánico. Todo se comunica con la **unidad de control**, que procesa las instrucciones; la **UAL** hace operaciones aritméticas (+ − × ÷) y lógicas (< > ≤). UC + UAL = **procesador**.' },
        { p: '**Von Neumann** (John von Neumann, matemático húngaro) es la arquitectura de **todos los ordenadores actuales**.' },
        { tabla: [['', 'Harvard', 'Von Neumann'], ['Memoria', 'Datos e instrucciones **separados** (poco eficiente)', '**Una sola** para todo: más rápido. Volátil'], ['E/S', 'Un único módulo', 'Entrada y salida **separadas**'], ['Almacenamiento secundario', 'No', '**Sí**: nace el programa almacenado']] },
        { caja: 'truco', t: '**H**arvard = memorias **H**echas trozos (separadas). Von Neumann = una sola.' },
      ],
      ejercicios: [
        { tipo: 'clasificar', enunciado: '¿De qué arquitectura es cada rasgo?', grupos: ['Harvard', 'Von Neumann'], items: [['Memoria de datos y de instrucciones separadas', 0], ['Una sola memoria para todo', 1], ['Entrada y salida separadas', 1], ['E/S en un único módulo', 0], ['Almacenamiento secundario', 1], ['La de los ordenadores actuales', 1]] },
        { tipo: 'test', enunciado: 'La UAL hace operaciones…', opciones: ['Aritméticas y lógicas', 'Solo aritméticas', 'De entrada y salida', 'De almacenamiento'], ok: 0 },
        { tipo: 'test', enunciado: 'En Von Neumann nace el concepto de programa almacenado gracias a…', opciones: ['El almacenamiento secundario', 'La unidad de control', 'La UAL', 'Los periféricos'], ok: 0, explicacion: 'Los discos guardan de forma permanente; la memoria principal es volátil.' },
      ],
    },
  ],
  juegos: [
    {
      id: 't1-arq', tipo: 'rapido', titulo: '¿Turing, Harvard o Von Neumann?', meta: 120, tiempo: 60,
      desc: 'Te sale un rasgo y lo clasificas. Rápido, que el tiempo corre.',
      grupos: ['Turing', 'Harvard', 'Von Neumann'],
      items: [['Cinta infinita', 0], ['Modelo teórico, no arquitectura', 0], ['Cabeza de lectura/escritura', 0], ['Alfabeto, reglas y estados', 0], ['No existe el periférico', 0], ['No se puede construir la original', 0],
        ['Harvard Mark I (IBM)', 1], ['Memoria de datos y de instrucciones separadas', 1], ['E/S en un único módulo', 1], ['Aún no hay almacenamiento permanente', 1], ['Primer ordenador electromecánico', 1],
        ['Memoria única para datos e instrucciones', 2], ['Entrada y salida separadas', 2], ['Aparece el almacenamiento secundario', 2], ['Programa almacenado', 2], ['La de todos los ordenadores actuales', 2], ['Matemático húngaro', 2]],
    },
  ],
};
