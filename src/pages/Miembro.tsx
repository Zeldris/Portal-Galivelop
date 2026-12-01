import { ArrowLeft, ChevronDown, GraduationCap, Mail, MapPin } from 'lucide-react';
import { useEffect, useState, type ReactNode } from 'react';
import { useParams } from 'react-router-dom';
import { Link } from '../components/Enlace';
import { ListaRedes } from '../components/IconoRed';
import { Retrato } from '../components/Retrato';
import { TarjetaProducto } from '../components/TarjetaProducto';
import { IconoTecnologia } from '../components/IconoTecnologia';
import {
  agruparPorLugar,
  anosTrabajados,
  buscarPersonaPorId,
  iniciales,
  type Etapa,
  type Lugar,
  type Perfil,
  type Persona,
} from '../data/equipo';
import { productosDe } from '../data/productos';
import { buscarProyecto, ruta } from '../data/proyectos';
import { formatearMes, useIdioma } from '../i18n/Idioma';
import { BloqueDiario } from './Diario';
import { NoEncontrado } from './NoEncontrado';
import { LectorInvita } from '../components/LectorInvita';

const MOVIL = '(max-width: 640px)';
/** Empresas de la trayectoria que se ven en móvil antes de «Ver más». */
const LUGARES_MOVIL = 2;

/**
 * En móvil la trayectoria, la formación, los idiomas y las fortalezas van plegados tras «Ver más», para que el cierre
 * de la página no quede a diez pantallas. Las tecnologías no: van siempre desplegadas (petición del miembro, 2026-10-26).
 */
function useMovil(): boolean {
  const [movil, setMovil] = useState(
    () => typeof window !== 'undefined' && !!window.matchMedia?.(MOVIL).matches,
  );
  useEffect(() => {
    const mq = window.matchMedia?.(MOVIL);
    if (!mq) return;
    const cambio = () => setMovil(mq.matches);
    // Safari < 14 solo tiene addListener/removeListener.
    if (mq.addEventListener) {
      mq.addEventListener('change', cambio);
      return () => mq.removeEventListener('change', cambio);
    }
    mq.addListener(cambio);
    return () => mq.removeListener(cambio);
  }, []);
  return movil;
}

export function Miembro() {
  const { id } = useParams();
  const persona = buscarPersonaPorId(id);
  const { t } = useIdioma();

  useEffect(() => {
    if (!persona) return;
    document.title = `${persona.nombre} · ${t('equipo.titulo')} · Galivelop`;
    return () => {
      document.title = 'Galivelop';
    };
  }, [persona, t]);

  return persona ? <Ficha p={persona} /> : <NoEncontrado />;
}

