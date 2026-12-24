# gw-orchestrate-dealer en el portal

- **Encargo del `gw-reviewer`** (retro 2026-12-24, P2): lanza `/code-review`, espera su resultado sin leer el diff por su
  cuenta, y abre solo las líneas de cada hallazgo para comprobarlo ejecutándolo. En un cambio de riesgo alto (ganchos,
  rutas ya indexadas, borrar contenido publicado) el encargo pide además la lectura completa del diff.
