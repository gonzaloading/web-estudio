// T6 · Hardware: jerarquía de memoria (PDF 6). El profe: Dual Channel, y MBR y GPT, entran.
const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const pick = a => a[R(0, a.length - 1)];

// Minijuego: escenarios de particiones y de RAM
const ESC = [
  { q: 'Disco MBR con 3 primarias y 1 extendida. Quieres otra partición más.', ops: ['Creas una lógica dentro de la extendida', 'Creas una 5.ª primaria', 'Creas otra extendida', 'Es imposible'], exp: 'Solo hay 1 extendida, con hasta 23 lógicas.' },
  { q: 'Disco MBR con 4 primarias. Quieres una quinta partición.', ops: ['No se puede: habría que cambiar una primaria por una extendida', 'Creas una lógica sin más', 'Creas una 5.ª primaria', 'Formateas en FAT32'], exp: 'MBR: 4 primarias, o 3 + 1 extendida.' },
  { q: 'Quieres un disco de 3 TB en una sola partición primaria.', ops: ['GPT: en MBR una primaria llega a 2 TB', 'MBR, que admite 4 TB', 'Da igual MBR que GPT', 'FAT32'], exp: 'Cada primaria MBR tiene un máximo de 2 TB.' },
  { q: 'Un vídeo de 6 GB no se copia en tu pendrive. ¿En qué está formateado?', ops: ['FAT32', 'NTFS', 'Ext4', 'GPT'], exp: 'FAT32 no admite ficheros de más de 4 GB.' },
  { q: 'Dos sistemas operativos en un disco MBR y varias particiones de datos.', ops: ['2 primarias para los SO y 1 extendida con lógicas para datos', 'Todo en lógicas', '1 primaria con los dos SO', '4 extendidas'], exp: 'Cada SO va en una primaria; los datos, en lógicas. En la BIOS eliges con cuál arrancar.' },
  { q: 'Una herramienta que solo entiende MBR lee un disco GPT. ¿Qué ve?', ops: ['Una sola partición que ocupa todo el disco', '128 particiones', '4 primarias', 'Un disco vacío sin formato'], exp: 'GPT guarda un MBR al principio para las herramientas antiguas; la UEFI lo ignora.' },
  { q: 'Placa con 4 ranuras y 2 módulos iguales. ¿Dónde los pones para Dual Channel?', ops: ['En la 1 y la 3', 'En la 1 y la 2', 'En la 3 y la 4', 'Da igual'], exp: 'Las parejas van del mismo color: 1 y 3, o 2 y 4.' },
  { q: 'Quieres 32 GB con Dual Channel. Lo mejor:', ops: ['Dos módulos iguales de 16 GB', 'Un módulo de 32 GB', 'Uno de 16 y dos de 8 de otra marca', 'Cuatro de 8 de marcas distintas'], exp: 'Con uno solo no hay doble canal, y no hay que mezclar marcas ni velocidades.' },
  { q: 'Placa con 4 ranuras DDR4 (16 GB máx. por módulo). ¿Máximo de RAM?', ops: ['64 GB', '32 GB', '16 GB', '128 GB'], exp: '4 × 16 GB = 64 GB.' },
  { q: 'Módulo con la etiqueta 2Rx8.', ops: ['Dual Rank: 128 bits a la vez', 'Single Rank: 64 bits', 'Dual Channel', 'DDR2'], exp: '2R = Dual Rank (64 bits de cada cara); x8 = bits de cada chip.' },
  { q: 'Sectores contiguos de la misma pista forman…', ops: ['Un clúster', 'Un sector geométrico', 'Un cilindro', 'Una cara'], exp: 'Clúster = misma pista; sector geométrico = pistas diferentes.' },
  { q: 'Un disco duro con 3 platos tiene cabezas de L/E…', ops: ['6', '3', '1', '12'], exp: '2 caras por plato y una cabeza por cara.' },
  { q: 'El Blu-ray tiene más capacidad que el DVD porque su láser…', ops: ['Tiene menor longitud de onda: pistas más finas', 'Es rojo', 'Gira más rápido', 'Es magnético'], exp: 'Láser azul, menor longitud de onda.' },
];
const particionador = () => { const e = pick(ESC); return { q: e.q, ops: e.ops, ok: 0, exp: e.exp }; };

