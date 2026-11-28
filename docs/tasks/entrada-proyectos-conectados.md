# Entrada del diario: «Ningún proyecto nace solo» (Q-58)

**Estado:** texto en castellano aprobado por la persona y pasado a la primera persona del singular (2026-11-28).
Figuras aprobadas (abajo), encargadas a Fable. Faltan: gl y en, figuras vistas por la persona y JSON.
Tipo `taller`, firma `alvaro-garcia-grana`, sin `proyecto`.

## Fuentes (repos leídos en solo lectura, 2026-11-28)

| Hecho | Fuente |
|---|---|
| Voz copió el núcleo de imágenes, anotando el origen, y las copias divergieron | runtime `docs/design/ddd.md:5-9`; voice `docs/plan.md` D7 |
| En la Deck no caben a la vez una imagen y una voz (candado de máquina) | voice `docs/plan.md` D8 |
| Voz ya corre sobre Runtime; imágenes aún no | voice `docs/handoff.md:23-24`, commits b0763e0, 7962615, b00776c; runtime `roadmap.md` («Bloqueo externo») |
| Model Atlas sustituye datos de modelos y hardware duplicados («lo mismo con cinco nombres»); nadie lo usa aún | models `docs/ddd.md` §1, `docs/records/inventario-consumidores-2026-11-26.md` |
| Cuatro copias del validador de esquemas → una pieza común (artifacts); forge y worlds la esperan | artifacts `docs/records/ddd-galivelop-artifacts.md` §1, `gart/schema.py:3`; forge `docs/records/aviso-gart.md` |
| Forge lee ya lo que exporta Tarkor; primer objetivo, el narrador de Tarkor en la Deck | forge `docs/ddd.md` §1 (líneas 23, 28), `docs/handoff.md` |
| Worlds saca de Tarkor lo que no es de Tarkor; se reescribe en vez de extraerse; Tarkor, primer paquete de mundo (plan) | worlds `docs/ddd.md:3-5`, `docs/adr/0001` |
| El flujo: una mejora se hace una vez y llega a todos; 8 de 9 repos lo usan; retros que proponen al flujo | workflow `README.md:7`; `.claude/gw.json` en cada repo; voice `retro-2026-11-27-r3-grun.md` |
| El generador de imágenes hizo las marcas de los demás proyectos | image-generator `docs/marcas/*/biblia.md` |

## Contraste (2026-11-28, segunda lectura)

