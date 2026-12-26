# Teaching English

Web con un inicio y cuatro apartados: Theory, Personal interpretation, Common mistakes y Lesson plan. Está publicada en https://luizapro.github.io/teaching-english/ (repositorio `LuizaPro/teaching-english`). Cada push a `main` pasa las pruebas y la publica sola con GitHub Actions (`.github/workflows/publicar.yml`).

Es de Luiza, con todos los derechos reservados: ver `LICENSE`. Las fuentes llevan su propia licencia (SIL OFL 1.1) en `web/fuentes`.

El inicio cabe en una pantalla y no se desplaza: arriba están el título y el menú, una cajonera con un cajón por apartado, y abajo un dibujo de la clase. El menú se repite en cada apartado.

Está en inglés y en español. La bandera que hay junto al título cambia de idioma, y la web recuerda el que se eligió. El texto en inglés está en el HTML y el español va en los atributos `data-es` (y `data-es-alt`, `data-es-label` y `data-es-href` para imágenes, etiquetas y enlaces); lo cambia `web/idioma.js`. Al añadir texto nuevo, hay que ponerle también su `data-es`.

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
| Lesson plan | `lesson-plan.html` | Su lesson plan bueno, cuando lo pase (ahora solo está el PDF de C1) |

En Common mistakes está su lesson plan real: tres hojas copiadas de las suyas, solo lo impreso y como texto (`.hoja`), en inglés y en español. Se ven de una en una.

Debajo de la cabecera de Common mistakes y de Lesson plan hay una tarjeta que abre el cuaderno de C1 Advanced en PDF, sin contraseña: 20 fichas con ejercicios y soluciones, en inglés (`web/c1-advanced.pdf`) y con las instrucciones en español (`web/c1-advanced.es.pdf`); se abre uno u otro según la bandera. Son ejercicios propios, adaptados del libro que usa Luiza (*Gold C1 Advanced*, Pearson), y cada ficha dice de qué página sale. El contenido se escribe en `cuaderno-c1.mjs`; después de cambiarlo, `node cuaderno-c1.mjs` rehace los dos PDF y la miniatura (hace falta Chrome). Si cambia el número de páginas, hay que ponerlo en la tarjeta de las dos páginas: `npm test` avisa.

El diseño está explicado en `DESIGN.md`.

## Comprobar

`npm test`: arranca el servidor y comprueba que todas las páginas, enlaces, imágenes y letras cargan, y que no se puede leer nada fuera de `web/`.
