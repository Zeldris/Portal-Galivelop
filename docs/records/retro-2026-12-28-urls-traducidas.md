# Retro 2026-12-28: URLs traducidas y fuera las páginas de producto

Rama `claude/urls-traducidas`. Incluye la medida de `gw-opt-tokens`.

**Estado:** aprobada y aplicada (P1, P2 y P3; la persona, 2026-12-28: «seguimos tus recomendaciones»).

## Medida (gw-opt-tokens)

El registro disponible solo cubre el cierre (desde el 2026-12-28 07:27 UTC, antes de la revisión final):
46 llamadas en la principal, 4,9M de entrada, 107k de contexto medio, sin compactaciones; 4 subagentes, 9,7M.
La revisión final, fuera de esa medida: `gw-reviewer` ~164k tokens propios y el agente de `/code-review` ~59k
(7 min 23 s). Sus tests tardaron 14 min 45 s, casi todo esperando turno en `gvrun`.

## Propuestas

### P1. Una prueba que avise de documentos que citan archivos que no existen (proyecto)

`GLOSSARY.md` seguía describiendo `src/data/productos/<slug>.json` tras borrarlo, y el barrido no lo vio. Una prueba
que mire las rutas `src/…` y `scripts/…` citadas en `GLOSSARY.md`, `AGENTS.md` y `docs/desarrollo.md` (saltando las
que llevan `<…>` o `*`) y falle si alguna no existe. Con `<slug>` no lo habría cazado: cazaría las rutas concretas.
Coste: unas 20 líneas. Riesgo: ninguno para la web.

### P2. El encargo del revisor dice que el check ya pasó (proyecto; gasto)

Añadir a `.claude/gw/gw-orchestrate-dealer.md`: el encargo nombra el commit con el check en verde y pide no repetir
la tanda entera, solo lo que sirva para comprobar un hallazgo. Ahorra ~15 min de espera por revisión. Riesgo: un
fallo que solo saliera al repetir; lo cubre el `pre-push`.

### P3. Los avisos conocidos de `/productos`, apuntados en la nota de `gw-seo` (proyecto)

Sus 18 errores (`canonical-other-site`, `description-missing`) se vuelven a juzgar en cada pasada. Apuntarlos como
aceptados. Riesgo: ninguno; `npm run seo` sigue en rojo, porque la nota no cambia el script.

## Sin propuesta

- **Un revisor o dos** (retro 2026-12-26, P2; primera rama de la prueba, de riesgo alto, con los dos): la lectura del
  `gw-reviewer` dio 2 leves; `/code-review`, un nit descartado. Falta la segunda rama antes de decidir.
