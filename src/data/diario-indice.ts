// Lógica del índice del diario, sin datos ni importaciones (también la lee scripts/paginas-estaticas.mjs): filtros de la
// dirección, agrupado por mes y entradas de una ficha o un perfil. Decisiones Q-53 a Q-57.

export type TipoEntrada = 'taller' | 'proyecto' | 'relato';
export const TIPOS_ENTRADA: TipoEntrada[] = ['taller', 'proyecto', 'relato'];

/** El `src` de una imagen en un idioma: con `idiomas`, gl y en llevan sufijo antes de la extensión. */
export function srcDe(
  imagen: { src: string; idiomas?: boolean },
  idioma: 'es' | 'gl' | 'en',
): string {
  return imagen.idiomas && idioma !== 'es'
    ? imagen.src.replace(/\.([a-z0-9]+)$/i, `-${idioma}.$1`)
    : imagen.src;
}

/** Con menos entradas que estas, el índice no muestra filtros. */
export const MIN_ENTRADAS_FILTROS = 10;
/** Entradas que muestra el índice de entrada y las que suma cada «Ver más». */
export const ENTRADAS_POR_TANDA = 12;
/** Entradas del bloque «Del diario» de una ficha o un perfil. */
export const ENTRADAS_EN_BLOQUE = 3;

interface Base {
  slug: string;
  fecha: string;
  tipo?: TipoEntrada;
  proyecto?: string;
  autor: string;
}

export interface FiltroDiario {
  tipo: TipoEntrada | 'todo';
  /** Slug de un proyecto con entradas, o `todos`. */
  proyecto: string;
}

export const SIN_FILTRO: FiltroDiario = { tipo: 'todo', proyecto: 'todos' };

/** Slugs de proyecto que tienen alguna entrada, en orden de aparición. */
export const proyectosConEntradas = (entradas: Base[]): string[] => [
  ...new Set(entradas.flatMap((e) => (e.proyecto ? [e.proyecto] : []))),
];

/** El filtro de `?tipo=&proyecto=`; un valor desconocido cuenta como «todo». */
export function leerFiltro(
  tipo: string | null | undefined,
  proyecto: string | null | undefined,
  entradas: Base[],
): FiltroDiario {
  return {
    tipo: (TIPOS_ENTRADA as string[]).includes(tipo ?? '') ? (tipo as TipoEntrada) : 'todo',
    proyecto: proyectosConEntradas(entradas).includes(proyecto ?? '')
      ? (proyecto as string)
      : 'todos',
  };
}

/** Clave estable de un filtro, para reiniciar el índice cuando cambia. */
export const claveFiltro = (f: FiltroDiario): string => `${f.tipo}|${f.proyecto}`;

/** Año (AAAA) de la primera entrada de una lista ya ordenada de más nueva a más vieja; ese año va abierto en el índice. */
export const anioReciente = (entradas: { fecha: string }[]): string | undefined =>
  entradas[0]?.fecha.slice(0, 4);

export function filtrar<T extends Base>(entradas: T[], f: FiltroDiario): T[] {
  return entradas.filter(
    (e) =>
      (f.tipo === 'todo' || (e.tipo ?? 'taller') === f.tipo) &&
      (f.proyecto === 'todos' || e.proyecto === f.proyecto),
  );
}

export interface GrupoMes<T> {
  /** AAAA-MM */
  clave: string;
  anio: number;
  /** 1-12 */
  mes: number;
  entradas: T[];
}

/** Agrupa entradas ya ordenadas (de la más nueva a la más vieja) por mes, conservando el orden. */
export function agruparPorMes<T extends { fecha: string }>(entradas: T[]): GrupoMes<T>[] {
  const grupos: GrupoMes<T>[] = [];
  for (const e of entradas) {
    const clave = e.fecha.slice(0, 7);
    let g = grupos[grupos.length - 1];
    if (!g || g.clave !== clave) {
      g = { clave, anio: Number(clave.slice(0, 4)), mes: Number(clave.slice(5, 7)), entradas: [] };
      grupos.push(g);
    }
    g.entradas.push(e);
  }
  return grupos;
}

/** Las más recientes de un proyecto o de un autor (las entradas llegan ordenadas de más nueva a más vieja). */
export function delDiario<T extends Base>(
  entradas: T[],
  por: { proyecto?: string; autor?: string },
): { total: number; recientes: T[] } {
  const suyas = entradas.filter(
    (e) =>
      (por.proyecto === undefined || e.proyecto === por.proyecto) &&
      (por.autor === undefined || e.autor === por.autor),
  );
  return { total: suyas.length, recientes: suyas.slice(0, ENTRADAS_EN_BLOQUE) };
}
