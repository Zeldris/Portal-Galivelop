# Retro 2026-12-06 — publicación partida (`claude/publicar-fichas`)

**Estado:** decidida por la persona (seguir las recomendaciones): 2, 3 y 5 aplicadas; 1 retirada (diagnóstico erróneo); 4 aplazada al flujo (queda en «For Galivelop-workflow»); 6 aplazada.

Revisado: los commits de la rama y la bitácora. Medida de gasto (`gw-opt-tokens`, desde la compactación): 34 llamadas,
contexto medio 85k, 97 % en caché; la revisión de código, un subagente de 29 llamadas, 3,2M de entrada y 34k de arranque.

## Propuestas (de más a menos útil)

1. **(Retirada al aplicar.)** El rojo de `estatico.test.ts` no era un `dist/` viejo: el test usa su propio `dist` temporal y daba por hecho que el menú lleva miniaturas, y con 8 o más fichas es compacto. Ya está corregido; no hay nada que añadir.
2. **Un test exigía borradores que ya no existen** (proyecto). `porTipo.test.ts` pedía fichas en `docs/records/pendiente-*`;
   al publicarlas, el `pre-push` se puso rojo y se perdió una subida. Propuesta: en `docs/desarrollo.md`, pasos de «añadir
   un proyecto», una línea: «al publicar un borrador, comprueba los tests que leen `pendiente-*`». La revisión ya apuntó el
   remate (test que se apaga solo): queda en `pending.md`.
3. **Receta de Pillow y de OG sin texto en `gw-portal-content`** (proyecto, skill propia). En la Deck no hay Pillow:
   `python3 -m venv <carpeta> && <carpeta>/bin/pip install pillow` y `generar.py` con ese Python. Y un OG sin texto
   se copia como `og-fuente.png`, `og-fuente-gl.png` y `og-fuente-en.png`. Riesgo: ninguno.
4. **La revisión salió como `general-purpose` (34k de arranque)** (general, al flujo). Existe `gw-reviewer`, pensado para
   esto; la skill `code-review` lanza otro tipo. Propuesta al flujo: que `AGENTS.md` o la skill nombre `gw-reviewer`.
5. **Bitácora por encima de su tope** (26.926 caracteres, tope 20.000; una celda de 832 de 800). Propuesta: mover lo hecho
   con `handoff.py done`. Cuesta unos minutos y baja el arranque de cada sesión (~7k tokens).
6. **Barrido de leves**: 6 leves de esta revisión en `pending.md` tocan `scripts/paginas-estaticas.mjs` y `src/data/porTipo.ts`
   (umbral del menú duplicado): una tarea del bloque los agrupa. La persona elige cuáles entran.

## For Galivelop-workflow

- La skill `code-review` debería lanzar `gw-reviewer` y no `general-purpose` (propuesta 4).
