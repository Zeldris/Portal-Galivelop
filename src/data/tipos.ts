// Modelo de datos de un proyecto. Cada proyecto vive en src/data/proyectos/<slug>.json
// y sus imágenes en public/proyectos/<slug>/. Ver docs/desarrollo.md, «Añadir o actualizar un proyecto».

export const IDIOMAS = ['es', 'gl', 'en'] as const;
export type Idioma = (typeof IDIOMAS)[number];

/** Texto en los tres idiomas del portal. */
export type Texto = Record<Idioma, string>;

export type EstadoProyecto = 'publicado' | 'desarrollo' | 'diseno';

/**
 * Tipo de un proyecto: una sola categoría por proyecto, para agrupar y filtrar las listas (portada, menú, /proyectos).
 * El orden de la lista es el orden en que salen los grupos. Los nombres visibles viven en src/i18n/textos.ts
 * (`tipo.<tipo>` en plural y `tipo.<tipo>.uno` en singular).
 */
export const TIPOS = ['juego', 'aplicacion', 'servicio', 'herramienta', 'componente'] as const;
export type TipoProyecto = (typeof TIPOS)[number];

/** Con más proyectos que estos, el menú de proyectos va sin miniaturas (entrada compacta). */
export const MENU_COMPACTO_DESDE = 8;

/** Los tipos que tienen al menos un elemento, en el orden de `TIPOS`. */
export function tiposPresentes(lista: { tipo: TipoProyecto }[]): TipoProyecto[] {
  return TIPOS.filter((t) => lista.some((x) => x.tipo === t));
}

/** La lista agrupada por tipo, en el orden de `TIPOS` y sin los grupos vacíos; dentro de cada grupo, el orden de entrada. */
export function agruparPorTipo<T extends { tipo: TipoProyecto }>(
  lista: T[],
): { tipo: TipoProyecto; items: T[] }[] {
  return tiposPresentes(lista).map((tipo) => ({
    tipo,
    items: lista.filter((x) => x.tipo === tipo),
  }));
}

export type EstadoHito = 'hecho' | 'curso' | 'pendiente';

export interface Imagen {
  /** Ruta relativa a public/, p. ej. "proyectos/tarkor/portada.webp". */
  src: string;
  /** Versión reducida para miniaturas y tarjetas. */
  mini: string;
  ancho: number;
  alto: number;
  alt: Texto;
  /**
   * Hay `<nombre>-cuadrada.webp` (el centro, 540 × 540; `node scripts/miniatura-webp.mjs --cuadrada <portada.webp>`):
   * en la cabecera de la ficha la eligen los teléfonos (`MEDIA_CUADRADA`), que solo ven ese trozo y bajan la mitad.
   */
  cuadrada?: boolean;
}

/** Vídeo de una ficha: servido desde el portal (`src`) o en YouTube (`youtube`), uno de los dos. */
export interface Video {
  id: string;
  titulo: Texto;
  /** Qué se ve y qué se oye: es el texto alternativo del vídeo, siempre visible debajo. */
  descripcion: Texto;
  /** AAAA-MM-DD, la de publicación. */
  fecha: string;
  /** Segundos. */
  duracion: number;
  /** WebP en public/. */
  portada: { src: string; ancho: number; alto: number };
  /** MP4 (H.264 + AAC, faststart) en public/proyectos/<slug>/videos/. */
  src?: string;
  /** https://youtu.be/<id> */
  youtube?: string;
  /** Idioma del texto en pantalla o de la voz, si lo hay: se avisa cuando no es el de la página. */
  idioma?: Idioma;
  creditos?: Texto;
  /** De qué pieza sale, `<repo>:<ruta>`; lo lee `recoger.py` (gw-portal) para no volver a proponerla. */
  origen?: string;
}

/** Audio de una ficha: música, voces o efectos. */
export interface Sonido {
  id: string;
  titulo: Texto;
  descripcion: Texto;
  fecha: string;
  duracion: number;
  /** MP3 en public/proyectos/<slug>/sonidos/. */
  src: string;
  /** Lo que se dice, si hay voz, en su idioma original. */
  transcripcion?: string;
  idioma?: Idioma;
  creditos?: Texto;
  /** De qué pieza sale, `<repo>:<ruta>`; lo lee `recoger.py` (gw-portal) para no volver a proponerla. */
  origen?: string;
}

