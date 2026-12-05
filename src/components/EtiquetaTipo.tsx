import type { TipoProyecto } from '../data/tipos';
import { useIdioma } from '../i18n/Idioma';

/** El tipo de un proyecto (Juego, Herramienta…) como etiqueta pequeña. */
export function EtiquetaTipo({ tipo }: { tipo: TipoProyecto }) {
  const { t } = useIdioma();
  return <span className="etiqueta-tipo">{t(`tipo.${tipo}.uno`)}</span>;
}
