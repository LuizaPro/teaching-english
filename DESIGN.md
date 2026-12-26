# Diseño

Sale de los croquis de Luiza. Esta es la tercera versión, con los retoques que pidió después de verla.

## Estructura

- Arriba, en el centro, el título en mayúsculas, sin recuadro y en negro (prueba de Luiza; puede cambiar de color): «Applied Linguistics for English Language Teaching» en inglés y «Lingüística aplicada a la enseñanza del inglés» en español.
- Pegado a la derecha del título está el botón de idioma, una bandera, que cambia la web entre inglés y español. En el ordenador va ahí y no en la esquina para no tapar el material escolar del lado derecho.
- **El móvil y el ordenador son la misma web.** Solo cambian el tamaño y la colocación de las piezas; nada se ve en uno y no en el otro. Todo cambio de diseño se aplica y se mira en los dos.
- Debajo, el menú: cuatro carpetas pequeñas, cada una con su pestaña. Es el mismo en todas las páginas.
- La portada ocupa una sola pantalla y no se desplaza: solo sirve para ver dónde pinchar.
  - A cada lado hay una rama de laurel grande que apunta hacia fuera. De ella sale material escolar pequeño que sube, desordenado y cada vez más pequeño, hasta la altura del título.
  - El lado izquierdo lleva siete piezas más que el derecho, puestas en los huecos que quedaban. El derecho ya estaba lleno y no se toca.
  - Abajo, en el centro y entre las dos ramas de laurel, está la clase vista desde el fondo: la pizarra (solo pone «Lesson plan»), la profe a su lado señalándola desde su mesa y dos filas de chicos y chicas de espaldas, cada uno con su pupitre.
  - Los alumnos van todos juntos, sin hueco en medio: siete atrás y cinco delante.
  - Son variados: piel de clara a muy oscura, pelo de distintos colores y peinados, y camisetas de siete colores (rosa, verde agua, azul claro, azul, morado, naranja y amarillo).
  - Todo va en proporción: la profe, que está más lejos, se ve algo más pequeña que los alumnos.
  - No hay manzanas, porque son «muy americano».
- En el móvil la portada tampoco se desplaza (la página está fija a la pantalla). Las carpetas son más pequeñas y el laurel y el material van en dos columnas estrechas a los lados, como en el ordenador (`lado-izq-movil.svg` y `lado-der-movil.svg`). La clase ocupa más que el ancho de la pantalla, así que se cortan un poco los alumnos de los extremos.
- En los apartados sí se puede bajar.

## Colores

Los ha elegido ella. El orden de los apartados no cambia (Theory, Personal interpretation, Common mistakes, Lesson plan); los colores sí van en orden cromático: rojo, naranja, verde y azul.

| Uso | Color | Variable |
|---|---|---|
| Fondo de todas las páginas | lila pastel `#E6DAF4` («es mi página, entonces es lila»), en degradado de arriba abajo: blanco arriba, el lila a media altura y un lila más intenso `#D3BDEC` abajo, sin diagonal (pedido de Luiza, 13-12-2026); fijo a la pantalla | `--lila` |
| Theory | rojo `#F4A0A0` | `--rojo` |
| Personal interpretation | naranja `#FDBB86` | `--naranja` |
| Common mistakes | verde `#B9E4C2` | `--verde` |
| Lesson plan | azul pastel `#8DB6E6`, el de la camiseta del niño rubio de la clase (antes era amarillo) | `--azul` |
| Circulitos y sus notas | el color del apartado (verde en Common mistakes), pedido de Luiza | `--c` |
| Cajonera del menú | mueble `#C9A577`, frente de los cajones `#E8CFA6` (madera clara, como los pupitres), hueco `#6E5236` | — |
| Etiquetas de pizarra | verde pizarra `#33473F`; el nombre va con tiza del color de su apartado | — |
| Texto | ciruela `#36264D` | `--tinta` |
| Título | negro `#111` (prueba suya; puede cambiar) | — |
| Texto suave | `#5E5175` | `--tinta-suave` |

No se añaden más colores. Si hace falta uno, se decide aquí primero.

## Letras

Están en `web/fuentes`, con licencia OFL.

