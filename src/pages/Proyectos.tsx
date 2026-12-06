import { useEffect, useState } from 'react';
import { FiltroBotones } from '../components/FiltroBotones';
import { Link } from '../components/Enlace';
import { TarjetaProxima } from '../components/TarjetaProxima';
import { TarjetaProyecto } from '../components/TarjetaProyecto';
import { agruparPorTipo, tiposPresentes } from '../data/porTipo';
import { proximos } from '../data/proximamente';
import { proyectos } from '../data/proyectos';
import type { EstadoProyecto, TipoProyecto } from '../data/tipos';
import { useIdioma } from '../i18n/Idioma';

const ESTADOS: EstadoProyecto[] = ['publicado', 'desarrollo', 'diseno'];

/**
 * Índice de todos los proyectos, `/proyectos`: las fichas agrupadas por tipo (un `h2` por tipo), con filtros por tipo y
 * por estado, y los que aún no tienen ficha al final. Sin guion de voz.
 */
export function Proyectos() {
  const { t } = useIdioma();
  const [tipo, setTipo] = useState<TipoProyecto | 'todos'>('todos');
  const [estado, setEstado] = useState<EstadoProyecto | 'todos'>('todos');

  useEffect(() => {
    document.title = `${t('proyectos.titulo')} · Galivelop`;
    return () => {
      document.title = 'Galivelop';
    };
  }, [t]);

  const visibles = proyectos.filter(
    (p) => (tipo === 'todos' || p.tipo === tipo) && (estado === 'todos' || p.estado === estado),
  );
  const grupos = agruparPorTipo(visibles);
  // Los próximos no tienen estado de ficha: con un estado elegido no se mezclan.
  const proximosVisibles =
    estado === 'todos' ? proximos.filter((p) => tipo === 'todos' || p.tipo === tipo) : [];

  return (
    <section className="seccion proyectos-pagina">
      <div className="contenedor">
        <nav className="migas" aria-label={t('productos.migas')}>
          <ol>
            <li>
              <Link to="/">{t('productos.inicio')}</Link>
            </li>
            <li aria-current="page">{t('proyectos.titulo')}</li>
          </ol>
        </nav>
        <header className="seccion-cabecera">
          <div>
            <h1>{t('proyectos.titulo')}</h1>
            <p>{t('proyectos.pagina.intro')}</p>
          </div>
        </header>
        <div className="proyectos-filtros">
          <FiltroBotones
            etiqueta={t('proyectos.filtroTipo')}
            valor={tipo}
            alElegir={setTipo}
            opciones={[
              { valor: 'todos', texto: t('filtro.todos'), cuenta: proyectos.length },
              ...tiposPresentes(proyectos).map((x) => ({
                valor: x,
                texto: t(`tipo.${x}`),
                cuenta: proyectos.filter((p) => p.tipo === x).length,
              })),
            ]}
          />
          <FiltroBotones
            etiqueta={t('proyectos.filtroEstado')}
            valor={estado}
            alElegir={setEstado}
            opciones={[
              { valor: 'todos', texto: t('filtro.todos'), cuenta: proyectos.length },
              ...ESTADOS.filter((e) => proyectos.some((p) => p.estado === e)).map((e) => ({
                valor: e,
                texto: t(`estado.${e}`),
                cuenta: proyectos.filter((p) => p.estado === e).length,
              })),
            ]}
          />
        </div>
        {grupos.length === 0 && <p className="vacio">{t('proyectos.pagina.vacio')}</p>}
        {grupos.map(({ tipo: grupo, items }) => (
          <section key={grupo} className="proyectos-grupo" aria-labelledby={`grupo-${grupo}`}>
            <h2 id={`grupo-${grupo}`}>
              {t(`tipo.${grupo}`)}
              <span className="proyectos-grupo-cuenta">
                {t('proyectos.pagina.cuenta', { n: items.length })}
              </span>
            </h2>
            <div className="rejilla-proyectos">
              {items.map((p) => (
                <TarjetaProyecto key={p.slug} proyecto={p} />
              ))}
            </div>
          </section>
        ))}
        {proximosVisibles.length > 0 && (
          <section className="proximamente" aria-labelledby="proximamente-titulo">
            <header>
              <h2 id="proximamente-titulo">{t('proximamente.titulo')}</h2>
              <p>{t('proximamente.texto')}</p>
            </header>
            <div className="rejilla-proximos">
              {proximosVisibles.map((p) => (
                <TarjetaProxima key={p.slug} proximo={p} />
              ))}
            </div>
          </section>
        )}
      </div>
    </section>
  );
}
