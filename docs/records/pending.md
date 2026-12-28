# Pendiente

Lo que queda abierto; la bitácora solo apunta aquí. Se añade y se quita en este archivo.

## Pendiente

- **Hito 1.12 de toVeriAI, por decidir por la persona (visto el 2026-12-10):** su repo lo marca pendiente con dos tareas hechas; la ficha dice
  `pendiente`. Decidir si pasa a en curso.
- **`npm run seo` sale con 18 errores (2026-12-24, ya estaban antes de las URLs traducidas):** `canonical-other-site` y
  `description-missing` en las páginas que redirigen a galivelop.com. Decidir: darles descripción o aceptarlos en la
  configuración del script. Safari/WebKit, sin probar con las páginas de paso.
- **Leves de la revisión de la retro (1b34b0e, 2026-12-24):** (1) `checkWrapper` espera la plaza de CPU sin tope, con el candado del
  check cogido, y el aviso de espera solo sale en el registro: es lo buscado (hacer cola), como en los otros repos; quién la tiene, `gvrun status`.
  (2) `src/pruebas-contenido.test.ts` no detecta una prueba que llegue al contenido por una página (`../paginas`) o con `readFile` de
  `node:fs/promises`: ampliar `SENALES` si aparece una.
- **Leves de la revisión de bloque** (da70b7e..71be0bc, 2026-12-24; sin graves; el medio y dos textos, arreglados):
  (1) `src/data/legal.test.ts:62` admite la licencia de los datos del Model Atlas en cualquier enlace legal: limitarla al
  suyo y exigir `MARCA.licenciaContenido` en el resto. (2) Hecho (Q-101). (3) `actualizado` de Share Dealer (2026-12-20) es anterior a
  su última corrección. (4) `narra` no casa con `actualizado` en los guiones de Terminal, Image Generator, inicio, Share
  Dealer y Marketplace: igualarlas al confirmar cada texto. (5) Ficha de Marketplace, paso 4: «Funciona en Linux» sin
  la salvedad del .deb, que la propia ficha da más abajo. (6) `proyectos.md:111` de `gw-portal`: «los tres nuevos» ya no
  dice cuáles. (7) Guion en inglés de Image Generator, `avance`: «an installer with windows» suena a Microsoft Windows.
- **URLs traducidas (2026-12-17, la persona dijo «sí» y «aparte»; diseño del 2026-12-24 en `docs/tasks/urls-traducidas.md`):** hoy solo el prefijo cambia (`/gl/`, `/en/`); los
  segmentos fijos van en castellano (`/en/proyectos/`, `/en/participa/proponer`, `/gl/aviso-legal`). Hacer en rama
  propia: diseño corto de la tabla de segmentos por idioma (proyectos/proxectos/projects, equipo/equipo/team, diario,
  descargas/descargas/downloads, participa/participa/participate, proponer/propor/propose, unirse/unirse/join,
  aviso-legal/aviso-legal/legal-notice…), slugs de contenido sin tocar, redirección desde las URLs actuales (ya
  indexadas), `hreflang`, sitemap, `src/rutas.ts`, `App.tsx`, `paginas-estaticas.mjs` y el cambio de idioma a la misma
  página. Riesgo alto del proyecto: pasa por `gw-seo` y por la persona antes de `main`.
- **Leves de la revisión de bloque** (origin/main..8f9c5a3, 2026-12-15; ninguno grave ni medio):
  (1) `scripts/paginas-estaticas.mjs` ~186: título y descripción estáticos de /descargas dicen «Pronto, Galivelop
  Marketplace…» y la página ya lo enlaza en beta (mismo hallazgo que (2) de /descargas). Hecho (2026-12-24, retro P1).
  (2) Comentarios obsoletos: `DE_PASO` (~222), `Cabecera.tsx:46`, `productos-taller.css:25`.
  (3) Código muerto tras P-9h2jzm: `src/data/productos.ts`, `TarjetaProducto`, banda de Inicio:447, sección de
  Miembro:192, `productos*.css`, claves `productos.banda.*` y las ramas `productos` del generador (295-318,
  510-526, 587, 645-660, 782); sus `<Link to="/productos">` no resuelven.
  (4) `llms.txt`: la línea de Productos del taller y la de Equipo (~918) aún nombran Developer y Evaluator.
  (5) El enlace al marketplace en /descargas no lleva `target`/`rel` ni icono externo, y Marketplace es a la vez
  «próximamente» (3/7) y beta en /descargas: decidir uno.
  (6) Comprobar que el monograma y la ficha de Share Dealer coinciden con su repo.
- **Pide código: monograma de Terminal (gw-portal 2026-12-10):** `public/marca/monogramas/galivelop-terminal.svg` (de `scripts/monogramas.py`, 2026-12-06) es el que el repo de Terminal descarta; el aprobado es el GVT de la fila 59 (`public/proyectos/galivelop-terminal/icono.svg`). Además, sin comprobar: la OG de Tarkor puede usar la portada vieja hasta que llegue la fila 74.
- **Leves de la revisión de /descargas** (85e1ce1..6c22889, 2026-12-08):
  (1) El JSON-LD de `scripts/paginas-estaticas.mjs` (~680) lleva `applicationCategory` fijo en `DeveloperApplication`:
  sacarlo del `tipo` de la ficha. (2) El título y la descripción estáticos de /descargas nombran «Linux y Windows» a
  mano (~186 y `llms.txt`). (3) `sistemaDeAgente` (`src/data/descargas.ts:35`) deja `cros` sin anclar y trata iPadOS
  (que se presenta como Mac) como `mac`. (4) `Descargas.tsx` (64 y 96) usa `.replace('{version}')` y `.replace('{nombre}')`
  en vez de `t(clave, vars)`. (5) `var(--acento-proyecto)` sin respaldo en `src/estilos/descargas.css:16`.
