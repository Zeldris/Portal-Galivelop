// Pruebas del portal sobre la web construida: cada página carga sin errores de consola, sin scroll horizontal y sin
// fallos graves de accesibilidad; las capturas (@visual) solo corren en `front.py run full` (Linux o Docker).
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { test, expect } from '../fixtures/stable';
import { expectNoOverflow } from '../helpers/layout';
import { expectNoSeriousA11y } from '../helpers/a11y';
import { abrir, esperarMontada } from '../helpers/montada';
import { rutaPublica } from '../../src/rutas';

// Rutas relativas al baseURL (que acaba en /Portal-Galivelop/).
const PAGINAS = [
  {
    nombre: 'inicio',
    ruta: '',
    titulo: /Galivelop · Marca de software/,
    h1: /Hacemos reales los proyectos/,
  },
  { nombre: 'ficha', ruta: 'proyectos/tarkor', titulo: /Tarkor/, h1: /Tarkor/ },
  { nombre: 'equipo', ruta: 'equipo', titulo: /^Equipo · Galivelop/, h1: /^Equipo$/ },
];

// El nombre de un modelo sale del catálogo: así la prueba sobrevive a una versión nueva.
const MODELO: string = JSON.parse(
  readFileSync(join(__dirname, '../../src/data/model-atlas.json'), 'utf8'),
).models[0].id;

for (const p of PAGINAS) {
  test(`${p.nombre}: carga sin errores de consola ni de página`, async ({ page }) => {
    const errores: string[] = [];
    // El fixture corta las peticiones externas: su error de consola no es del portal.
    page.on(
      'console',
      (m) =>
        m.type() === 'error' &&
        !m.text().includes('net::ERR_BLOCKED_BY_CLIENT') &&
        errores.push(m.text()),
    );
    page.on('pageerror', (e) => errores.push(e.message));
    const respuesta = await page.goto(p.ruta);
    expect(respuesta?.status()).toBe(200);
    await esperarMontada(page);
    await expect(page).toHaveTitle(p.titulo);
    await expect(page.locator('h1').first()).toHaveText(p.h1);
    await expect(page.locator('main').first()).toBeVisible();
    expect(errores).toEqual([]);
  });

  test(`${p.nombre}: sin scroll horizontal`, async ({ page }) => {
    await abrir(page, p.ruta);
    await expectNoOverflow(page);
  });

  test(`${p.nombre}: sin fallos graves de accesibilidad`, async ({ page }) => {
    // axe recorre toda la página: con la máquina cargada pasa de los 30 s (2026-12-22). Triplica el límite, no lo que exige.
    test.slow();
    await abrir(page, p.ruta);
    // El logotipo (celeste de la marca sobre papel, 2,8:1) es un logotipo: WCAG 1.4.3 lo exime de contraste.
    await expectNoSeriousA11y(page, { exclude: ['.logo'] });
  });

  test(`${p.nombre}: captura de la cabecera @visual`, async ({ page }) => {
    await abrir(page, p.ruta);
    // Solo una franja (menos de lfsThresholdKb por captura): la página entera pesa más de 900 kB. Se centra en el h1
    // propio de la página, para que cada captura sea distinta (la cabecera es la misma en todas).
    const ancho = page.viewportSize()!.width;
    await page.waitForLoadState('networkidle');
    const caja = await page.locator('h1').first().boundingBox();
    // La ficha ya cambia en la cabecera y su h1 cae sobre una imagen pesada: se queda la franja de arriba.
    const y = p.nombre === 'ficha' ? 0 : Math.max(0, Math.floor((caja?.y ?? 0) - 40));
    // Margen del 5 % (Q-29): el Chromium del runner de CI suaviza el texto distinto del contenedor donde se generan las
    // capturas y difiere hasta un 3 %; un fallo de maquetación en esta franja de 160 px mueve mucho más.
    await expect(page).toHaveScreenshot(`${p.nombre}.png`, {
      clip: { x: 0, y, width: ancho, height: 160 },
      maxDiffPixelRatio: 0.05,
    });
  });
}