- Voz sobre Runtime: en `main` de voice (PR #13, 1990d92; `gvoice/worker.py:45-47` importa `grun`). Confirmado.
- Imágenes aún no: runtime `docs/roadmap.md:60` («Bloqueo externo»). El paso pendiente es que imágenes copie de voz el
  turno de la máquina (runtime `roadmap.md`, fila R2: «gimg copia `machine_lock.py` de gvoice»): la copia va ahora al revés.
- Model Atlas: no son «cinco sitios»; es la memoria libre mínima con cinco nombres (models
  `docs/records/inventario-consumidores-2026-11-26.md:19`) y catálogos en instalador, imágenes, voz y Developer (`docs/ddd.md:24-29`). Corregido.
- «Forge y Worlds parados»: exagerado. Forge tiene dos tareas esperando a la pieza común (`docs/handoff.md:12`);
  Worlds usa una copia propia que cambiará (`gworld/schema.py:3`). Corregido.
- Imágenes: hizo las propuestas de logo y la biblia de estilo de cada proyecto; el molde de las biblias es el kit
  visual de toVeriAI (image-generator `docs/marcas/README.md:3-6`). Añadido.
- Worlds: reescribir en vez de extraer, con escenarios sacados del comportamiento del juego (worlds `docs/adr/0001`). Confirmado.
- «Tarkor es el que más da»: opinión sin fuente; se cambia por un hecho (banco de pruebas de dos proyectos nuevos).

## Texto aprobado (es, primera persona del singular)

**Ningún proyecto nace solo**
*Bajada:* Casi todo lo nuevo del taller ha salido de algo que a otro proyecto le faltaba o tenía repetido.

### De ida y vuelta
Cuando empecé el generador de voces, me llevé del de imágenes todo lo que no era de imágenes: la cola de pedidos, los límites, el registro. Lo copié sin más, a propósito. Unir dos proyectos a medio hacer en una pieza común me habría frenado en los dos, así que copié y apunté de dónde salía cada parte.

Con el tiempo, las dos copias se fueron separando. Y el de voces tuvo que resolver algo que el de imágenes nunca había necesitado: en la Steam Deck no caben a la vez una imagen y una voz, así que tienen que turnarse. Ese turno lo hice primero en voces, y ahora es el generador de imágenes el que lo copiará de él.

De ahí nace Runtime: un solo sitio para lo que comparten los generadores, turno incluido. El de voces ya funciona sobre él. El de imágenes todavía no.

### Un dato, cinco nombres
Model Atlas nace del mismo desorden. Cada proyecto guardaba a su manera qué modelos hay y qué máquina tengo, y un mismo dato, la memoria libre que necesita un modelo, aparecía con cinco nombres distintos. La idea es que todos pregunten a un solo sitio qué modelo cabe en qué máquina. De momento es un catálogo; que los demás lo consulten es el siguiente paso.

Con la forma de comprobar los datos que se pasan los proyectos pasaba igual: había cuatro copias casi idénticas. Ya existe una pieza común que las sustituirá.

### Tarkor como banco de pruebas
Tarkor es el banco de pruebas de dos de los proyectos nuevos. Forge ya lee lo que exporta el juego para preparar datos de entrenamiento, y su primera meta es que el narrador de Tarkor, ajustado sobre un modelo que cabe en la Steam Deck, pase mis pruebas.

Worlds quiere sacar de Tarkor lo que no es solo de Tarkor: el mundo que avanza por turnos, los mapas y el lore. Al principio pensaba extraerlo tal cual, pero dentro del juego esas piezas no están separadas. Así que lo estoy escribiendo de nuevo, con el juego como vara de medir: lo que haga el kit tiene que comportarse como ya se comporta Tarkor. Cuando esté listo, Tarkor será el primer mundo que corra sobre él.

### Lo que se aprende vuelve
Donde más se nota la vuelta es en mi forma de trabajar. Casi todos los proyectos usan el mismo flujo con IA, y cuando algo sale mal en uno, el arreglo se propone al flujo para que no se repita en los demás. Una mejora se hace una vez y llega a todos.

Con la imagen pasó algo parecido. El generador de imágenes preparó las propuestas de logo y la hoja de estilo de cada proyecto, y el molde de esas hojas salió del kit visual que ya tenía toVeriAI.

> **Lo que me ha costado**
> - Las copias se separan si se tarda en juntarlas.
> - Un proyecto nuevo a veces tiene que esperar a otro: parte del trabajo de Forge espera a la pieza común.
> - Hoy solo una de estas uniones funciona de verdad, la de voces con Runtime. Las demás están en camino.

## Figuras (aprobadas por la persona, 2026-11-28)

Sin palabras dentro; estilo de `public/marca/diario-turnos.webp`. Clave: flecha continua = funciona hoy; de puntos = plan.

1. Portada 1600×900 (+ mini 720×405): los proyectos como nodos (imágenes, voz, Runtime, Model Atlas, Forge, Worlds,
   Tarkor) y el flujo como franja debajo de todos. Solo voz → Runtime, continua.
2. «De ida y vuelta»: imágenes → voz (la copia) y voz → imágenes (el turno, de puntos); Runtime debajo.
3. «Un dato, cinco nombres»: cinco etiquetas distintas que convergen en un catálogo.
4. «Tarkor como banco de pruebas»: Tarkor → Forge (continua hasta «datos») y Tarkor → Worlds (de puntos).
