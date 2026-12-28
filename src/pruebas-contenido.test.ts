import { readdirSync, readFileSync } from 'node:fs';
import { join, sep } from 'node:path';
import { describe, expect, it } from 'vitest';

// La tarea semanal publica contenido sin revisar código: una prueba de lógica atada a las fichas, entradas o guiones
// publicados le puede parar la publicación (REVIEW.md, «Tests»). Esto obliga a decidirlo al escribir la prueba.
const CARGAN_CONTENIDO =
  'canal|diario|equipo|fichasCompletas|legal|muro|muro-umbral|novedades|proximamente|proyectos';
const SENALES = [
  /from\s+['"][^'"]*\.json['"]/,
  /import\(\s*['"`][^'"`]*\.json/,
  /\breadFileSync\b|\breaddirSync\b/,
  /import\.meta\.glob/,
  new RegExp(`from\\s+['"][^'"]*/(?:${CARGAN_CONTENIDO})(?:\\.ts)?['"]`),
];
const leeContenido = (fuente: string) => SENALES.some((s) => s.test(fuente));

/** Las que ya leían contenido o archivos del repo el 2026-12-24, y las que se añadan después a propósito. */
const REVISADAS: string[] = [
  'scripts/guion-duracion.test.mjs',
  'src/components/Enlace.test.ts',
  'src/components/Tema.test.ts',
  'src/components/accesibilidad.test.tsx',
  'src/components/animaciones/animaciones.test.ts',
  'src/components/proyectos-lista.test.tsx',
  'src/data/atlas.test.ts',
  'src/data/descargas.test.ts',
  'src/data/diario.test.ts',
  'src/data/equipo.test.ts',
  'src/data/estado.test.ts',
  'src/data/guiones.test.ts',
  'src/data/legal.test.ts',
  'src/data/marca.test.ts',
  'src/data/metatexto.test.ts',
  'src/data/muro-umbral.test.ts',
  'src/data/muro.test.ts',
  'src/data/novedades.test.ts',
  'src/data/og.test.ts',
  'src/data/pendiente.test.ts',
  'src/data/porTipo.test.ts',
  'src/data/proximamente.test.ts',
  'src/data/proyectos.test.ts',
  'src/data/tarea-semanal.test.ts',
  'src/data/tonos.test.ts',
  'src/documentos.test.ts',
  'src/estatico-muro.test.ts',
  'src/estatico-sintetico.test.ts',
  'src/estatico.test.ts',
  'src/estilos/clases.test.ts',
  'src/estilos/marca.test.ts',
  'src/estilos/tokens-doc.test.ts',
  'src/i18n/relleno.test.ts',
  'src/muro-oculto.test.tsx',
  'src/pages/diario-indice.test.tsx',
  'src/pages/diario.test.tsx',
  'src/pages/guion.test.tsx',
  'src/paginas.test.ts',
  'src/pruebas-contenido.test.ts',
  'src/rutas.test.ts',
  'src/utils/ancla.test.ts',
  'src/utils/formatoMp3.test.ts',
];

const pruebas = ['src', 'scripts', 'tools'].flatMap((raiz) =>
  readdirSync(raiz, { recursive: true, encoding: 'utf8' })
    .filter((f) => /\.test\.\w+$/.test(f) && !f.includes('node_modules'))
    .map((f) => join(raiz, f).split(sep).join('/')),
);
const queLeen = pruebas.filter((f) => leeContenido(readFileSync(f, 'utf8')));

describe('pruebas atadas al contenido publicado', () => {
  it('reconoce las formas de leer contenido y deja pasar los datos sintéticos', () => {
    for (const f of [
      "import datos from './model-atlas.json';",
      "const f = await import('./proyectos/tarkor.json');",
      "readFileSync('docs/x.md', 'utf8')",
      "import.meta.glob('./diario/*.json')",
      "import { proyectos } from '../data/proyectos';",
      "import {\n  entradas,\n} from './diario';",
    ])
      expect(leeContenido(f), f).toBe(true);
    for (const f of ["import { tamano } from './atlas';", "const ficha = { slug: 'prueba' };"])
      expect(leeContenido(f), f).toBe(false);
  });

  it('una prueba nueva usa datos sintéticos o se apunta aquí a propósito', () => {
    expect(
      queLeen.filter((f) => !REVISADAS.includes(f)),
      'Leen contenido publicado. Si prueban lógica, usa datos sintéticos (REVIEW.md, «Tests»); si es una prueba de ' +
        'humo que no cambia al añadir una ficha o una entrada, apúntala en REVISADAS de src/pruebas-contenido.test.ts',
    ).toEqual([]);
  });

  it('la lista no guarda pruebas que ya no leen contenido', () => {
    expect(
      REVISADAS.filter((f) => !queLeen.includes(f)),
      'Quítalas de REVISADAS',
    ).toEqual([]);
  });
});
