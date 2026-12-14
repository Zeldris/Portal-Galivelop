#!/usr/bin/env node
// Prueba el orden de carga del audio del lector, sin la persona (2026-12-03: el primer audio sonaba mal en Chrome de
// Android tras cambiar de idioma; un silencio de desbloqueo en otro formato sonaba en un segundo `Audio` a la vez que
// la voz). En un móvil emulado y con `play()` instrumentado, recorre cada página con audio: primera visita y
// «Escuchar la página», «Siguiente», cambio a cada idioma con audio y vuelta al primero. Reglas:
//   1. Un solo elemento de audio en toda la visita.
//   2. Cuando arranca una voz, ningún otro elemento está sonando.
//   3. En cada paso suena la voz que toca (idioma y número de trozo), no otra ni ninguna.
// Escribe una línea por paso; los que fallan llevan «✗». Uso, tras `npm run build`:
//   npm run probar:audio [-- <ruta>…]       (sin rutas: las de los guiones con audio en castellano)
// No entra en `npm run check`: pide Playwright y un navegador.
const { readdirSync, readFileSync } = require('node:fs');
const { join } = require('node:path');
try {
  require('playwright');
} catch {
  process.env.NODE_PATH = [process.env.NODE_PATH, '/opt/node-tools/node_modules']
    .filter(Boolean)
    .join(':');
  require('node:module')._initPaths();
}
const { chromium, devices } = require('playwright');
const { motivoSinCasos } = require('./pagina-estatica.cjs');
const { BASE, servidor, parar } = require('./medir-paginas.cjs');

const RAIZ = join(__dirname, '..', '..');
const DIR_GUIONES = join(RAIZ, 'src', 'data', 'guiones');
const guiones = readdirSync(DIR_GUIONES)
  .filter((f) => f.endsWith('.json'))
  .map((f) => ({ clave: f.slice(0, -5), ...JSON.parse(readFileSync(join(DIR_GUIONES, f), 'utf8')) }))
  .filter((g) => g.audio?.includes('es'));
const pedidas = process.argv.slice(2).map((r) => '/' + r.replace(/^\/|\/$/g, ''));
const elegidos = pedidas.length
  ? guiones.filter((g) => pedidas.includes(g.pagina.replace(/\/$/, '') || '/'))
  : guiones;
// Cuánto se espera a que suene la voz de un paso (descarga entera incluida).
const ESPERA_MS = 15000;
// Cuánto se sigue mirando tras la primera voz de un paso, por si arranca otra que no toca.
const MARGEN_MS = 1500;

// En la página, antes de todo: registra cada elemento que llama a `play()` y, en cada `playing`, qué suena (la URL
// del MP3 aunque vaya por una URL de objeto), el trozo que marca el lector y si otro elemento sonaba a la vez.
function instrumentar() {
  const elementos = [];
  const origen = new Map(); // URL de objeto → URL del MP3
  const deBlob = new WeakMap();
  const sonados = [];
  window.__audio = { elementos, sonados };
  const blob = Response.prototype.blob;
  Response.prototype.blob = function () {
    const url = this.url;
    return blob.call(this).then((b) => (deBlob.set(b, url), b));
  };
  const crear = URL.createObjectURL;
  URL.createObjectURL = function (o) {
    const u = crear.call(URL, o);
    if (deBlob.has(o)) origen.set(u, deBlob.get(o));
    return u;
  };
  const play = HTMLMediaElement.prototype.play;
  HTMLMediaElement.prototype.play = function () {
    if (!elementos.includes(this)) {
      elementos.push(this);
      this.addEventListener('playing', () => {
        const src = this.currentSrc;
        sonados.push({
          url: src.startsWith('data:') ? 'data:' : (origen.get(src) ?? src),
          posicion: document.querySelector('.lector-posicion')?.textContent.trim() ?? '',
          otros: elementos.filter((e) => e !== this && !e.paused).length,
        });
      });
    }
    return play.call(this);
  };
}

