/**
 * Metatexto: frases en las que un texto público habla de sí mismo (qué es inventado o canon, qué se resumió, por qué
 * se eligió una imagen, qué se deja fuera, avisos sobre el propio texto). Norma «Lo que no se escribe» de
 * docs/desarrollo.md (la persona, 2026-11-28). Lo comprueban metatexto.test.ts en el diario y en las piezas de
 * docs/media. Lista ampliable: una expresión por frase que se haya colado, en castellano, gallego e inglés.
 */
export const FRASES_METATEXTO: RegExp[] = [
  // es
  /(?<![\p{L}\d])he resumido(?![\p{L}\d])/iu,
  /(?<![\p{L}\d])(?:la|lo|las|los) he elegido porque(?![\p{L}\d])/iu,
  /(?<![\p{L}\d])m[íi]as son solo(?![\p{L}\d])|(?<![\p{L}\d])m[íi]o es solo(?![\p{L}\d])/iu,
  /(?<![\p{L}\d])(?:me lo he inventado|lo invent[ée]|inventad[oa]s? para (?:el|la|este|esta))(?![\p{L}\d])/iu,
  /(?<![\p{L}\d])(?:es|son) canon(?![\p{L}\d])/iu,
  /(?<![\p{L}\d])fuera a prop[óo]sito(?![\p{L}\d])/iu,
  /(?<![\p{L}\d])la imagen de (?:arriba|portada) no es(?![\p{L}\d])/iu,
  /(?<![\p{L}\d])la parte que m[áa]s me gusta contar(?![\p{L}\d])/iu,
  /(?<![\p{L}\d])merece ense[ñn]arse(?![\p{L}\d])/iu,
  /(?<![\p{L}\d])me gustar[íi]a darte m[áa]s datos(?![\p{L}\d])/iu,
  /(?<![\p{L}\d])no lo contamos(?![\p{L}\d])/iu,
  // gl
  /(?<![\p{L}\d])resum[ií]no(?![\p{L}\d])/iu,
  /(?<![\p{L}\d])escoll[ií]na porque(?![\p{L}\d])/iu,
  /(?<![\p{L}\d])mi[ñn]as son s[óo](?![\p{L}\d])/iu,
  /(?<![\p{L}\d])f[óo]ra [áa] mantenta(?![\p{L}\d])/iu,
  /(?<![\p{L}\d])a imaxe de (?:arriba|portada) non [ée](?![\p{L}\d])/iu,
  /(?<![\p{L}\d])m[áa]is me gusta contar(?![\p{L}\d])/iu,
  /(?<![\p{L}\d])merece ensinarse(?![\p{L}\d])/iu,
  /(?<![\p{L}\d])gustar[íi]ame darche m[áa]is datos(?![\p{L}\d])/iu,
  /(?<![\p{L}\d])non o contamos(?![\p{L}\d])/iu,
  // en
  /(?<![\p{L}\d])I(?: have|'ve)? shortened it(?![\p{L}\d])/iu,
  /(?<![\p{L}\d])I chose (?:it|this|them) because(?![\p{L}\d])/iu,
  /(?<![\p{L}\d])only the wording is mine(?![\p{L}\d])/iu,
  /(?<![\p{L}\d])made up for (?:the|this) (?:diary|post|piece)(?![\p{L}\d])/iu,
  /(?<![\p{L}\d])left out on purpose(?![\p{L}\d])/iu,
  /(?<![\p{L}\d])the image (?:at the top|above) is not(?![\p{L}\d])/iu,
  /(?<![\p{L}\d])the part I most like telling(?![\p{L}\d])/iu,
  /(?<![\p{L}\d])which is exactly why it is worth showing(?![\p{L}\d])/iu,
  /(?<![\p{L}\d])I would like to give you more data(?![\p{L}\d])/iu,
];

/** Las frases de metatexto que aparecen en `texto` (vacío si no hay ninguna). */
export function metatexto(texto: string): string[] {
  return FRASES_METATEXTO.flatMap((re) => {
    const m = texto.match(re);
    return m ? [m[0]] : [];
  });
}
