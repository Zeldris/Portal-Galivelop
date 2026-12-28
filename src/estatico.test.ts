import { execFileSync } from 'node:child_process';
import {
  existsSync,
  mkdirSync,
  mkdtempSync,
  readdirSync,
  readFileSync,
  rmSync,
  symlinkSync,
  writeFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { TEXTO_ATLAS, tablasDelAtlas, type Atlas } from './data/atlas';
import { entradas, minutosLectura } from './data/diario';
import { ANCHO_ESTADO, PORTADA_ESTADO, cuadradaDe } from './data/marca';
import datosAtlas from './data/model-atlas.json';
import type { EstadoProyecto, Idioma } from './data/tipos';
import direccionesAntiguas from './direcciones-antiguas.json';
import { textos } from './i18n/textos';
import { rutaInterna, rutaPublica } from './rutas';

// Corre scripts/paginas-estaticas.mjs sobre un dist/ mínimo (el index.html del repo y unos «chunks» de mentira) y mira el
// HTML que genera: cabecera y pie sin JavaScript, h1 igual que el de la app, publisher con url y precargas.
const RAIZ = resolve(__dirname, '..');

/** Ancho en píxeles de un WebP de public/ (VP8X, VP8L o VP8), leído de su cabecera. */
const anchoWebp = (ruta: string) => {
  const b = readFileSync(join(RAIZ, 'public', ruta));
  const tipo = b.toString('ascii', 12, 16);
  if (tipo === 'VP8X') return 1 + b.readUIntLE(24, 3);
  if (tipo === 'VP8L') return 1 + (b.readUInt32LE(21) & 0x3fff);
  return b.readUInt16LE(26) & 0x3fff; // VP8
};
let tmp = '';
const idiomaDe = (ruta: string): Idioma => (/^(gl|en)(?=\/|$)/.exec(ruta)?.[1] as Idioma) ?? 'es';
/** `gl/proyectos/x` (prefijo y ruta interna) como se publica: `gl/proxectos/x`. */
const publica = (ruta: string) => {
  const i = idiomaDe(ruta);
  return i === 'es' ? ruta : `${i}/${rutaPublica(i, ruta.slice(3))}`;
};
/** El HTML que hay en esa carpeta de dist/, tal cual. */
const leerDir = (dir: string) => readFileSync(join(tmp, 'dist', dir, 'index.html'), 'utf8');
/** La página de una ruta interna con su prefijo, leída en su dirección publicada. */
const leer = (ruta: string) => leerDir(publica(ruta));

beforeAll(() => {
  tmp = mkdtempSync(join(tmpdir(), 'estatico-'));
  for (const d of ['public', 'src', 'tools']) symlinkSync(join(RAIZ, d), join(tmp, d));
  mkdirSync(join(tmp, 'dist/assets'), { recursive: true });
  const base = readFileSync(join(RAIZ, 'index.html'), 'utf8').replaceAll(
    '%BASE_URL%',
    '/Portal-Galivelop/',
  );
  writeFileSync(join(tmp, 'dist/index.html'), base);
  writeFileSync(join(tmp, 'dist/404.html'), base);
  for (const f of ['Proyecto-AbCd1234.js', 'tarkor-AbCd1234.js', 'EntradaDiario-AbCd1234.js'])
    writeFileSync(join(tmp, 'dist/assets', f), '');
  // Equipo importa IconoMarca, que importa Retrato; Lector va con import() y no se precarga.
  const chunks: Record<string, string> = {
    'Equipo-AbCd1234.js':
      'import{a}from"./IconoMarca-AbCd1234.js";const l=()=>import("./Lector-AbCd1234.js");',
    'IconoMarca-AbCd1234.js': 'import"./Retrato-AbCd1234.js";export const a=1;',
    'Retrato-AbCd1234.js': 'export const r=1;',
    'Lector-AbCd1234.js': '',
  };
  for (const [f, js] of Object.entries(chunks)) writeFileSync(join(tmp, 'dist/assets', f), js);
  writeFileSync(
    join(tmp, 'dist/assets/Proyecto-AbCd1234.js'),
    'import{a}from"./IconoMarca-AbCd1234.js";',
  );
  execFileSync('node', [join(RAIZ, 'scripts/paginas-estaticas.mjs')], { cwd: tmp, stdio: 'pipe' });
}, 60_000);

afterAll(() => rmSync(tmp, { recursive: true, force: true }));

describe('páginas estáticas', () => {
  it('llevan cabecera con el menú y el selector de idioma como enlaces a la misma página', () => {
    const html = leer('gl/equipo');
    expect(html).toContain('<header class="cabecera">');
    expect(html).toContain(`>${textos.gl['nav.saltar']}</a>`);
    expect(html).toContain('<a href="/Portal-Galivelop/gl/novidades/">');
    expect(html).toContain('<a lang="es" href="/Portal-Galivelop/equipo/">ES</a>');
    expect(html).toContain(
      '<a lang="gl" aria-current="page" href="/Portal-Galivelop/gl/equipo/">GL</a>',
    );
    expect(html).toContain('<a lang="en" href="/Portal-Galivelop/en/team/">EN</a>');
  });

  it('los productos viven en galivelop.com: /productos y las rutas de Developer y Evaluator son un paso con canónica y refresh', () => {
    const destino = {
      es: 'https://galivelop.com/es/productos',
      gl: 'https://galivelop.com/gl/produtos',
      en: 'https://galivelop.com/products',
    } as const;
    for (const [prefijo, idioma] of [
      ['', 'es'],
      ['gl/', 'gl'],
      ['en/', 'en'],
    ] as const) {
      for (const ruta of [
        'productos',
        'productos/galivelop-developer',
        'productos/galivelop-evaluator',
      ]) {
        const html = leer(`${prefijo}${ruta}`);
        expect(html).toContain('<meta name="robots" content="noindex" />');
        expect(html).toContain(`<link rel="canonical" href="${destino[idioma]}" />`);
        expect(html).toContain(`<meta http-equiv="refresh" content="0; url=${destino[idioma]}" />`);
      }
      // El enlace de la cabecera, en cualquier página estática, va a la web de empresa.
      expect(leer(`${prefijo}equipo`)).toContain(
        `<a class="nav-productos" href="${destino[idioma]}">`,
      );
    }
  });

  it('llevan en la cabecera todos los enlaces de la cabecera de React', () => {
    // Cada `<Link to>` de Cabecera.tsx tiene su enlace en la cabecera estática (a Productos le faltó, retro 2026-11-24 P3).
    const rutas = [
      ...readFileSync(join(RAIZ, 'src/components/Cabecera.tsx'), 'utf8').matchAll(
        /<Link to="([^"]+)"/g,
      ),
    ].map((m) => m[1]);
    expect(rutas.length).toBeGreaterThan(5);
    const cab = leer('equipo').split('</header>')[0];
    for (const r of rutas) {
      const [camino, ancla] = r.split('#');
      const href = `/Portal-Galivelop/${camino.replace(/^\//, '')}${camino === '/' ? '' : '/'}${ancla ? `#${ancla}` : ''}`;
      expect(cab, r).toContain(`href="${href}"`);
    }
  });

  it('llevan el pie con los enlaces legales y de participa en su idioma', () => {
    const html = leer('en/participa/unirse');
    expect(html).toContain('<footer class="pie" data-estatico>');
    expect(html).toContain('href="/Portal-Galivelop/en/privacy/">Privacy policy</a>');
    expect(html).toContain(`>${textos.en['prop.titulo']}</a>`);
    expect(html).toContain('href="https://creativecommons.org/licenses/by/4.0/"');
  });

  it('el h1 es el de la app en inicio, equipo, proponer y unirse, en los tres idiomas', () => {
    for (const i of ['es', 'gl', 'en'] as const) {
      const prefijo = i === 'es' ? '' : `${i}/`;
      const h1 = (ruta: string) =>
        leer(`${prefijo}${ruta}`.replace(/\/$/, '')).match(/<h1>([^<]*)<\/h1>/)?.[1];
      expect(h1('')).toBe(`${textos[i]['hero.titulo1']} ${textos[i]['hero.titulo2']}`);
      expect(h1('equipo')).toBe(textos[i]['equipo.titulo']);
      expect(h1('participa/proponer')).toBe(textos[i]['prop.titulo']);
      expect(h1('participa/unirse')).toBe(textos[i]['unir.titulo']);
    }
  });

  it('el catálogo de Model Atlas lleva sus tablas, los datos de Dataset y la vista previa de su ficha', () => {
    const atlas: Atlas = datosAtlas;
    for (const [i, pre] of [
      ['es', ''],
      ['gl', 'gl/'],
      ['en', 'en/'],
    ] as const) {
      const html = leer(`${pre}proyectos/galivelop-models/atlas`);
      for (const t of tablasDelAtlas(atlas, i)) {
        expect(html).toContain(
          `<div class="atlas-tabla" role="region" aria-labelledby="${t.id}" tabindex="0"><table class="atlas-tabla-${t.id}">`,
        );
        expect(html).toContain(t.columnas.map((c) => `<th scope="col">${c}</th>`).join(''));
        for (const [cabeza] of t.filas) expect(html).toContain(`<th scope="row">${cabeza}</th>`);
        const [cabeza, ...celdas] = t.filas[0];
        const tds = celdas.map((c) => `<td>${c}</td>`).join('');
        expect(html).toContain(`<tr><th scope="row">${cabeza}</th>${tds}</tr>`);
      }
      expect(html).toContain(`<dd>${atlas.catalogVersion}</dd>`);
      expect(html).toContain(`<dd>${atlas.digest.replace('sha256:', '')}</dd>`);
      expect(html).toContain(`<p class="productos-nota">${TEXTO_ATLAS.nota[i]}</p>`);
      expect(html).toContain(
        `<a class="boton boton-secundario" href="https://zeldris.github.io/Portal-Galivelop/${publica(`${pre}proyectos/galivelop-models`)}/">${TEXTO_ATLAS.volver[i]}</a>`,
      );
      expect(html).toContain('"@type":"Dataset"');
      const licencia = 'https://creativecommons.org/licenses/by-nc-sa/4.0/';
      expect(html).toContain(`"license":"${licencia}"`);
      expect(html).toContain(
        `${TEXTO_ATLAS.licenciaDatos[i]} <a href="${licencia}" target="_blank" rel="noreferrer">CC BY-NC-SA 4.0</a>.`,
      );
      expect(html).toContain(`"identifier":"${atlas.digest}"`);
      expect(html).toMatch(/property="og:image" content="[^"]*proyectos\/galivelop-models\/og/);
      expect(leer(`${pre}proyectos/galivelop-models`)).toContain(
        `/${publica(`${pre}proyectos/galivelop-models/atlas`)}/">`,
      );
    }
  });

  it('el publisher del JSON-LD lleva la url del portal', () => {
    const ld = leer('').match(/<script type="application\/ld\+json">([^<]*)<\/script>/)![1];
    const web = JSON.parse(ld)['@graph'].find((x: { '@type': string }) => x['@type'] === 'WebSite');
    expect(web.publisher.url).toBe('https://zeldris.github.io/Portal-Galivelop/');
  });

  it('la portada de la ficha va en el HTML fuera de lo oculto, con el markup de la app', () => {
    const ficha = leer('proyectos/tarkor');
    const cab = ficha.slice(
      ficha.indexOf('<header data-guion="cabecera"'),
      ficha.indexOf('</header>', ficha.indexOf('<header data-guion="cabecera"')),
    );
    expect(cab).toContain(
      '<img class="proyecto-fondo" src="/Portal-Galivelop/proyectos/tarkor/portada.webp" srcset="/Portal-Galivelop/proyectos/tarkor/portada-movil.webp 960w, /Portal-Galivelop/proyectos/tarkor/portada.webp 1500w" sizes="100vw" alt="" fetchpriority="high" />',
    );
    // La imagen no está dentro de ningún trozo oculto; el texto de la cabecera sí.
    expect(cab.indexOf('data-estatico')).toBeGreaterThan(cab.indexOf('<img'));
    expect(cab).toContain('data-cabecera-estatica class="proyecto-cabecera cabecera-ilustracion"');
    expect(ficha).toContain('<article class="proyecto" style="--acento-proyecto:');
  });

  it('la portada lleva el hero con sus isobatas fuera de lo oculto, con el markup de la app', () => {
    for (const prefijo of ['', 'gl', 'en']) {
      const html = leer(prefijo);
      const hero = html.slice(
        html.indexOf('<section class="hero"'),
        html.indexOf('</section>', html.indexOf('<section class="hero"')),
      );
      expect(hero, prefijo).toContain('data-cabecera-estatica');
      expect(hero).toContain(
        '<img class="hero-fondo" src="/Portal-Galivelop/marca/isobatas.svg" alt="" aria-hidden="true" />',
      );
      expect(hero.indexOf('data-estatico')).toBeGreaterThan(hero.indexOf('<img'));
    }
  });

  it('precargan la imagen de cabecera, y el trozo de la ficha', () => {
    const ficha = leer('proyectos/tarkor');
    expect(ficha).toContain(
      '<link rel="preload" as="image" href="/Portal-Galivelop/proyectos/tarkor/portada.webp" imagesrcset="/Portal-Galivelop/proyectos/tarkor/portada-movil.webp 960w, /Portal-Galivelop/proyectos/tarkor/portada.webp 1500w" imagesizes="100vw" media="not all and (max-width: 480px)" fetchpriority="high" />',
    );
    expect(ficha).toContain('href="/Portal-Galivelop/assets/Proyecto-AbCd1234.js"');
    expect(ficha).toContain('href="/Portal-Galivelop/assets/tarkor-AbCd1234.js"');
    expect(leer('')).toContain(
      '<link rel="preload" as="image" href="/Portal-Galivelop/marca/isobatas.svg" fetchpriority="high" />',
    );
  });

  it('la portada de cada ficha lleva su versión móvil en el preload (es, gl, en), y el archivo existe', () => {
    for (const prefijo of ['', 'gl/', 'en/']) {
      for (const [slug, original] of [
        ['tarkor', 'proyectos/tarkor/portada.webp'],
        ['galivelop-image-generator', 'proyectos/galivelop-image-generator/portada.webp'],
        ['galivelop-workflow', 'marca/portada-desarrollo.webp'],
      ]) {
        const movil = original.replace('.webp', '-movil.webp');
        const html = leer(`${prefijo}proyectos/${slug}`);
        expect(html).toMatch(
          new RegExp(
            `<link rel="preload" as="image" href="/Portal-Galivelop/${original}" imagesrcset="/Portal-Galivelop/${movil} 960w, /Portal-Galivelop/${original} \\d+w" imagesizes="100vw"`,
          ),
        );
        expect(() => readFileSync(join(RAIZ, 'public', movil))).not.toThrow();
      }
    }
  });

  it('la portada con recorte cuadrado lo da a los teléfonos en el <picture> y en una precarga aparte, y el archivo es de 540 × 540', () => {
    for (const prefijo of ['', 'gl/', 'en/']) {
      const html = leer(`${prefijo}proyectos/galivelop-image-generator`);
      const cuadrada =
        '/Portal-Galivelop/proyectos/galivelop-image-generator/portada-cuadrada.webp';
      expect(html, prefijo).toContain(
        `<picture><source media="(max-width: 480px)" srcset="${cuadrada}" /><img class="proyecto-fondo"`,
      );
      expect(html).toContain(
        `<link rel="preload" as="image" href="${cuadrada}" media="(max-width: 480px)" fetchpriority="high" />`,
      );
      // La otra precarga se excluye en los teléfonos: si no, bajarían las dos.
      expect(html).toContain(
        'imagesizes="100vw" media="not all and (max-width: 480px)" fetchpriority="high" />',
      );
    }
    const b = readFileSync(
      join(RAIZ, 'public/proyectos/galivelop-image-generator/portada-cuadrada.webp'),
    );
    expect(b.toString('ascii', 12, 16)).toBe('VP8 ');
    expect([b.readUInt16LE(26) & 0x3fff, b.readUInt16LE(28) & 0x3fff]).toEqual([540, 540]);
    // Sin `cuadrada`, ni <source> ni `media`.
    expect(leer('proyectos/galivelop-workflow')).not.toMatch(/<source|media="/);
  });

  it('el ancho que declara el preload es el del original (no el de la versión móvil)', () => {
    const ficha = leer('proyectos/galivelop-image-generator');
    expect(ficha).toContain('portada.webp 1600w"');
  });

  it('las miniaturas del menú de proyectos llevan width y height (sin saltos de maquetación)', () => {
    for (const prefijo of ['', 'gl/', 'en/']) {
      const miniaturas = [
        ...leer(`${prefijo}equipo`).matchAll(/<img src="[^"]*portada-mini\.webp"[^>]*>/g),
      ];
      // Con muchas fichas el menú es compacto (sin miniaturas); si las hay, llevan medidas.
      const compacto = leer(`${prefijo}equipo`).includes('submenu-panel compacto');
      if (compacto) expect(miniaturas).toHaveLength(0);
      else expect(miniaturas.length).toBeGreaterThan(0);
      for (const [img] of miniaturas) expect(img).toContain('width="56" height="40"');
    }
  });

  it('toda cabecera con srcsetCabecera tiene su -movil.webp de 960 px y declara el ancho real del original', () => {
    const comprueba = (src: string, ancho: number) => {
      expect(anchoWebp(src), `${src}: ancho declarado`).toBe(ancho);
      expect(anchoWebp(src.replace('.webp', '-movil.webp')), `${src}: versión móvil`).toBe(960);
    };
    const dir = join(RAIZ, 'src/data/proyectos');
    let fichas = 0;
    for (const f of readdirSync(dir).filter((n) => n.endsWith('.json'))) {
      const p = JSON.parse(readFileSync(join(dir, f), 'utf8'));
      const modo = p.cabecera ?? 'ilustracion';
      if (modo === 'ilustracion') comprueba(p.portada.src, p.portada.ancho);
      if (modo === 'color') comprueba(PORTADA_ESTADO[p.estado as EstadoProyecto], ANCHO_ESTADO);
      fichas++;
    }
    expect(fichas).toBeGreaterThan(0);
    for (const src of Object.values(PORTADA_ESTADO)) comprueba(src, ANCHO_ESTADO);
  });

  it('toda portada con "cuadrada": true tiene su -cuadrada.webp de 540 px', () => {
    const dir = join(RAIZ, 'src/data/proyectos');
    let cuadradas = 0;
    for (const f of readdirSync(dir).filter((n) => n.endsWith('.json'))) {
      const p = JSON.parse(readFileSync(join(dir, f), 'utf8'));
      if (!p.portada?.cuadrada) continue;
      const src = cuadradaDe(p.portada.src);
      expect(existsSync(join(RAIZ, 'public', src)), `${f}: falta ${src}`).toBe(true);
      expect(anchoWebp(src), `${src}: ancho`).toBe(540);
      cuadradas++;
    }
    expect(cuadradas).toBeGreaterThan(0);
  });
});

