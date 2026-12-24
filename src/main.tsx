import '@fontsource-variable/big-shoulders-display';
import '@fontsource-variable/literata';
import '@fontsource-variable/jetbrains-mono';
import { StrictMode, startTransition, useCallback, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './App';
import type { Idioma } from './data/tipos';
import './estilos/global.css';
import { direccionEnIdioma, Enrutador } from './i18n/Enrutador';
import { precargarRuta } from './paginas';
import { guardarIdioma, idiomaDeRuta, idiomaInicial, ProveedorIdioma } from './i18n/Idioma';

/**
 * Cada idioma tiene su dirección (castellano sin prefijo, /gl/… y /en/…) para que los buscadores
 * indexen los tres. Cambiar de idioma cambia el prefijo y las palabras de la
 * dirección, y mantiene la página.
 */
function Raiz() {
  const [idioma, setIdioma] = useState<Idioma>(() => {
    const inicial = idiomaInicial();
    // Sin prefijo pero con otro idioma elegido antes, o una dirección antigua (/en/proyectos/…): se pasa a la suya,
    // sin una entrada nueva en el historial.
    const direccion = direccionEnIdioma(location.pathname, inicial);
    if (direccion !== location.pathname) {
      history.replaceState(history.state, '', direccion + location.search + location.hash);
    }
    return inicial;
  });

  const cambiarIdioma = useCallback((nuevo: Idioma) => {
    // Una entrada nueva del historial, con su propia clave e índice (los del router), no una copia de la anterior.
    const previo = (history.state ?? {}) as { idx?: number };
    history.pushState(
      { usr: null, key: Math.random().toString(36).slice(2, 10), idx: (previo.idx ?? 0) + 1 },
      '',
      // La página sale de la dirección, no del estado: con dos cambios seguidos, el estado aún no se ha actualizado
      // (va en una transición) y la dirección sí.
      direccionEnIdioma(location.pathname, nuevo) + location.search + location.hash,
    );
    guardarIdioma(nuevo);
    // Sin remontar la app (conserva scroll, foco y lo escrito): el popstate avisa al router de la dirección nueva y
    // `onpopstate` (abajo) cambia el idioma en una transición, para que base y ruta nunca se vean desajustadas.
    window.dispatchEvent(new PopStateEvent('popstate', { state: history.state }));
  }, []);

  // Al ir atrás o adelante entre idiomas, el idioma sigue a la dirección.
  window.onpopstate = () =>
    startTransition(() => setIdioma(idiomaDeRuta(location.pathname) ?? 'es'));

  return (
    <Enrutador idioma={idioma}>
      <ProveedorIdioma idioma={idioma} cambiarIdioma={cambiarIdioma}>
        <App />
      </ProveedorIdioma>
    </Enrutador>
  );
}

// Si un chunk ya no existe (se publicó otra versión) o la red falló, se recarga una vez para coger los hashes nuevos.
// La marca (con la hora) evita el bucle: sin sessionStorage o con otro fallo seguido, no se recarga.
window.addEventListener('vite:preloadError', (evento) => {
  try {
    const antes = Number(sessionStorage.getItem('galivelop.recarga')) || 0;
    if (Date.now() - antes < 10_000) return;
    sessionStorage.setItem('galivelop.recarga', String(Date.now()));
  } catch {
    return;
  }
  evento.preventDefault();
  location.reload();
});

// La página y la ficha que toca se esperan antes del primer render: así el HTML prerenderizado de #root no se
// sustituye por un hueco vacío mientras llegan (entrar directo a /proyectos/tarkor/).
void precargarRuta(location.pathname).then(() => {
  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <Raiz />
    </StrictMode>,
  );
});
