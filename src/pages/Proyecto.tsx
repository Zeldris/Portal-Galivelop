import { estiloAcento } from '../data/tonos';
import { ArrowLeft, ArrowRight, Download, ExternalLink, Lock, Mail, Sparkles } from 'lucide-react';
import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { useParams } from 'react-router-dom';
import { ErrorBoundary } from '../components/ErrorBoundary';
import type { Destino } from '../components/AnimacionFlujo';
import { AvisoError } from '../components/AvisoError';
import { Link } from '../components/Enlace';
import { Apartados } from '../components/Apartados';
import { EtiquetaColaboracion } from '../components/Colaboracion';
import { EstadoEtiqueta } from '../components/EstadoEtiqueta';
import { Icono } from '../components/Icono';
import { IconoMarca, type NombreIcono } from '../components/IconoMarca';
import { ListaRedes } from '../components/IconoRed';
import { Medios } from '../components/Medios';
import { Retrato } from '../components/Retrato';
import { Separador } from '../components/Separador';
import { buscarPersona } from '../data/equipo';
import {
  ANCHO_ESTADO,
  MEDIA_CUADRADA,
  PORTADA_ESTADO,
  SIZES_CABECERA,
  cuadradaDe,
  srcsetCabecera,
} from '../data/marca';
import { hayMuro, idPublicacion, publicacionesDe } from '../data/muro';
import type { Linea } from '../data/lineas';
import { progreso, proyectos, ruta, useFicha } from '../data/proyectos';
import type { EstadoHito, Proyecto as TipoProyecto } from '../data/tipos';
import { useIdioma } from '../i18n/Idioma';
import { anclaGuion } from '../utils/guion';
import { BloqueDiario } from './Diario';
import { NoEncontrado } from './NoEncontrado';
import { LectorInvita } from '../components/LectorInvita';

// La ficha se lee de arriba abajo en cinco grupos, como un caso de estudio: qué es y qué lo hace distinto
// (resumen), cómo se ve (galería), su mundo o su metodología (a fondo, los apartados propios), cómo está hecho y en
// qué punto está. Arriba, «De un vistazo» adelanta lo que más se busca: la fase, el avance y lo último.
type Grupo = 'resumen' | 'galeria' | 'afondo' | 'tecnica' | 'avance';
const NOVEDADES_VISIBLES = 3;
/** Publicaciones del muro que se adelantan en la ficha; el resto, en /muro. */
const PUBLICACIONES_EN_FICHA = 3;
/** Las animaciones paso a paso solo las lleva alguna ficha: van en su propio trozo, fuera del resto de la página. */
const AnimacionFlujo = lazy(() => import('../components/AnimacionFlujo'));

/** Marcadores del avance (recurso 26 de `docs/marca.md`): el mismo aro con visto, con «…» o vacío. */
const ICONO_HITO: Record<EstadoHito, NombreIcono> = {
  hecho: 'hito-hecho',
  curso: 'hito-curso',
  pendiente: 'hito-pendiente',
};

/** Iconos de los grupos de la ficha (recurso 25), en su título y en el índice. */
const ICONO_GRUPO: Record<Grupo, NombreIcono> = {
  resumen: 'resumen',
  galeria: 'galeria',
  afondo: 'a-fondo',
  tecnica: 'como-esta-hecho',
  avance: 'avance',
};

/** Grupos con contenido en este proyecto (los vacíos no se muestran). */
function gruposDe(p: TipoProyecto): Grupo[] {
  const hay: Record<Grupo, boolean> = {
    resumen: true,
    galeria:
      p.capturas.length + p.galeria.length + (p.videos?.length ?? 0) + (p.sonidos?.length ?? 0) > 0,
    afondo: p.apartados.length > 0,
    tecnica: p.ficha.length + p.aprendizajes.length + p.decisiones.length > 0,
    avance:
      p.hitos.length + p.novedades.length + p.equipo.length + publicacionesDe(p.slug).length > 0,
  };
  return (Object.keys(hay) as Grupo[]).filter((g) => hay[g]);
}

