import { ArrowRight } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Link } from '../components/Enlace';
import {
  entradas,
  minutosLectura,
  rutaMini,
  SIZES_BLOQUE,
  SIZES_TARJETA,
  srcsetTarjeta,
  tipoDe,
  type EntradaDiario,
} from '../data/diario';
import {
  ENTRADAS_POR_TANDA,
  MIN_ENTRADAS_FILTROS,
  SIN_FILTRO,
  anioReciente as anioMasReciente,
  claveFiltro,
  TIPOS_ENTRADA,
  agruparPorMes,
  delDiario,
  filtrar,
  leerFiltro,
  proyectosConEntradas,
  type FiltroDiario,
} from '../data/diario-indice';
import { buscarPersonaPorId } from '../data/equipo';
import { buscarProyecto } from '../data/proyectos';
import { useIdioma } from '../i18n/Idioma';
import { mesCompleto } from '../i18n/meses';

/** Tarjeta de una entrada en el índice: miniatura de la portada (si la tiene; la de la primera tarjeta no es lazy, es la que se ve al abrir), datos, título y bajada. */
export function TarjetaEntrada({
  e,
  primera = false,
  Titulo = 'h2',
  sizes = SIZES_TARJETA,
}: {
  e: EntradaDiario;
  primera?: boolean;
  /** `sizes` de la miniatura según la rejilla donde se pinte: el índice o el bloque «Del diario». */
  sizes?: string;
  /** Nivel del título según dónde se pinte: bajo un encabezado de mes o de bloque, h3. */
  Titulo?: 'h2' | 'h3';
}) {
  const { t, tx, idioma, fecha } = useIdioma();
  const autor = buscarPersonaPorId(e.autor);
  return (
    <article className="diario-tarjeta" data-guion={`entrada-${e.slug}`}>
      {e.portada && (
        <img
          className="diario-miniatura"
          src={rutaMini(e.portada.src)}
          srcSet={srcsetTarjeta(e.portada)}
          sizes={sizes}
          alt={tx(e.portada.alt)}
          loading={primera ? undefined : 'lazy'}
          decoding="async"
        />
      )}
      <p className="diario-datos">
        <time dateTime={e.fecha}>{fecha(e.fecha)}</time>
        <span className="diario-tipo">{t(`diario.tipo.${tipoDe(e)}`)}</span>
        {autor && (
          <span>
            {t('diario.escribe')}: <Link to={`/equipo/${autor.id}`}>{autor.nombre}</Link>
          </span>
        )}
        <span>
          {t('diario.lectura')}: {t('diario.lecturaMin', { min: minutosLectura(e, idioma) })}
        </span>
      </p>
      <Titulo>
        <Link to={`/diario/${e.slug}`}>{tx(e.titulo)}</Link>
      </Titulo>
      <p>{tx(e.bajada)}</p>
      <Link to={`/diario/${e.slug}`} className="enlace-flecha">
        {t('diario.leer')} <ArrowRight size={14} />
      </Link>
    </article>
  );
}

/** Cuántas entradas se muestran tras un «Ver más»: una tanda más, sin pasar del total. */
export const siguienteTanda = (visibles: number, total: number): number =>
  Math.min(total, visibles + ENTRADAS_POR_TANDA);

/** Bloque «Del diario» de una ficha de proyecto o un perfil de autor: sus 3 entradas más recientes. Sin ninguna, no se pinta. */
export function BloqueDiario(
  por: { proyecto: string; autor?: undefined } | { autor: string; proyecto?: undefined },
) {
  const { t } = useIdioma();
  const { proyecto, autor } = por;
  const { recientes } = delDiario(entradas, por);
  if (recientes.length === 0) return null;
  const nombre = proyecto ? buscarProyecto(proyecto)?.nombre : undefined;
  const id = `del-diario-${proyecto ?? autor}`;
  return (
    <section className="diario-bloque" data-guion="del-diario" aria-labelledby={id}>
      <h2 id={id}>{t('diario.delDiario')}</h2>
      <ul className="diario-indice">
        {recientes.map((e) => (
          <li key={e.slug}>
            <TarjetaEntrada e={e} Titulo="h3" sizes={SIZES_BLOQUE} />
          </li>
        ))}
      </ul>
      <Link to={proyecto ? `/diario?proyecto=${proyecto}` : '/diario'} className="enlace-flecha">
        {nombre ? t('diario.delDiario.proyecto', { nombre }) : t('diario.delDiario.todas')}{' '}
        <ArrowRight size={14} />
      </Link>
    </section>
  );
}

