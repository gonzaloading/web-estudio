// T2 · Representación de la información: sistemas de numeración y unidades de capacidad (PDF 2).
// El profe: las conversiones entran seguro y «hay que saber hacer las tablitas». La tabla ASCII no entra.
const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const H = n => n.toString(16).toUpperCase();
const SUB = { 2: '₂', 8: '₈', 10: '₁₀', 16: '₁₆' };

// Conversiones al azar para el minijuego (respuesta escrita)
function conversion() {
  const tipos = [
    () => { const n = R(5, 63); return { q: `(${n})${SUB[10]} en **binario**`, resp: n.toString(2), exp: 'Divide entre 2 y lee los restos de abajo arriba.' }; },
    () => { const n = R(5, 63); return { q: `(${n.toString(2)})${SUB[2]} en **decimal**`, resp: String(n), exp: 'Suma los pesos (1, 2, 4, 8, 16, 32…) de los bits a 1.', teclado: 'numeric' }; },
    () => { const n = R(17, 255); return { q: `(${H(n)})${SUB[16]} en **decimal**`, resp: String(n), exp: `${H(n)[0]}·16 + ${parseInt(H(n)[1], 16)} = ${n}.`, teclado: 'numeric' }; },
    () => { const n = R(17, 255); return { q: `(${n})${SUB[10]} en **hexadecimal**`, resp: H(n), exp: `${n} ÷ 16 = ${Math.floor(n / 16)}, resto ${n % 16}.` }; },
    () => { const n = R(17, 255), b = n.toString(2).padStart(8, '0'); return { q: `(${b})${SUB[2]} en **hexadecimal**`, resp: H(n), exp: `De 4 en 4: ${b.slice(0, 4)} | ${b.slice(4)} → ${H(n).padStart(2, '0')}.` }; },
    () => { const n = R(9, 255), b = n.toString(2); return { q: `(${b})${SUB[2]} en **octal**`, resp: n.toString(8), exp: 'De 3 en 3 desde la derecha, rellenando con ceros a la izquierda.' }; },
    () => { const n = R(9, 63); return { q: `(${n.toString(8)})${SUB[8]} en **decimal**`, resp: String(n), exp: `${n.toString(8)[0]}·8 + ${n.toString(8)[1] ?? ''} = ${n}.`, teclado: 'numeric' }; },
    () => { const n = R(17, 255); return { q: `(${H(n)})${SUB[16]} en **binario**`, resp: n.toString(2), exp: `Cada dígito hex son 4 bits: ${[...H(n)].map(c => parseInt(c, 16).toString(2).padStart(4, '0')).join(' ')}.` }; },
  ];
  return { ...tipos[R(0, tipos.length - 1)](), ph: 'Escribe el resultado' };
}