- **Leves de la revisión del índice del diario a dos columnas** (ba422a3, 2026-12-02):
  (1) Un móvil de densidad 3 baja el original de la portada (117-280 KB frente a 25-58 KB de la miniatura), también en
  la primera tarjeta de `/diario`: falta una versión `-movil.webp` de 960 px como la de `srcsetCabecera` (`src/data/marca.ts`).
  (2) `srcsetTarjeta` (`src/data/diario.ts`) repite el mismo archivo con dos anchos si `miniDe` devuelve el `src` sin
  cambiar (portada que no es `.webp` o ya es `-mini`); hoy no pasa con ninguna entrada. (3) `SIZES_TARJETA` y
  `SIZES_BLOQUE` copian a mano 514, 88 y 72 px del CSS (`--ancho`, `--espacio-tarjeta`, gap y borde): solo los ata un
  comentario en `src/estilos/diario.css`. (4) Probar `min()` dentro de `sizes` en Firefox y Safari (la persona): si un
  navegador lo rechaza, toma `100vw` y en escritorio baja el original.
  (5) Con la letra raíz a 2× o más y una ventana de 2048 px o más, el bloque «Del diario» cae a una columna
  (`18rem` y `64em` van en rem, `sizes` en `vw`) y `SIZES_BLOQUE` se queda corto (revisión de 9d7109e).
- **Leves de la revisión del diario en llano** (b271cd7, 2026-11-27):
  (1) `conCodigo` de `scripts/paginas-estaticas.mjs` se queda sin test en el estático, porque ninguna entrada lleva ya
  `código` (el de React lo cubre `src/utils/codigo.test.tsx`); hace falta una entrada de prueba, y `src/estatico.test.ts`
  enlaza `src` entero. (2) Las cinco entradas del diario nuevo comparten fecha y el orden lo decide el slug: la «última» de la banda del inicio
  es `escribir-para-el-oido`; si la persona quiere otra delante, se cambia una fecha.

- **Roadmap de la web** (la persona, 2026-11-25, Q-30 a Q-34). **Ahora** (Q-31, hecho y en `main` el 2026-11-26): R-1 aviso del check por fecha del guion; R-2 muro oculto hasta 3 piezas (Q-33); R-3 LCP de fichas en móvil (`srcset`/miniatura de portada, `width`/`height` del menú); R-4 barrido de `global.css` (R2 de la retro); R-5 colores forzados (`forced-colors`;
  seguir el tema del sistema descartado, Q-36: b); R-6 `global.css` partido por página. **Siguiente:** ~~feed RSS/Atom de Novedades~~ (hecho el 2026-11-26, Atom por idioma, en la rama); ~~diario del taller~~ (Q-32, hecho el 2026-11-26 según el prototipo aprobado con Q-37 a Q-42, en la rama; `docs/tasks/diario.md`); ~~imagen OG propia de cada producto~~ (hecho el 2026-11-26, en la rama).
  **Más adelante:** analítica sin cookies con GoatCounter (Q-34; falta que la persona cree la cuenta y el código del sitio, y el texto de privacidad); CSP, `security.txt` y créditos; calidad del front (webkit/firefox, paridad de tokens). **Dominio propio** (Q-30): sí, pero aún queda mucho; no se aplica por ahora.
- **LCP móvil por encima de 2,5 s** (2026-11-27, `auditar:rendimiento` sobre la estática, móvil con 4G lento). Arreglado
  el mismo día: portada `/` (y gl, en) 2,7 → 0,95 s y toveriai 3,0 → 0,96 s (hero estático y cabecera estática de
  pantalla completa en móvil), Developer 3,3 → 2,7 s (precarga con el `srcset` de la app y versión móvil de 960 px).
  Siguen por encima: `/proyectos/galivelop-image-generator/` 3,0 s (ancho de banda: su `portada-movil.webp` pesa 138 KB;
  bajaría con un recorte vertical para móvil o menos calidad, decisión de imagen de la persona),
  `/productos/galivelop-developer/` 2,7 s (la portada la pinta React: haría falta su cabecera en el HTML estático con el
  mismo alto de texto, o la imagen se mueve al montar) y `/proyectos/galivelop-workflow/` 2,52 s. Rozan: perfiles del
  equipo 2,3-2,4 s, novedades y unirse 2,4 s. Decidido (Q-44 a Q-46, 2026-11-27): cabecera estática de Developer y recorte vertical de image-generator; workflow y los que rozan se dejan. Hecho (2026-11-27, `ccr-b5664d58-ozb4cv`): image-generator 3,0 → 2,32 s con `portada-cuadrada.webp` (540 × 540, 79 KB) para teléfonos;
  Developer 2,72 → 2,65 s con `sizes` de `calc(100vw - 32px)` (baja la miniatura de 63 KB). La cabecera estática de Developer se probó y se quitó: 2,71 frente a 2,72 s (sin ganancia) y CLS 0,018 al llegar Literata. Developer sigue en 2,65 s (JS y fuentes compiten por la red).
- **CLS por cambio de fuente** (2026-11-27): con React montando antes, el texto se pinta con la de respaldo y salta al
  llegar Literata (`/equipo/` 0,046, `/productos/` 0,043; límite 0,1; antes 0). Arreglo propuesto: `@font-face` de
  respaldo con `size-adjust`/`ascent-override` sobre Georgia; depende de las fuentes de cada equipo y no se prueba en el
  contenedor (aquí no hay Georgia): lo comprueba la persona en su navegador.
