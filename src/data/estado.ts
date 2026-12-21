import type { EstadoHito, EstadoProyecto } from './tipos';

/**
 * El estado que toca a un proyecto por su versión (la persona, 2026-12-22): con un hito hecho de la 1.0 en adelante es
 * estable (`publicado`, en verde); antes, de la 0.0.0 a la 0.x, está en desarrollo (o en diseño, si aún no hay ninguna
 * versión hecha). La ficha guarda el campo `estado` y un test exige que cuadre con esto.
 */
export function estadosPosibles(
  hitos: { version?: string; estado: EstadoHito }[],
): EstadoProyecto[] {
  const hechas = hitos.filter((h) => h.estado === 'hecho' && h.version);
  if (hechas.some((h) => Number.parseInt(h.version!, 10) >= 1)) return ['publicado'];
  return hechas.length > 0 ? ['desarrollo'] : ['desarrollo', 'diseno'];
}
