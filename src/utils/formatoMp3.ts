/**
 * Formato de un MP3 leído de la cabecera de su primera trama (tras la etiqueta ID3v2, si la hay), sin el bitrate: esa
 * trama suele ser la cabecera Xing/Info, con uno propio. Sirve para comprobar que todos los audios del lector, y el
 * silencio de desbloqueo, van en el mismo formato: un silencio en otro (WAV de 8 kHz) sonando junto al primer trozo
 * coincidió con el primer audio que se oía mal en Chrome de Android (2026-12-03).
 */
export interface FormatoMp3 {
  /** `1`, `2` o `2.5` (MPEG-1, MPEG-2, MPEG-2.5). */
  version: string;
  capa: number;
  hz: number;
  canales: 1 | 2;
}

const HZ: Record<string, number[]> = {
  '1': [44100, 48000, 32000],
  '2': [22050, 24000, 16000],
  '2.5': [11025, 12000, 8000],
};

function inicioDeTramas(b: Uint8Array): number {
  if (b[0] === 0x49 && b[1] === 0x44 && b[2] === 0x33) {
    // ID3v2: 10 bytes de cabecera y tamaño «syncsafe» (7 bits por byte), más 10 de pie si lo lleva.
    const tam =
      ((b[6] & 0x7f) << 21) | ((b[7] & 0x7f) << 14) | ((b[8] & 0x7f) << 7) | (b[9] & 0x7f);
    return 10 + tam + (b[5] & 0x10 ? 10 : 0);
  }
  return 0;
}

/** `null` si no hay una cabecera de trama válida donde empiezan las tramas. */
export function formatoMp3(b: Uint8Array): FormatoMp3 | null {
  const i = inicioDeTramas(b);
  if (i + 4 > b.length || b[i] !== 0xff || (b[i + 1] & 0xe0) !== 0xe0) return null;
  const v = (b[i + 1] >> 3) & 3;
  const c = (b[i + 1] >> 1) & 3;
  const version = v === 3 ? '1' : v === 2 ? '2' : v === 0 ? '2.5' : null;
  const capa = c === 1 ? 3 : c === 2 ? 2 : c === 3 ? 1 : null;
  const indiceHz = (b[i + 2] >> 2) & 3;
  if (!version || !capa || indiceHz === 3) return null;
  return { version, capa, hz: HZ[version][indiceHz], canales: b[i + 3] >> 6 === 3 ? 1 : 2 };
}

/** Los bytes de una URL `data:` en base64 (el silencio de desbloqueo). */
export function bytesDeDataUrl(url: string): Uint8Array {
  return Uint8Array.from(atob(url.slice(url.indexOf(',') + 1)), (c) => c.charCodeAt(0));
}
