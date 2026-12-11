// DF · La parte práctica del examen: un diagrama de flujo de dificultad media (≈30 %).
// No es teoría del Tema 1: son estrategias para el ejercicio, con los fallos que ya tuviste en tus propios diagramas.
// Más ejercicios para practicar: diagramas.js (los usa la parte 2 del examen aleatorio).
const N = '    '; // sangría que se ve dentro de `código` en los juegos

export default {
  num: 9, practica: true, titulo: 'El diagrama de flujo del examen', corto: 'Diagrama (30 %)', color: '#fdba74', colorClaro: '#a35a00',
  desc: 'Cómo afrontar el ejercicio práctico: elegir la estructura, validar entradas, arrays, la prueba de escritorio y los fallos que ya cometiste.',
  lecciones: [
    {
      id: 'diagrama-examen', titulo: 'Cómo sacar los 3 puntos del diagrama', esencial: true, min: 12,
      resumen: [
        'Dificultad **media**: más que «mostrar del 1 al N» o «la tabla de multiplicar» y menos que «buscar en un array de 15». Piensa en los ejercicios **5, 6, 8, 9, 10, 11, 12 y 13** del aula.',
        'Elige bien: **Si** (una decisión), **Según** (muchos casos de una variable), **Para** (sabes cuántas veces), **Mientras** (repite mientras se cumpla; puede no entrar), **Repetir…Hasta Que** (al menos una vez).',
        'Valida como dice el enunciado: «y termina» → **Si/SiNo**; «vuelve a pedirlo» → **Mientras** (o Repetir) con el mensaje y el **Leer dentro**.',
        'Arrays de tu perfil de PSeInt: **desde 0** → `Dimensionar v(n)` y `Para i<-0 Hasta n-1`.',
        'Antes de entregar, **prueba de escritorio** con los ejemplos del enunciado y con los **casos límite** (0, el primero, el último, uno no válido, «no encontrado»).',
      ],
      teoria: [
        { caja: 'profe', t: 'Un diagrama de **dificultad media** que vale **≈30 %**: en el control 1 hubo dos fáciles y uno difícil (buscar un número en un array de 15); este estará **entre medias**.' },
        { h: '1. Elige la estructura' },
        { tabla: [['Si el enunciado dice…', 'Usa', 'Ejemplo del aula'], ['«si es…, si no…»', '`Si … Entonces … SiNo … FinSi`', 'Ej. 4: «Valor incorrecto» y termina'], ['un valor con muchos casos', '`Segun dia Hacer 1: … 2: … De Otro Modo: …`', 'Ej. 8: número → día de la semana'], ['«N veces», «del 1 al N», recorrer un array', '`Para i<-1 Hasta n Con Paso 1 Hacer`', 'Ej. 3: del 1 al número leído'], ['«mientras…», «hasta que el número sea correcto»', '`Mientras cond Hacer … FinMientras`', 'Ej. 5: repetir hasta que sea > 0'], ['«¿quieres seguir? S/N», menú', '`Repetir … Hasta Que respuesta = "N"`', 'Ej. 9: volver al principio si dice S']] },
        { h: '2. Valida la entrada como pide el enunciado' },
        { codigo: '// A) «si no es correcto, muestra el mensaje y termina»\nLeer num\nSi num > 0 Entonces\n    ... el resto del programa ...\nSiNo\n    Escribir "Valor incorrecto"\nFinSi\n\n// B) «si no es correcto, vuelve a pedirlo»\nLeer num\nMientras num <= 0 Hacer\n    Escribir "Valor incorrecto"\n    Leer num            // ¡el Leer va DENTRO o el bucle no acaba nunca!\nFinMientras' },
        { h: '3. Patrones que se repiten' },
        { tabla: [['Patrón', 'Cómo', 'Ojo'], ['**Contador**', '`c <- 0` antes · `c <- c + 1` dentro', 'Inicialízalo **fuera** del bucle'], ['**Acumulador**', '`suma <- 0` · `suma <- suma + x`', 'Para multiplicar (factorial) empieza en **1**'], ['**Máximo / mínimo**', '`mayor <- v[0]` · `Si v[i] > mayor Entonces mayor <- v[i]`', 'Empieza con el **primer** valor, no con 0'], ['**Buscar en un array**', 'Variable **Lógica** `encontrado <- Falso` y `pos`; al final `Si encontrado …`', 'Escribe también el caso **«no encontrado»**'], ['**Array desde 0**', '`Dimensionar v(5)` → índices **0 a 4**', '`v[i-1]` cuando el usuario cuenta desde 1']] },
        { h: '4. Los fallos que ya tuviste (y corregimos)' },
        { tabla: [['Dónde', 'Fallo', 'Cómo evitarlo'], ['Control 1 · ej. 3 corregido', '`Escribir listanums[conta-1]` **fuera** del SiNo: si el primer número era 0, leía `listanums[-1]` → error', 'Lo que usa un índice calculado, **dentro** de la rama donde el índice es válido'], ['Repaso · ej. 10', 'Si no encontraba el día, decía «encontrado en la pos 0»; y «martes» ≠ «Martes»', 'Mensaje de **no encontrado** con una bandera; compara con `Minusculas()`'], ['Ej. 8 con array', '`Mientras dia<=0 o dia>8`: el **8** se aceptaba y no salía nada', 'Revisa los **límites** del rango (1–7 → `dia<1 O dia>7`)'], ['Control 1 · ej. 3 (examen)', '`Mientras num==0` sin cambiar `num` dentro → **bucle infinito**', 'Dentro del bucle tiene que cambiar algo de la condición'], ['Control 1 · ej. 3 (versión 2)', '`Si pos==verdadero` con `pos` **entero** → error de tipos', 'Compara cada variable con valores de **su tipo**']] },
        { h: '5. Prueba de escritorio' },
        { p: 'Antes de dar el ejercicio por bueno, **ejecútalo a mano**: una columna por variable y una fila por vuelta. Usa los ejemplos del enunciado y los casos límite. Los minijuegos de este bloque entrenan justo eso.' },
        { codigo: 'n <- 7                     n | x | Escribe\nx <- n                     7 | 7 | 7\nMientras x >= 0 Hacer        | 5 | 5\n    Escribir x               | 3 | 3\n    x <- x - 2               | 1 | 1\nFinMientras                  |-1 | (sale)' },
        { caja: 'truco', t: 'En PSeInt, «Ejecutar paso a paso» (F5 con el modo paso a paso) te enseña las variables en cada línea: es la prueba de escritorio hecha por el ordenador. Úsalo al practicar, no lo tendrás en el examen si es en papel.' },
      ],
      ejercicios: [
        { tipo: 'test', e: true, enunciado: 'Enunciado: «Si el número no está entre 1 y 7, muestra “inténtelo otra vez” y vuelve a pedirlo». ¿Qué estructura usas para validar?', opciones: ['Un `Mientras` con el mensaje y el `Leer` dentro', 'Un `Si` con el mensaje en el `SiNo`', 'Un `Para` de 1 a 7', 'Un `Segun` con `De Otro Modo`'], ok: 0 },
        { tipo: 'test', e: true, enunciado: 'Con `Dimensionar v(5)` en tu perfil de PSeInt (arrays desde 0), ¿qué índices son válidos?', opciones: ['Del 0 al 4', 'Del 1 al 5', 'Del 0 al 5', 'Del 1 al 4'], ok: 0 },
        { tipo: 'escribe', e: true, enunciado: '¿Qué escribe?\n`x <- 10`\n`Mientras x > 0 Hacer`\n`\u00a0\u00a0\u00a0\u00a0x <- x - 3`\n`FinMientras`\n`Escribir x`', respuesta: ['-2'], explicacion: '10 → 7 → 4 → 1 → −2; al ser −2 ya no se cumple `x > 0` y sale.' },
        { tipo: 'escribe', e: true, enunciado: '¿Qué escribe? (separa con espacios)\n`Para i <- 1 Hasta 10 Con Paso 3 Hacer`\n`\u00a0\u00a0\u00a0\u00a0Escribir i`\n`FinPara`', respuesta: ['1 4 7 10', '1,4,7,10', '1, 4, 7, 10'], explicacion: 'El 10 se incluye porque `Hasta` es inclusivo y 10 = 1 + 3·3.' },
        { tipo: 'ordenar', e: true, enunciado: 'Ordena el ejercicio 5 del aula: pedir un entero > 0 (repitiendo si no lo es) y contar hacia atrás de 2 en 2 hasta 0.', lineas: ['`Leer num`', '`Mientras num <= 0 Hacer`', '`Escribir "Valor incorrecto"` y `Leer num`', '`FinMientras`', '`Mientras num >= 0 Hacer`', '`Escribir num` y `num <- num - 2`', '`FinMientras`'] },
        { tipo: 'test', e: true, enunciado: 'Buscas un número en un array y no está. Tu programa escribe «Encontrado en la posición 0». ¿Qué falta?', opciones: ['Una bandera `encontrado` y el mensaje de «no encontrado»', 'Cambiar el `Para` por un `Mientras`', 'Inicializar el array a 0', 'Dimensionar el array con un elemento más'], ok: 0 },
        { tipo: 'test', enunciado: 'Para calcular un **factorial** con un acumulador, ¿con qué valor lo inicializas?', opciones: ['1', '0', 'n', '-1'], ok: 0, explicacion: 'Si empezases en 0, cualquier producto daría 0.' },
        { tipo: 'test', enunciado: 'Para el ejercicio 9 («¿quieres seguir? S/N» y volver al principio), la estructura más natural es…', opciones: ['Repetir … Hasta Que respuesta = "N"', 'Para i <- 1 Hasta 7', 'Un Si con SiNo', 'Un Segun'], ok: 0, explicacion: 'Se ejecuta al menos una vez y pregunta al final. Con un `Mientras` también se puede, inicializando la respuesta a "S".' },
      ],
    },
  ],
  juegos: [
    {
      id: 'traza', titulo: 'Prueba de escritorio', tiempo: 90, meta: 150,
      desc: 'Te sale un trozo de PSeInt y eliges **qué escribe**. Son distintos cada vez: entrena la parte práctica. 90 s y 3 vidas.',
      gen: () => generarTraza(),
    },
  ],
};

