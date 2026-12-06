---
name: gw-portal-content
description: Recoge lo que llega de los generadores (imágenes de galivelop-image-generator, voces de galivelop-voice-generator) y lo integra en el portal. Úsala cuando la persona diga que ha llegado un pedido, pase archivos de imagen o audio, o pida ver qué falta por entregar.
---

# gw-portal-content

Cierra el ciclo que abre `gw-portal` (paso 5b): el pedido sale hacia un generador y esta skill **recoge** lo que vuelve,
lo comprueba y lo deja enlazado en el portal. Es propia del portal (no del flujo: `/gw-update` no la toca). Los pedidos
viven en `docs/records/` (`pedido-generador-<fecha>.md`, `pedido-voces-<fecha>.md`) y las filas de imagen, en
`docs/marca.md` («entregado» con su intento `q…`).

**Los repos de los generadores solo se leen**, con un subagente ligero que devuelve rutas (`gw-orchestrate-dealer`): nunca
se escribe en ellos. Lo entregado lo pasa la persona (o dice dónde está); aquí no se genera nada.

## Modos

Sin indicación, **pendientes**.

- **pendientes**: no toca nada; lista qué falta por entregar y qué ha llegado ya sin integrar.
- **recoger**: integra lo entregado, con commit y push a la rama de trabajo. `main`, solo con confirmación de la persona.

## Pasos

1. **Lista de lo esperado.** Une las filas de `docs/marca.md` sin «entregado» y los pedidos abiertos de `docs/records/`
   (cada archivo de imagen o audio que nombran, con su ruta de destino). Un pedido sin entregar más de dos semanas se
   marca como atrasado. En modo pendientes, aquí se para: entrega la lista por proyecto.
2. **Localizar lo llegado.** Lo que la persona indique; si no dice dónde, `src/img/<slug>/` (ignorado por git) para
   imágenes y la carpeta `final/<idioma>/<slug>/` del generador de voces para WAV, leída por un subagente. Cada archivo
   se casa con una fila o un trozo del pedido; lo que no case se dice, no se integra.
3. **Comprobar antes de integrar**, y lo que falle se devuelve a la persona con el motivo:
   - Imagen: tamaño de su perfil (`docs/marca.md`, «Perfiles del generador»), **sin texto dentro**, acento del proyecto
     donde el portal usa el alga, tercio de agua tranquila en portada y OG. Se mira la imagen (`Read`), no se supone.
   - Voz: el texto del pedido coincide con el guion actual del portal (`src/data/guiones/<página>.json`; un trozo
     reescrito después del pedido se vuelve a pedir) y están los tres idiomas pedidos.
4. **Integrar imágenes.**
   - Portada y tarjeta: a su ruta de `public/proyectos/<slug>/` en WebP, calidad 82 (la receta de
     `scripts/diagramas-webp.mjs` usa PIL, que en la Deck no está: allí, `cwebp -q 82 -resize <ancho> <alto>`); `-mini`
     720×405, y `-movil` con `node scripts/miniatura-webp.mjs <webp>` (también PIL: si falla, `cwebp -resize 960 0`).
   - Icono: SVG de una tinta en `public/proyectos/<slug>/icono.svg` (pasado por `brand trace` en el generador).
   - OG: base en `tools/og/fuentes/<slug>/og-base.png`, luego `node tools/og/traducir.mjs <slug>` (gl y en) y
     `tools/og/generar.py` para los `og*.jpg`. En la Deck no hay Pillow: `python3 -m venv <carpeta> && <carpeta>/bin/pip
     install pillow` y se lanza `generar.py` con ese Python. Una base sin texto se copia como `og-fuente.png`,
     `og-fuente-gl.png` y `og-fuente-en.png` (sin `traducir.mjs`).
   - Enlazar: `imagen` en `src/data/proximamente.json` o la portada de la ficha; anotar «entregado (q…)» en la fila de
     `docs/marca.md`.
5. **Integrar voces.** WAV a MP3 de 48 kbps mono con `ffmpeg`, a `public/audio/<idioma>/<slug>/<nn>-<seccion>.mp3`;
   luego `node scripts/duracion-audios.mjs` (escribe `duracion` y `secciones` del guion y `src/data/guiones-indice.json`).
   Quita el «audio pendiente» del trozo en `docs/handoff.md`. Aviso abierto del generador: en gallego «unha» suena
   «unga»; se escucha antes de dar el trozo por bueno.
6. **Comprobar:** `npm run check`; con rutas o fichas nuevas, `npm run build && npm run seo`. Hecho cuando todo lo que
   llegó está enlazado y el check está en verde; un fallo se corrige o se deshace, nunca se sube roto.
7. **Bitácora y subida.** Una línea en «Hecho» de `docs/handoff.md` por proyecto (qué llegó, qué falta), commit en español
   con `Siguiente:` y `bash .claude/gw/scripts/push.sh <rama>`.
8. **Responde** con tres listas: integrado, devuelto con motivo, aún pendiente (con el pedido que lo cubre).

## Límites

- No hay script que cruce pedidos y archivos: el paso 1 es lectura a mano. Si se repite, conviene un `recoger-pedidos.py`
  con su test (una regla que se sigue rompiendo se convierte en una comprobación).
- Las recetas de WebP salen de los scripts del portal; si cambian, manda el script, no esta skill.
- Un OG o una portada que dependa de un tamaño nuevo del generador se pide de nuevo, no se estira.
