# Teaching English

Web con un inicio y cuatro apartados: Theory, Personal interpretation, Common mistakes y Lesson plan. Está publicada en https://luizapro.github.io/teaching-english/ (repositorio `LuizaPro/teaching-english`). Cada push a `main` pasa las pruebas y la publica sola con GitHub Actions (`.github/workflows/publicar.yml`).

Es de Luiza, con todos los derechos reservados: ver `LICENSE`. Las fuentes llevan su propia licencia (SIL OFL 1.1) en `web/fuentes`.

El inicio cabe en una pantalla y no se desplaza: arriba están el título y el menú, una cajonera con un cajón por apartado, y abajo un dibujo de la clase. El menú se repite en cada apartado.

Está en inglés y en español. La bandera que hay junto al título cambia de idioma, y la web recuerda el que se eligió. El texto en inglés está en el HTML y el español va en los atributos `data-es` (y `data-es-alt` y `data-es-label` para imágenes y etiquetas); lo cambia `web/idioma.js`. Al añadir texto nuevo, hay que ponerle también su `data-es`.

## Abrirla en local

Doble clic en `Abrir.cmd`. Se abre el navegador en http://127.0.0.1:4475 y queda una ventana minimizada con el servidor; al cerrarla, la web deja de estar disponible.

Desde una terminal: `npm start`.

## Qué hay en cada apartado

| Apartado | Fichero en `web/` | Qué falta |
|---|---|---|
| Inicio | `index.html` | Nada |
| Theory | `theory.html` | Los nombres y el contenido de las cuatro opciones (ahora «Option 1» a «Option 4», con «Coming soon») |
| Personal interpretation | `personal-interpretation.html` | Lo mismo |
| Common mistakes | `common-mistakes.html` | Los circulitos con las anotaciones de su lesson plan (dirá dónde va cada uno) |
| Lesson plan | `lesson-plan.html` | Su lesson plan correcto, en imagen, y sus notas |

En Common mistakes está su lesson plan real: tres hojas copiadas de las suyas, solo lo impreso y como texto (`.hoja`), en inglés y en español. El de Lesson plan (`web/imagenes/`) sigue siendo de ejemplo; los dibujos de la clase y de los lados, no (ver `DESIGN.md`). Para poner el suyo:
1. Copia la foto o el escaneo en `web/imagenes/` (JPG, PNG o SVG).
2. Cambia el nombre en el `src` de la página y pon en `width` y `height` el tamaño real de la imagen.
3. En `lesson-plan.html`, cada nota es un `<details class="punto">`: `--x` y `--y` dicen dónde va el número, en % del ancho y del alto de la imagen, y el texto va dentro de `<p class="nota">`. Con la clase `izq`, la nota se abre hacia la izquierda; úsala en los números que están cerca del borde derecho.

Las notas se abren de una en una. Para que se vayan quedando abiertas, quita `name="notas"`.

El diseño está explicado en `DESIGN.md`.

## Comprobar

`npm test`: arranca el servidor y comprueba que todas las páginas, enlaces, imágenes y letras cargan, y que no se puede leer nada fuera de `web/`.
