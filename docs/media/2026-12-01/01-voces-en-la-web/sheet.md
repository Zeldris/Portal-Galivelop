# Sheet: voces-en-la-web (2026-12-01)

The source of everything published for this piece. What is not here, with its source, does not go out in the channels.
Piece folder: `docs/media/2026-12-01/01-voces-en-la-web/`.

Languages: es

## Channels

- linkedin

## What is told

- **In one sentence (for who uses it):** Las páginas principales del portal se pueden escuchar: una voz las presenta sección a sección, en castellano, gallego e inglés.
- **In one sentence (technical):** Lector guiado (`src/components/Lector.tsx`) con un guion por página escrito para el oído y MP3 por trozo generados en local con galivelop-voice.
- **Status:** en `main` desde el 2026-12-01 (audios es/gl/en, 4b58e3a).

## Verified facts

| Fact | Source |
|---|---|
| Botón «Escuchar la página»; el lector va sección a sección, contorneando la sección y los elementos que nombra; pausa y sección anterior/siguiente | `src/i18n/textos.ts:58-65`; `docs/desarrollo.md` «Guiones de lectura» (`enfoques`) |
| Lectura en inicio, equipo, productos, perfiles y fichas, en es, gl y en | `src/data/guiones/*.json` (14 guiones, `"audio": ["es", "gl", "en"]`); `public/audio/{es,gl,en}/` |
| La voz se genera en local con una herramienta del taller aún en camino | `docs/desarrollo.md` «Guiones de lectura» (Audio); `src/data/proximamente.json` (`galivelop-voice-generator`, 2 / 8) |
| Cada página tiene un guion escrito para el oído, distinto del texto en pantalla | `docs/desarrollo.md` «Guiones de lectura»; `src/data/diario/escribir-para-el-oido.json` (sección «El texto») |
| Ninguna voz llega a la web sin que una persona la escuche entera y la apruebe | `src/data/diario/escribir-para-el-oido.json` (sección «La voz») |
| Lo que el ojo salta, el oído se lo traga; escribir para el oído mejoró lo que se lee | `src/data/diario/escribir-para-el-oido.json` (secciones 1 y 4) |
| Rutas `/`, `/gl/`, `/en/` y `/diario/escribir-para-el-oido` en los tres idiomas | `scripts/paginas-estaticas.mjs:1`; `npm run build` (`dist/gl/diario`, `dist/en/diario`) |

## Images

| Image | Alt text | Channels |
|---|---|---|
| `media/card.png` | es: Tarjeta de Galivelop con el titular «Esta web no solo se lee: te la presentan» y los idiomas castellano, galego e English. Al lado, una captura de móvil de la ficha de Tarkor con el lector en marcha: el paso 4, «El narrador lo cuenta», aparece contorneado en azul y abajo está la barra del lector, en la sección 3 de 8. | linkedin |
| `media/card.webp` | es: la misma que `card.png` | ninguno (la genera el render) |
| `media/lector-tarkor.png` | es: Captura de móvil de la ficha de Tarkor con el lector en marcha: el paso 4, «El narrador lo cuenta», contorneado y la barra del lector en la sección 3 de 8 | ninguno (captura que usa la tarjeta) |
| `media/lector-tarkor.webp` | es: Captura de móvil de la ficha de Tarkor con el lector en marcha: el paso 4, «El narrador lo cuenta», contorneado y la barra del lector en la sección 3 de 8 | ninguno (captura que usa la tarjeta) |

## Internal use

- Rama `ccr-b5664d58-ozb4cv`. Entrada del diario puesta al día (voz en gl y en) en 6ca670b; sale con la publicación del domingo: publicar el post después, o subirla antes a `main`.
- Primer comentario del post: los enlaces del diario en los tres idiomas (ver `linkedin.md`).
- Imagen de Fable pendiente de aprobar por la persona (asoma «Galería» junto a la barra). Fallos del lector en móvil vistos al capturar: el contorno de la sección corta la primera letra de «Cómo funciona» y «Decisiones de diseño»; al enfocar la descripción, el texto pisa el contorno.
- Rediseño del botón del lector en prototipo (Fable); si cambia, valorar rehacer la captura.

## Published

| Channel | Language | Date | Link |
|---|---|---|---|
