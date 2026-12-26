import type { Idioma } from './tipos';

/** Un vídeo de YouTube con su portada servida desde el portal (la dirección del canal está en `MARCA.youtube`). */
export interface Presentacion {
  youtube: string;
  portada: { src: string; ancho: number; alto: number };
  /** Segundos. */
  duracion: number;
  /** El de la voz y el texto en pantalla. */
  idioma: Idioma;
  /** De qué pieza sale, `<repo>:<ruta>`; lo lee `recoger.py` (gw-portal) para no volver a proponerla. */
  origen?: string;
}

const portada = (i: 'es' | 'en') => ({
  src: `marca/video-presentacion-${i}.webp`,
  ancho: 1280,
  alto: 720,
});
const es: Presentacion = {
  youtube: 'https://youtu.be/jUzNEYf-zxM',
  portada: portada('es'),
  duracion: 80,
  idioma: 'es',
  origen: 'galivelop-video-generator:content/proyectos/galivelop/2026-12-23',
};

/** El vídeo de presentación del canal por idioma de la página. No hay uno en gallego: va el de castellano. */
export const PRESENTACION: Record<Idioma, Presentacion> = {
  es,
  gl: es,
  en: {
    youtube: 'https://youtu.be/PQY1VtB-jJ8',
    portada: portada('en'),
    duracion: 81,
    idioma: 'en',
    origen: 'galivelop-video-generator:content/proyectos/galivelop/2026-12-23',
  },
};
