import { describe, expect, it } from 'vitest';
import { fichasCompletas as proyectos } from './fichasCompletas';
import { textosIncompletos } from './textosIncompletos';
import type { SistemaDescarga } from './tipos';

const SISTEMAS: SistemaDescarga[] = ['linux', 'windows', 'mac'];
const FORMATOS: Record<SistemaDescarga, string[]> = {
  linux: ['appimage', 'deb', 'rpm', 'tar.gz'],
  windows: ['exe', 'msi', 'zip'],
  mac: ['dmg', 'pkg', 'zip'],
};

const conDescargas = proyectos.filter((p) => p.descargas);

describe('descargas de los proyectos', () => {
  it('hay al menos un proyecto con instaladores (Galivelop Terminal)', () => {
    expect(conDescargas.map((p) => p.slug)).toContain('galivelop-terminal');
  });

  for (const p of conDescargas) {
    const d = p.descargas!;
    describe(p.slug, () => {
      const base = new RegExp(
        `^https://github\\.com/Zeldris/[\\w.-]+/releases/download/v${d.version.replaceAll('.', '\\.')}/[^/]+$`,
      );

      it('la versión es de la forma mayor.menor.parche', () => {
        expect(d.version).toMatch(/^\d+\.\d+\.\d+$/);
      });

      it('todas las URLs son https, de un repo de github.com/Zeldris y de la misma versión', () => {
        for (const url of [d.sumas, ...d.archivos.map((a) => a.url)])
          expect(url, url).toMatch(base);
      });

      it('las sumas son un SHA256SUMS y todos los archivos salen del mismo repo', () => {
        expect(d.sumas).toMatch(/\/SHA256SUMS$/);
        const repo = (u: string) => u.split('/releases/')[0];
        for (const a of d.archivos) expect(repo(a.url)).toBe(repo(d.sumas));
      });

      it('casa con el último hito hecho (mismo mayor.menor)', () => {
        const hechos = p.hitos.filter((h) => h.estado === 'hecho' && h.version);
        expect(hechos.length).toBeGreaterThan(0);
        const ultimo = hechos[hechos.length - 1].version!;
        expect(d.version.split('.').slice(0, 2).join('.')).toBe(ultimo);
      });

      it('cada archivo tiene un sistema y un formato válidos, sin repetir', () => {
        expect(d.archivos.length).toBeGreaterThan(0);
        for (const a of d.archivos) {
          expect(SISTEMAS, `sistema «${a.sistema}»`).toContain(a.sistema);
          expect(FORMATOS[a.sistema], `formato «${a.formato}» de ${a.sistema}`).toContain(
            a.formato,
          );
        }
        const claves = d.archivos.map((a) => `${a.sistema}/${a.formato}`);
        expect(new Set(claves).size).toBe(claves.length);
      });

      it('sus notas están en castellano, gallego e inglés', () => {
        expect(textosIncompletos(d, `${p.slug}.descargas`)).toEqual([]);
      });
    });
  }

  it('una URL de otra versión, de otro dueño o sin https se detecta (el test mira el motivo)', () => {
    const base = /^https:\/\/github\.com\/Zeldris\/[\w.-]+\/releases\/download\/v1\.0\.5\/[^/]+$/;
    expect('https://github.com/Zeldris/x/releases/download/v1.0.4/a.deb').not.toMatch(base);
    expect('https://github.com/otro/x/releases/download/v1.0.5/a.deb').not.toMatch(base);
    expect('http://github.com/Zeldris/x/releases/download/v1.0.5/a.deb').not.toMatch(base);
  });
});
