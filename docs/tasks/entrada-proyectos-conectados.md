# Entrada del diario: «Ningún proyecto nace solo» (Q-58)

**Estado:** borrador en castellano, pendiente del visto bueno de la persona (2026-11-28). Tras él: gl y en, portada y JSON.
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
