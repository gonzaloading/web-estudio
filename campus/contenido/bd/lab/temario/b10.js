// B10 · Parte práctica: cómo hacer un diagrama E/R de examen, paso a paso (UD 2, ejercicios 20–32 y «Ejercicios ER»).
export default {
  num: 10, tema: 2, practica: true, titulo: 'Diagramas E/R paso a paso', corto: 'Diagramas E/R', color: '#3ddc97', colorClaro: '#0b7a4b',
  desc: 'El método para leer un enunciado y sacar el diagrama E/R sin dejarte nada, los errores que más quitan puntos y los diagramas de tipo examen.',
  lecciones: [
    {
      id: 'metodo', titulo: 'El método en 6 pasos', pag: '50–62', esencial: true, min: 12,
      resumen: [
        '1) **Subraya** los **sustantivos** (posibles entidades y atributos) y los **verbos** (posibles relaciones).',
        '2) **Entidades**: los sustantivos de los que se guarda **más de un dato** o que se relacionan con otros. Cada una con su **clave**.',
        '3) **Relaciones**: un **rombo** por cada verbo que una dos entidades. Verbo en presente.',
        '4) **Participaciones**: las **dos preguntas** en cada relación; luego la **cardinalidad** con los máximos.',
        '5) **Atributos**: cada dato en su sitio (entidad o relación), con su tipo (clave, opcional, compuesto).',
        '6) **Casos especiales**: débiles (E/I), jerarquías (total/parcial, exclusiva/inclusiva), reflexivas. Y **repasa** el enunciado frase a frase.',
      ],
      teoria: [
        { p: 'En el examen hay **2 diagramas** del Tema 2. No hace falta inspiración: hace falta **método**. Así se hace con cualquier enunciado.' },
        { ol: ['**Lee entero y subraya.** Sustantivos → posibles **entidades** o **atributos**. Verbos que unen dos sustantivos → posibles **relaciones**.', '**Decide las entidades.** Es entidad si de ella se guardan **varios datos** o se relaciona con otras; si solo describe a otra cosa, es **atributo**. Nombre en **singular** y en mayúsculas. Ponle su **clave** (subrayada); si el enunciado no da ninguna, invéntala (cod_…).', '**Dibuja las relaciones.** Un **rombo** por cada asociación, con un **verbo en presente** (evita «tiene» salvo en las débiles). Mira si alguna es **reflexiva** (la misma entidad dos veces) o **ternaria**.', '**Pon participaciones y cardinalidad.** En cada relación, las **dos preguntas**: «fijado **un** A, ¿cuántos B como mínimo y como máximo?» y al revés. Luego la cardinalidad con los **máximos**.', '**Coloca los atributos.** Cada dato del enunciado en su entidad, o en la **relación** si necesita a las dos (fechas, notas, horas, precios de un momento). Marca **opcionales** (línea de puntos) y **compuestos** (elipse doble).', '**Casos especiales y repaso.** ¿Hay **débiles**? («E» o «I», fuerte con (1,1)). ¿Hay «tipos de» algo con datos distintos? → **jerarquía** (total/parcial, exclusiva/inclusiva y atributo discriminante). Por último, **relee el enunciado frase a frase** y comprueba que cada dato está en el dibujo.'] },
        { caja: 'ejemplo', t: '«Un **gimnasio** tiene **salas** de las que se guarda el **número**, los **metros** y el **tipo** (cardio, general, muscular). Los **socios** (número, nombre, dirección…) **asisten** a **clases** que imparte un **monitor** en una sala…» → Entidades: SALA, SOCIO, CLASE, MONITOR. «tipo» de sala es un **atributo** (un dominio por extensión), no una jerarquía, porque cada tipo no tiene datos propios. Relaciones: SOCIO **asiste** CLASE (N:M), MONITOR **imparte** CLASE (1:N), CLASE **se imparte en** SALA (1:N). Lo tienes entero en el ejercicio 26.' },
        { h: 'Lo que más puntos quita' },
        { tabla: [['Error', 'Cómo evitarlo'], ['Participaciones **al revés**', 'Escribe la frase entera: «un socio asiste a (0,n) clases» → el (0,n) va junto a CLASE.'], ['Entidad **sin clave**', 'Toda entidad lleva al menos un atributo subrayado (las débiles con «I», clave parcial).'], ['Atributo de relación metido en una entidad', 'Si el dato cambia con cada pareja (la nota de un alumno en un módulo), va en el rombo.'], ['Una relación con nombre vago', 'TIENE, HACE, POSEE → busca el verbo concreto del enunciado.'], ['Repetir atributos heredados', 'En una jerarquía, los comunes solo en la superclase.'], ['Dejarse datos del enunciado', 'Último paso: tachar en el enunciado cada dato que ya está dibujado.']] },
        { caja: 'clave', t: 'Puntuación orientativa de cada diagrama en el examen de prueba del laboratorio (3 puntos): **entidades** 0,75 · **relaciones** 0,75 · **participaciones y cardinalidades** 0,75 · **atributos y claves** 0,5 · **casos especiales** 0,25.' },
        { caja: 'nota', t: 'Las **soluciones** de los diagramas de este laboratorio **no son del profesor**: están hechas siguiendo la notación de tus apuntes, y cuando el enunciado deja algo abierto se dice en «**Supuestos**». En un examen real, si algo es ambiguo, **escribe tu supuesto** al lado del diagrama: es lo que se suele valorar.' },
      ],
      ejercicios: [
        { tipo: 'ordenar', e: true, enunciado: 'Ordena los pasos del método.', lineas: ['Leer y subrayar sustantivos y verbos', 'Decidir las entidades y sus claves', 'Dibujar las relaciones', 'Poner participaciones y cardinalidad', 'Colocar los atributos', 'Casos especiales y repasar el enunciado'] },
        { tipo: 'test', e: true, nivel: 2, enunciado: '«De cada **película** se guarda el título y el **país**.» Si del país no se guarda nada más, el país es…', opciones: ['Un atributo de PELÍCULA', 'Una entidad', 'Una relación', 'Una subclase de PELÍCULA'], ok: 0 },
        { tipo: 'test', e: true, nivel: 2, enunciado: '«Un **artista** trabaja en varias **atracciones** y se guarda el **sueldo** que cobra **en cada una**.» ¿Dónde va el sueldo?', opciones: ['En la relación entre ARTISTA y ATRACCIÓN', 'En ARTISTA', 'En ATRACCIÓN', 'En una entidad SUELDO'], ok: 0, explicacion: 'Cambia con cada pareja artista–atracción.' },
        { tipo: 'test', nivel: 2, enunciado: '«De cada **sala** se guarda el tipo: cardio, general o muscular.» ¿Cómo lo modelas, si los tipos no tienen datos propios?', opciones: ['Como un atributo «tipo» de SALA', 'Como una jerarquía con tres subclases', 'Como tres entidades relacionadas con SALA', 'Como una entidad débil TIPO'], ok: 0 },
        { tipo: 'test', nivel: 2, enunciado: 'En un diagrama, una entidad no tiene ningún atributo subrayado. ¿Qué pasa?', opciones: ['Está mal: toda entidad necesita al menos un atributo clave', 'Nada: la clave es opcional', 'Que es una entidad débil', 'Que es una subclase'], ok: 0, explicacion: 'Las subclases heredan la clave de la superclase; si no es subclase, le falta.' },
      ],
      diagramas: ['u20', 'u21', 'u22', 'u23', 'u26', 'u31', 'u32', 'er1', 'er2', 'u24', 'u27', 'u30', 'er3'],
    },
  ],
  juegos: [
    {
      id: 'pasos', titulo: 'Ordena: de enunciado a diagrama', tipo: 'orden', meta: 120,
      desc: 'Ordena los pasos de cada proceso del Tema 2 lo más rápido que puedas. 5 rondas.',
      secuencias: [
        { titulo: 'Hacer un diagrama E/R', pasos: ['Subrayar sustantivos y verbos', 'Entidades y claves', 'Relaciones', 'Participaciones y cardinalidad', 'Atributos', 'Casos especiales y repaso'] },
        { titulo: 'Los modelos, en orden', pasos: ['Conceptual (E/R)', 'Lógico (relacional)', 'Físico (SQL, DDL)'] },
        { titulo: 'Diseñar una base de datos', pasos: ['Reuniones con los futuros usuarios', 'Documento SRS', 'Modelo conceptual', 'Modelo lógico', 'Modelo físico'] },
        { titulo: 'Calcular la cardinalidad', pasos: ['Fijar una ocurrencia de A', 'Mínimo y máximo de B → junto a B', 'Fijar una ocurrencia de B', 'Mínimo y máximo de A → junto a A', 'Coger los dos máximos'] },
        { titulo: 'Decidir si una entidad es débil', pasos: ['¿Tiene sentido sin la fuerte?', 'Si no: es débil (rectángulo doble)', '¿Se identifica sola?', 'Sí → «E»; no → «I»', 'Poner (1,1) junto a la fuerte'] },
        { titulo: 'Dibujar una jerarquía', pasos: ['Superclase con los atributos comunes', 'Triángulo unido a la superclase', 'Subclases con sus atributos propios', 'Círculo si es total y arco si es exclusiva', 'Atributo discriminante'] },
      ],
    },
  ],
};
