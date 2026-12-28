// El menú y la agrupación por tipo viven en tipos.ts: también los usa scripts/paginas-estaticas.mjs.
export { MENU_COMPACTO_DESDE, agruparPorTipo, tiposPresentes } from './tipos';

/** Fichas que se ven de entrada en la portada con «Todos»; el resto va en un `<details>` (lo abre el lector). */
export const FICHAS_VISIBLES = 6;
/** «Próximamente»: los que se ven de entrada; el resto, en un `<details>`. */
export const PROXIMOS_VISIBLES = 8;
