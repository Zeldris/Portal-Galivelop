import { useEffect, useRef } from 'react';
import { Play } from 'lucide-react';
import { useIdioma } from '../i18n/Idioma';
import { abrirLector, useInfoLector } from './LectorCarga';

/** Atributo de `<html>` mientras la cabecera con la invitación se ve: el botón flotante del lector se oculta (CSS). */
const VISIBLE = 'lectorInvita';

/**
 * Invitación al lector en la cabecera de la página: «Presentación guiada · N min», «Escuchar la página» y qué pasa al
 * pulsar. Se pinta solo con lo que se sabe sin cargar el lector (guion con audio y duración en el idioma activo), así
 * que no mueve el layout al llegar. Mientras la cabecera se ve, no hay botón flotante; al bajar, aparece.
 */
/** `suelta`: va sola bajo el texto de la cabecera (no en una `lector-fila`), con aire encima. */
export function LectorInvita({ suelta = false }: { suelta?: boolean }) {
  const { t } = useIdioma();
  const info = useInfoLector();
  const boton = useRef<HTMLButtonElement>(null);
  const hay = info !== null;

  useEffect(() => {
    const el = boton.current;
    const cabecera = el?.closest('[data-guion="cabecera"]') ?? el;
    const raiz = document.documentElement;
    if (!cabecera || typeof IntersectionObserver === 'undefined') return;
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) raiz.dataset[VISIBLE] = '';
      else delete raiz.dataset[VISIBLE];
    });
    obs.observe(cabecera);
    return () => {
      obs.disconnect();
      delete raiz.dataset[VISIBLE];
    };
  }, [hay]);

  if (!info) return null;
  return (
    <button
      type="button"
      ref={boton}
      className={`lector-invita${suelta ? ' lector-invita-suelta' : ''}`}
      onClick={abrirLector}
    >
      <span className="lector-invita-icono" aria-hidden="true">
        <Play size={28} strokeWidth={1.75} />
      </span>
      <span className="lector-invita-texto">
        <span className="lector-invita-dato lector-invita-ancho">
          {t('lector.guiada', { min: info.minutos })}
        </span>
        <span className="lector-invita-dato lector-invita-movil">
          {t('lector.dato', { min: info.minutos, n: info.secciones })}
        </span>
        <strong>{t('lector.abrir')}</strong>
        <span className="lector-invita-frase">{t('lector.invita')}</span>
      </span>
    </button>
  );
}
