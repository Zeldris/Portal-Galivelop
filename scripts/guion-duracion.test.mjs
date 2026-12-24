import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { conDuracion } from './guion-duracion.mjs';

const UNA = `{
  "pagina": "/",
  "audio": ["es", "gl"],
  "duracion": { "es": 1, "gl": 2 },
  "secciones": 9,
  "narra": "2026-12-24",
  "trozos": [
    { "seccion": "a", "es": "uno" },
    { "seccion": "b", "es": "dos" }
  ]
}
`;
const ESPERADO = UNA.replace('"es": 1, "gl": 2', '"es": 10, "gl": 20').replace(': 9,', ': 2,');
const NUEVA = { es: 10, gl: 20 };

describe('conDuracion', () => {
  it('pone la duración y las secciones sin tocar el resto', () => {
    expect(conDuracion(UNA, NUEVA)).toBe(ESPERADO);
  });

  it('con `audio` y `duracion` en varias líneas, el mismo resultado (2026-12-24: dejaba un JSON inválido)', () => {
    const varias = UNA.replace('["es", "gl"]', '[\n    "es",\n    "gl"\n  ]').replace(
      '{ "es": 1, "gl": 2 }',
      '{\n    "es": 1,\n    "gl": 2\n  }',
    );
    expect(conDuracion(varias, NUEVA)).toBe(ESPERADO);
  });

  it('las añade si el guion aún no las lleva, y vale sin audio', () => {
    const sin = UNA.replace(/ {2}"(duracion|secciones)".*\n/g, '');
    expect(conDuracion(sin, NUEVA)).toBe(ESPERADO);
    const mudo = JSON.parse(conDuracion(sin.replace('["es", "gl"]', '[]'), {}));
    expect(mudo).toMatchObject({ audio: [], duracion: {}, secciones: 2 });
  });

  it('se niega, en vez de devolver un guion roto, si no reconoce el formato', () => {
    expect(() => conDuracion(UNA.replace('  "audio"', '    "audio"'), NUEVA)).toThrow('no se escribe');
    expect(() => conDuracion('{\n  "trozos": []\n}\n', {})).toThrow('sin la lista "audio"');
  });

  it('con los datos que ya llevan, los guiones del portal se quedan igual', () => {
    const dir = join(import.meta.dirname, '..', 'src', 'data', 'guiones');
    const cambian = readdirSync(dir).filter((f) => {
      const texto = readFileSync(join(dir, f), 'utf8');
      return conDuracion(texto, JSON.parse(texto).duracion) !== texto;
    });
    expect(cambian).toEqual([]);
  });
});