/** Barra fija con los grupos de la ficha; marca el que se está leyendo. */
function NavFicha({ grupos }: { grupos: { id: Grupo; titulo: string }[] }) {
  const { t } = useIdioma();
  const [activo, setActivo] = useState<Grupo>(grupos[0].id);
  const barra = useRef<HTMLElement>(null);
  // Las escuchas dependen de qué grupos hay, no del array (que es nuevo en cada render de la ficha).
  const ids = grupos.map((g) => g.id).join(' ');
  const titulos = grupos.map((g) => g.titulo).join('|');

  useEffect(() => {
    const lista = ids.split(' ') as Grupo[];
    let pendiente = 0;
    // Activo: el último grupo cuyo inicio ya ha pasado el primer tercio de la pantalla (al entrar con #galeria, el
    // grupo puede quedar algo más abajo de su scroll-margin si algo carga encima). Una medida por fotograma.
    const actualizar = () => {
      pendiente = 0;
      const limite = Math.max(160, window.innerHeight / 3);
      let elegido = lista[0];
      for (const id of lista) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= limite) elegido = id;
      }
      setActivo(elegido);
    };
    const programar = () => {
      if (!pendiente) pendiente = requestAnimationFrame(actualizar);
    };
    actualizar();
    window.addEventListener('scroll', programar, { passive: true });
    window.addEventListener('resize', programar);
    // Al entrar con ancla (#galeria), las imágenes que cargan después mueven los grupos sin ningún scroll.
    const cambios = new ResizeObserver(programar);
    cambios.observe(document.body);
    return () => {
      cancelAnimationFrame(pendiente);
      cambios.disconnect();
      window.removeEventListener('scroll', programar);
      window.removeEventListener('resize', programar);
    };
  }, [ids]);

  // En móvil la barra se desliza de lado: el grupo activo queda siempre a la vista.
  useEffect(() => {
    const caja = barra.current;
    const boton = caja?.querySelector<HTMLElement>('[aria-current="location"]');
    if (caja && boton) caja.scrollTo({ left: boton.offsetLeft - 16, behavior: 'smooth' });
  }, [activo]);

  // Si la barra no cabe, marca a qué lado quedan grupos ocultos (el CSS pone un degradado en ese borde).
  useEffect(() => {
    const caja = barra.current;
    if (!caja) return;
    let marco = 0;
    const medir = () => {
      marco = 0;
      const lados = [];
      if (caja.scrollLeft > 2) lados.push('izquierda');
      if (caja.scrollLeft + caja.clientWidth < caja.scrollWidth - 2) lados.push('derecha');
      const mas = lados.join(' ');
      if (caja.dataset.mas !== mas) caja.dataset.mas = mas;
    };
    // Una medida por fotograma, por muchos eventos de scroll que lleguen.
    const programar = () => {
      if (!marco) marco = requestAnimationFrame(medir);
    };
    medir();
    // Las fuentes web cambian el ancho de las pestañas al cargar.
    document.fonts?.ready.then(programar);
    caja.addEventListener('scroll', programar, { passive: true });
    window.addEventListener('resize', programar);
    return () => {
      cancelAnimationFrame(marco);
      caja.removeEventListener('scroll', programar);
      window.removeEventListener('resize', programar);
    };
  }, [titulos]);

  return (
    <nav className="nav-ficha" aria-label={t('proyecto.indice')} ref={barra}>
      {grupos.map((g) => (
        <a key={g.id} href={`#${g.id}`} aria-current={activo === g.id ? 'location' : undefined}>
          <IconoMarca nombre={ICONO_GRUPO[g.id]} />
          {g.titulo}
        </a>
      ))}
    </nav>
  );
}

export function Proyecto() {
  const { slug } = useParams();
  const ficha = useFicha(slug);
  const { t } = useIdioma();
  if (ficha.estado === 'no-existe') return <NoEncontrado />;
  if (ficha.estado === 'error') {
    return (
      <AvisoError
        titulo={t('ficha.error.titulo')}
        texto={t('ficha.error.texto')}
        boton={t('ficha.error.reintentar')}
        alPulsar={ficha.reintentar}
      />
    );
  }
  // Mientras llega la ficha entera: hueco sin texto (nada de «no encontrado» que parpadee).
  if (ficha.estado === 'cargando') return <div className="carga-pagina" aria-busy="true" />;
  return <FichaProyecto key={ficha.ficha.slug} p={ficha.ficha} />;
}

