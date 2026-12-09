## Cómo usar los casos {media}

Cada caso es una situación corta en la que tienes que **aplicar la teoría**, como en las 4 preguntas a desarrollar del examen (1 punto cada una).

1. Lee el caso y lo que te piden.
2. Escribe tu respuesta en papel o en notas, **sin mirar**: 5–8 líneas.
3. Abre **Ver respuesta modelo** y compara con **Lo que busca el profe**: si te falta una clave, vuelve a ese tema.
4. Si quieres una corrección de verdad, pulsa **Copiar para Claude Code**, pega tu respuesta debajo y te la puntúa sobre 1.
5. Marca el estado: *Hecho* o *Correcto ✓*.

> [!clave] Van de **más a menos importante**: primero, las pistas que dio el profe (núcleos, Dual Channel, MBR y GPT, refrigeración, conversiones y Turing); después, el resto de temas.

## Las pistas del profe {alta}

```ejercicio
titulo: Las dos ofertas del Black Friday
nivel: medio
ref: T5 · El procesador
Marta edita vídeos para YouTube y duda entre dos procesadores al mismo precio: **A**, de 4 núcleos a 4 GHz, y **B**, de 8 núcleos a 3 GHz. El vendedor le dice: «Coge el A, que tiene más GHz».
pide: ¿Qué procesador le recomiendas y por qué?
pide: Demuéstralo con un programa de 24 instrucciones que tardan 1 s cada una a 3 GHz.
pide: ¿Cuándo tendría razón el vendedor?
solucion: Le recomiendo el **B**. Cada núcleo funciona como un **procesador independiente**, así que 8 núcleos hacen el doble de tareas a la vez que 4. Editar vídeo es un trabajo que se reparte bien entre núcleos.
solucion: Cálculo: a 3 GHz cada instrucción tarda 1 s; a 4 GHz, 0,75 s. **B**: 24 ÷ 8 = 3 instrucciones por núcleo × 1 s = **3 s**. **A**: 24 ÷ 4 = 6 × 0,75 s = **4,5 s**. Gana el de más núcleos aunque sea más lento.
solucion: El vendedor solo tendría razón con un programa que **use un único núcleo**: ahí los núcleos de más no ayudan y manda la frecuencia.
clave: Núcleo = procesador independiente: trabajan en paralelo.
clave: Más GHz no significa mejor: hay que mirar núcleos (y caché).
clave: Cálculo bien planteado: 3 s frente a 4,5 s.
clave: Excepción: programas que solo usan un núcleo.
```

```ejercicio
titulo: Los 32 GB de tu primo
nivel: fácil
ref: T6 · Dual Channel
Tu primo se ha comprado **un módulo de 32 GB** de RAM para renderizar en 3D. Su placa tiene 4 ranuras de dos colores y admite Dual Channel. Tú tenías en el carrito **dos módulos de 16 GB** iguales.
pide: ¿Qué es el Dual Channel y qué ganaría con él?
pide: ¿Quién ha comprado mejor? ¿En qué ranuras los pondrías?
pide: ¿Le compensaría Quad Channel?
solucion: **Dual Channel** es acceder a **dos módulos de RAM a la vez** en lugar de a uno (Single Channel), con lo que la memoria va **más rápida**. Necesita que el **chipset** lo permita.
solucion: Has comprado mejor tú: con **un solo módulo** no puede haber Dual Channel. Los dos de 16 GB, **iguales** (misma velocidad, latencia y marca), van en las ranuras **del mismo color**, por ejemplo la 1 y la 3.
solucion: Quad Channel rinde **casi igual** que Dual Channel. Solo se nota en programas que usan mucha memoria, como el **renderizado**, así que a tu primo sí podría ayudarle un poco, pero no es lo esencial.
clave: Dos módulos a la vez → más velocidad; lo debe permitir el chipset.
clave: Con 1 módulo no hay Dual Channel: mejor 2 × 16 GB.
clave: Módulos iguales, en las ranuras del mismo color.
clave: Quad Channel: casi igual, solo se nota en renderizado.
```

