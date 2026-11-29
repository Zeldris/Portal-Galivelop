// Meses a mano: no todos los navegadores traen los datos de Intl para el gallego. Sin importaciones: también lo lee
// scripts/paginas-estaticas.mjs.
export const MESES = {
  es: [
    'enero',
    'febrero',
    'marzo',
    'abril',
    'mayo',
    'junio',
    'julio',
    'agosto',
    'septiembre',
    'octubre',
    'noviembre',
    'diciembre',
  ],
  gl: [
    'xaneiro',
    'febreiro',
    'marzo',
    'abril',
    'maio',
    'xuño',
    'xullo',
    'agosto',
    'setembro',
    'outubro',
    'novembro',
    'decembro',
  ],
  en: [
    'January',
    'February',
    'March',
    'April',
    'May',
    'June',
    'July',
    'August',
    'September',
    'October',
    'November',
    'December',
  ],
} as const satisfies Record<'es' | 'gl' | 'en', readonly string[]>;

/** El mes entero con su año, para un encabezado: «noviembre de 2026», «November 2026». `mes` es 1-12. */
export function mesCompleto(anio: number, mes: number, idioma: 'es' | 'gl' | 'en'): string {
  const minuscula = MESES[idioma][mes - 1];
  // Solo la primera letra en mayúscula: `text-transform: capitalize` daría «Noviembre De 2026».
  const nombre = minuscula.charAt(0).toUpperCase() + minuscula.slice(1);
  return idioma === 'en' ? `${nombre} ${anio}` : `${nombre} de ${anio}`;
}
