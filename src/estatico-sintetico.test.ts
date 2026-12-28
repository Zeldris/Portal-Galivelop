import { execFileSync } from 'node:child_process';
import {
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

// scripts/paginas-estaticas.mjs sobre datos de prueba: src/data/{proyectos,diario,muro} y proximamente.json son
// inventados (el resto, enlaces a los reales), en un repositorio git temporal con fechas fijas.
const RAIZ = resolve(__dirname, '..');
const tmp = mkdtempSync(join(tmpdir(), 'estatico-sintetico-'));
const texto = (t: string) => ({ es: t, gl: t, en: t });
const PROYECTO = {
  slug: 'galivelop-models',
  nombre: 'Prueba',
  tipo: 'herramienta',
  estado: 'publicado',
  orden: 1,
  actualizado: '2026-01-05',
  acento: '#0e9a93',
  lema: texto('Lema'),
  categoria: texto('Categoria'),
  resumen: texto('Resumen'),
  descripcion: [],
  caracteristicas: [],
  etiquetas: [],
  enlaces: [],
  portada: {
    src: 'marca/como-funciona.webp',
    mini: 'marca/como-funciona.webp',
    ancho: 1600,
    alt: texto('Alt'),
  },
  descargas: {
    version: '1',
    sumas: 'https://example.com/s',
    archivos: [{ sistema: 'mac', url: 'https://example.com/a.dmg', formato: 'dmg' }],
  },
};
const ENTRADA = {
  slug: 'una',
  fecha: '2026-01-02',
  autor: 'nadie',
  titulo: texto('Titulo'),
  bajada: texto('Bajada'),
  descripcion: texto('Descripcion'),
  secciones: [
    {
      etiqueta: texto('E'),
      titulo: texto('T'),
      bloques: [{ tipo: 'parrafo', texto: texto('usa `npm ci` ya') }],
    },
  ],
};
const PROXIMO = {
  nombre: 'Luego',
  tipo: 'juego',
  lema: texto('Pronto'),
  codigo: 'https://example.com/repo',
};

const leer = (r: string) => readFileSync(join(tmp, 'dist', r), 'utf8');

beforeAll(() => {
  for (const d of ['public', 'tools']) symlinkSync(join(RAIZ, d), join(tmp, d));
  const propios = ['proyectos', 'diario', 'muro', 'proximamente.json'];
  for (const d of ['proyectos', 'diario', 'muro'])
    mkdirSync(join(tmp, 'src/data', d), { recursive: true });
  for (const f of readdirSync(join(RAIZ, 'src')))
    if (f !== 'data') symlinkSync(join(RAIZ, 'src', f), join(tmp, 'src', f));
  for (const f of readdirSync(join(RAIZ, 'src/data')))
    if (!propios.includes(f)) symlinkSync(join(RAIZ, 'src/data', f), join(tmp, 'src/data', f));
  const escribe = (ruta: string, dato: unknown) =>
    writeFileSync(join(tmp, 'src/data', ruta), JSON.stringify(dato));
  escribe('proyectos/galivelop-models.json', PROYECTO);
  escribe('diario/una.json', ENTRADA);
  escribe('proximamente.json', [PROXIMO]);
  // La entrada se «corrige» después de su fecha: el commit es lo que mueve el lastmod.
  const git = (...args: string[]) =>
    execFileSync('git', ['-c', 'user.name=a', '-c', 'user.email=a@example.com', ...args], {
      cwd: tmp,
      stdio: 'pipe',
      env: { ...process.env, GIT_COMMITTER_DATE: '2026-03-04T12:00:00Z' },
    });
  git('init', '-q');
  git('add', 'src/data/diario/una.json');
  git('commit', '-q', '--no-verify', '-m', 'corrige', '--date=2026-03-04T12:00:00Z');
  mkdirSync(join(tmp, 'dist/assets'), { recursive: true });
  const base = readFileSync(join(RAIZ, 'index.html'), 'utf8').replaceAll(
    '%BASE_URL%',
    '/Portal-Galivelop/',
  );
  writeFileSync(join(tmp, 'dist/index.html'), base);
  writeFileSync(join(tmp, 'dist/404.html'), base);
  for (const f of ['Proyecto-AbCd1234.js', 'EntradaDiario-AbCd1234.js'])
    writeFileSync(join(tmp, 'dist/assets', f), '');
  execFileSync('node', [join(RAIZ, 'scripts/paginas-estaticas.mjs')], { cwd: tmp, stdio: 'pipe' });
}, 60_000);

afterAll(() => rmSync(tmp, { recursive: true, force: true }));

describe('páginas estáticas con datos de prueba', () => {
  it('la descripción de /descargas nombra los sistemas que tienen instalador', () => {
    expect(leer('descargas/index.html')).toContain('Instaladores de Galivelop para macOS,');
  });

  it('sin muro, la descripción de /novedades no habla de él', () => {
    const meta = /name="description" content="([^"]*)/.exec(leer('novedades/index.html'))?.[1];
    expect(meta).toMatch(/versiones y cambios\.$/);
  });

  it('el código de una entrada del diario va en <code>', () => {
    expect(leer('diario/una/index.html')).toContain('usa <code>npm ci</code> ya');
  });

  it('próximamente enlaza el código de quien lo tiene', () => {
    expect(leer('proyectos/index.html')).toContain('href="https://example.com/repo"');
  });

  it('sin novedades, el feed lleva la fecha de la ficha más reciente', () => {
    expect(leer('novedades/feed.xml')).toContain('<updated>2026-01-05T00:00:00Z</updated>');
  });

  it('corregir una entrada mueve su lastmod y su dateModified', () => {
    expect(leer('sitemap.xml')).toContain('diario/una/</loc><lastmod>2026-03-04</lastmod>');
    expect(leer('diario/una/index.html')).toContain('"dateModified":"2026-03-04"');
    expect(leer('diario/una/index.html')).toContain('"datePublished":"2026-01-02"');
  });
});