- **Leves de R-3b** (1611842): la cabecera estática en móvil mide ya `100svh` (2026-11-27; la de React, 464-835 px), y en escritorio la del hero de la portada es más baja que la de React (CLS medido 0,002); todas las rutas medidas el 2026-11-27 (ver «LCP móvil» arriba).
- **Leves de la revisión del bloque «Ahora»** (2026-11-25, sin graves ni medios): (1) `src/pages/Novedades.tsx:122`, con el muro oculto la etiqueta «· En el muro» (`novedades.muro`) sigue saliendo: mostrarla solo con `hayMuro`; hoy no se ve (0 publicaciones).
  (2) El guion de Novedades (`src/data/guiones/novedades.json:12`, es/gl/en) y la meta description de `FIJAS.novedades` (`scripts/paginas-estaticas.mjs:153-154`) hablan del muro aunque esté oculto: condicionarlo al umbral o revisarlo al llegar a 3 piezas.
  (3) `hojasDeEstilos()` no falla con 0 hojas ni detecta una hoja de `src/estilos/` olvidada en `global.css`: test que compare `readdirSync` con la lista. (4) R-1 omite sin aviso los guiones de páginas sin fecha en los datos (equipo, proponer, unirse, novedades, miembros). Además, `Producto.tsx:183` quita un `loading="lazy"` que `ImagenTema.tsx:31` vuelve a poner (sin efecto).
- **Leves de R-6** (8168504): `hojasDeEstilos()` solo reconoce `@import './x.css';` con comillas simples; un `@import` con dobles se saltaría sin aviso y los tests leerían menos CSS. Cargar el CSS por ruta (rutas perezosas) queda como posible tarea aparte.
- **Leves de la revisión de R-3** (bf23419): 56/40 repetido en 4 sitios (`MenuProyectos.tsx`, su gemelo estático, CSS y test); la portada de impresión no lleva `srcset`; `/proyectos/galivelop-developer` da «no encontrado» (es producto, no proyecto; probablemente correcto).

- **Auditoría de marca** (la persona, 2026-11-24; informe `docs/records/auditoria-2026-11-24-marca.md`, Q-11 a Q-16). Hecho y en `main` (2026-11-25): sección G y excepciones de `docs/marca.md`, CSS de producto (D4-D7), figuras oscuras (D1-D3), segunda pasada en oscuro (D10-D13) y guiones G1, G3-G12 y G14. **Queda:**
  - (a) **Tanda de grabación**: pedido en `docs/records/pedido-voces-2026-11-24.md`. G2 (trozo del inicio para la banda de productos, entra en `inicio.json` con su audio y `data-guion` en la banda), G3, G4, G12, G13 (`vistazo` de toVeriAI, confirmar el móvil) y el `vistazo` del generador (G1).
  - (b) **Pedir al generador** las filas 34-36 (la 33 ya tiene pedido, `33-portada-gve.json`): texto en `docs/records/pedido-generador-2026-11-24.md`; lo pasa la persona. La 0.7.0 del generador está en `main` sin etiqueta (última release v0.6.0): comprobarlo antes de grabar.

- **Guiones de lectura por página** (la persona, 2026-11-17: «hagamos guión de todas las páginas»): un guion escrito para el oído por página, en trozos por sección, que la voz «lectora-es» lee mientras la página baja y resalta cada sección; audio pregrabado (GitHub Pages es estático); es a mano y gl/en traducidos.
  Alcance propuesto: las 12 páginas de contenido (inicio, productos, novedades, equipo, proponer, unirse y las 6 fichas); legales y 404 sin guion (lo legal no se parafrasea). Novedades cambia cada semana: guion corto de entrada y titulares sacados de los datos. Cada guion lleva la fecha de lo que narra y el check avisa si la página es más nueva. Leer antes «Mensaje» de `docs/desarrollo.md`.
  **Hecho** (2026-11-17): inicio y Tarkor en castellano, en `src/data/guiones/` (formato en «Guiones de lectura» de `docs/desarrollo.md`). Aprobados por la persona y con su audio en castellano en `public/audio/es/{inicio,tarkor}/` (2026-11-17). Las 11 páginas tienen guion, y gl y en traducidos (2026-11-17; un test exige los dos en cada trozo).
  **Falta:** audio de las páginas sin grabar y de gl y en, el aviso del check por fecha (la `frase` de cada enfoque en gl y en, hecha el 2026-11-17).
  Aparte, P7 de X lista y P1, P3, P5 y P6 en `docs/media/proposals/2026-11-14.md`.- **Auditorías del 2026-11-17** (informe: `docs/records/auditoria-2026-11-17.md`, sección «Arreglos»), lo que queda tras los arreglos del mismo día: LCP de las fichas en móvil 2,9-3,9 s (falta `srcset` o miniatura de portada); prioridad de la ilustración de Unirse;
  datos legales, `equipo.json` y SVG de `IconoMarca` en el trozo principal; `width`/`height` de las miniaturas del menú estático; cabecera con foto de las fichas al imprimir; gallego idéntico al castellano a revisar; CSP por meta, créditos de fuentes e iconos, `security.txt`; tests de `src/estatico.test.ts` y `src/i18n/nombre-accesible.test.ts` sin `red-without-fix.sh`.

- **Leves del `/code-review` del bloque del 2026-11-17** (no se vuelven a revisar en este cambio): `auditar-seguridad.cjs` pasa `src/` dos veces por `buscar`; `auditar-accesibilidad.cjs` identifica el foco por etiqueta+clase+20 caracteres y corta el recorrido en /equipo; `auditar-rendimiento.cjs` lee las `@font-face` solo del primer CSS.
  Medio aceptado (2026-11-17): con JS, el `main` estático se oculta hasta montar React o 6 s (en 3G lento solo se ve la cabecera esos segundos).

