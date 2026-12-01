import { useCallback, useEffect, useState, type ComponentType } from 'react';
import { useLocation } from 'react-router-dom';
import { useIdioma } from '../i18n/Idioma';
import { claveDeGuion, lectorDisponible, minutosDeAudio } from '../utils/guion';

// Solo los campos `audio`, `duracion` y `secciones` de cada guion (no su texto): el JS inicial no crece.
const audios = import.meta.glob<string[] | undefined>('../data/guiones/*.json', {
  eager: true,
  import: 'audio',
});
const duraciones = import.meta.glob<Partial<Record<string, number>> | undefined>(
  '../data/guiones/*.json',
  { eager: true, import: 'duracion' },
);
const secciones = import.meta.glob<number | undefined>('../data/guiones/*.json', {
  eager: true,
  import: 'secciones',
});

/** Lo que `LectorCarga` pasa al lector: si hay una petición de abrirlo sin atender, y cómo darla por atendida. */
export interface PropsLector {
  pedido: boolean;
  atendido: () => void;
}

/** Evento con el que la invitación de la cabecera (o quien sea) pide abrir el lector. */
const ABRIR = 'galivelop:lector-abrir';

/** Abre el lector de la página desde fuera de `Lector.tsx` (lo trae ya si aún no se cargó). */
export function abrirLector() {
  window.dispatchEvent(new Event(ABRIR));
}

/** Lo que se sabe del lector de esta página sin cargarlo: minutos de audio en el idioma activo y secciones. */
export interface InfoLector {
  minutos: number;
  secciones: number;
}

/** `null` si la página no tiene guion con audio (y su duración) en el idioma activo: entonces no se invita. */
export function useInfoLector(): InfoLector | null {
  const { idioma } = useIdioma();
  const { pathname } = useLocation();
  const archivo = `../data/guiones/${claveDeGuion(pathname)}.json`;
  if (!lectorDisponible(audios[archivo], idioma)) return null;
  const segundos = duraciones[archivo]?.[idioma];
  const n = secciones[archivo];
  if (!segundos || !n) return null;
  return { minutos: minutosDeAudio(segundos), secciones: n };
}

/**
 * Trae el lector (su propio chunk, con los guiones) solo si el guion de la página tiene audio en el idioma activo (`audio` del guion) y tras el primer pintado: no pesa en el JS
 * inicial. Un fallo de red no rompe la página: simplemente no hay lector. Una petición de abrirlo (`abrirLector`)
 * lo trae al momento y se le pasa como `pedido` hasta que lo atiende (`atendido`); vale solo en la página y el idioma
 * en que se hizo.
 */
export function LectorCarga() {
  const { idioma } = useIdioma();
  const { pathname } = useLocation();
  const hay = lectorDisponible(audios[`../data/guiones/${claveDeGuion(pathname)}.json`], idioma);
  const aqui = `${idioma}:${pathname}`;
  const [Lector, setLector] = useState<ComponentType<PropsLector> | null>(null);
  const [pedidoEn, setPedidoEn] = useState<string | null>(null);
  const pedido = pedidoEn === aqui;
  const atendido = useCallback(() => setPedidoEn(null), []);
  useEffect(() => {
    if (!hay) return;
    const pedir = () => setPedidoEn(aqui);
    window.addEventListener(ABRIR, pedir);
    return () => window.removeEventListener(ABRIR, pedir);
  }, [hay, aqui]);
  useEffect(() => {
    if (!hay || Lector) return;
    let vigente = true;
    const cargar = () =>
      import('./Lector').then(
        (m) => vigente && setLector(() => m.Lector),
        () => undefined,
      );
    const id = window.setTimeout(cargar, pedido ? 0 : 1500);
    return () => {
      vigente = false;
      window.clearTimeout(id);
    };
  }, [hay, Lector, pedido]);
  return hay && Lector ? <Lector pedido={pedido} atendido={atendido} /> : null;
}
