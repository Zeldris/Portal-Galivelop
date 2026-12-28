import { useEffect } from 'react';
import { Link } from '../components/Enlace';
import {
  LICENCIA_DATOS,
  TEXTO_ATLAS,
  tablasDelAtlas,
  type Atlas as DatosAtlas,
} from '../data/atlas';
import datos from '../data/model-atlas.json';
import { proyectos } from '../data/proyectos';
import { estiloAcento } from '../data/tonos';
import { useIdioma } from '../i18n/Idioma';

const atlas: DatosAtlas = datos;
const FICHA = '/proyectos/galivelop-models';

/** `/proyectos/galivelop-models/atlas`: el catálogo publicado de Model Atlas (modelos, máquinas y licencias). */
export function Atlas() {
  const { t, tx, idioma } = useIdioma();
  const titulo = tx(TEXTO_ATLAS.titulo);
  const ficha = proyectos.find((p) => p.slug === 'galivelop-models')!;

  useEffect(() => {
    document.title = `${titulo} · Galivelop`;
    return () => {
      document.title = 'Galivelop';
    };
  }, [titulo]);

  return (
    <section className="seccion atlas-pagina" style={estiloAcento(ficha.acento)}>
      <div className="contenedor">
        <nav className="migas" aria-label={t('productos.migas')}>
          <ol>
            <li>
              <Link to="/">{t('productos.inicio')}</Link>
            </li>
            <li>
              <Link to={FICHA}>{ficha.nombre}</Link>
            </li>
            <li aria-current="page">{tx(TEXTO_ATLAS.migas)}</li>
          </ol>
        </nav>
        <header className="seccion-cabecera">
          <div>
            <h1>{titulo}</h1>
            <p>{tx(TEXTO_ATLAS.intro)}</p>
          </div>
        </header>
        <dl className="atlas-datos">
          <div>
            <dt>{tx(TEXTO_ATLAS.version)}</dt>
            <dd>{atlas.catalogVersion}</dd>
          </div>
          <div>
            <dt>{tx(TEXTO_ATLAS.huella)}</dt>
            <dd>{atlas.digest.replace('sha256:', '')}</dd>
          </div>
        </dl>
        {tablasDelAtlas(atlas, idioma).map((tabla) => (
          <section key={tabla.id} className="atlas-bloque">
            <h2 id={tabla.id}>{tabla.titulo}</h2>
            {/* La tabla se desplaza dentro de su caja en pantallas estrechas; con tabIndex, también con el teclado. */}
            <div className="atlas-tabla" role="region" aria-labelledby={tabla.id} tabIndex={0}>
              <table className={`atlas-tabla-${tabla.id}`}>
                <thead>
                  <tr>
                    {tabla.columnas.map((c) => (
                      <th key={c} scope="col">
                        {c}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {tabla.filas.map(([cabeza, ...celdas]) => (
                    <tr key={`${cabeza} ${celdas[1] ?? ''}`}>
                      <th scope="row">{cabeza}</th>
                      {celdas.map((celda, n) => (
                        <td key={tabla.columnas[n + 1]}>{celda}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        ))}
        <p className="productos-nota">{tx(TEXTO_ATLAS.nota)}</p>
        <p className="productos-nota atlas-licencia">
          {tx(TEXTO_ATLAS.licenciaDatos)}{' '}
          <a href={LICENCIA_DATOS.url} target="_blank" rel="noreferrer">
            {LICENCIA_DATOS.nombre}
          </a>
          .
        </p>
        <Link className="boton boton-secundario" to={FICHA}>
          {tx(TEXTO_ATLAS.volver)}
        </Link>
      </div>
    </section>
  );
}
