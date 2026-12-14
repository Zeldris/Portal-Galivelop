import { estiloAcento } from '../data/tonos';
import { ArrowUpRight } from 'lucide-react';
import { Link } from './Enlace';
import { progreso, ruta } from '../data/proyectos';
import type { ResumenProyecto } from '../data/proyectos';
import { useIdioma } from '../i18n/Idioma';
import { EtiquetaColaboracion } from './Colaboracion';
import { EstadoEtiqueta } from './EstadoEtiqueta';
import { EtiquetaTipo } from './EtiquetaTipo';

export function TarjetaProyecto({ proyecto: p }: { proyecto: ResumenProyecto }) {
  const { t, tx } = useIdioma();
  const avance = progreso(p);
  return (
    <article className="tarjeta" data-guion={`proyecto-${p.slug}`} style={estiloAcento(p.acento)}>
      <div className="tarjeta-imagen">
        <img
          src={ruta(p.portada.mini)}
          alt={tx(p.portada.alt)}
          loading="lazy"
          width={p.portada.ancho}
          height={p.portada.alto}
        />
        <EstadoEtiqueta estado={p.estado} />
      </div>
      <div className="tarjeta-cuerpo">
        <p className="tarjeta-categoria">
          <EtiquetaTipo tipo={p.tipo} /> {tx(p.categoria)}
        </p>
        <h3>
          <Link to={`/proyectos/${p.slug}`} className="tarjeta-enlace">
            {p.icono && <img src={ruta(p.icono)} alt="" className="tarjeta-icono" />}
            {p.nombre}
          </Link>
        </h3>
        <EtiquetaColaboracion colaboracion={p.colaboracion} />
        <p className="tarjeta-resumen">{tx(p.resumen)}</p>
        <ul className="chips" aria-label={t('sec.ficha')}>
          {p.etiquetas.slice(0, 5).map((e, i) => (
            <li key={i}>{typeof e === 'string' ? e : tx(e)}</li>
          ))}
        </ul>
        <div className="tarjeta-pie">
          <div className="tarjeta-fase">
            <span>{tx(p.fase)}</span>
            <div
              className="barra"
              role="progressbar"
              aria-label={t('proyecto.avance')}
              aria-valuenow={avance}
              aria-valuemin={0}
              aria-valuemax={100}
            >
              <span style={{ width: `${avance}%` }} />
            </div>
          </div>
          <span className="tarjeta-ver" aria-hidden="true">
            {t('tarjeta.ver')} <ArrowUpRight size={16} />
          </span>
        </div>
      </div>
    </article>
  );
}
