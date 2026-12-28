import { existsSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const DOCUMENTOS = ['GLOSSARY.md', 'AGENTS.md', 'docs/desarrollo.md'];

// Rutas `src/…` y `scripts/…` entre comillas invertidas; las que llevan `<…>`, `*` o `{…}` son plantillas.
const rutasCitadas = (texto: string): string[] =>
  [...texto.matchAll(/`((?:src|scripts)\/[^`\s]+)`/g)]
    .map((m) => m[1].replace(/[#:].*$/, ''))
    .filter((ruta) => !/[<>*{}…]/.test(ruta));

describe('documentos', () => {
  it('saca las rutas concretas y salta las plantillas', () => {
    expect(rutasCitadas('`src/a.ts:3` `scripts/b.mjs#x` `src/<slug>.json` `src/*.ts`')).toEqual([
      'src/a.ts',
      'scripts/b.mjs',
    ]);
  });

  it.each(DOCUMENTOS)('%s solo cita archivos que existen', (documento) => {
    const rutas = rutasCitadas(readFileSync(documento, 'utf8'));
    expect(rutas.filter((ruta) => !existsSync(ruta))).toEqual([]);
  });
});
