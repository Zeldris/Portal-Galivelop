import { useCallback, useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { useIdioma } from '../i18n/Idioma';
import {
  buscarSeccion,
  claveDeGuion,
  desplazamiento,
  enfoqueDelTrozo,
  gestoPausa,
  guionVale,
  rutaAudio,
  teclaPausa,
  type Guion,
  type ZonaLibre,
} from '../utils/guion';
import { tomarAudio, type PropsLector } from './LectorCarga';
import { crearAlmacenAudio, type AlmacenAudio } from '../utils/audioEntero';
import { callarMedios, SUENA_MEDIO } from '../utils/medios';
import { Icono } from './Icono';
import { ChevronLeft, ChevronRight, Pause, Play, X } from 'lucide-react';

const BASE = import.meta.env.BASE_URL;
const RESALTADO = 'guion-activo';
const ENFOCADO = 'guion-enfoque';
/** Elemento a todo el ancho de la ventana: su contorno va por dentro (por fuera no se vería). */
const A_SANGRE = 'guion-a-sangre';
const guiones = import.meta.glob<{ default: Guion }>('../data/guiones/*.json');

function quitarResaltado() {
  document
    .querySelectorAll(`.${RESALTADO}, .${ENFOCADO}`)
    .forEach((e) => e.classList.remove(RESALTADO, ENFOCADO, A_SANGRE));
}

/**
 * Contornea el elemento. El contorno va por fuera, para no pisar el texto; si el elemento ocupa todo el ancho (una
 * cabecera, una banda), por dentro.
 */
function marcar(el: Element, clase: string) {
  el.classList.add(clase);
  el.classList.toggle(
    A_SANGRE,
    el.getBoundingClientRect().width >= document.documentElement.clientWidth - 4,
  );
}

const sinMovimiento = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Alto que se reserva abajo para la barra del lector mientras aún no está en la página (al abrirlo). */
const RESERVA_BARRA = 76;

/**
 * La parte de la ventana que no tapan las barras fijas: la cabecera, la barra de grupos de una ficha (si el elemento
 * va tras ella, se queda pegada bajo la cabecera) y la barra del lector.
 */
function zonaLibre(el: HTMLElement): ZonaLibre {
  let arriba = document.querySelector('.cabecera')?.getBoundingClientRect().bottom ?? 0;
  const nav = document.querySelector('.nav-ficha');
  // Solo cuenta si está pegada (en pantallas bajas es estática, o ya salió de la vista).
  if (
    nav &&
    getComputedStyle(nav).position === 'sticky' &&
    nav.compareDocumentPosition(el) & Node.DOCUMENT_POSITION_FOLLOWING
  )
    arriba += nav.getBoundingClientRect().height; // pegada bajo la cabecera, esté ya pegada o no
  const barra = document.querySelector('.lector')?.getBoundingClientRect().top;
  const abajo = Math.min(
    window.innerHeight - RESERVA_BARRA,
    barra === undefined ? Infinity : barra - 8,
  );
  return { arriba, abajo };
}

/** Un nodo que puede ser (o estar dentro de) un `details`; así se prueba sin DOM. */
interface Pliegable {
  tagName: string;
  open?: boolean;
  parentElement: Pliegable | null;
  closest(selector: string): Pliegable | null;
}

/** Abre los `details` cerrados que son el elemento o lo contienen (p. ej. los pliegues de la ficha en móvil). */
export function abrirPliegues(el: Pliegable) {
  for (let d: Pliegable | null = el.tagName === 'DETAILS' ? el : el.closest('details'); d;) {
    d.open = true;
    d = d.parentElement?.closest('details') ?? null;
  }
}

/** Lleva el elemento a la zona libre: centrado si cabe; si no, su inicio. Si ya se ve entero, no mueve la vista. */
function mostrar(el: HTMLElement) {
  abrirPliegues(el);
  const r = el.getBoundingClientRect();
  const zona = zonaLibre(el);
  // La zona usada queda en el documento: el probador (tools/qa/probar-lector.cjs) mide contra ella.
  document.documentElement.dataset.zonaArriba = String(Math.round(zona.arriba));
  document.documentElement.dataset.zonaAbajo = String(Math.round(zona.abajo));
  const d = desplazamiento(r.top, r.height, zona);
  if (d !== 0) window.scrollBy({ top: d, behavior: sinMovimiento() ? 'auto' : 'smooth' });
}

/**
 * Lector de la página: recorre las secciones del guion (como una presentación), baja hasta cada una, la resalta y
 * reproduce su audio pregrabado. Solo se monta con un guion que tenga audio en el idioma activo.
 */
export function Lector({ pedido, atendido, alCambiarAbierto, alFallar }: PropsLector) {
  const { idioma, t } = useIdioma();
  const { pathname } = useLocation();
  const clave = claveDeGuion(pathname);
  const [guionCargado, setGuion] = useState<Guion | null>(null);
  // Tras navegar, el guion de la página anterior aún está un render: solo vale el de la página e idioma actuales.
  const guion = guionVale(guionCargado, pathname, idioma) ? guionCargado : null;
  const [abierto, setAbierto] = useState(false);
  const [indice, setIndice] = useState(0);
  const [sonando, setSonando] = useState(false);
  const audio = useRef<HTMLAudioElement | null>(null);
  // El `Audio` se toma al primer play, no al montar: si la invitación se pulsa con el lector ya montado, es el que
  // ella desbloqueó dentro del gesto (iOS). `elAudio` engancha sus eventos en cuanto existe.
  const [elAudio, setElAudio] = useState<HTMLAudioElement | null>(null);
  // Cada MP3 suena ya descargado entero (`audioEntero.ts`); `turno` descarta la descarga de un trozo que ya no toca.
  const almacen = useRef<AlmacenAudio | null>(null);
  const turno = useRef(0);
  const hayGuion = guion !== null;
  const trozos = guion?.trozos ?? [];

  // El guion de esta ruta; solo vale si su `pagina` coincide y tiene audio en el idioma activo.
  useEffect(() => {
    setGuion(null);
    const carga = guiones[`../data/guiones/${clave}.json`];
    if (!carga) {
      alFallar();
      return;
    }
    let vigente = true;
    carga().then(
      (m) => {
        if (!vigente) return;
        const g = m.default;
        if (guionVale(g, pathname, idioma)) setGuion(g);
        else alFallar();
      },
      () => vigente && alFallar(),
    );
    return () => {
      vigente = false;
    };
  }, [clave, idioma, pathname, alFallar]);

  const liberar = useCallback(() => {
    almacen.current?.liberar();
  }, []);

  const parar = useCallback(() => {
    turno.current++;
    audio.current?.pause();
    quitarResaltado();
    setSonando(false);
  }, []);

  const cerrar = useCallback(() => {
    parar();
    liberar();
    setAbierto(false);
    setIndice(0);
  }, [parar, liberar]);

  // Cambiar de página o de idioma cierra el lector.
  useEffect(() => cerrar, [pathname, idioma, cerrar]);

  // Qué trozo suena y a qué elemento está enfocado (para no repetir el scroll en cada `timeupdate`).
  const enCurso = useRef<{ i: number; ver: string | null }>({ i: 0, ver: null });
  // Coloca la vista según el instante del trozo `i` (fracción del audio): el elemento del enfoque que toca, centrado.
  const colocar = useCallback(
    (i: number, fraccion: number): boolean => {
      const trozo = trozos[i];
      if (!trozo) return false;
      const enfoque = enfoqueDelTrozo(trozo, idioma, fraccion);
      if (!enfoque) return false;
      if (enCurso.current.i === i && enCurso.current.ver === enfoque.ver) return true;
      enCurso.current = { i, ver: enfoque.ver };
      document
        .querySelectorAll('.' + ENFOCADO)
        .forEach((e) => e.classList.remove(ENFOCADO, A_SANGRE));
      const el = buscarSeccion(enfoque.ver);
      if (!el) return false;
      marcar(el, ENFOCADO);
      mostrar(el);
      return true;
    },
    [trozos, idioma],
  );
  const colocarAhora = () => {
    const a = audio.current;
    if (a && Number.isFinite(a.duration) && a.duration > 0)
      colocar(enCurso.current.i, a.currentTime / a.duration);
  };
  const alActualizar = useRef<() => void>(() => undefined);
  alActualizar.current = colocarAhora;

  // Safari rechaza `play()` fuera de un gesto (`NotAllowedError`): el lector queda abierto en pausa y con el botón de
  // reproducir enfocado, para que un toque lo arranque.
  const botonPlay = useRef<HTMLButtonElement | null>(null);
  const [enfocarPlay, setEnfocarPlay] = useState(false);
  const alRechazar = useCallback((e: unknown) => {
    setSonando(false);
    if (e instanceof DOMException && e.name === 'NotAllowedError') setEnfocarPlay(true);
  }, []);
  useEffect(() => {
    if (!enfocarPlay || !abierto) return;
    botonPlay.current?.focus();
    setEnfocarPlay(false);
  }, [enfocarPlay, abierto]);

  const reproducir = useCallback(
    (i: number) => {
      const trozo = trozos[i];
      if (!trozo) return;
      quitarResaltado();
      const el = buscarSeccion(trozo.seccion);
      if (el) marcar(el, RESALTADO);
      enCurso.current = { i, ver: null };
      if (!colocar(i, 0) && el) mostrar(el);
      const a = (audio.current ??= tomarAudio());
      setElAudio(a);
      // Mientras baja, nada suena y sin `src` (con `load()`: sin la duración ni el instante del trozo anterior), y se
      // cuenta como sonando: pausar (botón o scroll) sube el `turno` y la descarga ya no arranca; reanudar vuelve aquí.
      a.pause();
      a.removeAttribute('src');
      a.load();
      setSonando(true);
      const mio = ++turno.current;
      const alm = (almacen.current ??= crearAlmacenAudio());
      const url = rutaAudio(BASE, idioma, clave, i, trozo.seccion);
      // Solo el siguiente MP3 se precarga; lo demás se cancela y se suelta.
      const sig = trozos[i + 1];
      const urlSig = sig ? rutaAudio(BASE, idioma, clave, i + 1, sig.seccion) : null;
      alm.soltarSalvo(urlSig ? [url, urlSig] : [url]);
      void alm.traer(url).then((src) => {
        if (mio !== turno.current) return;
        a.src = src;
        void a.play().then(() => setSonando(true), alRechazar);
      });
      if (urlSig) void alm.traer(urlSig);
      setIndice(i);
    },
    [trozos, idioma, clave, colocar, alRechazar],
  );

  // Al acabar un trozo, el siguiente; tras el último, se cierra solo.
  const alAcabar = useRef<() => void>(() => undefined);
  alAcabar.current = () => (indice + 1 < trozos.length ? reproducir(indice + 1) : cerrar());
  useEffect(() => {
    const a = elAudio;
    if (!a) return;
    const fin = () => alAcabar.current();
    const avance = () => alActualizar.current();
    a.addEventListener('ended', fin);
    a.addEventListener('error', fin);
    a.addEventListener('timeupdate', avance);
    return () => {
      a.removeEventListener('ended', fin);
      a.removeEventListener('error', fin);
      a.removeEventListener('timeupdate', avance);
      a.pause();
      a.removeAttribute('src');
      a.load();
    };
  }, [elAudio]);

  // Al desmontarse, ninguna descarga pendiente arranca el audio y se sueltan las URL de objeto.
  useEffect(
    () => () => {
      turno.current++;
      almacen.current?.liberar();
    },
    [],
  );

  /** Pausa sin cerrar: una descarga pendiente ya no arranca y el contorno se queda. */
  const pausar = useCallback(() => {
    turno.current++;
    audio.current?.pause();
    setSonando(false);
  }, []);

  // Solo suena una cosa a la vez: al leer se paran los vídeos y audios de la página, y uno de ellos pausa la lectura.
  useEffect(() => {
    if (sonando) callarMedios();
  }, [sonando]);
  useEffect(() => {
    window.addEventListener(SUENA_MEDIO, pausar);
    return () => window.removeEventListener(SUENA_MEDIO, pausar);
  }, [pausar]);

  // Un gesto de scroll de la persona pausa la lectura (el scroll del propio lector no cuenta: no es un gesto).
  useEffect(() => {
    if (!abierto || !sonando) return;
    const gesto = (e: Event) => {
      if (gestoPausa(e.target as Element | null)) pausar();
    };
    const tecla = (e: KeyboardEvent) => {
      if (teclaPausa(e.key, e.target as Element | null)) pausar();
    };
    window.addEventListener('wheel', gesto, { passive: true });
    window.addEventListener('touchmove', gesto, { passive: true });
    window.addEventListener('keydown', tecla);
    return () => {
      window.removeEventListener('wheel', gesto);
      window.removeEventListener('touchmove', gesto);
      window.removeEventListener('keydown', tecla);
    };
  }, [abierto, sonando, pausar]);

  const abrir = useCallback(() => {
    setAbierto(true);
    reproducir(0);
  }, [reproducir]);

  // Una petición de fuera (la invitación de la cabecera) lo abre en cuanto hay guion.
  useEffect(() => {
    if (!pedido || !hayGuion) return;
    atendido();
    if (!abierto) abrir();
  }, [pedido, hayGuion, abierto, abrir, atendido]);

  useEffect(() => alCambiarAbierto(abierto), [abierto, alCambiarAbierto]);

  // Cerrado no pinta nada: el botón flotante es de `LectorCarga` y pide abrirlo (`pedido`).
  if (!guion || !abierto) return null;
  const alternar = () => {
    if (sonando) {
      pausar();
    } else if (audio.current?.src && !audio.current.ended) {
      // Al reanudar se vuelve al enfoque (o a la sección) que toca en este instante.
      const trozo = trozos[indice];
      const a = audio.current;
      const fraccion =
        Number.isFinite(a.duration) && a.duration > 0 ? a.currentTime / a.duration : 0;
      const enfoque = enfoqueDelTrozo(trozo, idioma, fraccion);
      const el = buscarSeccion(enfoque?.ver ?? trozo.seccion);
      if (el) mostrar(el);
      void a.play().then(() => setSonando(true), alRechazar);
    } else reproducir(indice);
  };
  const ir = (i: number) => i >= 0 && i < trozos.length && reproducir(i);
  const posicion = t('lector.seccion', { n: indice + 1, total: trozos.length });

  return (
    <div className="lector" role="region" aria-label={t('lector.region')}>
      <button
        type="button"
        onClick={() => ir(indice - 1)}
        disabled={indice === 0}
        aria-label={t('lector.anterior')}
      >
        <ChevronLeft size={20} aria-hidden="true" />
      </button>
      <button
        type="button"
        ref={botonPlay}
        onClick={alternar}
        aria-label={sonando ? t('lector.pausar') : t('lector.reanudar')}
      >
        {sonando ? <Pause size={20} aria-hidden="true" /> : <Play size={20} aria-hidden="true" />}
      </button>
      <button
        type="button"
        onClick={() => ir(indice + 1)}
        disabled={indice + 1 >= trozos.length}
        aria-label={t('lector.siguiente')}
      >
        <ChevronRight size={20} aria-hidden="true" />
      </button>
      <p className="lector-posicion" aria-live="polite" aria-label={posicion}>
        <Icono nombre="audio" tamano={16} /> {indice + 1}/{trozos.length}
      </p>
      <button type="button" onClick={cerrar} aria-label={t('lector.cerrar')}>
        <X size={20} aria-hidden="true" />
      </button>
    </div>
  );
}
