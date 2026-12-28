import { ArrowDown, ArrowRight, Check, Lock, Mail } from 'lucide-react';
import { useEffect, useState, type ComponentType, type CSSProperties } from 'react';
import { Link } from '../components/Enlace';
import { FiltroBotones } from '../components/FiltroBotones';
import { IconoDiscord } from '../components/IconoDiscord';
import { IconoGitHub } from '../components/IconoGitHub';
import { IconoMarca, iconoMarca } from '../components/IconoMarca';
import { IconoRed } from '../components/IconoRed';
import { PortadaYouTube } from '../components/PortadaYouTube';
import { MarcaGV } from '../components/Logo';
import { Pliegue } from '../components/Pliegue';
import { Separador } from '../components/Separador';
import { TarjetaProxima } from '../components/TarjetaProxima';
import { TarjetaProyecto } from '../components/TarjetaProyecto';
import { PRESENTACION } from '../data/canal';
import { LINEAS, type Linea } from '../data/lineas';
import { MARCA } from '../data/marca';
import { FICHAS_VISIBLES, PROXIMOS_VISIBLES, tiposPresentes } from '../data/porTipo';
import { entradas } from '../data/diario';
import { productos } from '../data/productos';
import { proximos } from '../data/proximamente';
import { proyectos, ruta } from '../data/proyectos';
import type { EstadoProyecto, TipoProyecto } from '../data/tipos';
import { useIdioma } from '../i18n/Idioma';
import { LectorInvita } from '../components/LectorInvita';

/** Con pocos proyectos se ven todos de un vistazo y los filtros sobran. */
const FILTRAR_DESDE = 5;
/** Iconos de lucide y propios de la marca (`iconoMarca`) en el mismo hueco. */
type Icono = ComponentType<{ 'aria-hidden'?: 'true' }>;

const ICONO_LINEA: Record<Linea, Icono> = {
  'ia-local': iconoMarca('codigo'),
  mundos: iconoMarca('mundos'),
  informacion: iconoMarca('documento-check'),
  producto: iconoMarca('papel-ventana'),
  metodo: iconoMarca('compas'),
};
const PRINCIPIOS: [Icono, 'valor1' | 'valor2' | 'valor3' | 'valor4'][] = [
  [iconoMarca('candado'), 'valor1'],
  [iconoMarca('mira'), 'valor2'],
  [iconoMarca('historial'), 'valor3'],
  [iconoMarca('ramas-unidas'), 'valor4'],
];

/** «A, B y C» en el idioma de la página; sin Intl.ListFormat (navegadores viejos), con comas. */
function listar(nombres: string[], idioma: string) {
  return typeof Intl.ListFormat === 'function'
    ? new Intl.ListFormat(idioma, { type: 'conjunction' }).format(nombres)
    : nombres.join(', ');
}

