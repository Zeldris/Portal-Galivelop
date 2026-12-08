# Retro 2026-12-08: página `/descargas`

Rama `claude/gvsd`, commits b6cff40..af005b9 (plan, tipo y tests, página, botón en la ficha, arreglos de la revisión,
etiqueta «Para tu sistema»). Incluye la medida de `gw-opt-tokens`.

**Estado:** aprobada y aplicada (P1, P2, P3, P4 y P6, «seguimos tus recomendaciones», 2026-12-08); P5 aplazada a
la próxima versión. P4 y lo de `ci-status.py` quedan en «For Galivelop-workflow» para `gw-harvest`.

## Medida (gw-opt-tokens)

- Principal (Opus): 61 llamadas, contexto medio 94k (techo 131k), 5,7M de entrada; arranque fijo 16k por llamada (18 %).
- Subagentes: implementación (`gw-worker` Sonnet) 35 llamadas, 2,9M; revisión (`gw-reviewer` + su `/code-review`,
  Opus) 1,3M; arreglos (`gw-worker` Sonnet) 0,4M. Total sesión + subagentes: 10,3M de entrada.
- Lo más arrastrado en la principal: la exploración de «cómo añadir una página» (`sed -n 80,212p docs/desarrollo.md`
  + `src/rutas.ts`, 288k); cuatro capturas (~100k); ~8 llamadas solo para esperar el CI de commits de bitácora.

## Propuestas

### P1. Leer solo la sección de `docs/desarrollo.md` que toca (proyecto; gasto)

`docs/desarrollo.md` se leyó 3 veces (187k arrastrados); la lectura de 80-212 traía «Añadir un producto», que no
hacía falta. Nota en `.claude/gw/gw-opt-tokens.md`: `sed -n '/^## Añadir una página/,/^## /p' docs/desarrollo.md`
(una sección por su título), como ya se hace con la bitácora. Ahorro: ~150-200k por sesión de diseño. Riesgo: ninguno.

### P2. Playwright fijo en la máquina para las capturas (proyecto; información y gasto)

`npm run capturas` falló sin Playwright: una llamada fallida, una instalación en la carpeta temporal y luego
`NODE_PATH` a mano en cada orden (~3 llamadas, ~280k). Instalarlo una vez en `~/.local/node-tools` y que
`tools/qa/capturas.cjs` y `medir-paginas.cjs` lo busquen allí además de en `/opt/node-tools`. Coste: dos líneas y
una instalación. Riesgo: ninguno (en la nube sigue igual).

### P3. Hoja de capturas en vez de imágenes sueltas (proyecto; gasto)

Leí escritorio y móvil por separado y luego compuse una hoja con `ffmpeg` a mano. `capturas.cjs --hoja` ya lo hace
para páginas enteras, pero no para una sección (`#galivelop-terminal`). Que `--hoja` acepte un selector. Ahorro:
~50k por revisión visual. Riesgo: una miniatura puede esconder un fallo pequeño; la grande se abre si la hoja duda
(ya es la regla).

### P4. No esperar el CI de un commit que solo toca la bitácora (al flujo; gasto)

El gancho `Stop` pidió esperar el CI tras cada subida de solo `docs/handoff.md`/`docs/questions.md` (tres veces,
~8 llamadas a ~94k: ~0,7M). Ese CI no comprueba nada nuevo. Ver «For Galivelop-workflow».

### P5. Barrido de leves de `scripts/paginas-estaticas.mjs` (proyecto; cierre de bloque)

Es el script con más leves abiertos en `docs/records/pending.md` (11 menciones, entre ellas el JSON-LD de
`/descargas` y su descripción con «Linux y Windows» a mano). Propuesta: una tarea para la próxima versión que los
limpie todos juntos; la persona elige cuáles entran. (El proyecto no tiene `plan`: el id se pone a mano.)

### P6. `front.py run fast` antes de subir un cambio de CSS (proyecto; comprobaciones)

Un `16px` suelto en `src/estilos/descargas.css` pasó `npm run check` y lo paró stylelint en el `pre-push`: tres
subidas fallidas y ~10 llamadas. El encargo de un subagente que toque `src/estilos/` y la sesión que lo retoque
corren `python3 .claude/gw/scripts/front.py run fast` antes del commit; o, mejor, `npm run check` incluye
`stylelint` (rápido) y deja las pruebas de Playwright al `pre-push`. Riesgo: ninguno; el check tarda unos segundos más.

### Lo que funcionó

- Plan cerrado en `docs/records/plan-descargas.md` antes de repartir: el `gw-worker` Sonnet hizo los tres pasos sin
  volver a preguntar.
- La revisión encontró el texto con la cifra a mano («un instalador» con tres archivos) y la regla que faltaba en
  `gw-portal` para que la publicación del domingo no se rompa sola.
- La captura tras los arreglos vio lo que el test no ve: «Para tu sistema» partido en móvil, morado sobre azul.

## For Galivelop-workflow

- **`before-stop.py`: no pedir la espera del CI cuando lo subido solo toca la bitácora, las preguntas o el ledger**
  (rutas de `log`, `questions.path` y métricas): en esta sesión fueron ~0,7M de entrada sin comprobar nada.
- **`ci-status.py`: aceptar el sha como argumento posicional** o decirlo en el aviso del gancho: `--wait <sha>` falló
  por uso (una llamada perdida).