```ejercicio
titulo: El disco que encoge
nivel: medio
ref: T6 · MBR y GPT
Carlos compra un disco de **4 TB** para su ordenador viejo, que tiene **BIOS**. Lo inicializa y Windows solo le deja usar **2 TB** en una partición; el resto aparece como espacio que no puede aprovechar.
pide: ¿Qué ha pasado?
pide: Compara MBR y GPT en tres aspectos.
pide: ¿Qué le recomiendas?
solucion: Ha inicializado el disco con **MBR**, la tabla de particiones de la **BIOS antigua**, que admite particiones de **2 TB como máximo**.
solucion: **MBR** (*Master Boot Record*): BIOS, 4 primarias o 3 primarias + 1 extendida, 2 TB por partición. **GPT** (*GUID Partition Table*): **UEFI**, hasta **128 particiones** en Windows, sin el límite de 2 TB. Cada partición GPT tiene un **GUID**, un identificador único.
solucion: Que use **GPT** (con un equipo **UEFI**). GPT guarda además un **MBR de protección** para que las herramientas antiguas vean el disco ocupado y no lo estropeen.
clave: Causa: MBR → máximo 2 TB por partición.
clave: MBR = BIOS, 4 primarias; GPT = UEFI, hasta 128.
clave: Solución: GPT con UEFI.
```

```ejercicio
titulo: La quinta partición imposible
nivel: difícil
ref: T6 · Tipos de partición en MBR
En el aula de informática quieren un disco **MBR** con **cinco sistemas operativos** para practicar, y además un sitio aparte para guardar los trabajos. El técnico crea 4 particiones primarias y, al intentar la quinta, no le deja.
pide: ¿Por qué no puede crear la quinta primaria?
pide: Explica primaria, extendida y lógica.
pide: Propón un reparto que funcione (o la alternativa).
solucion: En MBR solo caben **4 primarias**, o **3 primarias + 1 extendida**. Ya ha gastado los cuatro huecos.
solucion: **Primaria**: máximo 4, de hasta 2 TB; es donde se **instala un sistema operativo** y el **Boot Sequence** de la BIOS elige de cuál arranca. **Extendida**: solo **una**, ocupa el sitio de una primaria y es una «caja» que contiene hasta **23 lógicas**. **Lógica**: va dentro de la extendida y sirve para **guardar archivos**.
solucion: Reparto: **3 primarias** con 3 sistemas operativos + **1 extendida** con lógicas para los trabajos. Para 5 sistemas operativos lo correcto es pasar a **GPT**, que admite hasta 128 particiones.
clave: MBR: 4 primarias o 3 + 1 extendida.
clave: Primaria → SO; lógica → datos, dentro de la extendida (hasta 23).
clave: Reparto válido o paso a GPT.
```

```ejercicio
titulo: El PC que se apaga en agosto
nivel: medio
ref: T4 · Sistemas de refrigeración
El PC gaming de Iván va perfecto en invierno, pero en verano **se apaga solo** a mitad de partida. Al abrirlo ves el disipador del procesador **lleno de polvo** y un ventilador que no gira.
pide: ¿Qué está pasando?
pide: Explica los tipos de refrigeración que existen.
pide: ¿Qué mejora le propones?
solucion: Se **sobrecalienta**: con el calor del verano, el polvo y un ventilador parado, el calor no sale y el equipo se apaga para protegerse.
solucion: **Pasiva**: el **disipador**, una pieza **metálica con láminas en paralelo** que deja circular el aire; no hace nada activamente. **Activa por aire**: **ventiladores** en el procesador, la fuente y la gráfica, que **mueven** el aire (no lo «enfrían»). **Activa líquida**: un **circuito** con líquido; se calienta en el **bloque** sobre el procesador y se enfría en un **radiador con ventilador**, en bucle. Es la mejor porque el líquido **conduce mejor el calor**.
solucion: Limpiar el polvo, cambiar el ventilador y, si sigue justo, pasar a **refrigeración líquida** con agua destilada o líquido biodegradable.
clave: Causa: sobrecalentamiento.
clave: Pasiva (disipador) y activa (aire o líquida).
clave: Líquida: bloque → radiador, en bucle; mejor porque el líquido conduce mejor.
clave: El ventilador mueve el aire, no lo enfría.
```