function Ficha({ p }: { p: Persona }) {
  const { t, tx } = useIdioma();
  const movil = useMovil();
  const perfil = p.perfil;
  const nombre = p.nombre.split(' ')[0];
  const suyos = productosDe(p.id);

  return (
    <section className="seccion miembro-pagina">
      <div className="contenedor">
        <Link to="/equipo" className="volver miembro-volver">
          <ArrowLeft size={16} /> {t('equipo.volver')}
        </Link>

        <header className="miembro-cabecera" data-guion="cabecera">
          <Retrato nombre={p.nombre} foto={p.foto} clase="miembro-foto" lado={128} />
          <div>
            <p className="miembro-antetitulo">{t('equipo.titulo')}</p>
            <h1>{p.nombre}</h1>
            <p className="persona-rol">{tx(p.rol)}</p>
            {(perfil?.ubicacion || perfil?.resumen) && (
              <p className="miembro-datos">
                {perfil.ubicacion && (
                  <span>
                    <MapPin size={14} aria-hidden="true" /> {tx(perfil.ubicacion)}
                  </span>
                )}
                {perfil.resumen && <span>{tx(perfil.resumen)}</span>}
              </p>
            )}
            <Cifras p={p} />
            <LectorInvita suelta />
          </div>
        </header>

        <div className="miembro-rejilla">
          <div className="miembro-columna">
            <section className="miembro-caja" data-guion="sobre">
              <h2>{t('equipo.sobre', { nombre })}</h2>
              <p className="persona-bio">{tx(p.bio)}</p>
            </section>

            {p.proyectos.length > 0 && (
              <section className="miembro-caja" data-guion="proyectos">
                <h2>{t('equipo.enGalivelop')}</h2>
                <ul className="miembro-proyectos">
                  {p.proyectos.map((slug) => {
                    const proyecto = buscarProyecto(slug);
                    const papel = p.papeles?.[slug];
                    return proyecto ? (
                      <li key={slug} data-guion={`proyecto-${slug}`}>
                        <Link to={`/proyectos/${slug}`}>
                          <strong>
                            {proyecto.nombre}
                            {papel && (
                              <span className="miembro-papel"> · {t(`equipo.papel.${papel}`)}</span>
                            )}
                          </strong>
                          <span>{tx(proyecto.lema)}</span>
                        </Link>
                      </li>
                    ) : null;
                  })}
                </ul>
              </section>
            )}

            {!!perfil?.trayectoria?.length && (
              <section className="miembro-caja" data-guion="trayectoria">
                <h2>{t('equipo.trayectoria')}</h2>
                <Etapas etapas={perfil.trayectoria} visibles={movil ? LUGARES_MOVIL : undefined} />
              </section>
            )}

            {!!perfil?.formacion?.length && (
              <Pliegue titulo={t('equipo.formacion')} plegado={movil} guion="formacion">
                <Etapas etapas={perfil.formacion} />
              </Pliegue>
            )}
          </div>

          <aside className="miembro-columna">
            {!!perfil?.tecnologias?.length && (
              <section className="miembro-caja" data-guion="tecnologias">
                <h2>{t('equipo.tecnologias')}</h2>
                <Grupos grupos={perfil.tecnologias} />
              </section>
            )}

            {!!perfil?.idiomas?.length && (
              <Pliegue titulo={t('equipo.idiomas')} plegado={movil}>
                <ul className="perfil-idiomas">
                  {perfil.idiomas.map((i) => (
                    <li key={i.idioma.es}>
                      <strong>{tx(i.idioma)}</strong> {tx(i.nivel)}
                    </li>
                  ))}
                </ul>
              </Pliegue>
            )}

            {!!perfil?.fortalezas?.length && (
              <Pliegue titulo={t('equipo.fortalezas')} plegado={movil}>
                <ul className="perfil-fortalezas">
                  {perfil.fortalezas.map((f) => (
                    <li key={f.es}>{tx(f)}</li>
                  ))}
                </ul>
              </Pliegue>
            )}

            {p.redes.length > 0 && (
              <section className="miembro-caja">
                <h2>{t('equipo.contacto', { nombre })}</h2>
                <ListaRedes redes={p.redes} nombre={p.nombre} clase="persona-redes miembro-redes" />
              </section>
            )}
          </aside>
        </div>

        {/* Los productos que lleva, como responsable o colaborador (ADR 0004); sin ninguno, no hay sección. */}
        {suyos.length > 0 && (
          <section
            className="miembro-productos"
            aria-labelledby="miembro-productos-titulo"
            data-guion="productos"
          >
            <header>
              <h2 id="miembro-productos-titulo">{t('productos.titulo')}</h2>
              <p>{t('equipo.productos.texto', { nombre })}</p>
            </header>
            <div className="rejilla-productos">
              {suyos.map((x) => (
                <TarjetaProducto key={x.slug} producto={x} titulo="h3" sin={p.id} />
              ))}
            </div>
          </section>
        )}

        <BloqueDiario autor={p.id} />

        {p.colabora && (
          <aside className="miembro-colabora" data-guion="colabora">
            <div>
              <h2>{t('equipo.colabora.titulo')}</h2>
              <p>{tx(p.colabora.texto)}</p>
              <p className="miembro-colabora-nota">{t('equipo.colabora.nota')}</p>
            </div>
            <a
              className="boton boton-secundario"
              href={`mailto:${p.colabora.correo}?subject=${encodeURIComponent(t('equipo.colabora.asunto', { nombre: p.nombre }))}`}
            >
              <Mail size={16} /> {t('equipo.colabora.boton', { nombre })}
            </a>
          </aside>
        )}
      </div>
    </section>
  );
}

/** Una caja con título; en móvil, plegada (el título abre y cierra). `guion`: su `data-guion`, si el lector la lee. */
function Pliegue({
  titulo,
  plegado,
  guion,
  children,
}: {
  titulo: string;
  plegado: boolean;
  guion?: string;
  children: ReactNode;
}) {
  if (!plegado) {
    return (
      <section className="miembro-caja" data-guion={guion}>
        <h2>{titulo}</h2>
        {children}
      </section>
    );
  }
  return (
    <details className="miembro-caja miembro-pliegue" data-guion={guion}>
      <summary>
        <h2>{titulo}</h2>
        <ChevronDown size={18} aria-hidden="true" />
      </summary>
      {children}
    </details>
  );
}

