import { renderToString } from 'react-dom/server';
import { Route, Routes, useLocation, useSearchParams } from 'react-router-dom';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { Link } from '../components/Enlace';
import {
  crearHistorial,
  direccionEnIdioma,
  direccionInterna,
  Enrutador,
  seguirDireccion,
} from './Enrutador';

const B = import.meta.env.BASE_URL;

/** La parte de `window` que usa el historial: la dirección, la pila de entradas y el aviso de atrás y adelante. */
function ventanaFalsa(inicial: string) {
  const escuchas = new Set<() => void>();
  const pila = [{ url: new URL(inicial, 'https://example.com'), state: null as unknown }];
  let actual = 0;
  const nueva = (url: string) => new URL(url, pila[actual].url);
  const ventana = {
    location: {
      get pathname() {
        return pila[actual].url.pathname;
      },
      get search() {
        return pila[actual].url.search;
      },
      get hash() {
        return pila[actual].url.hash;
      },
      origin: 'https://example.com',
    },
    history: {
      get state() {
        return pila[actual].state;
      },
      pushState(state: unknown, _: string, url: string) {
        pila.splice(actual + 1, pila.length, { url: nueva(url), state });
        actual++;
      },
      replaceState(state: unknown, _: string, url?: string) {
        pila[actual] = { url: url === undefined ? pila[actual].url : nueva(url), state };
      },
      go(n: number) {
        actual += n;
        escuchas.forEach((f) => f());
      },
    },
    addEventListener: (_: string, f: () => void) => escuchas.add(f),
    removeEventListener: (_: string, f: () => void) => escuchas.delete(f),
    ver: () => pila[actual].url.href.slice('https://example.com'.length),
    entradas: () => pila.length,
  };
  return ventana as typeof ventana & Window;
}

describe('direccionEnIdioma (cambiar de idioma sin cambiar de página)', () => {
  it.each([
    ['', 'en', 'en/'],
    ['en/', 'gl', 'gl/'],
    ['gl/', 'es', ''],
    ['en/projects/tarkor/', 'gl', 'gl/proxectos/tarkor/'],
    ['en/projects/tarkor/', 'es', 'proyectos/tarkor/'],
    ['en/projects/tarkor', 'gl', 'gl/proxectos/tarkor'],
    ['proyectos/tarkor/', 'en', 'en/projects/tarkor/'],
    ['en/proyectos/tarkor/', 'en', 'en/projects/tarkor/'],
    ['en/proyectos/tarkor/', 'gl', 'gl/proxectos/tarkor/'],
    ['gl/participa/propor/', 'en', 'en/get-involved/propose/'],
    ['en/journal/a%20b%C3%B1/', 'es', 'diario/a%20b%C3%B1/'],
    ['en/no-existe/', 'gl', 'gl/no-existe/'],
    ['en/projects/tarkor/', 'en', 'en/projects/tarkor/'],
  ] as const)('/%s en %s', (de, idioma, a) => {
    expect(direccionEnIdioma(B + de, idioma)).toBe(B + a);
  });

  it('dos cambios seguidos vuelven a la misma página', () => {
    const uno = direccionEnIdioma(`${B}en/projects/tarkor/`, 'gl');
    expect(direccionEnIdioma(uno, 'en')).toBe(`${B}en/projects/tarkor/`);
  });

  it('con la web en la raíz (BASE_PATH=/)', async () => {
    vi.stubEnv('BASE_URL', '/');
    vi.resetModules();
    const raiz = await import('./Enrutador');
    expect(raiz.direccionEnIdioma('/en/projects/tarkor/', 'gl')).toBe('/gl/proxectos/tarkor/');
    expect(raiz.direccionEnIdioma('/gl/proxectos/', 'es')).toBe('/proyectos/');
    expect(raiz.direccionEnIdioma('/', 'en')).toBe('/en/');
    expect(raiz.direccionInterna('/en/news/')).toBe('/en/novedades/');
  });
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.resetModules();
  });
});

