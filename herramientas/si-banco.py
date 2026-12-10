"""Genera campus/contenido/sistemas/lab/banco.js (el examen aleatorio de SYS//LAB) con las preguntas de test
de los apuntes de examen de Sistemas informáticos del Drive: test/preguntas.txt, test/preguntas2.txt y dosier/preguntas.txt.

Uso: python3 herramientas/si-banco.py   (vuelve a ejecutarlo si añades preguntas en el Drive)
"""
import json
import pathlib
import sys

FUENTES = pathlib.Path.home() / "gt8gonzalo@gmail.com - Google Drive/Mi unidad/{DAM}/4. SISTEMAS INFORMÁTICOS/Apuntes examen/fuentes"
OUT = pathlib.Path(__file__).resolve().parent.parent / "campus/contenido/sistemas/lab/banco.js"

sys.path.insert(0, str(FUENTES))
import examen  # noqa: E402  (el mismo banco que examen-aleatorio-SI.html)

datos = examen.pool()
OUT.write_text("// Generado con herramientas/si-banco.py desde los apuntes de examen del Drive. No lo edites a mano.\n"
               "// r: apartado · t: tema · q: enunciado · o: opciones (la primera es la correcta) · e: explicación · n: 1 si son números (se ordenan)\n"
               "export const BANCO = " + json.dumps(datos, ensure_ascii=False, separators=(",", ":")) + ";\n", encoding="utf-8")
print(f"{len(datos)} preguntas → {OUT}")