- **Leves del `/code-review` del lector en móvil y los guiones de miembro** (2026-11-17, no se vuelven a revisar en este cambio): `RESERVA_BARRA = 76` en `Lector.tsx` es copia fija del alto de la barra (con safe area grande se queda corta, y con la barra ya montada recorta de más);
  `probar-lector.cjs` da verde sin probar nada si la ruta pedida no tiene guion con audio o está mal escrita, y lee `ADELANTO_ENFOQUE` con una regex que, si no casa, usa 0 sin avisar; `guion.test.tsx` renderiza `Miembro` solo con `movil=false`. Contenido, para la revisión de la persona: en móvil la voz de Álvaro nombra empleadores que la página esconde tras «Ver 2 más».

- **Tarkor sin anillo** (2026-11-17, la persona: «realmente encaja un anillo con tarkor?», «un colmillo flotando en el agua?»): la OG 24 (q932) y el icono 23 son un anillo que no sale del juego. Pedidos al generador 24c (colmillos atados con cordón y cuenta `#E0703A`, a la deriva) y 23c (colmillo en línea simple; provisional hasta el logo propio de Tarkor; el banner se queda).
  El 23c ya está (q1417, `icono.svg`, 2026-11-17); falta un retrazado sin escalones (pedido dado). La 24c (q1414) no vale y está pedida otra vez; al llegar: `tools/og/fuentes/tarkor/og-base.png`, `ogAlt` y alt de la vista previa en es/gl/en y fila en `docs/marca.md`.

- **Voz de lectura** (2026-11-17, la persona: «no me gusta nada de nada para leer los textos»): pedida al generador de voces una femenina de castellano de España, limpia (`lectora-es`, Qwen3-TTS VoiceDesign). El generador está en F5 y aún no entrega voces (F3).

- **Leves de la auditoría completa del 2026-11-14** (informe: `docs/records/auditoria-2026-11-14.md`): imágenes sin `srcset`; tema sin `prefers-color-scheme` cuando no hay uno guardado, sin `forced-colors` ni `prefers-contrast`; celdas huérfanas, collage del hero a 768 px y safe areas; /muro sin página estática; zonas de Tarkor en gallego (contrastar con su glosario);
  contar de verdad los tests de Tarkor e IG; scroll al cambiar de idioma aproximado; sin medir el foco de la galería y el visor ni el submenú con toque real; tests nuevos sin `red-without-fix.sh`; Safari, Firefox y un dispositivo real, a comprobar por la persona.
  Leves del `/code-review` del bloque (2026-11-14, no se vuelven a revisar en este cambio): el título de Inicio repite el de `FIJAS` de `scripts/paginas-estaticas.mjs` en vez de una sola fuente; varios tests de `accesibilidad.test.tsx` leen el texto del fuente en vez de probar el comportamiento (sin jsdom).

- **Diagramas de workflow con la 0.6.0** (2026-11-14, `/gw-portal`): `gw-subagentes`, `gw-sesion` y `gw-pre-push` piden rehacer su estructura (piezas nuevas de la 0.6.0); pide código o imagen, no hecho.

- **Decisiones del `/gw-update` 0.7.0** (2026-11-16, la persona): se aplica todo (copias del flujo, `.githooks/`, agente `gw-reviewer`); `AGENTS.md` toma los tres cambios de la plantilla (`ci-status.py`, gancho `Stop`, `pendingFile` al revisor); «Pendiente» sale de la bitácora a este archivo (`pendingFile`); los avisos de nombres viejos se dejan (ver `.claude/gw/gw-update.md`).
  `check` añade `ci-local.py --validate`. `doctor.py`: WARN de `AGENTS.md` con 197 líneas y `gw-seo` sin versión.

- **Decisiones del `/gw-update` 0.6.0** (2026-11-14): `check.yml` pasa a `ownedFiles` en `.claude/gw.json` (la persona: «En este caso sí», 2026-11-14): lleva pasos propios del portal (Node 22, caché de npm, build) y `apply.py --check` sale ya en 0; para no perder los cambios de la plantilla del CI, `.claude/gw/gw-update.md` pide compararla a mano en cada `/gw-update`.
  El libro de tokens (`docs/metrics/ledger.jsonl`, lo escribe el gancho `Stop`) ya lleva `merge=union` en `.gitattributes` (la persona: «Sí, añádelo», 2026-11-14; el flujo lo traerá a los proyectos en la 0.7, B32).
  `doctor.py` avisa (WARN): `AGENTS.md` con 194 líneas (aviso desde 150), tests de `gw-media-content`, `gw-opt-tokens`, `gw-portal` y `gw-seo` que el check no corre, y `gw-seo` sin versión.
  `apply.py` lista nombres viejos (`recoger.py`, `docs/traspaso.md`, `docs/registros`, `docs/difusion`) en `gw-portal`, `docs/desarrollo.md`, `src/data/tipos.ts` y la ficha de workflow: parte puede ser a propósito (`gw-portal` lee repos que pueden seguir con esos nombres).

- **Ficha de Galivelop Developer, cuando se cree** (2026-11-11): su portada es el barco de papel sobre mar con olas, ya en `public/proyectos/galivelop-developer/portada.webp` y `portada-mini.webp`; esa imagen es solo de Developer (ver `docs/marca.md`, fila 15 Developer).

