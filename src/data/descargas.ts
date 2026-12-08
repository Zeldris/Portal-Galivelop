// Ayudas de las descargas (/descargas y la ficha): nombre de cada botón y sistema del visitante. Sin imports de
// Vite ni de React: las usa también scripts/paginas-estaticas.mjs en Node.
import type { Descarga, SistemaDescarga } from './tipos';

/** Nombres propios: no se traducen. */
const NOMBRE_SISTEMA: Record<SistemaDescarga, string> = {
  linux: 'Linux',
  windows: 'Windows',
  mac: 'macOS',
};

const NOMBRE_FORMATO: Record<string, string> = {
  appimage: 'AppImage',
  deb: '.deb',
  exe: '.exe',
  msi: '.msi',
  dmg: '.dmg',
  pkg: '.pkg',
  rpm: '.rpm',
  zip: '.zip',
  'tar.gz': '.tar.gz',
};

/** Texto de un botón de descarga: «Linux · AppImage». */
export function etiquetaDescarga(d: Pick<Descarga, 'sistema' | 'formato'>): string {
  return `${NOMBRE_SISTEMA[d.sistema]} · ${NOMBRE_FORMATO[d.formato] ?? d.formato}`;
}

/**
 * Sistema de escritorio del visitante a partir de su `userAgentData.platform` o `userAgent`; `undefined` en móviles
 * (Android dice «Linux», pero un .deb no le sirve) y si no se reconoce.
 */
export function sistemaDeAgente(agente: string): SistemaDescarga | undefined {
  const a = agente.toLowerCase();
  if (/android|iphone|ipad|ipod|cros/.test(a)) return undefined;
  if (a.includes('windows')) return 'windows';
  if (/macintosh|mac os|macos/.test(a)) return 'mac';
  if (/linux|x11/.test(a)) return 'linux';
  return undefined;
}

/** Sistema del visitante; solo en el navegador. */
export function sistemaDelVisitante(): SistemaDescarga | undefined {
  if (typeof navigator === 'undefined') return undefined;
  const nav = navigator as Navigator & { userAgentData?: { platform?: string } };
  // `userAgentData.platform` da «Windows», «macOS», «Linux» o «Android»; si no está, el `userAgent` de toda la vida.
  return sistemaDeAgente(nav.userAgentData?.platform || nav.userAgent);
}

/** Archivos con los del sistema dado primero (el orden de la ficha se respeta dentro de cada grupo). */
export function ordenarPorSistema<T extends Pick<Descarga, 'sistema'>>(
  archivos: T[],
  sistema: SistemaDescarga | undefined,
): T[] {
  if (!sistema) return archivos;
  return [
    ...archivos.filter((a) => a.sistema === sistema),
    ...archivos.filter((a) => a.sistema !== sistema),
  ];
}
