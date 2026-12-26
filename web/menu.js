// La cajonera del menú. Al elegir un apartado, su carpeta sale del cajón y la cabecera del apartado que dejas
// vuelve al suyo. Después se cambia el contenido SIN recargar la página (la cabecera se queda donde está), así que
// no hay parpadeo, y la carpeta que salió se abre hasta ser la cabecera del apartado nuevo.
// Sin JavaScript, o con «reducir movimiento», los enlaces funcionan como siempre, recargando la página.
const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
const curva = 'cubic-bezier(.2, .7, .2, 1)';
// Transformación que pone la caja «de» sobre la caja «a» (con transform-origin arriba a la izquierda)
const hacia = (de, a) =>
  `translate(${a.left - de.left}px, ${a.top - de.top}px) scale(${a.width / de.width}, ${a.height / de.height})`;
const terminadas = (el) => Promise.allSettled(el.getAnimations({ subtree: true }).map((a) => a.finished));
const sinAlmohadilla = (url) => url.split('#')[0];

// Las páginas se guardan un minuto, para que el cambio no espere a la red. no-cache: siempre la última versión publicada
const paginas = new Map();
function pedir(url) {
  if (!paginas.has(url)) {
    const texto = fetch(url, { cache: 'no-cache' }).then((r) => (r.ok ? r.text() : Promise.reject(new Error(r.status))));
    texto.catch(() => paginas.delete(url));
    paginas.set(url, texto);
    setTimeout(() => paginas.delete(url), 60000);
  }
  return paginas.get(url);
}