export interface Enlace {
  tipo: 'web' | 'descarga' | 'otro';
  url: string;
  etiqueta: Texto;
}

export type SistemaDescarga = 'linux' | 'windows' | 'mac';

/** Un instalador de un proyecto, para un sistema y en un formato. */
export interface Descarga {
  sistema: SistemaDescarga;
  /** Formato del archivo (appimage, deb, exe, dmg…), en minúsculas. */
  formato: string;
  /** Enlace fijo al archivo de la release: `https://github.com/Zeldris/<repo>/releases/download/v<version>/<archivo>`. */
  url: string;
  /** Aviso honesto sobre este archivo (p. ej. que no está firmado), opcional. */
  nota?: Texto;
}

/** Instaladores de un proyecto en una versión concreta (enlace fijo, nunca `releases/latest`). Ver «Descargas» en docs/desarrollo.md. */
export interface Descargas {
  /** Versión de la release, sin la «v» (p. ej. "1.0.5"). */
  version: string;
  /** URL del `SHA256SUMS` de esa misma release. */
  sumas: string;
  archivos: Descarga[];
}

export interface Proyecto {
  slug: string;
  nombre: string;
  /** Orden de alta: el siguiente número libre. En el portal sale primero el mayor (el último añadido). */
  orden: number;
  estado: EstadoProyecto;
  /** Categoría por tipo, una por proyecto (juego, aplicación, servicio, herramienta o componente). */
  tipo: TipoProyecto;
  /** Color de acento propio del proyecto (hex). */
  acento: string;
  /** Icono o logo del proyecto (ruta en public/), opcional. */
  icono?: string;
  /**
   * Cómo se usa la portada en la cabecera de la ficha: "ilustracion" (por defecto) la pone de fondo;
   * "captura" (capturas de una web o app) la enmarca en una ventana sobre un fondo de color;
   * "color" deja solo el fondo de color y las imágenes van en la galería de debajo.
   */
  cabecera?: 'ilustracion' | 'captura' | 'color';
  /**
   * "abierta": se puede colaborar en el proyecto. "privada": no se colabora en su desarrollo,
   * pero se aceptan propuestas e interesados.
   */
  colaboracion: 'abierta' | 'privada';
  /** Correo de contacto propio del proyecto, opcional. */
  contacto?: string;
  /** Fecha de la última actualización de la ficha (AAAA-MM-DD). */
  actualizado: string;
  categoria: Texto;
  lema: Texto;
  resumen: Texto;
  /** Opcional: título y descripción cortos para buscadores (título ≤ 60 y descripción ≤ 160 en la página;
   *  si faltan, se usan el lema y el resumen). */
  seo?: { titulo?: Texto; descripcion?: Texto };
  /** Etapa actual en una frase corta (p. ej. "Alpha · hito 0.2 en curso"). */
  fase: Texto;
  /** Un nombre propio (React, Python) va tal cual; lo que se traduce, en los tres idiomas. */
  etiquetas: (string | Texto)[];
  portada: Imagen;
  /**
   * Imagen de presentación del proyecto (la de redes, apaisada 1.9:1), opcional: la usa el collage de la portada
   * de la web en vez de la portada cuando esta es una captura o un diagrama.
   */
  presentacion?: Imagen;
  /**
   * Texto alternativo de la vista previa en redes cuando sale de una og-fuente con composición propia (recurso 24),
   * opcional: sin él, el de `presentacion` o el de la portada.
   */
  ogAlt?: Texto;
  enlaces: Enlace[];
  /** Página propia del proyecto dentro del portal, opcional (hoy, el catálogo de Model Atlas): `ruta` empieza por `/`. */
  pagina?: { ruta: string; etiqueta: Texto };
  /** Instaladores descargables, opcional: con ellos el proyecto sale en `/descargas` y su ficha lleva «Descargar». */
  descargas?: Descargas;
  galeria: Imagen[];
  /** Capturas reales del producto (la interfaz del juego, de la web…), en su propia sección. */
  capturas: Imagen[];
  /** Vídeos de la galería (src/components/Medios.tsx). */
  videos?: Video[];
  /** Música, voces o efectos de la galería. */
  sonidos?: Sonido[];
  /** Párrafos de «El proyecto»: el reto, el enfoque y dónde está hoy. */
  descripcion: Texto[];
  /** Líneas de trabajo del taller a las que pertenece (ids de src/data/lineas.ts). */
  lineas: string[];
  /** «Lo que estamos aprendiendo»: retos técnicos o de producto que el proyecto nos obliga a resolver. */
  aprendizajes: Texto[];
  caracteristicas: { icono: string; titulo: Texto; texto: Texto }[];
  /** «Cómo funciona»: pasos del uso principal (un turno, un análisis…). */
  pasos: { titulo: Texto; texto: Texto; animacion?: { id: string; paso: number } }[];
  /**
   * Animaciones paso a paso de «Cómo funciona» (una pestaña cada una). La geometría vive en
   * src/components/animaciones/<id>.ts; aquí, los títulos, la narración de cada paso y los
   * rótulos del dibujo por id. `pasos[].animacion` abre una pestaña en un paso (1 = el primero).
   */
  animaciones?: Animacion[];
  /**
   * Apartados propios del proyecto (el mundo de un juego, la metodología de una herramienta…).
   * Se muestran como mosaico en «A fondo»; cada uno se abre en una hoja con su lista de elementos.
   */
  apartados: Apartado[];
  /** Ficha técnica por capas; una tecnología es un nombre propio (cadena) o un texto traducible. */
  ficha: { capa: Texto; tecnologias: (string | Texto)[] }[];
  hitos: { version?: string; nombre: Texto; estado: EstadoHito; detalle?: Texto }[];
  novedades: { fecha: string; texto: Texto }[];
  cifras: { valor: string; etiqueta: Texto }[];
  decisiones: { titulo: Texto; texto: Texto }[];
  equipo: { nombre: string; rol: Texto }[];
}

