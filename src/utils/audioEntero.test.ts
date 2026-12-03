import { describe, expect, it } from 'vitest';
import { crearAlmacenAudio } from './audioEntero';

/** Descargas que se resuelven a mano, para ver el orden. */
function descargasManuales() {
  const pendientes = new Map<
    string,
    { ok: (b: Blob) => void; ko: (e: Error) => void; senal: AbortSignal }
  >();
  const pedidas: string[] = [];
  const descargar = (url: string, senal: AbortSignal) =>
    new Promise<Blob>((ok, ko) => {
      pedidas.push(url);
      pendientes.set(url, { ok, ko, senal });
    });
  return { descargar, pedidas, pendientes };
}

function almacen() {
  const d = descargasManuales();
  let n = 0;
  const revocadas: string[] = [];
  const a = crearAlmacenAudio({
    descargar: d.descargar,
    crearUrl: () => `blob:${++n}`,
    revocar: (u) => revocadas.push(u),
  });
  return { a, d, revocadas };
}

describe('crearAlmacenAudio', () => {
  it('da el archivo entero (URL de objeto) solo cuando ha terminado de bajar', async () => {
    const { a, d } = almacen();
    let src: string | null = null;
    const p = a.traer('/audio/01.mp3').then((s) => (src = s));
    await Promise.resolve();
    expect(src).toBeNull();
    d.pendientes.get('/audio/01.mp3')!.ok(new Blob(['mp3']));
    await p;
    expect(src).toBe('blob:1');
  });

  it('precargar y luego reproducir el mismo trozo lo descarga una sola vez', async () => {
    const { a, d } = almacen();
    const precarga = a.traer('/audio/02.mp3');
    const reproduccion = a.traer('/audio/02.mp3');
    d.pendientes.get('/audio/02.mp3')!.ok(new Blob(['mp3']));
    expect(await precarga).toBe('blob:1');
    expect(await reproduccion).toBe('blob:1');
    expect(d.pedidas).toEqual(['/audio/02.mp3']);
  });

  it('si la descarga falla, da la URL original y el siguiente intento vuelve a descargar', async () => {
    const { a, d } = almacen();
    const p = a.traer('/audio/03.mp3');
    d.pendientes.get('/audio/03.mp3')!.ko(new Error('HTTP 404'));
    expect(await p).toBe('/audio/03.mp3');
    void a.traer('/audio/03.mp3');
    expect(d.pedidas).toEqual(['/audio/03.mp3', '/audio/03.mp3']);
  });

  it('soltarSalvo cancela y suelta lo que no es el trozo ni el siguiente', async () => {
    const { a, d, revocadas } = almacen();
    const uno = a.traer('/audio/01.mp3');
    d.pendientes.get('/audio/01.mp3')!.ok(new Blob(['mp3']));
    await uno;
    const tres = a.traer('/audio/03.mp3');
    void a.traer('/audio/04.mp3');
    a.soltarSalvo(['/audio/04.mp3', '/audio/05.mp3']);
    // El 01 ya bajado se revoca; el 03 a medias se cancela y, si llega igual, no crea URL de objeto.
    expect(revocadas).toEqual(['blob:1']);
    expect(d.pendientes.get('/audio/03.mp3')!.senal.aborted).toBe(true);
    expect(d.pendientes.get('/audio/04.mp3')!.senal.aborted).toBe(false);
    d.pendientes.get('/audio/03.mp3')!.ok(new Blob(['mp3']));
    expect(await tres).toBe('/audio/03.mp3');
    expect(revocadas).toEqual(['blob:1']);
  });

  it('liberar cancela y suelta todo; después, el mismo trozo se descarga de nuevo', async () => {
    const { a, d, revocadas } = almacen();
    const hecha = a.traer('/audio/01.mp3');
    d.pendientes.get('/audio/01.mp3')!.ok(new Blob(['mp3']));
    await hecha;
    void a.traer('/audio/02.mp3');
    a.liberar();
    expect(revocadas).toEqual(['blob:1']);
    expect(d.pendientes.get('/audio/02.mp3')!.senal.aborted).toBe(true);
    void a.traer('/audio/01.mp3');
    expect(d.pedidas).toEqual(['/audio/01.mp3', '/audio/02.mp3', '/audio/01.mp3']);
  });
});
