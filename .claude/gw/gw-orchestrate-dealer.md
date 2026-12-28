# gw-orchestrate-dealer en el portal

- **Encargo del `gw-reviewer`** (retro 2026-12-26, P2; a prueba en las dos próximas ramas): revisa él el diff con
  `REVIEW.md` y no lanza `/code-review`; comprueba cada hallazgo ejecutándolo. En un cambio de riesgo alto (ganchos,
  rutas ya indexadas, borrar contenido publicado) lanza además `/code-review` y compara. Se apunta en la retro lo que
  gastó y si después de revisar apareció algo grave o medio: si aparece, se vuelve a los dos.
- **El revisor no repite el check** (retro 2026-12-28, P2): el encargo nombra el commit con el check en verde y pide
  no repetir la tanda entera, solo lo que haga falta para comprobar un hallazgo.
