import { estiloAcento } from '../data/tonos';
import { ArrowRight, Mail } from 'lucide-react';
import { Link } from './Enlace';
import { buscarPersonaPorId } from '../data/equipo';
import { MARCA } from '../data/marca';
import { correoDeProducto, type Producto } from '../data/productos';
import { buscarProyecto, ruta } from '../data/proyectos';
import { useIdioma } from '../i18n/Idioma';
import { Icono } from './Icono';

/**
 * Tarjeta de un producto. `compacta` omite servicios y personas; `titulo` sigue el esquema de títulos de la página;
 * `sin` es el id del miembro en cuyo perfil está la tarjeta, que no se repite entre las personas. El botón queda
 * siempre abajo, a la misma altura en toda la rejilla.
 */
export function TarjetaProducto({
  producto: p,
  compacta = false,
  titulo: Titulo = 'h2',
  sin,
}: {
  producto: Producto;
  compacta?: boolean;
  titulo?: 'h2' | 'h3';
  sin?: string;
}) {
  const { t, tx } = useIdioma();
  const responsable = p.responsable === sin ? undefined : buscarPersonaPorId(p.responsable);
  const colaboradores = p.colaboradores
    .filter((id) => id !== sin)
    .map(buscarPersonaPorId)
    .filter((x) => x !== undefined);
  const proyecto = buscarProyecto(p.proyecto);
  return (
    <article
      className="tarjeta-producto"
      data-guion={`producto-${p.slug}`}
      style={estiloAcento(p.acento)}
    >
      {p.pagina?.portada && (
        <img
          className="producto-imagen"
          src={ruta(p.pagina.portada.mini)}
          alt=""
          width={720}
          height={405}
          loading="lazy"
        />
      )}
      <div className="proxima-cabeza">
        <span className="proxima-icono">
          {p.iconoPropio ? (
            <img src={ruta(p.iconoPropio)} alt="" width={22} height={22} />
          ) : (
            <Icono nombre={p.icono} tamano={22} />
          )}
        </span>
        {p.estado === 'proximamente' && (
          <span className="proxima-etiqueta">{t('proximamente.titulo')}</span>
        )}
      </div>
      <Titulo>{p.nombre}</Titulo>
      {p.version && (
        <p className="producto-version">{t('productos.version', { version: p.version })}</p>
      )}
      <p className="producto-texto">{tx(p.queOfrece)}</p>
      {proyecto && (
        <Link to={`/proyectos/${proyecto.slug}`} className="enlace-flecha producto-ficha">
          {t('productos.ficha')} <ArrowRight size={14} />
        </Link>
      )}
      {!compacta && p.servicios.length > 0 && (
        <div className="producto-servicios">
          <span>{t('productos.servicios')}:</span>
          <ul>
            {p.servicios.map((s, i) => (
              <li key={i}>{tx(s)}</li>
            ))}
          </ul>
        </div>
      )}
      <div className="producto-pie">
        {!compacta && (responsable || colaboradores.length > 0) && (
          <dl className="producto-personas">
            {responsable && (
              <>
                <dt>{t('productos.responsable')}</dt>
                <dd>
                  <Link to={`/equipo/${responsable.id}`} className="chip-enlace">
                    {responsable.nombre}
                  </Link>
                </dd>
              </>
            )}
            {colaboradores.length > 0 && (
              <>
                <dt>{t('productos.colaboradores')}</dt>
                <dd>
                  {colaboradores.map((c) => (
                    <Link key={c.id} to={`/equipo/${c.id}`} className="chip-enlace">
                      {c.nombre}
                    </Link>
                  ))}
                </dd>
              </>
            )}
          </dl>
        )}
        <div className="producto-acciones">
          {p.pagina && (
            <Link to={`/productos/${p.slug}`} className="boton boton-secundario">
              {t('productos.ver')} <ArrowRight size={16} />
            </Link>
          )}
          <a
            className="boton boton-primario"
            href={correoDeProducto(MARCA.correo, t('productos.asunto', { producto: p.nombre }))}
          >
            <Mail size={16} /> {t('productos.interesa')}
          </a>
        </div>
      </div>
    </article>
  );
}
