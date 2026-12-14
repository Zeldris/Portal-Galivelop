# Pedido de voces del 2026-12-06: Terminal 1.0.0, Artifacts, Runtime, Worlds, inicio y trozos reescritos

Texto para que la persona lo pase al generador de voces. **Sustituye a `pedido-voces-2026-12-05.md`** (el `05-tecnica`
de Terminal con Tauri y su `06-avance` ya no valen: Terminal es 1.0.0). Los textos son, tal cual, los de los guiones
(`docs/records/pendiente-<slug>/guion.json` para las fichas nuevas; `src/data/guiones/<slug>.json` para las publicadas;
`docs/records/pendiente-inicio/guion-proyectos.json` para el inicio). Voces `lectora-es`, `lectora-gl`, `lectora-en`.
Aviso abierto del generador: en gallego «unha» suena «unga».

| Página | Trozos | Idiomas | Audios |
|---|---|---|---|
| `galivelop-artifacts` (ficha nueva) | 01 a 07 | es, gl, en | 21 |
| `galivelop-runtime` (ficha nueva) | 01 a 07 | es, gl, en | 21 |
| `galivelop-worlds` (ficha nueva) | 01 a 07 | es, gl, en | 21 |
| `galivelop-terminal` (1.0.0) | `02-vistazo`, `04-afondo`, `05-tecnica`, `06-avance` | es, gl, en | 12 |
| `inicio` | `02-proyectos` | es, gl, en | 3 |
| `toveriai` | `01-vistazo` | es, gl, en | 3 |
| `galivelop-image-generator` | `01-vistazo`, `06-avance` | es, gl, en | 6 |
| `galivelop-workflow` | `01-vistazo`, `06-avance` | es, gl, en | 6 |

**93 audios (31 trozos × 3 idiomas).** Voice Generator y Model Atlas ya tienen sus 21 audios cada uno.

**Al recibirlos:** WAV a MP3 de 48 kbps mono en `public/audio/<idioma>/<slug>/<nn>-<seccion>.mp3`, luego
`node scripts/duracion-audios.mjs`. Los guiones de las fichas nuevas pasan a `src/data/guiones/` al publicarlas.