export default {
  num: 6, titulo: 'Jerarquía de memoria y almacenamiento', corto: 'Memoria y discos', color: '#f0abfc', colorClaro: '#8b2a9c',
  desc: 'RAM, módulos y DDR, Dual Channel, discos duros, SSD, ópticos, particiones MBR/GPT y formateo.',
  lecciones: [
    {
      id: 'ram', titulo: 'Jerarquía y memoria RAM', esencial: true, min: 12,
      resumen: [
        'Pirámide: **caché** (arriba: más rápida) → **RAM** → **almacenamiento secundario** (abajo: más capacidad).',
        'RAM = *Random Access Memory*: «aleatorio» = **acceso directo**, cualquier posición tarda lo mismo (como elegir canción en un CD, no en un casete).',
        'Guarda los **procesos** (programas en ejecución). Es **volátil**.',
        'Módulos: **SIMM** (16/32 bits, antiguo), **DIMM** (64 bits, sobremesa), **SO-DIMM** (portátiles). **DDR** = *Double Data Rate*; **GDDR**, la de las gráficas.',
        'Máx. por módulo: DDR3 **8 GB** (32 GB con 4 ranuras), DDR4 **16 GB** (64 GB).',
      ],
      teoria: [
        { p: 'Los tipos de memoria forman una **pirámide**: arriba la **caché** (la más rápida y pequeña), en medio la **RAM** (memoria principal) y abajo el **almacenamiento secundario** (más capacidad).' },
        { p: '**Acceso aleatorio** no es «al azar»: es **acceso directo**. Se llega a cualquier posición sin recorrer las anteriores, así que leer cualquiera tarda siempre lo mismo. El acceso **secuencial** (casete) sí recorre las anteriores.' },
        { p: 'El SO crea un **proceso** por cada programa y lo aloja en la RAM mientras vive. Quien lo ejecuta es el **procesador**, pero tiene que estar en la RAM.' },
        { tabla: [['Módulo', 'Bus de datos', 'Dónde'], ['SIMM', '16 o 32 bits', 'Ordenadores antiguos'], ['DIMM', '64 bits', 'Sobremesa'], ['SO-DIMM', 'DIMM reducido', 'Portátiles']] },
        { tabla: [['', 'Máx. por módulo', 'Con 4 ranuras'], ['DDR3', '8 GB', '32 GB'], ['DDR4', '16 GB', '64 GB']] },
        { caja: 'nota', t: 'El PDF dice que hay «hasta DDR6»; en clase se corrigió: **la DDR6 aún no salió**. La RAM actual es DDR5; las 6 y 7 que existen son **GDDR** (gráficas).' },
      ],
      ejercicios: [
        { tipo: 'test', e: true, enunciado: '«Acceso aleatorio» en la RAM quiere decir…', opciones: ['Acceso directo: cualquier posición tarda lo mismo', 'Que guarda los datos al azar', 'Que hay que recorrer las anteriores', 'Que se borra sola'], ok: 0 },
        { tipo: 'ordenar', e: true, enunciado: 'Ordena la pirámide de memoria de arriba (más rápida) abajo (más capacidad).', lineas: ['Caché', 'Memoria principal (RAM)', 'Almacenamiento secundario'] },
        { tipo: 'clasificar', e: true, enunciado: '¿Dónde va cada módulo?', grupos: ['Ordenadores antiguos', 'Sobremesa', 'Portátiles'], items: [['SIMM', 0], ['DIMM', 1], ['SO-DIMM', 2]] },
        { tipo: 'escribe', enunciado: 'Placa con 4 ranuras DDR4 y módulos de 16 GB como máximo. ¿Cuántos GB de RAM como máximo?', respuesta: ['64', '64gb', '64 gb'], explicacion: '4 × 16 = 64 GB.' },
      ],
    },
    {
      id: 'dual', titulo: 'Dual Channel y Rank', esencial: true, profe: true, min: 10,
      resumen: [
        '**Dual Channel**: accede a **dos módulos a la vez** (en vez de a uno, *Single Channel*): lee y escribe en los dos simultáneamente → más velocidad.',
        'Usa **otro controlador de memoria** (en el Northbridge) y **el chipset lo tiene que permitir**.',
        'Ranuras por colores: la **1 y la 3**, y la **2 y la 4**. Mejor **módulos iguales** (no mezclar velocidad, latencia ni marca).',
        '**Quad Channel**: rinde casi igual; solo se nota en programas que usan mucha memoria (renderizado).',
        '**Rank** (otra cosa): Single Rank (1Rx…) lee 64 bits; **Dual Rank** (2Rx…) 64 bits de **cada cara** = 128. El número tras la x: bits de cada chip.',
      ],
      teoria: [
        { caja: 'profe', t: '**¿Por qué conviene usar Dual Channel?** Entra seguro. Responde: dos módulos a la vez → más velocidad; necesita que lo permita el chipset; módulos iguales en las ranuras del mismo color.' },
        { widget: 'ranuras' },
        { tabla: [['', 'Qué es', 'Ejemplo'], ['Single Channel', 'Un módulo cada vez', 'Un solo módulo, o dos que no forman pareja'], ['Dual Channel', 'Dos módulos a la vez', 'Dos módulos iguales en 1 y 3'], ['Quad Channel', 'Más canales; casi igual que Dual', 'Se nota en renderizado']] },
        { tabla: [['', 'Lee a la vez', 'Etiqueta'], ['Single Rank', '64 bits', '1Rx4, 1Rx8'], ['Dual Rank', '64 bits de cada cara: **128 bits**', '2Rx8']] },
        { caja: 'trampa', t: 'No confundas **channel** (cuántos **módulos** a la vez) con **rank** (cuántos bits se leen de **un** módulo). Acceder a un solo módulo cada vez es **Single Channel**, no Single Rank.' },
      ],
      ejercicios: [
        { tipo: 'test', e: true, profe: true, enunciado: 'Dual Channel permite acceder a la vez a…', opciones: ['Dos módulos de RAM', 'Dos procesadores', 'Dos discos duros', 'Dos tarjetas gráficas'], ok: 0 },
        { tipo: 'test', e: true, profe: true, enunciado: 'Para que funcione el Dual Channel hace falta, sobre todo, que…', opciones: ['El chipset lo permita', 'Haya un SSD M.2', 'La RAM sea DDR6', 'El procesador tenga 8 núcleos'], ok: 0 },
        { tipo: 'test', e: true, profe: true, enunciado: 'Placa con 4 ranuras: para Dual Channel con dos módulos, los pones en…', opciones: ['La 1 y la 3', 'La 1 y la 2', 'La 3 y la 4', 'Cualquier pareja'], ok: 0 },
        { tipo: 'test', e: true, profe: true, enunciado: 'Quieres 32 GB y la placa admite Dual Channel. Lo mejor es poner…', opciones: ['Dos módulos iguales de 16 GB', 'Un módulo de 32 GB', 'Uno de 16 GB y dos de 8 GB de otra marca', 'Cuatro de 8 GB de marcas distintas'], ok: 0 },
        { tipo: 'test', e: true, enunciado: 'Un módulo Dual Rank lee a la vez…', opciones: ['128 bits (64 de cada cara)', '64 bits', 'Dos módulos', '32 bits'], ok: 0 },
        { tipo: 'clasificar', enunciado: '¿Es de channel o de rank?', grupos: ['Channel', 'Rank'], items: [['Dos módulos a la vez', 0], ['64 bits de cada cara', 1], ['Etiqueta 2Rx8', 1], ['Ranuras del mismo color', 0]] },
      ],
    },
    {
      id: 'discos', titulo: 'Almacenamiento secundario', esencial: true, min: 14,
      resumen: [
        'Permanente. Tipos: **magnético** (HDD, disquetes, cintas), **estado sólido** (SSD, SD, pendrive), **óptico** (CD, DVD, Blu-ray). Magnetoóptico (Zip, MiniDisc): obsoleto.',
        'HDD: **mecánico**, con motor. Plato, cara (2 por plato), **pista** (circunferencias), **sector** (parte de una pista), **sector geométrico** (pistas diferentes), **clúster** (misma pista), **cilindro** (misma pista en todos los platos; no existe físicamente), una cabeza L/E por cara.',
        'Un fichero ocupa en disco, como mínimo, **un sector**.',
        'SSD: sin partes mecánicas, **SATA o M.2**, mucho más rápido.',
        'Ópticos: láser; menor longitud de onda → más capacidad. CD 700 MB · DVD (rojo) 4,7 GB · **Blu-ray** (azul) 50 GB (100 GB triple capa).',
      ],
      teoria: [
        { tabla: [['Tipo', 'Ejemplos'], ['Magnético', 'Disco duro HDD, disquetes, cintas'], ['Estado sólido (eléctrico)', 'SSD, tarjetas SD, pendrive'], ['Óptico', 'CD, DVD, Blu-ray'], ['Magnetoóptico (obsoleto)', 'Discos Zip, MiniDisc']] },
        { p: 'El **HDD** (*Hard Disk Drive*) es **mecánico**: piezas que funcionan coordinadas gracias a un **motor**, que gira los platos y mueve los cabezales. Se conecta por IDE (antiguo) o SATA.' },
        { widget: 'disco' },
        { p: 'El **SSD** (*Solid State Disk*) no tiene partes mecánicas: solo chips de memoria soldados a una PCB. Conexión **SATA o M.2**; acceso, lectura y escritura muy superiores a un HDD.' },
        { tabla: [['Disco', 'Láser', 'Capacidad'], ['CD', 'Mayor longitud de onda', '700 MB'], ['DVD', 'Rojo', '4,7 GB'], ['Blu-ray', 'Azul (menor longitud de onda)', '50 GB (100 GB triple capa)']] },
        { caja: 'truco', t: 'Blu-ray viene de *Blue ray* (rayo azul), escrito **sin e**. Su rival, el HD DVD de Toshiba, desapareció.' },
      ],
      ejercicios: [
        { tipo: 'test', e: true, enunciado: 'Los sectores contiguos de la misma pista forman…', opciones: ['Un clúster', 'Un sector geométrico', 'Un cilindro', 'Una cara'], ok: 0 },
        { tipo: 'test', e: true, enunciado: 'Un disco duro con 3 platos tiene cabezas de L/E…', opciones: ['6', '3', '12', '1'], ok: 0, explicacion: '2 caras por plato, una cabeza por cara.' },
        { tipo: 'clasificar', e: true, enunciado: '¿Qué tipo de almacenamiento es?', grupos: ['Magnético', 'Estado sólido', 'Óptico'], items: [['HDD', 0], ['Pendrive', 1], ['Blu-ray', 2], ['Tarjeta SD', 1], ['Cinta', 0], ['DVD', 2]] },
        { tipo: 'test', e: true, enunciado: 'El Blu-ray tiene más capacidad que el DVD porque su láser…', opciones: ['Tiene menor longitud de onda', 'Es rojo', 'Es magnético', 'Gira más rápido'], ok: 0 },
        { tipo: 'test', enunciado: 'Un fichero de 1 byte ocupa en disco, como mínimo…', opciones: ['Un sector', '1 byte', 'Un clúster entero de 1 MB', 'Una pista'], ok: 0 },
      ],
    },
    {
      id: 'particiones', titulo: 'Particiones, MBR, GPT y formateo', esencial: true, profe: true, min: 14,
      resumen: [
        'Partición = **división lógica** del disco, hecha **por software**.',
        '**MBR** (*Master Boot Record*, BIOS antiguas): **4 primarias, o 3 + 1 extendida**. Primaria hasta **2 TB**, ahí va el SO. Extendida: solo 1, con hasta **23 lógicas** (para datos).',
        '**GPT** (*GUID Partition Table*, UEFI): hasta **128** particiones en Windows. Guarda un MBR al principio: las herramientas antiguas ven **una sola partición**.',
        'Sistemas de archivos: **NTFS** (Windows, el predominante), **FAT32** (antiguo; ficheros de **4 GB** como máximo), **Ext4** (Linux).',
        '**Formatear** = dar un sistema de archivos a una partición; borra lo que hubiera.',
      ],
      teoria: [
        { caja: 'profe', t: '**MBR y GPT** entran: diferencias y tipos de partición en MBR. También suele caer el FAT32 y su límite de 4 GB.' },
        { tabla: [['', 'MBR', 'GPT'], ['Nombre', 'Master Boot Record', 'GUID Partition Table'], ['Para', 'BIOS antiguas', 'UEFI'], ['Máximo', '4 primarias (o 3 + 1 extendida)', '128 en Windows']] },
        { widget: 'particiones' },
        { tabla: [['Partición MBR', 'Para qué'], ['Primaria', 'Máximo 4, de hasta 2 TB. Ahí se instala un SO; en la BIOS (*Boot Sequence*) eliges con cuál arrancar'], ['Extendida', 'Solo 1; ocupa el hueco de una primaria. Admite hasta 23 lógicas'], ['Lógica', 'Dentro de la extendida, para guardar archivos']] },
        { tabla: [['Sistema de archivos', 'SO', 'Nota'], ['NTFS', 'Windows', 'El predominante'], ['FAT32', 'Windows', 'Ficheros de 4 GB como máximo; en desuso'], ['Ext4', 'Linux', 'Versión actual de Ext']] },
        { caja: 'extra', t: '¿Adónde va la información al formatear? En un formateo **rápido** solo se crea un índice nuevo y vacío: los datos siguen en el disco hasta que se escriben encima (por eso se pueden recuperar). El **completo** escribe ceros. En un SSD, el comando TRIM los borra de verdad.' },
      ],
      ejercicios: [
        { tipo: 'test', e: true, profe: true, enunciado: 'En un disco MBR puedes tener como máximo…', opciones: ['4 primarias, o 3 primarias y 1 extendida', '128 primarias', '1 primaria y 23 extendidas', '4 primarias y 4 extendidas'], ok: 0 },
        { tipo: 'test', e: true, profe: true, enunciado: 'Las particiones lógicas…', opciones: ['Van dentro de la extendida y sirven para guardar archivos', 'Son donde se instala el SO', 'Solo existen en GPT', 'Ocupan el hueco de una primaria'], ok: 0 },
        { tipo: 'test', e: true, profe: true, enunciado: 'Una herramienta antigua que solo entiende MBR, al leer un disco GPT, ve…', opciones: ['Una sola partición que ocupa todo el disco', 'Las 128 particiones', 'Cuatro primarias', 'Un disco sin formatear'], ok: 0 },
        { tipo: 'test', e: true, profe: true, enunciado: 'Quieres guardar un vídeo de 6 GB en un pendrive. No podrás si está formateado en…', opciones: ['FAT32', 'NTFS', 'Ext4', 'Ninguno: cabe en todos'], ok: 0 },
        { tipo: 'clasificar', e: true, profe: true, enunciado: '¿MBR o GPT?', grupos: ['MBR', 'GPT'], items: [['Hasta 128 particiones en Windows', 1], ['BIOS antiguas', 0], ['Extendida con hasta 23 lógicas', 0], ['UEFI', 1], ['Master Boot Record', 0], ['GUID Partition Table', 1]] },
        { tipo: 'test', e: true, enunciado: 'Formatear una partición es…', opciones: ['Darle un sistema de archivos, borrando lo que hubiera', 'Dividir el disco en dos', 'Ordenar los archivos sin borrarlos', 'Convertirla en extendida'], ok: 0, explicacion: 'Dividir el disco es particionar; ordenar archivos sin borrarlos es desfragmentar.' },
        { tipo: 'escribe', enunciado: '¿Cuántos GB puede ocupar, como máximo, un fichero en FAT32?', respuesta: ['4', '4gb', '4 gb'] },
      ],
    },
  ],
  juegos: [
    { id: 't6-particionador', tipo: 'rapido', titulo: 'El particionador', meta: 120, tiempo: 75, gen: particionador, desc: 'Casos de particiones, Dual Channel y discos: resuelve cada uno antes de que se acabe el tiempo.' },
  ],
};
