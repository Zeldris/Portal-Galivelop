import { renderToString } from 'react-dom/server';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { PRESENTACION } from '../data/canal';
import type { Idioma, Imagen, Sonido, Video } from '../data/tipos';
import { ProveedorIdioma } from '../i18n/Idioma';
import { textos } from '../i18n/textos';
import { alSonarMedio, reloj, SUENA_MEDIO } from '../utils/medios';
import { Galeria } from './Galeria';
import { Medios } from './Medios';

const texto = { es: 'Prueba', gl: 'Proba', en: 'Test' };
const imagen: Imagen = { src: 'a.webp', mini: 'a-mini.webp', ancho: 100, alto: 50, alt: texto };
const grupos = [{ id: 'arte', etiqueta: 'Arte', imagenes: [imagen] }];
const sinImagenes = [{ id: 'arte', etiqueta: 'Arte', imagenes: [] }];
const video: Video = {
  id: 'v',
  titulo: texto,
  descripcion: texto,
  fecha: '2026-12-26',
  duracion: 30,
  portada: { src: 'proyectos/x/videos/v.webp', ancho: 1280, alto: 720 },
  src: 'proyectos/x/videos/v.mp4',
  idioma: 'es',
};
const enYouTube: Video = {
  ...video,
  id: 'y',
  src: undefined,
  youtube: 'https://youtu.be/jUzNEYf-zxM',
};
const sonido: Sonido = {
  ...video,
  id: 's',
  src: 'proyectos/x/sonidos/s.mp3',
  transcripcion: 'Hola',
};

const pintar = (nodo: React.ReactNode, idioma: Idioma = 'es') =>
  renderToString(
    <ProveedorIdioma idioma={idioma} cambiarIdioma={() => {}}>
      {nodo}
    </ProveedorIdioma>,
  );

describe('Medios', () => {
  it('con solo imágenes pinta lo mismo que la galería, sin pestañas', () => {
    expect(pintar(<Medios grupos={grupos} />)).toBe(pintar(<Galeria grupos={grupos} />));
  });

  it('sin nada no pinta nada', () => {
    expect(pintar(<Medios grupos={sinImagenes} />)).toBe('');
  });

  it('con una sola clase que no sea imágenes, tampoco hay pestañas', () => {
    const html = pintar(<Medios grupos={sinImagenes} videos={[video]} />);
    expect(html).toContain('<video');
    expect(html).not.toContain('role="tab');
  });

  it('solo hay pestaña de lo que tiene contenido y solo se monta la activa', () => {
    const html = pintar(<Medios grupos={grupos} sonidos={[sonido]} />);
    expect(html.match(/role="tab"/g)).toHaveLength(2);
    expect(html).toContain(textos.es['medios.imagenes']);
    expect(html).toContain(textos.es['medios.sonidos']);
    expect(html).not.toContain(textos.es['medios.videos']);
    expect(html).toContain('role="tabpanel"');
    expect(html).toContain('class="galeria"');
    expect(html).not.toContain('<audio');
  });

  it('el vídeo del portal no arranca solo ni descarga nada hasta que se pulsa', () => {
    const etiqueta = pintar(<Medios grupos={sinImagenes} videos={[video]} />).match(
      /<video[^>]*>/,
    )![0];
    expect(etiqueta).toContain('controls');
    expect(etiqueta).toContain('preload="none"');
    expect(etiqueta.toLowerCase()).toContain('playsinline');
    expect(etiqueta.toLowerCase()).not.toMatch(/autoplay|loop/);
  });

  it('el de YouTube es un enlace con la portada del portal, nunca un reproductor incrustado', () => {
    const html = pintar(<Medios grupos={sinImagenes} videos={[enYouTube]} />);
    expect(html).toContain('href="https://youtu.be/jUzNEYf-zxM" target="_blank" rel="noreferrer"');
    expect(html).toContain(textos.es['medios.youtube']);
    expect(html).not.toMatch(/<iframe|<video/);
  });

  it('el audio lleva su transcripción y avisa del idioma cuando no es el de la página', () => {
    const html = pintar(<Medios grupos={sinImagenes} sonidos={[sonido]} />, 'gl');
    expect(html).toContain('preload="none"');
    expect(html).toContain(textos.gl['medios.transcripcion']);
    expect(html).toContain(textos.gl['medios.idioma.es']);
    expect(pintar(<Medios grupos={sinImagenes} sonidos={[sonido]} />)).not.toContain(
      textos.es['medios.idioma.es'],
    );
  });
});

describe('solo suena una cosa a la vez', () => {
  afterEach(() => vi.unstubAllGlobals());

  it('al empezar un medio se paran los demás y se avisa a la lectura', () => {
    const [uno, otro] = [{ pause: vi.fn() }, { pause: vi.fn() }];
    const eventos = new EventTarget();
    const oido = vi.fn();
    eventos.addEventListener(SUENA_MEDIO, oido);
    vi.stubGlobal('document', { querySelectorAll: () => [uno, otro] });
    vi.stubGlobal('window', eventos);
    alSonarMedio(uno as unknown as EventTarget);
    expect(uno.pause).not.toHaveBeenCalled();
    expect(otro.pause).toHaveBeenCalledOnce();
    expect(oido).toHaveBeenCalledOnce();
  });
});

describe('presentación del inicio', () => {
  it('en gallego va la de castellano; las duraciones se escriben en minutos', () => {
    expect(PRESENTACION.gl).toBe(PRESENTACION.es);
    expect(reloj(PRESENTACION.es.duracion)).toBe('1:20');
    expect(reloj(PRESENTACION.en.duracion)).toBe('1:21');
  });
});
