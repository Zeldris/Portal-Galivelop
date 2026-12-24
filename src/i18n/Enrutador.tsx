// El router de la app: como `BrowserRouter`, pero las direcciones se publican en el idioma de cada página
// (/en/projects/…) y dentro del código la ruta sigue siendo la castellana (src/rutas.ts). Solo se traduce en el borde.
import { startTransition, useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { createPath, Router, UNSAFE_createBrowserHistory, type To } from 'react-router-dom';
import type { Idioma } from '../data/tipos';
import { rutaInterna, rutaPublica } from '../rutas';
import { baseDeIdioma, idiomaDeRuta } from './Idioma';

/** Traduce lo que va detrás de la base y el prefijo de idioma, que salen de la propia dirección. */
function traducir(pathname: string, cambio: typeof rutaPublica): string {
  const idioma = idiomaDeRuta(pathname) ?? 'es';
  const base = baseDeIdioma(idioma);
  if (!pathname.startsWith(base)) return pathname;
  return base + cambio(idioma, pathname.slice(base.length));
}

/** El pathname de la barra de direcciones como lo ve el código: `/en/projects/x` → `/en/proyectos/x`. */
export const direccionInterna = (pathname: string) => traducir(pathname, rutaInterna);

/** La misma página en otro idioma (o en el suyo, si la dirección es antigua), sin `?` ni `#`. */
export function direccionEnIdioma(pathname: string, nuevo: Idioma): string {
  const actual = idiomaDeRuta(pathname) ?? 'es';
  const base = baseDeIdioma(actual);
  const resto = pathname.startsWith(base) ? rutaInterna(actual, pathname.slice(base.length)) : '';
  return baseDeIdioma(nuevo) + rutaPublica(nuevo, resto);
}

/** El historial de `BrowserRouter` (mismo `history.state`), que lee rutas internas y escribe direcciones públicas. */
export function crearHistorial(ventana?: Window) {
  const historial = UNSAFE_createBrowserHistory({ window: ventana, v5Compat: true });
  const leer = Object.getOwnPropertyDescriptor(historial, 'location')!.get!;
  Object.defineProperty(historial, 'location', {
    get() {
      const ubicacion = leer.call(historial) as typeof historial.location;
      return { ...ubicacion, pathname: direccionInterna(ubicacion.pathname) };
    },
  });
  // `push` y `replace` escriben lo que devuelve `createHref`.
  historial.createHref = (to: To) => {
    const href = typeof to === 'string' ? to : createPath(to);
    const corte = href.search(/[?#]/);
    const pathname = corte === -1 ? href : href.slice(0, corte);
    return traducir(pathname, rutaPublica) + href.slice(pathname.length);
  };
  return historial;
}

export function Enrutador({
  idioma,
  children,
  ventana,
}: {
  idioma: Idioma;
  children: ReactNode;
  /** Solo para las pruebas; en la web, la del navegador. */
  ventana?: Window;
}) {
  const ref = useRef<ReturnType<typeof crearHistorial>>(null);
  ref.current ??= crearHistorial(ventana);
  const historial = ref.current;
  const [estado, setEstado] = useState(() => ({
    action: historial.action,
    location: historial.location,
  }));
  // En una transición, como `BrowserRouter`: base (el idioma) y ruta cambian a la vez.
  useLayoutEffect(
    () => historial.listen((nuevo) => startTransition(() => setEstado(nuevo))),
    [historial],
  );
  return (
    <Router
      basename={baseDeIdioma(idioma)}
      location={estado.location}
      navigationType={estado.action}
      navigator={historial}
    >
      {children}
    </Router>
  );
}
