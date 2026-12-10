// T3 · Componentes de un sistema informático (PDF 3).
export default {
  num: 3, titulo: 'Componentes de un sistema informático', corto: 'Componentes', color: '#a5b4fc', colorClaro: '#3f47a8',
  desc: 'Hardware interno y periféricos, el software y el SO, las capas del sistema y los usuarios.',
  lecciones: [
    {
      id: 'hardware', titulo: 'Hardware: internos y periféricos', esencial: true, min: 10,
      resumen: [
        'Hardware = la parte **física** (los **cables también**). Se divide en **internos** y **externos (periféricos)**.',
        'Internos: **placa base** (elemento integrador), **CPU** (solo el procesador), **RAM** (volátil) y **almacenamiento secundario** (permanente).',
        'Periféricos: entrada, salida, E/S, almacenamiento e interconexión.',
        'Si se va la luz y pierdes lo no guardado, estaba en la **RAM**. Guardar = pasarlo al almacenamiento secundario.',
      ],
      teoria: [
        { tabla: [['Componente interno', 'Función'], ['Placa base', '**Elemento integrador**: conecta todos los componentes'], ['CPU (UCP)', 'El microprocesador: procesa y ejecuta las instrucciones'], ['Memoria RAM', 'Memoria principal: guarda los procesos. **Volátil**'], ['Almacenamiento secundario', '**Permanente**: HDD, SSD, DVD, Blu-ray, USB']] },
        { caja: 'trampa', t: '«Me he comprado una CPU» por un ordenador nuevo es **incorrecto**: CPU (*Central Processing Unit*, UCP) es **solo el procesador**.' },
        { tabla: [['Periférico de…', 'Ejemplos'], ['Entrada', 'Teclado, ratón'], ['Salida', 'Monitor, impresora, altavoces'], ['Entrada/salida', 'Pantalla táctil, impresora multifunción'], ['Almacenamiento', 'Disco duro externo, tarjeta SD, memoria USB'], ['Interconexión', 'Switch, router']] },
        { caja: 'truco', t: '¿Dentro de la caja? **Interno**. ¿Se conecta desde fuera? **Periférico**. La tarjeta gráfica es interna; el monitor, periférico.' },
      ],
      ejercicios: [
        { tipo: 'clasificar', e: true, enunciado: '¿Interno o periférico?', grupos: ['Interno', 'Periférico'], items: [['Tarjeta gráfica', 0], ['Router', 1], ['Disco duro interno', 0], ['Tarjeta SD', 1], ['Placa base', 0], ['Pantalla táctil', 1]] },
        { tipo: 'test', e: true, enunciado: 'Se va la luz y pierdes lo que no habías guardado. Estaba en…', opciones: ['La RAM', 'El disco duro', 'La BIOS', 'El SSD'], ok: 0, explicacion: 'La RAM es volátil.' },
        { tipo: 'test', e: true, enunciado: 'El elemento integrador, que conecta todos los componentes, es…', opciones: ['La placa base', 'La CPU', 'La fuente', 'El chipset'], ok: 0 },
        { tipo: 'test', enunciado: 'Los cables de un ordenador son…', opciones: ['Hardware', 'Software', 'Periféricos de entrada', 'Ni hardware ni software'], ok: 0 },
      ],
    },
    {
      id: 'software-usuarios', titulo: 'Software, capas y usuarios', esencial: true, min: 8,
      resumen: [
        'Software = la parte **lógica**, los programas. El más importante: el **sistema operativo**.',
        'Capas: **usuario → aplicaciones → SO → hardware**. Nada llega al hardware sin pasar por el SO.',
        'Usuarios: de **perfil técnico** (trabajan profesionalmente con estos sistemas) o **finales** (uso básico).',
      ],
      teoria: [
        { p: 'El **sistema operativo** hace que todo funcione: gestiona usuarios, procesos, red y ficheros. Sin él, el ordenador es «un pisapapeles caro».' },
        { widget: 'capas' },
        { tabla: [['Usuario', 'Quiénes son'], ['De perfil técnico', 'Trabajan profesionalmente con estos sistemas (vosotros, al acabar el ciclo)'], ['Final', 'Manejan el sistema de forma básica, sin conocimientos técnicos elevados']] },
      ],
      ejercicios: [
        { tipo: 'ordenar', e: true, enunciado: 'Ordena las capas del sistema de arriba abajo.', lineas: ['Usuario', 'Aplicaciones', 'Sistema operativo', 'Hardware'] },
        { tipo: 'test', e: true, enunciado: 'Sin sistema operativo, guardar algo en el disco…', opciones: ['No se puede', 'Se puede desde cualquier aplicación', 'Se puede, pero más lento', 'Solo se puede en SSD'], ok: 0 },
        { tipo: 'test', enunciado: 'Quien maneja el ordenador sin conocimientos técnicos elevados es un usuario…', opciones: ['Final', 'De perfil técnico', 'Interno', 'Administrador'], ok: 0 },
      ],
    },
  ],
  juegos: [
    {
      id: 't3-dentro-fuera', tipo: 'rapido', titulo: '¿Dentro o fuera de la caja?', meta: 150, tiempo: 60,
      desc: 'Clasifica cada pieza: interna o periférico, y de qué tipo.',
      grupos: ['Interno', 'Entrada', 'Salida', 'E/S', 'Almacenamiento', 'Interconexión'],
      items: [['Placa base', 0], ['Procesador', 0], ['Memoria RAM', 0], ['Disco duro interno', 0], ['Tarjeta gráfica', 0], ['Fuente de alimentación', 0],
        ['Teclado', 1], ['Ratón', 1], ['Micrófono', 1], ['Monitor', 2], ['Altavoces', 2], ['Impresora', 2],
        ['Pantalla táctil', 3], ['Impresora multifunción', 3], ['Disco duro externo', 4], ['Memoria USB', 4], ['Tarjeta SD', 4], ['Switch', 5], ['Router', 5]],
    },
  ],
};
