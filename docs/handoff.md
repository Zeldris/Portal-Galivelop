# Bitácora de traspaso

Se actualiza en cada commit. Reglas en [`CLAUDE.md`](../CLAUDE.md).

## Estado actual

| | |
|---|---|
| **Actualizado** | 2026-12-28 (Galivelop-workflow 0.11.0, `claude/urls-traducidas`) |
| **Rama de trabajo** | `claude/galivelop-dev-portal-1h89ci` (la que publica la tarea semanal); esta sesión, `claude/urls-traducidas` (con `main` traído el 2026-12-28). **No se fusiona con la semanal hasta el sí de la persona**: cambia rutas indexadas. |
| **Tarea en curso** | **URLs traducidas**, diseño escrito en [`docs/tasks/urls-traducidas.md`](tasks/urls-traducidas.md), aprobado (Q-108 a Q-110, 2026-12-24); pasos 1 a 3 hechos, revisados y juntos (tabla, router propio en `src/i18n/Enrutador.tsx`, generador y 54 páginas de paso). Presupuesto de compactaciones: 2. El `vistazo` de Image Generator 0.15 (P-shas8r), ya puesto. |
| **Siguiente paso** | La persona confirmó el 2026-12-28 subir las URLs traducidas a `main` (sabiendo que el audio de «Proyectos» del inicio aún dice «tres»: P-zxpdnp, sin entregar; integrarlo al llegar, solo contenido). Toca el paso 6 del diseño. El diario (P-88v63n) debe estar publicado antes del 2027-01-12. Que `galivelop-models` cierre P-xkyb5b. A-hmsntx: lo pesado, a la SD, si está montada. **Nada más a `main` sin confirmación.** Pruebas de navegador nuevas, con `abrir` (`front/helpers/montada.ts`). |
| **En `main`** | **2026-12-24, a915334f, con confirmación de la persona (Q-100; retro decidida, Q-103 a Q-107; CI y publicación en verde):** página del Model Atlas, fichas de Share Dealer y Marketplace, Terminal 1.6.0, Image Generator 0.15.0, estados por versión y voces. Lo anterior, en `git log origin/main`. |
| **Tests** | `npm run check`: tsc 0 errores, `prettier --check` de `src/`, stylelint (`tools/qa/stylelint.sh`; sin los paquetes de `front.py install` avisa y sigue), vitest y `tools/qa/tests/test-ganchos.sh`. `npm run build` correcto (111 páginas estáticas, sitemap, robots, llms y feeds) |