/**
 * Lista del índice con sus filtros (`?tipo=&proyecto=`), encabezados por mes, años anteriores plegados y «Ver más».
 * `lista` y `visiblesIniciales` existen para probarla con más entradas de las que hay.
 */
export function IndiceDiario(props: { lista?: EntradaDiario[]; visiblesIniciales?: number }) {
  const [params] = useSearchParams();
  const lista = props.lista ?? entradas;
  // Con otro filtro en la dirección (Atrás, un enlace), la lista empieza de nuevo: `visibles` no se arrastra.
  const clave = claveFiltro(leerFiltro(params.get('tipo'), params.get('proyecto'), lista));
  return <IndiceInterno key={clave} {...props} lista={lista} />;
}

function IndiceInterno({
  lista = entradas,
  visiblesIniciales = ENTRADAS_POR_TANDA,
}: {
  lista?: EntradaDiario[];
  visiblesIniciales?: number;
}) {
  const { t, idioma } = useIdioma();
  const [params, setParams] = useSearchParams();
  const [visibles, setVisibles] = useState(visiblesIniciales);
  const enfocarEn = useRef<number | null>(null);

  const conFiltros = lista.length >= MIN_ENTRADAS_FILTROS;
  // El filtro de la dirección se aplica siempre (el enlace «Todas las entradas de…» lo usa con pocas entradas);
  // por debajo del mínimo solo se ocultan los chips.
  const filtro: FiltroDiario = leerFiltro(params.get('tipo'), params.get('proyecto'), lista);
  const filtrada = filtro.tipo !== SIN_FILTRO.tipo || filtro.proyecto !== SIN_FILTRO.proyecto;
  const coinciden = filtrar(lista, filtro);
  const mostradas = coinciden.slice(0, visibles);
  const anioReciente = anioMasReciente(coinciden);

  // Tras «Ver más», el foco pasa al título de la primera entrada nueva: quien navega con teclado sigue donde estaba.
  useEffect(() => {
    if (enfocarEn.current === null) return;
    const enlace = document.querySelector<HTMLElement>(
      `[data-posicion="${enfocarEn.current}"] h3 a`,
    );
    // Si la entrada nueva cae en un año plegado, se abre su <details> antes: en uno cerrado el foco no llega.
    const plegado = enlace?.closest('details');
    if (plegado) plegado.open = true;
    enlace?.focus();
    enfocarEn.current = null;
  }, [visibles]);

  const cambiar = (clave: 'tipo' | 'proyecto', valor: string) => {
    const siguiente = new URLSearchParams(params);
    if (valor === 'todo' || valor === 'todos') siguiente.delete(clave);
    else siguiente.set(clave, valor);
    setParams(siguiente, { replace: true });
    setVisibles(ENTRADAS_POR_TANDA);
  };

  const chip = (clave: 'tipo' | 'proyecto', valor: string, activo: boolean, texto: string) => (
    <button
      key={valor}
      type="button"
      className="diario-chip"
      aria-pressed={activo}
      onClick={() => cambiar(clave, valor)}
    >
      {texto}
    </button>
  );

  const meses = agruparPorMes(mostradas);
  let posicion = 0;
  const pintarMes = (g: (typeof meses)[number]) => (
    <div key={g.clave}>
      <h2 className="diario-mes">{mesCompleto(g.anio, g.mes, idioma)}</h2>
      <ul className="diario-indice">
        {g.entradas.map((e) => {
          const n = posicion++;
          return (
            <li key={e.slug} data-posicion={n}>
              <TarjetaEntrada e={e} primera={n === 0} Titulo="h3" />
            </li>
          );
        })}
      </ul>
    </div>
  );
  // Por año: el de la entrada más reciente, abierto; los anteriores, plegados.
  const anios: { anio: string; meses: typeof meses }[] = [];
  for (const g of meses) {
    const anio = String(g.anio);
    const ultimo = anios[anios.length - 1];
    if (ultimo?.anio === anio) ultimo.meses.push(g);
    else anios.push({ anio, meses: [g] });
  }

  return (
    <>
      {conFiltros && (
        <div className="diario-filtros" role="group" aria-label={t('diario.filtros.aria')}>
          <div>
            <p className="diario-etiqueta">{t('diario.filtros.tipo')}</p>
            <div className="diario-chips">
              {chip('tipo', 'todo', filtro.tipo === 'todo', t('diario.filtros.todo'))}
              {TIPOS_ENTRADA.map((x) => chip('tipo', x, filtro.tipo === x, t(`diario.tipo.${x}`)))}
            </div>
          </div>
          <div>
            <p className="diario-etiqueta">{t('diario.filtros.proyecto')}</p>
            <div className="diario-chips">
              {chip('proyecto', 'todos', filtro.proyecto === 'todos', t('diario.filtros.todos'))}
              {proyectosConEntradas(lista).map((slug) =>
                chip(
                  'proyecto',
                  slug,
                  filtro.proyecto === slug,
                  buscarProyecto(slug)?.nombre ?? slug,
                ),
              )}
            </div>
          </div>
        </div>
      )}
      {!conFiltros && filtrada && (
        <p className="diario-contador diario-etiqueta" role="status">
          {t('diario.contador', { n: coinciden.length })}{' '}
          <button
            type="button"
            className="boton boton-secundario"
            onClick={() => {
              setParams(new URLSearchParams(), { replace: true });
              setVisibles(ENTRADAS_POR_TANDA);
            }}
          >
            {t('diario.quitarFiltros')}
          </button>
        </p>
      )}
      {conFiltros && (
        <p className="diario-contador diario-etiqueta" aria-live="polite" role="status">
          {mostradas.length < coinciden.length
            ? t('diario.contadorParcial', { n: mostradas.length, total: coinciden.length })
            : t('diario.contador', { n: coinciden.length })}
        </p>
      )}
      {coinciden.length === 0 ? (
        <div className="diario-sin-resultados">
          <p>{t('diario.sinResultados')}</p>
          <button
            type="button"
            className="boton boton-secundario"
            onClick={() => {
              setParams(new URLSearchParams(), { replace: true });
              setVisibles(ENTRADAS_POR_TANDA);
            }}
          >
            {t('diario.quitarFiltros')}
          </button>
        </div>
      ) : (
        anios.map(({ anio, meses: delAnio }) =>
          anio === anioReciente ? (
            delAnio.map(pintarMes)
          ) : (
            <details key={anio} className="diario-anio">
              <summary>
                {t('diario.anio', {
                  anio,
                  n: delAnio.reduce((suma, g) => suma + g.entradas.length, 0),
                })}
              </summary>
              {delAnio.map(pintarMes)}
            </details>
          ),
        )
      )}
      {mostradas.length < coinciden.length && (
        <div className="diario-mas">
          <button
            type="button"
            className="boton boton-secundario"
            onClick={() => {
              enfocarEn.current = mostradas.length;
              setVisibles(siguienteTanda(visibles, coinciden.length));
            }}
          >
            {t('diario.verMas')}
          </button>
        </div>
      )}
    </>
  );
}

/** Índice del diario del taller, `/diario`: de la más nueva a la más vieja, por meses y con filtros desde 10 entradas. */
export function Diario() {
  const { t } = useIdioma();

  useEffect(() => {
    document.title = `${t('diario.titulo')} · Galivelop`;
    return () => {
      document.title = 'Galivelop';
    };
  }, [t]);

  return (
    <section className="seccion diario-pagina">
      <div className="contenedor">
        <nav className="migas" aria-label={t('productos.migas')}>
          <ol>
            <li>
              <Link to="/">{t('diario.inicio')}</Link>
            </li>
            <li aria-current="page">{t('diario.titulo')}</li>
          </ol>
        </nav>
        <header className="seccion-cabecera" data-guion="cabecera">
          <div>
            <h1>{t('diario.titulo')}</h1>
            <p>{t('diario.intro')}</p>
          </div>
        </header>
        {entradas.length === 0 ? <p>{t('diario.vacio')}</p> : <IndiceDiario />}
      </div>
    </section>
  );
}