- **Leves de la revisión de la segunda tanda del 2026-11-14** (no se vuelven a revisar en este cambio): `TarjetaProducto` no mira `iconoPropio` (Voice saldría con su icono de lucide si pasa a producto); el icono de Voice lleva sus colores fijos y no sigue el tema (aceptado hasta que llegue el de contorno).

- **Leves de la revisión de la entrega del 2026-11-14** (no se vuelven a revisar en este cambio): la banda 29 de `Proyecto.tsx` sigue con su propio par de imágenes y sus selectores en vez de `ImagenTema` (2026-11-14: ya lo usan formularios, 404 y avisos; a la banda le falta el `srcSet`); ningún test comprueba que se vea una sola imagen por tema (que existan, sí: `marca.test.ts`, 2026-11-14).

- **Repaso de toda la web** (2026-11-11), sin arreglar: (b) `npm run medir` da 23 px de alto al enlace del título de las tarjetas de proyecto en el inicio, pero su `::after` hace clicable la tarjeta entera: falso positivo de la medida, a enseñarle a ignorarlo;
  (c) `npm run seo` avisa de títulos iguales en es y gl («Equipo», «Aviso legal»), a propósito (`/productos` ya es una página real, 2026-11-24).
- **Decisiones de la auditoría del 2026-11-09**, lo que queda (la persona, 2026-11-09): (4) **no** se quitan `fases`/`siguiente` de `proximamente.json` (decidido, 2026-11-09); (5) **verificado** contra los repos (2026-11-09): Galivelop IG pasa a 0.4.1 (etiqueta `v0.4.1`, CHANGELOG 2026-11-06;
  botón, enlace y texto de estado) y el workflow a **1914** pruebas (regla CIFRA DE PRUEBAS sobre `v0.5.1`); Tarkor se deja con sus tres hitos en `curso` (su bitácora `docs/records/traspaso.md`: 0.1 y 0.2 abiertos solo por lo que espera a Álvaro, 0.3 con fases D-E a medias aunque no es el frente actual);
  **toVeriAI verificado** (2026-11-10, con el repo en la sesión): son 5 proveedores en rotación y la lista de la ficha tiene esos 5; no había lista de 6. Queda para la persona: el hito 1.12 se llama en la ficha «Capturas estables y VeriAI» y en el roadmap «Datos de entrenamiento»;
  (6) y (8) **aprobados** por la persona («Apruebo todo, sobre la 8 hay que seguir lo que dice la marca», 2026-11-09). (6) **hecho**: `src/components/Enlace.tsx` con un `Link` que añade la barra final y un test que impide importar `Link`/`NavLink` de react-router-dom (e68a9c0). (8) **hecho**: carga por ruta (ver «JS inicial recortado» en «Para la próxima publicación»;
  leve: si falla la red al pedir una ficha se ve «no encontrado» en vez de un error); formas según la regla 3 (foto de miembro cuadrada con chaflán, icono de próximamente, puntos de la barra de ventana y de etapas rectos; solo `.estado-punto` sigue circular) y rejillas «A fondo»/características de 12 subcolumnas sin celdas huérfanas (ff04f12); el bloque Equipo ya usaba las fotos.
  Leve: el filete celeste de la foto de miembro no sigue la diagonal del chaflán. El 404 en gallego e inglés no se ha mirado en captura.
- **Diagramas y animación del workflow** (la persona, 2026-11-04, tras el paso a `main`): el relevo entre sesiones (también animado: SVG con reposo para `prefers-reduced-motion`, que es código), las tres fases antes de `main`, la curva de gasto y el selector. Prototipo de variantes primero; guion y animación con el modelo grande, dibujo con el barato.
  **Diseño hecho** (2026-11-04): dos animaciones paso a paso (relevo y camino a `main`), galería de 7 a 3 imágenes; espera la decisión de la persona.
  **Storyboard con la marca** (2026-11-09, pedido por la persona): republicado en https://claude.ai/artifact/SEz8PBgLLi8g2YaUF459Km con tokens, fuentes y formas de `docs/marca.md`, steppers reales (pestañas, Reproducir una vez, reposo al final), composición móvil propia y las recomendaciones de las 10 preguntas aplicadas. Respuestas de la persona (2026-11-09): figura en celeste hondo, sí;
  `--ok-texto` se oficializa; fase 2 «opcional en cambios pequeños» y curva sin cifras, sí; el fallo sin rojo no se leía, así que se usa un token nuevo `--peligro` (magenta de los peligros de las cartas náuticas: claro `#a3135f`, oscuro `#f27ab0`, ≥6,5:1); `--peligro` y `--ok-texto` van a la tabla de `docs/marca.md` al implementarlo.
  Versión 3, tras ver cortes en el móvil: margen interior en móvil, ninguna línea cruza texto, commits de git rotulados, la animación 1 partida en «Trabajar» (4 pasos) y «Relevo» (4), tres pestañas (**aprobado por la persona** el 2026-11-09: «Me convence… lo aplicas», con pestañas). Comprobado con Pixel 5, iPhone SE y 320 px y la viewport de móvil real.
