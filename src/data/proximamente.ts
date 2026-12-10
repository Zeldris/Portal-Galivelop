import datos from './proximamente.json';
import type { Texto, TipoProyecto } from './tipos';

// Proyectos que aún no tienen ficha: salen atenuados en «Próximamente», al final de los proyectos del inicio.
// No tienen página propia ni entran en el mapa del sitio. Cuando uno pasa a tener ficha, se quita de aquí.

export interface Proximo {
  /** Identificador; no puede coincidir con el slug de un proyecto con ficha. */
  slug: string;
  nombre: string;
  /** Categoría por tipo, una por proyecto, como la de las fichas. */
  tipo: TipoProyecto;
  /** Color de acento (hex). */
  acento: string;
  /** Nombre de un icono de src/components/Icono.tsx. */
  icono: string;
  /** Icono propio del proyecto (SVG en public/, recurso 23), opcional: si está, se pinta en lugar de `icono`. */
  iconoPropio?: string;
  /** Qué es, en una línea. */
  lema: Texto;
  /** Fases del plan del proyecto: las cerradas y el total. */
  fases: { hechas: number; total: number };
  /** El paso que viene, para completar «Siguiente: …». */
  siguiente: Texto;
  /** Ilustración 16:9 de la tarjeta (ruta en public/), opcional. */
  imagen?: string;
  /** Repositorio público del proyecto, opcional: la tarjeta lo enlaza (ADR 0003). */
  codigo?: string;
}

export const proximos: Proximo[] = datos as Proximo[];