```ejercicio
titulo: El estudio de grabación
nivel: difícil
ref: T4 · Refrigeración líquida
Un estudio de música necesita un ordenador potente que **casi no haga ruido**, porque está en la misma sala que los micrófonos. El dueño quiere montar refrigeración líquida y llenarla con **agua del grifo** «para ahorrar».
pide: ¿Qué refrigeración le recomiendas?
pide: ¿Qué líquidos se pueden usar y por qué no el del grifo?
pide: Explica cómo funciona el circuito.
solucion: **Líquida**: enfría mejor que el aire, así que los ventiladores trabajan menos y hace menos ruido. Los **disipadores** (pasivos) ayudan sin hacer ningún ruido.
solucion: **Agua destilada**, **líquidos biodegradables** o **líquidos con partículas** (estos últimos por estética, pero pueden dejar **sedimentos**). El agua del grifo **no**, porque lleva **cal, sal y hasta bacterias**.
solucion: Funciona por **conducción y convección**: el líquido absorbe el calor en el **bloque** del procesador, la **bomba** lo lleva al **radiador**, donde el ventilador lo enfría, y vuelve: es un **bucle**.
clave: Líquida + disipadores: menos ruido.
clave: Líquidos válidos: destilada, biodegradable, con partículas.
clave: Grifo no: cal, sal, bacterias.
clave: Bloque → radiador → vuelta (bucle).
```

```ejercicio
titulo: El mensaje en la pizarra
nivel: medio
ref: T2 · Conversiones entre sistemas
El lunes aparece escrito en la pizarra: **48 4F 4C 41**. Debajo pone: «en ASCII la A es el 65 y las letras van seguidas».
pide: ¿En qué sistema está escrito? Pasa cada número a decimal.
pide: ¿Qué dice el mensaje?
pide: Pasa el 4F a binario sin pasar por decimal y explica el truco.
solucion: Está en **hexadecimal** (base 16: 0–9 y A–F, con A = 10 … F = 15). Por posiciones: 48 = 4·16 + 8 = **72**; 4F = 4·16 + 15 = **79**; 4C = 4·16 + 12 = **76**; 41 = 4·16 + 1 = **65**.
solucion: Si A = 65: 72 = **H**, 79 = **O**, 76 = **L**, 65 = **A** → **HOLA**.
solucion: Cada cifra hexadecimal son **4 bits**, porque 16 = 2⁴: 4 = 0100 y F = 1111, así que 4F = **0100 1111**. Al revés, se agrupa el binario de 4 en 4 desde la derecha.
clave: Base 16 y valor posicional (potencias de 16).
clave: 72, 79, 76, 65 → HOLA.
clave: 1 cifra hexadecimal = 4 bits (16 = 2⁴).
```

```ejercicio
titulo: El candado del laboratorio
nivel: medio
ref: T2 · Conversiones entre sistemas
El código del armario de los portátiles está apuntado en **octal: 755**. El teclado del candado nuevo solo acepta **decimal**, y el técnico quiere guardarlo también en **binario**.
pide: Pasa 755 en octal a decimal.
pide: Pásalo a binario por el camino rápido.
pide: Comprueba el resultado pasando de decimal a octal por divisiones.
solucion: Por posiciones: 7·8² + 5·8 + 5 = 448 + 40 + 5 = **493**.
solucion: Cada cifra octal son **3 bits**, porque 8 = 2³: 7 = 111, 5 = 101, 5 = 101 → **111101101**.
solucion: 493 ÷ 8 = 61, resto **5**; 61 ÷ 8 = 7, resto **5**; 7 ÷ 8 = 0, resto **7**. Leyendo los restos de abajo arriba: **755**. ✔
clave: Valor posicional con potencias de 8.
clave: 1 cifra octal = 3 bits.
clave: Divisiones sucesivas: restos leídos de abajo arriba.
```

```ejercicio
titulo: La tienda de segunda mano
nivel: fácil
ref: T1 · Máquina de Turing
Tu compañero ve un anuncio: «Vendo **máquina de Turing original**, funciona perfectamente, con cinta infinita incluida». Te pide que le expliques qué compraría.
pide: ¿Qué es una máquina de Turing y quién la ideó?
pide: ¿Cuáles son sus partes y a qué equivalen hoy?
pide: ¿Por qué el anuncio es imposible?
solucion: La ideó **Alan Turing**, matemático inglés que descifró **Enigma** y al que se considera el padre de la computación moderna. Es un **modelo teórico**, no una arquitectura ni un aparato.
solucion: Partes: una **cinta** dividida en celdas con símbolos de un **alfabeto**; una **cabeza de lectura/escritura** que se mueve a izquierda y derecha, y unas **reglas** que, según el **estado** y el símbolo leído, dicen qué escribir, hacia dónde moverse y a qué estado pasar. Hoy la cinta sería la **memoria** y la cabeza el **procesador**. No tiene **periféricos**.
solucion: El diseño original **no se puede construir** porque la cinta es **infinita**. Solo existen versiones simplificadas con cinta finita.
clave: Modelo teórico de Alan Turing.
clave: Cinta (memoria), alfabeto, cabeza de L/E (procesador), reglas y estados.
clave: No se puede construir: cinta infinita; sin periféricos.
```

