import { describe, expect, it } from 'vitest';
import { NOMBRES_ATLAS, RUTA_ATLAS, tablasDelAtlas, tamano, type Atlas } from './atlas';
import datos from './model-atlas.json';
import ficha from './proyectos/galivelop-models.json';
import { IDIOMAS } from './tipos';
import { paginaDeSegmentos } from '../rutas';

const atlas: Atlas = datos;

describe('catálogo de Model Atlas (src/data/model-atlas.json)', () => {
  it('es la salida de `gmod page` que la página sabe leer', () => {
    expect(atlas.kind).toBe('gmod.page/0');
    expect(atlas.digest).toMatch(/^sha256:[0-9a-f]{64}$/);
  });

  it('todo identificador tiene su nombre en NOMBRES_ATLAS', () => {
    const usados = {
      tareas: atlas.models.flatMap((m) => m.tasks),
      maquinas: atlas.machines.map((m) => m.id),
      licencias: [
        ...atlas.licenses.map((l) => l.id),
        ...atlas.models.flatMap((m) => m.variants.map((v) => v.license)),
      ],
      usos: atlas.licenses.flatMap((l) => l.uses),
      apis: atlas.machines.flatMap((m) => m.computeApis),
    };
    const sinNombre = Object.entries(usados).flatMap(([grupo, ids]) =>
      ids.filter((id) => !(id in NOMBRES_ATLAS[grupo as keyof typeof usados])),
    );
    expect(sinNombre).toEqual([]);
  });

  // Si falla tras una versión nueva: regenerar el JSON (docs/desarrollo.md, «Catálogo de Model Atlas»).
  it('la ficha cuenta la misma versión, los mismos modelos y las mismas máquinas', () => {
    const catalogo = ficha.apartados.find((a) => a.id === 'catalogo')!;
    for (const i of IDIOMAS) expect(catalogo.intro[i]).toContain(atlas.catalogVersion);
    const valor = (nombre: string) => catalogo.items.find((x) => x.nombre.es === nombre)!.valor;
    expect(valor('Modelos')).toBe(String(atlas.models.length));
    expect(valor('Máquinas')).toBe(String(atlas.machines.length));
  });

  it('la ficha enlaza la página, y la ruta existe', () => {
    expect(ficha.pagina.ruta).toBe(`/${RUTA_ATLAS}`);
    expect(paginaDeSegmentos(RUTA_ATLAS.split('/'))).toBe('Atlas');
  });
});

describe('tamano', () => {
  it.each([
    [274302030, 'es', '262 MiB'],
    [7047429844, 'es', '6,6 GiB'],
    [7047429844, 'en', '6.6 GiB'],
    [16 * 1024 ** 3, 'gl', '16 GiB'],
    [1024 ** 3 - 1, 'es', '1 GiB'],
  ] as const)('%i en %s: %s', (bytes, idioma, texto) => {
    expect(tamano(bytes, idioma)).toBe(texto);
  });
});

describe('tablasDelAtlas', () => {
  it.each(IDIOMAS)('en %s, cada fila tiene una celda por columna y ninguna vacía', (i) => {
    for (const t of tablasDelAtlas(atlas, i)) {
      expect(t.filas.length).toBeGreaterThan(0);
      for (const f of t.filas) {
        expect(f).toHaveLength(t.columnas.length);
        expect(f.every(Boolean)).toBe(true);
      }
    }
  });

  it('una fila por variante del catálogo publicado', () => {
    const [modelos] = tablasDelAtlas(atlas, 'es');
    expect(modelos.filas).toHaveLength(atlas.models.flatMap((m) => m.variants).length);
  });

  // Las filas se prueban con un catálogo de mentira: el publicado cambia con cada versión.
  const variante = (quantization: string, bytes: number, license: string) => ({
    id: quantization,
    bytes,
    format: 'gguf',
    quantization,
    license,
  });
  const sintetico: Atlas = {
    kind: 'gmod.page/0',
    catalogVersion: '0.0.0',
    digest: `sha256:${'0'.repeat(64)}`,
    models: [
      {
        id: 'modelo-a',
        tasks: ['text', 'vision'],
        variants: [
          variante('q4_0', 512 * 1024 ** 2, 'mit'),
          variante('q8_0', 2 * 1024 ** 3, 'unconfirmed'),
        ],
      },
    ],
    machines: [
      {
        id: 'steam-deck',
        ramMiB: 16 * 1024,
        computeApis: ['vulkan', 'cpu'],
        gpus: [{ integrated: true, sharedMemory: true, vramMiB: null }],
      },
      {
        id: 'gpu-12gb',
        ramMiB: 32 * 1024,
        computeApis: [],
        gpus: [{ integrated: false, sharedMemory: false, vramMiB: 12 * 1024 }],
      },
    ],
    licenses: [
      { id: 'mit', uses: ['commercial', 'redistribute'] },
      { id: 'unconfirmed', uses: [] },
    ],
  };

  it('cada variante es una fila, con su tamaño y su licencia', () => {
    expect(tablasDelAtlas(sintetico, 'es')[0].filas).toEqual([
      ['modelo-a', 'Texto, Visión', 'gguf q4_0', '512 MiB', 'MIT'],
      ['modelo-a', 'Texto, Visión', 'gguf q8_0', '2 GiB', 'Sin confirmar'],
    ]);
  });

  it('cada máquina dice su gráfica, integrada o dedicada, y que no indica API de cómputo', () => {
    expect(tablasDelAtlas(sintetico, 'es')[1].filas).toEqual([
      ['Steam Deck', '16 GiB', 'Integrada, comparte la RAM', 'Vulkan, CPU'],
      ['Equipo con gráfica de 12 GB', '32 GiB', 'Dedicada, 12 GiB', 'Sin indicar'],
    ]);
  });

  it.each([
    ['es', 'uso comercial, redistribuir', 'Ninguno'],
    ['gl', 'uso comercial, redistribuír', 'Ningún'],
    ['en', 'commercial use, redistribution', 'None'],
  ] as const)('en %s, una licencia sin usos no permite ninguno', (i, usos, ninguno) => {
    expect(tablasDelAtlas(sintetico, i)[2].filas.map((f) => f[1])).toEqual([usos, ninguno]);
  });
});
