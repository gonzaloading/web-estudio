// T2 · Estructuras de control 2: bucles y arrays
import { J, lineas } from '../java.js';

const SC = 'T2_EstructurasDeControl2YBucles/JavaLab/';

export default {
  num: 2, titulo: 'Bucles y arrays', corto: 'Bucles y arrays', color: '#45c9c9', colorClaro: '#0f8b8d',
  desc: 'while, do-while, for, contadores, acumuladores, flags y arrays de una dimensión.',
  lecciones: [
    // ------------------------------------------------------------------ 2.1
    {
      id: 'while', titulo: 'Bucle while', esencial: true, min: 25,
      resumen: [
        '`while (condición) { … }` repite **mientras** la condición sea true. La comprueba **antes**: puede no ejecutarse nunca.',
        'Úsalo cuando **no sabes cuántas vueltas** habrá: validar datos o leer hasta un **valor centinela**.',
        'Dentro del bucle algo debe cambiar la condición; si no, **bucle infinito**.',
        'Centinela: pide el primer dato **antes** del bucle y el siguiente **al final** de cada vuelta.',
        'Contador (`contador++`) y acumulador (`suma += x`): declarados **fuera** del bucle y a 0.',
      ],
      teoria: [
        { p: 'Un bucle repite un bloque sin copiar líneas. El `while` comprueba la condición **antes** de cada vuelta: si es false desde el principio, no entra ni una vez.' },
        { h: 'Caso A: validar un dato' },
        { code: J`Scanner sc = new Scanner(System.in);
System.out.print("Puntuación de la película (0-10): ");
int puntuacion = sc.nextInt();
while (puntuacion < 0 || puntuacion > 10) {
    System.out.print("Fuera de rango. Otra vez (0-10): ");
    puntuacion = sc.nextInt();
}
System.out.println("Gracias por tu voto: " + puntuacion);`, out: 'Puntuación de la película (0-10): 14\nFuera de rango. Otra vez (0-10): 8\nGracias por tu voto: 8', nv: true },
        { h: 'Caso B: leer hasta un valor centinela' },
        { p: 'El usuario escribe datos hasta que teclea un valor especial (el **centinela**) que significa «ya está». El centinela no se procesa.' },
        { code: J`Scanner sc = new Scanner(System.in);
int totalMinutos = 0, episodios = 0;
System.out.print("Minutos del episodio (-1 para terminar): ");
int minutos = sc.nextInt();
while (minutos != -1) {
    totalMinutos += minutos;     // acumulador
    episodios++;                 // contador
    System.out.print("Minutos del episodio (-1 para terminar): ");
    minutos = sc.nextInt();      // el siguiente, al final de la vuelta
}
System.out.println(episodios + " episodios, " + totalMinutos + " minutos");` },
        { widget: 'bucle', variante: 'while' },
        { caja: 'clave', t: '**Contador**: suma una cantidad fija (`contador++`) para contar sucesos. **Acumulador**: va sumando valores que cambian (`total += valor`). Los dos se declaran e inicializan **fuera** del bucle; si los declaras dentro, vuelven a 0 en cada vuelta.' },
        { caja: 'trampa', t: '**Bucle infinito**: si nada dentro del bucle cambia la variable de la condición, nunca termina. En IntelliJ lo paras con el cuadrado rojo ■.' },
      ],
      ejercicios: [
        { tipo: 'escribe', e: true, enunciado: '¿Qué imprime?', code: J`int n = 1;
while (n < 20) {
    n = n * 3;
}
System.out.println(n);`, respuesta: '27', pista: ['Haz la traza: 1 → 3 → 9 → …', 'La condición se comprueba **antes** de cada vuelta, no a mitad.'] },
        { tipo: 'salida', e: true, enunciado: '¿Qué imprime?', code: J`int i = 5;
while (i > 0) {
    System.out.print(i + " ");
    i -= 2;
}`, opciones: ['5 3 1', '5 3 1 -1', '5 4 3 2 1', '3 1'], ok: 0, pista: 'Después de imprimir el 1, `i` vale -1. ¿Se cumple `-1 > 0`?' },
        { tipo: 'bug', e: true, enunciado: 'Este programa no termina nunca. ¿Qué línea tiene la culpa?', code: J`int contador = 1;
while (contador <= 5) {
    System.out.println("Vuelta " + contador);
}
System.out.println("Fin");`, linea: [2, 3],
          pista: '¿Qué variable decide si el bucle sigue? ¿Cambia alguna vez?', explicacion: 'Falta `contador++;` dentro del bucle: `contador` vale siempre 1 y `1 <= 5` es siempre true.' },
        { tipo: 'hueco', e: true, prof: true, enunciado: 'Obliga al usuario a escribir una nota entre 0 y 10: repite mientras sea **menor que 0 o mayor que 10**.', code: J`Scanner sc = new Scanner(System.in);
System.out.print("Nota (0-10): ");
int nota = sc.nextInt();
while (nota ▢ 0 ▢ nota ▢ 10) {
    System.out.print("Nota no válida. Otra vez: ");
    nota = sc.nextInt();
}
System.out.println("Nota guardada: " + nota);`, huecos: [['<'], ['||'], ['>']], entrada: '12\n-1\n7\n', salida: 'Nota (0-10): Nota no válida. Otra vez: Nota no válida. Otra vez: Nota guardada: 7',
          pista: ['La condición del while describe cuándo la nota es **incorrecta**.', 'No puede ser a la vez menor que 0 y mayor que 10: es «o».'] },
        { tipo: 'salida', e: true, prof: true, nivel: 2, enunciado: 'El usuario escribe estos números. ¿Qué imprime?', code: J`Scanner sc = new Scanner(System.in);
int suma = 0, contador = 0;
int n = sc.nextInt();
while (n != 0) {
    suma += n;
    contador++;
    n = sc.nextInt();
}
System.out.println(contador + " números, suma " + suma);`, entrada: '4\n6\n-2\n0\n9\n',
          opciones: ['3 números, suma 8', '4 números, suma 8', '4 números, suma 17', '3 números, suma 10'], ok: 0,
          pista: ['El 0 es el centinela: no se suma ni se cuenta.', 'Y el 9 que viene después del 0, ¿llega a leerse?'] },
        { tipo: 'test', enunciado: 'Un `while` cuya condición es false desde el principio…', opciones: ['no se ejecuta ninguna vez', 'se ejecuta una vez', 'da error de compilación', 'se ejecuta hasta que la condición sea true'], ok: 0, pista: '¿Cuándo comprueba la condición el while?' },
        { tipo: 'reto', e: true, prof: true, titulo: 'Cuenta atrás de despegue', clase: SC + 'CuentaAtras.java',
          enunciado: 'Pide los segundos para el despegue y valida con un `while` que estén entre 1 y 10. Después, con otro `while`, haz la cuenta atrás y termina con «¡Despegue! 🚀».',
          ejemplos: ['Segundos para el despegue (1-10): 15\nTiene que estar entre 1 y 10: 3\n3...\n2...\n1...\n¡Despegue! 🚀'],
          pista: ['Primer while: igual que validar una nota.', 'Segundo while: `while (segundos > 0)` y `segundos--` al final de cada vuelta.'], prueba: '15\n3\n',
          solucion: J`import java.util.Scanner;

public class CuentaAtras {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Segundos para el despegue (1-10): ");
        int segundos = sc.nextInt();
        while (segundos < 1 || segundos > 10) {       // validación
            System.out.print("Tiene que estar entre 1 y 10: ");
            segundos = sc.nextInt();
        }
        while (segundos > 0) {                        // cuenta atrás
            System.out.println(segundos + "...");
            segundos--;
        }
        System.out.println("¡Despegue! 🚀");
    }
}` },
        { tipo: 'reto', prof: true, nivel: 2, titulo: 'Suma hasta superar 100', clase: SC + 'SumaHastaUmbral.java',
          enunciado: 'Pide números y ve sumándolos hasta que la suma **supere 100**. Al terminar, muestra cuántos números hicieron falta y la suma final.',
          ejemplos: ['Número: 40\nNúmero: 30\nNúmero: 50\nHan hecho falta 3 números. Suma: 120'],
          pista: ['Aquí no hay centinela: la condición depende del acumulador, `while (suma <= 100)`.', 'Cuenta cada número leído con un contador.'], prueba: '40\n30\n50\n',
          solucion: J`import java.util.Scanner;

public class SumaHastaUmbral {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int suma = 0;        // acumulador
        int cuantos = 0;     // contador
        while (suma <= 100) {
            System.out.print("Número: ");
            int n = sc.nextInt();
            suma += n;
            cuantos++;
        }
        System.out.println("Han hecho falta " + cuantos + " números. Suma: " + suma);
    }
}` },
      ],
    },
    // ------------------------------------------------------------------ 2.2
    {
      id: 'dowhile', titulo: 'do-while y menús', esencial: true, min: 20, git: 'c4',
      resumen: [
        '`do { … } while (condición);` ejecuta el bloque **al menos una vez** y comprueba al final. ¡Termina en `;`!',
        'Perfecto para **menús**: mostrar, leer la opción, actuar con un `switch`… hasta que se elija salir.',
        'La variable de la condición se declara **antes** del `do`: dentro de las llaves no existe para el `while`.',
        'Patrón PIN/contraseña: contador de intentos + flag `acertado` → `while (!acertado && intentos < 3)`.',
        'while: 0 o más vueltas · do-while: 1 o más · for: número conocido de vueltas.',
      ],
      teoria: [
        { p: 'El `do-while` es un while «al revés»: primero ejecuta y después pregunta. Por eso el bloque se ejecuta **siempre al menos una vez**.' },
        { code: J`Scanner sc = new Scanner(System.in);
int opcion;                          // fuera del do: la necesita el while
do {
    System.out.println("=== MENÚ ===");
    System.out.println("1. Seguir viendo");
    System.out.println("2. Buscar");
    System.out.println("0. Salir");
    System.out.print("Elige: ");
    opcion = sc.nextInt();
    switch (opcion) {
        case 1:
            System.out.println("▶ Reanudando tu serie...");
            break;
        case 2:
            System.out.println("🔍 Buscador abierto");
            break;
        case 0:
            System.out.println("¡Hasta pronto!");
            break;
        default:
            System.out.println("Opción no válida");
    }
} while (opcion != 0);`, titulo: 'Menu.java' },
        { widget: 'bucle', variante: 'dowhile' },
        { caja: 'trampa', t: 'Si declaras `int opcion` **dentro** del `do { }`, la condición `while (opcion != 0)` no la ve: está fuera de las llaves → *cannot find symbol*. Declárala antes del `do`.' },
        { h: 'Resumen de los tres bucles' },
        { tabla: [['Bucle', 'Comprueba la condición', 'Mínimo de vueltas', 'Cuándo usarlo'], ['`while`', 'Antes de cada vuelta', '0', 'No sabes cuántas vueltas: validar, centinela'],
          ['`do-while`', 'Al final de cada vuelta', '1', 'Menús y procesos que se hacen al menos una vez'], ['`for`', 'Antes de cada vuelta', '0', 'Sabes cuántas vueltas: contar, recorrer arrays']] },
      ],
      ejercicios: [
        { tipo: 'salida', e: true, enunciado: '¿Qué imprime?', code: J`int x = 10;
do {
    System.out.println("x = " + x);
    x++;
} while (x < 5);`, opciones: ['x = 10', '(no imprime nada)', 'x = 10\nx = 11', 'x = 5'], ok: 0, pista: '¿Cuándo se comprueba la condición en un do-while?' },
        { tipo: 'bug', e: true, enunciado: 'No compila. ¿Dónde está el problema?', code: J`Scanner sc = new Scanner(System.in);
do {
    int opcion = sc.nextInt();
    System.out.println("Has elegido " + opcion);
} while (opcion != 0);`, linea: [3, 5],
          pista: 'Piensa en el ámbito: ¿dónde termina el bloque en el que se declara `opcion`?', explicacion: '`opcion` se declara dentro del `do { }` y la condición del `while` está fuera. Declara `int opcion;` antes del `do` y dentro solo `opcion = sc.nextInt();`.' },
        { tipo: 'ordenar', e: true, enunciado: 'Ordena el menú (los case van en el orden del menú). **Sobra una línea.**', lineas: lineas(J`int opcion;
do {
    System.out.println("1. Jugar  2. Ranking  0. Salir");
    opcion = sc.nextInt();
    switch (opcion) {
        case 1: System.out.println("¡A jugar!"); break;
        case 2: System.out.println("1º Ana · 2º Luis"); break;
        case 0: System.out.println("Adiós"); break;
        default: System.out.println("Opción no válida");
    }
} while (opcion != 0);`), distractores: ['while (opcion != 0) {'],
          pista: ['Declaración → do → mostrar menú → leer → switch → cerrar.', 'El do-while acaba en `} while (…);`.'] },
        { tipo: 'hueco', e: true, prof: true, enunciado: 'Desbloqueo con PIN (1234) y como mucho 3 intentos.', code: J`Scanner sc = new Scanner(System.in);
int pin, intentos = 0;
boolean acertado = false;
do {
    System.out.print("PIN: ");
    pin = sc.nextInt();
    intentos▢;
    if (pin == 1234) {
        acertado = ▢;
    }
} while (!acertado ▢ intentos < 3);
if (acertado) {
    System.out.println("Desbloqueado");
} else {
    System.out.println("Tarjeta bloqueada");
}`, huecos: [['++', '+= 1'], ['true'], ['&&']], entrada: '1111\n1234\n', salida: 'PIN: PIN: Desbloqueado',
          pista: ['Cada vuelta gasta un intento.', 'Se repite mientras **no** haya acertado **y** le queden intentos.'] },
        { tipo: 'test', e: true, enunciado: '¿Cuántas veces como mínimo se ejecuta el cuerpo de un `do-while`?', opciones: ['Una', 'Ninguna', 'Dos', 'Depende de la condición'], ok: 0, pista: 'Primero ejecuta, después pregunta.' },
        { tipo: 'reto', e: true, prof: true, nivel: 2, titulo: 'Adivina la palabra', clase: SC + 'AdivinaPalabra.java',
          enunciado: 'La palabra secreta es «codigo». Con un `do-while`, un contador y un flag, da como máximo **3 intentos**. Si falla, dile cuántos le quedan. Al final, muestra si la acertó (y en cuántos intentos) o cuál era.',
          ejemplos: ['Intento 1: java\nNo es esa. Te quedan 2\nIntento 2: codigo\n¡Correcto! Lo has adivinado en 2 intentos', 'Intento 1: a\nNo es esa. Te quedan 2\nIntento 2: b\nNo es esa. Te quedan 1\nIntento 3: c\nSin intentos. La palabra era: codigo'],
          pista: ['Lee cada intento con `nextLine()` y compara con `.equals()`.', 'Condición del do-while: `!acertada && intentos < 3`.', 'Lo de «ganado/perdido» va **después** del bucle, mirando el flag.'], prueba: 'java\ncodigo\n',
          solucion: J`import java.util.Scanner;

public class AdivinaPalabra {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String secreta = "codigo";
        boolean acertada = false;   // flag
        int intentos = 0;           // contador
        do {
            System.out.print("Intento " + (intentos + 1) + ": ");
            String palabra = sc.nextLine();
            intentos++;
            if (palabra.equals(secreta)) {
                acertada = true;
            } else if (intentos < 3) {
                System.out.println("No es esa. Te quedan " + (3 - intentos));
            }
        } while (!acertada && intentos < 3);

        if (acertada) {
            System.out.println("¡Correcto! Lo has adivinado en " + intentos + " intentos");
        } else {
            System.out.println("Sin intentos. La palabra era: " + secreta);
        }
    }
}` },
        { tipo: 'reto', prof: true, titulo: 'Hasta que sean iguales', clase: SC + 'HastaDosIguales.java',
          enunciado: 'Pide dos números una y otra vez. El programa termina cuando los dos números sean iguales.',
          ejemplos: ['Primer número: 3\nSegundo número: 4\nSon distintos, otra vez\nPrimer número: 5\nSegundo número: 5\n¡Iguales! Fin del programa'],
          pista: ['Siempre hay que pedirlos al menos una vez: do-while.', 'Declara `a` y `b` antes del `do`.'], prueba: '3\n4\n5\n5\n',
          solucion: J`import java.util.Scanner;

public class HastaDosIguales {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int a, b;
        do {
            System.out.print("Primer número: ");
            a = sc.nextInt();
            System.out.print("Segundo número: ");
            b = sc.nextInt();
            if (a != b) {
                System.out.println("Son distintos, otra vez");
            }
        } while (a != b);
        System.out.println("¡Iguales! Fin del programa");
    }
}` },
      ],
    },
    // ------------------------------------------------------------------ 2.3
    {
      id: 'for', titulo: 'Bucle for', esencial: true, min: 25,
      resumen: [
        '`for (inicio; condición; actualización)` cuando sabes **cuántas vueltas**: `for (int i = 1; i <= 10; i++)`.',
        'Orden: inicio (una vez) → condición → cuerpo → actualización → condición…',
        'Hacia atrás: `for (int i = 10; i >= 1; i--)`. Saltos: `i += 2`, `i += 15`.',
        'La `i` solo existe dentro del for.',
        'Bucles anidados: por cada vuelta del de fuera, el de dentro da **todas** las suyas (tablas, figuras, matrices).',
      ],
      teoria: [
        { p: 'El `for` junta en una línea las tres piezas de un bucle con contador: dónde empieza, hasta cuándo sigue y cómo avanza.' },
        { code: J`for (int capitulo = 1; capitulo <= 4; capitulo++) {
    System.out.println("Descargando capítulo " + capitulo + " de 4");
}`, out: 'Descargando capítulo 1 de 4\nDescargando capítulo 2 de 4\nDescargando capítulo 3 de 4\nDescargando capítulo 4 de 4' },
        { widget: 'bucle', variante: 'for' },
        { h: 'Acumular N valores' },
        { code: J`Scanner sc = new Scanner(System.in);
System.out.print("¿Cuántos críticos? ");
int n = sc.nextInt();
double suma = 0;
for (int i = 1; i <= n; i++) {
    System.out.print("Nota del crítico " + i + ": ");
    suma += sc.nextDouble();
}
System.out.println("Media: " + suma / n);` },
        { h: 'Hacia atrás y con saltos' },
        { code: J`for (int s = 5; s >= 1; s--) {
    System.out.print(s + "... ");
}
System.out.println("¡Siguiente episodio!");

for (int minuto = 15; minuto <= 60; minuto += 15) {
    System.out.println("Anuncio en el minuto " + minuto);
}`, out: '5... 4... 3... 2... 1... ¡Siguiente episodio!\nAnuncio en el minuto 15\nAnuncio en el minuto 30\nAnuncio en el minuto 45\nAnuncio en el minuto 60' },
        { h: 'Bucles anidados' },
        { code: J`for (int t = 1; t <= 2; t++) {           // temporadas
    for (int e = 1; e <= 3; e++) {       // episodios de cada temporada
        System.out.print("T" + t + "E" + e + "  ");
    }
    System.out.println();                // salto al acabar la temporada
}`, out: 'T1E1  T1E2  T1E3\nT2E1  T2E2  T2E3' },
        { widget: 'bucle', variante: 'anidado', titulo: 'Bucles anidados paso a paso' },
        { caja: 'clave', t: 'Un acumulador de productos (factorial, potencias) empieza en **1**, no en 0: cualquier cosa multiplicada por 0 da 0.' },
      ],
      ejercicios: [
        { tipo: 'escribe', e: true, enunciado: '¿Qué imprime?', code: J`int suma = 0;
for (int i = 1; i <= 4; i++) {
    suma += i * i;
}
System.out.println(suma);`, respuesta: '30', pista: 'Suma los cuadrados: 1 + 4 + 9 + …' },
        { tipo: 'hueco', e: true, prof: true, enunciado: 'Muestra los pares del 44 al 22, de mayor a menor, **sin usar if**.', code: J`for (int i = ▢; i >= ▢; i ▢) {
    System.out.print(i + " ");
}`, huecos: [['44'], ['22'], ['-= 2', '= i - 2']], salida: '44 42 40 38 36 34 32 30 28 26 24 22',
          pista: ['Si empiezas en un par y saltas de 2 en 2, nunca pisas un impar.', 'Hacia atrás: el paso resta.'] },
        { tipo: 'salida', e: true, enunciado: '¿Qué imprime?', code: J`for (int i = 1; i <= 3; i++) {
    for (int j = 1; j <= 2; j++) {
        System.out.print(i * j + " ");
    }
    System.out.println();
}`, opciones: ['1 2\n2 4\n3 6', '1 2 3\n2 4 6', '1 2 2 4 3 6', '1\n2\n2\n4\n3\n6'], ok: 0,
          pista: ['El `println()` va **fuera** del for de dentro: uno por cada `i`.', 'Por cada i, j vale 1 y 2.'] },
        { tipo: 'escribe', e: true, prof: true, enunciado: 'Cuenta los números del 1 al 50 divisibles por 4 **y** por 5. ¿Qué imprime?', code: J`int contador = 0;
for (int i = 1; i <= 50; i++) {
    if (i % 4 == 0 && i % 5 == 0) {
        contador++;
    }
}
System.out.println(contador);`, respuesta: '2', pista: 'Divisible por 4 y por 5 a la vez ⇔ divisible por 20.' },
        { tipo: 'ordenar', e: true, prof: true, enunciado: 'Tabla de multiplicar de un número, del 1 al 10. **Sobra una línea.**', lineas: lineas(J`Scanner sc = new Scanner(System.in);
System.out.print("Número: ");
int n = sc.nextInt();
for (int i = 1; i <= 10; i++) {
    System.out.println(n + " x " + i + " = " + (n * i));
}`), distractores: ['for (int i = 0; i < 10; i++) {'], entrada: '3\n',
          pista: ['La tabla va de ×1 a ×10.', 'Un for que empieza en 0 multiplicaría por 0.'] },
        { tipo: 'bug', e: true, enunciado: 'Debería mostrar los números del 1 al 10. ¿Dónde falla?', code: J`for (int i = 1; i < 10; i++) {
    System.out.println(i);
}`, linea: 1, pista: '¿Se imprime el 10?', explicacion: 'Con `i < 10` el último es el 9. Usa `i <= 10`.' },
        { tipo: 'escribe', enunciado: '¿Cuántas vueltas da en total el bucle de dentro?', code: J`int veces = 0;
for (int i = 0; i < 3; i++) {
    for (int j = 0; j < 4; j++) {
        veces++;
    }
}
System.out.println(veces);`, respuesta: '12', pista: 'Por cada una de las vueltas de fuera, el de dentro da todas las suyas.' },
        { tipo: 'reto', e: true, prof: true, titulo: 'Factorial de un aleatorio', clase: SC + 'FactorialAleatorio.java',
          enunciado: 'Genera un número aleatorio entre 5 y 10 y calcula su factorial con un `for`. Muestra también el proceso.',
          ejemplos: ['5! = 1 x 2 x 3 x 4 x 5 = 120', '7! = 1 x 2 x 3 x 4 x 5 x 6 x 7 = 5040'],
          pista: ['El acumulador del producto empieza en **1**.', '`factorial *= i` en cada vuelta.', 'Para el texto, ve concatenando `i` y `" x "` (menos en la última vuelta).'], prueba: '',
          solucion: J`import java.util.Random;

public class FactorialAleatorio {
    public static void main(String[] args) {
        Random r = new Random();
        int n = r.nextInt(6) + 5;      // entre 5 y 10
        int factorial = 1;             // acumulador de productos: empieza en 1
        String proceso = "";
        for (int i = 1; i <= n; i++) {
            factorial *= i;
            proceso += i;
            if (i < n) {
                proceso += " x ";
            }
        }
        System.out.println(n + "! = " + proceso + " = " + factorial);
    }
}` },
        { tipo: 'reto', prof: true, nivel: 2, titulo: 'Pares e impares de un intervalo', clase: SC + 'SumaParesImpares.java',
          enunciado: 'Pide dos enteros positivos (en cualquier orden) y muestra la suma de los pares y la suma de los impares que hay entre ellos, ambos incluidos.',
          ejemplos: ['Primer número: 10\nSegundo número: 3\nSuma de pares: 28\nSuma de impares: 24'],
          pista: ['Si el primero es mayor, intercámbialos con una variable auxiliar.', 'Un for del menor al mayor y un if con `% 2`.'], prueba: '10\n3\n',
          solucion: J`import java.util.Scanner;

public class SumaParesImpares {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Primer número: ");
        int a = sc.nextInt();
        System.out.print("Segundo número: ");
        int b = sc.nextInt();
        if (a > b) {          // intercambio para recorrer de menor a mayor
            int aux = a;
            a = b;
            b = aux;
        }
        int pares = 0, impares = 0;
        for (int i = a; i <= b; i++) {
            if (i % 2 == 0) {
                pares += i;
            } else {
                impares += i;
            }
        }
        System.out.println("Suma de pares: " + pares);
        System.out.println("Suma de impares: " + impares);
    }
}` },
        { tipo: 'reto', nivel: 2, titulo: 'Triángulo de asteriscos', clase: SC + 'Triangulo.java',
          enunciado: 'Pide la altura y dibuja un triángulo rectángulo de asteriscos: en la fila 1 uno, en la fila 2 dos…',
          ejemplos: ['Altura: 4\n*\n**\n***\n****'],
          pista: ['El for de fuera recorre las filas; el de dentro imprime tantos `*` como el número de fila.', '`print` dentro, `println()` al acabar cada fila.'], prueba: '4\n',
          solucion: J`import java.util.Scanner;

public class Triangulo {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Altura: ");
        int altura = sc.nextInt();
        for (int fila = 1; fila <= altura; fila++) {
            for (int j = 1; j <= fila; j++) {
                System.out.print("*");
            }
            System.out.println();
        }
    }
}` },
      ],
    },
    // ------------------------------------------------------------------ 2.4
    {
      id: 'flags', titulo: 'Flags, break y continue', esencial: true, min: 20,
      resumen: [
        'Un **flag** es un `boolean` que recuerda si algo ha pasado (`encontrado`, `hayNegativos`). Empieza en `false` y se activa dentro del bucle.',
        'Poner el flag en la condición (`while (i < n && !encontrado)`) para el bucle de forma limpia.',
        '`break` sale del bucle en el acto; `continue` salta a la siguiente vuelta.',
        'Primo: nadie entre 2 y n − 1 lo divide → flag `esPrimo` que empieza en true.',
        'Máximo o mínimo: empieza con el **primer valor**, nunca con 0.',
      ],
      teoria: [
        { p: 'Una **bandera** (flag) es un interruptor: un `boolean` que se enciende cuando ocurre algo y que el programa consulta después (o en la condición del bucle) para saber si pasó.' },
        { code: J`Scanner sc = new Scanner(System.in);
boolean hayNegativos = false;          // flag: empieza apagado
for (int i = 1; i <= 5; i++) {
    System.out.print("Temperatura " + i + ": ");
    int t = sc.nextInt();
    if (t < 0) {
        hayNegativos = true;           // se enciende y ya no se apaga
    }
}
if (hayNegativos) {
    System.out.println("⚠ Algún día ha helado");
} else {
    System.out.println("Ningún día bajo cero");
}` },
        { h: 'El flag en la condición del bucle' },
        { code: J`int n = 91;
boolean esPrimo = n > 1;               // 0 y 1 no son primos
int d = 2;
while (d < n && esPrimo) {             // para en cuanto encuentra un divisor
    if (n % d == 0) {
        esPrimo = false;
    }
    d++;
}
System.out.println(n + " es primo: " + esPrimo);`, out: '91 es primo: false' },
        { h: 'break y continue' },
        { code: J`for (int i = 1; i <= 100; i++) {
    if (i * i > 50) {
        System.out.println("El primer cuadrado mayor que 50 es " + i * i);
        break;                         // sale del for en el acto
    }
}`, out: 'El primer cuadrado mayor que 50 es 64' },
        { completo: true, code: J`for (int i = 1; i <= 10; i++) {
    if (i % 3 == 0) {
        continue;                      // salta a la siguiente vuelta
    }
    System.out.print(i + " ");
}`, out: '1 2 4 5 7 8 10' },
        { caja: 'clave', t: 'En tus apuntes se prefiere el **flag en la condición** antes que `break`: así se ve en la propia condición del bucle por qué termina.' },
        { caja: 'trampa', t: 'Para buscar el mayor de varios números, `int mayor = 0;` falla si todos son negativos. Empieza con el primer número leído (o `v[0]` en un array).' },
      ],
      ejercicios: [
        { tipo: 'escribe', e: true, enunciado: '¿Qué imprime?', code: J`boolean hayMultiplo7 = false;
for (int i = 20; i <= 26; i++) {
    if (i % 7 == 0) {
        hayMultiplo7 = true;
    }
}
System.out.println(hayMultiplo7);`, respuesta: 'true', pista: '¿Hay algún múltiplo de 7 entre 20 y 26?' },
        { tipo: 'salida', e: true, enunciado: '¿Qué imprime?', code: J`for (int i = 1; i <= 10; i++) {
    if (i == 4) {
        break;
    }
    System.out.print(i + " ");
}`, opciones: ['1 2 3', '1 2 3 4', '1 2 3 5 6 7 8 9 10', '4'], ok: 0, pista: 'El `break` está **antes** del print.' },
        { tipo: 'salida', enunciado: '¿Y con continue?', code: J`for (int i = 1; i <= 6; i++) {
    if (i % 3 == 0) {
        continue;
    }
    System.out.print(i + " ");
}`, opciones: ['1 2 4 5', '1 2', '3 6', '1 2 3 4 5 6'], ok: 0, pista: '`continue` se salta el resto de **esa** vuelta, pero el bucle sigue.' },
        { tipo: 'hueco', e: true, prof: true, enunciado: 'Comprueba si un número es primo con un flag.', code: J`int n = 29;
boolean esPrimo = ▢;
for (int d = 2; d < n && esPrimo; d++) {
    if (n % d ▢ 0) {
        esPrimo = false;
    }
}
if (esPrimo) {
    System.out.println(n + " es primo");
} else {
    System.out.println(n + " no es primo");
}`, huecos: [['true'], ['==']], salida: '29 es primo',
          pista: ['Se supone que es primo hasta que se demuestre lo contrario.', 'Un divisor deja resto 0.'] },
        { tipo: 'bug', e: true, enunciado: 'El usuario escribe -8, -3, -5, -12 y -7, y el programa dice «Mayor: 0». ¿Qué línea está mal?', code: J`Scanner sc = new Scanner(System.in);
int mayor = 0;
for (int i = 1; i <= 5; i++) {
    int n = sc.nextInt();
    if (n > mayor) {
        mayor = n;
    }
}
System.out.println("Mayor: " + mayor);`, linea: 2,
          pista: '¿Algún número negativo es mayor que 0?', explicacion: 'Empezar en 0 se inventa un valor que no ha escrito nadie. Lee el primero fuera del bucle (`int mayor = sc.nextInt();`) y compara los otros 4.' },
        { tipo: 'reto', e: true, prof: true, nivel: 2, titulo: 'Analizador de una serie de números', clase: SC + 'AnalizadorSerie.java',
          enunciado: 'Pide números enteros hasta que se escriba 0. Al terminar, muestra cuántos se introdujeron, la suma, la media (con decimales) y, con un **flag**, si ha aparecido algún negativo. Si el primero ya es 0, muestra «No hay datos».',
          ejemplos: ['Número (0 para terminar): 5\nNúmero (0 para terminar): -3\nNúmero (0 para terminar): 10\nNúmero (0 para terminar): 0\nCantidad: 3\nSuma: 12\nMedia: 4.0\nHa aparecido algún número negativo'],
          pista: ['Centinela 0: primera lectura antes del while.', 'Contador, acumulador y flag, los tres declarados antes del bucle.', 'La media con `(double) suma / contador`, y solo si el contador no es 0.'], prueba: '5\n-3\n10\n0\n',
          solucion: J`import java.util.Scanner;

public class AnalizadorSerie {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int contador = 0;
        int suma = 0;
        boolean hayNegativos = false;
        System.out.print("Número (0 para terminar): ");
        int n = sc.nextInt();
        while (n != 0) {
            contador++;
            suma += n;
            if (n < 0) {
                hayNegativos = true;
            }
            System.out.print("Número (0 para terminar): ");
            n = sc.nextInt();
        }
        if (contador == 0) {
            System.out.println("No hay datos");
        } else {
            System.out.println("Cantidad: " + contador);
            System.out.println("Suma: " + suma);
            System.out.println("Media: " + (double) suma / contador);
            if (hayNegativos) {
                System.out.println("Ha aparecido algún número negativo");
            } else {
                System.out.println("Todos los números son positivos");
            }
        }
    }
}` },
        { tipo: 'reto', e: true, prof: true, nivel: 2, titulo: 'Número secreto con 3 vidas', clase: SC + 'NumeroSecreto.java',
          enunciado: 'Genera un número secreto entre 0 y 50. El jugador tiene **3 vidas**: si falla, pierde una y se le dice si el secreto es mayor o menor y cuántas vidas le quedan. Si acierta, «¡Has ganado!». Si se queda sin vidas, «Has perdido» y muestra el número.',
          ejemplos: ['Adivina (0-50): 25\nEl secreto es menor. Vidas: 2\nAdivina (0-50): 10\nEl secreto es mayor. Vidas: 1\nAdivina (0-50): 17\n¡Has ganado!'],
          pista: ['`r.nextInt(51)` va de 0 a 50.', 'Bucle: `while (vidas > 0 && !acertado)`.', 'El mensaje final depende del flag, fuera del bucle.'], prueba: '25\n10\n40\n',
          solucion: J`import java.util.Random;
import java.util.Scanner;

public class NumeroSecreto {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Random r = new Random();
        int secreto = r.nextInt(51);   // de 0 a 50
        int vidas = 3;
        boolean acertado = false;
        while (vidas > 0 && !acertado) {
            System.out.print("Adivina (0-50): ");
            int intento = sc.nextInt();
            if (intento == secreto) {
                acertado = true;
            } else {
                vidas--;
                if (intento < secreto) {
                    System.out.println("El secreto es mayor. Vidas: " + vidas);
                } else {
                    System.out.println("El secreto es menor. Vidas: " + vidas);
                }
            }
        }
        if (acertado) {
            System.out.println("¡Has ganado!");
        } else {
            System.out.println("Has perdido. Era el " + secreto);
        }
    }
}` },
        { tipo: 'reto', prof: true, nivel: 2, titulo: 'Contar por intervalos', clase: SC + 'ContarIntervalos.java',
          enunciado: 'Pide números hasta que se introduzca uno **negativo**. Cuenta cuántos están entre 5 y 10, cuántos entre 11 y 15 y cuántos fuera de esos intervalos.',
          ejemplos: ['Número: 3\nNúmero: 7\nNúmero: 12\nNúmero: 20\nNúmero: 10\nNúmero: -1\nEntre 5 y 10: 2\nEntre 11 y 15: 1\nFuera: 2'],
          pista: ['Centinela: cualquier negativo (`while (n >= 0)`).', 'Tres contadores y una cadena if - else if - else.'], prueba: '3\n7\n12\n20\n10\n-1\n',
          solucion: J`import java.util.Scanner;

public class ContarIntervalos {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int de5a10 = 0, de11a15 = 0, fuera = 0;
        System.out.print("Número: ");
        int n = sc.nextInt();
        while (n >= 0) {
            if (n >= 5 && n <= 10) {
                de5a10++;
            } else if (n >= 11 && n <= 15) {
                de11a15++;
            } else {
                fuera++;
            }
            System.out.print("Número: ");
            n = sc.nextInt();
        }
        System.out.println("Entre 5 y 10: " + de5a10);
        System.out.println("Entre 11 y 15: " + de11a15);
        System.out.println("Fuera: " + fuera);
    }
}` },
      ],
    },
    // ------------------------------------------------------------------ 2.5
    {
      id: 'arrays', titulo: 'Arrays (vectores)', esencial: true, min: 30, git: 'c5',
      resumen: [
        'Un array guarda varios valores del **mismo tipo** con **tamaño fijo**: `int[] v = new int[5];` o `int[] v = {4, 8, 1};`.',
        'Índices de **0 a length − 1**. `v.length` va **sin** paréntesis (en String sí: `length()`).',
        'Con `new` se rellena solo: `0`, `0.0`, `false` o `null`.',
        'Salirse → `ArrayIndexOutOfBoundsException`: recorre con `i < v.length`, nunca `<=`.',
        'for con índice para modificar o usar la posición; for-each para solo leer.',
        'Patrones de examen: suma y media, máximo/mínimo (empezando en `v[0]`), búsqueda con flag, contar e invertir.',
      ],
      teoria: [
        { p: 'Si tienes que guardar las notas de 30 alumnos, no vas a crear 30 variables. Un **array** guarda una colección de valores del mismo tipo bajo un solo nombre, en casillas numeradas desde 0.' },
        { code: J`int[] notas = new int[5];        // opción A: 5 casillas, todas a 0
notas[0] = 7;
notas[4] = 9;
String[] series = {"Dark", "Arcane", "Severance"};   // opción B: con valores

System.out.println(series[1]);
System.out.println(series.length);
System.out.println(notas[2]);
// System.out.println(series[3]);  ✗ ArrayIndexOutOfBoundsException`, out: 'Arcane\n3\n0' },
        { caja: 'nota', t: 'Valores por defecto al crear con `new`: `0` en int, `0.0` en double, `false` en boolean y `null` en String.' },
        { caja: 'trampa', t: '**El error clásico**: `ArrayIndexOutOfBoundsException: Index 3 out of bounds for length 3`. El índice máximo válido es `length - 1`.' },
        { h: 'Recorrer un array' },
        { code: J`int[] goles = {2, 0, 3, 1};
for (int i = 0; i < goles.length; i++) {          // for con índice
    System.out.println("Jornada " + (i + 1) + ": " + goles[i] + " goles");
}
int total = 0;
for (int g : goles) {                             // for-each: solo leer
    total += g;
}
System.out.println("Total: " + total);`, out: 'Jornada 1: 2 goles\nJornada 2: 0 goles\nJornada 3: 3 goles\nJornada 4: 1 goles\nTotal: 6' },
        { ul: ['**for-each** (`for (int g : goles)`): cuando solo necesitas **leer** todos los elementos.', '**for con índice**: cuando necesitas la posición, **modificar** casillas, ir al revés o saltar posiciones.'] },
        { widget: 'array', alg: 'recorrer' },
        { h: 'Los patrones que caen en el examen' },
        { p: 'Elige el algoritmo arriba y ejecútalo paso a paso: **suma y media**, **máximo** (empezando por `v[0]`), **búsqueda con flag**, **contar** e **invertir**.' },
        { widget: 'array', alg: 'maximo', titulo: 'Máximo, búsqueda, invertir…' },
        { h: 'Rellenar con aleatorios y copiar al revés' },
        { code: J`Random r = new Random();
int[] v = new int[6];
for (int i = 0; i < v.length; i++) {
    v[i] = r.nextInt(11) + 20;                    // entre 20 y 30
}
int[] alReves = new int[v.length];
for (int i = 0; i < v.length; i++) {
    alReves[i] = v[v.length - 1 - i];             // la última pasa a ser la primera
}` },
        { caja: 'clave', t: '**Máximo y mínimo**: `int max = v[0];` y el for empieza en `i = 1`. Nunca `max = 0` (si todos fueran negativos, dirías 0).' },
      ],
      ejercicios: [
        { tipo: 'escribe', e: true, enunciado: '¿Qué imprime?', code: J`int[] v = {3, 7, 1, 9};
System.out.println(v[1] + v[v.length - 1]);`, respuesta: '16', pista: ['`v[1]` es la **segunda** casilla.', '`v.length - 1` es la última posición.'] },
        { tipo: 'salida', e: true, enunciado: '¿Qué imprime?', code: J`int[] notas = new int[3];
String[] nombres = new String[2];
notas[1] = 8;
System.out.println(notas[0] + " " + notas[1] + " " + nombres[0]);`, opciones: ['0 8 null', '8 0 null', '0 8 ""', 'Error: casillas sin valor'], ok: 0, pista: '¿Con qué rellena Java un array creado con `new`?' },
        { tipo: 'bug', e: true, enunciado: 'Compila, pero al ejecutar revienta. ¿Qué línea?', code: J`int[] v = {5, 2, 8, 1};
int suma = 0;
for (int i = 0; i <= v.length; i++) {
    suma += v[i];
}
System.out.println(suma);`, linea: 3, pista: '¿Qué valor toma `i` en la última vuelta? ¿Existe esa casilla?', explicacion: 'Con `<=`, `i` llega a 4 y `v[4]` no existe → ArrayIndexOutOfBoundsException. Usa `i < v.length`.' },
        { tipo: 'hueco', e: true, prof: true, enunciado: 'Copia el array `a` en `b` pero **al revés**.', code: J`int[] a = {11, 9, 7, 5, 3, 1};
int[] b = new int[▢];
for (int i = 0; i < a.length; i++) {
    b[i] = a[▢];
}
System.out.println(b[0] + " " + b[5]);`, huecos: [['a.length', '6'], ['a.length - 1 - i', 'a.length - i - 1', '5 - i']], salida: '1 11',
          pista: ['`b` tiene que ser igual de grande que `a`.', 'Cuando i = 0 quieres la última casilla de a; cuando i = 1, la penúltima…'] },
        { tipo: 'ordenar', e: true, enunciado: 'Busca el máximo de un array. **Sobra una línea.**', lineas: lineas(J`int[] v = {4, 11, 7, 2};
int max = v[0];
for (int i = 1; i < v.length; i++) {
    if (v[i] > max) {
        max = v[i];
    }
}
System.out.println("Máximo: " + max);`), distractores: ['int max = 0;'], salida: 'Máximo: 11',
          pista: ['El máximo empieza siendo el primer elemento.', 'Por eso el for puede empezar en 1.'] },
        { tipo: 'salida', nivel: 2, enunciado: '¿Qué imprime?', code: J`double[] precios = {2.5, 4.0, 1.5};
double total = 0;
for (double p : precios) {
    total += p;
}
System.out.println("Total: " + total + " | Media: " + total / precios.length);`,
          opciones: ['Total: 8.0 | Media: 2.6666666666666665', 'Total: 8.0 | Media: 2.67', 'Total: 8 | Media: 2', 'Total: 8.0 | Media: 2.0'], ok: 0,
          pista: ['`total` es double: la división es real.', '`println` no redondea: imprime todos los decimales.'] },
        { tipo: 'reto', e: true, prof: true, titulo: 'El mayor de un array aleatorio', clase: SC + 'MayorArray.java',
          enunciado: 'Pide el tamaño del array (al menos 1), rellénalo con números aleatorios entre 20 y 30, muéstralo y di cuál es el mayor y en qué posición está.',
          ejemplos: ['Tamaño del array: 6\n24 29 21 30 22 27\nEl mayor es 30 (posición 3)'],
          pista: ['`int[] v = new int[n];` con el tamaño leído.', 'Mayor: empieza con `v[0]` y posición 0.'], prueba: '6\n',
          solucion: J`import java.util.Random;
import java.util.Scanner;

public class MayorArray {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Random r = new Random();
        System.out.print("Tamaño del array: ");
        int n = sc.nextInt();
        while (n < 1) {
            System.out.print("Tiene que ser al menos 1: ");
            n = sc.nextInt();
        }
        int[] v = new int[n];
        for (int i = 0; i < v.length; i++) {
            v[i] = r.nextInt(11) + 20;         // entre 20 y 30
            System.out.print(v[i] + " ");
        }
        System.out.println();

        int mayor = v[0];
        int pos = 0;
        for (int i = 1; i < v.length; i++) {
            if (v[i] > mayor) {
                mayor = v[i];
                pos = i;
            }
        }
        System.out.println("El mayor es " + mayor + " (posición " + pos + ")");
    }
}` },
        { tipo: 'reto', e: true, prof: true, nivel: 3, titulo: 'Múltiplos de 3 y de 4 en un array', clase: SC + 'MultiplosArray.java',
          enunciado: 'Rellena un array de 5 posiciones con aleatorios entre 0 y 100 y muéstralo. De los números que sean múltiplos de 3 **y** de 4 a la vez, muestra el menor, el mayor y la media. Si no hay ninguno, dilo (¡sin dividir entre 0!).',
          ejemplos: ['Array: 24 7 60 13 90\nMúltiplos de 3 y 4: 2\nMenor: 24\nMayor: 60\nMedia: 42.0', 'Array: 5 17 33 70 2\nNo hay múltiplos de 3 y 4'],
          pista: ['Recorre una vez: si `v[i] % 3 == 0 && v[i] % 4 == 0`, cuenta, acumula y compara.', 'Para el primer múltiplo encontrado no hay con quién comparar: usa el contador (si vale 1, ese es menor y mayor).', 'Media con `(double) suma / contador`.'], prueba: '',
          solucion: J`import java.util.Random;

public class MultiplosArray {
    public static void main(String[] args) {
        Random r = new Random();
        int[] v = new int[5];
        System.out.print("Array: ");
        for (int i = 0; i < v.length; i++) {
            v[i] = r.nextInt(101);
            System.out.print(v[i] + " ");
        }
        System.out.println();

        int contador = 0, suma = 0, menor = 0, mayor = 0;
        for (int i = 0; i < v.length; i++) {
            if (v[i] % 3 == 0 && v[i] % 4 == 0) {
                contador++;
                suma += v[i];
                if (contador == 1) {           // el primero es menor y mayor a la vez
                    menor = v[i];
                    mayor = v[i];
                } else {
                    if (v[i] < menor) menor = v[i];
                    if (v[i] > mayor) mayor = v[i];
                }
            }
        }
        if (contador == 0) {
            System.out.println("No hay múltiplos de 3 y 4");
        } else {
            System.out.println("Múltiplos de 3 y 4: " + contador);
            System.out.println("Menor: " + menor);
            System.out.println("Mayor: " + mayor);
            System.out.println("Media: " + (double) suma / contador);
        }
    }
}` },
        { tipo: 'reto', prof: true, titulo: 'Día de la semana con un array', clase: SC + 'DiaSemanaArray.java',
          enunciado: 'Igual que el reto del switch, pero sin switch: guarda los nombres de los días en un `String[]` y usa el número para elegir la posición. 1 = lunes, 8 = lunes, 10 = miércoles…',
          ejemplos: ['Número de día: 10\nmiércoles'],
          pista: ['`String[] dias = {"lunes", "martes", …};`', 'La posición es `(n - 1) % 7`: va de 0 a 6.'], prueba: '10\n',
          solucion: J`import java.util.Scanner;

public class DiaSemanaArray {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String[] dias = {"lunes", "martes", "miércoles", "jueves", "viernes", "sábado", "domingo"};
        System.out.print("Número de día: ");
        int n = sc.nextInt();
        if (n < 1) {
            System.out.println("Tiene que ser positivo");
        } else {
            System.out.println(dias[(n - 1) % 7]);
        }
    }
}` },
      ],
    },
  ],
};
