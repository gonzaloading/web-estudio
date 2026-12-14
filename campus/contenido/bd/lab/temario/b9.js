// B9 · Modelo E/R ampliado: superclase, subclase, especialización y generalización (UD 2, diapositivas 44–49).
export default {
  num: 9, tema: 2, titulo: 'Modelo E/R ampliado: jerarquías', corto: 'E/R ampliado', color: '#a5b4fc', colorClaro: '#4338ca',
  desc: 'Superclases y subclases, herencia de atributos, «ES UN», y las especializaciones total o parcial, exclusiva o inclusiva.',
  lecciones: [
    {
      id: 'jerarquias', titulo: 'Superclases, subclases y tipos de especialización', pag: '44–49', esencial: true, min: 13,
      resumen: [
        'El **E/R ampliado** (o **extendido**) añade **subclase**, **superclase**, **especialización** y **generalización**.',
        'E es **generalización** de E1…En si **cada ocurrencia** de ellas **es también** una ocurrencia de E. Las subclases **heredan todos los atributos** de la superclase y pueden tener **los suyos**. Relación «**ES UN**».',
        'Se dibuja con un **triángulo unido a la superclase**, con un **atributo** que indica cómo interpretar la relación (el discriminante).',
        '**Exclusiva**: cada ocurrencia en **una sola** subclase → **arco** a continuación del triángulo · **inclusiva**: en **varias a la vez**.',
        '**Total**: la superclase tiene que materializarse **obligatoriamente** en alguna subclase → **círculo antes** del triángulo · **parcial**: puede ser **otra cosa** que no está en el modelo.',
      ],
      teoria: [
        { p: 'El **modelo E/R ampliado** (o **extendido**) incorpora todo lo del E/R y añade cuatro conceptos: **superclase**, **subclase**, **especialización** y **generalización**.' },
        { ul: ['Una entidad **E** es una **generalización** de E1, E2… En si **cada ocurrencia** de esas entidades **es también** una ocurrencia de E. Al revés, E1… En son **especializaciones** de E.', 'La entidad genérica E es la **superclase**; las concretas, las **subclases**.', 'Todos los **atributos** de la superclase se **heredan** en las subclases. Además, cada subclase puede tener **sus propios atributos**.', 'Las subclases tienen con la superclase una relación del tipo «**ES UN**»: un alumno **es una** persona.'] },
        { p: 'Se dibuja con un **triángulo unido a la superclase**. A la relación se le adjunta un **atributo** que indica cómo se interpreta (por ejemplo «puesto» o «tipo»).' },
        { er: { E: { EMPLEADO: { x: 0, y: 0, at: ['*dni', 'nombre'], lado: 'n' }, DIRECTIVO: { x: -250, y: 190, at: ['departamento'], lado: 's' }, TECNICO: { x: 0, y: 190, n: 'TÉCNICO' }, COMERCIAL: { x: 250, y: 190, at: ['porcentaje_comision'], lado: 's' } }, H: [{ sup: 'EMPLEADO', x: 0, y: 95, sub: ['DIRECTIVO', 'TECNICO', 'COMERCIAL'], total: true, excl: true, attr: 'puesto' }] }, pie: 'Del ejercicio 19: el **dni** y el **nombre** solo se dibujan en EMPLEADO (se heredan). **Círculo** antes del triángulo = **total**; **arco** después = **exclusiva**; **puesto** = atributo que dice de qué subclase es cada empleado.' },
        { h: 'Los cuatro tipos de especialización' },
        { tabla: [['Tipo', 'Significa', 'Se dibuja'], ['**Exclusiva**', 'Cada ocurrencia de la superclase solo puede estar en **una** de las subclases', '**Arco** a continuación del triángulo'], ['**Inclusiva**', 'Una ocurrencia puede estar **a la vez** en **varias** subclases', 'Sin arco'], ['**Total**', 'La superclase tiene que materializarse **obligatoriamente** en una de las subclases', '**Círculo antes** del triángulo'], ['**Parcial**', 'La superclase puede materializarse en **otras entidades** que no están en el modelo', 'Sin círculo']] },
        { widget: 'jerarquia' },
        { caja: 'truco', t: 'El **círculo** va **antes** (entre la superclase y el triángulo) y dice **total**: «**todo** el mundo está **dentro**». El **arco** va **después** (entre el triángulo y las subclases) y dice **exclusiva**: «**solo una**». Son dos preguntas **independientes**: hay jerarquías total-inclusiva, parcial-exclusiva…' },
        { caja: 'trampa', t: 'Los atributos **heredados no se repiten** en las subclases: el dni va **solo** en la superclase. Y si una subclase tiene una **relación propia** (TÉCNICO manipula MÁQUINA), la línea sale **de la subclase**, no de la superclase.' },
        { caja: 'extra', t: 'Si una subclase no tiene atributos ni relaciones propios, muchas veces basta con un **atributo** «tipo» en la superclase. Las jerarquías merecen la pena cuando las subclases tienen datos o relaciones distintos.' },
      ],
      ejercicios: [
        { tipo: 'test', e: true, enunciado: '¿Qué indica un **círculo antes del triángulo**?', opciones: ['Especialización total', 'Especialización exclusiva', 'Especialización parcial', 'Especialización inclusiva'], ok: 0 },
        { tipo: 'test', e: true, enunciado: '¿Qué indica un **arco a continuación del triángulo**?', opciones: ['Especialización exclusiva', 'Especialización total', 'Especialización inclusiva', 'Dependencia de existencia'], ok: 0 },
        { tipo: 'test', e: true, enunciado: 'Las subclases y la superclase tienen una relación del tipo…', opciones: ['«ES UN»', '«TIENE»', '«PERTENECE A»', '«DEPENDE DE»'], ok: 0 },
        { tipo: 'clasificar', e: true, enunciado: 'Una persona del instituto puede ser **alumno**, **profesor** o las dos cosas, y también hay personas que no son ninguna (el conserje). ¿Qué es verdad de esta jerarquía?', grupos: ['Verdad', 'Mentira'], items: [['Es inclusiva', 0], ['Es parcial', 0], ['No lleva arco', 0], ['No lleva círculo', 0], ['Es exclusiva', 1], ['Es total', 1]] },
        { tipo: 'test', e: true, enunciado: 'Los atributos de la superclase…', opciones: ['Los heredan todas las subclases, que además pueden tener los suyos', 'Hay que repetirlos en cada subclase', 'Solo los hereda la primera subclase', 'Desaparecen al especializar'], ok: 0 },
        { tipo: 'test', nivel: 2, enunciado: 'Todo vehículo de la empresa es **o** camión **o** furgoneta, nunca las dos cosas ni otra. La especialización es…', opciones: ['Total y exclusiva', 'Parcial e inclusiva', 'Total e inclusiva', 'Parcial y exclusiva'], ok: 0 },
        { tipo: 'test', nivel: 2, enunciado: 'El triángulo de una jerarquía va unido a…', opciones: ['La superclase', 'La subclase más importante', 'El rombo de la relación', 'El atributo clave'], ok: 0 },
        { tipo: 'escribe', enunciado: '¿Cómo se llama el proceso de pasar de varias entidades concretas a una genérica (de ALUMNO y PROFESOR a PERSONA)?', respuesta: ['generalización', 'generalizacion'], placeholder: 'Una palabra' },
      ],
      diagramas: ['u19'],
    },
  ],
  juegos: [
    {
      id: 'jerarquias-rapido', titulo: '¿Total o parcial? ¿Exclusiva o inclusiva?', tiempo: 75, meta: 120,
      desc: 'Te sale una jerarquía y eliges sus **dos** características. **75 s**, 3 vidas y racha que multiplica.',
      grupos: ['Total y exclusiva', 'Total e inclusiva', 'Parcial y exclusiva', 'Parcial e inclusiva'],
      items: [
        ['Cada empleado es directivo, técnico o comercial (solo uno)', 0, 'Todos tienen puesto (total) y solo uno (exclusiva).'], ['Un vehículo es coche o moto, nada más', 0], ['Una cuenta es corriente o de ahorro, siempre una', 0],
        ['Todo socio del club es jugador, entrenador o ambos', 1, 'Todos están en alguna (total) y pueden estar en las dos (inclusiva).'], ['Todo artista del circo es payaso, malabarista o varias cosas', 1],
        ['Algunas personas son alumnos o profesores (nunca las dos); otras, ninguna', 2], ['Un animal de la clínica puede ser perro o gato, pero también otros', 2, 'Hay otros animales (parcial) y no se es perro y gato a la vez (exclusiva).'],
        ['Una persona puede ser alumno, profesor, las dos o ninguna', 3], ['Un empleado puede ser socio, cliente, las dos cosas o ninguna', 3],
      ],
    },
  ],
};