```ejercicio
titulo: Corrige el examen de Pablo
nivel: difícil
ref: T1 · Máquina de Turing
Pablo respondió en el examen: «La máquina de Turing es **un ordenador de los años 40** que se usó para descifrar Enigma. Tenía **una cinta de 100 celdas**, un teclado para meter datos y una cabeza que solo podía leer».
pide: Encuentra los errores de Pablo (hay al menos cuatro).
pide: Reescribe la respuesta bien en 4 o 5 líneas.
solucion: Errores: **1)** no es un ordenador, es un **modelo teórico**; **2)** Turing descifró Enigma, pero la máquina de Turing no es la que se usó para eso; **3)** la cinta es **infinita**, no de 100 celdas; **4)** **no tiene periféricos**, ni teclado; **5)** la cabeza **lee y escribe**.
solucion: Respuesta correcta: «La máquina de Turing es un modelo teórico de Alan Turing. Tiene una cinta infinita dividida en celdas con símbolos de un alfabeto (hoy, la memoria) y una cabeza de lectura/escritura que se mueve por ella (hoy, el procesador). Según su estado y el símbolo leído, escribe, se mueve y cambia de estado. No se puede construir porque la cinta es infinita».
clave: Es un modelo teórico, no un ordenador.
clave: Cinta infinita; cabeza que lee y escribe.
clave: Sin periféricos.
```

```test
Un programa usa un solo núcleo. ¿Qué procesador lo ejecutará antes?
+ El de más GHz, aunque tenga menos núcleos
- El de más núcleos, aunque tenga menos GHz
- Los dos tardan lo mismo siempre
- El que tenga menos caché
= Si el programa no reparte el trabajo, los núcleos de más no ayudan.

Tienes un solo módulo de RAM. ¿Puede funcionar en Dual Channel?
+ No: hacen falta dos módulos para acceder a los dos a la vez
- Sí, si la placa lo permite
- Sí, si el módulo es Dual Rank
- Solo con DDR5

Un disco MBR de 3 TB. ¿Cuánto puede ocupar como mucho cada partición?
+ 2 TB
- 3 TB
- 128 GB
- 4 TB

¿Por qué no hay que llenar la refrigeración líquida con agua del grifo?
+ Tiene cal, sal e incluso bacterias
- Conduce peor el calor que el aire
- Se congela con facilidad
- Es más cara que el agua destilada

¿Cuántos bits representa cada cifra octal?
+ 3
- 4
- 2
- 8
= 8 = 2³. Cada cifra hexadecimal, en cambio, son 4 bits.
```

?? ¿Por qué 8 núcleos a 3 GHz pueden ganar a 4 núcleos a 4 GHz? || Cada núcleo es un procesador independiente: si el trabajo se reparte, hacen el doble de tareas a la vez (24 instrucciones: 3 s frente a 4,5 s).
?? ¿Por qué es mejor 2 × 16 GB que 1 × 32 GB? || Con dos módulos iguales hay Dual Channel: se accede a los dos a la vez y la RAM va más rápida.
?? Un disco de 4 TB solo deja usar 2 TB. ¿Por qué? || Está en MBR (BIOS), que admite como máximo 2 TB por partición. Con GPT (UEFI) no hay ese límite.
?? En MBR, ¿qué combinaciones de particiones valen? || 4 primarias, o 3 primarias + 1 extendida con hasta 23 lógicas dentro.
?? ¿Cómo funciona la refrigeración líquida? || El líquido absorbe el calor en el bloque del procesador, la bomba lo lleva al radiador, donde se enfría, y vuelve: un bucle.
?? ¿Qué es 4F en binario y en decimal? || 0100 1111 (cada cifra hexadecimal son 4 bits) y 4·16 + 15 = 79.
?? ¿Por qué no se puede construir la máquina de Turing original? || Porque su cinta es infinita. Es un modelo teórico, no una arquitectura.

