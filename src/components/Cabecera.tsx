import { Download, Menu, Moon, Sun, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Link } from './Enlace';
import { IDIOMAS } from '../data/tipos';
import { useIdioma } from '../i18n/Idioma';
import { PRODUCTOS_WEB } from '../data/productosWeb';
import { Logo } from './Logo';
import { MenuProyectos } from './MenuProyectos';
import { useTema } from './Tema';

export function Cabecera() {
  const { t, idioma, cambiarIdioma } = useIdioma();
  const { tema, alternar } = useTema();
  const { pathname, hash } = useLocation();
  // Menú desplegable en móvil: se cierra al navegar.
  const [menuAbierto, setMenuAbierto] = useState(false);
  useEffect(() => setMenuAbierto(false), [pathname, hash]);
  const botonMenu = useRef<HTMLButtonElement>(null);
  // Escape cierra el menú móvil y devuelve el foco a su botón.
  useEffect(() => {
    if (!menuAbierto) return;
    const tecla = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      setMenuAbierto(false);
      botonMenu.current?.focus();
    };
    document.addEventListener('keydown', tecla);
    return () => document.removeEventListener('keydown', tecla);
  }, [menuAbierto]);

  return (
    <header className="cabecera">
      <a className="saltar" href="#contenido">
        {t('nav.saltar')}
      </a>
      <div className="contenedor cabecera-fila">
        <Link to="/" className="cabecera-logo" aria-label="Galivelop">
          <Logo />
        </Link>
        <nav
          id="menu-principal"
          className={`cabecera-nav${menuAbierto ? ' abierta' : ''}`}
          aria-label={t('nav.menu')}
        >
          {/* El taller, con su etiqueta (ADR 0002). Los productos son de cada miembro, no del taller (ADR 0004): van aparte,
              en gris, tras un filete y sin la etiqueta del taller; su índice es /productos. */}
          <div className="nav-grupo nav-taller" role="group" aria-labelledby="nav-taller-etiqueta">
            <span className="nav-etiqueta" id="nav-taller-etiqueta">
              {t('nav.taller')}
            </span>
            <MenuProyectos alNavegar={() => setMenuAbierto(false)} />
            <Link to="/novedades" onClick={() => setMenuAbierto(false)}>
              {t('sec.novedades')}
            </Link>
            <Link to="/equipo" onClick={() => setMenuAbierto(false)}>
              {t('nav.equipo')}
            </Link>
            <Link to="/#participa" onClick={() => setMenuAbierto(false)}>
              {t('nav.contacto')}
            </Link>
          </div>
          {/* Los productos viven en la web de empresa (galivelop.com): enlace externo. */}
          <a
            href={PRODUCTOS_WEB[idioma]}
            className="nav-productos"
            onClick={() => setMenuAbierto(false)}
          >
            {t('productos.titulo')}
          </a>
          <Link to="/diario" className="nav-diario" onClick={() => setMenuAbierto(false)}>
            {t('nav.diario')}
          </Link>
          {/* Descargas, lo único destacado de la cabecera: lo que ya se puede usar. «Líneas» y «Cómo trabajamos» le
              dejaron sitio (siguen en la portada y en el pie). */}
          <Link to="/descargas" className="nav-descargas" onClick={() => setMenuAbierto(false)}>
            <Download size={16} aria-hidden="true" />
            {t('descargas.titulo')}
          </Link>
        </nav>
        <div className="cabecera-ajustes">
          <div className="idiomas" role="group" aria-label={t('idioma.etiqueta')}>
            {IDIOMAS.map((i) => (
              <button
                key={i}
                type="button"
                lang={i}
                aria-pressed={idioma === i}
                onClick={() => cambiarIdioma(i)}
              >
                {i.toUpperCase()}
              </button>
            ))}
          </div>
          <button
            type="button"
            className="boton-icono"
            onClick={alternar}
            aria-label={tema === 'oscuro' ? t('tema.claro') : t('tema.oscuro')}
            title={tema === 'oscuro' ? t('tema.claro') : t('tema.oscuro')}
          >
            {tema === 'oscuro' ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          {/* En móvil, Descargas a la vista sin abrir el menú. */}
          <Link
            to="/descargas"
            className="boton-icono descargas-movil"
            aria-label={t('descargas.titulo')}
            title={t('descargas.titulo')}
            onClick={() => setMenuAbierto(false)}
          >
            <Download size={18} aria-hidden="true" />
          </Link>
          <button
            type="button"
            ref={botonMenu}
            className="boton-icono boton-menu"
            onClick={() => setMenuAbierto((a) => !a)}
            aria-expanded={menuAbierto}
            aria-controls="menu-principal"
            aria-label={t('nav.menu')}
          >
            {menuAbierto ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>
    </header>
  );
}
