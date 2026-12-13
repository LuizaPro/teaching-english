// La cajonera del menú. Al elegir un apartado, su carpeta sale del cajón y la cabecera del apartado que dejas
// vuelve al suyo; en la página nueva, la carpeta que salió se abre hasta ser la cabecera del apartado.
// Va en <head> para esconder la cabecera antes de que se pinte nada y que no se vea un salto.
// Sin JavaScript, o con «reducir movimiento», los enlaces funcionan igual, sin animación.
const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
const llegada = sessionStorage.getItem('llegada');
sessionStorage.removeItem('llegada');
if (llegada && !quieto) document.documentElement.classList.add('llegando');

const curva = 'cubic-bezier(.2, .7, .2, 1)';
// Transformación que pone la caja «de» sobre la caja «a» (con transform-origin arriba a la izquierda)
const hacia = (de, a) =>
  `translate(${a.left - de.left}px, ${a.top - de.top}px) scale(${a.width / de.width}, ${a.height / de.height})`;
const terminadas = (el) => Promise.allSettled(el.getAnimations({ subtree: true }).map((a) => a.finished));

addEventListener('DOMContentLoaded', () => {
  const raiz = document.documentElement;
  const cabeza = document.querySelector('.cabeza');
  const actual = document.querySelector('.cajon[aria-current]');
  const resto = () => [...(cabeza?.children ?? []), ...document.querySelectorAll('.pagina > :not(.cabeza)')];

  // Llegada desde el menú: la cabecera empieza donde acabó la carpeta sacada y crece hasta su sitio
  if (raiz.classList.contains('llegando')) {
    if (cabeza && actual && actual.getAttribute('href') === llegada) {
      const mini = actual.querySelector('.mini');
      mini.style.transition = 'none';
      actual.classList.add('fuera');
      const desde = mini.getBoundingClientRect();
      actual.classList.remove('fuera');
      void mini.offsetWidth;
      mini.style.transition = '';
      const hasta = cabeza.getBoundingClientRect();
      // Primero baja, aún pequeña, por detrás de la cajonera (la cabecera de la web va encima, z-index 2)
      // hasta justo debajo; después se abre hasta su sitio
      const debajo = actual.closest('.carpetas').getBoundingClientRect().bottom + 10;
      const bajada = { left: desde.left, top: debajo, width: desde.width, height: desde.height };
      cabeza.animate([
        { transform: hacia(hasta, desde), easing: 'cubic-bezier(.45, 0, .55, 1)' },
        { transform: hacia(hasta, bajada), offset: 0.32, easing: curva },
        { transform: 'none' },
      ], { duration: 680 });
      for (const el of resto()) {
        el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 300, delay: 480, easing: 'ease-out', fill: 'backwards' });
      }
    }
    raiz.classList.remove('llegando');
  }

  // Salida: la carpeta elegida sale del cajón y la cabecera actual se guarda en el suyo; luego se cambia de página
  document.addEventListener('click', (e) => {
    const enlace = e.target.closest('a.cajon, a.casa, a.titulo');
    if (!enlace || quieto || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    if (enlace.hasAttribute('aria-current') || raiz.dataset.saliendo) return; // ya estás aquí, o ya te estás yendo
    raiz.dataset.saliendo = '1';
    const esperas = [];
    if (enlace.classList.contains('cajon')) {
      sessionStorage.setItem('llegada', enlace.getAttribute('href'));
      enlace.classList.add('fuera');
      esperas.push(terminadas(enlace));
    }
    if (cabeza && actual) {
      // Se encoge hasta el sitio de su carpeta, por detrás del frente del cajón, y el cajón se cierra
      const de = cabeza.getBoundingClientRect();
      const a = actual.querySelector('.mini').getBoundingClientRect();
      for (const el of resto()) el.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 140, fill: 'forwards' });
      // Se desvanece al final para que no asome por los bordes de la cajonera mientras entra
      const vuelo = cabeza.animate([{ transform: 'none', opacity: 1 }, { opacity: 1, offset: 0.35 }, { transform: hacia(de, a), opacity: 0 }],
        { duration: 440, easing: 'cubic-bezier(.4, 0, .2, 1)', fill: 'forwards' });
      esperas.push(vuelo.finished.then(() => { actual.classList.add('cerrado'); return terminadas(actual); }));
    }
    Promise.allSettled(esperas).then(() => location.assign(enlace.href));
  });

  // Al volver con «atrás», el navegador puede enseñar la página tal como se quedó: se deja como al principio
  addEventListener('pageshow', (e) => {
    if (!e.persisted) return;
    delete raiz.dataset.saliendo;
    for (const a of document.getAnimations()) a.cancel();
    for (const c of document.querySelectorAll('.cajon')) c.classList.remove('fuera', 'cerrado');
  });

  // Las otras páginas se piden ya, para que el cambio no tenga que esperar a la red
  for (const a of document.querySelectorAll('a.cajon:not([aria-current]), a.casa:not([aria-current])')) {
    const pedir = document.createElement('link');
    pedir.rel = 'prefetch';
    pedir.href = a.href;
    document.head.append(pedir);
  }
});
