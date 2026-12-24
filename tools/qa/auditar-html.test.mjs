import { createRequire } from 'node:module';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

const { rutaDe, DIST } = createRequire(import.meta.url)('./auditar-html.cjs');
const de = (dir) => rutaDe(join(DIST, dir, 'index.html'));

describe('rutaDe', () => {
  it('las tres versiones de una página traducida caen en el mismo grupo de paridad', () => {
    expect(['proyectos/x', 'gl/proxectos/x', 'en/projects/x'].map((d) => de(d).base)).toEqual(
      Array(3).fill('/proyectos/x/'),
    );
    expect(['', 'gl', 'en'].map((d) => de(d).base)).toEqual(['/', '/', '/']);
    expect(de('en/get-involved/join').base).toBe('/participa/unirse/');
  });
  it('conserva la dirección publicada y su idioma', () => {
    expect(de('en/projects/x')).toMatchObject({ ruta: '/en/projects/x/', idioma: 'en' });
  });
});