## Hardware en apuros {alta}

```ejercicio
titulo: La inundación del aula
nivel: fácil
ref: T7 · Tipos de periféricos
Una tubería rota inunda el aula y se estropean **todos los periféricos**. El seguro pide el inventario, pero solo queda una nota con pistas: «el que pasaba los exámenes en papel al ordenador», «el que imprimía y escaneaba», «la pantalla que se tocaba», «los cascos con micro del profe», «el disco de las copias de seguridad», «el que repartía la wifi», «los altavoces» y «el que fabricaba piezas de plástico».
pide: ¿Qué periférico es cada pista?
pide: Clasifícalos en los 5 tipos y explica el criterio.
solucion: Escáner, impresora multifunción, pantalla táctil, auriculares con micrófono, disco duro externo, punto de acceso (o router), altavoces e impresora 3D.
solucion: Criterio: **hacia dónde va la información**. **Entrada** (entra al ordenador): escáner. **Salida** (sale): altavoces, impresora 3D. **Mixtos** (en los dos sentidos): multifunción (imprime y escanea), pantalla táctil, cascos con micro. **Almacenamiento** (guarda de forma permanente): disco externo, aunque lea y escriba. **Comunicación** (conecta equipos): punto de acceso o router.
clave: Los 5 tipos: entrada, salida, mixtos, almacenamiento, comunicación.
clave: Criterio: hacia dónde va la información.
clave: Multifunción = mixto; disco externo = almacenamiento.
```

```ejercicio
titulo: La gráfica nueva que apaga el PC
nivel: fácil
ref: T4 · Fuente de alimentación
Sara cambia su gráfica por una mucho más potente. El PC **enciende**, pero **se apaga** en cuanto abre un juego. Su fuente es de **400 W**.
pide: ¿Qué puede estar fallando y por qué?
pide: ¿Qué hace la fuente de alimentación?
pide: ¿Cómo elegiría la fuente nueva?
solucion: La **fuente no da suficiente potencia**: al subir la carga, la gráfica pide más vatios de los que hay y el equipo se apaga.
solucion: La fuente se conecta a la red y **suministra energía a todos los componentes**. Convierte la **corriente alterna** del enchufe en **corriente continua**, la que usan los componentes.
solucion: Sumando lo que consume cada pieza y mirando lo que recomienda el fabricante de la gráfica. Por ejemplo, para una RTX 4090 se recomiendan **1000 W**. La potencia se mide en **vatios (W)**.
clave: Fuente insuficiente → se apaga con carga.
clave: Alterna → continua; da energía a todo.
clave: Al menos la suma de consumos; mirar el fabricante.
```

```ejercicio
titulo: El supermercado y la oficina
nivel: fácil
ref: T7 · Tipos de impresora
Abres una papelería que también da servicio a comercios. Te piden tres impresoras: una para los **tiques** de la caja de un supermercado, otra para una **oficina** que imprime cientos de páginas de texto al día y otra para un **dentista** que quiere hacer moldes.
pide: ¿Qué impresora recomiendas para cada uno y por qué?
pide: ¿Cuál es la más popular en casa y cuál está en desuso?
solucion: Supermercado: **térmica**, con agujas calientes sobre **papel termosensible**. Oficina: **láser**, que fija el **tóner** (tinta en polvo) con **calor y presión**. Dentista: **3D**, que crea objetos a partir de un diseño (se usa en medicina para prótesis).
solucion: En casa la más popular es la de **inyección de tinta**, por su buena relación calidad/precio. La **matricial**, que imprime por impacto como una máquina de escribir, está en desuso.
clave: Tiques = térmica; tóner = láser; objetos = 3D.
clave: Inyección: la más popular; matricial: en desuso.
```