- **La persona: `CLAUDE_CODE_AUTO_COMPACT_WINDOW=200000` en las variables del entorno de la nube** (T1 de la retro del 2026-10-31): hoy no estaba y el contexto medio fue de 225k.
- **Ideas de `elayadesign/ai-design-skills` y `redesign-skill`** (aprobadas el 2026-10-30; aplicadas el mismo día en
  la rama `ccr-83ea043c-r1gbyp`): hechas las palabras de relleno (`src/i18n/relleno.test.ts`), `text-wrap`, respuesta
  al pulsar, `--curva` a 200 ms, escala `--z-*`, radios anidados y mensajes del sistema en `REVIEW.md` y
  `designReferences`. **Quedan:** (a) ~~aviso legal o privacidad en el pie~~ hecho el 2026-10-31 (ver «Hecho»); queda la consulta
  de la LSSI-CE de más abajo (fase 5 de la ADR 0002); (b) la FAQ con JSON-LD **no se hace**: Google retiró ese
  resultado enriquecido (ver `docs/investigacion/seo-indexacion-previews.md`); (c) prototipo de la frase que se
  ilumina al hacer scroll, si la persona lo quiere; (d) mirar caso por caso los 7 `uppercase` y que los botones de
  Productos y Próximamente queden alineados abajo con textos largos en gl y en.
- **SEO, a mano (la persona)** (2026-10-30, `docs/investigacion/seo-indexacion-previews.md`): en Search Console, enviar
  `sitemap.xml` e inspeccionar la portada y las fichas nuevas tras cada publicación importante; dar de alta el sitio
  en Bing Webmaster Tools importándolo desde Search Console; tras cambiar una tarjeta, refrescarla en el Sharing
  Debugger de Facebook, el Post Inspector de LinkedIn y `@WebpageBot` de Telegram. **Decisiones suyas:** dominio
  propio (cambia todas las URL: cuanto antes, mejor), política de rastreadores de IA en `robots.txt`, y página y feed
  por pieza del muro cuando haya publicaciones.
- **No se puede (la persona, 2026-11-24, Q-22: en Claude en la nube los conectores no se desactivan):** ~~quitar del entorno del portal los conectores que no usa~~ (P2 de la retro del 2026-11-16, aprobada): 75k de los 86k de arranque son sistema, herramientas y MCP (Claude Docs, entre otros); ~10-20k menos por llamada. Se reactivan si una tarea los pide.
- **Abrir la sesión desde la carpeta del repo y en un entorno solo con el portal** (P1 de la retro de SEO, 2026-10-30, aprobada): la del 2026-10-30 se abrió en `/home/user` con cuatro repos, sin `.claude/settings.json` (sin tope de compactación: contexto medio de 194k y techo de 340k). Lo hace la persona al crear la sesión.
- **Por pedir a la persona en otro momento: logos de la trayectoria y la formación de Raquel** (2026-10-26; la persona lo deja así por ahora, no se le vuelve a pedir en esta tarea): faltan Seidor, IES Fernando Wirtz (formación), Tokio School y la UDC, que salen con su inicial.
  No están en el repo de toVeriAI (solo tiene los suyos) y sus webs no se pueden bajar desde la nube: la política de red del entorno las bloquea (403 en seidor.com, tokioschool.com, udc.es, edu.xunta.gal, commons.wikimedia.org) y argaquest.fernandowirtz.com no resuelve. Que la persona mande las imágenes o abra esos dominios en la red del entorno;
  van a `public/equipo/empresas/<nombre>.webp` (88×88) y al campo `logo` de cada entrada.
- **Por pedir a la persona en otro momento: datos de Álvaro y siguiente versión de la página de miembro** (la persona lo deja para después, 2026-10-26; se le recuerda junto con los logos de Raquel): la `descripcion` de cada puesto de Álvaro (Orienteed, Plexus Tech, Servicio Móvil y Grupo ALUMAN: qué hizo y en qué puesto;
  la persona la da en castellano y la sesión hace gl y en) y los logos de las empresas en `public/equipo/empresas/` (la red del contenedor no llega a sus webs: los pasa la persona). Opcional: apartados «Qué hago» y «Cómo trabajo», al estilo de eberna.tech, con textos de la persona.

- **Encargos por miembro, aviso legal** (2026-10-26, la persona): comprobar con fuentes primarias si la LSSI-CE
  pide algo a una web que dice que un miembro colabora por su cuenta (Galivelop no cobra ni intermedia). No se ha
  investigado; no bloquea la publicación, pero queda abierto. El gallego de los textos nuevos, a revisar por un
  hablante.

- «About» del repo en GitHub (descripción, web y topics): lo pone el usuario (el proxy no deja cambiar ajustes del
  repo; pendiente desde el SEO del 2026-10-14).
1. Equipo: redes sociales que se vayan pasando (en `src/data/equipo.json`).
2. Cuando el instalador de Tarkor sea público: añadirlo en `enlaces` de `tarkor.json` y pasar
   el estado si procede.
- **Leves de la revisión de P3 del lector (2026-11-17)** (`ccr-b2d381ed-e10ez8`): (a) `LectorCarga` elige el guion por el último tramo de la ruta sin mirar `pagina`: en un 404 como `/x/tarkor` trae el chunk del lector para nada;
  (b) nada exige que las anclas `anclaGuion` sean únicas en una ficha (dos títulos que solo difieren en tildes o signos chocan) y un nombre sin letras ni cifras da `hito-`; (c) `src/pages/guion.test.tsx` repite la lista de guiones de `src/data/guiones.test.ts` con ruta relativa al cwd; (d) `paginaDe` usa `clave in estaticas` (mejor `Object.hasOwn`) y prefiere ficha a miembro con el mismo id.
  (e) Decidido, no fallo: las anclas de hito llevan versión y nombre; si la tarea semanal le pone versión o cambia el nombre de un hito con enfoque, `guion.test.tsx` falla hasta que se corrige su `ver` (así lo pide `gw-portal`); antes, por posición, resaltaba otro sin avisar.

