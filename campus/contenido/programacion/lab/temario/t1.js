// T1 · Tipos de datos y estructuras de control
// Teoría basada en los apuntes del aula virtual; ejemplos y ejercicios redactados de nuevo.
// e: true → el ejercicio sale en «Lo esencial». prof: true → basado en un ejercicio que el profe corrigió (★).
import { J, lineas } from '../java.js';

const SC = 'T1_TiposDeDatosYEstructurasDeControl/JavaLab/';

export default {
  num: 1, titulo: 'Tipos de datos y estructuras de control', corto: 'Datos y control', color: '#cbe56b', colorClaro: '#5a7d12',
  desc: 'Salida por consola, variables, operadores, Scanner, if, switch y Random.',
  lecciones: [
    // ------------------------------------------------------------------ 1.1
    {
      id: 'salida', titulo: 'Tu primer programa', esencial: true, min: 15,
      resumen: [
        'Todo empieza en `public static void main(String[] args)` y cada instrucción acaba en `;`.',
        '`println` escribe y salta de línea; `print` escribe y se queda en la misma línea.',
        'Con un String, `+` **concatena**, y se evalúa de izquierda a derecha: `"a" + 1 + 2` → `a12`, pero `1 + 2 + "a"` → `3a`.',
        'Escapes: `\\n` salto de línea, `\\t` tabulador, `\\"` comillas, `\\\\` barra.',
        '`//` comenta hasta el final de la línea: Java lo ignora.',
      ],
      teoria: [
        { p: 'Un programa en Java es una **clase** con un método `main`: es la puerta de entrada, lo primero que se ejecuta. Para escribir en la consola se usa `System.out`.' },
        { code: J`public class Main {
    public static void main(String[] args) {
        // Esto es un comentario: Java lo ignora
        System.out.println("¡Hola, DAM!");
        System.out.print("Sin salto... ");
        System.out.println("y ahora sí.");
    }
}`, out: '¡Hola, DAM!\nSin salto... y ahora sí.' },
        { ul: ['`System.out.println(...)` imprime y **salta de línea** al final.', '`System.out.print(...)` imprime y deja el cursor en la **misma línea**.', '`System.out.println()` sin nada dentro solo salta de línea.'] },
        { h: 'Concatenar con +' },
        { p: 'Cuando al menos uno de los dos lados del `+` es un **String**, Java no suma: **pega** los dos trozos en un texto nuevo. Y lo hace de **izquierda a derecha**, paso a paso.' },
        { code: J`int a = 5, b = 3;
System.out.println("Suma: " + a + b);
System.out.println("Suma: " + (a + b));
System.out.println(a + b + " es la suma");
System.out.println("" + a + b);`, out: 'Suma: 53\nSuma: 8\n8 es la suma\n53' },
        { caja: 'trampa', t: '`"Suma: " + a + b` da `Suma: 53`: primero `"Suma: " + 5` → `"Suma: 5"` (ya es texto) y después se le pega el 3. Para sumar, **paréntesis**: `"Suma: " + (a + b)`.' },
        { h: 'Caracteres especiales (secuencias de escape)' },
        { tabla: [['Escribes', 'Significa', 'Ejemplo'], ['`\\n`', 'Salto de línea', '`"Línea 1\\nLínea 2"`'], ['`\\t`', 'Tabulador', '`"Nombre\\tNota"`'], ['`\\"`', 'Comillas dentro del texto', '`"Dijo \\"hola\\""`'], ['`\\\\`', 'Una barra invertida', '`"C:\\\\java"`']] },
        { code: J`System.out.println("Línea 1\nLínea 2");
System.out.println("Nombre\tNota");
System.out.println("Dijo \"hola\"");
System.out.println("Carpeta C:\\java");`, out: 'Línea 1\nLínea 2\nNombre\tNota\nDijo "hola"\nCarpeta C:\\java' },
        { h: 'printf: salida con formato', completo: true },
        { completo: true, p: '`printf` monta el texto rellenando huecos: `%d` entero, `%.2f` decimal con 2 cifras, `%s` texto y `%n` salto de línea.' },
        { completo: true, code: J`double media = 7.456;
int alumnos = 23;
System.out.printf("Media: %.2f%n", media);
System.out.printf("%d alumnos%n", alumnos);
System.out.printf("%s tiene %d años%n", "Ana", 19);`, out: 'Media: 7,46\n23 alumnos\nAna tiene 19 años' },
        { completo: true, caja: 'nota', t: 'En un ordenador en español, `printf` escribe los decimales con **coma** (`7,46`), mientras que `println` usa siempre punto (`7.456`).' },
      ],
      ejercicios: [
        { tipo: 'salida', e: true, enunciado: '¿Qué imprime exactamente?', code: J`System.out.print("Ja");
System.out.print("va");
System.out.println("!");
System.out.println("Fin");`,
          opciones: ['Java!\nFin', 'Ja\nva\n!\nFin', 'Java!Fin', 'Ja va !\nFin'], ok: 0,
          pista: '`print` no salta de línea; `println` salta **después** de escribir.', explicacion: 'Los dos `print` dejan el cursor en la misma línea. El primer `println` escribe `!` y salta; por eso `Fin` sale en la línea siguiente.' },
        { tipo: 'escribe', e: true, enunciado: 'Escribe exactamente lo que imprime:', code: J`System.out.println("Total: " + 2 + 3);`, respuesta: 'Total: 23',
          pista: ['Java resuelve los `+` de izquierda a derecha.', '`"Total: " + 2` ya es el texto `"Total: 2"`; después se le **pega** el 3.'], explicacion: 'En cuanto aparece un String, el resto de `+` concatenan. Para sumar: `"Total: " + (2 + 3)`.' },
        { tipo: 'escribe', e: true, nivel: 2, enunciado: 'Y ahora con números delante. ¿Qué imprime?', code: J`System.out.println(2 + 3 + " total" + 2 + 3);`, respuesta: '5 total23',
          pista: ['Ve operación por operación, de izquierda a derecha.', '`2 + 3` son dos números: se suman. A partir de `" total"` todo se concatena.'] },
        { tipo: 'salida', enunciado: '¿Qué aparece en la consola?', code: J`System.out.println("A\tB\nC\\D");`,
          opciones: ['A\tB\nC\\D', 'A\\tB\\nC\\\\D', 'A B C D', 'A\tB\nC\\\\D'], ok: 0,
          pista: '`\\t` es un tabulador, `\\n` un salto de línea y `\\\\` se convierte en **una** barra.' },
        { tipo: 'bug', e: true, enunciado: 'Este programa no compila. ¿En qué línea está el error?', archivo: 'Saludo.java', code: J`public class Saludo {
    public static void main(String[] args) {
        System.out.println("Hola")
        System.out.println("Adiós");
    }
}`, linea: 3, pista: 'Mira el final de cada instrucción.', explicacion: 'Falta el `;` al final de `System.out.println("Hola")`. IntelliJ lo marca en rojo: `\';\' expected`.' },
        { tipo: 'hueco', e: true, enunciado: 'Completa para que salga `Cargando...` en una línea y `100%` en la siguiente.', code: J`System.out.▢("Cargando");
System.out.▢("...");
System.out.println("100%");`, huecos: [['print'], ['println']], salida: 'Cargando...\n100%',
          pista: ['El primero no debe saltar de línea.', 'El segundo sí: si no, `100%` saldría pegado a los puntos.'] },
        { tipo: 'test', enunciado: '¿Qué hace `//` en la línea `int x = 5; // contador`?', opciones: ['Empieza un comentario: Java ignora el resto de la línea', 'Divide x entre 5', 'Marca el final de la instrucción', 'Hace que la línea no se compile'], ok: 0,
          pista: 'Sirve para dejar notas para las personas, no para Java.' },
      ],
    },
    // ------------------------------------------------------------------ 1.2
    {
      id: 'variables', titulo: 'Variables, tipos y ámbito', esencial: true, min: 20, git: 'c1',
      resumen: [
        'Primitivos: `int` (enteros), `double` (decimales, con **punto** en el código), `char` (un carácter, comillas **simples**) y `boolean` (`true`/`false`).',
        '`String` (texto, comillas **dobles**) es un tipo **complejo o de referencia**: un objeto con métodos.',
        'Declarar es crear la caja (`int edad;`); inicializar es darle su primer valor (`edad = 20;`). Se puede hacer a la vez.',
        'Una variable sin valor no se puede usar: no compila.',
        '**Ámbito**: una variable solo existe dentro de las `{ }` donde se declaró.',
      ],
      teoria: [
        { p: 'Cada dato en Java tiene un **tipo**: así el compilador sabe cuánta memoria reservar y qué operaciones tienen sentido.' },
        { tabla: [['Tipo', 'Guarda', 'Ejemplo', 'Ojo'], ['`int`', 'Números enteros', '`int vidas = 3;`', 'Sin decimales'], ['`double`', 'Números con decimales', '`double precio = 9.99;`', 'En el código, con punto'],
          ['`char`', 'Un único carácter', '`char letra = \'A\';`', 'Comillas simples'], ['`boolean`', '`true` o `false`', '`boolean activo = true;`', 'Ideal para estados'], ['`String`', 'Texto', '`String nombre = "Ana";`', 'Comillas dobles · es un objeto']] },
        { caja: 'clave', t: 'Los **primitivos** (`int`, `double`, `char`, `boolean`) guardan el valor directamente, como una caja con un caramelo dentro. Un tipo **complejo** como `String` guarda una **referencia**: una nota que dice en qué cajón está la bolsa de caramelos. Por eso los Strings tienen métodos (`.toUpperCase()`, `.length()`…) y se comparan de otra forma.' },
        { completo: true, caja: 'nota', t: 'Existen más primitivos que verás en los apuntes de matrices: `byte`, `short` y `long` (enteros de distinto tamaño) y `float` (decimal de menos precisión). En clase casi siempre usarás `int` y `double`.' },
        { h: 'Declarar e inicializar' },
        { code: J`String jugadora;          // declarar: se crea la caja
jugadora = "Alexia";      // inicializar: primer valor
int dorsal = 11;          // declarar e inicializar a la vez
double altura = 1.60;
boolean capitana = true;
char posicion = 'C';
System.out.println(jugadora + " (" + dorsal + ") " + altura + " m");
System.out.println("Capitana: " + capitana + " · Posición: " + posicion);`, out: 'Alexia (11) 1.6 m\nCapitana: true · Posición: C' },
        { caja: 'nota', t: 'Un `double` no guarda ceros que sobran: `1.60` se imprime `1.6`, y `10` guardado en un double se imprime `10.0`.' },
        { h: 'Ámbito de las variables (scope)' },
        { p: 'Una variable solo existe dentro del bloque `{ }` donde se declara. Si la declaras dentro de un `if` o de un `for`, al cerrar la llave desaparece.' },
        { code: J`int ataque = 50;
boolean critico = true;
if (critico) {
    int bonus = 25;            // bonus solo existe dentro de este if
    ataque = ataque + bonus;
}
System.out.println(ataque);
// System.out.println(bonus);  ✗ error: cannot find symbol`, out: '75' },
        { caja: 'trampa', t: 'Usar una variable local sin darle valor no compila: `int total; System.out.println(total);` → *variable total might not have been initialized*. Los contadores y acumuladores, siempre a 0 al declararlos.' },
        { completo: true, caja: 'extra', t: 'Una **constante** es una variable que no puede cambiar: `final double IVA = 0.21;`. Si intentas `IVA = 0.10;` no compila. Se suelen escribir en MAYÚSCULAS.' },
      ],
      ejercicios: [
        { tipo: 'test', e: true, enunciado: 'Quieres guardar si un usuario tiene la suscripción activa. ¿Qué tipo usas?', opciones: ['`boolean`', '`String`', '`char`', '`int`'], ok: 0, pista: 'Solo hay dos posibilidades: sí o no.' },
        { tipo: 'bug', e: true, enunciado: '¿Qué línea no compila?', code: J`String nombre = "Gema";
char inicial = "G";
int edad = 19;
System.out.println(nombre + " " + inicial + " " + edad);`, linea: 2,
          pista: 'Fíjate en las comillas de cada tipo.', explicacion: 'Un `char` va con comillas **simples**: `char inicial = \'G\';`. Con dobles es un String → *incompatible types: String cannot be converted to char*.' },
        { tipo: 'salida', e: true, enunciado: '¿Qué pasa al ejecutar esto?', code: J`int x = 10;
if (x > 5) {
    int y = x * 2;
    System.out.println(y);
}
System.out.println(y);`,
          opciones: ['No compila: y no existe fuera del if', '20\n20', '20', '20\n0'], ok: 0,
          pista: '¿Dónde se declaró `y`? ¿Hasta dónde llega su bloque?', explicacion: '`y` se declara dentro de las llaves del `if`: al cerrarlas deja de existir. La última línea da *cannot find symbol*.' },
        { tipo: 'escribe', e: true, enunciado: 'Escribe la salida:', code: J`double precio = 10;
int unidades = 3;
System.out.println(precio * unidades);`, respuesta: '30.0',
          pista: ['Si en una operación hay un `double`, el resultado es `double`.', 'Un double entero se imprime con `.0`.'] },
        { tipo: 'hueco', e: true, enunciado: 'Pon el tipo correcto a cada variable.', code: J`▢ nombre = "Lucía";
▢ edad = 19;
▢ nota = 8.75;
▢ repetidor = false;
▢ grupo = 'B';
System.out.println(nombre + " " + edad + " " + nota + " " + repetidor + " " + grupo);`,
          huecos: [['String'], ['int'], ['double'], ['boolean'], ['char']], salida: 'Lucía 19 8.75 false B',
          pista: ['Fíjate en el valor: comillas dobles, simples, decimales, true/false…', 'String se escribe con mayúscula porque es una clase.'] },
        { tipo: 'salida', enunciado: '¿Qué imprime?', code: J`int a = 7;
int b = a;
a = 3;
System.out.println(a + " " + b);`, opciones: ['3 7', '3 3', '7 7', '7 3'], ok: 0,
          pista: '`b = a` copia el valor que tenía `a` **en ese momento**.', explicacion: 'Con primitivos se copia el valor. Cambiar `a` después no afecta a `b`.' },
        { tipo: 'test', enunciado: '¿Qué ocurre con `int total; System.out.println(total);`?', opciones: ['No compila: total no está inicializada', 'Imprime 0', 'Imprime null', 'Imprime la palabra total'], ok: 0,
          pista: 'Las variables locales no tienen valor por defecto.' },
      ],
    },
    // ------------------------------------------------------------------ 1.3
    {
      id: 'operadores', titulo: 'Operadores y casting', esencial: true, min: 25,
      resumen: [
        '`+ - * /` y `%` (el **resto**). Entre dos `int`, `/` es **división entera**: `7 / 2` → `3`.',
        'Si un lado es `double`, el resultado es `double`: `7 / 2.0` → `3.5`.',
        'Casting: `(double) a / b` convierte **antes** de dividir. `(int) 9.99` → `9` (corta, no redondea).',
        '`%` para par/impar (`n % 2 == 0`), múltiplos (`n % 5 == 0`) y última cifra (`n % 10`).',
        'Abreviados: `x += 5`, `x -= 1`, `x++`, `x--`. Comparadores `== != > < >= <=`; lógicos `&&` (y), `||` (o), `!` (no).',
      ],
      teoria: [
        { tabla: [['Operador', 'Hace', 'Ejemplo', 'Resultado'], ['`+`', 'Suma', '`7 + 2`', '`9`'], ['`-`', 'Resta', '`7 - 2`', '`5`'], ['`*`', 'Multiplica', '`7 * 2`', '`14`'],
          ['`/`', 'Divide (entera si los dos son int)', '`7 / 2`', '`3`'], ['`/`', 'Divide (con decimales)', '`7.0 / 2`', '`3.5`'], ['`%`', 'Resto de la división entera', '`7 % 2`', '`1`']] },
        { widget: 'operadores' },
        { h: 'División entera y casting' },
        { code: J`int total = 7, personas = 2;
System.out.println(total / personas);             // división entera
System.out.println(total % personas);             // resto
System.out.println(total / 2.0);                  // un double → división real
System.out.println((double) total / personas);    // casting antes de dividir
System.out.println((double) (total / personas));  // casting tarde
System.out.println((int) 9.99);                   // corta los decimales`, out: '3\n1\n3.5\n3.5\n3.0\n9' },
        { caja: 'trampa', t: '`double media = suma / n;` con `suma` y `n` enteros **pierde los decimales**: primero se hace la división entera y luego se guarda en el double. Escribe `(double) suma / n`.' },
        { h: 'Los usos típicos de %' },
        { code: J`int n = 4738;
System.out.println(n % 2 == 0);   // ¿es par?
System.out.println(n % 10);       // última cifra
System.out.println(n / 10);       // quita la última cifra
System.out.println(n % 5 == 0);   // ¿múltiplo de 5?`, out: 'true\n8\n473\nfalse' },
        { h: 'Operadores abreviados' },
        { code: J`int vidas = 3;
vidas--;          // vidas = vidas - 1
int puntos = 10;
puntos += 5;      // puntos = puntos + 5
puntos *= 2;      // puntos = puntos * 2
System.out.println(vidas + " vidas, " + puntos + " puntos");`, out: '2 vidas, 30 puntos' },
        { h: 'Comparar y combinar condiciones' },
        { tabla: [['Operador', 'Significa', 'Ejemplo (edad = 17)'], ['`==` `!=`', 'igual / distinto', '`edad == 18` → false'], ['`>` `<` `>=` `<=`', 'mayor, menor…', '`edad < 18` → true'],
          ['`&&`', 'Y: true si **las dos** son true', '`edad >= 16 && edad < 18` → true'], ['`||`', 'O: true si **al menos una** es true', '`edad < 12 || edad > 65` → false'], ['`!`', 'NO: invierte', '`!(edad >= 18)` → true']] },
        { caja: 'clave', t: '`=` **asigna** un valor; `==` **compara**. Y los Strings no se comparan con `==` sino con `.equals()` (lo verás en el T4).' },
        { completo: true, caja: 'nota', t: '`x++` y `++x` suman 1 a `x`, pero dentro de una expresión no es lo mismo: `y = x++` guarda en `y` el valor **antiguo**; `y = ++x` primero suma y después lo guarda. Pruébalo en el laboratorio de arriba.' },
      ],
      ejercicios: [
        { tipo: 'escribe', e: true, enunciado: '¿Qué imprime?', code: J`System.out.println(17 / 5);`, respuesta: '3', pista: 'Los dos son `int`: la parte decimal se corta.' },
        { tipo: 'escribe', e: true, enunciado: '¿Y esto?', code: J`System.out.println(17 % 5);`, respuesta: '2', pista: '17 entre 5 cabe 3 veces (15). ¿Cuánto sobra?' },
        { tipo: 'salida', e: true, nivel: 2, enunciado: '¿Qué imprime?', code: J`int a = 9, b = 2;
double r1 = a / b;
double r2 = (double) a / b;
System.out.println(r1 + " " + r2);`, opciones: ['4.0 4.5', '4.5 4.5', '4 4.5', '4.0 4.0'], ok: 0,
          pista: ['En `r1`, la división se hace **antes** de guardar en el double.', '`9 / 2` entre enteros es 4; guardado en un double, 4.0.'] },
        { tipo: 'hueco', e: true, prof: true, enunciado: 'Repartes 50 GB de RAM entre 8 máquinas virtuales: cuántos GB enteros recibe cada una y cuántos sobran.', code: J`int ram = 50, maquinas = 8;
int porMaquina = ram ▢ maquinas;
int sobran = ram ▢ maquinas;
System.out.println(porMaquina + " GB cada una, sobran " + sobran);`, huecos: [['/'], ['%']], salida: '6 GB cada una, sobran 2',
          pista: ['Uno es la división entera y el otro el resto.'] },
        { tipo: 'test', e: true, enunciado: '¿Cómo compruebas que `n` es múltiplo de 3 **y** de 4 a la vez?', opciones: ['`n % 3 == 0 && n % 4 == 0`', '`n % 3 == 0 || n % 4 == 0`', '`n / 3 == 0 && n / 4 == 0`', '`n % 3 && n % 4`'], ok: 0,
          pista: ['Múltiplo de 3 ⇔ el resto de dividir entre 3 es 0.', '«y a la vez» es `&&`.'] },
        { tipo: 'salida', e: true, enunciado: '¿Qué imprime?', code: J`int edad = 17;
boolean carnet = true;
System.out.println(edad >= 18 && carnet);
System.out.println(edad >= 18 || carnet);
System.out.println(!carnet);`, opciones: ['false\ntrue\nfalse', 'true\ntrue\nfalse', 'false\nfalse\nfalse', 'false\ntrue\ntrue'], ok: 0,
          pista: '`&&` necesita las dos; `||` se conforma con una.' },
        { tipo: 'salida', nivel: 2, enunciado: '¿Qué imprime?', code: J`int x = 5;
int y = x++ + 10;
System.out.println(x + " " + y);`, opciones: ['6 15', '6 16', '5 15', '5 16'], ok: 0,
          pista: '`x++` usa el valor de `x` y **después** lo incrementa.' },
        { tipo: 'escribe', nivel: 2, enunciado: '¿Qué imprime?', code: J`int n = 1234;
System.out.println(n % 10 + n / 1000);`, respuesta: '5', pista: ['`n % 10` es la última cifra.', '`n / 1000` es la primera (división entera).'] },
        { tipo: 'reto', prof: true, nivel: 2, titulo: 'Reparto de RAM en un servidor', clase: SC + 'RepartoRam.java',
          enunciado: 'Pide los GB de RAM totales y el número de máquinas virtuales. Si el número de máquinas es 0, avisa de que no se puede repartir. Si no, muestra los GB **enteros** que recibe cada máquina, los que sobran y el reparto exacto con decimales.',
          ejemplos: ['GB de RAM totales: 50\nNúmero de máquinas: 8\nCada máquina recibe 6 GB\nSobran 2 GB\nReparto exacto: 6.25 GB por máquina', 'GB de RAM totales: 32\nNúmero de máquinas: 0\nNo se puede repartir entre 0 máquinas'],
          pista: ['División entera con `/`, sobrantes con `%`.', 'Para el exacto: `(double) ram / maquinas`.', 'Comprueba el 0 **antes** de dividir: dividir un int entre 0 lanza `ArithmeticException`.'], prueba: '50\n8\n',
          solucion: J`import java.util.Scanner;

public class RepartoRam {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("GB de RAM totales: ");
        int ram = sc.nextInt();
        System.out.print("Número de máquinas: ");
        int maquinas = sc.nextInt();

        if (maquinas == 0) {
            System.out.println("No se puede repartir entre 0 máquinas");
        } else {
            int porMaquina = ram / maquinas;          // división entera
            int sobran = ram % maquinas;              // resto
            double exacto = (double) ram / maquinas;  // casting antes de dividir
            System.out.println("Cada máquina recibe " + porMaquina + " GB");
            System.out.println("Sobran " + sobran + " GB");
            System.out.println("Reparto exacto: " + exacto + " GB por máquina");
        }
    }
}` },
      ],
    },
    // ------------------------------------------------------------------ 1.4
    {
      id: 'scanner', titulo: 'Leer del teclado: Scanner', esencial: true, min: 25, git: 'c2',
      resumen: [
        '`import java.util.Scanner;` arriba del todo y `Scanner sc = new Scanner(System.in);` una sola vez.',
        '`nextInt()` entero · `nextDouble()` decimal · `nextLine()` línea entera (con espacios) · `next()` una palabra.',
        '⚠ `nextInt()` y `nextDouble()` dejan el **⏎ en el búfer**: pon un `sc.nextLine();` extra antes de leer texto.',
        'En un Mac en español, `nextDouble()` espera **coma**: `8,5`. Con `8.5` → `InputMismatchException`.',
        'Si el usuario escribe letras donde se espera un número → `InputMismatchException`.',
      ],
      teoria: [
        { p: 'La clase **Scanner** (del paquete `java.util`) lee lo que el usuario escribe en la consola (`System.in`). Lo escrito va a un **búfer**, y cada método de lectura se come un trozo.' },
        { code: J`import java.util.Scanner;

public class Ficha {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Nombre completo: ");
        String nombre = sc.nextLine();
        System.out.print("Edad: ");
        int edad = sc.nextInt();
        System.out.print("Nota media: ");
        double media = sc.nextDouble();
        System.out.println(nombre + ", " + edad + " años, media " + media);
    }
}`, titulo: 'Ficha.java', out: 'Nombre completo: Ana López\nEdad: 19\nNota media: 7,5\nAna López, 19 años, media 7.5', nv: true },
        { tabla: [['Método', 'Devuelve', 'Lee…'], ['`sc.nextInt()`', '`int`', 'El siguiente número entero'], ['`sc.nextDouble()`', '`double`', 'El siguiente número decimal'], ['`sc.nextLine()`', '`String`', 'Todo hasta el Intro, espacios incluidos'], ['`sc.next()`', '`String`', 'Una sola palabra (hasta el primer espacio)']] },
        { caja: 'trampa', t: '**El salto de línea residual.** `nextInt()` y `nextDouble()` solo se comen el número y dejan el ⏎ en el búfer. Si después haces `nextLine()`, se encuentra ese ⏎ y devuelve un texto **vacío** sin esperar. Solución: un `sc.nextLine();` intermedio que limpie el búfer.' },
        { widget: 'scanner' },
        { caja: 'nota', t: '**Decimales: ¿coma o punto?** En el código escribes `8.5` con punto. Pero cuando el **usuario** escribe con `nextDouble()` en un Mac en español, se usa coma: `8,5`. Con `8.5` salta `InputMismatchException`. Y al imprimir con `println`, Java vuelve a usar punto.' },
        { completo: true, caja: 'truco', t: 'Otra forma de evitar el problema del búfer: leer **siempre** con `nextLine()` y convertir tú el texto: `int edad = Integer.parseInt(sc.nextLine());`. Lo verás en el T4.' },
      ],
      ejercicios: [
        { tipo: 'test', e: true, enunciado: 'Después de `int edad = sc.nextInt();` quieres leer el nombre completo con `nextLine()`. ¿Qué haces?', opciones: ['Pongo antes un `sc.nextLine();` para limpiar el búfer', 'Uso `sc.nextInt()` otra vez', 'Creo un segundo Scanner', 'Nada, funciona igual'], ok: 0,
          pista: '¿Qué se quedó en el búfer después de leer el número?' },
        { tipo: 'salida', e: true, nivel: 2, enunciado: 'El usuario escribe esto. ¿Qué imprime el programa?', code: J`Scanner sc = new Scanner(System.in);
int edad = sc.nextInt();
String nombre = sc.nextLine();
System.out.println("[" + nombre + "] " + edad);`, entrada: '20\nAna\n',
          opciones: ['[] 20', '[Ana] 20', '[ Ana] 20', '[20] Ana'], ok: 0,
          pista: ['`nextInt()` lee el 20 y deja el ⏎.', '`nextLine()` lee hasta ese ⏎… que está justo ahí.'], explicacion: 'El nombre queda vacío y el programa ni siquiera llega a leer «Ana». Es la trampa del búfer: falta un `sc.nextLine();` después del `nextInt()`.' },
        { tipo: 'ordenar', e: true, enunciado: 'Ordena el programa: crea el Scanner, pide dos números y muestra su suma. **Sobran dos líneas.**',
          lineas: lineas(J`Scanner sc = new Scanner(System.in);
System.out.print("Primer número: ");
int a = sc.nextInt();
System.out.print("Segundo número: ");
int b = sc.nextInt();
System.out.println("Suma: " + (a + b));`), distractores: ['int a = sc.nextLine();', 'Scanner sc = new Scanner();'],
          pista: ['Primero el Scanner; después, pregunta y lectura de cada número.', '`nextLine()` devuelve un String, no un int. Y el Scanner necesita `System.in`.'] },
        { tipo: 'hueco', e: true, prof: true, enunciado: 'Factura de la luz: completa los métodos de lectura.', code: J`Scanner sc = new Scanner(System.in);
System.out.print("Titular: ");
String titular = sc.▢();
System.out.print("kWh consumidos: ");
int kwh = sc.▢();
System.out.print("Precio del kWh: ");
double precio = sc.▢();
System.out.println(titular + " paga " + (kwh * precio) + " €");`, huecos: [['nextLine'], ['nextInt'], ['nextDouble']],
          pista: ['El titular puede tener nombre y apellidos (espacios).', 'Un método por tipo: entero, decimal, texto.'] },
        { tipo: 'bug', e: true, enunciado: 'El usuario escribe su edad, pulsa Intro y el programa **no le deja escribir la ciudad**. ¿Qué línea causa el problema?', code: J`Scanner sc = new Scanner(System.in);
System.out.print("Edad: ");
int edad = sc.nextInt();
System.out.print("Ciudad: ");
String ciudad = sc.nextLine();
System.out.println(ciudad + " (" + edad + ")");`, linea: [3, 5],
          pista: 'Piensa en qué deja `nextInt()` en el búfer y qué se encuentra `nextLine()`.', explicacion: '`nextInt()` (línea 3) deja el ⏎; `nextLine()` (línea 5) lo lee y devuelve `""`. Se arregla con un `sc.nextLine();` justo después de la línea 3.' },
        { tipo: 'test', enunciado: 'En tu Mac (en español), ¿qué escribes cuando `nextDouble()` te pide ocho y medio?', opciones: ['`8,5`', '`8.5`', '`8\'5`', '`"8.5"`'], ok: 0,
          pista: 'El Scanner usa el formato de números del idioma del ordenador.' },
        { tipo: 'salida', nivel: 3, enunciado: 'El usuario escribe una sola línea. ¿Qué imprime?', code: J`Scanner sc = new Scanner(System.in);
String a = sc.next();
String b = sc.nextLine();
System.out.println(a + "|" + b);`, entrada: 'Ana María López\n',
          opciones: ['Ana| María López', 'Ana María López|', 'Ana|María López', 'Ana|'], ok: 0,
          pista: ['`next()` lee solo una palabra.', '`nextLine()` se lleva el resto de la línea… incluido el espacio que va delante.'] },
        { tipo: 'reto', e: true, prof: true, nivel: 2, titulo: 'Factura de la luz', clase: SC + 'FacturaLuz.java',
          enunciado: 'Pide el nombre del titular (puede tener espacios), los kWh consumidos (entero) y el precio del kWh (decimal). Calcula el importe de la energía, súmale un cargo fijo de **6,50 €** y aplica un **21 % de IVA** sobre ese total. Muestra el resumen con 2 decimales.',
          ejemplos: ['Titular: Ana López\nkWh consumidos: 250\nPrecio del kWh: 0,15\n--- FACTURA ---\nTitular: Ana López\nEnergía: 37,50 €\nCargo fijo: 6,50 €\nIVA (21%): 9,24 €\nTOTAL: 53,24 €'],
          pista: ['Lee el nombre **primero** con `nextLine()`: así no te afecta el ⏎ de los números.', 'IVA = (energía + cargo fijo) × 0.21.', 'Con `printf("%.2f", x)` sale con 2 decimales (y con coma en tu Mac).'], prueba: 'Ana López\n250\n0,15\n',
          solucion: J`import java.util.Scanner;

public class FacturaLuz {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Titular: ");
        String titular = sc.nextLine();       // el texto primero: sin problemas de búfer
        System.out.print("kWh consumidos: ");
        int kwh = sc.nextInt();
        System.out.print("Precio del kWh: ");
        double precioKwh = sc.nextDouble();   // en un Mac en español: 0,15

        double cargoFijo = 6.50;
        double energia = kwh * precioKwh;
        double base = energia + cargoFijo;
        double iva = base * 0.21;
        double total = base + iva;

        System.out.println("--- FACTURA ---");
        System.out.println("Titular: " + titular);
        System.out.printf("Energía: %.2f €%n", energia);
        System.out.printf("Cargo fijo: %.2f €%n", cargoFijo);
        System.out.printf("IVA (21%%): %.2f €%n", iva);   // %% escribe un %
        System.out.printf("TOTAL: %.2f €%n", total);
    }
}` },
      ],
    },
    // ------------------------------------------------------------------ 1.5
    {
      id: 'if', titulo: 'Tomar decisiones: if', esencial: true, min: 25,
      resumen: [
        '`if` simple: hacer algo **solo si** se cumple. `if-else`: dos caminos excluyentes, siempre se ejecuta uno.',
        '`if - else if - else`: tres o más casos por rangos; se ejecuta **solo la primera** rama verdadera. El `else` final es el «salvavidas».',
        'Un `if` con `&&`/`||` cuando **una** acción depende de varias condiciones; varios `if` sueltos cuando **cada** condición tiene su acción.',
        'En la cadena no repitas comprobaciones: el `else if` ya sabe que lo de arriba fue falso.',
        'Los Strings se comparan con `.equals()`, nunca con `==`.',
      ],
      teoria: [
        { p: 'Por defecto un programa se ejecuta de arriba abajo, línea a línea. Con `if` el programa **elige un camino** según una condición de tipo `boolean`.' },
        { h: 'if simple: hacer algo solo si…' },
        { code: J`boolean escenasAdultos = true;
if (escenasAdultos) {
    System.out.println("⚠ Contiene escenas para adultos");
}
System.out.println("▶ Reproduciendo...");`, out: '⚠ Contiene escenas para adultos\n▶ Reproduciendo...' },
        { h: 'if-else: uno de dos caminos' },
        { code: J`boolean pagoAlDia = false;
if (pagoAlDia) {
    System.out.println("Bienvenido de nuevo");
} else {
    System.out.println("Actualiza tu método de pago");
}`, out: 'Actualiza tu método de pago' },
        { h: 'if - else if - else: varios rangos' },
        { code: J`double puntuacion = 7.8;
if (puntuacion >= 9) {
    System.out.println("Obra maestra");
} else if (puntuacion >= 7) {        // aquí ya sabemos que es < 9
    System.out.println("Muy recomendable");
} else if (puntuacion >= 5) {
    System.out.println("Para pasar el rato");
} else {
    System.out.println("Mejor otra");
}`, out: 'Muy recomendable' },
        { widget: 'si' },
        { h: '¿Un if con && o varios if separados?' },
        { code: J`int edad = 20;
boolean estudiante = true;
boolean primeraVez = true;
// Varios if independientes: cada condición tiene su propia acción
if (estudiante) {
    System.out.println("Descuento de estudiante");
}
if (primeraVez) {
    System.out.println("Primer mes gratis");
}
// Un solo if con &&: una acción que exige las dos condiciones
if (edad >= 18 && estudiante) {
    System.out.println("Acceso al plan universitario");
}`, out: 'Descuento de estudiante\nPrimer mes gratis\nAcceso al plan universitario' },
        { tabla: [['Situación', 'Usa'], ['Hacer algo extra solo a veces', '`if`'], ['Dos opciones excluyentes', '`if-else`'], ['Tres o más rangos excluyentes', '`if - else if - else`'], ['Una acción con varios requisitos', 'un `if` con `&&` o `||`'], ['Varias acciones que pueden pasar a la vez', 'varios `if` independientes']] },
        { caja: 'clave', t: 'Los primitivos (`int`, `double`, `boolean`, `char`) se comparan con `==`. Los **String** con `.equals()`: `if (respuesta.equals("si"))`. Con `==` puede fallar aunque el texto sea igual.' },
        { completo: true, h: 'if anidados' },
        { completo: true, p: 'Un `if` puede ir dentro de otro. Útil cuando una condición solo tiene sentido si se cumplió otra antes.' },
        { completo: true, code: J`boolean entregaPracticas = true;
double nota = 6.5;
if (entregaPracticas) {
    if (nota >= 5) {
        System.out.println("Aprobado");
    } else {
        System.out.println("Suspenso");
    }
} else {
    System.out.println("Suspenso por no entregar prácticas");
}`, out: 'Aprobado' },
        { completo: true, caja: 'trampa', t: '`if (nota >= 5);` con punto y coma: el `if` termina ahí y el bloque de abajo se ejecuta **siempre**. Y `if (x = 5)` no compila: `=` asigna, `==` compara.' },
        { completo: true, caja: 'nota', t: 'En los apuntes de matrices aparece el **operador ternario**: `condición ? valorSiTrue : valorSiFalse`. Por ejemplo `String r = nota >= 5 ? "Apto" : "No apto";`. Es un if-else en una línea.' },
      ],
      ejercicios: [
        { tipo: 'salida', e: true, enunciado: '¿Qué imprime?', code: J`int puntos = 75;
if (puntos >= 90) {
    System.out.println("Oro");
} else if (puntos >= 70) {
    System.out.println("Plata");
} else if (puntos >= 50) {
    System.out.println("Bronce");
} else {
    System.out.println("Sin medalla");
}`, opciones: ['Plata', 'Plata\nBronce', 'Oro', 'Bronce'], ok: 0, pista: 'En una cadena `else if`, en cuanto una condición se cumple, el resto se salta.' },
        { tipo: 'salida', e: true, enunciado: 'Mismos números, pero con `if` separados. ¿Qué imprime ahora?', code: J`int puntos = 75;
if (puntos >= 50) {
    System.out.println("Bronce");
}
if (puntos >= 70) {
    System.out.println("Plata");
}
if (puntos >= 90) {
    System.out.println("Oro");
}`, opciones: ['Bronce\nPlata', 'Plata', 'Bronce', 'Bronce\nPlata\nOro'], ok: 0, pista: 'Los `if` independientes se comprueban **todos**, uno detrás de otro.' },
        { tipo: 'hueco', e: true, prof: true, enunciado: 'Se concede teletrabajo con al menos 1 año de antigüedad **y** buena conexión: 100 Mb o más, **o** fibra.', code: J`int antiguedad = 2;
int megas = 80;
boolean fibra = true;
if (antiguedad >= 1 ▢ (megas >= 100 ▢ fibra)) {
    System.out.println("Teletrabajo concedido");
} else {
    System.out.println("Denegado");
}`, huecos: [['&&'], ['||']], salida: 'Teletrabajo concedido',
          pista: ['La antigüedad es obligatoria: «y».', 'Para la conexión basta con una de las dos: «o».'] },
        { tipo: 'bug', e: true, enunciado: 'El usuario escribe `si` y aun así sale «Fin». ¿Qué línea falla?', code: J`Scanner sc = new Scanner(System.in);
System.out.print("¿Continuar? (si/no): ");
String resp = sc.nextLine();
if (resp == "si") {
    System.out.println("Continuamos");
} else {
    System.out.println("Fin");
}`, linea: 4, pista: '¿Cómo se comparan los String?', explicacion: '`==` compara si son el mismo objeto, no el texto. Lo leído por Scanner es un objeto nuevo. Usa `resp.equals("si")`.' },
        { tipo: 'ordenar', e: true, enunciado: 'Ordena el clasificador de temperatura (frío < 10, templado < 25, calor el resto). **Sobra una línea.**',
          lineas: lineas(J`int temp = 18;
if (temp < 10) {
    System.out.println("Frío");
} else if (temp < 25) {
    System.out.println("Templado");
} else {
    System.out.println("Calor");
}`), distractores: ['} else (temp >= 25) {'], salida: 'Templado',
          pista: ['La cadena va del rango más bajo al más alto.', 'El `else` final nunca lleva condición.'] },
        { tipo: 'bug', nivel: 2, enunciado: 'Con `n = 7` imprime «Es par». ¿Dónde está el error?', code: J`int n = 7;
if (n % 2 == 0); {
    System.out.println("Es par");
}`, linea: 2, pista: 'Mira con lupa el final de la línea del `if`.', explicacion: 'El `;` cierra el `if` (no hace nada). El bloque `{ }` de abajo queda suelto y se ejecuta siempre.' },
        { tipo: 'test', enunciado: 'Tienes rangos que no se solapan: suspenso, aprobado, notable y sobresaliente. ¿Qué estructura usas?', opciones: ['Una cadena `if - else if - else`', 'Varios `if` independientes', 'Un `while`', 'Un solo `if` con `&&`'], ok: 0, pista: 'Solo debe salir **un** mensaje.' },
        { tipo: 'reto', e: true, prof: true, nivel: 2, titulo: 'Clasificador de notas', clase: SC + 'ClasificadorNotas.java',
          enunciado: 'Pide el nombre del alumno, su nota (decimal) y si ha entregado las prácticas (`s` o `n`). Si no las ha entregado, muestra «Suspenso por prácticas». Si las entregó: menos de 5 Suspenso, menos de 7 Aprobado, menos de 9 Notable y si no, Sobresaliente. Si la nota no está entre 0 y 10, muestra «Nota no válida».',
          ejemplos: ['Nombre: Ana López\nNota: 7,5\n¿Prácticas entregadas? (s/n): s\nAna López: Notable', 'Nombre: Luis\nNota: 9\n¿Prácticas entregadas? (s/n): n\nLuis: Suspenso por prácticas'],
          pista: ['Después de `nextDouble()` necesitas un `sc.nextLine();` antes de leer la `s`.', 'Compara la respuesta con `.equals("s")`.', 'Primero valida la nota, después mira las prácticas y por último la cadena de rangos.'], prueba: 'Ana López\n7,5\ns\n',
          solucion: J`import java.util.Scanner;

public class ClasificadorNotas {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Nombre: ");
        String nombre = sc.nextLine();
        System.out.print("Nota: ");
        double nota = sc.nextDouble();
        sc.nextLine();                         // limpia el ⏎ que dejó nextDouble()
        System.out.print("¿Prácticas entregadas? (s/n): ");
        String practicas = sc.nextLine();

        boolean entregadas = practicas.equals("s");

        if (nota < 0 || nota > 10) {
            System.out.println("Nota no válida");
        } else if (!entregadas) {
            System.out.println(nombre + ": Suspenso por prácticas");
        } else if (nota < 5) {
            System.out.println(nombre + ": Suspenso");
        } else if (nota < 7) {
            System.out.println(nombre + ": Aprobado");
        } else if (nota < 9) {
            System.out.println(nombre + ": Notable");
        } else {
            System.out.println(nombre + ": Sobresaliente");
        }
    }
}` },
      ],
    },
    // ------------------------------------------------------------------ 1.6
    {
      id: 'switch', titulo: 'Selección múltiple: switch', esencial: true, min: 20, git: 'c3',
      resumen: [
        '`switch` compara **una** variable con valores **exactos**. Admite `int`, `char` y `String` (no `double`).',
        'Cada `case valor:` es un punto de entrada; `break;` sale del switch.',
        '`default:` se ejecuta si no coincide ningún case (como el `else` final).',
        'Sin `break` hay **efecto cascada** (fall-through): se ejecutan los case de abajo sin comprobarlos.',
        'Para rangos (`nota >= 5`) usa `if`; `switch` es para valores concretos.',
      ],
      teoria: [
        { p: 'Cuando hay que mirar el valor exacto de **una** variable frente a una lista de opciones conocidas, una cadena de `else if` se hace larga. Para eso está `switch`.' },
        { code: J`int opcion = 2;
switch (opcion) {
    case 1:
        System.out.println("Nueva partida");
        break;
    case 2:
        System.out.println("Cargar partida");
        break;
    case 3:
        System.out.println("Opciones");
        break;
    default:
        System.out.println("Opción no válida");
}`, out: 'Cargar partida' },
        { ul: ['`switch (variable)`: la variable que se evalúa.', '`case valor:`: aquí entra si la variable vale exactamente eso.', '`break;`: sale del switch. **Indispensable.**', '`default:`: si no coincide ningún case.'] },
        { h: 'Con char y con String' },
        { code: J`char tarifa = 'P';
switch (tarifa) {
    case 'B':
        System.out.println("Plan Básico: 1 pantalla");
        break;
    case 'E':
        System.out.println("Plan Estándar: 2 pantallas");
        break;
    case 'P':
        System.out.println("Plan Premium: 4 pantallas");
        break;
    default:
        System.out.println("Tarifa desconocida");
}`, out: 'Plan Premium: 4 pantallas' },
        { caja: 'nota', t: 'Los `case` distinguen mayúsculas: `\'p\'` no entra en `case \'P\'`. Con String igual: `"Medio"` no es `"medio"`.' },
        { h: 'El peligro del fall-through' },
        { widget: 'switch' },
        { caja: 'trampa', t: 'Si olvidas un `break`, Java **no sale** del switch: sigue ejecutando las instrucciones de los case siguientes, coincidan o no, hasta encontrar un `break` o el final.' },
        { completo: true, caja: 'truco', t: 'A veces la cascada se usa **a propósito** para agrupar casos que hacen lo mismo:' },
        { completo: true, code: J`int dia = 6;
switch (dia) {
    case 1: case 2: case 3: case 4: case 5:
        System.out.println("Día lectivo");
        break;
    case 6: case 7:
        System.out.println("Fin de semana");
        break;
    default:
        System.out.println("Día no válido");
}`, out: 'Fin de semana' },
      ],
      ejercicios: [
        { tipo: 'salida', e: true, enunciado: '¿Qué imprime? Ojo a los break.', code: J`int opcion = 2;
switch (opcion) {
    case 1:
        System.out.println("Netflix");
        break;
    case 2:
        System.out.println("HBO");
    case 3:
        System.out.println("Disney+");
        break;
    default:
        System.out.println("No válida");
}`, opciones: ['HBO\nDisney+', 'HBO', 'HBO\nDisney+\nNo válida', 'No válida'], ok: 0,
          pista: ['¿Tiene `break` el `case 2`?', 'Sin break cae al siguiente case… hasta el primer break que encuentre.'] },
        { tipo: 'hueco', e: true, prof: true, enunciado: 'Día de la semana: completa las palabras que faltan.', code: J`int dia = 3;
switch (dia) {
    ▢ 1:
        System.out.println("Lunes");
        ▢;
    case 2:
        System.out.println("Martes");
        break;
    case 3:
        System.out.println("Miércoles");
        break;
    ▢:
        System.out.println("Otro día");
}`, huecos: [['case'], ['break'], ['default']], salida: 'Miércoles', pista: 'Entrada, salida y «ninguno de los anteriores».' },
        { tipo: 'test', e: true, enunciado: '¿Qué tipo de variable **no** puede ir en un switch clásico?', opciones: ['`double`', '`int`', '`char`', '`String`'], ok: 0, pista: 'switch compara valores exactos y discretos.' },
        { tipo: 'salida', e: true, enunciado: '¿Qué imprime?', code: J`char plan = 'p';
switch (plan) {
    case 'B':
        System.out.println("Básico");
        break;
    case 'P':
        System.out.println("Premium");
        break;
    default:
        System.out.println("Código desconocido");
}`, opciones: ['Código desconocido', 'Premium', 'Básico', 'Premium\nCódigo desconocido'], ok: 0, pista: '`\'p\'` y `\'P\'` ¿son el mismo carácter?' },
        { tipo: 'salida', enunciado: 'switch con String. ¿Qué imprime?', code: J`String nivel = "medio";
switch (nivel) {
    case "facil":
        System.out.println("3 vidas");
        break;
    case "medio":
        System.out.println("2 vidas");
        break;
    case "dificil":
        System.out.println("1 vida");
        break;
}
System.out.println("¡A jugar!");`, opciones: ['2 vidas\n¡A jugar!', '2 vidas', '¡A jugar!', '2 vidas\n1 vida\n¡A jugar!'], ok: 0, pista: 'Después del break, el programa sigue por debajo del switch.' },
        { tipo: 'reto', e: true, prof: true, nivel: 2, titulo: 'Día de la semana sin límite', clase: SC + 'DiaDeLaSemana.java',
          enunciado: 'Pide un número entero positivo y muestra el día de la semana siguiendo el ciclo: 1 = lunes … 7 = domingo, 8 = lunes, 9 = martes, 15 = lunes… Si el número es menor que 1, muestra un aviso.',
          ejemplos: ['Número de día: 3\nMiércoles', 'Número de día: 10\nMiércoles', 'Número de día: 14\nDomingo'],
          pista: ['Reduce el número a 1–7 con `%`.', '`(n - 1) % 7 + 1` convierte 8 en 1, 9 en 2… y 14 en 7.', 'Después, un `switch` con 7 case.'], prueba: '10\n',
          solucion: J`import java.util.Scanner;

public class DiaDeLaSemana {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Número de día: ");
        int n = sc.nextInt();

        if (n < 1) {
            System.out.println("Tiene que ser un número positivo");
        } else {
            int dia = (n - 1) % 7 + 1;   // 8 → 1, 9 → 2 ... 14 → 7
            switch (dia) {
                case 1:
                    System.out.println("Lunes");
                    break;
                case 2:
                    System.out.println("Martes");
                    break;
                case 3:
                    System.out.println("Miércoles");
                    break;
                case 4:
                    System.out.println("Jueves");
                    break;
                case 5:
                    System.out.println("Viernes");
                    break;
                case 6:
                    System.out.println("Sábado");
                    break;
                default:              // solo puede ser 7
                    System.out.println("Domingo");
            }
        }
    }
}` },
        { tipo: 'reto', nivel: 2, titulo: 'Calculadora con menú', clase: SC + 'Calculadora.java',
          enunciado: 'Pide dos números decimales y muestra un menú: 1 Sumar, 2 Restar, 3 Multiplicar, 4 Dividir. Con un `switch`, muestra el resultado. Si se elige dividir y el segundo número es 0, avisa. Si la opción no existe, «Opción no válida».',
          ejemplos: ['Primer número: 8\nSegundo número: 2\n1. Sumar  2. Restar  3. Multiplicar  4. Dividir\nOpción: 4\nResultado: 4.0'],
          pista: ['Un `case` por operación, cada uno con su `break`.', 'Dentro del `case 4`, un `if` para el divisor 0.'], prueba: '8\n2\n4\n',
          solucion: J`import java.util.Scanner;

public class Calculadora {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Primer número: ");
        double a = sc.nextDouble();
        System.out.print("Segundo número: ");
        double b = sc.nextDouble();
        System.out.println("1. Sumar  2. Restar  3. Multiplicar  4. Dividir");
        System.out.print("Opción: ");
        int opcion = sc.nextInt();

        switch (opcion) {
            case 1:
                System.out.println("Resultado: " + (a + b));
                break;
            case 2:
                System.out.println("Resultado: " + (a - b));
                break;
            case 3:
                System.out.println("Resultado: " + (a * b));
                break;
            case 4:
                if (b == 0) {
                    System.out.println("No se puede dividir entre 0");
                } else {
                    System.out.println("Resultado: " + (a / b));
                }
                break;
            default:
                System.out.println("Opción no válida");
        }
    }
}` },
      ],
    },
    // ------------------------------------------------------------------ 1.7
    {
      id: 'random', titulo: 'Números aleatorios: Random', esencial: true, min: 15,
      resumen: [
        '`import java.util.Random;` y `Random r = new Random();` una vez.',
        '`r.nextInt(n)` da un entero de **0 a n − 1** (el n no sale nunca).',
        'Para un rango [min, max]: `r.nextInt(max - min + 1) + min`. Un dado: `r.nextInt(6) + 1`.',
        'En Java 17 también vale `r.nextInt(min, max + 1)`: el segundo número no se incluye.',
        'Los aleatorios aparecen en muchos ejercicios corregidos: arrays y matrices rellenos al azar, número secreto, factorial…',
      ],
      teoria: [
        { code: J`import java.util.Random;

public class Aleatorios {
    public static void main(String[] args) {
        Random r = new Random();
        int dado = r.nextInt(6) + 1;            // de 1 a 6
        int porcentaje = r.nextInt(101);        // de 0 a 100
        int temperatura = r.nextInt(11) + 20;   // de 20 a 30
        System.out.println(dado + " " + porcentaje + " " + temperatura);
    }
}`, titulo: 'Aleatorios.java' },
        { widget: 'random' },
        { tabla: [['Quieres…', 'Escribe', 'Cuántos valores'], ['0 a 100', '`r.nextInt(101)`', '101'], ['1 a 10', '`r.nextInt(10) + 1`', '10'], ['5 a 10', '`r.nextInt(6) + 5`', '6'], ['20 a 30', '`r.nextInt(11) + 20`', '11']] },
        { caja: 'trampa', t: '`r.nextInt(100)` **nunca** devuelve 100: va de 0 a 99. La fórmula es siempre *cantidad de valores posibles* = max − min + 1.' },
        { completo: true, caja: 'extra', t: 'También existe `Math.random()`, que devuelve un `double` entre 0 (incluido) y 1 (excluido): un dado sería `(int) (Math.random() * 6) + 1`. No hace falta importar nada.' },
      ],
      ejercicios: [
        { tipo: 'test', e: true, enunciado: '¿Qué expresión da un número entre **1 y 100**, ambos incluidos?', opciones: ['`r.nextInt(100) + 1`', '`r.nextInt(100)`', '`r.nextInt(101)`', '`r.nextInt(99) + 1`'], ok: 0,
          pista: ['Hay 100 valores posibles y el primero es el 1.', 'nextInt(n) va de 0 a n − 1; después se desplaza sumando.'] },
        { tipo: 'test', e: true, enunciado: '`r.nextInt(11) + 20` devuelve…', opciones: ['un entero entre 20 y 30, ambos incluidos', 'un entero entre 20 y 31, ambos incluidos', 'un entero entre 0 y 11', 'un entero entre 11 y 31'], ok: 0,
          pista: '`nextInt(11)` va de 0 a 10. Súmale 20 a los dos extremos.' },
        { tipo: 'hueco', e: true, prof: true, enunciado: 'Genera un número aleatorio entre **5 y 10** (para calcular después su factorial).', code: J`Random r = new Random();
int n = r.nextInt(▢) + ▢;`, huecos: [['6'], ['5']], pista: ['¿Cuántos valores hay del 5 al 10?', '10 − 5 + 1 = 6 valores, y el primero es el 5.'] },
        { tipo: 'bug', e: true, enunciado: 'Debería simular un dado de 1 a 6. ¿Qué línea está mal?', code: J`Random r = new Random();
int dado = r.nextInt(6);
System.out.println("Has sacado un " + dado);`, linea: 2, pista: '¿Puede salir un 0? ¿Y un 6?', explicacion: '`nextInt(6)` da de 0 a 5. Lo correcto es `r.nextInt(6) + 1`.' },
        { tipo: 'reto', e: true, prof: true, nivel: 2, titulo: 'El menor y el mayor sin arrays', clase: SC + 'MenorMayorSinArray.java',
          enunciado: 'Genera 5 números aleatorios entre 0 y 100 y guárdalos en **5 variables** (sin arrays ni bucles). Muéstralos y di cuál es el menor y cuál el mayor, sin usar if-else anidados.',
          ejemplos: ['Números: 42 7 93 15 60\nMenor: 7\nMayor: 93'],
          pista: ['Empieza suponiendo que el primero es el menor y el mayor: `int menor = n1;`.', 'Después, un `if` suelto por cada número: `if (n2 < menor) menor = n2;`.'], prueba: '',
          solucion: J`import java.util.Random;

public class MenorMayorSinArray {
    public static void main(String[] args) {
        Random r = new Random();
        int n1 = r.nextInt(101);
        int n2 = r.nextInt(101);
        int n3 = r.nextInt(101);
        int n4 = r.nextInt(101);
        int n5 = r.nextInt(101);
        System.out.println("Números: " + n1 + " " + n2 + " " + n3 + " " + n4 + " " + n5);

        // el primero hace de menor y mayor provisional
        int menor = n1;
        int mayor = n1;
        if (n2 < menor) menor = n2;
        if (n3 < menor) menor = n3;
        if (n4 < menor) menor = n4;
        if (n5 < menor) menor = n5;
        if (n2 > mayor) mayor = n2;
        if (n3 > mayor) mayor = n3;
        if (n4 > mayor) mayor = n4;
        if (n5 > mayor) mayor = n5;

        System.out.println("Menor: " + menor);
        System.out.println("Mayor: " + mayor);
    }
}` },
        { tipo: 'reto', nivel: 1, titulo: 'Tirada de dos dados', clase: SC + 'DosDados.java',
          enunciado: 'Tira dos dados (1 a 6), muestra cada uno y la suma. Si los dos son iguales, muestra «¡Dobles!»; si suman 7, «¡Siete de la suerte!».',
          ejemplos: ['Dado 1: 4\nDado 2: 4\nSuma: 8\n¡Dobles!', 'Dado 1: 2\nDado 2: 5\nSuma: 7\n¡Siete de la suerte!'],
          pista: ['`r.nextInt(6) + 1` para cada dado.', 'Dos `if` independientes: no se excluyen… aunque en este caso no pueden darse a la vez (7 es impar).'], prueba: '',
          solucion: J`import java.util.Random;

public class DosDados {
    public static void main(String[] args) {
        Random r = new Random();
        int d1 = r.nextInt(6) + 1;
        int d2 = r.nextInt(6) + 1;
        int suma = d1 + d2;
        System.out.println("Dado 1: " + d1);
        System.out.println("Dado 2: " + d2);
        System.out.println("Suma: " + suma);
        if (d1 == d2) {
            System.out.println("¡Dobles!");
        }
        if (suma == 7) {
            System.out.println("¡Siete de la suerte!");
        }
    }
}` },
      ],
    },
  ],
};
