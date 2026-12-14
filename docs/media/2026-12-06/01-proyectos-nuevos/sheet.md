# Sheet: proyectos-nuevos (2026-12-06)

The source of everything published for this piece. What is not here, with its source, does not go out in the channels.
Piece folder: `docs/media/2026-12-06/01-proyectos-nuevos/`.

Languages: es

## Channels

- linkedin

## What is told

- **In one sentence (for who uses it):** El portal tiene seis proyectos nuevos con ficha propia y código abierto, y una página, /proyectos, para verlos todos agrupados y filtrarlos por tipo y estado.
- **In one sentence (technical):** Fichas de Models, Voice Generator, Terminal, Runtime, Worlds y Artifacts en `src/data/proyectos/`, campo `tipo` en cada proyecto y página `Proyectos.tsx` en la ruta `/proyectos`.
- **Status:** en `main` desde el 2026-12-06 (8a638df, PR #3).

## Verified facts

| Fact | Source |
|---|---|
| Seis fichas nuevas: Model Atlas, Galivelop Voice Generator, Galivelop Terminal, Galivelop Runtime, Galivelop Worlds y Galivelop Artifacts; el portal pasa a 10 proyectos con ficha | `src/data/proyectos/galivelop-{models,voice-generator,terminal,runtime,worlds,artifacts}.json` (aa215c5, en `main` con 8a638df); `ls src/data/proyectos/` (10) |
| Cada una enlaza su código en GitHub (`github.com/Zeldris/<repo>`) | `enlaces` de cada ficha (models:64, voice-generator:65, terminal:57, runtime:67, worlds:57, artifacts:64) |
| Model Atlas: catálogo de los modelos de IA local del taller y de las máquinas donde corren; «Qué modelo cabe en qué máquina» | `src/data/proyectos/galivelop-models.json:15,20` |
| Voice Generator: diseña, fija y produce voces con IA local, sin enviar nada a ningún servidor; las voces de lectura del portal salen de él | `src/data/proyectos/galivelop-voice-generator.json:20,104` |
| Terminal (GVTerm): muestra dentro de Claude Code el proyecto y la rama, el modelo, el contexto que queda, los subagentes y el CI; va por la v1.0.0 | `src/data/proyectos/galivelop-terminal.json:20,32` |
| Runtime: núcleo común de los generadores locales; cola, turnos y un candado de máquina compartido, de uno en uno | `src/data/proyectos/galivelop-runtime.json:15,20` |
| Worlds: paquete de Python para montar un mundo de ficción con su canon y su mapa; saca de Tarkor lo que no es de Tarkor para que otros mundos lo usen | `src/data/proyectos/galivelop-worlds.json:15,20` |
| Artifacts: formato común y validador de los archivos JSON que se pasan los proyectos; cada uno llevaba su copia y ya no coincidían | `src/data/proyectos/galivelop-artifacts.json:20` |
| Tipos de cada tarjeta: Models, Runtime y Artifacts componente; Voice Generator servicio; Terminal herramienta; Worlds juego | campo `tipo` (línea 7) de cada ficha; `src/data/tipos.ts:17` |
| Página nueva /proyectos con todos los proyectos agrupados por tipo y filtros por tipo y por estado; al final, los que están naciendo | `src/rutas.ts` (`proyectos: 'Proyectos'`); `src/pages/Proyectos.tsx`; `src/i18n/textos.ts:46-53`; `dist/proyectos/index.html` (`npm run build`) |
| El inicio filtra los proyectos por tipo (antes, por estado) | `src/pages/Inicio.tsx` (`FiltroBotones` con `proyectos.filtroTipo`), diff e9abfbf..8a638df |
| Tarkor: su versión 0.1, «Llanuras estable», cerrada salvo lo que espera a decisiones del equipo | `src/data/proyectos/tarkor.json:3891-3896` |
| Siguen en camino Forge, Watch y ADE | `src/data/proximamente.json:3,26,49` |
| Fichas en `https://zeldris.github.io/Portal-Galivelop/proyectos/<slug>` y la página en `/proyectos` | `scripts/paginas-estaticas.mjs`; `dist/proyectos/<slug>/` tras `npm run build` |

## Images

| Image | Alt text | Channels |
|---|---|---|
| `media/card.png` | es: Tarjeta de Galivelop titulada «Seis proyectos nuevos», con las portadas de los seis en dos columnas, cada una sobre un mar dibujado y con su color: Model Atlas (un libro abierto con un mapa), componente, «Qué modelo cabe en qué máquina»; Voice Generator (una boya con bandera), servicio, «Voces con IA local, sin servidores»; Terminal (una pantalla con un barco de papel), herramienta, «Claude Code, a la vista en tu terminal»; Runtime (tres boyas en fila), componente, «Cola y turnos para la IA local»; Worlds (una isla con bandera), juego, «Un kit para mundos de ficción»; Artifacts (una botella con mensaje), componente, «Un validador común de archivos». Al pie: «Código abierto en GitHub» y «Todos en /proyectos». | linkedin |
| `media/card.webp` | es: la misma que `card.png` | ninguno (la genera el render) |

## Internal use

- Rama `ccr-365f3b87-34eiag` (al día con `main`, 8a638df). Sigue a la pieza `docs/media/2026-12-01/01-voces-en-la-web/` (publicada el 2026-12-02).
- Fuera, por decisión de la persona (2026-12-06): el arreglo del audio del lector del 2026-12-03. Los monogramas GV no salen: aún no se ven en la web.
- Portadas de `public/proyectos/<slug>/portada-mini.webp`, pasadas a JPG en `media/source/` para la tarjeta.

## Published

| Channel | Language | Date | Link |
|---|---|---|---|
| linkedin | es | 2026-12-06 | (sin enlace apuntado) |
