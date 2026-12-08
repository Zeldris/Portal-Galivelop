# Plan: página `/descargas`

Plan cerrado el 2026-12-08 con la persona («todo ok» a Q-81 a Q-87 de `docs/questions.md`). Rama `claude/gvsd`.

## Decisiones

- **Solo instaladores** (Q-82): todo lo instalable tendrá el suyo. Hoy solo Galivelop Terminal v1.0.5
  (`galivelop-terminal-linux.AppImage`, `galivelop-terminal-linux.deb`, `galivelop-terminal-windows.exe` y
  `SHA256SUMS`, en `https://github.com/Zeldris/galivelop-terminal/releases/download/v1.0.5/`).
- **Los datos, en la ficha** (Q-81): campo opcional `descargas` en `src/data/proyectos/<slug>.json`. Un proyecto
  sale en `/descargas` solo si lo tiene. `gw-portal` lo pone al día el domingo con la última release de cada repo.
- **Enlace fijo a la versión** (Q-83), con su `SHA256SUMS`; nada de `releases/latest`.
- **El sistema del visitante, destacado** (Q-84): su botón primero y resaltado; el resto, debajo. Sin JS (página
  estática), todos los botones iguales.
- **Sin guion de voz ni portada propia** por ahora (Q-85).
- **Marketplace** (Q-86): Galivelop Marketplace, el instalador que reúne todos los instaladores. Repo local
  `galivelop-marketplace`, vacío (sin commits ni remoto). Sale arriba de `/descargas` como bloque «Próximamente»,
  con texto propio de la página (no en `proximamente.json`: una entrada allí pide fases, siguiente paso, acento e
  icono, que aún no existen). Cuando tenga plan, entra en `proximamente.json`; cuando tenga release, ficha propia
  con `descargas` y encabeza la página. Sin enlace al repo mientras no sea público.
- **Se publica ya** con solo Terminal (Q-87), con una línea de que irán llegando más.

## Pasos (un commit cada uno)

1. **Datos y tests:** tipo `Descarga` en `src/data/tipos.ts`; `descargas` de Terminal; tests: `https`, repo público de
   `github.com/Zeldris/`, misma versión en todas las descargas del proyecto y casa con el último hito `hecho`
   (mismo mayor.menor), sistema y formato de su lista, textos en es/gl/en.
2. **Página:** `/descargas` (lista de «Añadir una página» de `docs/desarrollo.md`): ruta, `src/pages/Descargas.tsx`
   cargada por partes, `rutas.ts`, enlace en cabecera o pie, `FIJAS` y `cuerpo()` de `scripts/paginas-estaticas.mjs`
   (con los enlaces y JSON-LD `SoftwareApplication` con `downloadUrl`), `PAGINAS` de `tools/qa/medir-paginas.cjs`,
   textos es/gl/en.
3. **Ficha y docs:** botón «Descargar» en la ficha de un proyecto con `descargas`, a `/descargas#<slug>`;
   `docs/desarrollo.md` (sección de descargas) y la parte de `gw-portal` que las pone al día.
4. **Cierre:** capturas en escritorio y móvil, `/code-review`, fase 2 (`gw-opt-tokens` y retro: toca componentes y el
   generador estático) y marca de revisión antes del domingo.
