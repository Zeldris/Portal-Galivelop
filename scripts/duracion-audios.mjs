#!/usr/bin/env node
// Duración del audio de cada guion de lectura, por idioma, en segundos (suma de los MP3 de sus trozos), y su número de
// secciones. Las escribe en `duracion` y `secciones` de src/data/guiones/<página>.json, tras `audio`: la invitación
// del lector («Presentación guiada · N min») las pinta sin cargar el audio. Se ejecuta al regenerar audios:
//   node scripts/duracion-audios.mjs
// Escribe además `src/data/guiones-indice.json` (`{clave: {pagina, audio, duracion, secciones}}`): lo único que
// importa `LectorCarga` en el JS inicial, sin el texto de los guiones. `--indice` rehace solo el índice (sin ffprobe).
// Necesita ffprobe (de ffmpeg). Un test (src/data/guiones.test.ts) falla si a un idioma de `audio` le falta su duración.
import { execFileSync } from 'node:child_process';
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const RAIZ = join(import.meta.dirname, '..');
const DIR = join(RAIZ, 'src', 'data', 'guiones');
const SOLO_INDICE = process.argv.includes('--indice');

const segundos = (archivo) =>
  Number(
    execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', archivo], {
      encoding: 'utf8',
    }).trim(),
  );

const archivos = readdirSync(DIR).filter((x) => x.endsWith('.json'));
for (const f of SOLO_INDICE ? [] : archivos) {
  const clave = f.replace(/\.json$/, '');
  const ruta = join(DIR, f);
  const texto = readFileSync(ruta, 'utf8');
  const guion = JSON.parse(texto);
  const duracion = {};
  for (const idioma of guion.audio ?? []) {
    const carpeta = join(RAIZ, 'public', 'audio', idioma, clave);
    const mp3 = readdirSync(carpeta).filter((x) => x.endsWith('.mp3'));
    duracion[idioma] = Math.round(mp3.reduce((s, x) => s + segundos(join(carpeta, x)), 0));
  }
  const lineas = texto.split('\n').filter((l) => !/^ {2}"(duracion|secciones)":/.test(l));
  const i = lineas.findIndex((l) => /^ {2}"audio":/.test(l));
  if (i < 0) throw new Error(`${f}: sin "audio" en una línea`);
  const pares = Object.entries(duracion).map(([k, v]) => `"${k}": ${v}`);
  lineas.splice(
    i + 1,
    0,
    `  "duracion": {${pares.length ? ` ${pares.join(', ')} ` : ''}},`,
    `  "secciones": ${guion.trozos.length},`,
  );
  writeFileSync(ruta, lineas.join('\n'));
  console.log(`${clave}: ${JSON.stringify(duracion)} · ${guion.trozos.length} secciones`);
}

const indice = {};
for (const f of archivos) {
  const g = JSON.parse(readFileSync(join(DIR, f), 'utf8'));
  indice[f.replace(/\.json$/, '')] = {
    pagina: g.pagina,
    audio: g.audio ?? [],
    duracion: g.duracion ?? {},
    secciones: g.secciones ?? 0,
  };
}
writeFileSync(join(RAIZ, 'src', 'data', 'guiones-indice.json'), JSON.stringify(indice, null, 2) + '\n');
console.log(`guiones-indice.json: ${archivos.length} guiones`);
