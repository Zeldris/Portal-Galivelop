import { useId, useState, type KeyboardEvent } from 'react';
import { ruta } from '../data/proyectos';
import type { Sonido, Texto, Video } from '../data/tipos';
import { useIdioma } from '../i18n/Idioma';
import { alSonarMedio, reloj } from '../utils/medios';
import { Galeria, type GrupoGaleria } from './Galeria';
import { PortadaYouTube } from './PortadaYouTube';

type Clase = 'imagenes' | 'videos' | 'sonidos';

/** Título, duración, fecha y aviso de idioma de un vídeo o audio; debajo, su descripción. */
function Datos({ medio }: { medio: Video | Sonido }) {
  const { idioma, t, tx, fecha } = useIdioma();
  return (
    <>
      <h3 className="medios-titulo">{tx(medio.titulo)}</h3>
      <p className="medios-dato">
        <span>{reloj(medio.duracion)}</span>
        <time dateTime={medio.fecha}>{fecha(medio.fecha)}</time>
        {medio.idioma && medio.idioma !== idioma && (
          <span>{t(`medios.idioma.${medio.idioma}`)}</span>
        )}
      </p>
      <p className="medios-descripcion">{tx(medio.descripcion)}</p>
    </>
  );
}

function Creditos({ texto }: { texto?: Texto }) {
  const { t, tx } = useIdioma();
  if (!texto) return null;
  return (
    <p className="medios-creditos">
      {t('medios.creditos')} {tx(texto)}
    </p>
  );
}

function ListaVideos({ videos }: { videos: Video[] }) {
  const { tx } = useIdioma();
  return (
    <ul className="medios-videos">
      {videos.map((v) => (
        <li key={v.id}>
          {v.youtube ? (
            <PortadaYouTube
              url={v.youtube}
              portada={v.portada}
              titulo={tx(v.titulo)}
              duracion={v.duracion}
            />
          ) : (
            // Nada se descarga hasta que se pulsa; nunca arranca solo ni en bucle.
            <video
              controls
              preload="none"
              playsInline
              poster={ruta(v.portada.src)}
              src={ruta(v.src!)}
              width={v.portada.ancho}
              height={v.portada.alto}
              aria-label={tx(v.titulo)}
              onPlay={(e) => alSonarMedio(e.currentTarget)}
            />
          )}
          <Datos medio={v} />
          <Creditos texto={v.creditos} />
        </li>
      ))}
    </ul>
  );
}

function ListaSonidos({ sonidos }: { sonidos: Sonido[] }) {
  const { t, tx } = useIdioma();
  return (
    <ul className="medios-sonidos">
      {sonidos.map((s) => (
        <li key={s.id}>
          <Datos medio={s} />
          <audio
            controls
            preload="none"
            src={ruta(s.src)}
            aria-label={tx(s.titulo)}
            onPlay={(e) => alSonarMedio(e.currentTarget)}
          />
          {s.transcripcion && (
            <details className="medios-transcripcion">
              <summary>{t('medios.transcripcion')}</summary>
              <p lang={s.idioma}>{s.transcripcion}</p>
            </details>
          )}
          <Creditos texto={s.creditos} />
        </li>
      ))}
    </ul>
  );
}

/**
 * La galería de una ficha: imágenes, vídeos y sonido. Con dos clases o más, una pestaña por cada una que tenga
 * contenido; con una sola, sin pestañas. Solo se monta el panel activo: al cambiar de pestaña se para lo que suene
 * (el navegador pausa lo que sale del documento) y el carrusel deja de rotar.
 */
export function Medios({
  grupos,
  videos = [],
  sonidos = [],
}: {
  grupos: GrupoGaleria[];
  videos?: Video[];
  sonidos?: Sonido[];
}) {
  const { t } = useIdioma();
  const base = useId();
  const totales: Record<Clase, number> = {
    imagenes: grupos.reduce((n, g) => n + g.imagenes.length, 0),
    videos: videos.length,
    sonidos: sonidos.length,
  };
  const clases = (Object.keys(totales) as Clase[]).filter((c) => totales[c] > 0);
  const [elegida, setElegida] = useState<Clase | null>(null);
  const activa = elegida && clases.includes(elegida) ? elegida : clases[0];
  if (!activa) return null;

  const panel =
    activa === 'imagenes' ? (
      <Galeria grupos={grupos} />
    ) : activa === 'videos' ? (
      <ListaVideos videos={videos} />
    ) : (
      <ListaSonidos sonidos={sonidos} />
    );
  if (clases.length === 1) return panel;

  const teclado = (e: KeyboardEvent<HTMLDivElement>) => {
    const i = clases.indexOf(activa);
    const destinos: Record<string, number> = {
      ArrowLeft: (i - 1 + clases.length) % clases.length,
      ArrowRight: (i + 1) % clases.length,
      Home: 0,
      End: clases.length - 1,
    };
    const n = destinos[e.key];
    if (n === undefined) return;
    e.preventDefault();
    setElegida(clases[n]);
    e.currentTarget.querySelectorAll<HTMLButtonElement>('[role="tab"]')[n]?.focus();
  };

  return (
    <div className="medios">
      <div
        className="medios-pestanas"
        role="tablist"
        aria-label={t('medios.pestanas')}
        onKeyDown={teclado}
      >
        {clases.map((c) => (
          <button
            key={c}
            type="button"
            role="tab"
            id={`${base}-${c}`}
            className="galeria-grupo medios-pestana"
            aria-selected={c === activa}
            aria-controls={c === activa ? `${base}-panel` : undefined}
            tabIndex={c === activa ? 0 : -1}
            onClick={() => setElegida(c)}
          >
            {t(`medios.${c}`)}
            <span className="galeria-grupo-total">{totales[c]}</span>
          </button>
        ))}
      </div>
      <div role="tabpanel" id={`${base}-panel`} aria-labelledby={`${base}-${activa}`} tabIndex={0}>
        {panel}
      </div>
    </div>
  );
}
