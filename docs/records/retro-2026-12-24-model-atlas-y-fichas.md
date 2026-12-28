# Retro 2026-12-24: Model Atlas, fichas de Share Dealer y Marketplace

Rama `claude/model-atlas-pagina`, commits 5a9ffba..a954bb1 (26; 154 archivos, +4653/−394). Incluye la medida de
`gw-opt-tokens`.

**Estado:** aprobada (la persona, 2026-12-24: «seguimos tus recomendaciones»; Q-103 a Q-107). P1, P2 y P4 aplicadas; P3
aplicada con `gvrun` en vez de `TMPDIR` («para lo del disco tienes que activar gvrun»); P5 aprobada para después de `main`.

## Medida (gw-opt-tokens)

Cinco sesiones, del 2026-12-22 al 2026-12-24 (las del 19 y el 20 no están medidas):

| | Llamadas | Entrada |
|---|---:|---:|
| Sesión principal (Opus 5.6) | 239 | 28,2M |
| Subagentes de revisión (Opus 5.6), 4 revisiones | 69 | 8,7M |
| Los demás subagentes (Sonnet 5.6 y uno de Haiku 5.5) | 66 | 4,8M |

- Contexto medio de la principal: 118k por llamada (entre 111k y 124k), por debajo del umbral de 150k; 7 compactaciones.
- **Cada revisión se pagó dos veces:** `gw-reviewer` lanza `/code-review`, que abre su propio agente, y mientras tanto
  lee el mismo diff. El agente interior gastó 4,9M y el `gw-reviewer`, 3,9M.
- Subidas: seis rechazos del `pre-push` sin fallo conocido en lo que se subía: cuatro por límites de tiempo con la
  máquina cargada, uno por la cuota de `/tmp` y uno (601b01c, 8 pruebas de navegador que pasaron en la siguiente
  subida) cuya causa no se llegó a ver. Además, unas nueve horas con una subida que no había arrancado (2026-12-22).

## Propuestas

### P1. Corregir «Pronto, Galivelop Marketplace…» antes de `main` (proyecto; texto publicado)

`scripts/paginas-estaticas.mjs:185-187`: la descripción de `/descargas` (la que enseñan los buscadores y las vistas
previas) dice en es/gl/en que Marketplace llegará «pronto», y esta subida lo publica como ficha, en beta y enlazado.
Estaba apuntado como leve desde el 2026-12-15. Coste: tres frases. Riesgo: ninguno.

### P2. Una sola lectura del diff por revisión (proyecto y flujo; gasto)

Nota en `.claude/gw/gw-orchestrate-dealer.md`, que se lee antes de lanzar un subagente: el encargo del `gw-reviewer`
dice que lance `/code-review`, espere y abra solo las líneas de cada hallazgo para comprobarlo. Ahorro estimado: unos
0,6M por revisión (2,4M en este periodo). Riesgo: se pierde la segunda lectura completa. En las dos revisiones
comparadas (atlas y último bloque) los hallazgos principales coinciden, pero no se puede saber cuáles habría visto el
`gw-reviewer` solo. Contrapeso: sigue comprobando cada hallazgo ejecutándolo, y en un cambio de riesgo alto el encargo
pide la lectura completa.

### P3. El control de subida, en el disco y no en `/tmp` (proyecto, esta máquina)

`/tmp` está en memoria y tiene cuota: la subida de 023ee14 falló al construir la web allí, y desde entonces se pone
`TMPDIR=$HOME/.cache/portal-push-tmp` a mano. Fijarlo en `env` de `.claude/settings.local.json`, junto al `PATH`.
Riesgo: ocupa disco (quedan 29 GB); la carpeta se puede vaciar cuando se quiera.

**Aplicada con `gvrun`:** `checkWrapper` en `.claude/gw.json` pide una plaza de CPU antes de cada orden del check, como en
los otros repos; si `gvrun` falta, sigue; si falla, avisa y sigue. Lo que no cubre: `gvrun` no cambia dónde se escriben los
temporales (la subida sigue con `TMPDIR` en el disco, a mano), y las pruebas de navegador del `pre-push` corren sin turno.