describe('feed Atom de novedades', () => {
  const feed = (prefijo: string) =>
    readFileSync(join(tmp, 'dist', publica(`${prefijo}novedades`), 'feed.xml'), 'utf8');
  const proyectos = readdirSync(join(RAIZ, 'src/data/proyectos'))
    .filter((f) => f.endsWith('.json'))
    .map((f) => JSON.parse(readFileSync(join(RAIZ, 'src/data/proyectos', f), 'utf8')));
  const totalNovedades = proyectos.reduce((n, p) => n + (p.novedades?.length ?? 0), 0);

  it('hay uno por idioma, con su enlace a sí mismo, a la página y una entrada por novedad', () => {
    for (const [prefijo, idioma] of [
      ['', 'es'],
      ['gl/', 'gl'],
      ['en/', 'en'],
    ] as const) {
      const xml = feed(prefijo);
      expect(xml).toMatch(
        /^<\?xml version="1.0" encoding="utf-8"\?>\n<feed xmlns="http:\/\/www.w3.org\/2005\/Atom"/,
      );
      expect(xml).toContain(`xml:lang="${idioma}"`);
      expect(xml).toContain(
        `<link rel="self" type="application/atom+xml" href="https://zeldris.github.io/Portal-Galivelop/${publica(`${prefijo}novedades`)}/feed.xml" />`,
      );
      expect(xml).toContain(
        `href="https://zeldris.github.io/Portal-Galivelop/${publica(`${prefijo}novedades`)}/" />`,
      );
      // Al menos las novedades de las fichas (el muro suma las suyas).
      expect((xml.match(/<entry>/g) ?? []).length).toBeGreaterThanOrEqual(totalNovedades);
      expect(xml.endsWith('</feed>\n')).toBe(true);
    }
  });

  it('los id de las entradas son únicos y no dependen de la dirección del sitio', () => {
    const ids = [
      ...feed('').matchAll(/<entry>\n {4}<title>[^<]*<\/title>\n {4}<id>([^<]+)<\/id>/g),
    ].map((m) => m[1]);
    expect(ids.length).toBeGreaterThanOrEqual(totalNovedades);
    expect(new Set(ids).size).toBe(ids.length);
    for (const id of ids) expect(id).toMatch(/^tag:zeldris\.github\.io,2026:novedades\/es\//);
  });

  it('los id no dependen del orden: reordenar las novedades de un mismo día no los cambia', async () => {
    const { idsFeed } = (await import(join(RAIZ, 'scripts/id-feed.mjs'))) as {
      idsFeed: (
        l: { muro: boolean; proyecto: string; fecha: string; texto: { es: string } }[],
      ) => string[];
    };
    const n = (texto: string) => ({
      muro: false,
      proyecto: 'tarkor',
      fecha: '2026-11-22',
      texto: { es: texto },
    });
    const lista = [n('Uno'), n('Dos'), n('Tres')];
    const antes = new Map(lista.map((x, i) => [x.texto.es, idsFeed(lista)[i]]));
    const revuelta = [lista[2], lista[0], lista[1]];
    const despues = idsFeed(revuelta);
    revuelta.forEach((x, i) => expect(despues[i]).toBe(antes.get(x.texto.es)));
    expect(new Set(despues).size).toBe(3);
    // Una nueva delante no le roba el id a la vieja.
    expect(idsFeed([n('Nueva'), ...lista]).slice(1)).toEqual(idsFeed(lista));
  });

  it('el texto va escapado: ningún & suelto ni etiqueta dentro de un título o resumen', () => {
    const xml = feed('en/');
    for (const m of xml.matchAll(/<(title|summary)>([^]*?)<\/\1>/g)) {
      expect(m[2]).not.toMatch(/<|&(?!amp;|quot;|lt;)/);
    }
  });

  it('cada página lo anuncia en su idioma y /novedades lo enlaza sin JavaScript', () => {
    expect(leer('gl/equipo')).toContain(
      '<link rel="alternate" type="application/atom+xml" title="Novidades · Galivelop" href="https://zeldris.github.io/Portal-Galivelop/gl/novidades/feed.xml" />',
    );
    expect(leer('novedades')).toContain(
      `<a href="https://zeldris.github.io/Portal-Galivelop/novedades/feed.xml" type="application/atom+xml">${textos.es['novedades.feed']}</a>`,
    );
  });
});

describe('diario del taller', () => {
  const ld = (ruta: string) =>
    JSON.parse(
      leer(ruta)
        .match(/<script type="application\/ld\+json">([^<]*)<\/script>/)![1]
        .replace(/\\u003c/g, '<'),
    );
  const idiomas = [
    ['', 'es'],
    ['gl/', 'gl'],
    ['en/', 'en'],
  ] as const;
  // La entrada con animación: las demás son solo texto.
  const e = entradas.find((x) => x.slug === 'railes-no-solo-instrucciones')!;
  const SITIO = 'https://zeldris.github.io/Portal-Galivelop/';

  it('cada entrada tiene su página por idioma, con su cuerpo, h2 por sección, autor enlazado y lectura', () => {
    expect(entradas.length).toBeGreaterThan(0);
    for (const [prefijo, i] of idiomas) {
      for (const x of entradas) {
        const html = leer(`${prefijo}diario/${x.slug}`);
        expect(html).toContain(`<h1>${x.titulo[i]}</h1>`);
        expect(html).toContain(
          `<link rel="canonical" href="${SITIO}${publica(`${prefijo}diario/${x.slug}`)}/" />`,
        );
        expect(html).toContain(`<time datetime="${x.fecha}">`);
        expect(html).toContain(`href="${SITIO}${publica(`${prefijo}equipo/${x.autor}`)}/"`);
        expect(html).toContain(
          textos[i]['diario.lecturaMin'].replace('{min}', String(minutosLectura(x, i))),
        );
        expect(html.match(/<h2>/g)).toHaveLength(x.secciones.length);
        expect(html).toContain('modulepreload');
        expect(html).toContain('EntradaDiario-AbCd1234.js');
      }
    }
  });

  it('una página con LCP de texto precarga las dependencias estáticas de su chunk; una con imagen LCP, no', () => {
    const precargados = (ruta: string) =>
      [
        ...leer(ruta).matchAll(/rel="modulepreload" crossorigin href="[^"]*assets\/([\w-]+\.js)"/g),
      ].map((m) => m[1]);
    expect(precargados('equipo')).toEqual([
      'Equipo-AbCd1234.js',
      'IconoMarca-AbCd1234.js',
      'Retrato-AbCd1234.js',
    ]);
    expect(precargados('proyectos/tarkor')).toEqual(['Proyecto-AbCd1234.js', 'tarkor-AbCd1234.js']);
  });

  it('el cuerpo estático lleva la animación como lista ordenada de pasos, sin acentos graves sueltos', () => {
    const html = leer(`diario/${e.slug}`);
    expect(html).toMatch(/<figure><ol><li><strong>/);
    expect(html).not.toContain('`');
  });

  it('la portada de la entrada: sin lazy, con medidas y fetchpriority, y precargada; las del cuerpo, lazy', () => {
    const p = e.portada!;
    for (const [prefijo] of idiomas) {
      const html = leer(`${prefijo}diario/${e.slug}`);
      const figura = html.match(/<article><h1>[^]*?<\/p>(<figure><img [^>]*>)/)![1];
      expect(figura).toContain(`src="/Portal-Galivelop/${p.src}"`);
      expect(figura).toContain(`width="${p.ancho}" height="${p.alto}"`);
      expect(figura).toContain('fetchpriority="high"');
      expect(figura).not.toContain('loading="lazy"');
      expect(html).toContain(
        `<link rel="preload" as="image" href="/Portal-Galivelop/${p.src}" fetchpriority="high" />`,
      );
    }
    // Las imágenes del cuerpo siguen lazy y también llevan medidas.
    const cuerpo = leer(`diario/${e.slug}`)
      .match(/<figure><img [^>]*>/g)!
      .slice(1);
    for (const img of cuerpo) {
      expect(img).toContain('loading="lazy"');
      expect(img).toMatch(/width="\d+" height="\d+"/);
    }
  });

  it('og:type es article en la entrada y website en el índice', () => {
    expect(leer(`diario/${e.slug}`)).toContain('<meta property="og:type" content="article" />');
    expect(leer('diario')).toContain('<meta property="og:type" content="website" />');
  });

  it('BlogPosting de la entrada: titular, descripción, fecha, autor con url, idioma, editor y dirección', () => {
    for (const [prefijo, i] of idiomas) {
      const d = ld(`${prefijo}diario/${e.slug}`);
      expect(d['@type']).toBe('BlogPosting');
      expect(d.headline).toBe(e.titulo[i]);
      expect(d.description).toBe(e.descripcion[i]);
      expect(d.datePublished).toBe(e.fecha);
      expect(d.author['@type']).toBe('Person');
      expect(d.author.name).toBeTruthy();
      expect(d.author.url).toBe(`${SITIO}${publica(`${prefijo}equipo/${e.autor}`)}/`);
      expect(d.inLanguage).toBe(i);
      expect(d.publisher['@type']).toBe('Organization');
      expect(d.url).toBe(`${SITIO}${publica(`${prefijo}diario/${e.slug}`)}/`);
      expect(d.mainEntityOfPage['@id']).toBe(d.url);
    }
  });

  it('el índice es un Blog con un blogPost por entrada y las lista en el HTML', () => {
    for (const [prefijo, i] of idiomas) {
      const d = ld(`${prefijo}diario`);
      expect(d['@type']).toBe('Blog');
      expect(d.blogPost).toHaveLength(entradas.length);
      const nueva = entradas[0];
      expect(d.blogPost[0].url).toBe(`${SITIO}${publica(`${prefijo}diario/${nueva.slug}`)}/`);
      expect(d.blogPost[0].datePublished).toBe(nueva.fecha);
      for (const x of entradas)
        expect(leer(`${prefijo}diario`)).toContain(
          `<a href="${SITIO}${publica(`${prefijo}diario/${x.slug}`)}/">${x.titulo[i]}</a>`,
        );
    }
  });

  it('sitemap con lastmod = fecha de la entrada, y llms.txt con su sección', () => {
    const sitemap = readFileSync(join(tmp, 'dist/sitemap.xml'), 'utf8');
    for (const [prefijo] of idiomas)
      expect(sitemap).toContain(
        `<loc>${SITIO}${publica(`${prefijo}diario/${e.slug}`)}/</loc><lastmod>${e.fecha}</lastmod>`,
      );
    expect(sitemap).toContain(`<loc>${SITIO}diario/</loc><lastmod>${entradas[0].fecha}</lastmod>`);
    const llms = readFileSync(join(tmp, 'dist/llms.txt'), 'utf8');
    expect(llms).toContain('## Diario');
    expect(llms).toContain(`- [${e.titulo.es}](${SITIO}diario/${e.slug}/): ${e.descripcion.es}`);
  });
});

describe('direcciones en el idioma de cada página', () => {
  const SITIO = 'https://zeldris.github.io/Portal-Galivelop/';
  const BASE = '/Portal-Galivelop/';
  /** Carpeta de dist/ (con barra final, o `''`) de cada dirección del sitemap. */
  const enSitemap = () =>
    [...readFileSync(join(tmp, 'dist/sitemap.xml'), 'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)].map(
      (m) => m[1].slice(SITIO.length),
    );
  /** Las de antes de traducir: prefijo y ruta interna, sacadas de las de ahora. */
  const antiguas = () =>
    enSitemap().map((d) => {
      const i = idiomaDe(d);
      return i === 'es' ? d : `${i}/${rutaInterna(i, d.slice(3))}`;
    });
  const nuevaDe = (antigua: string) => publica(antigua);
  /** Las antiguas que ya no son la dirección de su página: les toca una página de paso. */
  const movidas = () => antiguas().filter((a) => nuevaDe(a) !== a);
  const esPaso = (html: string) => html.includes('location.replace(');

  it('el sitemap lleva cada dirección en su idioma y el castellano sigue igual', () => {
    const direcciones = enSitemap();
    expect(direcciones).toEqual(antiguas().map(nuevaDe));
    expect(new Set(direcciones).size).toBe(direcciones.length);
    expect(direcciones).toContain('en/projects/');
    expect(direcciones).toContain('gl/proxectos/');
    expect(direcciones).toContain('proyectos/');
  });

  it('cada dirección de antes existe, como página o como paso, y ningún paso sale en el sitemap', () => {
    expect(movidas().length).toBeGreaterThan(0);
    const sitemap = new Set(enSitemap());
    for (const a of antiguas()) {
      expect(existsSync(join(tmp, 'dist', a, 'index.html')), a).toBe(true);
      expect(esPaso(leerDir(a)), a).toBe(nuevaDe(a) !== a);
      if (nuevaDe(a) !== a) expect(sitemap.has(a), a).toBe(false);
    }
  });

  it('las direcciones publicadas, de antes y de después de traducir, siguen teniendo su página', () => {
    // Lista escrita a mano: si cambia una palabra ya publicada, aquí se ve el 404 que dejaría.
    expect(direccionesAntiguas).toHaveLength(128);
    const faltan = direccionesAntiguas.filter(
      (d) => !existsSync(join(tmp, 'dist', d, 'index.html')),
    );
    expect(faltan, 'direcciones publicadas sin página').toEqual([]);
  });

  it('no hay más pasos que esos, y ninguno lleva a otro paso ni a un archivo que falta', () => {
    const todas = readdirSync(join(tmp, 'dist'), { recursive: true, encoding: 'utf8' })
      .filter((f) => f.endsWith('index.html'))
      .map((f) => f.slice(0, -'index.html'.length));
    const pasos = todas.filter((d) => esPaso(leerDir(d)));
    expect(pasos.sort()).toEqual(movidas().sort());
    for (const d of pasos) {
      expect(existsSync(join(tmp, 'dist', nuevaDe(d), 'index.html')), d).toBe(true);
      expect(esPaso(leerDir(nuevaDe(d))), d).toBe(false);
    }
  });

  it('cada paso tiene canónica, tarjeta y enlace del destino, refresh sin JS y sin noindex', () => {
    const tarjeta = (html: string) => [
      html.match(/<title>[^<]*<\/title>/)![0],
      ...(html.match(
        /<meta\s+(?:name|property)="(?:description|og:|twitter:)[^"]*"\s+content="[^"]*"/g,
      ) ?? []),
    ];
    for (const a of movidas()) {
      const html = leerDir(a);
      const url = SITIO + nuevaDe(a);
      expect(html).toContain(`<html lang="${idiomaDe(a)}">`);
      expect(html).toContain(`<link rel="canonical" href="${url}" />`);
      // El meta, suelto para quien lee el HTML; el <noscript> solo lo abre el guion al ejecutarse.
      expect(html).toContain(
        `+location.search+location.hash);document.write('<noscript>')</script>\n    <meta http-equiv="refresh" content="0; url=${url}" /></noscript>`,
      );
      expect(html).not.toContain('<noscript><meta');
      expect(html.match(/http-equiv="refresh"/g)).toHaveLength(1);
      expect(html).toContain(`<a href="${BASE}${nuevaDe(a)}">`);
      expect(html).not.toContain('noindex');
      const destino = tarjeta(leerDir(nuevaDe(a)));
      expect(destino.length).toBeGreaterThan(8);
      expect(tarjeta(html).sort(), a).toEqual(destino.sort());
    }
  });

  it('el guion del paso conserva los parámetros y el ancla', () => {
    const guion = leerDir('en/descargas').match(/<script>([\s\S]*?)<\/script>/)![1];
    const visitadas: string[] = [];
    const escrito: string[] = [];
    new Function('location', 'document', guion)(
      { search: '?proyecto=a%20b', hash: '#c', replace: (u: string) => visitadas.push(u) },
      { write: (t: string) => escrito.push(t) },
    );
    expect(visitadas).toEqual([`${BASE}en/downloads/?proyecto=a%20b#c`]);
    expect(escrito).toEqual(['<noscript>']);
  });

  it('los hreflang son recíprocos y apuntan a direcciones del sitemap', () => {
    const sitemap = new Set(enSitemap());
    const alternas = (d: string) =>
      [...leerDir(d).matchAll(/<link rel="alternate" hreflang="([^"]+)" href="([^"]+)"/g)].map(
        (m) => `${m[1]} ${m[2].slice(SITIO.length)}`,
      );
    for (const d of sitemap) {
      const suyas = alternas(d);
      expect(suyas, d).toContain(`${idiomaDe(d)} ${d}`);
      for (const a of suyas) {
        const otra = a.slice(a.indexOf(' ') + 1);
        expect(sitemap.has(otra), `${d} → ${otra}`).toBe(true);
        expect(alternas(otra), `${d} → ${otra}`).toEqual(suyas);
      }
    }
  });

  it('el feed sale en la dirección nueva y, igual, en la antigua', () => {
    for (const i of ['gl', 'en'] as const) {
      const xml = (ruta: string) => readFileSync(join(tmp, 'dist', i, ruta, 'feed.xml'), 'utf8');
      const nueva = rutaPublica(i, 'novedades');
      expect(xml('novedades')).toBe(xml(nueva));
      expect(xml(nueva)).toContain(`href="${SITIO}${i}/${nueva}/feed.xml"`);
      expect(xml(nueva)).toContain(`<id>tag:zeldris.github.io,2026:novedades/${i}/`);
    }
  });
});
