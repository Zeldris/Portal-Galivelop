import { useCallback, useEffect, useState, type ComponentType } from 'react';
import { Play } from 'lucide-react';
import { useLocation } from 'react-router-dom';
import { useIdioma } from '../i18n/Idioma';
import indiceGuiones from '../data/guiones-indice.json';
import {
  claveDeGuion,
  lectorDisponible,
  minutosDeAudio,
  pedidoVigente,
  VIGENCIA_PEDIDO_MS,
  type PedidoLector,
} from '../utils/guion';

// Solo el índice pequeño (`scripts/duracion-audios.mjs`), no los guiones: un `import.meta.glob` eager con `import:`
// no recorta el JSON (el lector pide el mismo módulo entero) y metería su texto en el JS inicial.
interface EntradaIndice {
  pagina: string;
  audio: string[];
  duracion: Partial<Record<string, number>>;
  secciones: number;
}
const indice = indiceGuiones as Record<string, EntradaIndice | undefined>;

/** Lo que `LectorCarga` pasa al lector: si hay una petición de abrirlo sin atender, y cómo darla por atendida. */
export interface PropsLector {
  pedido: boolean;
  atendido: () => void;
}

/** Evento con el que la invitación de la cabecera (o quien sea) pide abrir el lector. */
const ABRIR = 'galivelop:lector-abrir';

// Safari solo deja `play()` dentro de un gesto; el lector llega tras un `import()`, ya fuera de él. Un `Audio` que
// arranca (en silencio) dentro del clic queda desbloqueado y es el que reutiliza el lector (`tomarAudio`).
// 50 ms de silencio (8 kHz, 8 bits): con `data` vacío, algún motor no da el audio por desbloqueado.
const SILENCIO =
  'data:audio/wav;base64,UklGRrQBAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YZABAACAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICA';
let compartido: HTMLAudioElement | null = null;

function desbloquearAudio() {
  if (compartido || typeof Audio === 'undefined') return;
  try {
    const a = new Audio(SILENCIO);
    compartido = a;
    void a.play().then(
      () => {
        if (a.src === SILENCIO) a.pause();
      },
      () => undefined,
    );
  } catch {
    compartido = null;
  }
}

/** El `Audio` desbloqueado por la invitación (una sola vez) o uno nuevo. */
export function tomarAudio(): HTMLAudioElement {
  const a = compartido ?? new Audio();
  compartido = null;
  return a;
}

/** Abre el lector de la página desde fuera de `Lector.tsx` (lo trae ya si aún no se cargó). */
export function abrirLector() {
  desbloquearAudio();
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
  const entrada = indice[claveDeGuion(pathname)];
  if (!lectorDisponible(entrada?.audio, idioma)) return null;
  const segundos = entrada?.duracion[idioma];
  const n = entrada?.secciones;
  if (!segundos || !n) return null;
  return { minutos: minutosDeAudio(segundos), secciones: n };
}

/** Botón flotante del lector (cerrado). Lo pinta `LectorCarga` desde el primer render y luego el propio lector. */
export function BotonLector({ onClick, dato }: { onClick: () => void; dato?: string }) {
  const { t } = useIdioma();
  const nombre = t('lector.abrir');
  return (
    <button
      type="button"
      className="lector-boton"
      onClick={onClick}
      aria-label={dato ? `${nombre} ${dato}` : nombre}
    >
      <span className="lector-boton-icono">
        <Play size={22} strokeWidth={1.75} aria-hidden="true" />
      </span>
      {/* La etiqueta solo se ve desde ~900 px; el `aria-label` lleva su texto entero (axe: label-content-name-mismatch). */}
      <span className="lector-boton-texto" aria-hidden="true">
        <strong>{nombre}</strong> {dato ? <small>{dato}</small> : null}
      </span>
    </button>
  );
}

/**
 * Trae el lector (su propio chunk, con los guiones) solo si el guion de la página tiene audio en el idioma activo (`audio` del guion) y tras el primer pintado: no pesa en el JS
 * inicial. Un fallo de red no rompe la página: simplemente no hay lector. Una petición de abrirlo (`abrirLector`)
 * lo trae al momento y se le pasa como `pedido` hasta que lo atiende (`atendido`); vale solo en la página y el idioma
 * en que se hizo. Mientras llega, ya pinta el botón flotante (que pide abrirlo): no aparece con retraso.
 */
export function LectorCarga() {
  const { idioma, t } = useIdioma();
  const info = useInfoLector();
  const { pathname } = useLocation();
  const hay = lectorDisponible(indice[claveDeGuion(pathname)]?.audio, idioma);
  const aqui = `${idioma}:${pathname}`;
  const [Lector, setLector] = useState<ComponentType<PropsLector> | null>(null);
  const [pedidoEn, setPedidoEn] = useState<PedidoLector | null>(null);
  const [ahora, setAhora] = useState(0);
  const pedido = pedidoVigente(pedidoEn, aqui, ahora);
  const atendido = useCallback(() => setPedidoEn(null), []);
  // Cambiar de página o de idioma borra la petición pendiente; si no, el lector se abriría solo al volver.
  useEffect(() => setPedidoEn(null), [aqui]);
  useEffect(() => {
    if (!hay) return;
    const pedir = () => {
      const cuando = Date.now();
      setAhora(cuando);
      setPedidoEn({ en: aqui, cuando });
    };
    window.addEventListener(ABRIR, pedir);
    return () => window.removeEventListener(ABRIR, pedir);
  }, [hay, aqui]);
  // Una petición caduca sola.
  useEffect(() => {
    if (!pedidoEn) return;
    const id = window.setTimeout(() => setPedidoEn(null), VIGENCIA_PEDIDO_MS);
    return () => window.clearTimeout(id);
  }, [pedidoEn]);
  useEffect(() => {
    if (!hay || Lector) return;
    let vigente = true;
    const cargar = () =>
      import('./Lector').then(
        (m) => vigente && setLector(() => m.Lector),
        () => vigente && setPedidoEn(null),
      );
    const id = window.setTimeout(cargar, pedido ? 0 : 1500);
    return () => {
      vigente = false;
      window.clearTimeout(id);
    };
  }, [hay, Lector, pedido]);
  if (!hay) return null;
  if (Lector) return <Lector pedido={pedido} atendido={atendido} />;
  return (
    <BotonLector
      onClick={abrirLector}
      dato={info ? t('lector.dato', { min: info.minutos, n: info.secciones }) : undefined}
    />
  );
}
