# Mi campus · DAM

Web para estudiar el primer curso de **DAM** (Desarrollo de Aplicaciones Multiplataforma) y llevar el control del progreso: teoría por temas, tests, repaso con tarjetas, fallos, exámenes, entregas y notas.

**👉 [Abrir Mi campus](https://gonzaloading.github.io/web-estudio/)**

Funciona en el navegador, se puede instalar como app en el móvil y en el ordenador, y sigue funcionando sin conexión.

## Qué tiene

| Apartado | Para qué sirve |
|---|---|
| **Inicio** | Resumen del día: racha, repaso de hoy, próximos exámenes y entregas, fallos y últimas notas. |
| **Asignaturas** | La teoría de cada asignatura, tema a tema. Cada apartado acaba con su test y cada tema trae tarjetas de repaso (y ejercicios en las asignaturas prácticas). |
| **Test** | La forma principal de estudiar: tests de todo, de una asignatura, de un tema o solo de las falladas, con la evolución de aciertos. |
| **Plan de repaso** | *Active recall* y repaso espaciado: si aciertas una tarjeta tarda más en volver (1 → 3 → 7 → 15 → 30 días); si fallas, vuelve mañana. |
| **Temas** | Todos los temas ordenados por prioridad: lo importante y lo pendiente, primero. |
| **Mis fallos** | Cada pregunta fallada se guarda aquí hasta que la aciertes. |
| **Historial** | Racha, actividad de los últimos días y cada sesión de estudio. |
| **Exámenes y trabajos** | Calendario con cuenta atrás, entregas y botón para añadirlos al Calendario de Apple o a Google Calendar. |
| **Notas** | Registro de las notas de cada asignatura. |
| **Ajustes y copia** | Tema claro u oscuro, sincronización entre dispositivos y copia de seguridad. |

Asignaturas: Base de datos, Programación, Lenguaje de marcas, Sistemas informáticos, Entornos de desarrollo, Inglés y Sostenibilidad.

## Instalarla como app

- **iPhone:** abre la web en Safari → **Compartir** → **Añadir a pantalla de inicio**.
- **Android y ordenador (Chrome o Edge):** pulsa el icono de instalar de la barra de direcciones.

## Tus datos

- El progreso (racha, repasos, fallos, notas, exámenes…) se guarda **en el navegador de cada dispositivo**, no en ningún servidor.
- Para tenerlo igual en el móvil y en el ordenador: **Ajustes y copia → Sincronizar dispositivos**. Se guarda en un *gist* secreto de tu propia cuenta de GitHub, con una clave que solo tiene permiso para gists.
- También puedes descargar una copia de seguridad en **Exportar / importar** y cargarla después.

## Cómo está hecha

HTML, CSS y JavaScript sin frameworks ni paso de compilación. Es una PWA con *service worker* para funcionar sin conexión.

```
campus/            La web (es lo único que se publica)
├── index.html
├── css/           Estilos
├── js/            Lógica de la app; cada apartado está en js/vistas/
├── data/          Lista de asignaturas
├── contenido/     La teoría: un .md por tema y un temas.json por asignatura
├── icons/
├── sw.js          Service worker (modo sin conexión)
└── AGENTS.md      Cómo añadir y mejorar temas
herramientas/      Scripts para sacar el texto de los PDF y crear diagramas SVG
bocetos/           Pruebas de diseño
```

Los apuntes originales del profesor (`recursos/`) **no se suben** al repositorio: están en `.gitignore`.

## Verla en local

```bash
cd campus
python3 -m http.server 8000
```

Abre <http://localhost:8000>. Necesita un servidor: abriendo `index.html` con doble clic no funciona.

## Publicar cambios

Cada `git push` a `main` que toque `campus/` la publica sola en GitHub Pages en un par de minutos (`.github/workflows/publicar.yml`).

## Añadir teoría

Los temas nuevos se añaden solo dentro de `campus/contenido/`, sin tocar el código de la web. Los pasos (extraer el PDF, mejorar el tema, escribir los tests y las tarjetas, crear diagramas) están en [`campus/AGENTS.md`](campus/AGENTS.md).