- **Leves del `/code-review` de la página de GalivelopCode** (2026-11-22, no se vuelven a revisar en este cambio): el JSON-LD `SoftwareApplication` lleva fijos `DeveloperApplication` y `Linux` en `scripts/paginas-estaticas.mjs` (no salen de los datos); `llms.txt` repite el producto en la línea de Equipo y en «Productos»; `public/img/productos/galivelop-developer/icono.svg` no lo usa nada.

- **Barrido de `scripts/paginas-estaticas.mjs`** (retro 2026-11-22, P4, para la próxima versión): `llms.txt` repite el producto en la línea de Equipo y en «Productos». El JSON-LD fijo se queda (la persona, 2026-11-22).
  - Retro 2026-12-08 (P5, aplazada por la persona): junta aquí los leves de `/descargas` en ese script (su JSON-LD y la descripción con «Linux y Windows» a mano); la persona elige cuáles entran. Aprobado el 2026-12-24 (Q-107): se hace con las URLs traducidas; la lista, en la P5 de `retro-2026-12-24-model-atlas-y-fichas.md`.
- **Herramientas de front del flujo 0.9.0** (2026-11-24, retro P6): activadas en la rama (`front/`, ver la bitácora). Queda: capturas de webkit y firefox (sin red aquí; `browsers.main` está vacío), (la escala de tokens de espaciado y letra ya está, 2026-11-24) y las transparencias `rgb(…)`/`color-mix()` sueltas como tokens. Decidido (2026-11-24): las tres, más adelante y como tareas aparte;
  las 11 reglas de estilo de Stylelint siguen desactivadas y el logotipo fuera de axe.
- **Leves del /code-review de front (2026-11-24)**: (a) `front/helpers/a11y.ts` + `front/tests/portal.spec.ts`: `exclude: ['.logo']` quita todas las reglas de axe del logo; mejor descartar solo `color-contrast` dentro de `.logo`.
  (b) `front/tokens.json`: faltan `--reticula`, `--fondo-alterno`, `--superficie-2`, `--texto-3`, `--borde-campo`, `--sobre-peligro`, `--ok-texto`, `--enlace` oscuro, `--velo*`, `--z-*` y `--curva`, y ningún test compara tokens con `:root`; añadirlos y un test de paridad. (c) `front/tokens.json`/`playwright.projects.json`: los breakpoints 390/768/1280 no cubren menos de 390 ni 860-1100 px;
  añadir uno de 360 y otro de ~960. (d) `front/.stylelintrc.json`: `#fff` en `ignoreValues` es incoherente con `var(--blanco)`; sustituirlo por el token y quitar la excepción.
- **Leves del /code-review de la escala de tokens (2026-11-24)**, no se vuelven a revisar en este cambio: (a) `global.css` ~219: el cuerpo pasó de 1.0625rem (17 px) a `--letra-110` (17,6 px) y todo `em` lo hereda; confirmar con la persona o añadir un paso de 1.0625rem, y poner al día la escala de `docs/marca.md` (17 px / 1.6).
  (b) ~3917: el monograma de tecnología pasó de 0.6rem a `--letra-70` (+17 %) en una caja fija de 14 px; un «GWT» puede llenarla. (c) ~1300, ~3655 y otros: `--espacio-1` se anuncia «solo para filetes» y se usa en rellenos, márgenes y huecos; pasar a `--espacio-2` o quitar la restricción. (d) ~6266: la cabecera de producto usa `--espacio-columnas` y `--espacio-tarjeta` como relleno vertical;
  mejor `--espacio-bloque(-corto)` o un token propio.
- **Leves del /code-review del bloque 38f84d9..a9fbd66 (2026-11-25)**, no se vuelven a revisar en este bloque: (a) hecho (2026-11-25, retro R1: tokens `--foco-*` y Stylelint en `outline-offset`). (b) `scripts/paginas-estaticas.mjs` ~419: la página estática de producto pinta solo la figura clara (sin JS en oscuro se ve la clara hasta hidratar); aceptable, apuntado.
  (c) `Producto.tsx` ~177: `loading="lazy"` redundante con el de `ImagenTema`.
- **Leves de la revisión del bloque del diario (ea2f08e..d6ef49a, 2026-11-26)**, no se vuelven a revisar en este bloque: (a) `scripts/paginas-estaticas.mjs`:297: `fecha` sirve de `lastmod` siempre, corregir una entrada ya publicada no lo mueve (`masReciente(e.fecha, fechaGit(...))` o un `actualizado` con `dateModified`).
  (b) `src/pages/EntradaDiario.tsx`:42: con `useFicha` en `error` la figura queda vacía, sin `reintentar`. (c) `src/pages/EntradaDiario.tsx`:80: `leerAncla` descodifica dos veces el slug que `useParams` ya descodificó (`/diario/foo%2520bar`); usar `buscarEntrada(slug)`.
  (d) `scripts/paginas-estaticas.mjs`:781: sin novedades ni piezas, `FECHA_FIJA.novedades` es `undefined` y el feed sale con `<updated>undefinedT00:00:00Z</updated>`. (e) `tools/og/producto.html`:47: el pie lleva `zeldris.github.io/Portal-Galivelop` a mano en vez de `SITIO`; pasarlo en los datos de `pintar` antes del dominio propio (Q-30).
  (f) `src/estilos/diario.css`:22-45: el botón «Proyectos» (`.submenu-boton`) no recibe la letra, el tracking ni el padding menores entre 1101 y 1152 px.