async function esperarVoz(pagina, desde, idioma, clave, n) {
  const busca = `/audio/${idioma}/${clave}/${String(n).padStart(2, '0')}-`;
  const limite = Date.now() + ESPERA_MS;
  while (Date.now() < limite) {
    const nuevos = await pagina.evaluate((d) => window.__audio.sonados.slice(d), desde);
    const voces = nuevos.filter((s) => s.url !== 'data:');
    if (voces.length) {
      // Un margen tras la primera voz: una descarga vieja (otro idioma, otro trozo) que llegue tarde también cuenta.
      await pagina.waitForTimeout(MARGEN_MS);
      const todas = (await pagina.evaluate((d) => window.__audio.sonados.slice(d), desde)).filter(
        (s) => s.url !== 'data:',
      );
      const f = [];
      for (const v of todas) {
        if (!v.url.includes(busca)) f.push(`suena ${v.url.replace(/^.*\/audio\//, '')}, tocaba ${busca.slice(7)}…`);
        if (!v.posicion.startsWith(`${n}/`)) f.push(`el lector marca ${v.posicion}`);
      }
      return { f: [...new Set(f)], url: todas[0].url };
    }
    await pagina.waitForTimeout(100);
  }
  return { f: [`no suena ninguna voz en ${ESPERA_MS / 1000} s`], url: '' };
}

async function cambiarIdioma(pagina, idioma) {
  await pagina.evaluate((i) => {
    const b = [...document.querySelectorAll('.cabecera button')].find(
      (x) => x.textContent.trim() === i.toUpperCase(),
    );
    if (!b) throw new Error(`sin botón de idioma ${i}`);
    b.click();
  }, idioma);
  await pagina.waitForFunction((i) => document.documentElement.lang === i, idioma);
  await pagina.waitForSelector('.lector-invita');
}

async function probar(navegador, g) {
  const contexto = await navegador.newContext({ ...devices['Pixel 7'] });
  await contexto.addInitScript(instrumentar);
  const pagina = await contexto.newPage();
  const nombre = g.clave;
  const idiomas = ['es', ...['gl', 'en'].filter((i) => g.audio.includes(i)), ...(g.audio.length > 1 ? ['es'] : [])];
  let malos = 0;
  const paso = async (titulo, accion, idioma, n) => {
    const desde = await pagina.evaluate(() => window.__audio.sonados.length);
    let r;
    try {
      await accion();
      r = await esperarVoz(pagina, desde, idioma, g.clave, n);
    } catch (e) {
      r = { f: [e.message.split('\n')[0]], url: '' };
    }
    if (r.f.length) malos++;
    console.log(`${r.f.length ? '✗' : '✓'} ${nombre} ${titulo.padEnd(28)} ${r.f.join('; ')}`);
  };
  await pagina.goto(BASE + g.pagina.replace(/^\//, ''), { waitUntil: 'networkidle' });
  await paso('primera visita', () => pagina.click('.lector-invita'), 'es', 1);
  if (g.trozos.length > 1)
    await paso('siguiente', () => pagina.click('.lector button:nth-of-type(3)'), 'es', 2);
  for (const idioma of idiomas.slice(1)) {
    await paso(
      `cambio a ${idioma}`,
      async () => {
        await cambiarIdioma(pagina, idioma);
        await pagina.click('.lector-invita');
      },
      idioma,
      1,
    );
  }
  const { elementos, superpuestos } = await pagina.evaluate(() => ({
    elementos: window.__audio.elementos.length,
    superpuestos: window.__audio.sonados.filter((s) => s.url !== 'data:' && s.otros > 0).length,
  }));
  const f = [];
  if (elementos > 1) f.push(`${elementos} elementos de audio (uno por visita)`);
  if (superpuestos) f.push(`${superpuestos} voces arrancaron con otro audio sonando`);
  if (f.length) malos++;
  console.log(`${f.length ? '✗' : '✓'} ${nombre} ${'visita entera'.padEnd(28)} ${f.join('; ')}`);
  await contexto.close();
  return malos;
}

let vista = null;
(async () => {
  vista = await servidor();
  const sinCasos = motivoSinCasos(elegidos, pedidas);
  if (sinCasos) {
    console.error(`probar-audio: ${sinCasos}`);
    if (vista) parar(vista);
    process.exit(2);
  }
  const navegador = await chromium.launch();
  let malos = 0;
  for (const g of elegidos) malos += await probar(navegador, g);
  await navegador.close();
  if (vista) parar(vista);
  console.log(`\n${malos} pasos con fallos`);
  process.exit(malos ? 1 : 0);
})().catch((e) => {
  console.error(e);
  if (vista) parar(vista);
  process.exit(2);
});
