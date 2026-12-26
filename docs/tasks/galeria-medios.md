# Galería con vídeos y sonido, y el canal de YouTube

Decidido por la persona el 2026-12-26 («seguimos tus recomendaciones»). Rama `claude/galeria-medios`, desde `main`
(a915334f), aparte de las URLs traducidas (`claude/urls-traducidas`). **A `main`, solo con su confirmación.**

## Qué se decidió

1. La galería de cada ficha pasa a tener pestañas **Imágenes, Vídeos y Sonido**. Solo sale la que tiene contenido, y
   con una sola no hay pestañas: las fichas de hoy se ven igual.
2. Los vídeos cortos se sirven desde el portal. Los largos van a YouTube: aquí, su portada con un enlace que lo abre
   allí. **Nunca el reproductor de YouTube incrustado**: la política de privacidad dice que no se carga nada de otros sitios.
3. El vídeo de presentación del canal, en el inicio; el canal, junto a las demás redes.
4. `galivelop-music-generator` y `galivelop-video-generator` entran en «próximamente». `galivelop-anime-generator`
   espera al visto bueno de la persona a su faro.
5. `gw-portal` busca también vídeos y audios aprobados en cada pasada.
6. Más adelante: entradas de diario «Cómo se hizo» y, con unas diez piezas, una página propia para verlas y oírlas.

## Datos

En `src/data/tipos.ts`; los dos campos de la ficha son opcionales (`videos?: Video[]`, `sonidos?: Sonido[]`).

```ts
/** Vídeo de una ficha: servido desde el portal (`src`) o en YouTube (`youtube`), uno de los dos. */
export interface Video {
  id: string;
  titulo: Texto;
  /** Qué se ve y qué se oye: es el texto alternativo del vídeo, siempre visible debajo. */
  descripcion: Texto;
  fecha: string;            // AAAA-MM-DD, la de publicación
  duracion: number;         // segundos
  portada: { src: string; ancho: number; alto: number };  // WebP en public/
  src?: string;             // MP4 (H.264 + AAC, faststart) en public/
  youtube?: string;         // https://youtu.be/<id>
  /** Idioma del texto en pantalla o de la voz, si lo hay: se avisa cuando no es el de la página. */
  idioma?: Idioma;
  creditos?: Texto;
}
/** Audio de una ficha: música, voces o efectos. */
export interface Sonido {
  id: string;
  titulo: Texto;
  descripcion: Texto;
  fecha: string;
  duracion: number;
  src: string;              // MP3 en public/
  /** Lo que se dice, si hay voz, en su idioma original. */
  transcripcion?: string;
  idioma?: Idioma;
  creditos?: Texto;
}
```

Archivos en `public/proyectos/<slug>/videos/` y `public/proyectos/<slug>/sonidos/`. Topes, con test: 10 MB y 60 s por
vídeo servido aquí; 3 MB por audio. Lo que no quepa va a YouTube.

## Comportamiento

- `src/components/Medios.tsx` envuelve a `Galeria` (que no cambia por dentro): pestañas de verdad (`tablist`, `tab`,
  `tabpanel`, flechas, Inicio y Fin). Solo se monta el panel activo: al cambiar de pestaña se para lo que suene y deja
  de rotar el carrusel.
- Vídeo del portal: `<video controls preload="none" playsInline poster>`; nada se descarga hasta que se pulsa. Nunca
  arranca solo ni en bucle.
- Vídeo de YouTube: un enlace con la portada servida desde el portal, el icono de reproducir y «Se abre en YouTube»
  (`target="_blank" rel="noreferrer"`).
- Sonido: `<audio controls preload="none">` en una lista, con título, descripción, duración, transcripción y créditos.
- Solo suena una cosa a la vez: al empezar un vídeo o un audio se paran los demás y la lectura de la página.
- El apartado «Galería» sale en la ficha y en su menú si hay algo de las tres clases.
- Páginas estáticas: los títulos y descripciones de vídeos y sonidos entran en el HTML de la ficha.
- `legal.test.ts` vigila también `<video>`, `<audio>` y `<source>` de otro dominio.

## Inicio y canal

- `src/data/canal.ts`: la dirección del canal y el vídeo de presentación por idioma (gallego: el de castellano, dicho).
- En el inicio, un bloque propio tras la cabecera, con la portada enlazada a YouTube.
- El canal, en el pie, en «Participa» y en `sameAs` de la organización.

## Contenido con fecha

No se publica antes: los diez dibujos del icono de Reputación (Discord, 4 de enero de 2027) ni «It drew a coin»
(12 de enero de 2027).

## Licencia de los vídeos y sonidos

La persona decidió el 2026-12-26 que los vídeos y sonidos de la web salgan con CC BY 4.0. Los textos legales son suyos:
esto es una **propuesta, sin aplicar** hasta su sí. Los vídeos de la presentación siguen en YouTube, con sus condiciones.

- `aviso-legal.json`, segundo párrafo de «Licencias», donde dice «Los textos del portal y las imágenes creadas por
  Galivelop se publican…»:
  - es: «Los textos del portal y las imágenes, los vídeos y los sonidos creados por Galivelop se publican…»
  - gl: «Os textos do portal e as imaxes, os vídeos e os sons creados por Galivelop publícanse…»
  - en: «The portal’s texts and the images, videos and sounds created by Galivelop are published…»
- `aviso-legal.json`, una excepción más en la lista:
  - es: «el material de terceros que nombran los créditos de un vídeo o un sonido, que conserva su propia licencia;»
  - gl: «o material de terceiros que nomean os créditos dun vídeo ou dun son, que conserva a súa propia licenza;»
  - en: «third-party material named in the credits of a video or sound, which keeps its own licence;»
- `terminos.json` y `README.md`: el mismo añadido donde dicen «textos e imágenes».