// ---------------------------------------------------------------- generador de pruebas de escritorio
const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const lista = xs => (xs.length ? xs.join(' ') : '(nada)');
function opciones(buena, malas) {
  const vistas = new Set([buena]), ops = [buena];
  for (const m of malas) if (m && !vistas.has(m) && ops.length < 4) { vistas.add(m); ops.push(m); }
  let k = 1;
  while (ops.length < 4) { const extra = `${buena} ${k++}`; if (!vistas.has(extra)) { vistas.add(extra); ops.push(extra); } }
  return ops;
}
const codigo = lineas => '`' + lineas.join('\n') + '`';

function generarTraza() {
  const tipo = r(0, 6);
  if (tipo === 0) { // Para con paso
    const a = r(0, 5), p = r(2, 4), b = a + p * r(2, 4) + r(0, p - 1);
    const sal = []; for (let i = a; i <= b; i += p) sal.push(i);
    const sin = sal.filter(x => x < b - p + 1 || x !== sal[sal.length - 1]);
    return { q: '¿Qué escribe?\n' + codigo([`Para i <- ${a} Hasta ${b} Con Paso ${p} Hacer`, `${N}Escribir i`, 'FinPara']), ops: opciones(lista(sal), [lista(sal.slice(0, -1)), lista([...sal, sal[sal.length - 1] + p]), lista(sal.map(x => x + 1)), lista(sin.length !== sal.length ? sin : sal.slice(1))]), ok: 0, exp: `Empieza en ${a}, suma ${p} y para cuando pasa de ${b} (\`Hasta\` incluye el ${b} si se llega justo).` };
  }
  if (tipo === 1) { // Mientras que resta
    const n = r(5, 11), k = r(2, 3);
    const sal = []; for (let x = n; x >= 0; x -= k) sal.push(x);
    return { q: '¿Qué escribe?\n' + codigo([`x <- ${n}`, 'Mientras x >= 0 Hacer', `${N}Escribir x`, `${N}x <- x - ${k}`, 'FinMientras']), ops: opciones(lista(sal), [lista(sal.filter(x => x > 0)), lista([...sal, sal[sal.length - 1] - k]), lista(sal.slice(1)), lista(sal.map(x => x - k))]), ok: 0, exp: 'Escribe y luego resta; sale cuando x es negativo.' };
  }
  if (tipo === 2) { // acumulador
    const n = r(3, 6); let s = 0; for (let i = 1; i <= n; i++) s += i;
    return { q: '¿Qué escribe?\n' + codigo(['suma <- 0', `Para i <- 1 Hasta ${n} Hacer`, `${N}suma <- suma + i`, 'FinPara', 'Escribir suma']), ops: opciones(String(s), [String(s - n), String(s + n + 1), String(n), String(s * 2)]), ok: 0, exp: `1 + 2 + … + ${n} = ${s}.` };
  }
  if (tipo === 3) { // contador de múltiplos
    const n = r(10, 20), k = r(3, 4); const c = Math.floor(n / k);
    return { q: '¿Qué escribe?\n' + codigo(['c <- 0', `Para i <- 1 Hasta ${n} Hacer`, `${N}Si i MOD ${k} = 0 Entonces`, `${N}${N}c <- c + 1`, `${N}FinSi`, 'FinPara', 'Escribir c']), ops: opciones(String(c), [String(c + 1), String(c - 1), String(n - c), String(k)]), ok: 0, exp: `Cuenta los múltiplos de ${k} entre 1 y ${n}: hay ${c}.` };
  }
  if (tipo === 4) { // Repetir … Hasta Que
    const x0 = r(1, 3), lim = r(20, 60); let x = x0, vueltas = 0; do { x *= 2; vueltas++; } while (!(x > lim));
    return { q: '¿Qué escribe?\n' + codigo([`x <- ${x0}`, 'Repetir', `${N}x <- x * 2`, `Hasta Que x > ${lim}`, 'Escribir x']), ops: opciones(String(x), [String(x / 2), String(x * 2), String(lim), String(vueltas)]), ok: 0, exp: `Dobla hasta pasar de ${lim}: termina en ${x}.` };
  }
  if (tipo === 5) { // máximo en un array
    const v = Array.from({ length: 4 }, () => r(1, 30)); const mx = Math.max(...v);
    return { q: '¿Qué escribe?\n' + codigo([`v <- {${v.join(', ')}}  // v[0] a v[3]`, 'mayor <- v[0]', 'Para i <- 1 Hasta 3 Hacer', `${N}Si v[i] > mayor Entonces`, `${N}${N}mayor <- v[i]`, `${N}FinSi`, 'FinPara', 'Escribir mayor']), ops: opciones(String(mx), [String(Math.min(...v)), String(v[3]), String(v[0]), String(v.reduce((a, b) => a + b, 0))]), ok: 0, exp: `Se queda con el mayor: ${mx}.` };
  }
  // tipo 6: Si anidado / Según
  const d = r(0, 9);
  const buena = d === 0 ? 'cero' : d % 2 === 0 ? 'par' : 'impar';
  return { q: `Si se lee **${d}**, ¿qué escribe?\n` + codigo(['Leer n', 'Si n = 0 Entonces', `${N}Escribir "cero"`, 'SiNo', `${N}Si n MOD 2 = 0 Entonces`, `${N}${N}Escribir "par"`, `${N}SiNo`, `${N}${N}Escribir "impar"`, `${N}FinSi`, 'FinSi']), ops: ['cero', 'par', 'impar', 'cero par'], ok: ['cero', 'par', 'impar'].indexOf(buena), fijas: true, exp: d === 0 ? 'Con 0 entra por la primera rama y no mira lo demás.' : `${d} MOD 2 = ${d % 2}.` };
}
