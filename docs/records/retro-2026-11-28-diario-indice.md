# Retro 2026-11-28: índice del diario y entrada «Ningún proyecto nace solo»

Lo revisado: lo que va a entrar en `main` desde `ccr-b5664d58-ozb4cv` (índice del diario 7bb2515, entrada nueva
5995158, cuatro entradas al singular 3dcf9c4, figuras del diario, arreglos de la revisión 1ae1eb5) y la bitácora.
Incluye la medida de `gw-opt-tokens` de la sesión (555 llamadas, 12 compactaciones, contexto medio 126k).

**Estado:** aprobada por la persona («Apruebo tus recomendaciones», 2026-11-28) y aplicada: P2, P3, P4, T1, T2 y T3.
P1 aplicada de otra forma (abajo). T4 queda en manos de la persona (conector del entorno).

## Qué pasó

- La revisión de fase 1 encontró 5 medios y 5 leves; 8 arreglados en 1ae1eb5 (`Findings: 8`), 2 a `pending.md`.
- Dos de los medios los tendría que haber parado una comprobación: un `\b` tras «ó»/«é» en `metatexto.ts` (en JS
  `\b` solo ve letras ASCII) y tests que dependían del número de entradas reales (romperían la publicación del
  domingo al llegar a 10).
- `diario.css` llevó `2px` y `3px` sueltos hasta que se corrió `front.py run full`: Stylelint no está en
  `npm run check` ni en el `pre-push` de rama, solo en el CI.

## Propuestas (por gravedad)

### P1. Stylelint en `npm run check` (proyecto, comprobación)

Al aplicarla: no entra en `npm run check`. Stylelint no está en el `node_modules` del proyecto (`front.py` lo instala
fuera del árbol), el paso «Check» del CI corre antes de esa instalación y `front.py run fast` añade ~24 s con
Playwright a cada check. El CI ya lo pasa en cada push de rama (`front.py run full`); el hueco es el `pre-push` de
rama, que es del flujo: va a `## For Galivelop-workflow`.

Qué cambia: `package.json`, `check` añade `stylelint "src/**/*.css"` (o la orden que ya usa `front.py`). Coste:
unos segundos por check. Riesgo: ninguno; hoy el fallo solo aparece en el CI o al correr `front.py` a mano.

### P2. Ningún patrón de `metatexto.ts` con `\b` (proyecto, comprobación)

Qué cambia: un test en `src/data/metatexto.test.ts` que recorre los patrones y falla si su `source` contiene `\b`
(los límites van con `(?<![\p{L}\d])`/`(?![\p{L}\d])` y la bandera `u`). Mecánico: no depende de que el revisor lo vea.

### P3. Los tests no cuentan el contenido real (proyecto, `REVIEW.md`)

Qué cambia: una regla en `REVIEW.md`: un test de lógica usa datos sintéticos; sobre los datos reales solo pruebas de
humo que no cambien al añadir una entrada o una ficha (la tarea semanal las añade sin revisar código). Criterio, no
mecánico: va al revisor.

### P4. `review-scope.py` sin copia del flujo (flujo)

Va a `## For Galivelop-workflow`.

## Ahorro de tokens (`gw-opt-tokens`)

- **T1. Bitácora por debajo de 20.000 caracteres ahora** (`handoff.py done`): se leyó 71 veces (1,5M arrastrados),
  sobre todo tras cada compactación. Riesgo: ninguno; lo movido sigue en «Hecho».
- **T2. Piezas de `gw-media-content-now` en un `gw-worker`**: las fichas y notas de `docs/media/` leídas enteras en
  la principal arrastraron ~1,5M (las cuatro lecturas más caras de la sesión). La principal lee solo los textos de
  `sheet.md` con `grep`. Riesgo: el tono; contrapeso: la principal revisa cada texto antes de darlo por bueno.
- **T3. `/clear` al cerrar cada tarea**: la regla ya existe; esta sesión encadenó cuatro tareas (piezas, índice,
  entrada, singular) con 12 compactaciones y 126k de media. No es regla nueva: cumplirla.
- **T4. Arranque fijo de ~84k por llamada (66 % de la entrada)**: herramientas y conectores. Si el conector de
  documentos (Claude Docs) no se usa en el portal, quitarlo del entorno lo baja en cada llamada. Lo decide la persona.

## For Galivelop-workflow

- `.githooks/pre-push`: en un push a una rama que no es la protegida, si el diff toca algún `front.stylelintFiles`,
  correr solo Stylelint (sin Playwright), para que un valor suelto no espere al CI (retro P1).

- `review-scope.py` exige una copia del flujo en la versión instalada; sin ella, el alcance de la revisión se hizo a
  mano. Propuesta: sin copia, usar la lista `vendored` de `.claude/gw.json` y avisar.
- `gw-opt-tokens`: cuando el contexto medio pasa de 120k y hay más de 8 compactaciones, el informe propone de oficio
  partir la sesión por tareas.
