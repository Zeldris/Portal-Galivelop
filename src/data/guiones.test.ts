import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { claveDeGuion, rutaAudio, type Guion } from '../utils/guion';
import { estadoGuion, fechaMasNueva } from './guionFecha';

const RAIZ = join(__dirname, '..', '..');
const DIR = join(__dirname, 'guiones');
const claves = readdirSync(DIR)
  .filter((f) => f.endsWith('.json'))
  .map((f) => f.replace(/\.json$/, ''));
const leer = (clave: string) =>
  JSON.parse(readFileSync(join(DIR, `${clave}.json`), 'utf8')) as Guion;

describe('índice de los guiones (lo que importa LectorCarga en el JS inicial)', () => {
  it('coincide con los guiones: si no, `node scripts/duracion-audios.mjs --indice`', () => {
    const indice = JSON.parse(
      readFileSync(join(__dirname, 'guiones-indice.json'), 'utf8'),
    ) as Record<string, unknown>;
    const esperado = Object.fromEntries(
      claves.map((c) => {
        const g = leer(c);
        return [
          c,
          {
            pagina: g.pagina,
            audio: g.audio ?? [],
            duracion: g.duracion ?? {},
            secciones: g.secciones ?? 0,
          },
        ];
      }),
    );
    expect(indice).toEqual(esperado);
  });

  it('el JS inicial del build (script y precargas) no lleva el texto de los guiones (si hay dist/)', () => {
    const html = join(RAIZ, 'dist', 'index.html');
    if (!existsSync(html)) return;
    const doc = readFileSync(html, 'utf8');
    const hrefs = [
      ...doc.matchAll(/<link[^>]+modulepreload[^>]+href="([^"]+)"/g),
      ...doc.matchAll(/<script[^>]+type="module"[^>]+src="([^"]+)"/g),
    ].map((m) => m[1].replace(/^\/Portal-Galivelop\//, ''));
    expect(hrefs.length).toBeGreaterThan(0);
    const frase = leer('tarkor').trozos[0].es.slice(0, 60);
    const con = hrefs.filter((h) => readFileSync(join(RAIZ, 'dist', h), 'utf8').includes(frase));
    expect(con).toEqual([]);
  });
});

