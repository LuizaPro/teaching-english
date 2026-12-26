// Botón de idioma: una bandera, la del idioma al que se cambia. El texto de la página está en inglés; la versión en español va en data-es (y en data-es-alt
// y data-es-label para el texto alternativo de las imágenes y las etiquetas, data-es-src para las imágenes con texto y data-es-href para los enlaces a PDF). El idioma elegido se recuerda.
function poner(idioma) {
  document.documentElement.lang = idioma;
  const es = idioma === 'es';
  for (const el of document.querySelectorAll('[data-es]')) {
    el.dataset.en ??= el.textContent;
    el.textContent = es ? el.dataset.es : el.dataset.en;
  }
  for (const el of document.querySelectorAll('[data-es-alt]')) {
    el.dataset.enAlt ??= el.alt;
    el.alt = es ? el.dataset.esAlt : el.dataset.enAlt;
  }
  // Imágenes con texto (las hojas de ejemplo): tienen su versión en español
  for (const el of document.querySelectorAll('[data-es-src]')) {
    el.dataset.enSrc ??= el.getAttribute('src');
    el.setAttribute('src', es ? el.dataset.esSrc : el.dataset.enSrc);
  }
  for (const el of document.querySelectorAll('[data-es-href]')) {
    el.dataset.enHref ??= el.getAttribute('href');
    el.setAttribute('href', es ? el.dataset.esHref : el.dataset.enHref);
  }
  for (const el of document.querySelectorAll('[data-es-label]')) {
    el.dataset.enLabel ??= el.getAttribute('aria-label');
    el.setAttribute('aria-label', es ? el.dataset.esLabel : el.dataset.enLabel);
  }
}

document.querySelector('.idioma').addEventListener('click', () => {
  const nuevo = document.documentElement.lang === 'es' ? 'en' : 'es';
  localStorage.setItem('idioma', nuevo);
  poner(nuevo);
  // La bandera gira al cambiar
  const boton = document.querySelector('.idioma');
  boton.classList.remove('gira');
  void boton.offsetWidth;
  boton.classList.add('gira');
});
if (localStorage.getItem('idioma') === 'es') poner('es');
