// T9 · Software (PDF 9). El tema 8 (seguridad y prevención de riesgos) no entra en ningún examen.
export default {
  num: 9, titulo: 'Software', corto: 'Software', color: '#c4b5fd', colorClaro: '#5b3cc4',
  desc: 'Licencias, sistemas operativos, programación, bases de datos, ofimática, malware y software colaborativo.',
  lecciones: [
    {
      id: 'licencias', titulo: 'El software y sus licencias', esencial: true, min: 10,
      resumen: [
        'Ningún programa está **100 % libre de errores** (salvo uno mínimo, como un «Hola, mundo»).',
        'En software, una prueba tiene **éxito** cuando **encuentra un error** (al revés que en un puente).',
        '**Privativo**: de pago, sin copiar ni distribuir sin permiso (Windows, videojuegos; **copyright**).',
        '**Libre**: se descarga y distribuye libremente; se modifica si además es **open source**, sin lucrarse (LibreOffice; **copyleft**). Libre **no** es gratis.',
        '**Freeware**: gratis, sin código fuente. **Shareware**: completo un tiempo, o para siempre con funciones limitadas.',
      ],
      teoria: [
        { p: 'El software es la **parte lógica**: todos los programas. No tiene sentido sin el hardware, ni al revés. Es **intangible**: el cliente no ve el trabajo que hay detrás de «un simple botón».' },
        { tabla: [['', 'Puente', 'Software'], ['Prueba satisfactoria', 'No hay errores: el puente aguanta', '**Se encuentra algún error**'], ['No satisfactoria', 'El puente se cae', 'No se encuentra ninguno: no se buscó bien']] },
        { tabla: [['Licencia', 'Qué permite', 'Ejemplo'], ['Privativo', 'Hay que pagar. No se puede copiar ni distribuir sin permiso', 'Windows, videojuegos (copyright)'], ['Libre', 'Se descarga y distribuye libremente. Se modifica si además es open source, sin lucrarse', 'LibreOffice (copyleft)'], ['Freeware', 'Gratuito, sin código fuente', ''], ['Shareware', 'Completo durante un tiempo, o para siempre con funciones limitadas', '']] },
        { caja: 'trampa', t: 'En *free software*, **free = libre**, no gratis. **Freeware** sí es gratuito.' },
      ],
      ejercicios: [
        { tipo: 'clasificar', e: true, enunciado: '¿Qué licencia es?', grupos: ['Privativo', 'Libre', 'Freeware', 'Shareware'], items: [['Windows', 0], ['LibreOffice', 1], ['Gratis, sin código fuente', 2], ['Completo 30 días y luego de pago', 3], ['Licencia copyleft', 1], ['Licencia copyright', 0]] },
        { tipo: 'test', e: true, enunciado: 'En «free software», «free» significa…', opciones: ['Libre', 'Gratis', 'Sin licencia', 'Sin errores'], ok: 0 },
        { tipo: 'test', e: true, enunciado: 'En el software, una prueba tiene éxito cuando…', opciones: ['Encuentra un error', 'No encuentra ningún error', 'El programa compila', 'El cliente la aprueba'], ok: 0 },
      ],
    },
    {
      id: 'so-programas', titulo: 'SO, programación, bases de datos y ofimática', esencial: true, min: 14,
      resumen: [
        'El **SO** controla todos los recursos: memoria, **planificación de la CPU** (qué procesos, en qué orden y cuánto tiempo), ficheros, red, seguridad y usuarios.',
        'Monousuario / multiusuario; monotarea / multitarea (**MS-DOS**: monousuario y monotarea). Cliente / **servidor** (Windows Server).',
        '**IDE** (Eclipse, IntelliJ) = editor + compilador o intérprete + plugins. **Compilador**: revisa todo y genera ejecutables (**Java**). **Intérprete**: línea a línea, sin compilar (**Python**).',
        'BBDD: ofimáticas (**Access**, pequeñas) y profesionales: relacionales con **SQL** (MySQL, PostgreSQL, Oracle, SQL Server) y **NoSQL** (MongoDB, Cassandra).',
        'Ofimática: procesador de textos (Word, Writer), hoja de cálculo (Excel, Calc), presentaciones (PowerPoint, Impress, Prezi). Un **editor** (VS Code, Bloc de notas) es solo texto plano.',
      ],
      teoria: [
        { tabla: [['Según', 'Tipo', 'Ejemplo'], ['Usuarios', 'Monousuario', 'MS-DOS'], ['', 'Multiusuario', 'Windows, Linux, macOS, Android, iOS'], ['Tareas', 'Monotarea', 'MS-DOS'], ['', 'Multitarea', 'Windows: varios procesos a la vez'], ['Estructura', 'Cliente', 'El de nuestro ordenador'], ['', 'Servidor', 'Windows Server: usuarios del servidor válidos en cualquier equipo']] },
        { widget: 'compila' },
        { tabla: [['Gestor de BBDD', 'Ejemplos'], ['Ofimático (pequeñas, no profesionales)', 'Access'], ['Profesional relacional (SQL)', 'MySQL, PostgreSQL, Oracle, SQL Server'], ['Profesional NoSQL', 'MongoDB, Cassandra']] },
        { caja: 'trampa', t: '**VS Code es un editor**, no un procesador de textos: solo texto plano, sin formato, imágenes ni tablas.' },
      ],
      ejercicios: [
        { tipo: 'test', e: true, enunciado: 'MS-DOS era un sistema operativo…', opciones: ['Monousuario y monotarea', 'Multiusuario y multitarea', 'Servidor', 'Monousuario y multitarea'], ok: 0 },
        { tipo: 'clasificar', e: true, enunciado: '¿Compilado o interpretado?', grupos: ['Compilador', 'Intérprete'], items: [['Java', 0], ['Python', 1], ['Genera un ejecutable', 0], ['Lee y ejecuta línea a línea', 1], ['Revisa errores léxicos y sintácticos antes', 0]] },
        { tipo: 'test', e: true, enunciado: 'Decidir qué procesos usan la CPU, en qué orden y cuánto tiempo es…', opciones: ['La planificación de la CPU', 'La gestión de ficheros', 'La caché', 'El chipset'], ok: 0 },
        { tipo: 'clasificar', enunciado: '¿Qué gestor de bases de datos es?', grupos: ['Ofimático', 'Relacional (SQL)', 'NoSQL'], items: [['Access', 0], ['MySQL', 1], ['Oracle', 1], ['MongoDB', 2], ['Cassandra', 2]] },
        { tipo: 'test', enunciado: 'Eclipse e IntelliJ son…', opciones: ['IDE', 'Compiladores sueltos', 'Sistemas operativos', 'Bases de datos'], ok: 0 },
      ],
    },
    {
      id: 'malware', titulo: 'Malware', esencial: true, min: 10,
      resumen: [
        'Malware = *malicious software*. **Virus no es sinónimo de malware**: es solo un tipo.',
        '**Virus**: ataca los archivos para destruirlos. **Gusano**: se autorreplica hasta llenar la memoria y bloquear el sistema.',
        '**Troyano**: no hace nada hasta un evento (una fecha); puede hacer casi cualquier cosa. **Keylogger**: registra las teclas.',
        '**Spyware**: no ataca, recopila datos y los envía. **Ransomware**: cifra tus datos y te chantajea (aunque pagues, suele llegar otro malware).',
        'Protección: antivirus y antimalware, como **Malwarebytes**.',
      ],
      teoria: [
        { tabla: [['Tipo', 'Qué hace'], ['Virus', 'Ataca los archivos para destruirlos'], ['Gusano', 'No destruye archivos: se autorreplica hasta llenar la memoria y bloquear (o ralentizar) el sistema'], ['Troyano', 'Parece no hacer nada hasta que salta un evento (una fecha). Puede hacer casi cualquier cosa, hasta formatear'], ['Keylogger', 'Registra las teclas pulsadas para robar datos y contraseñas'], ['Spyware', 'No ataca: recopila todos los datos que puede y los envía'], ['Ransomware', 'Cifra tus datos y te chantajea con la clave']] },
        { caja: 'truco', t: 'Gusano **llena** · troyano **espera** · ransomware **cifra y chantajea** · keylogger **teclas** · spyware **espía**.' },
      ],
      ejercicios: [
        { tipo: 'clasificar', e: true, enunciado: '¿Qué malware es?', grupos: ['Virus', 'Gusano', 'Troyano', 'Keylogger', 'Spyware', 'Ransomware'], items: [['Destruye archivos', 0], ['Se replica hasta llenar la memoria', 1], ['Espera a una fecha para activarse', 2], ['Roba contraseñas registrando teclas', 3], ['Recopila datos y los envía', 4], ['Cifra tus fotos y pide dinero', 5]] },
        { tipo: 'test', e: true, enunciado: '«Virus» y «malware»…', opciones: ['No son lo mismo: el virus es un tipo de malware', 'Son sinónimos', 'El malware es un tipo de virus', 'No tienen relación'], ok: 0 },
        { tipo: 'test', enunciado: 'Si pagas a un ransomware…', opciones: ['Con la clave suele llegar otro malware', 'Recuperas todo y se borra solo', 'Se convierte en spyware', 'Te devuelve el dinero'], ok: 0 },
      ],
    },
    {
      id: 'colaborativo', titulo: 'Colaborativo, acceso remoto y comercio', esencial: false, min: 8,
      resumen: [
        'Comunicación: **correo** (el más usado), grupos de noticias, **foros** (orden no cronológico), **blog** (cronológico descendente), wikis.',
        'Conferencia: **teleconferencia** (voz), **videoconferencia** (voz y vídeo), chat (texto), mensajería instantánea (WhatsApp, Signal).',
        'Acceso remoto: **TeamViewer** (los dos ven lo que pasa); **escritorio remoto** (IP, usuario y contraseña; interrumpe la sesión de origen). **Telnet** sin cifrar; **SSH** cifrado; PuTTY usa los dos.',
        '**E-commerce**: comprar y vender por Internet. **E-business**: eso más el resto de procesos de la empresa.',
      ],
      teoria: [
        { tabla: [['Herramienta', 'Lo que hay que saber'], ['TeamViewer', 'Controla otro equipo; los dos ven lo que pasa'], ['Escritorio remoto (Windows)', 'Con IP, usuario y contraseña. La sesión del equipo de origen se interrumpe'], ['Telnet', 'Sin cifrar: menos seguro'], ['SSH', '**Cifrado**'], ['PuTTY', 'Se conecta con los dos']] },
        { p: '**Redes sociales:** el problema principal es el anonimato que algunos usan para hacer mal uso. **Bluesky** (de Jack Dorsey, cofundador de Twitter): descentralizada, con portabilidad de datos y algoritmos abiertos.' },
      ],
      ejercicios: [
        { tipo: 'test', enunciado: 'El protocolo de acceso remoto cifrado es…', opciones: ['SSH', 'Telnet', 'HTTP', 'FTP'], ok: 0 },
        { tipo: 'clasificar', enunciado: '¿En qué orden aparecen los mensajes?', grupos: ['Cronológico descendente', 'No cronológico'], items: [['Blog', 0], ['Foro', 1]] },
        { tipo: 'test', enunciado: 'Comprar y vender por Internet más almacén, producción y finanzas es…', opciones: ['E-business', 'E-commerce', 'Una red social', 'Un ERP libre'], ok: 0 },
      ],
    },
  ],
  juegos: [
    {
      id: 't9-malware', tipo: 'rapido', titulo: 'Caza el malware', meta: 130, tiempo: 60,
      desc: 'Lee la descripción del ataque y di qué malware es. Rápido, antes de que cifre el disco.',
      grupos: ['Virus', 'Gusano', 'Troyano', 'Keylogger', 'Spyware', 'Ransomware'],
      items: [['Borra y destruye tus archivos', 0], ['Ataca los ficheros del sistema para dañarlos', 0], ['Se copia a sí mismo una y otra vez hasta bloquear el equipo', 1], ['No toca tus archivos, pero llena la memoria', 1],
        ['Un programa que parecía inofensivo se activa el 1 de enero', 2], ['Espera a un evento y luego puede hacer casi cualquier cosa', 2], ['Apunta todo lo que tecleas', 3], ['Te roba la contraseña del banco registrando las teclas', 3],
        ['Envía tu historial y tus datos a un servidor sin dañar nada', 4], ['Software espía que recopila todo lo que puede', 4], ['Tus fotos aparecen cifradas y piden bitcoins', 5], ['Chantaje: pagas o no recuperas tus datos', 5]],
    },
  ],
};
