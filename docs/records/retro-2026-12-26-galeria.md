# Retro 2026-12-26: galería con vídeos y sonido, canal de YouTube

Rama `claude/galeria-medios`, commits 021587d5..93c38ee7 (4; 49 archivos, +1400/−84). Incluye la medida de
`gw-opt-tokens`.

**Estado:** aprobada (la persona, 2026-12-26: «si»). P2 aplicada; P1 aplicada tras publicar (`recoger.py --faltas`).

## Medida (gw-opt-tokens)

Una sesión, 2026-12-26 (con la conversación previa de ideas; hasta justo antes de esta retro):

| | Llamadas | Entrada |
|---|---:|---:|
| Sesión principal (casi toda Opus 5.6) | 103 | 13,2M |
| Revisión (Opus 5.6), 1 | 39 | 3,8M |
| Los demás subagentes (Sonnet 5.6) | 61 | 6,0M |

- Contexto medio de la principal: 128k por llamada, bajo el umbral de 150k. 5 compactaciones, con un presupuesto de 2.
- Tras la última compactación, el tramo empezó en 82k, y 43k eran el resumen de la conversación. Un `/clear` al cerrar lo quita.
- La revisión costó 3,8M, frente a una media de 2,2M en las cuatro anteriores: `gw-reviewer` 2,2M y el agente que abre
  `/code-review`, 1,6M. La nota de la retro anterior (P2) no ha abaratado esta; es un solo caso.

## Propuestas

### P1. Que un script diga qué piezas faltan por pedir (proyecto; comprobaciones)

En esta rama se pidieron dos tarjetas que el portal ya no pinta (P-fgrn36, retirado) y no se pidieron dos iconos que sí faltaban
(P-fg9jnk), hasta que la persona preguntó. La skill `gw-portal` ya manda mirarlo, pero a ojo. `recoger.py` listaría: entradas de
«próximamente» sin icono propio y fichas cuya versión no coincide con la que dice su `vistazo`. Coste: unas 40 líneas y su
prueba. Riesgo: ninguno para la web; solo avisa.

### P2. Una revisión, un solo revisor (proyecto; gasto)

Cambiar la nota de `.claude/gw/gw-orchestrate-dealer.md`: el `gw-reviewer` revisa él con `REVIEW.md` y no lanza
`/code-review`, salvo en riesgo alto (ganchos, rutas indexadas, borrar contenido publicado), donde siguen los dos. Ahorro
estimado: 1,6M por revisión. Riesgo: se pierde una segunda mirada, y con los datos que hay no se sabe cuántos fallos vería
uno solo. Contrapeso: probarlo en las dos próximas ramas y volver atrás si algo grave o medio aparece después de revisar.

## Sin propuesta

- **Cuatro subidas fallidas antes de la buena:** una por poca memoria, una por una línea de más de 400 caracteres en
  `pending.md` y dos por cortar yo la subida a los 590 segundos y dejar un servidor abierto. `AGENTS.md` ya manda
  subir en segundo plano con 90 minutos de margen: no se siguió. Las siguientes, así, salieron a la primera.
- **Leves abiertos:** el barrido de `scripts/paginas-estaticas.mjs` ya está aprobado (P5 del 2026-12-24) y va con las URLs traducidas.

## For Galivelop-workflow

- **Pruebas de navegador del `pre-push` sin turno de `gvrun`:** `checkWrapper` no cubre `front.py run fast`. Ya estaba en
  la retro del 2026-12-24.
- **`front.py run` cortado a medias deja su servidor abierto** (visto con el puerto 4181), y la siguiente subida falla por eso:
  cerrarlo al recibir la señal, o decir en el error qué proceso ocupa el puerto.