function Grupos({ grupos }: { grupos: NonNullable<Perfil['tecnologias']> }) {
  const { tx } = useIdioma();
  return (
    <dl className="perfil-tecnologias">
      {grupos.map((g) => (
        <div key={g.grupo.es}>
          <dt>{tx(g.grupo)}</dt>
          <dd>
            <ul>
              {g.lista.map((x) => (
                <li key={x}>
                  <IconoTecnologia nombre={x} />
                  {x}
                </li>
              ))}
            </ul>
          </dd>
        </div>
      ))}
    </dl>
  );
}

/** Unas cifras de un vistazo, sacadas de los datos: las que no son cero. */
function Cifras({ p }: { p: Persona }) {
  const { t } = useIdioma();
  const trayectoria = p.perfil?.trayectoria ?? [];
  const cifras = [
    { n: anosTrabajados(trayectoria), clave: 'equipo.cifra.anos' as const },
    {
      n: new Set(trayectoria.flatMap((e) => (e.lugar ? [e.lugar] : []))).size,
      clave: 'equipo.cifra.empresas' as const,
    },
    {
      n: new Set(trayectoria.flatMap((e) => e.clientes ?? [])).size,
      clave: 'equipo.cifra.clientes' as const,
    },
    { n: p.proyectos.length, clave: 'equipo.cifra.proyectos' as const },
  ].filter((c) => c.n > 0);
  if (!cifras.length) return null;
  return (
    <ul className="miembro-cifras">
      {cifras.map((c) => (
        <li key={c.clave}>
          <strong>{c.n}</strong> {t(c.clave, { n: c.n })}
        </li>
      ))}
    </ul>
  );
}

/** Trayectoria o formación por empresa o centro; con `visibles`, el resto queda tras «Ver {n} más». */
function Etapas({ etapas, visibles }: { etapas: Etapa[]; visibles?: number }) {
  const lugares = agruparPorLugar(etapas);
  const corte = visibles !== undefined && lugares.length > visibles + 1 ? visibles : lugares.length;
  const { t } = useIdioma();
  const resto = lugares.slice(corte);
  return (
    <>
      <ListaLugares lugares={lugares.slice(0, corte)} />
      {resto.length > 0 && (
        <details className="miembro-mas">
          <summary>
            {t('equipo.verMas', { n: resto.length })} <ChevronDown size={16} aria-hidden="true" />
          </summary>
          <ListaLugares lugares={resto} />
        </details>
      )}
    </>
  );
}

function ListaLugares({ lugares }: { lugares: Lugar[] }) {
  const { t, tx, idioma } = useIdioma();
  return (
    <ol className="perfil-lugares">
      {lugares.map((l, i) => (
        <li
          key={`${l.lugar ?? ''}-${l.etapas[0].desde}-${i}`}
          className={l.etapas.some((e) => !e.hasta) ? 'perfil-lugar-actual' : undefined}
        >
          {l.logo ? (
            <img
              src={ruta(l.logo)}
              alt=""
              className="perfil-logo"
              width={44}
              height={44}
              loading="lazy"
            />
          ) : (
            <span className="perfil-logo" aria-hidden="true">
              {l.lugar ? iniciales(l.lugar) : <GraduationCap size={20} />}
            </span>
          )}
          <div>
            {/* Sin lugar (una titulación sin centro), el título de su única etapa hace de encabezado. */}
            <h3>
              {l.lugar ?? tx(l.etapas[0].titulo)}
              {l.negocio.length > 0 && (
                <span className="perfil-negocio">{l.negocio.join('/')}</span>
              )}
            </h3>
            {l.clientes.length > 0 && (
              <p className="perfil-clientes">
                <span>{t('equipo.clientes')}</span> {l.clientes.join(' · ')}
              </p>
            )}
            <ol
              className={
                l.etapas.length > 1 ? 'perfil-etapas perfil-etapas-varias' : 'perfil-etapas'
              }
            >
              {l.etapas.map((e, j) => (
                <li key={`${e.desde}-${j}`} className={e.hasta ? undefined : 'perfil-etapa-actual'}>
                  {l.lugar && <strong>{tx(e.titulo)}</strong>}
                  <span className="perfil-fechas">
                    {formatearMes(e.desde, idioma)} –{' '}
                    {e.hasta ? formatearMes(e.hasta, idioma) : t('equipo.actualidad')}
                  </span>
                  {e.descripcion && <p>{tx(e.descripcion)}</p>}
                </li>
              ))}
            </ol>
          </div>
        </li>
      ))}
    </ol>
  );
}
