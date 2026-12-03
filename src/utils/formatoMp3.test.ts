import { readdirSync, readFileSync } from 'node:fs';
import { join, relative } from 'node:path';
import { describe, expect, it } from 'vitest';
import { SILENCIO } from '../components/LectorCarga';
import { bytesDeDataUrl, formatoMp3, type FormatoMp3 } from './formatoMp3';

/** El formato de las voces del lector (galivelop-voice, `final-mp3`: MP3 mono de 24 kHz). Si cambia a propósito, se cambia aquí. */
const FORMATO_VOZ: FormatoMp3 = { version: '2', capa: 3, hz: 24000, canales: 1 };

const AUDIO = join(__dirname, '..', '..', 'public', 'audio');
const mp3s = (dir: string): string[] =>
  readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? mp3s(join(dir, e.name)) : e.name.endsWith('.mp3') ? [join(dir, e.name)] : [],
  );

describe('formatoMp3', () => {
  it('lee la cabecera tras una etiqueta ID3v2', () => {
    // ID3v2.4 de 5 bytes de contenido + trama MPEG-1 L3, 128 kbps, 44,1 kHz, estéreo.
    const b = Uint8Array.from([
      0x49, 0x44, 0x33, 4, 0, 0, 0, 0, 0, 5, 1, 2, 3, 4, 5, 0xff, 0xfb, 0x90, 0x00,
    ]);
    expect(formatoMp3(b)).toEqual({ version: '1', capa: 3, hz: 44100, canales: 2 });
  });

  it('no da formato a lo que no es MP3 (un WAV)', () => {
    expect(formatoMp3(new TextEncoder().encode('RIFF....WAVEfmt '))).toBeNull();
  });
});

describe('audios del lector', () => {
  const archivos = mp3s(AUDIO);

  it('hay audios que comprobar', () => {
    expect(archivos.length).toBeGreaterThan(0);
  });

  it('todos los MP3 de public/audio van en el formato de las voces', () => {
    const distintos = archivos
      .map((f) => ({ f: relative(AUDIO, f), formato: formatoMp3(readFileSync(f)) }))
      .filter(({ formato }) => JSON.stringify(formato) !== JSON.stringify(FORMATO_VOZ));
    expect(distintos).toEqual([]);
  });

  it('el silencio de desbloqueo va en el mismo formato que las voces', () => {
    expect(SILENCIO).toMatch(/^data:audio\/mpeg;base64,/);
    expect(formatoMp3(bytesDeDataUrl(SILENCIO))).toEqual(FORMATO_VOZ);
  });
});
