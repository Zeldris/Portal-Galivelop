/**
 * MP3 del lector descargados enteros antes de sonar. Un MP3 que suena mientras aún se descarga se oía con eco en
 * Chrome de Android (la primera sección, la única sin precarga, y solo sin caché: primera visita o idioma nuevo); el
 * mismo archivo ya descargado suena bien. `traer` da una URL de objeto del archivo entero; si la descarga falla, la
 * URL original (suena como antes, en streaming). Una descarga en curso se comparte: precargar y reproducir el mismo
 * trozo no lo bajan dos veces.
 */
export interface AlmacenAudio {
  traer(url: string): Promise<string>;
  /** Suelta las URL de objeto; lo que aún se esté descargando se suelta al llegar. */
  liberar(): void;
}

export interface OpcionesAlmacen {
  descargar?: (url: string) => Promise<Blob>;
  crearUrl?: (blob: Blob) => string;
  revocar?: (url: string) => void;
}

async function descargarEntero(url: string): Promise<Blob> {
  const r = await fetch(url);
  if (!r.ok) throw new Error(`HTTP ${r.status} en ${url}`);
  return r.blob();
}

export function crearAlmacenAudio({
  descargar = descargarEntero,
  crearUrl = (b) => URL.createObjectURL(b),
  revocar = (u) => URL.revokeObjectURL(u),
}: OpcionesAlmacen = {}): AlmacenAudio {
  let entradas = new Map<string, Promise<string>>();
  let creadas: string[] = [];
  let generacion = 0;
  return {
    traer(url) {
      const hay = entradas.get(url);
      if (hay) return hay;
      const gen = generacion;
      const promesa = descargar(url).then(
        (blob) => {
          const objeto = crearUrl(blob);
          // Liberado mientras bajaba: nadie la usará.
          if (gen !== generacion) {
            revocar(objeto);
            return url;
          }
          creadas.push(objeto);
          return objeto;
        },
        () => {
          // Un fallo no se guarda: el siguiente intento vuelve a descargar.
          if (gen === generacion) entradas.delete(url);
          return url;
        },
      );
      entradas.set(url, promesa);
      return promesa;
    },
    liberar() {
      generacion++;
      creadas.forEach(revocar);
      creadas = [];
      entradas = new Map();
    },
  };
}
