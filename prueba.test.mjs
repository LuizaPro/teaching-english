// Arranca el servidor en otro puerto y comprueba que cada página, cada enlace interno y cada fuente responden,
// y que no se puede salir de la carpeta web/.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { html as cuaderno } from './cuaderno-c1.mjs';

const PUERTO = 4476;
const base = `http://127.0.0.1:${PUERTO}`;

test('la web responde entera y no sale de web/', async (t) => {
  const servidor = spawn(process.execPath, ['servidor.mjs'], { env: { ...process.env, PORT: String(PUERTO) } });
  t.after(() => servidor.kill());
  await once(servidor.stdout, 'data');

  const paginas = ['/', '/theory.html', '/personal-interpretation.html', '/common-mistakes.html', '/lesson-plan.html'];
  const enlaces = new Set();
  const versiones = new Set();
  for (const ruta of paginas) {
    const r = await fetch(base + ruta);
    assert.equal(r.status, 200, ruta);
    const html = await r.text();
    for (const [v] of html.matchAll(/\?v=\d+(?=")/g)) versiones.add(v);
    if (/mistakes|lesson-plan/.test(ruta)) assert.ok(html.replaceAll('\r\n', '\n').includes(cuaderno), `${ruta}: falta pasar node cuaderno-c1.mjs`);
    for (const [, href] of html.matchAll(/(?:href|src)="([^"#:]+)(?:#[^"]*)?"/g)) enlaces.add(new URL(href, base + ruta).pathname);
  }
  assert.equal(versiones.size, 1, 'las cinco páginas deben llevar el mismo ?v=');
  for (const f of ['lexend', 'kalam-400', 'kalam-700']) enlaces.add(`/fuentes/${f}.woff2`);
  for (const ruta of enlaces) assert.equal((await fetch(base + ruta)).status, 200, `enlace roto: ${ruta}`);

  for (const ruta of ['/..%2fservidor.mjs', '/%2e%2e/package.json', '/..%5cservidor.mjs']) {
    assert.equal((await fetch(base + ruta)).status, 404, ruta);
  }
});
