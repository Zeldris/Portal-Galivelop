/**
 * MP3 del lector descargados enteros antes de sonar. Un MP3 que suena mientras aún se descarga se oía con eco en
 * Chrome de Android (la primera sección, la única sin precarga, y solo sin caché: primera visita o idioma nuevo); el
 * mismo archivo ya descargado suena bien. `traer` da una URL de objeto del archivo entero; si la descarga falla, la
 * URL original (suena como antes, en streaming). Una descarga en curso se comparte: precargar y reproducir el mismo
 * trozo no lo bajan dos veces.
 */
export interface AlmacenAudio {
  traer(url: string): Promise<string>;
  /** Cancela las descargas y suelta las URL de objeto de todo lo que no esté en `conservar` (el trozo y el siguiente). */
  soltarSalvo(conservar: readonly string[]): void;
  /** Cancela y suelta todo. */
  liberar(): void;
}

export interface OpcionesAlmacen {
  descargar?: (url: string, senal: AbortSignal) => Promise<Blob>;
  crearUrl?: (blob: Blob) => string;
  revocar?: (url: string) => void;
}

async function descargarEntero(url: string, senal: AbortSignal): Promise<Blob> {
  const r = await fetch(url, { signal: senal });
  if (!r.ok) throw new Error(`HTTP ${r.status} en ${url}`);
  return r.blob();
}

interface Entrada {
  promesa: Promise<string>;
  control: AbortController;
  objeto: string | null;
  vigente: boolean;
}

export function crearAlmacenAudio({
  descargar = descargarEntero,
  crearUrl = (b) => URL.createObjectURL(b),
  revocar = (u) => URL.revokeObjectURL(u),
}: OpcionesAlmacen = {}): AlmacenAudio {
  const entradas = new Map<string, Entrada>();
  const soltarSalvo = (conservar: readonly string[]) => {
    for (const [url, e] of entradas) {
      if (conservar.includes(url)) continue;
      e.vigente = false;
      e.control.abort();
      if (e.objeto) revocar(e.objeto);
      entradas.delete(url);
    }
  };
  return {
    traer(url) {
      const hay = entradas.get(url);
      if (hay) return hay.promesa;
      const control = new AbortController();
      const e: Entrada = { promesa: Promise.resolve(url), control, objeto: null, vigente: true };
      e.promesa = descargar(url, control.signal).then(
        (blob) => {
          // Soltada mientras bajaba: nadie la usará.
          if (!e.vigente) return url;
          e.objeto = crearUrl(blob);
          return e.objeto;
        },
        () => {
          // Un fallo no se guarda: el siguiente intento vuelve a descargar.
          if (entradas.get(url) === e) entradas.delete(url);
          return url;
        },
      );
      entradas.set(url, e);
      return e.promesa;
    },
    soltarSalvo,
    liberar: () => soltarSalvo([]),
  };
}
