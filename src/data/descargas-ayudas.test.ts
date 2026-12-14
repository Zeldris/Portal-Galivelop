import { describe, expect, it } from 'vitest';
import { etiquetaDescarga, ordenarPorSistema, sistemaDeAgente } from './descargas';

describe('ayudas de descargas', () => {
  it('reconoce el sistema por el agente y no confunde Android con Linux', () => {
    expect(sistemaDeAgente('Mozilla/5.0 (X11; Linux x86_64) Firefox/120')).toBe('linux');
    expect(sistemaDeAgente('Mozilla/5.0 (Windows NT 10.0; Win64; x64)')).toBe('windows');
    expect(sistemaDeAgente('Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)')).toBe('mac');
    expect(sistemaDeAgente('macOS')).toBe('mac');
    expect(sistemaDeAgente('Mozilla/5.0 (Linux; Android 14; Pixel 8)')).toBeUndefined();
    expect(
      sistemaDeAgente('Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X)'),
    ).toBeUndefined();
  });

  it('pone primero los archivos del sistema del visitante y deja el orden sin él', () => {
    const a = [
      { sistema: 'linux', formato: 'deb' },
      { sistema: 'windows', formato: 'exe' },
      { sistema: 'linux', formato: 'appimage' },
    ] as const;
    expect(ordenarPorSistema([...a], 'windows').map((x) => x.formato)).toEqual([
      'exe',
      'deb',
      'appimage',
    ]);
    expect(ordenarPorSistema([...a], 'mac').map((x) => x.formato)).toEqual([
      'deb',
      'exe',
      'appimage',
    ]);
    expect(ordenarPorSistema([...a], undefined)).toEqual(a);
  });

  it('nombra el botón con el sistema y el formato', () => {
    expect(etiquetaDescarga({ sistema: 'linux', formato: 'appimage' })).toBe('Linux · AppImage');
    expect(etiquetaDescarga({ sistema: 'windows', formato: 'exe' })).toBe('Windows · .exe');
  });
});