export interface Animacion {
  id: string;
  titulo: Texto;
  pasos: { titulo: Texto; narracion: Texto }[];
  /** Rótulos traducibles del dibujo; los nombres técnicos (main, push, check…) no van aquí. */
  etiquetas: Record<string, Texto>;
}

export interface Apartado {
  id: string;
  titulo: Texto;
  intro?: Texto;
  /** `valor`: dato corto e igual en todos los idiomas (p. ej. «26 %» o «0.4»). */
  /** `detalle`: puntos que se despliegan con «Ver el detalle» (p. ej. los cambios de una versión). */
  items: { nombre: Texto; valor?: string; texto: Texto; imagen?: Imagen; detalle?: Texto[] }[];
  /** Galería propia del apartado, por grupos con pestañas (p. ej. «Arte del mundo»). No rota sola. */
  grupos?: { id: string; etiqueta: Texto; imagenes: Imagen[] }[];
}

/** Imagen de una publicación del muro: puede tener otra versión por idioma (p. ej. una tarjeta con texto en inglés). */
export interface ImagenPublicacion extends Imagen {
  /** Versión para un idioma; el que no la tenga usa `src`/`mini` (la versión en castellano). */
  porIdioma?: Partial<Record<Idioma, { src: string; mini: string }>>;
}

/**
 * Publicación del muro. Cada una vive en src/data/muro/<proyecto>/<pieza>.json y sus imágenes en
 * public/proyectos/<proyecto>/muro/<pieza>/. Sale del `web.md` de una pieza de `docs/media/` (antes `docs/difusion/`) del proyecto
 * marcada como lista; ver docs/desarrollo.md, «El muro».
 */
export interface Publicacion {
  /** Slug del proyecto (el de src/data/proyectos/<slug>.json). */
  proyecto: string;
  /** Carpeta de la pieza dentro de docs/media/ (antes docs/difusion/) del proyecto, con «/» cambiada por «-». Igual al nombre del archivo. */
  pieza: string;
  fecha: string;
  titulo: Texto;
  /** Entradilla: una o dos frases. */
  texto: Texto;
  /** Párrafos que siguen a la entradilla, opcionales. */
  cuerpo?: Texto[];
  imagenes?: ImagenPublicacion[];
}