### P4. Que el check avise de una prueba que depende del contenido publicado (proyecto; comprobaciones)

La regla de `REVIEW.md:153` (lógica con datos sintéticos) se rompió dos veces en esta rama (`atlas.test.ts` y
`guion-duracion.test.mjs`), y cualquiera de las dos podía parar la publicación del domingo. Las vio la revisión, a
costa de una ronda de arreglos cada vez. Prueba nueva: lista de los archivos de test que leen contenido real (hoy, 30);
uno nuevo fuera de la lista (41 al aplicarla, contando los que importan módulos de contenido) falla con un mensaje que cita la regla. Coste: unas 30 líneas. Riesgo: un paso más al
añadir una prueba legítima; no juzga si la prueba es buena, solo obliga a decidirlo.

### P5. Barrido de `scripts/paginas-estaticas.mjs`, junto a las URLs traducidas (proyecto; cierre de bloque)

Es el script con más leves abiertos (13 menciones en `pending.md`), y las dos tareas siguientes, URLs traducidas y
código muerto de productos, lo tocan igualmente. Entrarían (la P1 va aparte):

1. JSON-LD de `/descargas` y de producto con `DeveloperApplication` y `Linux` fijos: sacarlos de la ficha. El de
   producto se dejó fijo por decisión de la persona (2026-11-22): solo si cambia de idea.
2. «Linux y Windows» a mano en `/descargas` y en `llms.txt`.
3. `conCodigo` sin prueba en la página estática.
4. La descripción de Novedades habla del muro aunque esté oculto.
5. El título de Inicio, repetido en `FIJAS`.
6. `llms.txt` repite el producto en Equipo y en «Productos».
7. `lastmod` de una entrada del diario no se mueve al corregirla.
8. El feed sale con fecha `undefined` si no hay novedades ni piezas.
9. `MENU_COMPACTO_DESDE` y `agruparPorTipo`, duplicados con `porTipo.ts`.
10. El sufijo de idioma de las figuras del diario, repetido sin prueba que compare.
11. La lista estática de próximamente no pinta el enlace al código.
12. Comentario obsoleto en `DE_PASO`.
13. La página estática de producto solo pinta la figura clara: se va con el código muerto.
14. La descripción de `/descargas` pasa de los 160 caracteres recomendados (163 a 171, según el idioma).

El proyecto no tiene `plan`: el id se pone a mano al abrir la tarea.

### Lo que funcionó

- Las pruebas de navegador esperan a que React monte (e058a97) y los límites de tiempo son realistas (3e40c56,
  be1e090): desde entonces, ninguna subida rechazada por tiempo.
- La revisión del atlas encontró cinco medios, dos de ellos capaces de parar la publicación del domingo.
- Fichas, lecturas de repos y arreglos fueron a `gw-worker` en Sonnet o Haiku; Opus se quedó con decidir y revisar.

## For Galivelop-workflow

- **`gw-reviewer.md` se contradice:** pide correr `/code-review` y también no lanzar revisores anidados, pero
  `/code-review` siempre abre uno. Elegir: o revisa él con `REVIEW.md`, o lanza `/code-review` y solo comprueba.
- **`before-stop.py`:** con commits sin subir, decir si hay de verdad un `push.sh` en marcha (el candado del check). El
  2026-12-22 una orden que esperaba a un commit con el título mal cortado se dio por subida durante unas nueve horas.
- **`push.sh` detrás de otras órdenes** (`| tail`, `; git ls-remote`) deja la tarea en código 0 aunque el `pre-push`
  rechace: que la guía pida lanzarlo solo, con su salida a un archivo.
- **`measure.py --since`:** sumar todas las sesiones de la rama en el periodo; hoy mide una y avisa, y hubo que
  lanzarlo cinco veces y sumar a mano.
- **`pre-push`: `checkWrapper` no cubre `front.py run fast`**, que es lo que más carga la máquina y lo que falló por
  tiempo. Envolver la subida entera no vale: un `gvrun hold cpu` dentro de otro espera otra plaza y, si no la hay, se
  bloquea (probado el 2026-12-24 con una plaza).
