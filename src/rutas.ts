// Qué página (y qué chunk de src/paginas.ts) toca a cada ruta, y cómo se escribe esa ruta en cada idioma. Sin imports
// en ejecución ni `import.meta`: lo usan la app (src/paginas.ts) y el generador de páginas estáticas en Node
// (scripts/paginas-estaticas.mjs), así una página nueva no se queda sin precarga en silencio.
import type { Idioma } from './data/tipos';

export type PaginaDeRuta =
  | 'Inicio'
  | 'Proyecto'
  | 'Proyectos'
  | 'Miembro'
  | 'Proponer'
  | 'Unirse'
  | 'Muro'
  | 'Novedades'
  | 'Equipo'
  | 'Descargas'
  | 'Atlas'
  | 'Diario'
  | 'EntradaDiario'
  | 'Legal'
  | 'NoEncontrado';

const PAGINA_DE_PRIMER_SEGMENTO: Record<string, PaginaDeRuta> = {
  // `/proyectos` es el índice; `/proyectos/<slug>` es la ficha (arriba).
  proyectos: 'Proyectos',
  muro: 'Muro',
  novedades: 'Novedades',
  equipo: 'Equipo',
  descargas: 'Descargas',
  diario: 'Diario',
  'aviso-legal': 'Legal',
  privacidad: 'Legal',
  terminos: 'Legal',
};

/** Página de una ruta ya partida (sin base ni prefijo de idioma); refleja las `<Route>` de src/App.tsx. */
export function paginaDeSegmentos(partes: readonly string[]): PaginaDeRuta {
  const [primera, segunda, ...mas] = partes;
  if (partes.length === 0) return 'Inicio';
  if (primera === 'proyectos' && segunda && mas.length === 0) return 'Proyecto';
  if (partes.join('/') === 'proyectos/galivelop-models/atlas') return 'Atlas';
  if (primera === 'equipo' && segunda && mas.length === 0) return 'Miembro';
  // `/productos` y `/productos/<slug>` ya no existen en el Portal: son un paso estático a galivelop.com (P-9h2jzm).
  if (primera === 'diario' && segunda && mas.length === 0) return 'EntradaDiario';
  if (primera === 'participa' && mas.length === 0) {
    if (segunda === 'proponer') return 'Proponer';
    if (segunda === 'unirse') return 'Unirse';
  }
  if (partes.length === 1 && Object.hasOwn(PAGINA_DE_PRIMER_SEGMENTO, primera)) {
    return PAGINA_DE_PRIMER_SEGMENTO[primera];
  }
  return 'NoEncontrado';
}

/**
 * Cómo se escribe cada ruta en gallego y en inglés. Dentro del código la ruta es siempre la castellana (la «interna»);
 * solo se traduce al escribir o leer una dirección. Los slugs de contenido no se traducen.
 */
export const RUTAS_TRADUCIDAS: Record<string, Record<Exclude<Idioma, 'es'>, string>> = {
  proyectos: { gl: 'proxectos', en: 'projects' },
  novedades: { gl: 'novidades', en: 'news' },
  equipo: { gl: 'equipo', en: 'team' },
  descargas: { gl: 'descargas', en: 'downloads' },
  diario: { gl: 'diario', en: 'journal' },
  'participa/proponer': { gl: 'participa/propor', en: 'get-involved/propose' },
  'participa/unirse': { gl: 'participa/unirse', en: 'get-involved/join' },
  'aviso-legal': { gl: 'aviso-legal', en: 'legal-notice' },
  privacidad: { gl: 'privacidade', en: 'privacy' },
  terminos: { gl: 'termos', en: 'terms' },
  muro: { gl: 'muro', en: 'feed' },
};

/**
 * Cambia el principio de la ruta según los pares [de, a]; conserva las barras y lo que no conoce. El principio se
 * compara sin distinguir mayúsculas, como react-router; lo de detrás (los slugs) no se toca.
 */
function cambiarPrincipio(ruta: string, pares: readonly (readonly [string, string])[]): string {
  const barra = ruta.startsWith('/') ? '/' : '';
  const resto = ruta.slice(barra.length);
  const comparado = resto.toLowerCase();
  for (const [de, a] of pares) {
    if (comparado === de || comparado.startsWith(`${de}/`))
      return barra + a + resto.slice(de.length);
  }
  return ruta;
}

/** La ruta interna (castellana, sin base ni prefijo de idioma) como se publica en `idioma`: `proyectos/x` → `projects/x`. */
export function rutaPublica(idioma: Idioma, interna: string): string {
  if (idioma === 'es') return interna;
  return cambiarPrincipio(
    interna,
    Object.entries(RUTAS_TRADUCIDAS).map(([es, t]) => [es, t[idioma]] as const),
  );
}

/**
 * La ruta interna de una dirección publicada en `idioma` (sin base ni prefijo): `projects/x` → `proyectos/x`. Una
 * dirección antigua, con las palabras en castellano, sale igual: ya es la interna.
 */
export function rutaInterna(idioma: Idioma, publica: string): string {
  if (idioma === 'es') return publica;
  return cambiarPrincipio(
    publica,
    Object.entries(RUTAS_TRADUCIDAS).map(([es, t]) => [t[idioma], es] as const),
  );
}
