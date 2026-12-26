import { Play } from 'lucide-react';
import { ruta } from '../data/proyectos';
import { useIdioma } from '../i18n/Idioma';
import { reloj } from '../utils/medios';

/**
 * La portada de un vídeo de YouTube, servida desde el portal, como enlace que lo abre allí. Nunca el reproductor
 * incrustado: la política de privacidad dice que no se carga nada de otros sitios.
 */
export function PortadaYouTube({
  url,
  portada,
  titulo,
  duracion,
}: {
  url: string;
  portada: { src: string; ancho: number; alto: number };
  titulo: string;
  duracion: number;
}) {
  const { t } = useIdioma();
  return (
    <a
      className="portada-youtube"
      href={url}
      target="_blank"
      rel="noreferrer"
      aria-label={`${titulo} (${reloj(duracion)}). ${t('medios.youtube')}`}
    >
      <img
        src={ruta(portada.src)}
        alt=""
        width={portada.ancho}
        height={portada.alto}
        loading="lazy"
      />
      <span className="portada-youtube-icono" aria-hidden="true">
        <Play size={22} />
      </span>
      <span className="portada-youtube-aviso">{t('medios.youtube')}</span>
    </a>
  );
}
