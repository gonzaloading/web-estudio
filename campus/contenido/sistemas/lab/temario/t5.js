// T5 · Hardware: placa base y procesador (PDF 5). El profe: por qué más núcleos ganan a más GHz.
const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const pick = a => a[R(0, a.length - 1)];
const f = x => String(+x.toFixed(2)).replace('.', ',');

// Minijuego: carreras de procesadores y piezas de la placa
const PIEZAS = [
  ['Sustituye a PCI y AGP; anchos x1, x4, x8 y x16', 'PCI-Express'], ['El bus de expansión más antiguo, obsoleto', 'ISA'], ['Bus solo para tarjetas gráficas, de Intel', 'AGP'],
  ['Sustituye a IDE; también lo usan los SSD', 'SATA'], ['Conector muy usado hoy para SSD', 'M.2'], ['Discos y CD/DVD antiguos, en desuso', 'IDE'],
  ['Lleva audio y vídeo', 'HDMI'], ['Solo vídeo; señal digital y analógica', 'DVI'], ['Comprueba el hardware una vez, al arrancar', 'BIOS'], ['Sustituye a la BIOS', 'UEFI'],
  ['Comunica procesador y chipset hoy', 'DMI'], ['Decide qué procesadores admite la placa', 'Socket'], ['Busca las instrucciones en la RAM', 'Unidad de control'], ['Operaciones aritméticas y lógicas', 'ALU'],
];
const TODAS = PIEZAS.map(p => p[1]);
function carrera() {
  if (Math.random() < 0.4) {
    const [q, ok] = pick(PIEZAS), ops = [ok, ...TODAS.filter(x => x !== ok).sort(() => Math.random() - .5).slice(0, 3)];
    return { q, ops, ok: 0, exp: `Es ${ok}.` };
  }
  const n = pick([12, 16, 24, 32, 36, 48]), cs = [2, 4, 6, 8, 12].filter(c => n % c === 0), ts = [0.5, 0.75, 1, 1.5, 2];
  let a = { c: pick(cs), t: pick(ts) }, b = { c: pick(cs), t: pick(ts) };
  if (a.c === b.c) b.c = cs.find(c => c !== a.c) || b.c;
  const ta = (n / a.c) * a.t, tb = (n / b.c) * b.t;
  return {
    q: `**${n} instrucciones.** A: ${a.c} núcleos, ${f(a.t)} s por instrucción. B: ${b.c} núcleos, ${f(b.t)} s. ¿Cuál acaba antes?`,
    ops: ['A', 'B', 'Empate'], ok: ta < tb ? 0 : tb < ta ? 1 : 2, fijas: true,
    exp: `A: ${n} ÷ ${a.c} = ${n / a.c} tandas × ${f(a.t)} s = ${f(ta)} s. B: ${n / b.c} × ${f(b.t)} s = ${f(tb)} s.`,
  };
}

