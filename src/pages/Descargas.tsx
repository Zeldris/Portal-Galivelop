import { Download, ExternalLink } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link } from '../components/Enlace';
import { etiquetaDescarga, ordenarPorSistema, sistemaDelVisitante } from '../data/descargas';
import { proyectos } from '../data/proyectos';
import { estiloAcento } from '../data/tonos';
import type { SistemaDescarga } from '../data/tipos';
import { useIdioma } from '../i18n/Idioma';

/**
 * `/descargas`: los instaladores de los proyectos con `descargas` en su ficha. Arriba, el enlace (beta) a
 * Galivelop Marketplace. El botón del sistema del visitante va primero y destacado; sin JS (página estática), todos
 * iguales.
 */
export function Descargas() {
  const { t, tx } = useIdioma();
  const [sistema, setSistema] = useState<SistemaDescarga | undefined>(undefined);

  useEffect(() => {
    document.title = `${t('descargas.titulo')} · Galivelop`;
    return () => {
      document.title = 'Galivelop';
    };
  }, [t]);

  // Tras montar, no en el primer render: el HTML estático y el primer pintado no cambian de sitio los botones.
  useEffect(() => setSistema(sistemaDelVisitante()), []);

  const conDescargas = proyectos.filter((p) => p.descargas);

  return (
    <section className="seccion descargas-pagina">
      <div className="contenedor">
        <nav className="migas" aria-label={t('productos.migas')}>
          <ol>
            <li>
              <Link to="/">{t('productos.inicio')}</Link>
            </li>
            <li aria-current="page">{t('descargas.titulo')}</li>
          </ol>
        </nav>
        <header className="seccion-cabecera">
          <div>
            <h1>{t('descargas.titulo')}</h1>
            <p>{t('descargas.intro')}</p>
          </div>
        </header>

        <div className="descargas-proximo">
          <span className="proxima-etiqueta">{t('descargas.market.beta')}</span>
          <h2>{t('descargas.market.titulo')}</h2>
          <p>{t('descargas.market.texto')}</p>
          <a className="boton boton-secundario" href={t('descargas.market.url')}>
            {t('descargas.market.boton')} <ExternalLink size={14} />
          </a>
        </div>

        <ul className="descargas-lista">
          {conDescargas.map((p) => {
            const d = p.descargas!;
            const archivos = ordenarPorSistema(d.archivos, sistema);
            return (
              <li key={p.slug}>
                <article id={p.slug} className="descargas-tarjeta" style={estiloAcento(p.acento)}>
                  <h2>{p.nombre}</h2>
                  <p className="descargas-version">
                    {t('productos.version').replace('{version}', d.version)}
                  </p>
                  <div className="descargas-botones">
                    {archivos.map((a) => {
                      const tuyo =
                        sistema !== undefined && a === archivos[0] && a.sistema === sistema;
                      return (
                        <a
                          key={a.url}
                          className={`boton ${tuyo ? 'boton-primario' : 'boton-secundario'}`}
                          href={a.url}
                        >
                          <Download size={16} /> {etiquetaDescarga(a)}
                          {tuyo && (
                            <span className="descargas-tu-sistema">{t('descargas.tuSistema')}</span>
                          )}
                        </a>
                      );
                    })}
                  </div>
                  {archivos
                    .filter((a) => a.nota)
                    .map((a) => (
                      <p key={a.url} className="descargas-nota">
                        {etiquetaDescarga(a)}: {tx(a.nota!)}
                      </p>
                    ))}
                  <div className="descargas-enlaces">
                    <a className="boton-texto" href={d.sumas}>
                      {t('descargas.sumas')} <ExternalLink size={14} />
                    </a>
                    <Link className="boton-texto" to={`/proyectos/${p.slug}`}>
                      {t('descargas.ficha').replace('{nombre}', p.nombre)}
                    </Link>
                  </div>
                </article>
              </li>
            );
          })}
        </ul>
        <p className="productos-nota">{t('descargas.mas')}</p>
      </div>
    </section>
  );
}
