import type { Idioma, Texto } from './tipos';
import { ANCHO_MINI } from './marca';
import { ruta } from './proyectos';

// Diario del taller (Q-32, Q-37 a Q-42). Cada entrada vive en src/data/diario/<slug>.json, con todo su texto en
// castellano, gallego e inglés. Cómo añadir una: docs/desarrollo.md («Diario del taller»).

/**
 * Una imagen de public/ (`src` sin barra inicial, p. ej. `proyectos/tarkor/portada.webp`) con su texto alternativo y las
 * medidas reales del archivo (px): van en `width`/`height` del `<img>` y reservan el hueco sin recortar la imagen.
 */
export interface ImagenDiario {
  src: string;
  ancho: number;
  alto: number;
  alt: Texto;
  pie?: Texto;
  /** Con `true`, `src` es la versión en castellano y existen `<nombre>-gl.<ext>` y `<nombre>-en.<ext>` (mismas medidas). */
  idiomas?: boolean;
  /** Enlace externo (solo https) bajo el pie, dentro del `<figure>`. */
  enlace?: { url: string; texto: Texto };
}

import { TIPOS_ENTRADA, type TipoEntrada } from './diario-indice';
export { TIPOS_ENTRADA, type TipoEntrada };

export type Bloque =
  /** `código` entre comillas invertidas se pinta como <code>. */
  | { tipo: 'parrafo'; texto: Texto }
  /** Recuadro «Decisión» con borde celeste. */
  | { tipo: 'decision'; texto: Texto; cita: Texto }
  /** Recuadro con título y lista («Qué cambió», «Qué aprendimos»). */
  | { tipo: 'lista'; titulo: Texto; items: Texto[] }
  /** Una animación de una ficha (`animaciones` del proyecto), en reposo; reproducirla es opcional. */
  | { tipo: 'animacion'; proyecto: string; id: string; pie: Texto }
  /** Una imagen con su pie opcional (`<figure>`). */
  | ({ tipo: 'imagen' } & ImagenDiario)
  /** Rejilla de imágenes (2 columnas en móvil, 3 en escritorio), cada una con su pie opcional. */
  | { tipo: 'galeria'; imagenes: ImagenDiario[] };

export interface SeccionDiario {
  etiqueta: Texto;
  titulo: Texto;
  bloques: Bloque[];
}

export interface EntradaDiario {
  slug: string;
  /** AAAA-MM-DD: fecha de la entrada, `lastmod` del sitemap y `datePublished`. */
  fecha: string;
  /** Id de equipo.json. */
  autor: string;
  /** Slug de una ficha de src/data/proyectos/. */
  proyecto?: string;
  /** Qué clase de entrada es; sin él, `taller`. */
  tipo?: TipoEntrada;
  titulo: Texto;
  /** Entradilla bajo el título. */
  bajada: Texto;
  /** Para buscadores y redes, ≤ 160 caracteres. */
  descripcion: Texto;
  /** Imagen de cabecera (bajo la bajada), miniatura de la tarjeta y vista previa en redes. */
  portada?: Omit<ImagenDiario, 'pie' | 'idiomas' | 'enlace'>;
  secciones: SeccionDiario[];
}

/** El tipo de la entrada, `taller` si no lo dice. */
export const tipoDe = (e: EntradaDiario): TipoEntrada => e.tipo ?? 'taller';

/** La miniatura `<nombre>-mini.webp` hermana de una portada `.webp`; el test de diario.test.ts exige que exista. */
export function miniDe(src: string): string {
  return /-mini\.webp$/.test(src) ? src : src.replace(/\.webp$/, '-mini.webp');
}

/** El `src` de una imagen en un idioma: el mismo con `idiomas` en castellano, `<nombre>-gl|en.<ext>` en los otros. */
export function srcDe(imagen: Pick<ImagenDiario, 'src' | 'idiomas'>, idioma: Idioma): string {
  return imagen.idiomas && idioma !== 'es'
    ? imagen.src.replace(/\.([a-z0-9]+)$/i, `-${idioma}.$1`)
    : imagen.src;
}

/** Ruta pública (con la base de Vite) de la miniatura de la portada. */
export const rutaMini = (src: string): string => ruta(miniDe(src));

/**
 * Ancho de la tarjeta del índice (`.diario-indice`): dos columnas desde 48em (514 px como máximo, 50vw menos márgenes
 * y relleno) y una en móvil (el ancho menos ~72 px). Con él, un móvil o una pantalla normal bajan la miniatura de 720 px
 * y una de alta densidad, el original.
 */
export const SIZES_TARJETA = '(min-width: 48em) min(514px, calc(50vw - 88px)), calc(100vw - 72px)';

/** Ancho de la tarjeta en el bloque «Del diario» de fichas y perfiles: una columna hasta 64em; desde ahí, 2 o 3. */
export const SIZES_BLOQUE = '(min-width: 64em) min(514px, calc(50vw - 88px)), calc(100vw - 72px)';

/** `srcset` de la miniatura de la tarjeta: la miniatura (720 px) y, si es más ancho, el original. */
export function srcsetTarjeta(portada: { src: string; ancho: number }): string {
  const mini = `${rutaMini(portada.src)} ${ANCHO_MINI}w`;
  return portada.ancho > ANCHO_MINI ? `${mini}, ${ruta(portada.src)} ${portada.ancho}w` : mini;
}

const modulos = import.meta.glob<{ default: EntradaDiario }>('./diario/*.json', { eager: true });

/** De la más nueva a la más vieja (a igual fecha, por slug, para que el orden no dependa del sistema de archivos). */
export const entradas: EntradaDiario[] = Object.values(modulos)
  .map((m) => m.default)
  .sort((a, b) => b.fecha.localeCompare(a.fecha) || a.slug.localeCompare(b.slug));

export function buscarEntrada(slug: string | undefined): EntradaDiario | undefined {
  return entradas.find((e) => e.slug === slug);
}

/** Todos los textos de la entrada en un idioma, en orden de lectura. */
export function textosDe(entrada: EntradaDiario, idioma: Idioma): string[] {
  const textos: string[] = [entrada.titulo[idioma], entrada.bajada[idioma]];
  for (const s of entrada.secciones) {
    textos.push(s.etiqueta[idioma], s.titulo[idioma]);
    for (const b of s.bloques) {
      if (b.tipo === 'parrafo') textos.push(b.texto[idioma]);
      else if (b.tipo === 'decision') textos.push(b.texto[idioma], b.cita[idioma]);
      else if (b.tipo === 'lista') textos.push(b.titulo[idioma], ...b.items.map((i) => i[idioma]));
      else if (b.tipo === 'imagen')
        textos.push(
          ...(b.pie ? [b.pie[idioma]] : []),
          ...(b.enlace ? [b.enlace.texto[idioma]] : []),
        );
      else if (b.tipo === 'galeria')
        textos.push(
          ...b.imagenes.flatMap((i) => [
            ...(i.pie ? [i.pie[idioma]] : []),
            ...(i.enlace ? [i.enlace.texto[idioma]] : []),
          ]),
        );
      else textos.push(b.pie[idioma]);
    }
  }
  return textos;
}

const PALABRAS_POR_MINUTO = 200;

/** Minutos de lectura: palabras de títulos, bajada y bloques del idioma / 200, hacia arriba, mínimo 1. */
export function minutosLectura(entrada: EntradaDiario, idioma: Idioma): number {
  const palabras = textosDe(entrada, idioma).reduce(
    (n, t) => n + t.split(/\s+/).filter(Boolean).length,
    0,
  );
  return Math.max(1, Math.ceil(palabras / PALABRAS_POR_MINUTO));
}
