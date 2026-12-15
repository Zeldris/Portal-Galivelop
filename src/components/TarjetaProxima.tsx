import { estiloAcento } from '../data/tonos';
import type { Proximo } from '../data/proximamente';
import { ruta } from '../data/proyectos';
import { useIdioma } from '../i18n/Idioma';
import { EtiquetaTipo } from './EtiquetaTipo';
import { Icono } from './Icono';

/** Tarjeta compacta, atenuada y sin página propia, de un proyecto que aún no tiene ficha; solo enlaza su código, si es público. */
export function TarjetaProxima({ proximo: p }: { proximo: Proximo }) {
  const { t, tx } = useIdioma();
  const avance = Math.round((p.fases.hechas / p.fases.total) * 100);
  const fases = t('proximamente.fases', { hechas: p.fases.hechas, total: p.fases.total });
  return (
    <article
      className="tarjeta-proxima"
      data-guion={`proxima-${p.slug}`}
      style={estiloAcento(p.acento)}
    >
      <span className="proxima-icono">
        {p.iconoPropio ? (
          <img src={ruta(p.iconoPropio)} alt="" width={22} height={22} />
        ) : (
          <Icono nombre={p.icono} tamano={22} />
        )}
      </span>
      <div className="proxima-texto">
        <h4>{p.nombre}</h4>
        <p className="proxima-lema" title={tx(p.lema)}>
          {tx(p.lema)}
        </p>
        {p.codigo && (
          <a
            className="proxima-codigo"
            href={p.codigo}
            target="_blank"
            rel="noreferrer"
            aria-label={`${t('proximamente.codigo')} · ${p.nombre}`}
          >
            {t('proximamente.codigo')}
          </a>
        )}
      </div>
      <div className="proxima-avance">
        <EtiquetaTipo tipo={p.tipo} />
        <div
          className="barra"
          role="progressbar"
          aria-label={`${t('proyecto.avance')} · ${p.nombre}`}
          aria-valuenow={avance}
          aria-valuetext={fases}
          aria-valuemin={0}
          aria-valuemax={100}
        >
          <span style={{ width: `${avance}%` }} />
        </div>
        <span className="proxima-cifra" title={fases}>
          {p.fases.hechas}/{p.fases.total}
        </span>
      </div>
    </article>
  );
}