test('catálogo de Model Atlas: se llega desde la ficha y no tiene fallos graves de accesibilidad', async ({
  page,
}) => {
  test.slow();
  await abrir(page, 'proyectos/galivelop-models');
  await page.getByRole('link', { name: 'Ver el catálogo' }).click();
  await expect(page).toHaveURL(/proyectos\/galivelop-models\/atlas\/$/);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Catálogo de Model Atlas');
  await expect(page.getByRole('rowheader', { name: MODELO, exact: true }).first()).toBeVisible();
  await expectNoSeriousA11y(page, { exclude: ['.logo'] });
});

// Ninguna página se sale de la pantalla en móvil (2026-12-17: los filtros de /diario medían 484 px a 390 y dejaban
// ampliar). Antes solo se probaban tres páginas. Es una lista aparte de `PAGINAS` de tools/qa/medir-paginas.cjs (que
// es CJS y no se importa): `src/rutas.test.ts` comprueba que cada ruta fija está en las dos. A 320 px es el reflow
// de WCAG 1.4.10.
const RUTAS_SIN_DESBORDE = [
  '',
  'proyectos',
  'proyectos/tarkor',
  'novedades',
  'equipo',
  'equipo/alvaro-garcia-grana',
  'descargas',
  'diario',
  'diario/railes-no-solo-instrucciones',
  'diario/que-modelos-aguanta-una-steam-deck',
  'proyectos/toveriai',
  'proyectos/galivelop-workflow',
  'proyectos/galivelop-models/atlas',
  'privacidad',
  'terminos',
  'participa/proponer',
  'participa/unirse',
  'muro',
  'aviso-legal',
];
for (const idioma of ['', 'gl/', 'en/']) {
  for (const ruta of RUTAS_SIN_DESBORDE) {
    test(`sin desborde en móvil: /${idioma}${ruta} a 390 y 320 px`, async ({ page }, info) => {
      test.skip(info.project.name !== 'chromium-movil', 'solo el proyecto móvil');
      for (const ancho of [390, 320]) {
        await page.setViewportSize({ width: ancho, height: 844 });
        await abrir(
          page,
          idioma + rutaPublica(idioma ? (idioma.slice(0, 2) as 'gl' | 'en') : 'es', ruta),
        );
        // Los filtros de /diario solo salen con 10 entradas o más: si faltan, la prueba no protegería nada.
        if (ruta === 'diario') await expect(page.locator('.diario-filtros')).toBeVisible();
        await expectNoOverflow(page);
      }
    });
  }
}

// Colores forzados (Windows Alto contraste): el foco de un campo era un `box-shadow` con `outline: none`, que el
// navegador descarta; el contorno tiene que seguir ahí.
test('proponer: el foco de un campo se ve con colores forzados', async ({ page }) => {
  await page.emulateMedia({ forcedColors: 'active' });
  await abrir(page, 'participa/proponer');
  const campo = page.locator('.campo input').first();
  await campo.focus();
  const contorno = await campo.evaluate((el) => {
    const s = getComputedStyle(el);
    return { estilo: s.outlineStyle, ancho: parseFloat(s.outlineWidth) };
  });
  expect(contorno.estilo).not.toBe('none');
  expect(contorno.ancho).toBeGreaterThanOrEqual(2);
});

// La cabecera de escritorio va justa: con «Descargas» como botón se salía hasta 150 px de su fila sin que la página
// tuviera scroll (el contenedor está centrado), así que `expectNoOverflow` no lo veía. Se mide la fila en los anchos
// donde se aprieta (justo sobre el menú hamburguesa, 1280 y pantalla ancha) y en los tres idiomas.
for (const ancho of [1101, 1280, 1920]) {
  test(`cabecera: el menú cabe en su fila a ${ancho} px`, async ({ page }, info) => {
    test.skip(
      info.project.name !== 'chromium-escritorio',
      'fija su propio ancho: basta un proyecto',
    );
    await page.setViewportSize({ width: ancho, height: 800 });
    for (const idioma of ['', 'gl/', 'en/']) {
      await abrir(page, idioma);
      await expect(page.locator('.cabecera-nav .nav-descargas')).toBeVisible();
      // Recién cargada, la fila puede medir aún 0 (y pasaría): se espera a que tenga ancho.
      const fila = page.locator('.cabecera-fila');
      await expect.poll(() => fila.evaluate((f) => f.clientWidth)).toBeGreaterThan(0);
      const sobra = await fila.evaluate((f) => f.scrollWidth - f.clientWidth);
      expect(sobra, `/${idioma} a ${ancho} px`).toBeLessThanOrEqual(0);
    }
  });
}

