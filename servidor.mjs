// Servidor local, sin dependencias: sirve la carpeta web/ solo en este ordenador (127.0.0.1).
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';

const raiz = fileURLToPath(new URL('./web/', import.meta.url));
const puerto = Number(process.env.PORT) || 4475;
const tipos = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.woff2': 'font/woff2',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.pdf': 'application/pdf',
};

createServer(async (peticion, respuesta) => {
  try {
    let ruta = decodeURIComponent(new URL(peticion.url, 'http://local').pathname);
    if (ruta.endsWith('/')) ruta += 'index.html';
    const fichero = normalize(join(raiz, ruta));
    if (!fichero.startsWith(raiz)) throw new Error('fuera de web/');
    const datos = await readFile(fichero);
    // no-cache: al recargar se ve siempre lo último
    respuesta.writeHead(200, { 'content-type': tipos[extname(fichero)] ?? 'application/octet-stream', 'cache-control': 'no-cache' });
    respuesta.end(datos);
  } catch {
    respuesta.writeHead(404, { 'content-type': 'text/plain; charset=utf-8' });
    respuesta.end('No encontrado');
  }
}).listen(puerto, '127.0.0.1', () => console.log(`Abierto en http://127.0.0.1:${puerto}`));