export default {
  num: 5, titulo: 'Placa base y procesador', corto: 'Placa y CPU', color: '#86efac', colorClaro: '#1b7a3c',
  desc: 'Formatos de placa, chipset, sockets, buses, conectores, BIOS/UEFI y cómo elegir un procesador.',
  lecciones: [
    {
      id: 'placa', titulo: 'Placa base y chipset', esencial: true, min: 10,
      resumen: [
        'Placa base (placa madre) = **componente integrador**: todo se conecta a ella. Todo va soldado a la **PCB** (*Printed Circuit Board*).',
        'Formatos: XT y AT (antiguos), **ATX** (el más usado hoy), **WTX** (servidores).',
        '**Chipset** = conjunto de chips. Antes, dos puentes: **Northbridge** (lo rápido: RAM, gráfica integrada; directo a la CPU) y **Southbridge** (periféricos y baja velocidad; a través del Northbridge).',
        'Hoy el Northbridge está **dentro del procesador**, y procesador y chipset se comunican por el **DMI**.',
      ],
      teoria: [
        { p: 'La **placa base** (*motherboard*, *mainboard*) comunica todos los componentes. Los conectores traseros de la torre son de la placa. Va vertical en sobremesa y horizontal en portátiles, y de ella dependen mucho la velocidad y las prestaciones.' },
        { tabla: [['Formato', 'Nota'], ['XT, AT', 'Antiguos'], ['ATX', 'El más usado hoy'], ['WTX', 'Para servidores']] },
        { tabla: [['Puente (placas antiguas)', 'Controla', 'Con la CPU'], ['Northbridge', 'Lo más rápido: RAM, gráfica integrada', 'Conexión directa'], ['Southbridge', 'Periféricos y funciones de baja velocidad', 'A través del Northbridge']] },
        { caja: 'clave', t: 'Hoy el **Northbridge está integrado en el procesador**, y procesador y chipset hablan por el **DMI** (*Direct Media Interface*).' },
      ],
      ejercicios: [
        { tipo: 'clasificar', e: true, enunciado: '¿Northbridge o Southbridge (placas antiguas)?', grupos: ['Northbridge', 'Southbridge'], items: [['Controla la RAM', 0], ['Periféricos y funciones de baja velocidad', 1], ['Conexión directa con la CPU', 0], ['Llega a la CPU a través del otro puente', 1]] },
        { tipo: 'test', e: true, enunciado: 'Hoy el Northbridge está…', opciones: ['Integrado en el procesador', 'En el Southbridge', 'En la BIOS', 'En la tarjeta gráfica'], ok: 0 },
        { tipo: 'test', enunciado: 'El formato de placa más usado hoy es…', opciones: ['ATX', 'WTX', 'AT', 'XT'], ok: 0, explicacion: 'WTX es para servidores; XT y AT son antiguos.' },
      ],
    },
    {
      id: 'ranuras-bios', titulo: 'Ranuras, buses, conectores y BIOS', esencial: true, min: 12,
      resumen: [
        '**Socket**: decide qué procesadores admite la placa (ej.: socket 1151).',
        'Buses de expansión: **ISA** (el más antiguo, obsoleto), **PCI** (de Intel, aún se usa), **AGP** (solo gráficas, de Intel), **PCI-Express** (sustituye a PCI y AGP; x1, x4, x8, x16).',
        'Vídeo: **HDMI** audio y vídeo; **VGA** solo vídeo; **DVI** solo vídeo, digital y analógica.',
        'Discos: **IDE** (en desuso) → **SATA** (también SSD) · **M.2** para SSD.',
        '**BIOS**: comprueba los componentes **una vez, al arrancar**; está en memoria de solo lectura (ROM, EPROM, EEPROM). Hoy la sustituye la **UEFI**.',
      ],
      teoria: [
        { p: '**Zócalos:** de memoria (para los módulos de RAM) y de procesador (**socket**): si quieres un procesador concreto, compra una placa con socket compatible.' },
        { tabla: [['Bus de expansión', 'Lo que hay que saber'], ['ISA', 'El más antiguo. Obsoleto'], ['PCI', 'El más extendido y aún se usa. De Intel'], ['AGP', 'Solo para tarjetas gráficas. De Intel'], ['PCI-Express', 'Sustituye a PCI y AGP. Anchos x1, x4, x8 y x16']] },
        { tabla: [['Conector', 'Para qué'], ['HDMI', 'Audio y vídeo'], ['VGA', 'Solo vídeo'], ['DVI', 'Solo vídeo; señal digital y analógica'], ['IDE', 'Discos y CD/DVD. En desuso'], ['SATA', 'Sustituye a IDE; también SSD'], ['M.2', 'Muy usado hoy para SSD']] },
        { p: '**BIOS** (*Basic Input Output System*): al arrancar comprueba que los componentes necesarios están bien instalados. Se ejecuta **una sola vez**, en el arranque, y va en una memoria de **solo lectura** (ROM, EPROM o EEPROM). Se usa desde los 80; hoy la ha sustituido la **UEFI** (el mismo programa, mejorado), aunque por costumbre se sigue llamando BIOS.' },
      ],
      ejercicios: [
        { tipo: 'test', e: true, enunciado: 'PCI-Express sustituye a…', opciones: ['PCI y AGP', 'ISA e IDE', 'SATA y M.2', 'HDMI y VGA'], ok: 0 },
        { tipo: 'test', e: true, enunciado: 'Para llevar audio y vídeo a la tele con un solo cable usas…', opciones: ['HDMI', 'VGA', 'DVI', 'PS/2'], ok: 0 },
        { tipo: 'test', e: true, enunciado: 'La BIOS se ejecuta…', opciones: ['Una sola vez, al arrancar', 'Cada vez que abres un programa', 'Continuamente', 'Solo al apagar'], ok: 0 },
        { tipo: 'clasificar', enunciado: '¿Para qué sirve cada conector?', grupos: ['Discos', 'Tarjetas de expansión', 'Vídeo'], items: [['SATA', 0], ['M.2', 0], ['IDE', 0], ['PCI-Express', 1], ['AGP', 1], ['HDMI', 2], ['DVI', 2]] },
        { tipo: 'test', enunciado: 'Para montar un procesador concreto, la placa tiene que tener…', opciones: ['Un socket compatible', 'Un bus AGP', 'Dos Northbridge', 'Un conector M.2'], ok: 0 },
      ],
    },
    {
      id: 'cpu', titulo: 'El procesador: núcleos, GHz y caché', esencial: true, profe: true, min: 14,
      resumen: [
        'Partes: **unidad de control** (busca las instrucciones en la RAM y las ejecuta), **ALU** (operaciones aritméticas y lógicas) y **registros** (acceso casi inmediato).',
        'Para elegirlo mira **tres cosas**: frecuencia, núcleos y caché. Más GHz **no** significa mejor procesador.',
        'Frecuencia **interna** (la del procesador por dentro) y **externa** (con la placa; cuanto menor, más barata la placa).',
        'Cada **núcleo** funciona como un procesador independiente: tiempo = (instrucciones ÷ núcleos) × lo que tarda cada una.',
        'Caché: memoria dentro del procesador, más rápida que la RAM y más pequeña. **L1** la más rápida y pequeña; L2; **L3** la más lenta y grande.',
      ],
      teoria: [
        { caja: 'profe', t: 'Pregunta fija: **¿por qué son mejores más núcleos que pocos a más velocidad?** Porque los núcleos hacen **varias instrucciones a la vez**; los GHz solo hacen más rápida cada una.' },
        { tabla: [['Parte', 'Función'], ['Unidad de control', 'Busca las instrucciones en la RAM, las ejecuta y las procesa. Llama a la ALU para operar'], ['ALU', 'Operaciones aritméticas (+ − × ÷) y lógicas (<, >, ≤…)'], ['Registros', 'Almacenes internos; acceso prácticamente inmediato']] },
        { p: 'Fabricantes: **Intel** y **AMD**. El procesador tiene que ser compatible con el **chipset** y el **socket** de la placa.' },
        { h: '1 · Frecuencia de reloj (GHz)' },
        { ul: ['**Interna**: la que maneja el procesador por dentro (2,4 GHz, 3 GHz…).', '**Externa**: con la que se comunica con la placa. Cuanto menor, más barata la placa.'] },
        { h: '2 · Núcleos' },
        { p: 'Dual-core (2), quad-core (4), octa-core (8)… hasta 128. Cada núcleo ejecuta una instrucción a la vez, como si fuera un procesador independiente.' },
        { widget: 'nucleos' },
        { caja: 'ejemplo', t: 'Ejemplo del profe: 24 instrucciones. A 3 GHz cada una tarda 1 s; a 4 GHz, 0,75 s. **8 núcleos a 3 GHz:** 24 ÷ 8 = 3 tandas × 1 s = **3 s**. **4 núcleos a 4 GHz:** 24 ÷ 4 = 6 tandas × 0,75 s = **4,5 s**. Ganan los núcleos.' },
        { h: '3 · Caché' },
        { p: 'Memoria **dentro del procesador**: más rápida que la RAM pero con menos capacidad. Guarda los datos usados más recientemente, porque es probable que se necesiten pronto. Se mide en **MB**. Cuanta más L1, más caro el procesador.' },
        { tabla: [['Nivel', 'Velocidad', 'Capacidad'], ['L1', 'La más rápida', 'La menor'], ['L2', 'Más lenta que L1', 'Mayor que L1'], ['L3 (y L4)', 'Más lenta que L2', 'Mayor que L2']] },
      ],
      ejercicios: [
        { tipo: 'test', e: true, profe: true, enunciado: '24 instrucciones. A: 8 núcleos, 1 s por instrucción. B: 4 núcleos, 0,75 s. ¿Cuál acaba antes?', opciones: ['A, en 3 s', 'B, en 4,5 s', 'Empatan', 'B, en 3 s'], ok: 0, explicacion: 'A: 24 ÷ 8 = 3 × 1 s = 3 s. B: 24 ÷ 4 = 6 × 0,75 s = 4,5 s.' },
        { tipo: 'escribe', e: true, profe: true, enunciado: '16 instrucciones de 1 s en un procesador de 8 núcleos. ¿Cuántos segundos tarda?', respuesta: ['2', '2s', '2 s'], explicacion: '16 ÷ 8 = 2 tandas × 1 s.' },
        { tipo: 'test', e: true, profe: true, enunciado: 'Un procesador de 4 núcleos tarda 6 s con un programa. Con 8 núcleos a la misma frecuencia tardaría…', opciones: ['3 s', '6 s', '12 s', '2 s'], ok: 0, explicacion: 'El doble de núcleos hace el doble de instrucciones a la vez: la mitad de tiempo.' },
        { tipo: 'test', e: true, profe: true, enunciado: '¿Por qué más núcleos suelen ganar a pocos núcleos con más GHz?', opciones: ['Hacen más instrucciones a la vez; los GHz solo aceleran cada una', 'Porque cada núcleo dobla la caché', 'Porque los GHz solo cuentan en la placa', 'Porque más GHz estropean el chipset'], ok: 0 },
        { tipo: 'ordenar', e: true, enunciado: 'Ordena la caché de más rápida a más lenta.', lineas: ['L1', 'L2', 'L3'] },
        { tipo: 'test', enunciado: 'Quien busca las instrucciones en la RAM es…', opciones: ['La unidad de control', 'La ALU', 'Los registros', 'La caché L3'], ok: 0 },
        { tipo: 'test', enunciado: 'Cuanto menor es la frecuencia externa del procesador…', opciones: ['Más barata es la placa base', 'Más núcleos tiene', 'Más rápida es la RAM', 'Más cara es la placa'], ok: 0 },
      ],
    },
  ],
  juegos: [
    { id: 't5-carrera', tipo: 'rapido', titulo: 'Carrera de procesadores', meta: 120, tiempo: 75, gen: carrera, desc: 'Decide qué procesador gana (tandas × tiempo) y reconoce cada pieza de la placa.' },
  ],
};
