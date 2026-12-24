// Escribe `duracion` y `secciones` en el texto JSON de un guion, tras `audio` y sin tocar el formato del resto.
// Lo usa scripts/duracion-audios.mjs. `audio` y `duracion` pueden venir en una línea o en varias.
import { isDeepStrictEqual } from 'node:util';

export function conDuracion(texto, duracion) {
  const guion = JSON.parse(texto);
  if (!Array.isArray(guion.audio)) throw new Error('sin la lista "audio"');
  const secciones = guion.trozos.length;
  const pares = Object.entries(duracion).map(([k, v]) => `${JSON.stringify(k)}: ${v}`);
  const nuevo = texto
    .replace(/^ {2}"duracion": *\{[^}]*\},?\r?\n/m, '')
    .replace(/^ {2}"secciones": *\d+,?\r?\n/m, '')
    .replace(
      /^ {2}"audio": *\[[^\]]*\],?/m,
      () =>
        `  "audio": [${guion.audio.map((x) => JSON.stringify(x)).join(', ')}],\n` +
        `  "duracion": {${pares.length ? ` ${pares.join(', ')} ` : ''}},\n` +
        `  "secciones": ${secciones},`,
    );
  // Se sustituye texto, no se reescribe el JSON: si el formato no es el esperado, mejor parar que guardar un guion roto.
  let leido;
  try {
    leido = JSON.parse(nuevo);
  } catch (e) {
    throw new Error(`el guion quedaría con un JSON inválido (${e.message}); no se escribe`);
  }
  if (!isDeepStrictEqual(leido, { ...guion, duracion, secciones }))
    throw new Error('no se pudo poner "duracion" y "secciones" tras "audio"; no se escribe');
  return nuevo;
}
