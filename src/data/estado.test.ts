import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { estadosPosibles } from './estado';
import { fichasCompletas } from './fichasCompletas';
import type { Proyecto } from './tipos';

const REGISTROS = join(__dirname, '../../docs/records');
const preparadas = readdirSync(REGISTROS)
  .filter((d) => d.startsWith('pendiente-'))
  .map((d) => JSON.parse(readFileSync(join(REGISTROS, d, 'ficha.json'), 'utf8')) as Proyecto);

describe('estado de un proyecto según su versión', () => {
  it('es estable desde la 1.0 hecha y en desarrollo antes', () => {
    expect(estadosPosibles([{ version: '0.13', estado: 'hecho' }])).toEqual(['desarrollo']);
    expect(estadosPosibles([{ version: '1.0', estado: 'hecho' }])).toEqual(['publicado']);
    expect(estadosPosibles([{ version: '1.10', estado: 'hecho' }])).toEqual(['publicado']);
    expect(
      estadosPosibles([
        { version: '0.9', estado: 'hecho' },
        { version: '1.0', estado: 'curso' },
      ]),
    ).toEqual(['desarrollo']);
    expect(estadosPosibles([{ version: '0.1', estado: 'pendiente' }])).toContain('diseno');
  });

  it('de un rango cuenta el final y rechaza una versión que no es un número', () => {
    expect(estadosPosibles([{ version: '0.1–0.4', estado: 'hecho' }])).toEqual(['desarrollo']);
    expect(estadosPosibles([{ version: '0.9–1.0', estado: 'hecho' }])).toEqual(['publicado']);
    expect(() => estadosPosibles([{ version: 'v1.0', estado: 'hecho' }])).toThrow(
      'versión de hito no válida: «v1.0»',
    );
  });

  for (const p of [...fichasCompletas, ...preparadas]) {
    it(`${p.slug}: el estado y la fase cuadran con sus hitos`, () => {
      expect(estadosPosibles(p.hitos)).toContain(p.estado);
      const estable = p.estado === 'publicado';
      expect(/^Estable · /.test(p.fase.es), p.fase.es).toBe(estable);
      expect(/^Estable · /.test(p.fase.gl), p.fase.gl).toBe(estable);
      expect(/^Stable · /.test(p.fase.en), p.fase.en).toBe(estable);
      for (const fase of Object.values(p.fase)) {
        const version = /\bv(\d+)\./.exec(fase);
        if (version) expect(Number(version[1]) >= 1, fase).toBe(estable);
      }
    });
  }
});