### Para la próxima publicación
  - **Voces, iconos y diario (2026-12-28, `claude/contenido-voces-iconos`; solo contenido):** vistazo de Image Generator 0.15 en el guion y sus tres audios (P-shas8r); iconos propios de Music y Video Generator en próximamente, filas 83-84 de `docs/marca.md` (P-fg9jnk); «las páginas principales tienen dos textos» en el diario «Escribir para el oído», que no tiene audio (P-88v63n; publicar antes del 2027-01-12 a las 9:00).
  - **Galería con vídeos y sonido, y el canal de YouTube (2026-12-26, `claude/galeria-medios`; CÓDIGO):** pestañas Imágenes, Vídeos y Sonido (`Medios.tsx`), campos `videos` y `sonidos`, vídeo de presentación en el inicio y el canal en el pie, «Participa» y `sameAs`. Contenido: el vídeo de taller en Image Generator y tres voces lectoras en Voice Generator.
  - **`/gw-portal` aplicar (2026-12-26):** Music Generator (2/15) y Video Generator (1/9) en próximamente, con acentos confirmados; anime-generator en `ignorar` hasta el visto bueno del faro; `recoger.py` lista los vídeos y audios que ninguna ficha cita. Pedido P-zxpdnp (P-fgrn36, retirado).
  - **Retro aplicada (2026-12-24; CÓDIGO):** la descripción de `/descargas` ya da Marketplace en beta (es/gl/en); `src/pruebas-contenido.test.ts` avisa de una prueba nueva atada al contenido; el check pide turno de CPU a `gvrun` (`checkWrapper`).
  - **`duracion-audios.mjs` ya no rompe guiones (2026-12-24, `claude/model-atlas-pagina`; CÓDIGO):** `audio` y `duracion` pueden venir en varias líneas; el cambio de texto vive en `scripts/guion-duracion.mjs`, con su prueba, y se niega a escribir un JSON inválido. Los 19 guiones quedan iguales.
  - **Revisión de bloque da70b7e..71be0bc (2026-12-24, gw-reviewer):** 0 graves, 1 medio (la prueba nueva exigía formato a los guiones publicados) y 8 leves; arreglados el medio y dos textos (gallego de Share Dealer, inglés de Marketplace); el resto, en `pending.md`.
  - **Share Dealer y Marketplace, fichas publicables (2026-12-24, `claude/model-atlas-pagina`; solo contenido):** fichas y guiones de `docs/records/pendiente-*` (ya quitados), portada b de cada una (q2115, q2121) y OG con texto en es/gl/en (q2118, q2122; plantillas en `tools/og/`), fuera de próximamente, `fuentes.json` y `proyectos.md` al día. Voces de P-gsgy85, P-5v9dav, P-nehp8e y P-qt0yf6 (Terminal, Models, equipo, inicio con Marketplace y `avance` de Image Generator). Capturas de escritorio y móvil sin errores ni desbordes. SEO: 18 errores, todos de las páginas de paso de `/productos`, de antes.
  - **Terminal 1.6.0 (2026-12-24, `claude/model-atlas-pagina`; solo contenido):** ficha con el hito 1.6 hecho (10/12) y las descargas de la 1.4.2 a la 1.6.0 (la persona, «si»); los tres instaladores y `SHA256SUMS` responden.
  - **Avisos (2026-12-24):** los vídeos se piden a `video-generator` con `gvsd send` (A-xwfb4k); `gimg` pasa a `gvig` y el nombre antiguo se retira en la 1.0.0 (A-e9sngs): cambiado en la ficha y en `docs/marca.md`; las novedades antiguas se quedan como están.
  - **`/gw-portal` aplicar (2026-12-22, solo contenido):** Terminal v1.5.1 (1.5 en curso, 1.6 y 1.7 nuevos, 9/12; descargas entonces en la 1.4.2); Image Generator v0.14.0 (12/16, próxima: instalador gráfico, hito 0.16 nuevo); Runtime con el contador de cuotas en curso; Models v0.7.2; próximamente: ADE 2/6 y Marketplace 4/7. **Marketplace pasa a ficha**, preparada en `docs/records/pendiente-galivelop-marketplace/`. Pedidos: P-qt0yf6 (18 voces), P-nehp8e (24 voces) y P-7ye3qe (filas 79-80). `galivelop-model-creator` a `ignorar` (la persona). Sin cambios: Tarkor, toVeriAI, Workflow, Voice, Worlds, Artifacts, Forge, Watch y Share Dealer.
  - **Estados por versión (2026-12-22, `claude/portal-aplicar-1210`; la persona; CÓDIGO, revisado):** de la 0.0 a la 0.x, «En desarrollo» (celeste); desde la 1.0.0, «Estable» (verde). `src/data/estado.ts` y su prueba lo exigen en cada ficha, también en las de `docs/records/pendiente-*`; cambian la etiqueta (`textos.ts`), los colores (`base.css`) y Galivelop Terminal, que pasa a estable. Tarkor y toVeriAI ya lo estaban por sus hitos.
  - **Share Dealer a ficha (2026-12-20, `claude/portal-aplicar-1210`; la persona):** ficha y guion preparados en `docs/records/pendiente-galivelop-shared-dealer/` (v0.6.0, 6/10, 8 novedades, descargas de la v0.6.0); sigue en próximamente hasta publicarla. Pedidos: imágenes **P-g9ab36** (`pedido-generador-2026-12-20.md`, filas 77-78 de `docs/marca.md`) y voces **P-5v9dav** (`pedido-voces-2026-12-20.md`, 24 audios). Acento `#4391d7`: 3,26:1 sobre claro, el portal deriva el tono hondo.
  - **`/gw-portal` aplicar (2026-12-19, solo contenido):** lo de Terminal e Image Generator lo pisa la pasada del 2026-12-22; quedan `freya` a `ignorar` y Share Dealer 6/10 en próximamente. Detalle en 1938d95 y 9477538.
  - **Diario, 2026-12-17 (`claude/portal-aplicar-1210`; P-hqkd1n y P-y2vyjj):** «Ningún proyecto nace solo» corregida en es/gl/en (dos uniones funcionan: voces↔Runtime y Tarkor↔Forge). Entrada nueva `que-modelos-aguanta-una-steam-deck` (3 figuras es/gl/en, `diario-modelos.py`), con la excepción de versiones y cifras apuntada en `docs/desarrollo.md` §Diario; el bloque «Programar» sale de un repo privado, sin enlazar. Arreglo de `diario.css` (los filtros del índice desbordaban a 390 px) y prueba `RUTAS_SIN_DESBORDE` en `front/tests/portal.spec.ts`. `/code-review` con gw-reviewer: 0 graves, 3 medios y 10 leves arreglados. URLs traducidas por idioma: tarea aparte en `pending.md`.
  - **Diario «Dejar de hacer de mensajero» (2026-12-15, `ccr-365f3b87-34eiag`; a petición de la persona: «lo bien que me ha venido gvsd, qué usos le doy y el tiempo que he dejado de perder»):** `src/data/diario/dejar-de-hacer-de-mensajero.json`, portada `proyectos/galivelop-shared-dealer/proxima.webp` con su `-mini` (copia, 720×405). Hechos de `docs/design/ddd.md` y `repaso-repos-2026-12-05.md` de galivelop-shared-dealer y de los pedidos y la bitácora del portal. El tiempo ahorrado **no está medido** (ni en el portal ni en gvsd): la entrada lo dice y cuenta los pasos que desaparecieron. También dice que los archivos aún se llevan a mano (gvsd mueve el encargo, no los archivos). Sección «Cómo viaja» con tres figuras es/gl/en (`scripts/diagramas/diario-gvsd.py` → `public/marca/diario-gvsd-{local,nube,equipos}[-gl|-en].webp`), a petición de la persona: local, nube y entre equipos; dice que la prueba con alguien de fuera, la Deck y Windows siguen pendientes. `/code-review` con gw-reviewer (2026-12-15): 0 graves, 0 medios, 3 leves arreglados (acento gallego, fecha de consulta en el script, ancho de la etiqueta del marco) y sugerencias aplicadas (figuras en primera persona, paso 1 «se prepara en la copia», inglés). La persona dio el visto bueno y pidió llevarla a `main` («Es perfecto, cuando puedas y lo tengas listo, lo llevas a main»).
  - **Pasada completa (2026-12-14):** por decidir `ignorar` para `galivelop` y `galivelop-social-manage` (privados) y el estado del hito 1.12 de toVeriAI.
  - **`/gw-portal` aplicar (2026-12-14, `claude/portal-aplicar-1210`; contenido y la skill):** Image Generator 0.11.1, Terminal 1.2.5, Voice Generator 0.3.0 (hitos como `docs/plan.md`), Workflow 0.11.0; próximamente con Share Dealer (4/10), Marketplace 3/7 y ADE. Audio: `docs/records/pedido-voces-2026-12-14.md` (**P-p7yfm1**, 30 audios) integrado el 2026-12-15, con guiones y `enfoques` al día.
  - **Galivelop Marketplace (2026-12-11; contenido):** a próximamente (Q-95). Imágenes entregadas: filas 75-76 de `docs/marca.md` y `docs/records/pedido-generador-2026-12-11.md` (**P-1ksw3b**, acento `#1a85c8` confirmado, Q-97). Nota viva del 2026-12-10 (monograma de Terminal) a `pending.md`. Enlace beta en /descargas (P-37qzyb, 2026-12-11): la 0.1.0 y GVTerm en `catalog.json` ya estaban publicados; bloque con «Beta», texto y botón a https://zeldris.github.io/galivelop-marketplace/ en es/gl/en, también en la página estática.
  - **`/gw-portal` aplicar (2026-12-11, `claude/portal-aplicar-1210`; solo contenido):** audio pendiente (guion sin tocar hasta que llegue, `docs/records/pedido-voces-2026-12-11.md`, P-5ggw3p): image-generator 02, terminal 02 y 06 (los de la 1.0.7 recién integrados ya quedan viejos). Tarkor con cabecera de emblema a la derecha e icono en oro; Terminal con icono GVT. La OG de Tarkor en oro llegó el 12-14. Ese pedido de voces queda sustituido por el del 12-14.
  - **`/gw-portal` aplicar (2026-12-10, `claude/portal-aplicar-1210`; solo contenido):** audio pendiente (guion sin tocar hasta que llegue, `docs/records/pedido-voces-2026-12-10.md`): worlds 02 y 06, terminal 02 y 06, image-generator 07, models 02, runtime 02 y 06. Por decidir: toVeriAI marca el hito 1.12 pendiente con dos tareas hechas.
  - Lo del 2026-12-01 al 2026-12-08 ya está en `main`; su detalle, en [`handoff-archive.md`](records/handoff-archive.md#para-la-próxima-publicación-del-2026-12-01-al-2026-12-08).

  - Lo anterior está en `main` desde el 2026-11-29 (765bb30); su detalle (avisos, audios pendientes, leves), en [`docs/records/handoff-archive.md`](records/handoff-archive.md#para-la-próxima-publicación-en-main-el-2026-11-29).

La web se publica los domingos a las 20:45 (hora de Madrid) con la tarea programada «Proyectos semanal» (ver `AGENTS.md`).
Aquí se apunta lo que está en la rama de trabajo y aún no en `main`.

## Hecho

- 2026-12-28: código muerto de productos fuera (6f71659a, revisado) y barrido de `scripts/paginas-estaticas.mjs` (P5 de la retro 2026-12-24).

- **2026-12-26 · `/gw-portal` aplicar y galería con vídeos y sonido:** detalle en «Para la próxima publicación».
- **2026-12-19 · `/gw-portal` aplicar:** Image Generator v0.13.1 (fase, hitos 0.12 y 0.13, 11/14, enlace, novedad, descripción); Terminal v1.4.2 (fase, hitos 1.3-1.5, 9/10, descargas, enlace, novedad, apartados); próximamente: Share Dealer 6/10 y ADE; `freya` a `ignorar`; pedido de voces P-zkpsff.
- **2026-12-15 · audios de P-p7yfm1:** 30 audios integrados (es/gl/en de IG, Terminal, Voice Generator, Workflow e inicio), guiones y `enfoques` al día; duraciones recalculadas. Petición sin cerrar en gvsd.
- **2026-12-15 · P-9h2jzm (productos fuera del Portal):** fuera las páginas de Galivelop Developer y Evaluator (datos, guiones, audios, imágenes) y /productos; esas rutas quedan como paso con canónica y refresh a galivelop.com; Workflow se queda; falta regrabar por gvsd los guiones de inicio y de Álvaro (sin la sección de productos). Rutas /productos, /productos/galivelop-developer y /productos/galivelop-evaluator (3 idiomas): paso estático con canónica y refresh a galivelop.com. Código muerto que queda: `src/data/productos.ts`, `TarjetaProducto`, ramas de `productos` en paginas-estaticas.mjs. Petición sin cerrar en gvsd.
- **2026-12-14 · `/gw-portal`, pasada completa:** solo cambia toVeriAI (novedad 2026-12-11); sin pedidos nuevos.

- Lo anterior, en [`docs/records/handoff-archive.md`](records/handoff-archive.md); y en `git log origin/main`.


## Pendiente

Lo pendiente está en [`docs/records/pending.md`](records/pending.md); se añade y se quita allí.

**Pendiente de comprobar por la persona:** probar en un iPhone real que pulsar «Escuchar la página» suena, tanto nada más cargar como pasados unos segundos (con el lector ya montado; o abre en pausa).

## Comprobar el estado

```bash
npm ci && npm run check && npm run build
```