describe('audio de los guiones', () => {
  it('todo guion lleva `audio` (lista, `[]` sin audio): `LectorCarga` lo importa y el build falla sin él', () => {
    const mal = claves.filter((c) => !Array.isArray(leer(c).audio));
    expect(mal).toEqual([]);
  });

  it('cada idioma de `audio` tiene el MP3 de cada trozo, con su nombre esperado', () => {
    const faltan: string[] = [];
    for (const clave of claves) {
      const g = leer(clave);
      for (const idioma of g.audio ?? []) {
        g.trozos.forEach((t, i) => {
          const ruta = rutaAudio('', idioma, clave, i, t.seccion);
          if (!existsSync(join(RAIZ, 'public', ruta))) faltan.push(ruta);
        });
      }
    }
    expect(faltan).toEqual([]);
  });

  it('un guion sin `audio` en un idioma no tiene su carpeta de audio a medias', () => {
    for (const clave of claves) {
      const g = leer(clave);
      for (const idioma of ['es', 'gl', 'en']) {
        if (g.audio?.includes(idioma)) continue;
        expect(
          existsSync(join(RAIZ, 'public', 'audio', idioma, clave)),
          `public/audio/${idioma}/${clave} existe pero el guion no lista «${idioma}» en "audio"`,
        ).toBe(false);
      }
    }
  });

  it('cada idioma de `audio` tiene su `duracion` (segundos) y `secciones` cuenta los trozos: node scripts/duracion-audios.mjs', () => {
    const mal: string[] = [];
    for (const clave of claves) {
      const g = leer(clave);
      for (const idioma of g.audio ?? []) {
        const s = g.duracion?.[idioma];
        if (typeof s !== 'number' || !(s > 0)) mal.push(`${clave}: sin duracion.${idioma}`);
      }
      if ((g.audio ?? []).length > 0 && g.secciones !== g.trozos.length)
        mal.push(`${clave}: secciones ${g.secciones} y ${g.trozos.length} trozos`);
    }
    expect(mal).toEqual([]);
  });

  it('la clave del guion sale de su ruta', () => {
    for (const clave of claves) expect(claveDeGuion(leer(clave).pagina), clave).toBe(clave);
  });

  it('cada trozo lleva su texto en gallego e inglés, distinto del castellano', () => {
    const mal: string[] = [];
    for (const clave of claves)
      for (const t of leer(clave).trozos)
        for (const idioma of ['gl', 'en'] as const) {
          const texto = t[idioma]?.trim();
          if (!texto) mal.push(`${clave}/${t.seccion}: falta «${idioma}»`);
          else if (texto === t.es.trim())
            mal.push(`${clave}/${t.seccion}: «${idioma}» igual que «es»`);
        }
    expect(mal).toEqual([]);
  });

  it('el gallego no lleva `¿` ni `¡` iniciales (decisión de la persona, 2026-11-17)', () => {
    const mal: string[] = [];
    for (const clave of claves)
      for (const t of leer(clave).trozos)
        if (t.gl?.includes('¿') || t.gl?.includes('¡')) mal.push(`${clave}/${t.seccion}`);
    expect(mal).toEqual([]);
  });

  it('cada `frase` de un enfoque aparece una sola vez en el `es` de su trozo', () => {
    const mal: string[] = [];
    for (const clave of claves)
      for (const t of leer(clave).trozos)
        for (const e of t.enfoques ?? []) {
          const veces = t.es.split(e.frase).length - 1;
          if (veces !== 1) mal.push(`${clave}/${t.seccion}: «${e.frase}» aparece ${veces} veces`);
        }
    expect(mal).toEqual([]);
  });

  it('cada enfoque lleva su frase en gallego e inglés, una sola vez en el texto de ese idioma', () => {
    const mal: string[] = [];
    for (const clave of claves)
      for (const t of leer(clave).trozos)
        for (const e of t.enfoques ?? [])
          for (const idioma of ['gl', 'en'] as const) {
            const frase = e[idioma];
            const veces = frase ? (t[idioma] ?? '').split(frase).length - 1 : 0;
            if (veces !== 1)
              mal.push(
                `${clave}/${t.seccion}/${e.ver}: «${idioma}» ${frase ? `aparece ${veces} veces` : 'falta'}`,
              );
          }
    expect(mal).toEqual([]);
  });

  it('las frases de los enfoques de un trozo son distintas entre sí en cada idioma', () => {
    const mal: string[] = [];
    for (const clave of claves)
      for (const t of leer(clave).trozos)
        for (const idioma of ['es', 'gl', 'en'] as const) {
          const frases = (t.enfoques ?? []).map((e) => (idioma === 'es' ? e.frase : e[idioma]));
          const repetidas = frases.filter((f, i) => f && frases.indexOf(f) !== i);
          for (const f of new Set(repetidas))
            mal.push(`${clave}/${t.seccion}: «${f}» repetida en «${idioma}»`);
        }
    expect(mal).toEqual([]);
  });
});

/** `actualizado` de cada JSON de una carpeta de datos, por slug. */
function fechas(carpeta: string): Record<string, string> {
  const dir = join(__dirname, carpeta);
  const r: Record<string, string> = {};
  for (const f of readdirSync(dir).filter((f) => f.endsWith('.json')))
    r[f.replace(/\.json$/, '')] = (
      JSON.parse(readFileSync(join(dir, f), 'utf8')) as { actualizado: string }
    ).actualizado;
  return r;
}

describe('fecha de los guiones', () => {
  it('avisa (sin fallar) de cada guion más viejo que la página que narra', () => {
    const proy = fechas('proyectos');
    const prod = existsSync(join(__dirname, 'productos')) ? fechas('productos') : {};
    // Ficha de proyecto o producto: su `actualizado`; inicio y productos: el más nuevo de lo que listan. Sin fecha
    // en los datos (equipo, proponer, unirse, novedades y los miembros): se omiten.
    const fechaDe = (clave: string): string | undefined =>
      clave === 'inicio'
        ? fechaMasNueva(Object.values(proy))
        : clave === 'productos'
          ? fechaMasNueva(Object.values(prod))
          : (proy[clave] ?? prod[clave]);
    const avisos = claves.flatMap((c) => {
      const narra = (leer(c) as Guion & { narra?: string }).narra;
      const f = fechaDe(c);
      return narra && estadoGuion(narra, f) === 'desfasado'
        ? [`AVISO guion «${c}»: narra ${narra} y la página es de ${f}; revisa el guion y su fecha`]
        : [];
    });
    for (const a of avisos) console.warn(a);
    expect(true).toBe(true);
  });
});
