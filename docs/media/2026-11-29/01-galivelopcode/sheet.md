# Sheet: galivelopcode (2026-11-29)

The source of everything published for this piece. What is not here, with its source, does not go out in the channels.
Piece folder: `docs/media/2026-11-29/01-galivelopcode/`.

Languages: es

## Channels

- linkedin

## What is told

- **In one sentence (for who uses it):** Lo que define a GalivelopCode no es la IA local, sino el proceso determinista alrededor del modelo, alimentado por Galivelop-workflow, que deja a un modelo pequeño solo el criterio en un trozo acotado.
- **In one sentence (technical):** Harness privado: comprobaciones y guardas deterministas, trabajo partido por el flujo y modelo por papel; local como consecuencia.
- **Status:** producto en desarrollo; página `/productos/galivelop-developer` publicada en `main`.

## Verified facts

| Fact | Source |
|---|---|
| GalivelopCode es alias de Galivelop Developer, producto privado de Álvaro nacido de Galivelop-workflow | `docs/adr/0005-galivelopcode-unico-producto.md` |
| Lo que el agente no puede tocar lo impide el sistema, no una petición al modelo | `src/data/productos/galivelop-developer.json` (`garantias`) |
| Lo comprobable lo comprueba una máquina, siempre igual; a la IA se le deja lo que pide criterio | `src/data/diario/railes-no-solo-instrucciones.json` |
| El flujo marca el trabajo (plan, tareas, límites); el cambio se hace aparte y se revisa antes de entrar | `src/data/productos/galivelop-developer.json` (`pasos`) |
| Primera versión probada en una Steam Deck; sin nube obligatoria ni pago por uso | `src/data/productos/galivelop-developer.json` (`requisitos`, `entrada`) |
| Está en desarrollo e invita a escribir | `src/data/productos/galivelop-developer.json` (`estadoTexto`) |
| «Un modelo pequeño hace mejor lo que uno grande sin método»: contado como lo que ve Álvaro, sin medida publicada | decisión en la conversación (2026-11-29) |

## Images

| Image | Alt text | Channels |
|---|---|---|
| `media/card.png` (y `card.webp`, `card-mini.webp`) | es (corta): Comparativa: un modelo grande suelto descubre el error al final; uno pequeño con raíles lo ve en cada trozo. es (larga): Esquema en dos columnas. A la izquierda, «Un modelo grande, suelto»: recibe la tarea entera y planifica, cambia y se revisa a sí mismo en un enredo de flechas; el error aparece al final. A la derecha, «Un modelo pequeño, con raíles»: la máquina decide siempre igual qué se puede tocar, qué se comprueba, cuándo se guarda y qué no se publica en rojo; la tarea llega en tres trozos, el modelo solo pone el criterio y cada trozo pasa o vuelve en su puerta; el error se ve en su trozo. Abajo: «No es el tamaño del modelo. Es lo que lo rodea.» | linkedin |

## Internal use

- Pedido de la persona (2026-11-29): publicitar sin vender GalivelopCode y su página, en primera persona de Álvaro: qué resuelve, cómo y qué lo diferencia de otros harness. Enfoque corregido: lo que lo define es el proceso determinista y la orquestación, no lo local.
- Una sola imagen (la persona descartó el carrusel por tener demasiados elementos), hecha con Fable y aprobada con dos retoques. Solo castellano. Sin nombrar otros harness.
- Fuente HTML en `media/source/card.html`. Rama `ccr-b5664d58-ozb4cv`.

## Published

| Channel | Language | Date | Link |
|---|---|---|---|
| linkedin | es | 2026-11-29 | (publicado por la persona) |
