---
name: gvsd-send
description: Cuándo y cómo crear una Petición o un Aviso para otro Repo con gvsd (send, notify), apuntarlo en la bitácora y cerrarlo tras comprobar la Entrega. Úsala cuando el trabajo necesita algo de otro repo, o cuando otro repo tiene que saber algo de este; en lugar de escribir peticion-*.md, pedido-*.md o aviso-*.md, o de preguntar si se abre un issue.
---
<!-- gvsd-skill: version=0.1.0a1 -->

# gvsd-send

Los repos se piden cosas con la CLI `gvsd`; los mensajes viven en el Repo de datos, nunca en el repo Destino.

## Qué crear

- **Petición** (`gvsd send`): otro Repo tiene que **hacer y entregar** algo (un cambio de contrato, publicar una
  versión, integrar un protocolo, un activo, un alta en un catálogo). Se cierra cuando llega su Entrega.
- **Aviso** (`gvsd notify`): otro Repo tiene que **saber** algo; basta con su Acuse.
- **Anuncio** (`gvsd announce <versión>`): este Repo publicó una versión; lo leen sus suscritos.

Se crea **sin preguntar a la persona**: es parte del trabajo. Lo que decide la persona es la Aceptación en el Destino.

## Cómo

1. Si falta el alta del Destino o de este Repo, la orden falla con `unknown_repo` y dice qué `gvsd repo add` la da;
   córrela y repite.
2. Petición:
   `gvsd send <destino> --type <tipo> --title "<qué>" --body-file - --json`, con el cuerpo por la entrada estándar.
   - `--type`: `contrato`, `version`, `integracion`, `activo`, `alta` u `otro`.
   - El cuerpo dice qué se necesita, por qué, cómo se reconocerá la Entrega (commit, versión o archivo) y rutas
     concretas. El agente del Destino no conoce este repo.
   - Si depende de una versión de otro Repo: `--wait <repo>@<versión>` (Espera de versión).
3. Aviso: `gvsd notify <destino> --title "<qué>" --body-file - --json`.
4. Apunta el id corto que devuelve (`P-…`, `A-…`) en la bitácora, junto a la tarea que lo necesita.

## Después

- Las respuestas llegan al Buzón de este Repo (`gvsd inbox`): Acuse, Aceptación o Rechazo, mensajes del Hilo y la
  Entrega. Para contestar en el Hilo: `gvsd reply <id> "<texto>"`.
- Con la Entrega hecha, **compruébala** (el commit en el remoto, la versión publicada, el archivo) y cierra con
  `gvsd close <id>`. Si ya no hace falta: `gvsd withdraw <id> --reason "<por qué>"`.
- `gvsd show <id> --json` da el estado, el Hilo y los eventos de un mensaje.

## Errores

Con `--json`, el error es `{"error": {"code", "message"}}`. `not_allowed` trae `error.reason`: la transición no vale
desde el estado actual; no se reintenta igual. `network` o sin acceso al Repo de datos: dilo a la persona y sigue
con el resto del trabajo; la Petición queda pendiente en la bitácora.