```ejercicio
titulo: El PC que pita al arrancar
nivel: medio
ref: T5 · BIOS y UEFI
Después de cambiar la RAM, el ordenador de Luis **pita y no arranca**: ni siquiera aparece el logo de Windows. Su compañero dice que «se ha roto Windows».
pide: ¿Qué programa ha detectado el problema y cuándo se ejecuta?
pide: ¿Dónde está guardado?
pide: ¿Tiene razón el compañero? ¿Qué es la UEFI?
solucion: La **BIOS**: al arrancar, comprueba que todos los componentes necesarios están bien instalados. Se ejecuta **una sola vez**, durante el arranque, antes que el sistema operativo.
solucion: Está en una memoria de **solo lectura**: **ROM, EPROM o EEPROM**, en la placa base.
solucion: No: el fallo ocurre **antes** de cargar Windows, así que lo más probable es que la RAM esté mal puesta o no sea compatible. La **UEFI** es la sustituta actual de la BIOS: la misma idea, mejorada en funciones y diseño (y es la que usa **GPT**).
clave: BIOS: comprueba el hardware al arrancar, una vez.
clave: Guardada en ROM, EPROM o EEPROM.
clave: UEFI sustituye a la BIOS.
```

```ejercicio
titulo: Mano, bolsillo y mochila
nivel: medio
ref: T5 · El procesador · T6 · Jerarquía de memoria
Tu abuela te pregunta por qué un ordenador necesita «tantas memorias»: registros, caché, RAM y disco. «¿No bastaría con una muy grande?».
pide: Explícale la jerarquía de memoria con un ejemplo de la vida diaria.
pide: ¿Qué es la caché y qué niveles tiene?
solucion: Cuanto **más cerca** del procesador, **más rápida, más pequeña y más cara** es la memoria. Como la **mano** (registros: acceso casi inmediato, cabe poco), el **bolsillo** (caché) y la **mochila** (RAM). El **disco** sería el armario de casa: cabe todo y **no se borra al apagar**, pero es lo más lento.
solucion: La **caché** es memoria **interna del procesador**, más rápida pero más pequeña que la RAM. Guarda los **datos usados más recientemente**. **L1** es la más rápida y pequeña; **L2** y **L3** son más lentas y más grandes. Se mide en **MB**.
clave: Más cerca = más rápida, más pequeña y más cara.
clave: Registros → caché → RAM → disco (permanente).
clave: Caché L1, L2, L3: datos usados más recientemente.
```

```ejercicio
titulo: El portátil del repartidor
nivel: fácil
ref: T6 · Almacenamiento secundario
Una empresa de mensajería da portátiles a sus repartidores, que los llevan en la furgoneta y **a veces se caen**. Los discos duros se estropean cada pocos meses.
pide: ¿Por qué se estropean los discos?
pide: ¿Qué almacenamiento recomiendas y qué ventajas tiene?
solucion: Llevan **HDD**, un componente **mecánico**: platos que giran con un **motor** y **cabezas** que se mueven sobre ellos. Los golpes y vibraciones los dañan.
solucion: **SSD**: **no tiene partes mecánicas**, son **chips de memoria soldados a una PCB**. Aguanta mejor los golpes y lee y escribe **mucho más rápido**. Hoy suelen ir en la ranura **M.2**.
clave: HDD mecánico (platos, motor, cabezas) → sensible a golpes.
clave: SSD sin partes móviles, más rápido.
```

```ejercicio
titulo: El disco que miente
nivel: difícil
ref: T2 · Unidades de capacidad
Ana compra un disco de **1 TB** y Windows le dice que tiene **931 GB**. Va a reclamar a la tienda: «¡Me faltan 69 GB!».
pide: ¿Le han timado? Explica la diferencia.
pide: ¿Por qué en informática se usa 1024 y no 1000?
pide: ¿Qué diferencia hay entre Mb y MB?
solucion: No. El fabricante cuenta en el Sistema Internacional, con **kilo = 1000**: 1 TB = 10¹² bytes. Windows divide entre **1024**: 10¹² ÷ 1024³ ≈ **931 GB**. Son los mismos bytes contados de otra forma.
solucion: Porque la memoria crece en **potencias de 2**: 1024 = **2¹⁰**, y 1000 no es potencia de 2. En los apuntes, 1 KB = 1024 B, 1 MB = 1024 KB, etc.
solucion: **b minúscula = bit** y **B mayúscula = byte**: 1 MB = 8 Mb. El bit es la unidad mínima de **información** y el byte (8 bits) la mínima de **memoria**.
clave: Fabricante: 1000; Windows: 1024 → 931 GB.
clave: 1024 = 2¹⁰.
clave: b = bit, B = byte; 1 B = 8 b.
```