- **Lexend** para todo. Se diseñó para que leer cueste menos, y encaja en una web de enseñanza.
- **Kalam** para lo que parece escrito a mano: las notas sobre el lesson plan y los nombres de los cajones, escritos con tiza.
- **Dancing Script** solo en los dibujos: «Lesson plan» en la pizarra de la clase y el «A+» de las hojas. Es la letra que ponía el móvil de Luiza y le gustó más que la del ordenador. Va convertida en trazos (`dibujos-letras.json`, hecho con `letras-a-trazos.py`), porque un SVG usado como imagen no puede cargar letras y cada aparato ponía la suya.

## Dibujos

Están en `web/imagenes`:

- `aula.svg`: la clase. Se ve entera, sin recortes: ocupa como mucho el 58 % del ancho y nunca sube hasta las carpetas.
- `lado-izq.svg` y `lado-der.svg`: el laurel con el material escolar de cada lado. Son distintos a propósito, para que no se vean en espejo. Los dos llevan la misma cantidad de piezas (16 más 7 de relleno). Hay más piezas que tipos de objeto, así que cada objeto sale como mucho dos veces por lado y las dos copias quedan lejos (al menos un tercio del alto, o lo más lejos posible), para que no parezca duplicado. En el ordenador salen también en los apartados, fijos a los lados en el hueco que deja el contenido (desde 1280 px de ancho); en el móvil, solo en la portada.

**La profe se parece a Luiza.** Es una ilustración hecha con IA a partir de su foto, con su permiso:

- Se generó en Higgsfield con el modelo Nano Banana 2.1.
- Después, en local, con `recortar-profe.ps1`: se le quitó el fondo blanco, se retocó el tono de piel y el collar se cambió por uno plateado con un corazón.
- El resultado está en `profe.png`, en la raíz del proyecto.

Su foto no se guarda en el proyecto.

Todo sale de `dibujos.cjs`. Para volver a generarlo: `node dibujos.cjs web/imagenes`.

- El script mete `profe.png` dentro de `aula.svg`.
- Si `profe.png` no existe, usa una profe dibujada a mano, que sirve solo de reserva.
- Ojo: el script reescribe los SVG, así que cualquier cambio hecho a mano en ellos se pierde.

## Piezas

- **Carpeta** (`.carpeta`): el rectángulo pastel con su pestaña. Se usa en el menú y en la cabecera de cada apartado.
- **Cajonera** (`.carpetas`): el menú, como la cajonera de la mesa de la profe. Cada apartado es un cajón (`.cajon`) con su tirador y una etiqueta de pizarra con el nombre escrito con tiza (`.tiza`). Dentro de cada cajón hay una carpeta pequeña (`.mini`) que no se ve hasta que se abre.
  - En el ordenador, al pasar el ratón el cajón se abre un poco y asoma la carpeta; si el ratón pasa por la carpeta, se levanta un poco más.
  - En el móvil no hay ratón: las pestañas de las carpetas asoman siempre un poco.
  - Al pulsar un cajón, su carpeta sale y, en la página nueva, baja por detrás de la cajonera y se abre hasta ser la cabecera del apartado (`.cabeza`).
  - En el apartado abierto, su cajón está sacado y vacío: su carpeta es la que está abierta debajo.
  - Al cambiar de apartado, la carpeta abierta se encoge y vuelve a su cajón, el cajón se cierra y sale la otra.
  - En el móvil la carpeta elegida sale solo hasta media altura, para no tapar el cajón de arriba ni el título.
  - Lo hace `web/menu.js` con animaciones de JavaScript (Web Animations), así que funciona en todos los navegadores. **Al cambiar de apartado la página no se recarga** (a Luiza le molestaba el parpadeo): menu.js pide la página nueva, cambia solo el contenido y deja la cabecera, el pie y el laurel de los lados como están; la dirección del navegador y «atrás» funcionan igual. Si algo falla, abre la página como siempre. Las páginas llevan `?v=N` en el CSS, el JS y el PDF de C1: al cambiarlos, se sube el número en las cinco páginas para que nadie vea una mezcla de versión vieja y nueva. menu.js pide siempre la última versión y, si ve que ha cambiado el número, recarga la página entera.