export default {
  num: 2, titulo: 'Representación de la información', corto: 'Numeración', color: '#67e8f9', colorClaro: '#0b6f7c',
  desc: 'Binario, octal, decimal y hexadecimal; conversiones, las tablitas y las unidades de capacidad.',
  lecciones: [
    {
      id: 'bases', titulo: 'Sistemas de numeración', esencial: true, min: 8,
      resumen: [
        'La **base** es el número de símbolos: binario 2 (0 1), octal 8 (0–7), decimal 10 (0–9), hexadecimal 16 (0–9 y **A–F**).',
        'A = 10, B = 11, C = 12, D = 13, E = 14, F = 15: cada posición lleva **un solo** símbolo.',
        'Con n bits hay **2ⁿ** combinaciones: un dígito octal son **3 bits** y uno hex, **4 bits**.',
        'Usos: binario en redes, octal en permisos de Linux, decimal en IPv4, hexadecimal en MAC e IPv6.',
      ],
      teoria: [
        { tabla: [['Sistema', 'Base', 'Dígitos', 'Se usa en'], ['Binario', '2', '0 1', 'Redes y subredes'], ['Octal', '8', '0–7', 'Permisos de ficheros en Linux (755)'], ['Decimal', '10', '0–9', 'IPv4: 192.168.12.34'], ['Hexadecimal', '16', '0–9 A–F', 'MAC 00:FA:3B:84:71:CC e IPv6']] },
        { p: 'En hexadecimal, **«10» serían dos dígitos**, así que para el valor diez se usa la **A**, y así hasta la **F** (15).' },
        { p: '**¿Cuántos bits por dígito?** Con n bits hay 2ⁿ combinaciones: 2³ = 8 (justo un dígito octal) y 2⁴ = 16 (justo uno hex).' },
        { widget: 'bits' },
      ],
      ejercicios: [
        { tipo: 'test', e: true, enunciado: 'Un dígito hexadecimal ocupa…', opciones: ['4 bits', '3 bits', '8 bits', '16 bits'], ok: 0, explicacion: '2⁴ = 16 combinaciones, una por cada dígito de 0 a F.' },
        { tipo: 'clasificar', e: true, enunciado: '¿En qué sistema está escrito cada dato?', grupos: ['Binario', 'Octal', 'Decimal', 'Hexadecimal'], items: [['IPv4 192.168.12.34', 2], ['MAC 00:FA:3B:84:71:CC', 3], ['Permisos de Linux 755', 1], ['Máscara 11111111.00000000', 0]] },
        { tipo: 'test', enunciado: '¿Qué letra vale 13 en hexadecimal?', opciones: ['D', 'C', 'E', 'B'], ok: 0, explicacion: 'A10, B11, C12, **D13**, E14, F15.' },
      ],
    },
    {
      id: 'a-decimal', titulo: 'De cualquier base a decimal', esencial: true, profe: true, min: 10,
      resumen: [
        '**Desarrollo polinomial:** cada dígito por la base elevada a su posición, y se suma.',
        'La posición 0 es el dígito justo **a la izquierda de la coma**; hacia la izquierda 1, 2, 3… y hacia la derecha −1, −2…',
        'En binario basta sumar los **pesos** 128, 64, 32, 16, 8, 4, 2, 1 de los bits a 1.',
      ],
      teoria: [
        { caja: 'profe', t: 'Las conversiones **entran seguro**, en test y a desarrollar. Practica hasta hacerlas sin pensar.' },
        { p: '**N = aₚ·bᵖ + … + a₀·b⁰ + a₋₁·b⁻¹ + …** Cada dígito se multiplica por la base elevada a su posición.' },
        { caja: 'ejemplo', t: '(1001011)₂ = 64 + 8 + 2 + 1 = **75** · (3C)₁₆ = 3·16 + 12 = **60** · (17)₈ = 1·8 + 7 = **15** · (101,01)₂ = 4 + 1 + 0,25 = **5,25**' },
        { widget: 'conversor', v: '1001011', de: 2, a: 10 },
      ],
      ejercicios: [
        { tipo: 'escribe', e: true, profe: true, enunciado: '(110011)₂ en decimal', respuesta: '51', explicacion: '32 + 16 + 2 + 1 = 51.' },
        { tipo: 'escribe', e: true, profe: true, enunciado: '(2F)₁₆ en decimal', respuesta: '47', explicacion: '2·16 + 15 = 47.' },
        { tipo: 'escribe', e: true, enunciado: '(64)₈ en decimal', respuesta: '52', explicacion: '6·8 + 4 = 52.' },
        { tipo: 'test', enunciado: '(101,01)₂ en decimal es…', opciones: ['5,25', '5,01', '5,5', '21'], ok: 0, explicacion: '4 + 1 = 5 y, detrás de la coma, 0·2⁻¹ + 1·2⁻² = 0,25.', nivel: 2 },
        { tipo: 'test', enunciado: 'En el desarrollo polinomial, la posición 0 es…', opciones: ['El dígito justo a la izquierda de la coma', 'El primer dígito por la izquierda', 'El primer dígito tras la coma', 'Siempre la cifra más grande'], ok: 0 },
      ],
    },
    {
      id: 'desde-decimal', titulo: 'De decimal a otra base', esencial: true, profe: true, min: 10,
      resumen: [
        'Divide entre la base **hasta llegar a 0** y lee los **restos de abajo arriba**.',
        'Entre 2 sale binario, entre 8 octal y entre 16 hexadecimal (un resto de 10 a 15 se escribe con letra).',
      ],
      teoria: [
        { p: 'Se divide el número entre la base de destino; el cociente se vuelve a dividir, y así hasta llegar a 0. El resultado son los **restos, leídos de abajo arriba**.' },
        { caja: 'ejemplo', t: '75 → binario: 75÷2 = 37 r**1** · 37÷2 = 18 r**1** · 18÷2 = 9 r**0** · 9÷2 = 4 r**1** · 4÷2 = 2 r**0** · 2÷2 = 1 r**0** · 1÷2 = 0 r**1** → de abajo arriba, **1001011**. Y 75 ÷ 16 = 4, resto 11 = B → **(4B)₁₆**.' },
        { widget: 'conversor', v: '75', de: 10, a: 2 },
        { caja: 'trampa', t: 'Leer los restos de **arriba abajo**. El primer resto es el bit de **menos** peso: va a la derecha del todo.' },
      ],
      ejercicios: [
        { tipo: 'escribe', e: true, profe: true, enunciado: '(37)₁₀ en binario', respuesta: '100101', explicacion: '37 = 32 + 4 + 1.' },
        { tipo: 'escribe', e: true, profe: true, enunciado: '(171)₁₀ en hexadecimal', respuesta: 'AB', explicacion: '171 ÷ 16 = 10 (A), resto 11 (B).' },
        { tipo: 'escribe', e: true, enunciado: '(100)₁₀ en octal', respuesta: '144', explicacion: '100 ÷ 8 = 12 r 4 · 12 ÷ 8 = 1 r 4 · 1 ÷ 8 = 0 r 1 → 144.' },
        { tipo: 'ordenar', enunciado: 'Ordena los pasos para pasar 13 a binario.', lineas: ['13 ÷ 2 = 6, resto 1', '6 ÷ 2 = 3, resto 0', '3 ÷ 2 = 1, resto 1', '1 ÷ 2 = 0, resto 1', 'Leo los restos de abajo arriba: **1101**'] },
      ],
    },
    {
      id: 'agrupar', titulo: 'Binario ↔ octal y hex: las tablitas', esencial: true, profe: true, min: 12,
      resumen: [
        'Agrupa los bits **desde la derecha**: de **3 en 3** para octal y de **4 en 4** para hex, rellenando con ceros a la izquierda.',
        'Al revés, cada dígito octal se cambia por 3 bits y cada hex por 4.',
        'Octal ↔ hex: **pasa siempre por binario**.',
        '«**Hay que saber hacer las tablitas**»: la tabla del 0 al 15 en binario, octal y hex, de memoria.',
      ],
      teoria: [
        { caja: 'profe', t: 'En tus apuntes de clase: «**hay que saber hacer las tablitas**». Escríbela en una esquina del folio al empezar el examen y las conversiones salen solas. Juega al minijuego de las tablitas hasta hacerla sin fallos.' },
        { tabla: [['Dec', 'Bin', 'Oct', 'Hex', '', 'Dec', 'Bin', 'Oct', 'Hex'], ['0', '0000', '0', '0', '', '8', '1000', '10', '8'], ['1', '0001', '1', '1', '', '9', '1001', '11', '9'], ['2', '0010', '2', '2', '', '10', '1010', '12', 'A'], ['3', '0011', '3', '3', '', '11', '1011', '13', 'B'], ['4', '0100', '4', '4', '', '12', '1100', '14', 'C'], ['5', '0101', '5', '5', '', '13', '1101', '15', 'D'], ['6', '0110', '6', '6', '', '14', '1110', '16', 'E'], ['7', '0111', '7', '7', '', '15', '1111', '17', 'F']] },
        { caja: 'truco', t: 'Para escribirla en 30 s, rellena el binario **por columnas**: el último bit alterna 0 1 0 1…, el penúltimo de dos en dos (00 11…), el siguiente de cuatro en cuatro y el primero de ocho en ocho.' },
        { widget: 'conversor', v: '10111100', de: 2, a: 16 },
        { caja: 'trampa', t: 'Agrupar empezando por la **izquierda**. Siempre desde la derecha; al grupo de la izquierda le faltarán bits y se rellenan con ceros.' },
      ],
      ejercicios: [
        { tipo: 'escribe', e: true, profe: true, enunciado: '(10111100)₂ en hexadecimal', respuesta: 'BC', explicacion: '1011 | 1100 → B C.' },
        { tipo: 'escribe', e: true, profe: true, enunciado: '(A9)₁₆ en binario', respuesta: '10101001', explicacion: 'A = 1010 y 9 = 1001.' },
        { tipo: 'escribe', e: true, profe: true, enunciado: '(11111)₂ en octal', respuesta: '37', explicacion: '011 | 111 → 3 7.' },
        { tipo: 'escribe', e: true, enunciado: '(735)₈ en binario', respuesta: '111011101', explicacion: '7 = 111, 3 = 011, 5 = 101.' },
        { tipo: 'escribe', enunciado: '(5E)₁₆ en octal (pasa por binario)', respuesta: '136', nivel: 3, explicacion: '5E = 0101 1110 → 1011110 → de 3 en 3: 001 011 110 → 1 3 6.' },
        { tipo: 'test', enunciado: 'Para pasar de octal a hexadecimal…', opciones: ['Se pasa primero por binario', 'Se divide entre 2', 'Se suma 8 a cada dígito', 'Se copia igual'], ok: 0 },
      ],
    },
    {
      id: 'unidades', titulo: 'Unidades de capacidad', esencial: true, min: 8,
      resumen: [
        '**Bit (b)**: unidad mínima de información. **Byte (B)** = 8 bits: unidad mínima de memoria (cada carácter, 1 byte).',
        'KB, MB, GB y TB: cada uno es **1024** veces el anterior (2¹⁰), no 1000.',
        'Un byte son 8 bits porque la ASCII extendida tiene **256** caracteres y 2⁸ = 256.',
        'Bits mínimos para N símbolos: el menor n con **2ⁿ ≥ N**. Ojo: **b** minúscula = bit; **B** mayúscula = byte.',
      ],
      teoria: [
        { tabla: [['Unidad', 'Equivale a'], ['Bit (b)', '0 o 1'], ['Byte (B)', '8 bits'], ['Kilobyte (KB)', '1024 B'], ['Megabyte (MB)', '1024 KB'], ['Gigabyte (GB)', '1024 MB'], ['Terabyte (TB)', '1024 GB']] },
        { p: '**¿Por qué 1024?** La memoria crece en potencias de 2, y 1024 = 2¹⁰ lo es; 1000 no.' },
        { widget: 'bitsN' },
        { caja: 'nota', t: 'La **tabla ASCII** del PDF (los 256 caracteres con sus códigos) **no entra**: está marcado en tus apuntes. Basta con saber que la extendida tiene 256 caracteres y la estándar 128.' },
      ],
      ejercicios: [
        { tipo: 'escribe', e: true, enunciado: '¿Cuántos KB son 3 MB?', respuesta: '3072', explicacion: '3 × 1024 = 3072 KB.' },
        { tipo: 'test', e: true, enunciado: '¿Cuántos bits necesitas como mínimo para 200 símbolos distintos?', opciones: ['8', '7', '9', '200'], ok: 0, explicacion: '2⁷ = 128 no llega; 2⁸ = 256 ≥ 200.' },
        { tipo: 'test', e: true, enunciado: 'Una conexión de 100 Mb/s transmite 100…', opciones: ['Megabits por segundo', 'Megabytes por segundo', 'Millones de bloques', 'Kilobytes'], ok: 0, explicacion: 'b minúscula = bit.' },
        { tipo: 'test', enunciado: 'La unidad mínima de **memoria** es…', opciones: ['El byte', 'El bit', 'El KB', 'El carácter'], ok: 0, explicacion: 'La mínima de **información** es el bit.' },
      ],
    },
  ],
  juegos: [
    { id: 't2-tablitas', tipo: 'tabla', titulo: 'Las tablitas', menosEsMejor: true, desc: 'La tabla del 0 al 15 en binario, octal y hexadecimal, de memoria y contra el reloj. La pista del profe.' },
    { id: 't2-blitz', tipo: 'rapido', titulo: 'Binary Blitz', meta: 100, tiempo: 90, gen: conversion, desc: 'Conversiones al azar entre las cuatro bases. Escribe el resultado y pulsa Intro.' },
  ],
};
