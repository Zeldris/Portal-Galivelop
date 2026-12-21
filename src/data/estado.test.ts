import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { estadosPosibles } from './estado';
import { fichasCompletas } from './fichasCompletas';
import type { Proyecto } from './tipos';

const REGISTROS = join(__dirname, '../../docs/records');
const preparadas = readdirSync(REGISTROS)
  .filter((d) => d.startsWith('pendiente-') && existsSync(join(REGISTROS, d, 'ficha.json')))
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

  for (const p of [...fichasCompletas, ...preparadas]) {
    it(`${p.slug}: el estado y la fase cuadran con sus hitos`, () => {
      expect(estadosPosibles(p.hitos)).toContain(p.estado);
      if (p.estado === 'publicado')
        expect(Object.values(p.fase).join(' ')).not.toMatch(
          /en desarrollo|en desenvolvemento|in development/i,
        );
    });
  }
});