addEventListener('DOMContentLoaded', () => {
  const raiz = document.documentElement;
  const cuerpo = document.body;
  const cabecera = document.querySelector('.cabecera');
  let actualUrl = sinAlmohadilla(location.href);
  const cabeza = () => document.querySelector('.cabeza');
  const actual = () => cabecera.querySelector('.cajon[aria-current]');
  const resto = () => [...(cabeza()?.children ?? []), ...document.querySelectorAll('main > :not(.cabeza)')];

  // Pone el contenido de la otra página y deja el menú como está en ella. Lo que es igual en las dos (el pie,
  // el laurel de los lados) se queda tal cual, para que no parpadee.
  async function cambiar(url, empujar) {
    const nuevo = new DOMParser().parseFromString(await pedir(url), 'text/html');
    // Si mientras tanto se ha publicado otra versión, se carga la página entera, con sus estilos
    const estilos = (d) => d.querySelector('link[rel=stylesheet]').getAttribute('href');
    if (estilos(nuevo) !== estilos(document)) throw new Error('hay una versión nueva');
    const piezas = [];
    let antesDeCabecera = true;
    for (const n of nuevo.body.childNodes) {
      if (n.nodeName === 'HEADER') antesDeCabecera = false;
      else if (n.nodeName !== 'SCRIPT') piezas.push({ n, antesDeCabecera });
    }
    const viejas = [...cuerpo.childNodes].filter((n) => n !== cabecera && n.nodeName !== 'SCRIPT');
    const iguales = new Map(viejas.filter((n) => n.outerHTML).map((n) => [n.outerHTML, n]));
    for (const p of piezas) {
      p.el = iguales.get(p.n.outerHTML) ?? document.importNode(p.n, true);
      iguales.delete(p.n.outerHTML);
    }
    // Las imágenes nuevas se preparan antes de ponerlas, para que no salgan en blanco un instante
    // (como mucho 300 ms: una imagen que el móvil no enseña puede no cargarse nunca)
    const imagenes = piezas.flatMap((p) => (p.el.isConnected || !p.el.querySelectorAll ? []
      : [...p.el.querySelectorAll('img'), ...(p.el.nodeName === 'IMG' ? [p.el] : [])]));
    await Promise.race([Promise.allSettled(imagenes.map((i) => i.decode())), new Promise((r) => setTimeout(r, 300))]);

    // Desde aquí todo va seguido, sin esperas: el navegador no pinta nada a medias
    for (const n of viejas) if (!piezas.some((p) => p.el === n)) n.remove();
    let tras = cabecera;
    for (const p of piezas) {
      if (p.antesDeCabecera) cabecera.before(p.el);
      else { tras.after(p.el); tras = p.el; }
    }
    document.title = nuevo.title;
    for (const { name } of [...cuerpo.attributes]) cuerpo.removeAttribute(name);
    for (const { name, value } of nuevo.body.attributes) cuerpo.setAttribute(name, value);
    cabecera.querySelector('.titulo').replaceWith(document.importNode(nuevo.querySelector('.titulo'), true));
    for (const a of cabecera.querySelectorAll('a.cajon, a.casa')) {
      a.classList.remove('fuera', 'cerrado');
      if (sinAlmohadilla(a.href) === url) a.setAttribute('aria-current', 'page');
      else a.removeAttribute('aria-current');
    }
    if (raiz.lang === 'es') window.poner?.('es'); // idioma.js
    if (empujar) history.pushState(null, '', url);
    actualUrl = url;
    scrollTo(0, 0);
  }

  // La carpeta del cajón abierto empieza donde estaba al salir, baja por detrás de la cajonera (la cabecera de la
  // web va encima, z-index 2) hasta justo debajo y se abre hasta ser la cabecera del apartado
  function llegar() {
    const cab = cabeza();
    const cajon = actual();
    if (!cab || !cajon?.classList.contains('cajon')) return;
    const mini = cajon.querySelector('.mini');
    mini.style.transition = 'none';
    cajon.classList.add('fuera');
    const desde = mini.getBoundingClientRect();
    cajon.classList.remove('fuera');
    void mini.offsetWidth;
    mini.style.transition = '';
    const hasta = cab.getBoundingClientRect();
    const debajo = cajon.closest('.carpetas').getBoundingClientRect().bottom + 10;
    const bajada = { left: desde.left, top: debajo, width: desde.width, height: desde.height };
    cab.animate([
      { transform: hacia(hasta, desde), easing: 'cubic-bezier(.45, 0, .55, 1)' },
      { transform: hacia(hasta, bajada), offset: 0.32, easing: curva },
      { transform: 'none' },
    ], { duration: 680 });
    for (const el of resto()) {
      el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 300, delay: 480, easing: 'ease-out', fill: 'backwards' });
    }
  }

  // Salida: la carpeta elegida sale del cajón y la cabecera actual se guarda en el suyo; luego se cambia el contenido
  document.addEventListener('click', async (e) => {
    const enlace = e.target.closest('a.cajon, a.casa, a.titulo');
    if (!enlace || quieto || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    if (enlace.hasAttribute('aria-current') || raiz.dataset.saliendo) return; // ya estás aquí, o ya te estás yendo
    raiz.dataset.saliendo = '1';
    const url = sinAlmohadilla(enlace.href);
    pedir(url);
    const esperas = [];
    if (enlace.classList.contains('cajon')) {
      enlace.classList.add('fuera');
      esperas.push(terminadas(enlace));
    }
    const cab = cabeza();
    const viejo = actual();
    if (cab && viejo) {
      // Se encoge hasta el sitio de su carpeta, por detrás del frente del cajón, y el cajón se cierra
      const de = cab.getBoundingClientRect();
      const a = viejo.querySelector('.mini').getBoundingClientRect();
      // Se desvanece al final para que no asome por los bordes de la cajonera mientras entra
      const vuelo = cab.animate([{ transform: 'none', opacity: 1 }, { opacity: 1, offset: 0.35 }, { transform: hacia(de, a), opacity: 0 }],
        { duration: 440, easing: 'cubic-bezier(.4, 0, .2, 1)', fill: 'forwards' });
      esperas.push(vuelo.finished.then(() => { viejo.classList.add('cerrado'); return terminadas(viejo); }));
    }
    for (const el of resto()) el.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 140, fill: 'forwards' });
    await Promise.allSettled(esperas);
    try {
      await cambiar(url, true);
      llegar();
    } catch {
      location.assign(enlace.href); // si no se puede pedir la página, se va a ella como siempre
    }
    delete raiz.dataset.saliendo;
  });

  // Atrás y adelante del navegador: se pone la página sin animación (si solo cambia la almohadilla, nada)
  addEventListener('popstate', () => {
    const url = sinAlmohadilla(location.href);
    if (url !== actualUrl) cambiar(url, false).catch(() => location.reload());
  });

  if (!quieto) for (const a of cabecera.querySelectorAll('a.cajon, a.casa')) pedir(sinAlmohadilla(a.href));
});

// Cuadernos (.cuaderno): se ve una página cada vez, con las flechas o la lista. Va en document para que sirva
// también cuando el contenido se cambia sin recargar
function pasar(barra, n) {
  const cuaderno = barra.parentElement;
  const hojas = cuaderno.querySelectorAll(':scope > article');
  barra.querySelector('select').selectedIndex = n;
  hojas.forEach((hoja, i) => { hoja.hidden = i !== n; });
  barra.querySelector('[data-ir="-1"]').disabled = n === 0;
  barra.querySelector('[data-ir="1"]').disabled = n === hojas.length - 1;
  if (cuaderno.getBoundingClientRect().top < 0) cuaderno.scrollIntoView();
}
document.addEventListener('click', (e) => {
  const boton = e.target.closest('[data-ir]');
  if (boton) pasar(boton.parentElement, boton.parentElement.querySelector('select').selectedIndex + Number(boton.dataset.ir));
});
document.addEventListener('change', (e) => {
  if (e.target.matches('.paso select')) pasar(e.target.parentElement, e.target.selectedIndex);
});

// Circulitos con notas (.punto): se cierran al pulsar fuera o con Escape
document.addEventListener('click', (e) => {
  for (const punto of document.querySelectorAll('.punto[open]')) if (!punto.contains(e.target)) punto.open = false;
});
document.addEventListener('keydown', (e) => {
  const punto = e.key === 'Escape' && document.querySelector('.punto[open]');
  if (punto) { punto.open = false; punto.firstElementChild.focus(); }
});