- 2026-11-25 · Revisión de la ficha de requisitos (fff9dcc), leve: ningún test de `src/estatico.test.ts` comprueba que la página estática de un producto lleve el `<h2>` y el `<dl>` de «Requisitos mínimos».
- **Leves de la revisión del diario nuevo (aed2ae6..5eb2714, 2026-11-27)**, no se vuelven a revisar en este bloque: (a) siete direcciones publicadas del diario viejo dan 404 (lo pidió la persona; confirmarlo antes de `main`). (b) `src/pages/EntradaDiario.tsx`:~121: la `key` de la galería es `g.src`, duplicada si una imagen se repite.
  (c) `src/data/diario.ts`:~61: `miniDe` solo sabe de `.webp`; el test debería exigir `\.webp$`.
  (d) comentarios viejos en `src/pages/diario.test.tsx`:22 y `src/estatico.test.ts`:369. (e) `src/estatico.test.ts`: sin tests del HTML estático para el tipo ni el og:image de la entrada.
- **Leves de la revisión del índice y del metatexto (2026-11-28)**, no se vuelven a revisar en este bloque: (a) `src/data/metatexto.ts`:~13: faltan versiones en gallego e inglés de algunas frases («é canon», «is canon», «inventado para o», y «no lo contamos» en inglés).
  (b) `src/data/metatexto.test.ts`:~17: el recorrido salta `media/`, así que `media/source/*.html` (p. ej. `card-en.html`) no se comprueba.
- **Leves de la revisión del lector guiado (2026-12-01)**, no se vuelven a revisar en este cambio: (5) `src/components/Lector.tsx`: `colocar` quita `A_SANGRE` de todo `.guion-enfoque`, que comparten RESALTADO y ENFOCADO; además, no se recalcula al girar o redimensionar.
  (6) `src/estilos/impresion.css`: `html[data-lector-invita] .lector-boton {display:none}` oculta el flotante aunque tenga el foco. (7) `scripts/duracion-audios.mjs`: con ffprobe `N/A` escribe NaN; si falta la carpeta de un idioma, lanza un error a medias; suma MP3 huérfanos; hay que validar antes de escribir.
  (8) Con el lector abierto y en pausa, pulsar la invitación no reanuda. (9) El nombre accesible de `.lector-invita` es largo (mejor `aria-label` y `aria-describedby`). (10) En el hero de inicio, el icono no cambia con hover.
- **Invitación del lector cortada en escritorio bajo (2026-12-01)**: en el inicio a 1440×900 la invitación de la cabecera queda cortada por abajo sin bajar la vista (se vio al hacer la tarjeta de LinkedIn); revisar alto del hero o subir la invitación.
- **Sin tests de DOM del lector (2026-12-01)**: el orden «clic en la invitación con el lector ya montado» se comprobó con un script Playwright de un solo uso (mismo `Audio` para el silencio y el MP3; falla sin el arreglo). Si se añade jsdom o un e2e, convertirlo en test.
- **Leves de la revisión de `claude/publicar-fichas` (2026-12-06)**, no se vuelven a revisar:
  (1) `inicio.json` trozo 02-proyectos dice «siete proyectos debajo» (regrabar con las voces).
  (2) `MENU_COMPACTO_DESDE` y `agruparPorTipo` duplicados en `scripts/paginas-estaticas.mjs` y `src/data/porTipo.ts`.
  (3) `porTipo.test.ts` y el test del menú aceptan el caso vacío/compacto.
  (4) `Proyecto.tsx` «Todos los proyectos» va a `/#proyectos` y el menú a `/proyectos`.
  (5) `filtro.vacio` sin uso en `textos.ts`.
  (6) `TarjetaProxima` ya no pinta `imagen`: quitar el campo, `proxima*.webp` y su pedido.
- **Diario, imagen por idioma (revisión 2026-12-08, `ccr-365f3b87-34eiag`; leve):** `scripts/paginas-estaticas.mjs` repite el sufijo de idioma de `srcDe` (`src/data/diario.ts`) sin test que compare las dos; la figura estática no lleva clases ni el enlace a la imagen entera (es el HTML sin JS). Unificar «subaxentes» en la ficha gallega de Terminal.
- **Leves de la revisión del bloque de `claude/portal-aplicar-1210` (2026-12-11)**, enlace «Ver el código» de próximamente; no se vuelven a revisar:
  (1) `src/estilos/inicio.css` (~485): el comentario de `.tarjeta-proxima` dice «sin hover: no se puede abrir», y ahora lleva un enlace.
  (2) `.proxima-codigo` (~565) sin `padding-block`: objetivo táctil por debajo de 24 px en móvil (WCAG 2.5.8).
  (3) `scripts/paginas-estaticas.mjs` (~506): la lista estática de próximamente no pinta el enlace `codigo` (sin JS no se ve el repo de ADE).
- Prueba intermitente (2026-12-19): «cabecera: a ancho de escritorio, el menú abierto no oculta el lector» (front/tests/portal.spec.ts:188, chromium-escritorio) falló una vez en el pre-push de 1938d95 y pasó al repetir, sin cambios de código; mirar si depende de un tiempo de espera.
- `scripts/monogramas.py` (2026-12-22): vuelve a crear los monogramas de Developer y Evaluator, retirados en c2494b7; siguen en su lista `PROYECTOS` y en `hoja.svg`. Decidir si salen de la lista; mientras, borrar esos dos SVG tras ejecutarlo.
- **Galería con vídeos y sonido (revisión 2026-12-26, `claude/galeria-medios`; leves):**
  (1) Las pestañas (teclado, cambio) y la pausa mutua con la lectura se probaron en navegador, sin test que lo repita: un caso en `front/tests/`.
  (2) `public/proyectos/galivelop-voice-generator/sonidos/lectora-*.mp3` son copia de `public/audio/<idioma>/galivelop-voice-generator/01-cabecera.mp3`: si se regraba esa cabecera, volver a copiarlos y su transcripción.
