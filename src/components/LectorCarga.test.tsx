import { renderToString } from 'react-dom/server';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { ProveedorIdioma } from '../i18n/Idioma';
import { LectorCarga } from './LectorCarga';

const pintar = (ruta: string) =>
  renderToString(
    <MemoryRouter initialEntries={[ruta]}>
      <ProveedorIdioma idioma="es" cambiarIdioma={() => {}}>
        <LectorCarga />
      </ProveedorIdioma>
    </MemoryRouter>,
  );

describe('LectorCarga', () => {
  it('pinta el botón flotante en el primer render, antes de que llegue el lector', () => {
    const html = pintar('/');
    expect(html).toContain('class="lector-boton"');
    expect(html).toMatch(/aria-label="Escuchar la página \d+ min · \d+ secciones"/);
  });

  it('no pinta nada en una página sin guion con audio', () => {
    expect(pintar('/aviso-legal')).toBe('');
  });
});

/** `Audio` de mentira: cuenta los que se crean y qué suena en cada uno. */
function audioFalso(rechazo?: string) {
  const creados: { src: string; sonados: string[] }[] = [];
  class Falso {
    src = '';
    sonados: string[] = [];
    constructor() {
      creados.push(this);
    }
    play() {
      this.sonados.push(this.src);
      return rechazo ? Promise.reject(new DOMException('', rechazo)) : Promise.resolve();
    }
    pause() {}
  }
  return { creados, Falso };
}

describe('audio del lector', () => {
  beforeEach(() => vi.resetModules());
  afterEach(() => vi.unstubAllGlobals());

  const preparar = async (rechazo?: string) => {
    const falso = audioFalso(rechazo);
    vi.stubGlobal('Audio', falso.Falso);
    vi.stubGlobal('window', { dispatchEvent: () => true });
    return { ...falso, ...(await import('./LectorCarga')) };
  };
  const esperar = () => new Promise((r) => setTimeout(r, 0));

  it('un rechazo del navegador (NotAllowedError) deja repetir el desbloqueo en el siguiente clic', async () => {
    const { creados, abrirLector } = await preparar('NotAllowedError');
    abrirLector();
    await esperar();
    abrirLector();
    expect(creados[0].sonados).toHaveLength(2);
  });

  it('un AbortError (el lector cambió el src) no repite el desbloqueo', async () => {
    const { creados, abrirLector } = await preparar('AbortError');
    abrirLector();
    await esperar();
    abrirLector();
    expect(creados[0].sonados).toHaveLength(1);
  });

  it('con el elemento ya en el lector, un clic no le pone el silencio (aunque el desbloqueo fallara)', async () => {
    const { creados, abrirLector, tomarAudio } = await preparar('NotAllowedError');
    abrirLector();
    tomarAudio().src = 'blob:voz';
    await esperar();
    abrirLector();
    expect(creados[0].src).toBe('blob:voz');
    expect(creados[0].sonados).toHaveLength(1);
  });

  it('usa un solo Audio en toda la visita: volver a pulsar (p. ej. tras cambiar de idioma) no crea otro', async () => {
    const { creados, Falso } = audioFalso();
    vi.stubGlobal('Audio', Falso);
    vi.stubGlobal('window', { dispatchEvent: () => true });
    const { abrirLector, tomarAudio } = await import('./LectorCarga');
    abrirLector();
    const delLector = tomarAudio();
    abrirLector();
    expect(tomarAudio()).toBe(delLector);
    expect(creados).toHaveLength(1);
    // El silencio suena una sola vez, en el elemento del lector.
    expect(creados[0].sonados).toHaveLength(1);
  });

  it('el silencio de desbloqueo va en el formato de las voces (MP3), no en WAV', async () => {
    const { creados, Falso } = audioFalso();
    vi.stubGlobal('Audio', Falso);
    vi.stubGlobal('window', { dispatchEvent: () => true });
    const { abrirLector } = await import('./LectorCarga');
    abrirLector();
    expect(creados[0].sonados[0]).toMatch(/^data:audio\/mpeg;base64,/);
  });
});