- **Inicio** (`.casa`): una escuelita en colores pastel a la izquierda del título, en todas las páginas, sin marco. Parece un botón 3D: tiene su sombra en el suelo; al pasar el ratón se eleva, se ilumina un poco y la sombra se hace pequeña, y al pulsarla baja. Debajo sale un letrero «Inicio» / «Home» (su `aria-label`). Vuelve a la portada; el enlace es el dibujo, no la palabra.
- **Idioma** (`.idioma`): una bandera en colores pastel (España o Reino Unido), en el ordenador y en el móvil. Enseña el idioma al que se cambia al pulsarla y gira al hacerlo.
- **Título**: dos renglones, «LINGÜÍSTICA APLICADA» grande y «A LA ENSEÑANZA DEL INGLÉS» debajo, más pequeño y espaciado, en el ordenador y en el móvil. Por eso el título va en dos `<span>`.
- **Opciones** (`.opcion`): los cuatro rectángulos anchos de Theory y Personal interpretation. Se abren al pinchar.
- **Cuaderno** (`.cuaderno`): páginas que se ven de una en una, con una barra (`.paso`) que tiene flecha atrás, lista de páginas y flecha adelante, y que acompaña al bajar. Lo mueve el final de `web/menu.js`. Lo usa el lesson plan de Luiza (tres hojas, en Common mistakes).
- **Tarjeta del PDF** (`.libro`): la portada del cuaderno en pequeño y el enlace. Va justo debajo de la cabecera, igual en Common mistakes y en Lesson plan. El cuaderno no se enseña dentro de la página: se abre al pinchar, en otra pestaña y sin contraseña (pedido de Luiza).
- **PDF de C1 Advanced** (`cuaderno-c1.mjs`): portada con «C1 Advanced» en grande, un rótulo lila redondeado con «Workbook» centrado, la clase de la web y dos ramas de laurel curvas a los lados, que no pasan de la altura del rótulo (`laurel.svg`), sin material escolar (pedido de Luiza), índice con enlaces, 20 fichas, textos para leer en voz alta, soluciones y la referencia del libro en APA 7. Usa los colores de la web: naranja para casas y ciudades, azul para mente y memoria, verde para el test final, lila para los textos y amarillo con Kalam para los consejos. La cabecera de cada ficha es una carpeta con su pestaña y lleva la cita en APA 7 con la página del libro («Adapted from Burgess and Thomas (2018, p. 6)»). Si a una ficha le sobran unas líneas, se encoge un poco para que no dejen una página casi vacía. Las instrucciones y los consejos se traducen; los ejercicios se quedan en inglés. 🔴 Los textos y las frases son propios: siguen los temas y los tipos de ejercicio del libro de Luiza, pero no copian su texto, porque la web es pública y el libro es de una editorial.
- **Hojas** (`.hoja`): el lesson plan real de Luiza en Common mistakes, tres hojas de papel blanco con letra tipo Times, como las impresas. Es texto, no imagen: se traduce con la bandera y en el móvil se adapta sin deslizar. El inglés está copiado tal cual, con sus erratas («Causal office wear»). Lleva su nombre como en el papel, «Luiza De Pauli» (lo pidió ella). Se ven de una en una. Las anotaciones a boli van en los circulitos. «*Notes», debajo de la bibliografía, es un cuadradito (`.punto.cuadro`) en cursiva que se abre como los círculos, pero hacia arriba (pedido suyo). Las direcciones de la bibliografía son enlaces sin subrayar (pedido suyo).
- **Circulitos con notas** (`.punto`): siete números en los márgenes de las hojas, alternando izquierda y derecha; en cada hoja, el primero a la izquierda. Son del color del apartado (`--c`: verdes en Common mistakes), con borde ciruela; en amarillo no le gustaron a Luiza. Al pulsarlos se abre una nota del mismo color con letra Kalam que dice qué falla ahí y cómo mejorarlo; se cierra al pulsar fuera, otra vez el número o Escape, y solo hay una abierta. El sitio lo eligió Luiza. La altura es la del punto del HTML donde está escrito cada `<details>`: para moverlo, se cambia de sitio en el HTML.

## Movimiento

- Al cargar la portada, la clase sube una vez.
- Los cajones se abren al pasar el ratón y la carpeta sale al elegirlos (ver Cajonera).
- Los números se hunden al pulsarlos.
- Con «reducir movimiento» activado no se mueve nada.