// El lector flota por encima de la cabecera: con el menú del móvil abierto y largo («Proyectos» desplegado, el menú
// se desplaza), tapaba su final (Descargas). La medida no desplaza la página: el portal la devuelve arriba al montar,
// a veces después (en el CI fallaba). Arriba, la invitación a escuchar oculta el botón flotante (`display: none`), así
// que se quita su atributo solo durante la medida, en una sola llamada síncrona.
test('cabecera: con el menú del móvil abierto, el lector no tapa Descargas', async ({
  page,
}, info) => {
  test.skip(info.project.name !== 'chromium-movil', 'es del menú del móvil');
  await page.setViewportSize({ width: 390, height: 740 });
  await abrir(page, '');
  await page.locator('.boton-menu').click();
  await page.locator('.cabecera-nav .submenu-boton').click();
  await page.locator('.cabecera-nav').evaluate((n) => n.scrollTo(0, n.scrollHeight));
  await expect(page.locator('.cabecera-nav .nav-descargas')).toBeVisible();
  const m = await page.evaluate(() => {
    const html = document.documentElement;
    const invita = html.getAttribute('data-lector-invita');
    html.removeAttribute('data-lector-invita');
    const d = document.querySelector('.cabecera-nav .nav-descargas')!;
    const l = document.querySelector('.lector-boton')!;
    const rd = d.getBoundingClientRect();
    const rl = l.getBoundingClientRect();
    const seCruzan =
      rl.width > 0 &&
      rl.left < rd.right &&
      rl.right > rd.left &&
      rl.top < rd.bottom &&
      rl.bottom > rd.top;
    const libre = [8, rd.width / 2, rd.width - 8].every((x) =>
      d.contains(document.elementFromPoint(rd.left + x, rd.top + rd.height / 2)),
    );
    if (invita !== null) html.setAttribute('data-lector-invita', invita);
    return { seCruzan, libre };
  });
  // Sin cruce no hay nada que probar: el menú ya no llega a la altura del botón.
  expect(m.seCruzan, 'el botón flotante ya no cae sobre Descargas: la prueba no prueba nada').toBe(
    true,
  );
  expect(m.libre, 'algo tapa el botón Descargas del menú').toBe(true);
});

// Una tableta que gira con el menú abierto pasa a la barra de escritorio, sin botón para cerrarlo: el lector no puede
// quedarse oculto ahí. Se mira la `visibility` que pone esa regla (la invitación lo oculta con `display`, aparte).
test('cabecera: a ancho de escritorio, el menú abierto no oculta el lector', async ({
  page,
}, info) => {
  test.skip(info.project.name !== 'chromium-escritorio', 'fija su propio ancho: basta un proyecto');
  await page.setViewportSize({ width: 1024, height: 768 });
  await abrir(page, '');
  await page.locator('.boton-menu').click();
  await page.setViewportSize({ width: 1366, height: 1024 });
  await expect(page.locator('.cabecera-nav')).toHaveClass(/abierta/);
  const visibilidad = await page
    .locator('.lector-boton')
    .evaluate((l) => getComputedStyle(l).visibility);
  expect(visibilidad, 'lector oculto con el menú abierto a 1366 px').toBe('visible');
});

// Al pasar por encima, el icono de Descargas no puede quedar del color de su fondo (`.boton-icono:hover` lo pasaba a
// la tinta) ni, en tema oscuro, el texto blanco sobre la tinta clara.
for (const tema of ['claro', 'oscuro']) {
  test(`cabecera: Descargas se lee al pasar por encima, tema ${tema}`, async ({ page }, info) => {
    test.skip(info.project.name !== 'chromium-movil', 'el icono fijo es del móvil');
    await abrir(page, '');
    await page.evaluate((t) => document.documentElement.setAttribute('data-tema', t), tema);
    const icono = page.locator('.cabecera-ajustes .descargas-movil');
    await icono.hover();
    const [trazo, fondo] = await icono.evaluate((e) => [
      getComputedStyle(e).color,
      getComputedStyle(e).backgroundColor,
    ]);
    expect(trazo).toBe('rgb(255, 255, 255)');
    expect(fondo, 'fondo del hover').not.toMatch(/rgb\((2[0-9]{2}), (2[0-9]{2}), (2[0-9]{2})\)/);
  });
}
