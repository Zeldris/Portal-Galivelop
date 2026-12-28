import { Rss } from 'lucide-react';
import { estiloAcento } from '../data/tonos';
import { Fragment, useEffect, useState } from 'react';
import { useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import { Link } from '../components/Enlace';
import { AvisoVacio } from '../components/AvisoVacio';
import { Separador } from '../components/Separador';
import { hayMuro } from '../data/muro';
import { entradas } from '../data/novedades';
import { buscarProyecto, proyectos, ruta } from '../data/proyectos';
import { baseDeIdioma, useIdioma } from '../i18n/Idioma';
import { rutaPublica } from '../rutas';
import { LectorInvita } from '../components/LectorInvita';

/** Las que se ven al entrar; «Ver más» enseña otras tantas. */
export const POR_TANDA = 20;

/**
 * Novedades de todo el taller: las de cada ficha y las publicaciones del muro, lo más reciente primero, con filtro
 * por proyecto (?proyecto=<slug>), como el muro.
 */
export function Novedades() {
  const { t, tx, fecha, idioma } = useIdioma();
  const [parametros] = useSearchParams();
  const navegar = useNavigate();
  const { hash } = useLocation();
  const cuenta = (slug: string) => entradas.filter((e) => e.proyecto === slug).length;
  const conNovedades = proyectos.filter((p) => cuenta(p.slug) > 0);
  const pedido = parametros.get('proyecto');
  const filtro = conNovedades.some((p) => p.slug === pedido) ? pedido : null;
  const todas = entradas.filter((e) => !filtro || e.proyecto === filtro);
  const [visibles, setVisibles] = useState(POR_TANDA);
  useEffect(() => setVisibles(POR_TANDA), [filtro]);

  useEffect(() => {
    document.title = `${t('sec.novedades')} · Galivelop`;
    return () => {
      document.title = 'Galivelop';
    };
  }, [t]);

  /** Cambia el filtro sin llenar el historial; conserva el ancla para que la página no vuelva arriba (`Desplazamiento`). */
  const filtrar = (slug: string | null) =>
    navegar(
      { search: slug ? `?proyecto=${slug}` : '', hash },
      { replace: true, preventScrollReset: true },
    );

  return (
    <section className="seccion novedades-pagina">
      <div className="contenedor muro-contenedor">
        <img
          className="banda-cabecera"
          src={ruta('marca/cabecera-novedades.webp')}
          srcSet={`${ruta('marca/cabecera-novedades-mini.webp')} 800w, ${ruta('marca/cabecera-novedades.webp')} 1600w`}
          sizes="(max-width: 1200px) 100vw, 1200px"
          alt=""
          width={1600}
          height={400}
          fetchPriority="high"
        />
        <header className="seccion-cabecera" data-guion="cabecera">
          <div>
            <h1>{t('sec.novedades')}</h1>
            <p>{t('novedades.intro')}</p>
          </div>
          {/* El feed lo escribe scripts/paginas-estaticas.mjs al construir: en `npm run dev` no existe. */}
          <a
            className="enlace-feed"
            href={`${baseDeIdioma(idioma)}${rutaPublica(idioma, 'novedades/feed.xml')}`}
            type="application/atom+xml"
          >
            <Rss size={18} aria-hidden="true" />
            {t('novedades.feed')}
          </a>
          <LectorInvita />
        </header>

        {conNovedades.length > 1 && (
          <div className="filtros" data-guion="filtros" role="group" aria-label={t('muro.filtro')}>
            <button type="button" aria-pressed={!filtro} onClick={() => filtrar(null)}>
              {t('filtro.todos')}
              <span className="filtro-cuenta">{entradas.length}</span>
            </button>
            {conNovedades.map((p) => (
              <button
                key={p.slug}
                type="button"
                aria-pressed={filtro === p.slug}
                onClick={() => filtrar(p.slug)}
              >
                {p.nombre}
                <span className="filtro-cuenta">{cuenta(p.slug)}</span>
              </button>
            ))}
          </div>
        )}

        {todas.length > 0 ? (
          <>
            <ul className="novedades novedades-todas" data-guion="novedades">
              {todas.slice(0, visibles).map((e, i, lista) => {
                const proyecto = buscarProyecto(e.proyecto);
                // Entre un mes y el anterior, el separador de la marca (fecha AAAA-MM-DD).
                const cambiaMes = i > 0 && lista[i - 1].fecha.slice(0, 7) !== e.fecha.slice(0, 7);
                return (
                  <Fragment key={`${e.proyecto}-${e.fecha}-${i}`}>
                    {cambiaMes && (
                      <li className="novedades-corte" aria-hidden="true">
                        <Separador />
                      </li>
                    )}
                    <li style={proyecto ? estiloAcento(proyecto.acento) : undefined}>
                      <time dateTime={e.fecha}>{fecha(e.fecha)}</time>
                      <div>
                        {proyecto && (
                          <Link to={`/proyectos/${proyecto.slug}`} className="novedad-proyecto">
                            {proyecto.icono && (
                              <img
                                className="novedad-icono"
                                src={ruta(proyecto.icono)}
                                alt=""
                                width={24}
                                height={24}
                                loading="lazy"
                              />
                            )}
                            {proyecto.nombre}
                          </Link>
                        )}
                        {e.tipo === 'novedad' ? (
                          <p>{tx(e.texto)}</p>
                        ) : (
                          <p>
                            {hayMuro ? (
                              <Link to={`/muro?proyecto=${e.proyecto}`}>
                                <strong>{tx(e.publicacion.titulo)}</strong>
                              </Link>
                            ) : (
                              <Link to={`/proyectos/${e.proyecto}`}>
                                <strong>{tx(e.publicacion.titulo)}</strong>
                              </Link>
                            )}{' '}
                            <span className="novedad-muro">· {t('novedades.muro')}</span>
                            <br />
                            {tx(e.publicacion.texto)}
                          </p>
                        )}
                      </div>
                    </li>
                  </Fragment>
                );
              })}
            </ul>
            {todas.length > visibles && (
              <button
                type="button"
                className="boton boton-secundario novedades-mas"
                onClick={() => setVisibles((v) => v + POR_TANDA)}
              >
                {t('novedades.verMas')}
              </button>
            )}
          </>
        ) : (
          <AvisoVacio texto={t('novedades.vacio')} />
        )}
      </div>
    </section>
  );
}