describe('crearHistorial', () => {
  it('lee la dirección publicada como ruta interna, con ? y #', () => {
    const h = crearHistorial(ventanaFalsa(`${B}en/projects/tarkor/?x=1#a`));
    expect(h.location).toMatchObject({
      pathname: `${B}en/proyectos/tarkor/`,
      search: '?x=1',
      hash: '#a',
    });
    expect(direccionInterna(`${B}gl/novidades`)).toBe(`${B}gl/novedades`);
  });

  it('push y replace escriben la dirección publicada con el history.state de BrowserRouter', () => {
    const v = ventanaFalsa(`${B}en/`);
    const h = crearHistorial(v);
    h.push(`${B}en/proyectos/tarkor/?x=1#a`, { de: 'inicio' });
    expect(v.ver()).toBe(`${B}en/projects/tarkor/?x=1#a`);
    expect(v.history.state).toMatchObject({ usr: { de: 'inicio' }, idx: 1 });
    expect(v.history.state.key).toEqual(expect.any(String));
    h.replace({ pathname: `${B}en/participa/unirse/` });
    expect(v.ver()).toBe(`${B}en/get-involved/join/`);
    expect(v.history.state.idx).toBe(1);
    expect(v.entradas()).toBe(2);
  });

  it('atrás y adelante entre páginas y entre idiomas avisan con la ruta interna', () => {
    const v = ventanaFalsa(`${B}gl/proxectos/`);
    const h = crearHistorial(v);
    const vistas: string[] = [];
    h.listen(({ action, location }) => vistas.push(`${action} ${location.pathname}`));
    h.push(`${B}gl/equipo/`);
    h.push(`${B}en/equipo/`);
    h.push(`${B}en/novedades/`);
    h.go(-1);
    h.go(-1);
    h.go(-1);
    h.go(3);
    expect(vistas.slice(3)).toEqual([
      `POP ${B}en/equipo/`,
      `POP ${B}gl/equipo/`,
      `POP ${B}gl/proyectos/`,
      `POP ${B}en/novedades/`,
    ]);
    expect(v.ver()).toBe(`${B}en/news/`);
  });
});

describe('seguirDireccion', () => {
  it('da la ruta y el idioma de cada dirección nueva, también al navegar sin popstate', () => {
    const v = ventanaFalsa(`${B}gl/proxectos/`);
    const h = crearHistorial(v);
    const vistas: string[] = [];
    seguirDireccion(
      h,
      ({ location }) => vistas.push(location.pathname),
      (idioma) => vistas.push(idioma),
    );
    h.push(`${B}en/equipo/`);
    h.replace(`${B}equipo/`);
    h.go(0);
    expect(vistas).toEqual([`${B}en/equipo/`, 'en', `${B}equipo/`, 'es', `${B}equipo/`, 'es']);
  });
});

describe('Enrutador', () => {
  function Pagina() {
    const { pathname, hash } = useLocation();
    const [parametros] = useSearchParams();
    return (
      <>
        <p>
          {pathname}|{parametros.get('x')}|{hash}
        </p>
        <Link to="/proyectos/tarkor/">a</Link>
        <Link to="/aviso-legal/?x=2#b">b</Link>
        <Link to="/">c</Link>
      </>
    );
  }
  const pintar = (url: string) =>
    renderToString(
      <Enrutador idioma="en" alNavegar={() => {}} ventana={ventanaFalsa(url)}>
        <Routes>
          <Route path="/proyectos/:slug" element={<Pagina />} />
          <Route path="/" element={<Pagina />} />
          <Route path="*" element={<p>no encontrada</p>} />
        </Routes>
      </Enrutador>,
    ).replaceAll('<!-- -->', '');

  it('las rutas internas casan y los enlaces salen traducidos', () => {
    const html = pintar(`${B}en/projects/tarkor/?x=1#a`);
    expect(html).toContain('<p>/proyectos/tarkor/|1|#a</p>');
    expect(html).toContain(`href="${B}en/projects/tarkor/"`);
    expect(html).toContain(`href="${B}en/legal-notice/?x=2#b"`);
    expect(html).toContain(`href="${B}en/"`);
  });

  it('la portada y una ruta desconocida siguen como estaban', () => {
    expect(pintar(`${B}en/`)).toContain('<p>/||</p>');
    expect(pintar(`${B}en/nada/`)).toContain('no encontrada');
  });
});
