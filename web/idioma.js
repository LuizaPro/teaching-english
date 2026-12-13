// Botón de idioma (ES · EN en el ordenador, una bandera en el móvil). El texto de la página está en inglés; la versión en español va en data-es (y en data-es-alt
// y data-es-label para el texto alternativo de las imágenes y las etiquetas). El idioma elegido se recuerda.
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
  for (const el of document.querySelectorAll('[data-es-label]')) {
    el.dataset.enLabel ??= el.getAttribute('aria-label');
    el.setAttribute('aria-label', es ? el.dataset.esLabel : el.dataset.enLabel);
  }
}

document.querySelector('.idioma').addEventListener('click', () => {
  const nuevo = document.documentElement.lang === 'es' ? 'en' : 'es';
  localStorage.setItem('idioma', nuevo);
  poner(nuevo);
  // La bandera del móvil gira al cambiar
  const boton = document.querySelector('.idioma');
  boton.classList.remove('gira');
  void boton.offsetWidth;
  boton.classList.add('gira');
});
if (localStorage.getItem('idioma') === 'es') poner('es');
