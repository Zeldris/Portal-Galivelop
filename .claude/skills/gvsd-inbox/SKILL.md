---
name: gvsd-inbox
description: Qué hacer con el Buzón de gvsd de este Repo: leerlo al empezar, pedir a la persona que acepte o rechace cada Petición, convertir lo aceptado en tareas, entregar con gvsd deliver y apuntarlo en la bitácora. Úsala al empezar una sesión cuando el gancho de inicio enseña mensajes del Buzón, o cuando la persona pregunta qué le han pedido otros repos.
---
<!-- gvsd-skill: version=0.1.0a1 -->

# gvsd-inbox

El Buzón es lo que otros Repos han pedido o avisado a este. El gancho de inicio del flujo ya lo enseña y da el Acuse
(`gvsd inbox --ack`); si no corrió, da tú el Acuse con `gvsd inbox --ack --json`.

## Al empezar

1. `gvsd inbox --json`: cada item lleva el id corto, el Canal, el Origen, el título, el estado y la acción que toca.
2. **Aviso**: léelo (`gvsd show <id>`) y, si cambia algo del trabajo, apúntalo en la bitácora. No hay más que hacer.
3. **Petición vista**: la Aceptación o el Rechazo son **de la persona**. Pregúntaselo en la lista numerada de
   preguntas del repo, con tu recomendación y lo que costaría. Con su respuesta:
   - `gvsd accept <id> --person`, o
   - `gvsd reject <id> --person --reason "<por qué>"`.
4. **Petición aceptada**: es una tarea más del repo. Créala como se crean las tareas aquí (plan, registro de tarea,
   bitácora) con el id corto de la Petición, y trabájala por el flujo normal.
5. **Petición entregada** (`action: close`, una Petición que este repo envió y el Destino entregó): comprueba la
   Entrega con `gvsd show <id>` (el commit está en el remoto, la versión publicada o el archivo existe) y, si vale,
   `gvsd close <id>`. Si no vale, `gvsd reply <id> "<qué falta>"`.
6. **Otras acciones** del Buzón: `ack` (Petición o Aviso nuevos) lo hace `gvsd inbox --ack`; `decide` es el paso 3 y
   `deliver` el 4 y «Entregar».

## Entregar

- Solo se entrega lo que está **subido**: commit en una rama del remoto, versión publicada o archivo en la rama por
  defecto del remoto.
- Desde un checkout de este repo:
  `gvsd deliver <id> --commit <sha>`, `--version <v>` o `--file <ruta>`, con `--json`.
  `not_pushed` significa que el remoto no lo tiene: sube primero.
- Si hace falta preguntar algo al Origen, `gvsd reply <id> "<texto>"`; su respuesta llega a este Buzón.
- Apunta la Entrega en la bitácora. El cierre lo hace el Origen tras comprobarla.

## Errores

Sin red o sin acceso al Repo de datos, `gvsd` falla con `network` o al clonar: dilo a la persona en una línea y sigue
con el trabajo. El Buzón se lee en la siguiente sesión. `not_allowed` trae `error.reason`: la transición no vale
desde el estado actual; mira el estado con `gvsd show <id> --json` antes de repetir.
