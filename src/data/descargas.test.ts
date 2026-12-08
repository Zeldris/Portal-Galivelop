import { describe, expect, it } from 'vitest';
import { FORMATOS } from './descargas';
import { fichasCompletas as proyectos } from './fichasCompletas';
import { textosIncompletos } from './textosIncompletos';
import type { Descarga } from './tipos';

type Ficha = { slug: string; hitos: { estado: string; version?: string }[]; descargas?: unknown };
type Descargas = {
  version: string;
  sumas: string;
  archivos: Pick<Descarga, 'sistema' | 'formato' | 'url'>[] & { nota?: unknown }[];
};

/** Los motivos por los que las descargas de una ficha no valen; vacío si valen. */
function motivos(p: Ficha): string[] {
  const d = p.descargas as Descargas;
  const fallos: string[] = [];
  if (!/^\d+\.\d+\.\d+$/.test(d.version)) fallos.push('versión: no es mayor.menor.parche');
  const base = new RegExp(
    `^https://github\\.com/Zeldris/[\\w.-]+/releases/download/v${d.version.replaceAll('.', '\\.')}/[^/]+$`,
  );
  for (const url of [d.sumas, ...d.archivos.map((a) => a.url)])
    if (!base.test(url)) fallos.push(`url: ${url} no es https, de Zeldris y de la versión`);
  if (!/\/SHA256SUMS$/.test(d.sumas)) fallos.push('sumas: no es un SHA256SUMS');
  const repo = (u: string) => u.split('/releases/')[0];
  if (d.archivos.some((a) => repo(a.url) !== repo(d.sumas)))
    fallos.push('repo: archivos de otro repo');
  const hechos = p.hitos.filter((h) => h.estado === 'hecho' && h.version);
  const ultimo = hechos[hechos.length - 1]?.version;
  if (!ultimo || d.version.split('.').slice(0, 2).join('.') !== ultimo)
    fallos.push('hito: la versión no casa con el último hito hecho');
  if (d.archivos.length === 0) fallos.push('archivos: no hay ninguno');
  for (const a of d.archivos) {
    if (!FORMATOS[a.sistema]) fallos.push(`sistema: «${a.sistema}» no es válido`);
    else if (!(a.formato in FORMATOS[a.sistema]))
      fallos.push(`formato: «${a.formato}» no es válido en ${a.sistema}`);
  }
  const claves = d.archivos.map((a) => `${a.sistema}/${a.formato}`);
  if (new Set(claves).size !== claves.length) fallos.push('repetido: sistema y formato');
  fallos.push(...textosIncompletos(d, `${p.slug}.descargas`).map((t) => `notas: ${t}`));
  return fallos;
}

const U = 'https://github.com/Zeldris/x/releases/download/v1.0.5/';
const buena = (): Ficha => ({
  slug: 'sintetica',
  hitos: [{ estado: 'hecho', version: '1.0' }],
  descargas: {
    version: '1.0.5',
    sumas: `${U}SHA256SUMS`,
    archivos: [
      { sistema: 'linux', formato: 'deb', url: `${U}a.deb` },
      {
        sistema: 'windows',
        formato: 'exe',
        url: `${U}a.exe`,
        nota: { es: 'a', gl: 'b', en: 'c' },
      },
    ],
  },
});
const con = (f: (d: Descargas, p: Ficha) => void): string[] => {
  const p = buena();
  f(p.descargas as Descargas, p);
  return motivos(p);
};

describe('reglas de las descargas (ficha sintética)', () => {
  it('una ficha buena no falla', () => expect(motivos(buena())).toEqual([]));

  const casos: [string, (d: Descargas, p: Ficha) => void, string][] = [
    ['versión mal formada', (d) => (d.version = '1.0'), 'versión'],
    [
      'url de otra versión',
      (d) => (d.archivos[0].url = d.archivos[0].url.replace('v1.0.5', 'v1.0.4')),
      'url',
    ],
    [
      'url de otro dueño',
      (d) => (d.archivos[0].url = d.archivos[0].url.replace('Zeldris', 'otro')),
      'url',
    ],
    [
      'url sin https',
      (d) => (d.archivos[0].url = d.archivos[0].url.replace('https', 'http')),
      'url',
    ],
    ['sumas que no son SHA256SUMS', (d) => (d.sumas = `${U}otra.txt`), 'sumas'],
    [
      'archivo de otro repo',
      (d) => (d.archivos[0].url = d.archivos[0].url.replace('/x/', '/y/')),
      'repo',
    ],
    ['hito de otro mayor.menor', (_d, p) => (p.hitos[0].version = '0.9'), 'hito'],
    ['sin hito hecho', (_d, p) => (p.hitos = []), 'hito'],
    ['sin archivos', (d) => (d.archivos = []), 'archivos'],
    [
      'sistema inválido',
      (d) => ((d.archivos[0] as { sistema: string }).sistema = 'beos'),
      'sistema',
    ],
    ['formato inválido', (d) => (d.archivos[0].formato = 'exe'), 'formato'],
    ['archivo repetido', (d) => d.archivos.push({ ...d.archivos[0] }), 'repetido'],
    [
      'nota sin gallego',
      (d) => ((d.archivos[1] as { nota?: unknown }).nota = { es: 'a', en: 'c' }),
      'notas',
    ],
  ];
  for (const [nombre, cambia, motivo] of casos)
    it(`falla por: ${nombre}`, () => {
      const fallos = con(cambia);
      expect(fallos.length).toBeGreaterThan(0);
      expect(
        fallos.every(
          (f) => f.startsWith(`${motivo}:`) || f.startsWith('url:') || f.startsWith('repo:'),
        ),
      ).toBe(true);
      expect(fallos.some((f) => f.startsWith(`${motivo}:`))).toBe(true);
    });
});

describe('descargas de las fichas reales', () => {
  for (const p of proyectos.filter((x) => x.descargas))
    it(`${p.slug} cumple las reglas`, () => {
      expect(motivos(p as unknown as Ficha)).toEqual([]);
    });
});