```test
Una impresora multifunción imprime y escanea. ¿De qué tipo es?
+ Mixta (entrada y salida)
- Salida
- Entrada
- Comunicación

Al jugar, el PC se apaga justo después de cambiar la gráfica. ¿Qué es lo primero que revisas?
+ Que la fuente dé potencia suficiente
- Que el disco duro sea SSD
- La versión de Windows
- Que el teclado sea USB

¿Qué hace la fuente de alimentación con la corriente del enchufe?
+ Convierte la alterna en continua
- Convierte la continua en alterna
- La almacena para cuando se va la luz
- La deja igual y la reparte

¿Qué almacenamiento aguanta mejor los golpes?
+ El SSD, porque no tiene partes mecánicas
- El HDD, porque tiene platos de metal
- El CD, porque es más ligero
- Todos por igual
```

?? Inventario: escáner, multifunción, cascos con micro, disco externo y router. ¿De qué tipo es cada uno? || Entrada; mixto; mixto; almacenamiento; comunicación.
?? ¿Qué impresora pondrías en la caja de un supermercado? || Térmica: agujas calientes sobre papel termosensible.
?? El PC pita y no arranca tras cambiar la RAM. ¿Quién lo detecta? || La BIOS (hoy, UEFI): al arrancar comprueba que los componentes están bien. Está en ROM, EPROM o EEPROM.
?? ¿Por qué un disco de 1 TB sale en Windows como 931 GB? || El fabricante cuenta 1000 y Windows 1024: 10¹² ÷ 1024³ ≈ 931.

## Software y seguridad {alta}

```ejercicio
titulo: La ONG sin presupuesto
nivel: medio
ref: T9 · Licencias de software
Una ONG de tu barrio necesita ordenadores con **ofimática**, pero no tiene dinero. El voluntario dice: «Bajamos Windows y Office de cualquier sitio, que son libres». Otro dice: «Mejor LibreOffice, que es software libre, o sea, gratis».
pide: ¿Qué error comete cada uno?
pide: Explica privativo, libre, código abierto, freeware y shareware.
pide: ¿Qué les recomiendas?
solucion: El primero: Windows y Office son **privativos**: hay que **pagar la licencia** y no se pueden copiar sin permiso (**copyright**). El segundo acierta con LibreOffice, pero **libre no significa gratis**: *free* en inglés es «libre». Casi todo el software libre es gratuito, pero no tiene por qué.
solucion: **Privativo**: de pago, no se puede copiar ni distribuir. **Libre**: distribución libre (**copyleft**), como LibreOffice. **Código abierto**: además se puede **modificar**, pero no lucrarse con él. **Freeware**: **gratis pero sin código fuente**. **Shareware**: uso completo **por tiempo limitado**, o ilimitado **con funciones limitadas**.
solucion: **LibreOffice** y un sistema operativo libre como **Linux**: legal y sin pagar licencias.
clave: Windows/Office: privativo, copyright.
clave: Libre ≠ gratis; freeware sí es gratis.
clave: Las 5 licencias bien definidas.
```

```ejercicio
titulo: Lunes negro en la gestoría
nivel: medio
ref: T9 · Malware y antimalware
El lunes por la mañana, en una gestoría: **1)** los archivos del servidor aparecen **cifrados** y una ventana pide 500 € para dar la clave; **2)** el PC de recepción va **lentísimo** y tiene la memoria llena de copias de un mismo programa; **3)** alguien ha entrado en el banco con la **contraseña del jefe**, que nunca la apunta en ningún sitio.
pide: ¿Qué tipo de malware hay detrás de cada problema?
pide: ¿Deberían pagar el rescate?
pide: ¿Es correcto decir que «tienen virus»?
solucion: **1) Ransomware**: cifra la información y pide un rescate. **2) Gusano**: se **autorreplica** hasta llenar la memoria y bloquear o ralentizar el sistema. **3) Keylogger**: registra las **teclas pulsadas** y roba contraseñas.
solucion: No: aunque pagues, el ransomware **suele instalar otro malware**, como un troyano. Hay que limpiar con **antimalware** (como Malwarebytes) y recuperar las copias de seguridad.
solucion: No del todo: **malware** es todo software que busca dañar; el **virus** es solo un tipo, el que ataca los archivos para destruirlos.
clave: Ransomware (cifra y pide rescate), gusano (se replica), keylogger (teclas).
clave: No pagar: suele dejar otro malware.
clave: Virus = un tipo de malware.
```

