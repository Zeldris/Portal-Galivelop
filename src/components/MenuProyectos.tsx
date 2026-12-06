import { ChevronDown } from 'lucide-react';
import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { useLocation } from 'react-router-dom';
import { alClicSubmenu, esRaton } from '../utils/interaccion';
import { Link } from './Enlace';
import { agruparPorTipo, MENU_COMPACTO_DESDE } from '../data/porTipo';
import { proyectos, ruta } from '../data/proyectos';
import { useIdioma } from '../i18n/Idioma';
import { EstadoEtiqueta } from './EstadoEtiqueta';

/**
 * «Proyectos» con submenú: los proyectos agrupados por tipo en columnas (con muchos, sin miniaturas) y un enlace a la
 * página con todos. En escritorio se despliega al pasar el ratón o al pulsar; en el menú móvil va plegado y se abre
 * con su botón.
 */
const GRUPOS = agruparPorTipo(proyectos);
/** Con muchos proyectos, la entrada va compacta: solo el nombre y el estado, sin miniatura ni categoría. */
const COMPACTO = proyectos.length > MENU_COMPACTO_DESDE;

export function MenuProyectos({ alNavegar }: { alNavegar: () => void }) {
  const { t, tx } = useIdioma();
  const [abierto, setAbierto] = useState(false);
  const caja = useRef<HTMLDivElement>(null);
  const { pathname, hash } = useLocation();

  useEffect(() => setAbierto(false), [pathname, hash]);

  // Se cierra al pulsar fuera o con Escape.
  useEffect(() => {
    if (!abierto) return;
    const fuera = (e: MouseEvent) => {
      if (!caja.current?.contains(e.target as Node)) setAbierto(false);
    };
    const tecla = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      // Con el foco dentro del panel, al cerrarlo el foco vuelve al botón (si no, se perdería en un panel oculto).
      if (caja.current?.contains(document.activeElement)) {
        caja.current.querySelector<HTMLElement>('button.submenu-boton')?.focus();
      }
      setAbierto(false);
    };
    document.addEventListener('mousedown', fuera);
    document.addEventListener('keydown', tecla);
    return () => {
      document.removeEventListener('mousedown', fuera);
      document.removeEventListener('keydown', tecla);
    };
  }, [abierto]);

  const navegar = () => {
    setAbierto(false);
    alNavegar();
  };
  const puntero = useRef('');
  const actual = pathname.startsWith('/proyectos');

  return (
    <div
      ref={caja}
      className={`submenu${abierto ? ' abierto' : ''}`}
      onPointerEnter={(e) => esRaton(e.pointerType) && setAbierto(true)}
      onPointerLeave={(e) => esRaton(e.pointerType) && setAbierto(false)}
      // Tab fuera del menú lo cierra.
      onBlur={(e) => {
        if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget as Node))
          setAbierto(false);
      }}
    >
      <button
        type="button"
        className={`submenu-boton${actual ? ' actual' : ''}`}
        aria-expanded={abierto}
        aria-controls="submenu-proyectos"
        // El tipo de puntero sale del pointerdown: en algunos WebKit el click no es un PointerEvent. Sin pointerdown
        // (teclado), queda vacío y el clic alterna.
        onPointerDown={(e) => (puntero.current = e.pointerType)}
        onClick={() => {
          const tipo = puntero.current;
          puntero.current = '';
          setAbierto((a) => alClicSubmenu(a, tipo));
        }}
      >
        {t('nav.proyectos')} <ChevronDown size={15} aria-hidden="true" />
      </button>
      <div
        id="submenu-proyectos"
        className={`submenu-panel${COMPACTO ? ' compacto' : ''}`}
        style={{ '--columnas': GRUPOS.length } as CSSProperties}
      >
        <div className="submenu-grupos">
          {GRUPOS.map(({ tipo, items }) => (
            <div key={tipo} className="submenu-grupo">
              <p className="submenu-tipo" id={`submenu-tipo-${tipo}`}>
                {t(`tipo.${tipo}`)}
              </p>
              <ul aria-labelledby={`submenu-tipo-${tipo}`}>
                {items.map((p) => (
                  <li key={p.slug}>
                    <Link
                      to={`/proyectos/${p.slug}`}
                      onClick={navegar}
                      className="submenu-proyecto"
                      aria-current={
                        pathname.replace(/\/$/, '') === `/proyectos/${p.slug}` ? 'page' : undefined
                      }
                    >
                      {/* 56×40: la caja de la miniatura en submenu-proyectos.css (.submenu-proyecto img), no las medidas de la imagen. */}
                      {!COMPACTO && (
                        <img
                          src={ruta(p.portada.mini)}
                          width={56}
                          height={40}
                          alt=""
                          loading="lazy"
                          decoding="async"
                        />
                      )}
                      <span className="submenu-texto">
                        <strong>{p.nombre}</strong>
                        {!COMPACTO && <span>{tx(p.categoria)}</span>}
                      </span>
                      <EstadoEtiqueta estado={p.estado} />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <Link to="/proyectos" onClick={navegar} className="submenu-todos">
          {t('nav.proyectos.todos')}
        </Link>
      </div>
    </div>
  );
}