export function FichaProyecto({ p }: { p: TipoProyecto }) {
  const { t, tx, fecha } = useIdioma();
  const grupos = gruposDe(p);
  const [todasNovedades, setTodasNovedades] = useState(false);
  const [destino, setDestino] = useState<Destino | null>(null);
  const avance = progreso(p);
  const hechos = p.hitos.filter((h) => h.estado === 'hecho').length;
  const proximo =
    p.hitos.find((h) => h.estado === 'curso') ?? p.hitos.find((h) => h.estado === 'pendiente');
  const ultima = p.novedades[0];
  const deMuro = publicacionesDe(p.slug);
  const modoCabecera = p.cabecera ?? 'ilustracion';
  // Cabecera de color: la ilustración de la marca para el estado del proyecto (recurso 6), velada como una ilustración.
  const fondoEstado = modoCabecera === 'color' ? PORTADA_ESTADO[p.estado] : undefined;
  const indice = proyectos.findIndex((x) => x.slug === p.slug);
  const siguiente = proyectos.length > 1 ? proyectos[(indice + 1) % proyectos.length] : undefined;

  useEffect(() => {
    document.title = `${p.nombre} · Galivelop`;
    return () => {
      document.title = 'Galivelop';
    };
  }, [p.nombre]);

  /** «Ver las N novedades»: las despliega todas antes de bajar hasta ellas. */
  const verNovedades = () => setTodasNovedades(true);

  return (
    <article className="proyecto" style={estiloAcento(p.acento)}>
      <header
        data-guion="cabecera"
        className={`proyecto-cabecera cabecera-${modoCabecera}${fondoEstado ? ' cabecera-velada' : ''}`}
      >
        {modoCabecera === 'ilustracion' && (
          <picture>
            {p.portada.cuadrada && (
              <source media={MEDIA_CUADRADA} srcSet={ruta(cuadradaDe(p.portada.src))} />
            )}
            <img
              className="proyecto-fondo"
              src={ruta(p.portada.src)}
              srcSet={srcsetCabecera(p.portada.src, p.portada.ancho, ruta)}
              sizes={SIZES_CABECERA}
              alt=""
              fetchPriority="high"
            />
          </picture>
        )}
        {fondoEstado && (
          <img
            className="proyecto-fondo"
            src={ruta(fondoEstado)}
            srcSet={srcsetCabecera(fondoEstado, ANCHO_ESTADO, ruta)}
            sizes={SIZES_CABECERA}
            alt=""
            fetchPriority="high"
          />
        )}
        {modoCabecera === 'captura' && (
          <img
            className="proyecto-isobatas"
            src={ruta('/marca/isobatas.svg')}
            alt=""
            aria-hidden="true"
          />
        )}
        <div className="contenedor proyecto-cabecera-contenido">
          <div className="proyecto-cabecera-texto">
            <Link to="/#proyectos" className="volver">
              <ArrowLeft size={16} /> {t('proyecto.volver')}
            </Link>
            <p className="tarjeta-categoria">{tx(p.categoria)}</p>
            <h1>
              {p.icono && <img src={ruta(p.icono)} alt="" className="proyecto-icono" />}
              {p.nombre}
            </h1>
            <p className="proyecto-lema">{tx(p.lema)}</p>
            <div className="proyecto-meta">
              <EstadoEtiqueta estado={p.estado} />
              <EtiquetaColaboracion colaboracion={p.colaboracion} />
              <span className="proyecto-fase">{tx(p.fase)}</span>
            </div>
            <div className="lector-fila">
              <div className="proyecto-acciones">
                {p.descargas && (
                  <Link className="boton boton-primario" to={`/descargas#${p.slug}`}>
                    <Download size={16} /> {t('descargas.boton')}
                  </Link>
                )}
                {p.pagina && (
                  <Link className="boton boton-primario" to={p.pagina.ruta}>
                    {tx(p.pagina.etiqueta)}
                  </Link>
                )}
                {p.enlaces.length > 0 ? (
                  p.enlaces.map((e) => (
                    <a
                      key={e.url}
                      className="boton boton-primario"
                      href={e.url}
                      target="_blank"
                      rel="noreferrer"
                    >
                      {tx(e.etiqueta)} <ExternalLink size={16} />
                    </a>
                  ))
                ) : (
                  <span className="sin-enlace">
                    <Lock size={16} /> {t('proyecto.sinEnlace')}
                  </span>
                )}
                {p.contacto && (
                  <a className="boton boton-cristal" href={`mailto:${p.contacto}`}>
                    <Mail size={16} /> {t('proyecto.contactar')}
                  </a>
                )}
              </div>
              <LectorInvita />
            </div>
          </div>
          {modoCabecera === 'captura' && (
            <figure className="ventana" aria-hidden="true">
              <span className="ventana-barra">
                <i />
                <i />
                <i />
              </span>
              <img src={ruta(p.portada.src)} alt="" />
            </figure>
          )}
        </div>
      </header>

      <div className="contenedor proyecto-cuerpo">
        <section className="vistazo" data-guion="vistazo" aria-label={t('vistazo.titulo')}>
          <div className="vistazo-ahora">
            <p className="vistazo-etiqueta">{t('vistazo.ahora')}</p>
            <p className="vistazo-fase">{tx(p.fase)}</p>
            {p.hitos.length > 0 && (
              <div className="vistazo-avance">
                <span
                  className="barra"
                  role="progressbar"
                  aria-label={t('proyecto.avance')}
                  aria-valuenow={avance}
                  aria-valuemin={0}
                  aria-valuemax={100}
                >
                  <span style={{ width: `${avance}%` }} />
                </span>
                <strong>{avance} %</strong>
              </div>
            )}
            {p.hitos.length > 0 && (
              <p className="vistazo-nota">
                {t('vistazo.hitos', { hechos: hechos, total: p.hitos.length })}
              </p>
            )}
            {proximo && (
              <p className="vistazo-proximo">
                <span>{t('vistazo.siguiente')}</span>
                <strong>
                  {proximo.version && <span className="hito-version">{proximo.version}</span>}
                  {tx(proximo.nombre)}
                </strong>
              </p>
            )}
          </div>
          {ultima && (
            <div className="vistazo-novedad">
              <p className="vistazo-etiqueta">
                {t('vistazo.ultima')} · <time dateTime={ultima.fecha}>{fecha(ultima.fecha)}</time>
              </p>
              <p className="vistazo-texto">{tx(ultima.texto)}</p>
              {p.novedades.length > 1 && (
                <a href="#novedades" className="vistazo-mas" onClick={verNovedades}>
                  {t('novedades.todas', { n: p.novedades.length })}{' '}
                  <ArrowRight size={15} aria-hidden="true" />
                </a>
              )}
            </div>
          )}
          {p.cifras.length > 0 && (
            <ul className="cifras">
              {p.cifras.map((c) => (
                <li key={c.valor + tx(c.etiqueta)}>
                  <strong>{c.valor}</strong>
                  <span>{tx(c.etiqueta)}</span>
                </li>
              ))}
            </ul>
          )}
        </section>

        <NavFicha
          grupos={grupos.map((g) => ({
            id: g,
            titulo: g === 'galeria' ? t('sec.galeria') : t(`grupo.${g}`),
          }))}
        />

        <section id="resumen" className="grupo" aria-labelledby="titulo-resumen">
          <h2 id="titulo-resumen" className="grupo-titulo">
            <IconoMarca nombre={ICONO_GRUPO.resumen} />
            {t('grupo.resumen')}
          </h2>
          {p.descripcion.length > 0 && (
            <div id="descripcion" className="bloque">
              <div className="prosa">
                {p.descripcion.map((d, i) => (
                  <p key={i}>{tx(d)}</p>
                ))}
              </div>
              {p.lineas.length > 0 && (
                <p className="proyecto-lineas">
                  <span>{t('lineas.titulo')}:</span>
                  {p.lineas.map((l) => (
                    <Link key={l} to="/#lineas" className="chip-enlace">
                      {t(`linea.${l as Linea}.titulo`)}
                    </Link>
                  ))}
                </p>
              )}
            </div>
          )}
          {p.caracteristicas.length > 0 && (
            <div id="caracteristicas" className="bloque">
              <h3 className="bloque-titulo">{t('sec.caracteristicas')}</h3>
              <ul className="caracteristicas">
                {p.caracteristicas.map((c) => (
                  <li key={tx(c.titulo)} data-guion={anclaGuion('caracteristica', c.titulo.es)}>
                    <span className="caracteristica-icono">
                      <Icono nombre={c.icono} />
                    </span>
                    <h4>{tx(c.titulo)}</h4>
                    <p>{tx(c.texto)}</p>
                  </li>
                ))}
              </ul>
            </div>
          )}
          {p.pasos.length > 0 && (
            <div id="pasos" className="bloque">
              <h3 className="bloque-titulo">{t('sec.pasos')}</h3>
              <ol className="pasos-ficha">
                {p.pasos.map((paso, i) => (
                  <li key={tx(paso.titulo)} data-guion={`paso-${i + 1}`}>
                    <h4>{tx(paso.titulo)}</h4>
                    <p>{tx(paso.texto)}</p>
                    {paso.animacion && p.animaciones?.length ? (
                      <button
                        type="button"
                        className="boton-texto pasos-ver"
                        onClick={() => {
                          const { id, paso: n } = paso.animacion!;
                          setDestino((d) => ({ id, paso: n, n: (d?.n ?? 0) + 1 }));
                        }}
                      >
                        {t('flujo.ver')}
                      </button>
                    ) : null}
                  </li>
                ))}
              </ol>
            </div>
          )}
          {p.animaciones && p.animaciones.length > 0 && (
            <div id="flujo" className="bloque">
              <h3 className="bloque-titulo">{t('flujo.titulo')}</h3>
              <ErrorBoundary reserva={null}>
                <Suspense
                  fallback={
                    <p className="flujo-cargando" role="status">
                      {t('flujo.cargando')}
                    </p>
                  }
                >
                  <AnimacionFlujo animaciones={p.animaciones} destino={destino} />
                </Suspense>
              </ErrorBoundary>
            </div>
          )}
        </section>

        {grupos.includes('galeria') && (
          <section id="galeria" className="grupo" aria-labelledby="titulo-galeria">
            <h2 id="titulo-galeria" className="grupo-titulo">
              <IconoMarca nombre={ICONO_GRUPO.galeria} />
              {t('sec.galeria')}
            </h2>
            <Medios
              videos={p.videos}
              sonidos={p.sonidos}
              grupos={[
                { id: 'capturas', etiqueta: t('galeria.grupo.capturas'), imagenes: p.capturas },
                { id: 'arte', etiqueta: t('galeria.grupo.arte'), imagenes: p.galeria },
              ]}
            />
          </section>
        )}

        {grupos.includes('afondo') && (
          <section id="afondo" className="grupo" aria-labelledby="titulo-afondo">
            <h2 id="titulo-afondo" className="grupo-titulo">
              <IconoMarca nombre={ICONO_GRUPO.afondo} />
              {t('grupo.afondo')}
            </h2>
            <p className="grupo-texto">{t('afondo.texto')}</p>
            <Apartados apartados={p.apartados} />
          </section>
        )}

        {grupos.includes('tecnica') && (
          <section id="tecnica" className="grupo" aria-labelledby="titulo-tecnica">
            <h2 id="titulo-tecnica" className="grupo-titulo">
              <IconoMarca nombre={ICONO_GRUPO.tecnica} />
              {t('grupo.tecnica')}
            </h2>
            <div className="grupo-columnas">
              {p.ficha.length > 0 && (
                <div id="ficha" className="bloque">
                  <h3 className="bloque-titulo">{t('sec.ficha')}</h3>
                  <dl className="ficha">
                    {p.ficha.map((f) => (
                      <div key={tx(f.capa)}>
                        <dt>{tx(f.capa)}</dt>
                        <dd>
                          <ul className="chips">
                            {f.tecnologias.map((tec) => (
                              // La clave no depende del idioma activo: el castellano es estable al cambiarlo.
                              <li key={typeof tec === 'string' ? tec : tec.es}>
                                {typeof tec === 'string' ? tec : tx(tec)}
                              </li>
                            ))}
                          </ul>
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              )}
              {p.aprendizajes.length > 0 && (
                <div id="aprendizajes" className="bloque">
                  <h3 className="bloque-titulo">{t('sec.aprendizajes')}</h3>
                  <ul className="aprendizajes">
                    {p.aprendizajes.map((a, i) => (
                      <li key={tx(a)} data-guion={`aprendizaje-${i + 1}`}>
                        <Sparkles size={18} aria-hidden="true" />
                        <span>{tx(a)}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
            {p.decisiones.length > 0 && (
              <div id="decisiones" className="bloque">
                <h3 className="bloque-titulo">{t('sec.decisiones')}</h3>
                <ul className="decisiones">
                  {p.decisiones.map((d, i) => (
                    <li key={tx(d.titulo)} data-guion={`decision-${i + 1}`}>
                      <h4>{tx(d.titulo)}</h4>
                      <p>{tx(d.texto)}</p>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </section>
        )}

        {grupos.includes('avance') && (
          <>
            <Separador />
            <section id="avance" className="grupo" aria-labelledby="titulo-avance">
              <h2 id="titulo-avance" className="grupo-titulo">
                <IconoMarca nombre={ICONO_GRUPO.avance} />
                {t('grupo.avance')}
              </h2>
              <div className="grupo-columnas">
                {p.hitos.length > 0 && (
                  <div id="hitos" className="bloque">
                    <h3 className="bloque-titulo">
                      {t('sec.hitos')} <span className="bloque-extra">{avance} %</span>
                    </h3>
                    <ol className="hitos">
                      {p.hitos.map((h) => {
                        return (
                          <li
                            key={(h.version ?? '') + tx(h.nombre)}
                            className={`hito hito-${h.estado}`}
                            data-guion={anclaGuion('hito', h.version, h.nombre.es)}
                          >
                            <span className="hito-marca" aria-hidden="true">
                              <IconoMarca nombre={ICONO_HITO[h.estado]} />
                            </span>
                            <div>
                              <p className="hito-titulo">
                                {h.version && <span className="hito-version">{h.version}</span>}
                                {tx(h.nombre)}{' '}
                                <span className="hito-estado">{t(`hito.${h.estado}`)}</span>
                              </p>
                              {h.detalle && <p className="hito-detalle">{tx(h.detalle)}</p>}
                            </div>
                          </li>
                        );
                      })}
                    </ol>
                  </div>
                )}
                {p.novedades.length > 0 && (
                  <div id="novedades" className="bloque">
                    <h3 className="bloque-titulo">{t('sec.novedades')}</h3>
                    <ul className="novedades">
                      {(todasNovedades
                        ? p.novedades
                        : p.novedades.slice(0, NOVEDADES_VISIBLES)
                      ).map((n, i) => (
                        <li key={i}>
                          <time dateTime={n.fecha}>{fecha(n.fecha)}</time>
                          <p>{tx(n.texto)}</p>
                        </li>
                      ))}
                    </ul>
                    {p.novedades.length > NOVEDADES_VISIBLES && (
                      <button
                        type="button"
                        className="boton-texto"
                        aria-expanded={todasNovedades}
                        onClick={() => setTodasNovedades((v) => !v)}
                      >
                        {todasNovedades
                          ? t('novedades.menos')
                          : t('novedades.todas', { n: p.novedades.length })}
                      </button>
                    )}
                  </div>
                )}
                {deMuro.length > 0 && (
                  <div id="publicaciones" className="bloque">
                    <h3 className="bloque-titulo">{t('sec.publicaciones')}</h3>
                    <ul className="novedades publicaciones-ficha">
                      {deMuro.slice(0, PUBLICACIONES_EN_FICHA).map((x) => (
                        <li key={x.pieza}>
                          <time dateTime={x.fecha}>{fecha(x.fecha)}</time>
                          <div>
                            {hayMuro ? (
                              <Link
                                to={`/muro?proyecto=${p.slug}#${idPublicacion(x)}`}
                                className="publicacion-enlace"
                              >
                                {tx(x.titulo)}
                              </Link>
                            ) : (
                              <strong>{tx(x.titulo)}</strong>
                            )}
                            <p>{tx(x.texto)}</p>
                          </div>
                        </li>
                      ))}
                    </ul>
                    {hayMuro && deMuro.length > PUBLICACIONES_EN_FICHA && (
                      <Link to={`/muro?proyecto=${p.slug}`} className="vistazo-mas">
                        {t('muro.verTodas', { n: deMuro.length })}{' '}
                        <ArrowRight size={15} aria-hidden="true" />
                      </Link>
                    )}
                  </div>
                )}
              </div>
              {p.equipo.length > 0 && (
                <div id="equipo" className="bloque">
                  <h3 className="bloque-titulo">{t('sec.equipo')}</h3>
                  <ul className="equipo">
                    {p.equipo.map((m) => {
                      const persona = buscarPersona(m.nombre);
                      const perfil = persona?.perfil;
                      const contenido = (
                        <>
                          <Retrato
                            nombre={m.nombre}
                            foto={persona?.foto}
                            clase="equipo-retrato"
                            lado={52}
                            perezosa
                          />
                          <div>
                            <p className="equipo-nombre">{m.nombre}</p>
                            <p className="equipo-rol">{tx(m.rol)}</p>
                            {(perfil?.titular ?? perfil?.resumen) && (
                              <p className="equipo-resumen">
                                {tx(perfil.titular ?? perfil.resumen!)}
                              </p>
                            )}
                            {!!perfil?.destacadas?.length && (
                              <ul className="equipo-destacadas">
                                {perfil.destacadas.map((x) => (
                                  <li key={x}>{x}</li>
                                ))}
                              </ul>
                            )}
                          </div>
                        </>
                      );
                      return (
                        <li key={m.nombre}>
                          {persona ? (
                            <Link
                              to={`/equipo/${persona.id}`}
                              className="equipo-enlace"
                              title={t('equipo.ver')}
                            >
                              {contenido}
                            </Link>
                          ) : (
                            contenido
                          )}
                          {/* Fuera del enlace de la tarjeta: un enlace no puede ir dentro de otro. */}
                          {!!persona?.redes.length && (
                            <ListaRedes
                              redes={persona.redes}
                              nombre={persona.nombre}
                              clase="equipo-redes"
                              soloIcono
                            />
                          )}
                        </li>
                      );
                    })}
                  </ul>
                </div>
              )}
            </section>
          </>
        )}

        <BloqueDiario proyecto={p.slug} />

        <aside data-guion="participar" className={`participar participar-${p.colaboracion}`}>
          {/* Banda de la marca (recurso 29), solo con la colaboración abierta; el CSS muestra la del tema. */}
          {p.colaboracion === 'abierta' &&
            (['claro', 'oscuro'] as const).map((tema) => {
              const base =
                tema === 'claro' ? 'marca/banda-participar' : 'marca/banda-participar-oscura';
              return (
                <img
                  key={tema}
                  className={`participar-banda participar-banda-${tema}`}
                  src={ruta(`${base}.webp`)}
                  srcSet={`${ruta(`${base}-mini.webp`)} 800w, ${ruta(`${base}.webp`)} 1600w`}
                  sizes="(max-width: 1200px) 100vw, 1200px"
                  alt=""
                  width={1600}
                  height={400}
                  loading="lazy"
                />
              );
            })}
          <span className="participar-icono" aria-hidden="true">
            {p.colaboracion === 'abierta' ? <IconoMarca nombre="ramas" /> : <Lock />}
          </span>
          <div>
            <h2>{t(`participa.${p.colaboracion}.titulo`, { nombre: p.nombre })}</h2>
            <p>{t(`participa.${p.colaboracion}.texto`)}</p>
          </div>
          <Link
            className="boton boton-primario"
            to={
              p.colaboracion === 'abierta'
                ? `/participa/unirse?proyecto=${p.slug}`
                : '/participa/proponer'
            }
          >
            <Mail size={16} /> {t(`participa.${p.colaboracion}.boton`)}
          </Link>
        </aside>

        <footer className="proyecto-pie">
          <p>
            {t('proyecto.actualizado')} <time dateTime={p.actualizado}>{fecha(p.actualizado)}</time>
          </p>
          {siguiente && (
            <Link to={`/proyectos/${siguiente.slug}`} className="siguiente">
              {siguiente.nombre} <ArrowRight size={16} />
            </Link>
          )}
        </footer>
      </div>
    </article>
  );
}
