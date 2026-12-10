// T4 · Clase String, tratamiento y métodos
import { J, lineas } from '../java.js';

const SC = 'T4_ClaseString/JavaLab/';

export default {
  num: 4, titulo: 'La clase String', corto: 'String', color: '#e8ad4a', colorClaro: '#9a5d00',
  desc: 'Texto como fila de casillas: buscar, comparar, cortar, transformar, dividir y convertir.',
  lecciones: [
    // ------------------------------------------------------------------ 4.1
    {
      id: 'string', titulo: 'Qué es un String', esencial: true, min: 20,
      resumen: [
        'Un String es un **objeto** (mayúscula, comillas dobles) con métodos: `variable.metodo(argumentos)`.',
        'Es una fila de casillas desde la **0**: `length()` cuenta los caracteres (espacios incluidos) y la última es `length() - 1`.',
        '`charAt(i)` devuelve un **char** (comillas simples).',
        '**Inmutable**: los métodos devuelven un String nuevo. Si no lo guardas (`s = s.toUpperCase();`), se pierde.',
        '`char + 1` suma (un char es un número); `String + 1` concatena.',
      ],
      teoria: [
        { p: 'Un **String** es un trozo de texto. No es un primitivo: es un objeto de la clase `String`, y por eso tiene **métodos** que se llaman con un punto.' },
        { code: J`String s = "Java DAM";
System.out.println(s.length());                 // los espacios también cuentan
System.out.println(s.charAt(0));                // primera
System.out.println(s.charAt(s.length() - 1));   // última`, out: '8\nJ\nM' },
        { widget: 'string', titulo: 'Explorador de String' },
        { h: 'char y String no son lo mismo' },
        { tabla: [['', 'char', 'String'], ['Comillas', '`\'H\'`', '`"H"` o `"Hola"`'], ['Contenido', 'Exactamente 1 carácter', '0, 1 o muchos'], ['¿Tiene métodos?', 'No', 'Sí: `length()`, `charAt()`…'], ['Se compara con', '`==`', '`.equals()`']] },
        { code: J`char letra = 'J';
String palabra = "J";
System.out.println(letra + 1);     // un char es un número (su código)
System.out.println(palabra + 1);   // un String concatena`, out: '75\nJ1' },
        { h: 'Los Strings son inmutables' },
        { code: J`String s = "examen";
s.toUpperCase();                   // ✗ crea "EXAMEN"… y se pierde
System.out.println(s);
s = s.toUpperCase();               // ✓ guardamos el resultado
System.out.println(s);`, out: 'examen\nEXAMEN' },
        { caja: 'clave', t: 'Ningún método cambia el String original: `toUpperCase()`, `trim()`, `replace()`, `substring()`… **devuelven uno nuevo**. Guárdalo en una variable o úsalo directamente.' },
        { tabla: [['Método', 'Qué hace', 'Ejemplo', 'Devuelve'], ['`length()`', 'Número de caracteres', '`"Java".length()`', '`4`'], ['`charAt(i)`', 'Carácter de la posición i', '`"Java".charAt(1)`', '`\'a\'`'], ['`isEmpty()`', '¿Ningún carácter?', '`"".isEmpty()`', '`true`'], ['`isBlank()`', '¿Vacío o solo espacios?', '`"   ".isBlank()`', '`true`']] },
        { caja: 'trampa', t: '`s.charAt(s.length())` se sale: con 4 caracteres las posiciones van de 0 a 3 → *StringIndexOutOfBoundsException: Index 4 out of bounds for length 4*.' },
        { completo: true, caja: 'nota', t: '**NullPointerException**: si una variable String vale `null` (no apunta a ningún texto) y llamas a un método (`nombre.length()`), el programa revienta. Pasa, por ejemplo, con las casillas de un `String[]` recién creado con `new`.' },
      ],
      ejercicios: [
        { tipo: 'escribe', e: true, enunciado: '¿Qué imprime?', code: J`String s = "Programar";
System.out.println(s.length() + " " + s.charAt(3));`, respuesta: '9 g', pista: ['Cuenta las letras.', 'Posiciones: P=0, r=1, o=2…'] },
        { tipo: 'salida', e: true, enunciado: '¿Qué imprime?', code: J`String nombre = "lucía";
nombre.toUpperCase();
System.out.println(nombre);
nombre = nombre.toUpperCase();
System.out.println(nombre);`, opciones: ['lucía\nLUCÍA', 'LUCÍA\nLUCÍA', 'lucía\nlucía', 'LUCÍA\nlucía'], ok: 0, pista: 'La segunda línea no guarda el resultado.' },
        { tipo: 'escribe', e: true, nivel: 2, enunciado: 'Cuidado: es un char. ¿Qué imprime?', code: J`char c = 'A';
System.out.println(c + 2);`, respuesta: '67', pista: ['Un char es un número: el código de la letra.', 'El código de la \'A\' es 65.'], explicacion: '`char + int` es una suma numérica: 65 + 2 = 67. Para ver la letra haría falta convertirlo: `(char) (c + 2)` → C.' },
        { tipo: 'bug', e: true, enunciado: 'Revienta al ejecutar. ¿En qué línea?', code: J`String palabra = "examen";
char primera = palabra.charAt(0);
char ultima = palabra.charAt(palabra.length());
System.out.println(primera + " " + ultima);`, linea: 3, pista: '¿Cuál es la última posición válida?', explicacion: 'La última posición es `length() - 1`. `charAt(6)` en un texto de 6 letras → StringIndexOutOfBoundsException.' },
        { tipo: 'salida', enunciado: '¿Qué aparece en la consola?', code: J`System.out.println("Ruta: C:\\java\\" + "src");`, opciones: ['Ruta: C:\\java\\src', 'Ruta: C:\\\\java\\\\src', 'Ruta: C:javasrc', 'No compila'], ok: 0, pista: '`\\\\` dentro de un texto es **una** barra.' },
        { tipo: 'test', enunciado: '¿Qué devuelve `"   ".isEmpty()`?', opciones: ['`false`', '`true`', '`3`', 'Lanza una excepción'], ok: 0, pista: 'Los espacios son caracteres. `isBlank()` sí daría true.' },
        { tipo: 'reto', e: true, prof: true, titulo: 'Datos de una palabra', clase: SC + 'DatosPalabra.java',
          enunciado: 'Pide una palabra y muestra, cada dato en una línea: su longitud, su primera letra y su última letra. Si no se escribe nada, muestra «No has escrito nada».',
          ejemplos: ['Palabra: teclado\n7\nt\no', 'Palabra: Eva\n3\nE\na'],
          pista: ['`length()`, `charAt(0)` y `charAt(length() - 1)`.', 'Comprueba `isEmpty()` antes de usar charAt: con un texto vacío, `charAt(0)` revienta.'], prueba: 'teclado\n',
          solucion: J`import java.util.Scanner;

public class DatosPalabra {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Palabra: ");
        String palabra = sc.nextLine();
        if (palabra.isEmpty()) {
            System.out.println("No has escrito nada");
        } else {
            System.out.println(palabra.length());
            System.out.println(palabra.charAt(0));
            System.out.println(palabra.charAt(palabra.length() - 1));
        }
    }
}` },
      ],
    },
    // ------------------------------------------------------------------ 4.2
    {
      id: 'buscar', titulo: 'Buscar y recorrer un String', esencial: true, min: 20,
      resumen: [
        '`indexOf(t)` → posición de la **primera** aparición o **-1** si no está. `lastIndexOf(t)` → la última.',
        '`indexOf(t, desde)` empieza a buscar en esa posición.',
        '`contains(t)`, `startsWith(t)` y `endsWith(t)` devuelven `boolean` y distinguen mayúsculas.',
        'Recorrer: `for (int i = 0; i < s.length(); i++)` con `char c = s.charAt(i);`.',
        'Truco de las vocales: `"aeiouAEIOU".indexOf(c) != -1`. Los char se comparan con `==`: `c == \'a\'`.',
      ],
      teoria: [
        { tabla: [['Método', 'Qué hace', 'Ejemplo', 'Devuelve'], ['`indexOf(t)`', 'Primera aparición (o -1)', '`"cocodrilo".indexOf("o")`', '`1`'], ['`indexOf(t, desde)`', 'Igual, empezando en «desde»', '`"cocodrilo".indexOf("co", 1)`', '`2`'],
          ['`lastIndexOf(t)`', 'Última aparición', '`"cocodrilo".lastIndexOf("o")`', '`8`'], ['`contains(t)`', '¿Está dentro?', '`"cocodrilo".contains("dri")`', '`true`'], ['`startsWith(t)`', '¿Empieza por…?', '`"cocodrilo".startsWith("coco")`', '`true`'], ['`endsWith(t)`', '¿Termina en…?', '`"cocodrilo".endsWith("lo")`', '`true`']] },
        { code: J`String frase = "aprendo java en el liceo";
System.out.println(frase.indexOf("java"));
System.out.println(frase.indexOf("python"));
System.out.println(frase.lastIndexOf("e"));
System.out.println(frase.contains("liceo"));
System.out.println(frase.startsWith("apr"));
System.out.println(frase.endsWith("Liceo"));`, out: '8\n-1\n22\ntrue\ntrue\nfalse' },
        { h: 'Recorrer un String carácter a carácter' },
        { code: J`String frase = "Me encanta Java";
int vocales = 0;                                  // contador
for (int i = 0; i < frase.length(); i++) {
    char c = frase.charAt(i);
    if ("aeiouAEIOU".indexOf(c) != -1) {          // ¿está c entre las vocales?
        vocales++;
    }
}
System.out.println("Vocales: " + vocales);`, out: 'Vocales: 6' },
        { widget: 'cadena' },
        { caja: 'clave', t: 'Un `char` es primitivo: se compara con `==` (`c == \'a\'`). Un `String` es un objeto: con `.equals()`. Y `\'á\'` con tilde **no** es igual que `\'a\'`.' },
      ],
      ejercicios: [
        { tipo: 'escribe', e: true, enunciado: '¿Qué imprime?', code: J`String s = "desarrollo";
System.out.println(s.indexOf("r") + " " + s.lastIndexOf("o") + " " + s.indexOf("z"));`, respuesta: '4 9 -1', pista: ['Numera las letras desde 0: d0 e1 s2 a3 r4…', 'Si no está, indexOf devuelve -1.'] },
        { tipo: 'salida', e: true, enunciado: '¿Qué imprime?', code: J`String frase = "aprendo java en dam";
System.out.println(frase.contains("Java"));
System.out.println(frase.startsWith("apr"));
System.out.println(frase.indexOf("java"));`, opciones: ['false\ntrue\n8', 'true\ntrue\n8', 'false\ntrue\n9', 'true\nfalse\n8'], ok: 0, pista: ['¿«Java» con mayúscula está en la frase?', '«aprendo» ocupa las posiciones 0 a 6 y el espacio la 7.'] },
        { tipo: 'hueco', e: true, prof: true, enunciado: '¿Está la palabra en la frase? Si está, di en qué posición empieza.', code: J`String frase = "el examen es el miércoles";
String palabra = "examen";
if (frase.▢(palabra)) {
    System.out.println("Sí, empieza en la posición " + frase.▢(palabra));
} else {
    System.out.println("No está");
}`, huecos: [['contains'], ['indexOf']], salida: 'Sí, empieza en la posición 3', pista: 'Uno devuelve boolean y el otro la posición.' },
        { tipo: 'ordenar', e: true, enunciado: 'Cuenta cuántas «a» tiene el texto. **Sobra una línea.**', lineas: lineas(J`String texto = "banana split";
int contador = 0;
for (int i = 0; i < texto.length(); i++) {
    if (texto.charAt(i) == 'a') {
        contador++;
    }
}
System.out.println("Hay " + contador + " aes");`), distractores: ['if (texto.charAt(i).equals("a")) {'], salida: 'Hay 3 aes',
          pista: ['`charAt` devuelve un char: se compara con `==` y comillas simples.', 'Un char no tiene métodos, así que `.equals` no compila.'] },
        { tipo: 'escribe', enunciado: '¿Qué imprime?', code: J`System.out.println("cocodrilo".indexOf("o", 4));`, respuesta: '8', pista: 'Empieza a buscar en la posición 4 (la «d»).' },
        { tipo: 'reto', e: true, nivel: 2, titulo: 'Vocales, consonantes y espacios', clase: SC + 'ContarLetras.java',
          enunciado: 'Pide una frase y cuenta cuántas vocales, consonantes y espacios tiene. Lo que no sea letra ni espacio (números, signos) no cuenta. Las vocales con tilde son vocales.',
          ejemplos: ['Frase: Hola Mundo 2026\nVocales: 4\nConsonantes: 5\nEspacios: 2'],
          pista: ['Pasa la frase a minúsculas: así solo comparas con minúsculas.', 'Vocal: `"aeiouáéíóú".indexOf(c) != -1`.', 'Consonante: `(c >= \'a\' && c <= \'z\') || c == \'ñ\'` y que no sea vocal (va en un else if).'], prueba: 'Hola Mundo 2026\n',
          solucion: J`import java.util.Scanner;

public class ContarLetras {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Frase: ");
        String frase = sc.nextLine().toLowerCase();
        int vocales = 0, consonantes = 0, espacios = 0;
        for (int i = 0; i < frase.length(); i++) {
            char c = frase.charAt(i);
            if ("aeiouáéíóú".indexOf(c) != -1) {
                vocales++;
            } else if ((c >= 'a' && c <= 'z') || c == 'ñ') {
                consonantes++;
            } else if (c == ' ') {
                espacios++;
            }
        }
        System.out.println("Vocales: " + vocales);
        System.out.println("Consonantes: " + consonantes);
        System.out.println("Espacios: " + espacios);
    }
}` },
        { tipo: 'reto', nivel: 3, titulo: '¿Cuántas veces aparece?', clase: SC + 'ContarApariciones.java',
          enunciado: 'Pide un texto y una palabra y cuenta cuántas veces aparece la palabra en el texto usando `indexOf(t, desde)` en un bucle.',
          ejemplos: ['Texto: el perro y el gato y el loro\nPalabra: el\nAparece 3 veces'],
          pista: ['Busca la primera con `indexOf(palabra)`.', 'Mientras no sea -1: cuenta y busca la siguiente desde `pos + 1`.'], prueba: 'el perro y el gato y el loro\nel\n',
          solucion: J`import java.util.Scanner;

public class ContarApariciones {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Texto: ");
        String texto = sc.nextLine();
        System.out.print("Palabra: ");
        String palabra = sc.nextLine();
        int veces = 0;
        int pos = texto.indexOf(palabra);
        while (pos != -1) {
            veces++;
            pos = texto.indexOf(palabra, pos + 1);   // sigue buscando después
        }
        System.out.println("Aparece " + veces + " veces");
    }
}` },
      ],
    },
    // ------------------------------------------------------------------ 4.3
    {
      id: 'comparar', titulo: 'Comparar Strings', esencial: true, min: 15, git: 'c8',
      resumen: [
        'Para comparar **texto**: `a.equals(b)`; sin mirar mayúsculas: `a.equalsIgnoreCase(b)`.',
        '`==` pregunta si son **el mismo objeto**. Con literales a veces «funciona»; con lo leído por Scanner, falla.',
        '`a.compareTo(b)`: **0** si son iguales, **negativo** si `a` va antes en el diccionario, **positivo** si va después.',
        'En compareTo las MAYÚSCULAS van antes que las minúsculas: `"Zeta"` va antes que `"ana"`.',
      ],
      teoria: [
        { tabla: [['Operación', 'Pregunta que responde'], ['`a == b`', '¿Son el **mismo objeto** (la misma dirección de memoria)?'], ['`a.equals(b)`', '¿Tienen el **mismo texto**? Casi siempre es lo que quieres.'], ['`a.equalsIgnoreCase(b)`', '¿Mismo texto sin mirar mayúsculas?']] },
        { code: J`String a = "hola";
String b = new String("hola");     // objeto nuevo, mismo texto
System.out.println(a == b);
System.out.println(a.equals(b));
String c = "HOLA";
System.out.println(a.equals(c));
System.out.println(a.equalsIgnoreCase(c));`, out: 'false\ntrue\nfalse\ntrue' },
        { caja: 'trampa', t: 'Java reutiliza los literales iguales, así que `"si" == "si"` da true y parece que funciona. Pero el texto que llega por **Scanner** es un objeto nuevo: `respuesta == "si"` da **false** aunque el usuario haya escrito «si». Siempre `.equals()`.' },
        { h: 'Orden alfabético: compareTo' },
        { code: J`System.out.println("eva".compareTo("juan"));     // negativo: eva va antes
System.out.println("pera".compareTo("pera"));    // 0: iguales
System.out.println("b".compareTo("a"));          // positivo: va después
System.out.println("Zeta".compareTo("ana") < 0); // ¡las mayúsculas van antes!`, out: '-5\n0\n1\ntrue' },
        { widget: 'string', titulo: 'Prueba equals y compareTo (elige el método)' },
        { completo: true, caja: 'truco', t: 'Para ordenar sin que influyan las mayúsculas, compara las versiones en minúsculas: `a.toLowerCase().compareTo(b.toLowerCase())`.' },
      ],
      ejercicios: [
        { tipo: 'salida', e: true, enunciado: '¿Qué imprime?', code: J`String a = "Java";
String b = "java";
System.out.println(a.equals(b));
System.out.println(a.equalsIgnoreCase(b));
System.out.println(a.compareTo(b) < 0);`, opciones: ['false\ntrue\ntrue', 'true\ntrue\nfalse', 'false\ntrue\nfalse', 'false\nfalse\ntrue'], ok: 0, pista: ['equals distingue mayúsculas.', 'En compareTo, las mayúsculas van antes.'] },
        { tipo: 'salida', e: true, enunciado: '¿Qué imprime?', code: J`String a = "hola";
String b = new String("hola");
System.out.println(a == b);
System.out.println(a.equals(b));`, opciones: ['false\ntrue', 'true\ntrue', 'true\nfalse', 'false\nfalse'], ok: 0, pista: '`new` crea siempre un objeto nuevo.' },
        { tipo: 'hueco', e: true, prof: true, enunciado: 'La clave es «Java»: «Exacta» si coincide del todo, «Casi» si solo cambian mayúsculas, «Incorrecta» si no.', code: J`String clave = "Java";
String intento = "JAVA";
if (intento.▢(clave)) {
    System.out.println("Exacta");
} else if (intento.▢(clave)) {
    System.out.println("Casi");
} else {
    System.out.println("Incorrecta");
}`, huecos: [['equals'], ['equalsIgnoreCase']], salida: 'Casi', pista: 'Primero la comparación estricta; si falla, la que ignora mayúsculas.' },
        { tipo: 'test', e: true, enunciado: '`"ana".compareTo("luis")` devuelve…', opciones: ['un número negativo', 'un número positivo', '0', '`false`'], ok: 0, pista: '«ana» va antes que «luis» en el diccionario.' },
        { tipo: 'escribe', nivel: 2, enunciado: '¿Qué imprime?', code: J`System.out.println("b".compareTo("a") + "abc".compareTo("abd"));`, respuesta: '0', pista: ['compareTo devuelve números: aquí se suman.', 'b − a = 1; en «abc»/«abd» la primera diferencia es c − d.'] },
        { tipo: 'reto', e: true, prof: true, nivel: 2, titulo: 'Login con 3 intentos', clase: SC + 'Login.java',
          enunciado: 'El usuario es «admin» (sin distinguir mayúsculas) y la contraseña «Java2026» (exacta). Pide usuario y contraseña como máximo 3 veces. Si acierta, «Bienvenido»; si agota los intentos, «Cuenta bloqueada». Tras cada fallo, di cuántos intentos quedan.',
          ejemplos: ['Usuario: Admin\nContraseña: java2026\nDatos incorrectos (2 intentos restantes)\nUsuario: ADMIN\nContraseña: Java2026\nBienvenido'],
          pista: ['`equalsIgnoreCase` para el usuario y `equals` para la contraseña.', 'Flag + contador: `while (!dentro && intentos < 3)`.'], prueba: 'Admin\njava2026\nADMIN\nJava2026\n',
          solucion: J`import java.util.Scanner;

public class Login {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        boolean dentro = false;
        int intentos = 0;
        while (!dentro && intentos < 3) {
            System.out.print("Usuario: ");
            String usuario = sc.nextLine().trim();
            System.out.print("Contraseña: ");
            String clave = sc.nextLine();
            intentos++;
            if (usuario.equalsIgnoreCase("admin") && clave.equals("Java2026")) {
                dentro = true;
            } else {
                System.out.println("Datos incorrectos (" + (3 - intentos) + " intentos restantes)");
            }
        }
        if (dentro) {
            System.out.println("Bienvenido");
        } else {
            System.out.println("Cuenta bloqueada");
        }
    }
}` },
        { tipo: 'reto', titulo: 'Dos palabras en orden alfabético', clase: SC + 'OrdenAlfabetico.java',
          enunciado: 'Pide dos palabras y muéstralas en orden alfabético sin que influyan las mayúsculas. Si son iguales (sin mirar mayúsculas), dilo.',
          ejemplos: ['Primera: pera\nSegunda: Manzana\nManzana\npera'],
          pista: 'Compara `a.toLowerCase().compareTo(b.toLowerCase())`: si es negativo, `a` va primero.', prueba: 'pera\nManzana\n',
          solucion: J`import java.util.Scanner;

public class OrdenAlfabetico {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Primera: ");
        String a = sc.nextLine();
        System.out.print("Segunda: ");
        String b = sc.nextLine();
        int cmp = a.toLowerCase().compareTo(b.toLowerCase());
        if (cmp == 0) {
            System.out.println("Son la misma palabra");
        } else if (cmp < 0) {
            System.out.println(a);
            System.out.println(b);
        } else {
            System.out.println(b);
            System.out.println(a);
        }
    }
}` },
      ],
    },
    // ------------------------------------------------------------------ 4.4
    {
      id: 'substring', titulo: 'Cortar y transformar', esencial: true, min: 20,
      resumen: [
        '`substring(a)`: desde `a` hasta el final. `substring(a, b)`: desde `a` hasta `b - 1` (la `b` **no** entra). Longitud del trozo: `b - a`.',
        'Con indexOf: `correo.substring(0, correo.indexOf("@"))` es lo de antes de la @.',
        '`trim()` quita espacios del principio y del final (no los de en medio).',
        '`toUpperCase()`, `toLowerCase()`, `replace(a, b)` (cambia **todas**) y `repeat(n)`.',
        'Límites válidos: `0 <= a <= b <= length()`; si no → StringIndexOutOfBoundsException.',
      ],
      teoria: [
        { tabla: [['Método', 'Ejemplo', 'Devuelve'], ['`substring(a)`', '`"programador".substring(7)`', '`"ador"`'], ['`substring(a, b)`', '`"programador".substring(0, 4)`', '`"prog"`'], ['`toUpperCase()`', '`"dam".toUpperCase()`', '`"DAM"`'],
          ['`trim()`', '`"  dam  ".trim()`', '`"dam"`'], ['`replace(a, b)`', '`"a-b-c".replace("-", "/")`', '`"a/b/c"`'], ['`repeat(n)`', '`"=".repeat(5)`', '`"====="`']] },
        { caja: 'clave', t: 'En `substring(inicio, fin)` el **fin no se incluye**: `"programador".substring(3, 7)` toma las posiciones 3, 4, 5 y 6 → `"gram"` (4 letras = 7 − 3).' },
        { h: 'Separar con indexOf + substring' },
        { code: J`String correo = "lucia.martin@liceo.es";
int arroba = correo.indexOf("@");
String usuario = correo.substring(0, arroba);       // hasta la @ (sin incluirla)
String dominio = correo.substring(arroba + 1);      // desde después de la @
System.out.println(usuario + " | " + dominio);`, out: 'lucia.martin | liceo.es' },
        { h: 'Transformar' },
        { code: J`String s = "  Base de Datos  ";
String limpio = s.trim();
System.out.println("[" + limpio + "]");
System.out.println(limpio.toUpperCase());
System.out.println(limpio.replace(" ", "_"));
System.out.println("-".repeat(limpio.length()));

String nombre = "pEDRO";
String bonito = nombre.substring(0, 1).toUpperCase() + nombre.substring(1).toLowerCase();
System.out.println(bonito);`, out: '[Base de Datos]\nBASE DE DATOS\nBase_de_Datos\n-------------\nPedro' },
        { widget: 'string', titulo: 'Prueba substring, trim, replace… (elige el método)' },
        { caja: 'trampa', t: '`"DAM".substring(0, 4)` revienta: *Range [0, 4) out of bounds for length 3*. Antes de cortar, comprueba la longitud o que `indexOf` no haya devuelto -1.' },
      ],
      ejercicios: [
        { tipo: 'escribe', e: true, enunciado: '¿Qué imprime?', code: J`String s = "desarrollador";
System.out.println(s.substring(2, 6) + s.substring(10));`, respuesta: 'sarrdor', pista: ['Numera: d0 e1 s2 a3 r4 r5 o6…', '`substring(2, 6)` toma de la 2 a la 5.'] },
        { tipo: 'hueco', e: true, prof: true, enunciado: 'Separa el usuario y el dominio de un correo.', code: J`String correo = "ana.garcia@liceo.es";
int arroba = correo.▢("@");
String usuario = correo.substring(0, ▢);
String dominio = correo.substring(▢);
System.out.println(usuario);
System.out.println(dominio);`, huecos: [['indexOf'], ['arroba'], ['arroba + 1']], salida: 'ana.garcia\nliceo.es',
          pista: ['El fin de substring no se incluye: cortar en la arroba la deja fuera.', 'El dominio empieza justo **después** de la @.'] },
        { tipo: 'salida', e: true, enunciado: '¿Qué imprime?', code: J`String s = "  buenos dias  ";
System.out.println("[" + s.trim() + "]");
System.out.println(s.trim().replace("s", "$"));
System.out.println(s.length());`, opciones: ['[buenos dias]\nbueno$ dia$\n15', '[buenos dias]\nbueno$ dia$\n11', '[  buenos dias  ]\nbueno$ dia$\n15', '[buenos dias]\nbuenos dias\n15'], ok: 0,
          pista: ['`trim()` no cambia `s`: la última línea mide el original.', '`replace` cambia **todas** las apariciones.'] },
        { tipo: 'escribe', e: true, prof: true, enunciado: '¿Qué imprime?', code: J`String nombre = "   marta   ";
System.out.println(nombre.trim().toUpperCase() + "!");`, respuesta: 'MARTA!', pista: 'Se pueden encadenar métodos: cada uno trabaja sobre el resultado del anterior.' },
        { tipo: 'ordenar', enunciado: 'Pon el nombre con la inicial en mayúscula y el resto en minúscula (primero la inicial, después el resto). **Sobra una línea.**', lineas: lineas(J`String nombre = "aLBERTO";
String inicial = nombre.substring(0, 1).toUpperCase();
String resto = nombre.substring(1).toLowerCase();
System.out.println(inicial + resto);`), distractores: ['nombre.toUpperCase();'], salida: 'Alberto',
          pista: 'Una línea que llama a un método sin guardar el resultado no sirve para nada.' },
        { tipo: 'bug', e: true, enunciado: 'Revienta al ejecutar. ¿Qué línea?', code: J`String codigo = "DAM";
String curso = codigo.substring(0, 4);
System.out.println(curso);`, linea: 2, pista: '¿Cuánto mide «DAM»?', explicacion: 'El fin puede ser como mucho `length()` (3). Con 4 → StringIndexOutOfBoundsException.' },
        { tipo: 'reto', e: true, nivel: 2, titulo: 'Iniciales y nombre de usuario', clase: SC + 'Iniciales.java',
          enunciado: 'Pide nombre y apellido en una línea («Ana López»). Muestra las iniciales con puntos («A.L.») y un nombre de usuario: la inicial del nombre + el apellido, todo en minúsculas («alópez»). Si no hay espacio, muestra «Falta el apellido».',
          ejemplos: ['Nombre y apellido: Ana López\nIniciales: A.L.\nUsuario: alópez'],
          pista: ['Limpia con `trim()` y busca el espacio con `indexOf(" ")`.', 'Nombre: `substring(0, espacio)`; apellido: `substring(espacio + 1)`.', 'La inicial es `substring(0, 1)` (o `charAt(0)`).'], prueba: 'Ana López\n',
          solucion: J`import java.util.Scanner;

public class Iniciales {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Nombre y apellido: ");
        String completo = sc.nextLine().trim();
        int espacio = completo.indexOf(" ");
        if (espacio == -1) {
            System.out.println("Falta el apellido");
        } else {
            String nombre = completo.substring(0, espacio);
            String apellido = completo.substring(espacio + 1).trim();
            String iniciales = nombre.substring(0, 1).toUpperCase() + "."
                    + apellido.substring(0, 1).toUpperCase() + ".";
            String usuario = (nombre.substring(0, 1) + apellido).toLowerCase();
            System.out.println("Iniciales: " + iniciales);
            System.out.println("Usuario: " + usuario);
        }
    }
}` },
        { tipo: 'reto', nivel: 3, titulo: '¿Es un palíndromo?', clase: SC + 'Palindromo.java',
          enunciado: 'Pide una frase y di si es un palíndromo (se lee igual al revés) sin tener en cuenta espacios ni mayúsculas. Usa dos índices, uno desde cada extremo, y un flag.',
          ejemplos: ['Frase: Anita lava la tina\nEs palíndromo', 'Frase: Hola\nNo es palíndromo'],
          pista: ['Prepara el texto: `replace(" ", "")` y `toLowerCase()`.', '`i` empieza en 0 y `j` en `length() - 1`; avanzan hacia el centro mientras `i < j` y el flag siga a true.'], prueba: 'Anita lava la tina\n',
          solucion: J`import java.util.Scanner;

public class Palindromo {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Frase: ");
        String texto = sc.nextLine().replace(" ", "").toLowerCase();
        boolean esPalindromo = true;
        int i = 0;
        int j = texto.length() - 1;
        while (i < j && esPalindromo) {
            if (texto.charAt(i) != texto.charAt(j)) {
                esPalindromo = false;
            }
            i++;
            j--;
        }
        if (esPalindromo) {
            System.out.println("Es palíndromo");
        } else {
            System.out.println("No es palíndromo");
        }
    }
}` },
      ],
    },
    // ------------------------------------------------------------------ 4.5
    {
      id: 'split', titulo: 'split, conversiones y StringBuilder', esencial: true, min: 25, git: 'c9',
      resumen: [
        '`s.split(",")` corta el texto y devuelve un **`String[]`**: recórrelo con un for.',
        '`String.join(" - ", partes)` une; `toCharArray()` da un `char[]`.',
        'Texto → número: `Integer.parseInt("25")`, `Double.parseDouble("3.5")` (siempre con **punto**). Número → texto: `String.valueOf(25)`.',
        'Si el texto no es un número → `NumberFormatException`.',
        'Para construir texto en un bucle: `StringBuilder` con `append`, `reverse`, `deleteCharAt` y `toString()`.',
      ],
      teoria: [
        { h: 'Dividir y unir' },
        { code: J`String linea = "Ana,Luis,Marta,Pablo";
String[] nombres = linea.split(",");
System.out.println(nombres.length);
for (int i = 0; i < nombres.length; i++) {
    System.out.println(i + ": " + nombres[i]);
}
System.out.println(String.join(" - ", nombres));`, out: '4\n0: Ana\n1: Luis\n2: Marta\n3: Pablo\nAna - Luis - Marta - Pablo' },
        { h: 'Convertir entre texto y números' },
        { code: J`int edad = Integer.parseInt("19");
double nota = Double.parseDouble("7.5");      // con punto, siempre
String texto = String.valueOf(2026);
System.out.println(edad + 1);
System.out.println(nota * 2);
System.out.println(texto + 1);
char[] letras = "DAM".toCharArray();
System.out.println(letras.length + " " + letras[2]);`, out: '20\n15.0\n20261\n3 M' },
        { tabla: [['Método', 'Ejemplo', 'Devuelve'], ['`split(sep)`', '`"a,b,c".split(",")`', '`{"a", "b", "c"}`'], ['`String.join(sep, …)`', '`String.join("/", "16", "12")`', '`"16/12"`'], ['`toCharArray()`', '`"Hola".toCharArray()`', '`{\'H\', \'o\', \'l\', \'a\'}`'],
          ['`String.valueOf(x)`', '`String.valueOf(25)`', '`"25"`'], ['`Integer.parseInt(s)`', '`Integer.parseInt("25")`', '`25`'], ['`Double.parseDouble(s)`', '`Double.parseDouble("3.5")`', '`3.5`'], ['`String.format(…)`', '`String.format("%s tiene %d", "Ana", 20)`', '`"Ana tiene 20"`']] },
        { caja: 'trampa', t: '`Integer.parseInt("12a")` → *NumberFormatException: For input string: "12a"*. Y ojo: `parseDouble` quiere **punto** (`"7.5"`), al contrario que el Scanner de tu Mac, que quiere coma.' },
        { h: 'StringBuilder: texto que sí se puede modificar' },
        { p: 'Como los String son inmutables, cada `s = s + …` dentro de un bucle crea un String nuevo. Con pocas vueltas da igual; para construir textos grandes existe **StringBuilder**.' },
        { code: J`StringBuilder sb = new StringBuilder();
for (char c = 'a'; c <= 'e'; c++) {
    sb.append(c).append("-");
}
sb.deleteCharAt(sb.length() - 1);      // quita el último guion
System.out.println(sb.toString());
System.out.println(sb.reverse().toString());`, out: 'a-b-c-d-e\ne-d-c-b-a' },
        { completo: true, caja: 'extra', t: '`split` recibe una **expresión regular**: algunos caracteres son especiales. Para partir por un punto no vale `split(".")`, hay que escribir `split("\\\\.")`.' },
      ],
      ejercicios: [
        { tipo: 'salida', e: true, enunciado: '¿Qué imprime?', code: J`String datos = "ana;luis;marta;pablo";
String[] p = datos.split(";");
System.out.println(p.length + " " + p[2]);`, opciones: ['4 marta', '3 marta', '4 luis', '3 pablo'], ok: 0, pista: 'El array empieza en la posición 0.' },
        { tipo: 'escribe', e: true, enunciado: '¿Qué imprime?', code: J`int a = Integer.parseInt("12");
String b = "30";
System.out.println(a + b);`, respuesta: '1230', pista: '`b` sigue siendo un String: el `+` concatena.' },
        { tipo: 'ordenar', e: true, prof: true, enunciado: 'Muestra cada nombre en mayúsculas con su número de letras. **Sobra una línea.**', lineas: lineas(J`String linea = "ana,luis,marta";
String[] nombres = linea.split(",");
for (int i = 0; i < nombres.length; i++) {
    System.out.println(nombres[i].toUpperCase() + " (" + nombres[i].length() + ")");
}`), distractores: ['for (int i = 0; i < nombres.length(); i++) {'], salida: 'ANA (3)\nLUIS (4)\nMARTA (5)',
          pista: '`length` lleva paréntesis en los String, pero **no** en los arrays.' },
        { tipo: 'hueco', e: true, enunciado: 'Construye `1-2-3-4-5` con un StringBuilder.', code: J`StringBuilder sb = new StringBuilder();
for (int i = 1; i <= 5; i++) {
    sb.▢(i).append("-");
}
sb.▢(sb.length() - 1);
System.out.println(sb.▢());`, huecos: [['append'], ['deleteCharAt'], ['toString']], salida: '1-2-3-4-5', pista: ['Añadir, borrar una posición y convertir a String.', 'Después del bucle sobra el último guion.'] },
        { tipo: 'salida', e: true, enunciado: '¿Qué pasa al ejecutarlo?', code: J`String edad = "19 años";
int n = Integer.parseInt(edad);
System.out.println(n + 1);`, opciones: ['💥 NumberFormatException', '20', '19 años1', 'No compila'], ok: 0, pista: '¿«19 años» es un número?' },
        { tipo: 'escribe', enunciado: '¿Qué imprime?', code: J`System.out.println(String.join("/", "16", "12", "2026"));`, respuesta: '16/12/2026', pista: 'Pone el separador entre cada dos trozos.' },
        { tipo: 'reto', e: true, prof: true, nivel: 2, titulo: 'Buscar un nombre sin mayúsculas', clase: SC + 'BuscarNombre.java',
          enunciado: 'Pide 6 nombres y guárdalos en un array. Después pide un nombre a buscar e indica **todas** las posiciones en las que aparece, sin distinguir mayúsculas. Si no aparece, dilo.',
          ejemplos: ['Nombre 1: Ana\nNombre 2: Luis\nNombre 3: ANA\nNombre 4: Eva\nNombre 5: Pedro\nNombre 6: ana\n¿Qué nombre buscas? aNa\nAparece en las posiciones: 0, 2, 5'],
          pista: ['`equalsIgnoreCase` en un for que recorre todo el array (no pares al encontrarlo).', 'Ve juntando las posiciones en un String; el flag te dice si hay que poner coma delante.'], prueba: 'Ana\nLuis\nANA\nEva\nPedro\nana\naNa\n',
          solucion: J`import java.util.Scanner;

public class BuscarNombre {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String[] nombres = new String[6];
        for (int i = 0; i < nombres.length; i++) {
            System.out.print("Nombre " + (i + 1) + ": ");
            nombres[i] = sc.nextLine().trim();
        }
        System.out.print("¿Qué nombre buscas? ");
        String buscado = sc.nextLine().trim();

        boolean encontrado = false;
        String posiciones = "";
        for (int i = 0; i < nombres.length; i++) {
            if (nombres[i].equalsIgnoreCase(buscado)) {
                if (encontrado) {
                    posiciones += ", ";      // a partir del segundo, separador
                }
                posiciones += i;
                encontrado = true;
            }
        }
        if (encontrado) {
            System.out.println("Aparece en las posiciones: " + posiciones);
        } else {
            System.out.println("No aparece");
        }
    }
}` },
        { tipo: 'reto', nivel: 2, titulo: 'Sumar una línea de números', clase: SC + 'SumaLinea.java',
          enunciado: 'Pide en **una sola línea** varios números enteros separados por espacios. Con `split` y `Integer.parseInt`, muestra cuántos hay, la suma y la media.',
          ejemplos: ['Números: 3 8 15 4\nCantidad: 4\nSuma: 30\nMedia: 7.5'],
          pista: ['`sc.nextLine().trim().split(" ")` te da un `String[]`.', 'Si el usuario pone dos espacios seguidos salen trozos vacíos: sáltalos con `isEmpty()`.'], prueba: '3 8 15 4\n',
          solucion: J`import java.util.Scanner;

public class SumaLinea {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Números: ");
        String[] partes = sc.nextLine().trim().split(" ");
        int cantidad = 0, suma = 0;
        for (int i = 0; i < partes.length; i++) {
            if (!partes[i].isEmpty()) {
                suma += Integer.parseInt(partes[i]);
                cantidad++;
            }
        }
        System.out.println("Cantidad: " + cantidad);
        System.out.println("Suma: " + suma);
        if (cantidad > 0) {
            System.out.println("Media: " + (double) suma / cantidad);
        }
    }
}` },
        { tipo: 'reto', nivel: 2, titulo: 'La palabra más larga', clase: SC + 'PalabraMasLarga.java',
          enunciado: 'Pide una frase y muestra su palabra más larga y cuántas letras tiene. Si hay empate, la primera.',
          ejemplos: ['Frase: me gusta programar en java\nLa más larga es «programar» (9 letras)'],
          pista: ['`split(" ")` y un recorrido tipo «máximo».', 'Empieza con la palabra 0 como la más larga.'], prueba: 'me gusta programar en java\n',
          solucion: J`import java.util.Scanner;

public class PalabraMasLarga {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Frase: ");
        String[] palabras = sc.nextLine().trim().split(" ");
        String larga = palabras[0];
        for (int i = 1; i < palabras.length; i++) {
            if (palabras[i].length() > larga.length()) {
                larga = palabras[i];
            }
        }
        System.out.println("La más larga es «" + larga + "» (" + larga.length() + " letras)");
    }
}` },
      ],
    },
  ],
};
