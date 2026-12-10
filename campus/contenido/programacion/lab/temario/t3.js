// T3 · Matrices (arrays de dos dimensiones)
import { J, lineas } from '../java.js';

const SC = 'T3_Matrices/JavaLab/';

export default {
  num: 3, titulo: 'Matrices', corto: 'Matrices', color: '#b596ff', colorClaro: '#6d3fc0',
  desc: 'Arrays de dos dimensiones: recorrer con for anidado, sumar por filas y columnas, diagonales y búsqueda con flag.',
  lecciones: [
    // ------------------------------------------------------------------ 3.1
    {
      id: 'matrices', titulo: 'Qué es una matriz', esencial: true, min: 15,
      resumen: [
        'Una matriz es una tabla de valores del mismo tipo: `int[][] m = new int[3][4];` (3 filas, 4 columnas) o con llaves `{{…}, {…}}`.',
        '`m[fila][columna]`, los dos índices desde **0**.',
        '`m.length` = número de **filas**; `m[0].length` (o `m[i].length`) = número de **columnas**.',
        'Es un **array de arrays**: `m[1]` es la fila 1 entera.',
        'Filas válidas de 0 a `m.length - 1`; si te sales → `ArrayIndexOutOfBoundsException`.',
      ],
      teoria: [
        { p: 'Una **matriz** es una tabla: cada elemento se localiza con dos índices, primero la **fila** y después la **columna**, los dos empezando en 0.' },
        { code: J`int[][] cine = {
    {1, 0, 0, 1},
    {1, 1, 0, 0},
    {0, 1, 1, 1}
};                                     // 1 = butaca ocupada
System.out.println(cine.length);       // filas
System.out.println(cine[0].length);    // columnas
System.out.println(cine[2][3]);        // fila 2, columna 3
cine[1][2] = 1;                        // se ocupa otra butaca
System.out.println(cine[1][2]);`, out: '3\n4\n1\n1' },
        { widget: 'matriz', alg: 'filas', titulo: 'Explora una matriz' },
        { h: 'Por dentro: un array de arrays' },
        { p: '`cine` es un array cuyos elementos son otros arrays, uno por fila. Por eso `cine.length` cuenta filas, `cine[1]` es la fila 1 completa (un `int[]`) y `cine[1].length` sus columnas.' },
        { h: 'Crear sin valores' },
        { code: J`int[][] a = new int[3][4];   // 3 filas y 4 columnas, todo a 0
a[2][3] = 9;                  // escribe
int x = a[2][3];              // lee: x vale 9
System.out.println(x + " " + a[0][0]);`, out: '9 0' },
        { caja: 'nota', t: 'Valores por defecto, como en los arrays: `0` en int (y long, short, byte), `0.0` en double, `false` en boolean y `null` en String.' },
        { caja: 'trampa', t: 'Con 3 filas, `m[3][0]` no existe: *ArrayIndexOutOfBoundsException: Index 3 out of bounds for length 3*. Filas de 0 a `m.length - 1`; columnas de 0 a `m[i].length - 1`. Número de elementos: `m.length * m[0].length`.' },
      ],
      ejercicios: [
        { tipo: 'escribe', e: true, enunciado: '¿Qué imprime?', code: J`int[][] m = {{4, 9, 2}, {3, 5, 7}, {8, 1, 6}};
System.out.println(m[2][0] + m[1][2]);`, respuesta: '15', pista: ['Primero la fila, después la columna.', '`m[2]` es la fila `{8, 1, 6}`.'] },
        { tipo: 'test', e: true, enunciado: 'Con `int[][] t = new int[4][6];`, ¿cuánto vale `t.length`?', opciones: ['4', '6', '24', '3'], ok: 0, pista: '`length` de la matriz cuenta las filas.' },
        { tipo: 'salida', e: true, enunciado: '¿Qué imprime?', code: J`int[][] m = new int[2][3];
m[1][2] = 5;
m[0][0] = m[1][2] * 2;
System.out.println(m[0][0] + " " + m[0][1] + " " + m[1][2]);`, opciones: ['10 0 5', '10 5 5', '0 0 5', '10 null 5'], ok: 0, pista: 'Lo que no se asigna vale 0.' },
        { tipo: 'bug', e: true, enunciado: 'Compila, pero revienta al ejecutar. ¿Qué línea?', code: J`int[][] m = {{1, 2}, {3, 4}, {5, 6}};
System.out.println(m[0][1]);
System.out.println(m[2][0]);
System.out.println(m[3][1]);`, linea: 4, pista: '¿Cuántas filas tiene? ¿Cuál es la última?', explicacion: 'Hay 3 filas (0, 1 y 2). `m[3]` no existe → ArrayIndexOutOfBoundsException.' },
        { tipo: 'hueco', enunciado: 'Una sala con 5 filas de 8 butacas.', code: J`int[][] asientos = new int[▢][▢];
System.out.println("Filas: " + asientos.▢);
System.out.println("Butacas por fila: " + asientos[0].▢);`, huecos: [['5'], ['8'], ['length'], ['length']], salida: 'Filas: 5\nButacas por fila: 8',
          pista: '`new int[filas][columnas]`; y las matrices usan `length` sin paréntesis.' },
        { tipo: 'test', enunciado: '¿Cuántos elementos tiene `new int[3][5]`?', opciones: ['15', '8', '3', '5'], ok: 0, pista: 'filas × columnas' },
      ],
    },
    // ------------------------------------------------------------------ 3.2
    {
      id: 'recorrer-matriz', titulo: 'Recorrer matrices', esencial: true, min: 25, git: 'c6',
      resumen: [
        '**for anidado**: el de fuera recorre filas (`i < m.length`), el de dentro columnas (`j < m[i].length`).',
        'El de dentro da **todas** sus vueltas antes de que el de fuera avance una.',
        'Imprimir en forma de tabla: `print` dentro + `println()` al terminar cada fila.',
        'Acumulador **por fila**: se declara **entre** los dos for (vuelve a 0 en cada fila). Total: fuera de los dos.',
        'Por **columnas**: se intercambian los bucles (`j` fuera, `i` dentro); la casilla sigue siendo `m[i][j]`.',
      ],
      teoria: [
        { p: 'Para pasar por todas las casillas hace falta un bucle dentro de otro: el exterior elige la **fila** y, por cada fila, el interior recorre sus **columnas**.' },
        { code: J`int[][] m = {{6, 2, 9, 1}, {4, 8, 3, 5}, {7, 0, 2, 6}};
for (int i = 0; i < m.length; i++) {             // filas
    for (int j = 0; j < m[i].length; j++) {      // columnas de la fila i
        System.out.print(m[i][j] + "\t");
    }
    System.out.println();                        // fin de la fila
}`, out: '6\t2\t9\t1\n4\t8\t3\t5\n7\t0\t2\t6' },
        { widget: 'matriz', alg: 'filas' },
        { h: 'Sumar por filas y en total' },
        { code: J`int[][] m = {{6, 2, 9, 1}, {4, 8, 3, 5}, {7, 0, 2, 6}};
int total = 0;                            // acumulador de toda la matriz
for (int i = 0; i < m.length; i++) {
    int sumaFila = 0;                     // vuelve a 0 en cada fila
    for (int j = 0; j < m[i].length; j++) {
        sumaFila += m[i][j];
        total += m[i][j];
    }
    System.out.println("Fila " + i + ": " + sumaFila);
}
System.out.println("Total: " + total);`, out: 'Fila 0: 18\nFila 1: 20\nFila 2: 15\nTotal: 53' },
        { widget: 'matriz', alg: 'sumaFilas', titulo: 'Suma por filas paso a paso' },
        { h: 'Sumar por columnas' },
        { code: J`int[][] m = {{6, 2, 9, 1}, {4, 8, 3, 5}, {7, 0, 2, 6}};
for (int j = 0; j < m[0].length; j++) {      // ahora fuera van las columnas
    int sumaCol = 0;
    for (int i = 0; i < m.length; i++) {
        sumaCol += m[i][j];
    }
    System.out.println("Columna " + j + ": " + sumaCol);
}`, out: 'Columna 0: 17\nColumna 1: 10\nColumna 2: 14\nColumna 3: 12' },
        { caja: 'clave', t: 'La suma de todas las filas y la de todas las columnas dan lo mismo (aquí 53): es una buena forma de comprobar que lo has hecho bien.' },
        { h: 'Rellenar una matriz' },
        { code: J`Scanner sc = new Scanner(System.in);
Random r = new Random();
System.out.print("Filas: ");
int filas = sc.nextInt();
System.out.print("Columnas: ");
int cols = sc.nextInt();
int[][] t = new int[filas][cols];
for (int i = 0; i < t.length; i++) {
    for (int j = 0; j < t[i].length; j++) {
        t[i][j] = r.nextInt(10) + 1;         // entre 1 y 10 (o sc.nextInt())
    }
}` },
      ],
      ejercicios: [
        { tipo: 'salida', e: true, enunciado: 'Fíjate en qué bucle va fuera. ¿Qué imprime?', code: J`int[][] m = {{1, 2, 3}, {4, 5, 6}};
for (int j = 0; j < m[0].length; j++) {
    for (int i = 0; i < m.length; i++) {
        System.out.print(m[i][j] + " ");
    }
}`, opciones: ['1 4 2 5 3 6', '1 2 3 4 5 6', '1 4 2 5', '4 1 5 2 6 3'], ok: 0, pista: 'El de fuera es `j` (columnas): recorre la matriz columna a columna.' },
        { tipo: 'escribe', e: true, enunciado: 'Suma solo los impares. ¿Qué imprime?', code: J`int[][] m = {{3, 1}, {4, 1}, {5, 9}};
int suma = 0;
for (int i = 0; i < m.length; i++) {
    for (int j = 0; j < m[i].length; j++) {
        if (m[i][j] % 2 != 0) {
            suma += m[i][j];
        }
    }
}
System.out.println(suma);`, respuesta: '19', pista: 'Impares: 3, 1, 1, 5 y 9.' },
        { tipo: 'hueco', e: true, prof: true, enunciado: 'Rellena una matriz 3×4 con los números pares ordenados: 2, 4, 6…', code: J`int[][] m = new int[3][4];
int par = 2;
for (int i = 0; i < m.length; i++) {
    for (int j = 0; j < ▢; j++) {
        m[i][j] = ▢;
        par ▢ 2;
    }
}
System.out.println(m[2][3]);`, huecos: [['m[i].length', 'm[0].length', '4'], ['par'], ['+=']], salida: '24',
          pista: ['El for de dentro recorre las columnas de la fila i.', 'Cada casilla recibe el par actual y después el par avanza.'] },
        { tipo: 'bug', e: true, enunciado: 'Debería imprimir `Fila 0: 8` y `Fila 1: 9`, pero imprime 8 y 17. ¿Qué línea está mal colocada?', code: J`int[][] m = {{2, 5, 1}, {3, 0, 6}};
int sumaFila = 0;
for (int i = 0; i < m.length; i++) {
    for (int j = 0; j < m[i].length; j++) {
        sumaFila += m[i][j];
    }
    System.out.println("Fila " + i + ": " + sumaFila);
}`, linea: 2, pista: '¿En qué momento vuelve `sumaFila` a 0?', explicacion: 'Declarado fuera, el acumulador arrastra lo de la fila anterior. Muévelo **dentro** del for de las filas, antes del de las columnas.' },
        { tipo: 'ordenar', e: true, enunciado: 'Imprime la matriz como una tabla. **Sobra una línea.**', lineas: lineas(J`int[][] m = {{1, 2}, {3, 4}};
for (int i = 0; i < m.length; i++) {
    for (int j = 0; j < m[i].length; j++) {
        System.out.print(m[i][j] + "\t");
    }
    System.out.println();
}`), distractores: ['for (int j = 0; j < m.length; j++) {'], salida: '1\t2\n3\t4',
          pista: ['Las columnas de la fila i son `m[i].length`.', 'El `println()` va entre las dos llaves de cierre.'] },
        { tipo: 'reto', e: true, prof: true, titulo: 'Matriz de impares hacia atrás', clase: SC + 'MatrizImpares.java',
          enunciado: 'Genera una matriz cuadrada de 5×5 con los números impares del 49 al 1, ordenados de mayor a menor, y muéstrala en forma de tabla.',
          ejemplos: ['49\t47\t45\t43\t41\n39\t37\t35\t33\t31\n29\t27\t25\t23\t21\n19\t17\t15\t13\t11\n9\t7\t5\t3\t1'],
          pista: ['Un contador que empieza en 49 y baja de 2 en 2.', 'Primero rellena con un for anidado; después imprime con otro.'], prueba: '',
          solucion: J`public class MatrizImpares {
    public static void main(String[] args) {
        int[][] m = new int[5][5];
        int impar = 49;
        for (int i = 0; i < m.length; i++) {
            for (int j = 0; j < m[i].length; j++) {
                m[i][j] = impar;
                impar -= 2;
            }
        }
        for (int i = 0; i < m.length; i++) {
            for (int j = 0; j < m[i].length; j++) {
                System.out.print(m[i][j] + "\t");
            }
            System.out.println();
        }
    }
}` },
        { tipo: 'reto', e: true, prof: true, nivel: 2, titulo: '¿Cuántas veces aparece?', clase: SC + 'BuscarEnMatriz.java',
          enunciado: 'Pide las filas y columnas, crea la matriz y rellénala con aleatorios entre 1 y 10. Muéstrala. Después pide un número entre 1 y 10 (valídalo) y di **cuántas veces** aparece en la matriz.',
          ejemplos: ['Filas: 3\nColumnas: 4\n7\t2\t9\t2\n1\t10\t2\t5\n3\t8\t6\t2\nNúmero a buscar (1-10): 2\nEl 2 aparece 4 veces'],
          pista: ['Aquí hay que mirar **todas** las casillas: un contador, sin flag.', 'Valida el número con un while, como la nota.'], prueba: '3\n4\n2\n',
          solucion: J`import java.util.Random;
import java.util.Scanner;

public class BuscarEnMatriz {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Random r = new Random();
        System.out.print("Filas: ");
        int filas = sc.nextInt();
        System.out.print("Columnas: ");
        int cols = sc.nextInt();
        int[][] m = new int[filas][cols];
        for (int i = 0; i < m.length; i++) {
            for (int j = 0; j < m[i].length; j++) {
                m[i][j] = r.nextInt(10) + 1;
                System.out.print(m[i][j] + "\t");
            }
            System.out.println();
        }
        System.out.print("Número a buscar (1-10): ");
        int buscado = sc.nextInt();
        while (buscado < 1 || buscado > 10) {
            System.out.print("Tiene que estar entre 1 y 10: ");
            buscado = sc.nextInt();
        }
        int veces = 0;
        for (int i = 0; i < m.length; i++) {
            for (int j = 0; j < m[i].length; j++) {
                if (m[i][j] == buscado) {
                    veces++;
                }
            }
        }
        System.out.println("El " + buscado + " aparece " + veces + " veces");
    }
}` },
        { tipo: 'reto', prof: true, nivel: 2, titulo: 'Pares ordenados a medida', clase: SC + 'MatrizPares.java',
          enunciado: 'Pide un número de filas y de columnas y genera una matriz con los números pares ordenados de menor a mayor, empezando en 2. Muéstrala.',
          ejemplos: ['Filas: 2\nColumnas: 3\n2\t4\t6\n8\t10\t12'],
          pista: 'Igual que el ejercicio de huecos, pero con el tamaño leído por teclado.', prueba: '2\n3\n',
          solucion: J`import java.util.Scanner;

public class MatrizPares {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Filas: ");
        int filas = sc.nextInt();
        System.out.print("Columnas: ");
        int cols = sc.nextInt();
        int[][] m = new int[filas][cols];
        int par = 2;
        for (int i = 0; i < m.length; i++) {
            for (int j = 0; j < m[i].length; j++) {
                m[i][j] = par;
                par += 2;
                System.out.print(m[i][j] + "\t");
            }
            System.out.println();
        }
    }
}` },
      ],
    },
    // ------------------------------------------------------------------ 3.3
    {
      id: 'diagonales', titulo: 'Diagonales, borde y búsqueda', esencial: true, min: 25, git: 'c7',
      resumen: [
        'Solo en matrices **cuadradas**. Diagonal principal: `m[i][i]` (i == j). Secundaria: `m[i][m.length - 1 - i]` (i + j == n − 1).',
        'Para las diagonales basta **un solo bucle**: los dos índices dependen de `i`.',
        'Borde: `i == 0 || i == m.length - 1 || j == 0 || j == m[i].length - 1`.',
        'Buscar con flag: `&& !encontrado` en la condición de **los dos** for, y guardar fila y columna.',
        'Después de los bucles, el flag dice si lo encontraste.',
      ],
      teoria: [
        { h: 'Diagonales con un solo bucle' },
        { code: J`int[][] c = {{5, 1, 8},
             {2, 9, 4},
             {6, 3, 7}};
int principal = 0, secundaria = 0;
for (int i = 0; i < c.length; i++) {
    principal  += c[i][i];
    secundaria += c[i][c.length - 1 - i];
}
System.out.println("Principal: " + principal + " · Secundaria: " + secundaria);`, out: 'Principal: 21 · Secundaria: 23' },
        { ul: ['**Principal**: fila y columna iguales, `i == j` → 5, 9, 7.', '**Secundaria**: `i + j == n - 1` → 8, 9, 6.', 'En una matriz de lado impar, la casilla central está en las dos.'] },
        { widget: 'matriz', alg: 'diagP', titulo: 'Diagonales y borde' },
        { h: 'El borde' },
        { code: J`int[][] m = {{1, 2, 3, 4}, {5, 6, 7, 8}, {9, 10, 11, 12}};
int borde = 0;
for (int i = 0; i < m.length; i++) {
    for (int j = 0; j < m[i].length; j++) {
        if (i == 0 || i == m.length - 1 || j == 0 || j == m[i].length - 1) {
            borde += m[i][j];
        }
    }
}
System.out.println("Borde: " + borde);`, out: 'Borde: 65' },
        { h: 'Buscar un valor con flag' },
        { p: 'Al encontrarlo, el flag pasa a `true`. Como **los dos** bucles lo consultan en su condición, terminan los dos y no se miran más casillas.' },
        { code: J`int[][] m = {{6, 2, 9, 1}, {4, 8, 3, 5}, {7, 0, 2, 6}};
int buscado = 3;
boolean encontrado = false;          // flag
int fila = -1, col = -1;
for (int i = 0; i < m.length && !encontrado; i++) {
    for (int j = 0; j < m[i].length && !encontrado; j++) {
        if (m[i][j] == buscado) {
            encontrado = true;
            fila = i;
            col = j;
        }
    }
}
if (encontrado) {
    System.out.println("Está en [" + fila + "][" + col + "]");
} else {
    System.out.println("No está");
}`, out: 'Está en [1][2]' },
        { widget: 'matriz', alg: 'buscar', titulo: 'Búsqueda con flag paso a paso' },
        { caja: 'trampa', t: 'Un `break` dentro de dos bucles solo sale del **de dentro**: el de fuera sigue con la fila siguiente. Por eso con matrices se usa el flag en las dos condiciones.' },
      ],
      ejercicios: [
        { tipo: 'escribe', e: true, enunciado: '¿Qué imprime?', code: J`int[][] m = {{2, 0, 1}, {4, 3, 6}, {5, 8, 7}};
int s = 0;
for (int i = 0; i < m.length; i++) {
    s += m[i][m.length - 1 - i];
}
System.out.println(s);`, respuesta: '9', pista: ['Es la diagonal **secundaria**: de arriba a la derecha hacia abajo a la izquierda.', 'i = 0 → columna 2; i = 1 → columna 1; i = 2 → columna 0.'] },
        { tipo: 'test', e: true, enunciado: 'En una matriz n × n, ¿qué condición cumplen las casillas de la diagonal **secundaria**?', opciones: ['`i + j == n - 1`', '`i == j`', '`i + j == n`', '`j == n - i`'], ok: 0, pista: 'Prueba con n = 3: las casillas son [0][2], [1][1] y [2][0].' },
        { tipo: 'hueco', e: true, prof: true, enunciado: 'Búsqueda con flag: que los dos bucles paren al encontrarlo.', code: J`int[][] m = {{3, 8}, {5, 1}};
int buscado = 5;
boolean encontrado = false;
int fila = -1, col = -1;
for (int i = 0; i < m.length ▢ !encontrado; i++) {
    for (int j = 0; j < m[i].length && ▢; j++) {
        if (m[i][j] == buscado) {
            encontrado = ▢;
            fila = i;
            col = j;
        }
    }
}
System.out.println("En [" + fila + "][" + col + "]");`, huecos: [['&&'], ['!encontrado'], ['true']], salida: 'En [1][0]',
          pista: ['Las dos condiciones tienen la misma forma.', 'Cuando lo encuentra, el flag se enciende.'] },
        { tipo: 'salida', e: true, nivel: 2, enunciado: '¿Qué imprime?', code: J`int[][] m = {{1, 1, 1, 1}, {1, 4, 5, 1}, {1, 1, 1, 1}};
int borde = 0, interior = 0;
for (int i = 0; i < m.length; i++) {
    for (int j = 0; j < m[i].length; j++) {
        if (i == 0 || i == m.length - 1 || j == 0 || j == m[i].length - 1) {
            borde += m[i][j];
        } else {
            interior += m[i][j];
        }
    }
}
System.out.println(borde + " " + interior);`, opciones: ['10 9', '9 10', '12 9', '14 5'], ok: 0, pista: ['3 × 4 = 12 casillas. ¿Cuántas son interiores?', 'Las interiores son el 4 y el 5.'] },
        { tipo: 'bug', e: true, nivel: 2, enunciado: 'Debe mostrar **solo la primera** posición del buscado, pero si se repite en otra fila la muestra otra vez. ¿Qué línea hay que cambiar?', code: J`boolean encontrado = false;
for (int i = 0; i < m.length; i++) {
    for (int j = 0; j < m[i].length; j++) {
        if (m[i][j] == buscado) {
            encontrado = true;
            System.out.println("En [" + i + "][" + j + "]");
            break;
        }
    }
}`, linea: 2, pista: 'El `break` saca del for de las columnas… ¿y el de las filas?', explicacion: 'El bucle de las filas no mira el flag. Cambia la línea 2 por `for (int i = 0; i < m.length && !encontrado; i++)`.' },
        { tipo: 'reto', e: true, nivel: 2, titulo: 'Primera butaca libre', clase: SC + 'ButacaLibre.java',
          enunciado: 'Una sala de cine es una matriz de 0 (libre) y 1 (ocupada). Usa una matriz fija de 4 filas y 5 butacas. Busca con un **flag** la primera butaca libre recorriendo por filas y muestra «Fila X, butaca Y» (contando desde 1 para el público). Si no hay ninguna, «Sala completa».',
          ejemplos: ['Primera libre: fila 2, butaca 3'],
          pista: ['El flag en los dos for: `&& !libre`.', 'Para el público suma 1 a los índices: `(fila + 1)`.'], prueba: '',
          solucion: J`public class ButacaLibre {
    public static void main(String[] args) {
        int[][] sala = {
            {1, 1, 1, 1, 1},
            {1, 1, 0, 1, 0},
            {0, 0, 1, 1, 1},
            {1, 0, 0, 0, 0}
        };
        boolean libre = false;
        int fila = -1, butaca = -1;
        for (int i = 0; i < sala.length && !libre; i++) {
            for (int j = 0; j < sala[i].length && !libre; j++) {
                if (sala[i][j] == 0) {
                    libre = true;
                    fila = i;
                    butaca = j;
                }
            }
        }
        if (libre) {
            System.out.println("Primera libre: fila " + (fila + 1) + ", butaca " + (butaca + 1));
        } else {
            System.out.println("Sala completa");
        }
    }
}` },
        { tipo: 'reto', nivel: 3, titulo: '¿Es simétrica?', clase: SC + 'Simetrica.java',
          enunciado: 'Pide el tamaño n y lee una matriz n × n por teclado. Indica si es **simétrica**: `m[i][j] == m[j][i]` en todas las casillas. Usa un flag que se apague en cuanto encuentres una pareja distinta.',
          ejemplos: ['Tamaño: 3\n1 2 3\n2 5 4\n3 4 9\nEs simétrica', 'Tamaño: 2\n1 2\n3 1\nNo es simétrica'],
          pista: ['El flag empieza en **true** (simétrica hasta que se demuestre lo contrario).', 'Basta mirar las casillas por encima de la diagonal: `j` empieza en `i + 1`.'], prueba: '3\n1 2 3\n2 5 4\n3 4 9\n',
          solucion: J`import java.util.Scanner;

public class Simetrica {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Tamaño: ");
        int n = sc.nextInt();
        int[][] m = new int[n][n];
        for (int i = 0; i < n; i++) {
            for (int j = 0; j < n; j++) {
                m[i][j] = sc.nextInt();
            }
        }
        boolean simetrica = true;
        for (int i = 0; i < n && simetrica; i++) {
            for (int j = i + 1; j < n && simetrica; j++) {
                if (m[i][j] != m[j][i]) {
                    simetrica = false;
                }
            }
        }
        if (simetrica) {
            System.out.println("Es simétrica");
        } else {
            System.out.println("No es simétrica");
        }
    }
}` },
      ],
    },
    // ------------------------------------------------------------------ 3.4
    {
      id: 'errores-matriz', titulo: 'Errores típicos con matrices', esencial: false, min: 10,
      resumen: [
        'Columnas con `m.length` → recorres tantas columnas como filas. Usa `m[i].length`.',
        'Acumulador de fila declarado fuera del for exterior → no vuelve a 0.',
        '`<=` en la condición → te sales de la matriz.',
        'El mismo contador `i` en los dos for → no compila (*variable i is already defined*).',
      ],
      teoria: [
        { tabla: [['Error', 'Mal', 'Bien'], ['Columnas contadas con las filas', '`j < m.length`', '`j < m[i].length`'], ['Acumulador fuera', '`int sumaFila = 0;` antes de los for', 'dentro del for de las filas'],
          ['Pasarse con <=', '`i <= m.length`', '`i < m.length`'], ['Mismo contador', '`for (int i…) for (int i…)`', '`i` para filas, `j` para columnas']] },
        { code: J`int[][] m = {{1, 2, 3, 4}, {5, 6, 7, 8}};
int malo = 0, bueno = 0;
for (int i = 0; i < m.length; i++) {
    for (int j = 0; j < m.length; j++) {        // ✗ m.length son las FILAS (2)
        malo += m[i][j];
    }
    for (int j = 0; j < m[i].length; j++) {     // ✓ columnas de la fila i (4)
        bueno += m[i][j];
    }
}
System.out.println(malo + " frente a " + bueno);`, out: '14 frente a 36' },
        { caja: 'truco', t: 'Antes de dar un ejercicio por bueno, haz la **traza** a mano con una matriz pequeña que no sea cuadrada (2 × 3, por ejemplo): así salen a la luz los errores de filas y columnas.' },
      ],
      ejercicios: [
        { tipo: 'bug', enunciado: 'Da 14 en vez de 36. ¿Qué línea falla?', code: J`int[][] m = {{1, 2, 3, 4}, {5, 6, 7, 8}};
int suma = 0;
for (int i = 0; i < m.length; i++) {
    for (int j = 0; j < m.length; j++) {
        suma += m[i][j];
    }
}
System.out.println(suma);`, linea: 4, pista: '¿Cuántas columnas recorre el for de dentro?', explicacion: '`m.length` vale 2 (filas): solo se suman las columnas 0 y 1. Debe ser `j < m[i].length`.' },
        { tipo: 'test', enunciado: '¿Qué pasa con `for (int i = 0; i < 3; i++) { for (int i = 0; i < 4; i++) { … } }`?', opciones: ['No compila: la variable i ya está definida', 'Funciona igual que con i y j', 'Recorre solo la diagonal', 'Es un bucle infinito'], ok: 0, pista: 'La `i` del primer for sigue existiendo dentro del segundo.' },
        { tipo: 'salida', enunciado: '¿Qué pasa al ejecutarlo?', code: J`int[][] m = {{1, 2}, {3, 4}};
for (int i = 0; i <= m.length; i++) {
    System.out.println(m[i][0]);
}`, opciones: ['1\n3\n💥 ArrayIndexOutOfBoundsException', '1\n3', '1\n2\n3\n4', 'No compila'], ok: 0, pista: 'Con `<=`, ¿qué valor toma `i` en la última vuelta?' },
        { tipo: 'escribe', enunciado: 'El acumulador está fuera. ¿Qué imprime?', code: J`int[][] m = {{1, 2}, {3, 4}, {5, 6}};
int sumaFila = 0;
for (int i = 0; i < m.length; i++) {
    for (int j = 0; j < m[i].length; j++) {
        sumaFila += m[i][j];
    }
    System.out.print(sumaFila + " ");
}`, respuesta: '3 10 21', pista: 'No vuelve a 0: cada fila suma encima de lo anterior.' },
      ],
    },
  ],
};
