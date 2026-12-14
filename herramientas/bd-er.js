// Exporta los diagramas E/R de BD//LAB (campus/contenido/bd/lab/diagramas.js) como archivos .svg,
// con el mismo motor que usa la web (er.js). Sirve para los apuntes de examen del Drive.
// Uso (macOS, sin instalar nada):
//   osascript -l JavaScript herramientas/bd-er.js <carpeta de salida>            (los 31 diagramas de BD//LAB)
//   osascript -l JavaScript herramientas/bd-er.js <carpeta de salida> figuras.json  (otros: { id: { titulo, er } })
ObjC.import('Foundation');
function leer(ruta) {
  const s = $.NSString.stringWithContentsOfFileEncodingError(ruta, $.NSUTF8StringEncoding, null);
  if (!s || s.isNil()) throw new Error('No puedo leer ' + ruta);
  return ObjC.unwrap(s);
}
function escribir(ruta, texto) {
  $.NSString.alloc.initWithUTF8String(texto).writeToFileAtomicallyEncodingError(ruta, true, $.NSUTF8StringEncoding, null);
}
// los módulos ES pasan a ser código normal: export const → var, export function → function
const sinExport = src => src.replace(/^export const /gm, 'var ').replace(/^export function /gm, 'function ').replace(/^import .*$/gm, '');

function run(argv) {
  const yo = $.NSString.stringWithString(ObjC.unwrap($.NSProcessInfo.processInfo.arguments).map(a => ObjC.unwrap(a)).find(a => a.endsWith('bd-er.js')) || 'herramientas/bd-er.js');
  const base = ObjC.unwrap(yo.stringByDeletingLastPathComponent.stringByDeletingLastPathComponent) || '.';
  const lab = (base === '' ? '.' : base) + '/campus/contenido/bd/lab/';
  const salida = argv[0] || '.';
  $.NSFileManager.defaultManager.createDirectoryAtPathWithIntermediateDirectoriesAttributesError(salida, true, $(), null);
  (0, eval)(sinExport(leer(lab + 'er.js')));
  (0, eval)(sinExport(leer(lab + 'diagramas.js')));
  // «cuadrado»: lienzo cuadrado, para ver los diagramas enteros con qlmanage (vista previa)
  const cuadrar = svg => svg.replace(/viewBox="0 0 (\d+) (\d+)" width="\d+" height="\d+"/, (m, w, h) => {
    const l = Math.max(+w, +h); return `viewBox="${(+w - l) / 2} ${(+h - l) / 2} ${l} ${l}" width="${l}" height="${l}"`; });
  // «figuras.json»: en vez de los diagramas de BD//LAB, dibuja los de ese archivo ({ id: { titulo, er } })
  const lista = argv[1] && argv[1].endsWith('.json')
    ? Object.entries(JSON.parse(leer(argv[1]))).map(([id, d]) => ({ id, ...d }))
    : DIAGRAMAS;
  const n = lista.map(d => { const svg = dibujarER(d.er, { titulo: d.titulo }); escribir(`${salida}/${d.id}.svg`, argv[1] === 'cuadrado' ? cuadrar(svg) : svg); return d.id; });
  // con los de BD//LAB, también sus enunciados, pistas, supuestos y claves (los lee diagramas.py de los apuntes)
  if (lista === DIAGRAMAS) escribir(`${salida}/diagramas.json`, JSON.stringify(DIAGRAMAS.map(({ er, ...resto }) => resto), null, 1));
  return `${n.length} diagramas → ${salida}`;
}