```ejercicio
titulo: Soporte técnico desde casa
nivel: medio
ref: T9 · Acceso remoto
Eres el informático de una empresa pequeña y hoy trabajas desde casa. Tienes que: **1)** ayudar a una compañera a configurar su correo **mientras ella mira** lo que haces; **2)** entrar a un servidor Linux para cambiar una configuración. Te conectas desde la **wifi de una cafetería**.
pide: ¿Qué herramienta usas para la compañera y por qué no el Escritorio remoto de Windows?
pide: ¿Telnet o SSH para el servidor? ¿Con qué programa?
solucion: **TeamViewer**: controlas su equipo y **los dos veis lo que ocurre**. Con el **Escritorio remoto de Windows** (IP, usuario y contraseña) su sesión **quedaría interrumpida** mientras dura la conexión, así que no vería nada.
solucion: **SSH**, porque **cifra** la información. **Telnet no cifra**: en una wifi pública, quien capture el tráfico vería tu usuario y contraseña tal cual. Con **PuTTY** puedes usar los dos protocolos.
clave: TeamViewer: los dos ven la pantalla.
clave: Escritorio remoto: interrumpe la sesión de origen.
clave: SSH cifra; Telnet no; PuTTY.
```

```ejercicio
titulo: Lucía monta su primer PC
nivel: difícil
ref: T3–T6 · Repaso de componentes
Lucía tiene sobre la mesa: caja, fuente, placa base, procesador, dos módulos de RAM iguales, un SSD M.2, una tarjeta gráfica y un disipador con ventilador. Te pide que le digas **dónde va cada cosa** y qué tiene que comprobar antes de comprar.
pide: Explica dónde va cada componente.
pide: Di tres compatibilidades que debe comprobar.
pide: ¿Qué hace falta en el disco antes de instalar el sistema operativo?
solucion: El **procesador** va en el **socket** de la placa, con el **disipador y el ventilador** encima. La **RAM**, en las ranuras de memoria del **mismo color** (Dual Channel). El **SSD**, en la ranura **M.2**. La **gráfica**, en la ranura **PCIe x16**. La **placa** se atornilla a la **caja**, y la **fuente** alimenta a todo.
solucion: Compatibilidades: el **procesador con el socket y el chipset**; el **tipo de RAM** con la placa (y módulos iguales); la **fuente** con la suma de consumos (sobre todo de la gráfica); el tamaño de la **placa** con la **caja**.
solucion: **Particionarlo** (con **GPT**, si el equipo es **UEFI**) y **formatear** la partición: darle un sistema de archivos como **NTFS** (Windows) o **Ext4** (Linux). Formatear borra lo que hubiera.
clave: Socket, ranuras de RAM, M.2, PCIe x16.
clave: Procesador–socket/chipset; fuente suficiente; RAM compatible.
clave: Particionar (GPT) y formatear (NTFS/Ext4).
```

```test
Te conectas a un servidor desde una wifi pública. ¿Qué protocolo usas?
+ SSH, porque cifra la información
- Telnet, porque es más rápido
- Cualquiera: los dos cifran
- Telnet, porque lo abre PuTTY

¿Qué malware se autorreplica hasta llenar la memoria?
+ El gusano
- El troyano
- El ransomware
- El spyware

¿Qué licencia es gratuita pero no da el código fuente?
+ Freeware
- Software libre
- Código abierto
- Shareware

¿En qué ranura va hoy la tarjeta gráfica?
+ PCIe x16
- AGP
- ISA
- M.2
```

?? ¿Software libre significa gratis? || No: free es «libre». Casi siempre es gratis, pero no tiene por qué. El que es gratis seguro es el freeware.
?? Archivos cifrados y una ventana que pide 500 €. ¿Qué es y qué haces? || Ransomware. No pagar (suele dejar otro malware): antimalware y copias de seguridad.
?? ¿TeamViewer o Escritorio remoto de Windows para ayudar a alguien que mira? || TeamViewer: los dos ven lo que ocurre. El Escritorio remoto interrumpe la sesión del otro equipo.
?? ¿Qué hay que hacer en un disco nuevo antes de instalar el sistema operativo? || Particionarlo (GPT con UEFI) y formatear la partición con un sistema de archivos (NTFS o Ext4).
