import { TIPOS, type TipoProyecto } from './tipos';

/** Fichas que se ven de entrada en la portada con «Todos»; el resto va en un `<details>` (lo abre el lector). */
export const FICHAS_VISIBLES = 6;
/** «Próximamente»: los que se ven de entrada; el resto, en un `<details>`. */
export const PROXIMOS_VISIBLES = 8;
/** Con más proyectos que estos, el menú de proyectos va sin miniaturas (entrada compacta). */
export const MENU_COMPACTO_DESDE = 8;

/** Los tipos que tienen al menos un elemento, en el orden de `TIPOS`. */
export function tiposPresentes(lista: { tipo: TipoProyecto }[]): TipoProyecto[] {
  return TIPOS.filter((t) => lista.some((x) => x.tipo === t));
}

/** La lista agrupada por tipo, en el orden de `TIPOS` y sin los grupos vacíos; dentro de cada grupo, el orden de entrada. */
export function agruparPorTipo<T extends { tipo: TipoProyecto }>(
  lista: T[],
): { tipo: TipoProyecto; items: T[] }[] {
  return tiposPresentes(lista).map((tipo) => ({
    tipo,
    items: lista.filter((x) => x.tipo === tipo),
  }));
}