export function Inicio() {
  const { t, tx, idioma } = useIdioma();
  const ultimaEntrada = entradas[0];
  const presentacion = PRESENTACION[idioma];
  const [filtro, setFiltro] = useState<TipoProyecto | 'todos'>('todos');

  const conContacto = proyectos.filter((p) => p.contacto);
  const privados = proyectos.filter((p) => p.colaboracion === 'privada');
  // Con «Todos», las primeras fichas a la vista y el resto en un `details` (el lector lo abre: nada va `hidden`);
  // con un tipo elegido, todas las de ese tipo.
  const delTipo = proyectos.filter((p) => filtro === 'todos' || p.tipo === filtro);
  const visibles = filtro === 'todos' ? delTipo.slice(0, FICHAS_VISIBLES) : delTipo;
  const restantes = filtro === 'todos' ? delTipo.slice(FICHAS_VISIBLES) : [];
  const proximosDelTipo = proximos.filter((p) => filtro === 'todos' || p.tipo === filtro);
  const proximosVisibles = proximosDelTipo.slice(0, PROXIMOS_VISIBLES);
  const proximosRestantes = proximosDelTipo.slice(PROXIMOS_VISIBLES);
  const cuenta = (e: EstadoProyecto) => proyectos.filter((p) => p.estado === e).length;
  // El collage de la portada tiene tres piezas por las que pasan todos los proyectos: cada pocos segundos las imágenes
  // avanzan una posición con un fundido (quieto si el sistema pide menos movimiento o la pestaña no se ve). Cada pieza
  // enseña la imagen de presentación del proyecto o, si no tiene, su portada.
  const [giro, setGiro] = useState(0);
  const total = proyectos.length;
  useEffect(() => {
    if (total <= 3 || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = window.setInterval(() => {
      if (!document.hidden) setGiro((g) => (g + 1) % total);
    }, 5000);
    return () => window.clearInterval(id);
  }, [total]);
  // Mismo título que la página estática (los pares «: » de la frase pasan a «, »).
  useEffect(() => {
    document.title = `Galivelop · ${t('hero.antetitulo').replace(':', ',')}`;
  }, [t]);
  const piezas = [0, 1, 2].map((i) => proyectos[(giro + i) % total]).filter(Boolean);

  return (
    <>
      <section className="hero" data-guion="cabecera">
        <img className="hero-fondo" src={ruta('/marca/isobatas.svg')} alt="" aria-hidden="true" />
        <div className="contenedor hero-rejilla">
          <div className="hero-texto">
            <p className="antetitulo">{t('hero.antetitulo')}</p>
            <h1>
              {t('hero.titulo1')} <span className="destacado">{t('hero.titulo2')}</span>
            </h1>
            <p className="hero-parrafo">{t('hero.texto')}</p>
            <div className="lector-fila">
              <div className="hero-botones">
                <a href="#proyectos" className="boton boton-primario">
                  {t('hero.cta.taller')} <ArrowDown size={18} />
                </a>
                <Link to="/novedades" className="boton boton-secundario">
                  {t('hero.cta.novedades')} <ArrowRight size={16} />
                </Link>
              </div>
              <LectorInvita />
            </div>
            <dl className="hero-resumen">
              <div>
                <dt>{t('hero.resumen.proyectos')}</dt>
                <dd>{proyectos.length}</dd>
              </div>
              <div>
                <dt>{t('hero.resumen.publicados')}</dt>
                <dd>{cuenta('publicado')}</dd>
              </div>
              <div>
                <dt>{t('hero.resumen.desarrollo')}</dt>
                <dd>{cuenta('desarrollo') + cuenta('diseno')}</dd>
              </div>
            </dl>
          </div>
          <div className="hero-collage" aria-hidden="true">
            {piezas.map((activo, i) => (
              <div
                key={i}
                className={`collage-pieza collage-${i}`}
                style={{ borderColor: activo.acento }}
              >
                {proyectos.map((p) => (
                  <img
                    key={p.slug}
                    src={ruta((p.presentacion ?? p.portada).mini)}
                    alt=""
                    className={p === activo ? 'activa' : undefined}
                    loading={p === activo ? undefined : 'lazy'}
                  />
                ))}
                <span key={activo.slug}>{activo.nombre}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sin `data-guion`: la lectura de la página no tiene audio para este bloque. */}
      <section className="presentacion" aria-labelledby="presentacion-titulo">
        <div className="contenedor presentacion-fila">
          <PortadaYouTube
            url={presentacion.youtube}
            portada={presentacion.portada}
            titulo={t('presentacion.titulo')}
            duracion={presentacion.duracion}
          />
          <div>
            <h2 id="presentacion-titulo">{t('presentacion.titulo')}</h2>
            <p>{t('presentacion.texto')}</p>
            {presentacion.idioma !== idioma && (
              <p className="medios-dato">{t(`medios.idioma.${presentacion.idioma}`)}</p>
            )}
          </div>
        </div>
      </section>

      <section id="proyectos" className="seccion seccion-taller">
        <div className="contenedor">
          <header className="seccion-cabecera">
            <div>
              <p className="antetitulo antetitulo-taller">{t('inicio.taller.antetitulo')}</p>
              <h2>{t('proyectos.titulo')}</h2>
              <p className="seccion-nota">{t('inicio.taller.texto')}</p>
              <p>{t('proyectos.texto')}</p>
            </div>
            {proyectos.length >= FILTRAR_DESDE && (
              <FiltroBotones
                etiqueta={t('proyectos.filtroTipo')}
                valor={filtro}
                alElegir={setFiltro}
                opciones={[
                  { valor: 'todos', texto: t('filtro.todos'), cuenta: proyectos.length },
                  ...tiposPresentes(proyectos).map((tipo) => ({
                    valor: tipo,
                    texto: t(`tipo.${tipo}`),
                    cuenta: proyectos.filter((p) => p.tipo === tipo).length,
                  })),
                ]}
              />
            )}
          </header>
          <div className="rejilla-proyectos">
            {visibles.map((p) => (
              <TarjetaProyecto key={p.slug} proyecto={p} />
            ))}
          </div>
          {restantes.length > 0 && (
            <Pliegue
              resumen={
                restantes.length === 1
                  ? t('proyectos.restante')
                  : t('proyectos.restantes', { n: restantes.length })
              }
            >
              <div className="rejilla-proyectos">
                {restantes.map((p) => (
                  <TarjetaProyecto key={p.slug} proyecto={p} />
                ))}
              </div>
            </Pliegue>
          )}
          <p className="proyectos-ver-todos">
            <Link to="/proyectos" className="enlace-flecha">
              {t('proyectos.verTodos')} <ArrowRight size={14} />
            </Link>
          </p>
          {proximosDelTipo.length > 0 && (
            <>
              <Separador />
              <section
                className="proximamente"
                data-guion="proximamente"
                aria-labelledby="proximamente-titulo"
              >
                <header>
                  <h3 id="proximamente-titulo">{t('proximamente.titulo')}</h3>
                  <p>{t('proximamente.texto')}</p>
                </header>
                <div className="rejilla-proximos">
                  {proximosVisibles.map((p) => (
                    <TarjetaProxima key={p.slug} proximo={p} />
                  ))}
                </div>
                {proximosRestantes.length > 0 && (
                  <Pliegue
                    resumen={
                      proximosRestantes.length === 1
                        ? t('proximamente.restante')
                        : t('proximamente.restantes', { n: proximosRestantes.length })
                    }
                  >
                    <div className="rejilla-proximos">
                      {proximosRestantes.map((p) => (
                        <TarjetaProxima key={p.slug} proximo={p} />
                      ))}
                    </div>
                  </Pliegue>
                )}
              </section>
            </>
          )}
        </div>
      </section>

      <section id="lineas" className="seccion seccion-alterna">
        <div className="contenedor">
          <header className="seccion-cabecera">
            <div>
              <h2>{t('lineas.titulo')}</h2>
              <p>{t('lineas.texto')}</p>
            </div>
          </header>
          <ul className="lineas" style={{ '--lineas': LINEAS.length } as CSSProperties}>
            {LINEAS.map((l) => {
              const IconoLinea = ICONO_LINEA[l];
              const suyos = proyectos.filter((p) => p.lineas.includes(l));
              return (
                <li key={l} data-guion={`linea-${l}`}>
                  <IconoLinea aria-hidden="true" />
                  <h3>{t(`linea.${l}.titulo`)}</h3>
                  <p>{t(`linea.${l}.texto`)}</p>
                  <ul className="lineas-proyectos">
                    {suyos.map((p) => (
                      <li key={p.slug}>
                        <Link to={`/proyectos/${p.slug}`}>{p.nombre}</Link>
                      </li>
                    ))}
                  </ul>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section id="sobre" className="seccion">
        <div className="contenedor sobre-rejilla">
          <div>
            <h2>{t('sobre.titulo')}</h2>
            <p>{t('sobre.texto1')}</p>
            <p>{t('sobre.texto2')}</p>
            <p>
              {t('sobre.texto3')} <Link to="/equipo">{t('sobre.verEquipo')} →</Link>
            </p>
            <p className="sobre-nombre">
              {/* Sello del taller (recurso 5), como firma junto al nombre. */}
              <img
                className="sobre-sello"
                src={ruta('marca/sello.webp')}
                alt=""
                width={144}
                height={144}
                loading="lazy"
              />
              <span className="sobre-marca" aria-hidden="true">
                <b>Gali</b>cia + De<b>velop</b>
              </span>
              {t('sobre.nombre')}
            </p>
          </div>
          <ol className="valores">
            {PRINCIPIOS.map(([IconoPrincipio, v]) => (
              <li key={v} data-guion={`principio-${v}`}>
                <IconoPrincipio aria-hidden="true" />
                <h3>{t(`${v}.titulo`)}</h3>
                <p>{t(`${v}.texto`)}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="participa" className="seccion seccion-alterna">
        <div className="contenedor contacto">
          <MarcaGV tamano={56} />
          <h2>{t('contacto.titulo')}</h2>
          <p>{t('contacto.texto')}</p>
          <ul className="vias">
            <li data-guion="via-unirse">
              <Link to="/participa/unirse" className="via">
                <IconoMarca nombre="ramas" />
                <h3>{t('via1.titulo')}</h3>
                <p>{t('via1.texto')}</p>
                <span className="via-ir">
                  {t('form.ir')} <ArrowRight size={16} />
                </span>
              </Link>
            </li>
            <li data-guion="via-proponer">
              <Link to="/participa/proponer" className="via">
                <IconoMarca nombre="bombilla" />
                <h3>{t('via2.titulo')}</h3>
                <p>{t('via2.texto')}</p>
                <span className="via-ir">
                  {t('form.ir')} <ArrowRight size={16} />
                </span>
              </Link>
            </li>
            <li data-guion="via-aprender">
              <Link to="/participa/unirse?modo=aprender" className="via">
                <IconoMarca nombre="terminal" />
                <h3>{t('via3.titulo')}</h3>
                <p>{t('via3.texto')}</p>
                <span className="via-ir">
                  {t('form.ir')} <ArrowRight size={16} />
                </span>
              </Link>
            </li>
          </ul>
          <aside className="proyecto-propio" data-guion="proyecto-propio">
            <span className="proyecto-propio-icono" aria-hidden="true">
              <IconoMarca nombre="implantacion" />
            </span>
            <div>
              <h3>{t('proyectoPropio.titulo')}</h3>
              <p>{t('proyectoPropio.texto')}</p>
            </div>
            <Link to="/equipo" className="boton boton-secundario">
              {t('proyectoPropio.boton')} <ArrowRight size={16} />
            </Link>
          </aside>
          <Separador />
          <div className="participa-guia" data-guion="como-funciona">
            <div>
              <h3>{t('paraquien.titulo')}</h3>
              <ul className="lista-check">
                {(['paraquien.1', 'paraquien.2', 'paraquien.3', 'paraquien.4'] as const).map(
                  (k) => (
                    <li key={k}>
                      <Check size={18} aria-hidden="true" /> {t(k)}
                    </li>
                  ),
                )}
              </ul>
            </div>
            <div>
              <h3>{t('pasos.titulo')}</h3>
              <ol className="pasos">
                {(['paso.1', 'paso.2', 'paso.3', 'paso.4'] as const).map((k) => (
                  <li key={k}>{t(k)}</li>
                ))}
              </ol>
            </div>
          </div>
          <a
            className="discord"
            data-guion="discord"
            href={MARCA.discord}
            target="_blank"
            rel="noreferrer"
          >
            <span className="discord-icono">
              <IconoDiscord tamano={28} />
            </span>
            <span className="discord-texto">
              <strong>{t('discord.titulo')}</strong>
              <span>{t('discord.texto')}</span>
            </span>
            <span className="boton boton-discord">{t('discord.boton')}</span>
          </a>
          {privados.length > 0 && (
            <p className="nota-privado">
              <Lock size={16} aria-hidden="true" />{' '}
              {privados.length === 1
                ? t('participa.privado', { nombre: privados[0].nombre })
                : t('participa.privados', {
                    nombres: listar(
                      privados.map((p) => p.nombre),
                      idioma,
                    ),
                  })}
            </p>
          )}
          <p className="contacto-otros">
            <span>{t('contacto.otros')}</span>
            <a href={`mailto:${MARCA.correo}`}>
              <Mail size={15} /> {MARCA.correo}
            </a>
            <span className="contacto-sep" aria-hidden="true">
              ·
            </span>
            <a href={MARCA.discord} target="_blank" rel="noreferrer">
              <IconoDiscord tamano={15} /> Discord
            </a>
            <span className="contacto-sep" aria-hidden="true">
              ·
            </span>
            <a href={MARCA.github} target="_blank" rel="noreferrer">
              <IconoGitHub tamano={15} /> GitHub
            </a>
            <span className="contacto-sep" aria-hidden="true">
              ·
            </span>
            <a href={MARCA.youtube} target="_blank" rel="noreferrer">
              <IconoRed red="youtube" tamano={15} /> YouTube
            </a>
          </p>
          {conContacto.length > 0 && (
            <div className="contacto-proyectos">
              <h3>{t('contacto.porProyecto')}</h3>
              <ul>
                {conContacto.map((p) => (
                  <li key={p.slug}>
                    <span>{p.nombre}</span>
                    <a href={`mailto:${p.contacto}`}>{p.contacto}</a>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </section>

      {productos.length > 0 && (
        <section className="banda-productos" data-guion="productos">
          <div className="contenedor banda-productos-fila">
            <div>
              <h2>{t('productos.banda.titulo')}</h2>
              <p>{t('productos.banda.texto')}</p>
            </div>
            <ul className="banda-productos-nombres">
              {productos.map((p) => (
                <li key={p.slug}>{p.alias ?? p.nombre}</li>
              ))}
            </ul>
            <Link to="/productos" className="enlace-flecha">
              {t('productos.banda.ver')} <ArrowRight size={14} />
            </Link>
          </div>
        </section>
      )}

      {ultimaEntrada && (
        <section className="banda-diario" data-guion="diario">
          <div className="contenedor banda-diario-fila">
            <div>
              <p className="banda-diario-etiqueta">{t('diario.titulo')}</p>
              <h2>{t('diario.banda.titulo')}</h2>
              <p>
                {t('diario.banda.texto')}{' '}
                <Link to={`/diario/${ultimaEntrada.slug}`}>{tx(ultimaEntrada.titulo)}</Link>
              </p>
              <p className="banda-diario-bajada">{tx(ultimaEntrada.bajada)}</p>
            </div>
            <Link to="/diario" className="enlace-flecha">
              {t('diario.banda.ver')} <ArrowRight size={14} />
            </Link>
          </div>
        </section>
      )}
    </>
  );
}
