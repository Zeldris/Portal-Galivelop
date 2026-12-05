import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { agruparPorTipo, tiposPresentes } from './porTipo';
import { TIPOS, type TipoProyecto } from './tipos';

const x = (nombre: string, tipo: TipoProyecto) => ({ nombre, tipo });

describe('agruparPorTipo', () => {
  it('ordena los grupos como TIPOS, omite los vacíos y conserva el orden dentro de cada grupo', () => {
    const lista = [
      x('a', 'herramienta'),
      x('b', 'juego'),
      x('c', 'herramienta'),
      x('d', 'servicio'),
    ];
    expect(agruparPorTipo(lista).map((g) => [g.tipo, g.items.map((i) => i.nombre)])).toEqual([
      ['juego', ['b']],
      ['servicio', ['d']],
      ['herramienta', ['a', 'c']],
    ]);
    expect(tiposPresentes(lista)).toEqual(['juego', 'servicio', 'herramienta']);
  });

  it('sin elementos no hay grupos', () => {
    expect(agruparPorTipo([])).toEqual([]);
  });
});

// Las fichas preparadas en docs/records/pendiente-*/ entran en src/data/proyectos/ tal cual: sin tipo no entrarían listas.
describe('fichas pendientes (docs/records/pendiente-*/ficha.json)', () => {
  const raiz = join(__dirname, '..', '..', 'docs', 'records');
  const fichas = readdirSync(raiz, { withFileTypes: true })
    .filter((d) => d.isDirectory() && d.name.startsWith('pendiente-'))
    .map((d) => join(raiz, d.name, 'ficha.json'))
    .filter((f) => {
      try {
        readFileSync(f);
        return true;
      } catch {
        return false;
      }
    });

  it('hay fichas que comprobar', () => {
    expect(fichas.length).toBeGreaterThan(0);
  });

  it.each(fichas.map((f) => [f.split('/').at(-2)!, f]))('%s lleva un tipo válido', (_, f) => {
    const { tipo } = JSON.parse(readFileSync(f, 'utf8')) as { tipo?: string };
    expect(TIPOS as readonly (string | undefined)[]).toContain(tipo);
  });
});
