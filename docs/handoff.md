# Bitácora de traspaso

Se actualiza en cada commit. Reglas en [`CLAUDE.md`](../CLAUDE.md).

## Estado actual

| | |
|---|---|
| **Actualizado** | 2026-12-24 (Galivelop-workflow 0.11.0, `claude/model-atlas-pagina`) |
| **Rama de trabajo** | `claude/galivelop-dev-portal-1h89ci` (la que publica la tarea semanal); esta sesión, `claude/urls-traducidas` (desde `main` a915334 más 47f5e94). **No se fusiona con la semanal hasta el sí de la persona**: cambia rutas indexadas. |
| **Tarea en curso** | **URLs traducidas**, diseño escrito en [`docs/tasks/urls-traducidas.md`](tasks/urls-traducidas.md), aprobado (Q-108 a Q-110, 2026-12-24); pasos 1 a 3 hechos, revisados y juntos (tabla, router propio en `src/i18n/Enrutador.tsx`, generador y 54 páginas de paso). Presupuesto de compactaciones: 2. **Falta** además el `vistazo` de Image Generator (es/gl/en), pedido en **P-shas8r** (sin aceptar el 2026-12-24): hasta entonces dice la 0.14.0 y la ficha, la 0.15.0. |
| **Siguiente paso** | Paso 4 del diseño: primero el código muerto de productos y luego el barrido de `scripts/paginas-estaticas.mjs`, en serie (tocan el mismo archivo) y en commits aparte; después el paso 5 (`gw-seo`, revisión y confirmación de la persona). Si llega P-shas8r (`gvsd show P-shas8r`), copiar los 3 textos y audios y correr `node scripts/duracion-audios.mjs`. Que `galivelop-models` cierre P-xkyb5b. Aviso A-hmsntx: lo pesado que se genere, a la SD (`/run/media/deck/SD128/galivelop/portal-galivelop/`), comprobando antes que está montada. **Nada va a `main` sin confirmación de la persona.** Toda prueba de navegador nueva abre con `abrir` (`front/helpers/montada.ts`). |
| **En `main`** | **2026-12-24, a915334, con confirmación de la persona (Q-100; retro decidida, Q-103 a Q-107; CI y publicación en verde, páginas comprobadas en la web):** página del Model Atlas (P-xkyb5b, entregada con `gvsd deliver`), fichas de Share Dealer y Marketplace, Terminal 1.6.0, Image Generator 0.15.0, estados por versión y voces. Lo anterior, en `git log origin/main`. |
| **Tests** | `npm run check`: tsc 0 errores, `prettier --check` de `src/`, stylelint (`tools/qa/stylelint.sh`; sin los paquetes de `front.py install` avisa y sigue), vitest y `tools/qa/tests/test-ganchos.sh`. `npm run build` correcto (111 páginas estáticas, sitemap, robots, llms y feeds) |

### Para la próxima publicación
  - Nada todavía.

  - Lo del 2026-12-09 al 2026-12-24 está en `main` desde el 2026-12-24 (a915334); su detalle, en [`handoff-archive.md`](records/handoff-archive.md#para-la-próxima-publicación-en-main-el-2026-12-24).
  - Lo del 2026-12-01 al 2026-12-08 ya está en `main`; su detalle, en [`handoff-archive.md`](records/handoff-archive.md#para-la-próxima-publicación-del-2026-12-01-al-2026-12-08).

  - Lo anterior está en `main` desde el 2026-11-29 (765bb30); su detalle (avisos, audios pendientes, leves), en [`docs/records/handoff-archive.md`](records/handoff-archive.md#para-la-próxima-publicación-en-main-el-2026-11-29).

La web se publica los domingos a las 20:45 (hora de Madrid) con la tarea programada «Proyectos semanal» (ver `AGENTS.md`).
Aquí se apunta lo que está en la rama de trabajo y aún no en `main`.

## Hecho

- **2026-12-19 · `/gw-portal` aplicar:** Image Generator v0.13.1 (fase, hitos 0.12 y 0.13, 11/14, enlace, novedad, descripción); Terminal v1.4.2 (fase, hitos 1.3-1.5, 9/10, descargas, enlace, novedad, apartados); próximamente: Share Dealer 6/10 y ADE; `freya` a `ignorar`; pedido de voces P-zkpsff.
- **2026-12-15 · audios de P-p7yfm1:** 30 audios integrados (es/gl/en de IG, Terminal, Voice Generator, Workflow e inicio), guiones y `enfoques` al día; duraciones recalculadas. Petición sin cerrar en gvsd.
- **2026-12-15 · P-9h2jzm (productos fuera del Portal):** fuera las páginas de Galivelop Developer y Evaluator (datos, guiones, audios, imágenes) y /productos; esas rutas quedan como paso con canónica y refresh a galivelop.com; Workflow se queda; falta regrabar por gvsd los guiones de inicio y de Álvaro (sin la sección de productos). Rutas /productos, /productos/galivelop-developer y /productos/galivelop-evaluator (3 idiomas): paso estático con canónica y refresh a galivelop.com. Código muerto que queda: `src/data/productos.ts`, `TarjetaProducto`, ramas de `productos` en paginas-estaticas.mjs. Petición sin cerrar en gvsd.
- **2026-12-14 · `/gw-portal`, pasada completa:** solo cambia toVeriAI (novedad 2026-12-11); sin pedidos nuevos.

- Lo anterior, en [`docs/records/handoff-archive.md`](records/handoff-archive.md); y en `git log origin/main`.


## Pendiente

Lo pendiente está en [`docs/records/pending.md`](records/pending.md); se añade y se quita allí.

**Pendiente de comprobar por la persona:** probar en un iPhone real que pulsar «Escuchar la página» suena, tanto nada más cargar como pasados unos segundos (con el lector ya montado; o abre en pausa).

## Comprobar el estado

```bash
npm ci && npm run check && npm run build
```
