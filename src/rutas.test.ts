import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { paginaDeSegmentos, rutaInterna, rutaPublica, RUTAS_TRADUCIDAS } from './rutas';

// Una ruta fija de `App.tsx` necesita su página estática (`FIJAS` de `scripts/paginas-estaticas.mjs`) y su fila en
// la medición (`PAGINAS` de `tools/qa/medir-paginas.cjs`); se olvidó al añadir /productos (2026-10-27).
const leer = (ruta: string) => readFileSync(new URL(`../${ruta}`, import.meta.url), 'utf8');

const rutasFijas = [...leer('src/App.tsx').matchAll(/<Route path="([^"]*)"/g)]
  .map((m) => m[1])
  .filter((r) => r !== '*' && !r.includes(':'))
  .map((r) => r.replace(/^\//, ''));

describe('rutas fijas de App.tsx', () => {
  it('hay rutas fijas que comprobar', () => {
    expect(rutasFijas).toContain('novedades');
  });

  it('tienen página estática en FIJAS de paginas-estaticas.mjs', () => {
    const fuente = leer('scripts/paginas-estaticas.mjs');
    const inicio = fuente.indexOf('const FIJAS = {');
    const fin = fuente.indexOf('for (const [ruta, t]');
    expect(inicio, 'FIJAS en paginas-estaticas.mjs').toBeGreaterThan(-1);
    expect(fin, 'bucle de FIJAS en paginas-estaticas.mjs').toBeGreaterThan(inicio);
    const bloque = fuente.slice(inicio, fin);
    // Una clave es `''`, `muro` o `'participa/proponer'`; también vale asignarla después (`FIJAS.muro =`).
    const clave = (r: string) => (/^\w+$/.test(r) ? `'?${r}'?` : `'${r.replace(/[/.]/g, '\\$&')}'`);
    const faltan = rutasFijas.filter(
      (r) => !new RegExp(`(^|[\\s{,])${clave(r)}\\s*:|FIJAS\\.${clave(r)}\\s*=`, 'm').test(bloque),
    );
    expect(faltan).toEqual([]);
  });

  it('se miden en PAGINAS de medir-paginas.cjs', () => {
    const paginas =
      leer('tools/qa/medir-paginas.cjs').match(/const PAGINAS = \[([^\]]*)\]/)?.[1] ?? '';
    const medidas = [...paginas.matchAll(/'([^']*)'/g)].map((m) => m[1]);
    expect(rutasFijas.filter((r) => !medidas.includes(r))).toEqual([]);
  });

  it('se prueban sin desborde en RUTAS_SIN_DESBORDE de front/tests/portal.spec.ts', () => {
    const lista =
      leer('front/tests/portal.spec.ts').match(/const RUTAS_SIN_DESBORDE = \[([^\]]*)\]/)?.[1] ??
      '';
    const probadas = [...lista.matchAll(/'([^']*)'/g)].map((m) => m[1]);
    expect(rutasFijas.filter((r) => !probadas.includes(r))).toEqual([]);
  });
});

describe('rutas en cada idioma', () => {
  const IDIOMAS = ['es', 'gl', 'en'] as const;
  const traducidas = Object.keys(RUTAS_TRADUCIDAS);

  it('toda ruta de App.tsx empieza por una fila de RUTAS_TRADUCIDAS', () => {
    const todas = [...leer('src/App.tsx').matchAll(/<Route path="\/([^"]+)"/g)].map((m) => m[1]);
    expect(todas.length).toBeGreaterThan(10);
    const sinFila = todas.filter((r) => !traducidas.some((t) => r === t || r.startsWith(`${t}/`)));
    expect(sinFila).toEqual([]);
  });

  it('se traduce solo el principio: los slugs, las barras y lo desconocido quedan igual', () => {
    expect(rutaPublica('en', '/proyectos/tarkor/')).toBe('/projects/tarkor/');
    expect(rutaPublica('gl', 'participa/proponer')).toBe('participa/propor');
    expect(rutaPublica('en', 'proyectos/diario')).toBe('projects/diario');
    expect(rutaPublica('en', 'proyectos-viejos')).toBe('proyectos-viejos');
    expect(rutaPublica('en', '')).toBe('');
    expect(rutaPublica('en', '/')).toBe('/');
    expect(rutaPublica('es', '/proyectos/tarkor/')).toBe('/proyectos/tarkor/');
  });

  it('el principio no distingue mayúsculas, como react-router; lo de detrás se queda como está', () => {
    expect(rutaInterna('en', 'Projects/Tarkor/')).toBe('proyectos/Tarkor/');
    expect(rutaInterna('gl', '/PROXECTOS')).toBe('/proyectos');
    expect(rutaPublica('en', 'Proyectos/Tarkor')).toBe('projects/Tarkor');
  });

  it.each(IDIOMAS)('ida y vuelta en %s, con slug y con barras', (idioma) => {
    for (const r of traducidas) {
      for (const ruta of [r, `/${r}/`, `${r}/un-slug`]) {
        expect(rutaInterna(idioma, rutaPublica(idioma, ruta))).toBe(ruta);
      }
    }
  });

  it.each(IDIOMAS)('una dirección antigua, en castellano, vale como interna en %s', (idioma) => {
    for (const r of traducidas) expect(rutaInterna(idioma, r)).toBe(r);
  });

  it.each(['gl', 'en'] as const)('en %s no hay dos rutas con la misma dirección', (idioma) => {
    const publicas = traducidas.map((r) => RUTAS_TRADUCIDAS[r][idioma]);
    expect(new Set(publicas).size).toBe(publicas.length);
  });

  it('cada fila lleva a una página que existe', () => {
    const sinPagina = traducidas.filter((r) => paginaDeSegmentos(r.split('/')) === 'NoEncontrado');
    expect(sinPagina).toEqual([]);
  });
});
