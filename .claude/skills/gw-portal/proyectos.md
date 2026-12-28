# gw-portal: reglas por proyecto

Qué se mira y qué se cambia de cada proyecto del portal. Lo lee `gw-portal` (paso 4) para cada repo con destino;
`scripts/recoger.py` ya da F, N, los commits filtrados, la etiqueta más alta, la cabecera de la bitácora, las rutas
vigiladas cambiadas y las piezas de difusión listas: no repitas esas órdenes de git a mano salvo para leer un diff o
un archivo concreto. Un proyecto nuevo se añade aquí (su sección) y en `fuentes.json`.

## Fechas y novedades (todas las fichas)

Para CADA ficha de src/data/proyectos/*.json, con sus fechas de referencia: F = campo "actualizado"; N = fecha de la novedad más reciente (novedades[0].fecha). Revisa siempre NOVEDADES, TEXTOS e IMÁGENES según su bloque de abajo. Antes de cualquier git log --since en el repo de un proyecto, trae su historia: si git rev-parse --is-shallow-repository dice true, git fetch -q --shallow-since=<un día antes de la fecha más antigua de N y F> origin <rama> (si falla, git fetch -q --unshallow origin); en un clon superficial no se ven los commits anteriores y todos los archivos salen como añadidos. NOVEDADES (todas las semanas): los commits desde el día N incluido (git log --since=<N> --format='%ad %s' --date=short <rama> | grep -viE 'merge pull|bitácora|^.{11}wip' | head -80); agrupa lo que interese a un usuario o visitante (funciones nuevas, cambios que se notan, contenido, arte, versiones publicadas; no detalles internos, refactors, retros ni code-reviews) y escribe de 1 a 4 novedades nuevas, cada una con la fecha del día de sus commits, al principio de "novedades" (máx. 14, decidido por la persona el 2026-11-27; quita las más antiguas). Lo que ya cuente una novedad de fecha N no se repite. **Si hay commits filtrados desde N, siempre hay al menos una novedad**, aunque nada nuevo se vea todavía: entonces cuenta por encima en qué se ha estado trabajando o qué se ha estado probando (p. ej. «pruebas del estilo de las ilustraciones», «más tests y un instalador más fiable»), sin identificadores internos y sin presentar como disponible lo que aún no lo está. Solo sin commits filtrados no se añade ninguna. Si cambiaste algo de una ficha, pon su "actualizado" = hoy; si no, no la toques. Si hay una ficha sin bloque aquí, no la toques y dilo en la respuesta (falta su sección en .claude/skills/gw-portal/proyectos.md y su entrada en fuentes.json).

## Difusión y muro

HITOS (todas las semanas; retro 2026-11-05, R1): si `recoger.py` da «roadmap» para el repo, compara con esa sección los "hitos" de la ficha (nombre, número, estado y detalle) y corrige lo que no cuadre, con la cifra de fases que dependa de ellos. Si la tabla y la bitácora no dicen lo mismo de un estado, manda la bitácora (es más reciente); lo que siga sin cuadrar, dilo en la respuesta. Un hito nuevo del roadmap entra como «pendiente», con sus textos en castellano, gallego e inglés. Un hito que el roadmap ya no tiene **no se quita** (borrar contenido publicado espera a la persona, `AGENTS.md`): dilo en la respuesta para que ella decida.

Difusión y muro (solo si existe src/data/muro.ts en la rama; si no, sáltalo). Candidatas, en cada repo de proyecto: git grep -l -E '"(estado|status)": *"(listo|ready)"' <rama> -- 'docs/difusion/**/web.md' 'docs/media/**/web.md' (la 0.5 del flujo la llama docs/media y marca "status": "ready") (todas las marcadas, no solo las de esta semana: una pieza con fecha futura se publica el domingo en que ya toque). De cada candidata lee solo su bloque JSON (contrato en «El muro» de docs/desarrollo.md del portal) y úsala SOLO si "status" es "ready" (o "estado" es "listo") y "fecha" <= hoy. pieza = ruta de la pieza dentro de docs/media (o docs/difusion) con "/" cambiado por "-". Si src/data/muro/<slug>/<pieza>.json ya existe y el web.md no cambió desde F (el "actualizado" que tenía la ficha antes de esta revisión: git log --since=<F> <rama> -- <web.md>), sáltala. Si no: su "texto" es una novedad (mismas reglas que NOVEDADES; no la dupliques con una de commits ni con una ya publicada) y, si trae "muro", escribe o actualiza src/data/muro/<slug>/<pieza>.json (campos proyecto, pieza, fecha, titulo, texto, cuerpo, imagenes) y copia cada imagen y su -mini a public/proyectos/<slug>/muro/<pieza>/ (a WebP con PIL si no lo es; "ancho" y "alto" los de la grande; "alt" del web.md; con versión por idioma, la es en src/mini y las demás en "porIdioma"). Nunca publiques una pieza sin "status": "ready" o "estado": "listo".

## TARKOR (tarkor.json; World-Maker-Fantasy, rama origin/main)

- Textos: docs/producto/tarkor-contenido-web.md. Avance: commits de main y la cabecera de su bitácora (docs/handoff.md o, si aún no se ha migrado, docs/registros/traspaso.md; fase, hito y tests; cifra de tests con «+», redondeada a la centena inferior).
- Imágenes: backend/uploads/images/{fauna,flora,raza,npc,faction,construccion,item,location,zona} y frontend/src/assets/maps/helek-sirik-berig.png.
- La ficha refleja TODAS las secciones del md: resumen y descripción (§2), caracteristicas = pilares (§3), pasos (§4), apartados mundo (§5), lugares (§5), razas (§6), facciones (§7, valor = población), personajes (§7), clases (§8: «quién puede elegirla. identidad. Especializaciones: …»), bestiario (§12, valor = rango de nivel), flora (§11-12), reino (§13), arte (galería por pestañas en "grupos"), preguntas (FAQ), cifras (§15), ficha (§17), hitos (§16), decisiones (§18), aprendizajes (§19). Si el md añade una sección o un elemento nuevo, añádelo al apartado que toque o como apartado nuevo.
- TEXTOS: git log --since=F origin/main -- docs/producto/tarkor-contenido-web.md; si cambió, lee solo el diff y aplícalo.
- IMÁGENES: git log --since=F --name-status --format= origin/main -- backend/uploads/images frontend/src/assets/maps (A nueva, M modificada, D borrada, R renombrada). Ignora los -thumbnail, las versiones -dia-verano (duplicadas) y .gitkeep. Mira una imagen solo si hace falta para decidir dónde va.
  · Conviértelas con Python PIL a WebP en public/proyectos/tarkor/arte/ con nombre <carpeta>-<slug>.webp (slug sin -banner, -dia-primavera ni -macho; en raza se conserva -macho/-hembra; zona → mapa-<slug>). Banners: 1600×640 (quality 82) + <nombre>-mini.webp 720×288 (quality 76). Mapas de zona: 1200×900 + mini 480×360. Mapa del mundo: 1600×1200 + mini 720×540.
  · Modificada: sobrescribe el WebP del mismo nombre. Borrada o renombrada: quita o renombra la del portal y su referencia.
  · Nueva: fauna → tarjeta del bestiario (si la especie no está, añádela con nivel, familia, temperamento y una línea de descripción sacados de backend/src/scripts/worldCatalog.ts buscando su slug); location → lugares o mundo si encaja, si no el grupo «lugares» de arte; raza → razas/facciones o el grupo «pueblos» de arte; npc → personajes; faction → facciones; construccion → reino; flora → flora; item → grupo «objetos» de arte; zona → grupo «mapas» de arte. Formato: {"src","mini","ancho","alto","alt":{es,gl,en}}, con rutas «proyectos/tarkor/arte/…».
  · El carrusel (galeria) solo se toca si una imagen nueva es claramente mejor que alguna de las 24 actuales (máximo 24).
- Nunca nombres juegos de referencia (X4, D&D, BG3, Medieval Dynasty, Bellwright, Manor Lords…) aunque el md o los commits los citen; lo marcado 🗺️ no se presenta como jugable.
- INSTALADOR (repo Zeldris/Instalador-WMF-Tarkor, misma ficha): sus commits van en la misma novedad que los del juego, contados por encima («el instalador, más probado»); con una novedad propia solo si cambia algo que note quien instala el juego (un instalador nuevo, otro sistema, un paso menos); nunca detalles internos.

## GALIVELOP-WORKFLOW (galivelop-workflow.json; repo Zeldris/Galivelop-workflow)

- git fetch origin --tags. Versión publicada = la etiqueta vX.Y.Z más alta. Si hay una etiqueta nueva (el informe la marca «NUEVA»: mayor que la más alta de «Versiones publicadas»), lee SOLO su entrada «### ES» de CHANGELOG.md (git show vX.Y.Z:CHANGELOG.md) y actualiza la versión allí donde la ficha la nombre (lema, resumen, fase, ficha, cifras, hitos) y, si ninguna novedad la cuenta ya, añade una con lo que gana quien usa el flujo.
- VERSIONES PUBLICADAS (con etiqueta nueva): añade al principio de los items del apartado «versiones-publicadas» uno nuevo: valor "X.Y.Z · AAAA-MM-DD" (la fecha de su entrada del CHANGELOG), nombre corto (p. ej. «Parche de arreglos»), texto de 2-3 frases y "detalle" (lista de 4-8 puntos, uno por cambio que note quien usa el flujo), todo en es/gl/en con lo que cambia para quien usa el flujo, sin nombres de scripts ni de proyectos privados (nada de «VeriNews P3»: di qué se arregla). El repo es público: no enlaces cada versión a su release; solo el enlace de la última versión publicada, en `enlaces` de la ficha (decisión de la persona, 2026-11-14).
- Commits para NOVEDADES: los de la rama por defecto (origin/HEAD) y la cabecera de su bitácora (docs/handoff.md, o docs/traspaso.md si aún no se ha migrado) para la fase en curso (actualiza "fase" e "hitos" si cambiaron).
- CIFRA DE PRUEBAS (con etiqueta nueva): cuéntalas en la etiqueta (no se estiman): `d=$(mktemp -d) && git archive vX.Y.Z | tar -x -C $d && (cd $d && for x in tests skills/*/scripts; do python3 -c "import unittest,sys;print(unittest.TestLoader().discover(sys.argv[1],pattern='test_*.py',top_level_dir=sys.argv[1]).countTestCases())" $x; done | awk '{s+=$1} END{print s}'); rm -rf $d` . Pon ese número exacto en la cifra «pruebas automáticas» (la v0.4.1 da 1043).
- GANCHOS Y SKILLS (con etiqueta nueva): si el CHANGELOG añade o quita un gancho de Git o de Claude Code, recógelo en los apartados «Qué se impone y qué se aconseja» y «Ganchos y scripts propios» (es/gl/en). El número de skills sale de git ls-tree --name-only vX.Y.Z skills/ | wc -l.
- DIAGRAMAS (todas las semanas): grep -noE 'v[0-9]+\.[0-9]+\.[0-9]+|[0-9]+\.[0-9]+\.[0-9]+ ·|>\+[0-9]+<' docs/diagramas/*.svg (el número de skills va solo, «>+20<», en gw-arquitectura.svg). Si la versión o el número de skills (redondeado a decenas: «+20») no coinciden con los de la etiqueta, cambia solo ese texto en el .svg (si se alarga, ensancha su caja a ojo: unos 11 px por carácter en la mono de 18) y regenera sus webp: node scripts/diagramas-webp.mjs <nombres> (arquitectura, versiones…; «flujo» es galivelop-workflow.svg, el esquema de la galería (la portada de la ficha es una imagen del generador); sin nombres, los siete). Los diagramas ya no llevan la cifra de pruebas (cambia cada semana): esa va solo en la ficha. Siguen la hoja de estilos docs/marca.md (fondo papel con retícula de 24, cajas blancas con chaflán, Big Shoulders Display en títulos, JetBrains Mono en etiquetas, colores de la paleta y nada más): un cambio de aspecto se hace en los siete a la vez. Mira el -mini de cada uno antes de subirlo, renderizado después del último cambio del SVG; si lo cambió un subagente, la sesión principal hace grep de los nombres viejos (scripts, rutas, opciones) en los SVG antes de subir. Si el cambio es de estructura (un gancho o una pieza nueva), no redibujes: apúntalo en «Para la próxima publicación» de docs/handoff.md (la bitácora del portal) y dilo en la respuesta.
- Sin imágenes nuevas salvo que el usuario las pida.

## TOVERIAI (toveriai.json; repo raquelccarreraA/VeriNews_AI)

- Commits para NOVEDADES: los de su rama por defecto (origin/HEAD); para fase e hitos, la cabecera de su bitácora si existe (docs/handoff.md o docs/traspaso.md) o, si no, el README. Solo novedades, "fase" e "hitos" (y "cifras" si la bitácora da números): no reescribas descripción ni apartados ni toques imágenes. Lo que se publique tiene que ser cierto en https://www.toveriai.com (no anuncies lo que no está en producción). Si en la semana no hay nada visible para quien usa la web pero sí commits de trabajo de fondo (pruebas, flujo, traducciones, modelo), añade UNA novedad con la fecha del último commit, que empiece por «Trabajo de fondo:» y resuma en una frase, sin jerga técnica (ni PR, lint, CI…), en qué se trabajó, para que se vea que el proyecto sigue vivo; no la añadas si ya hubo una novedad visible esa semana ni si no hubo commits.

## GALIVELOP-IMAGE-GENERATOR (galivelop-image-generator.json; repo Zeldris/galivelop-image-generator)

- Commits para NOVEDADES: los de la rama por defecto (origin/HEAD) y la cabecera de su bitácora, docs/handoff.md o docs/traspaso.md (filas «Fase / tarea» y «Siguiente paso») para "fase" e "hitos" (las fases F0-F5 del repo; en la ficha, "version" es solo el número, de "0" a "5", y en "fase" se escribe «fase 2: …», nunca «F2»; estados hecho, curso, pendiente). Las novedades, en lenguaje de quien usará el servicio (pedido, intento, elegida, entrega, manifiesto), sin identificadores internos (F2.1, D28…) ni jerga de flujo (PR, CI, tests).
- CIFRAS: «tests automáticos» sale del número que da la bitácora o el CHANGELOG del repo; si no lo dan, no la cambies. «fases hechas» es «<hitos en hecho> / <hitos>»: cámbiala en el mismo cambio que los hitos. El repo es público; su implantación es una frase de la ficha (ADR 0005).
- Sin imágenes nuevas salvo que el usuario las pida.

## GALIVELOP-MODELS (galivelop-models.json; repo Zeldris/galivelop-models; en el portal se llama «Model Atlas»)

- git fetch origin --tags. Versión publicada = la etiqueta vX.Y.Z más alta. Con etiqueta nueva, lee SOLO su entrada de CHANGELOG.md (git show vX.Y.Z:CHANGELOG.md) y actualiza la versión donde la ficha la nombre (fase, descripcion, intro del apartado «catalogo», hitos) y, si ninguna novedad la cuenta ya, añade una con lo que gana quien usa el atlas.
- Commits para NOVEDADES: los de la rama por defecto (origin/HEAD) y la cabecera de su bitácora, docs/handoff.md (filas «Fase / tarea» y «Siguiente paso»), para "fase". HITOS: uno por versión de docs/roadmap.md («0.0» a «0.4»; "version" es ese número); una versión es «hecho» cuando todas sus tareas lo están, «curso» si alguna lo está y «pendiente» si ninguna (también las que esperan a otro repo). Las novedades, en lenguaje de quien usará el catálogo (modelo, variante, máquina, encaje, medida, recomendación), sin identificadores internos (H2, D-9, S1…), sin nombres de paquetes de otros repos (gart, gimg, gvoice, gvc) ni jerga de flujo (PR, CI, tests).
- CIFRAS: «modelos en el catálogo» y «máquinas de referencia» son los elementos de `models` y de `machines` en `src/data/model-atlas.json`, no lo que haya en origin/HEAD (`src/data/atlas.test.ts` exige que coincidan); «fases hechas» es «<hitos en hecho> / <hitos>», en el mismo cambio que los hitos. Si cambian los modelos o las máquinas, corrige también donde la ficha y el guion dicen el número con letra (descripcion, hito 0.1, apartado «catalogo», novedades no).
- Lo que aún no existe (el encaje, la recomendación, la exportación, la línea de órdenes, las medidas) se cuenta como «en camino» hasta que su versión esté publicada; entonces se reescriben su característica, su paso y su trozo de guion. La página del atlas (`/proyectos/galivelop-models/atlas`) ya existe: con etiqueta nueva, en el mismo cambio que la versión de la ficha, regenera `src/data/model-atlas.json` con `gmod page` (órdenes en docs/desarrollo.md, «Catálogo de Model Atlas»). `src/data/atlas.test.ts` exige que los dos digan lo mismo; si no se puede regenerar, o llega un identificador sin nombre en `src/data/atlas.ts` (código), la ficha se queda en la versión anterior y se avisa.
- Galivelop Evaluator se puede nombrar (tiene página de producto), sin enlazar ni contar su código; galivelop-developer no se nombra. El repo es público: su enlace está en `enlaces`.
- Sin imágenes nuevas salvo que el usuario las pida.

## GALIVELOP-TERMINAL (galivelop-terminal.json; repo Zeldris/galivelop-terminal)

- git fetch origin --tags. Versión publicada = la etiqueta vX.Y.Z más alta (hoy v1.0.6; la 0.3.0 fue preliminar). Con etiqueta nueva, lee SOLO su entrada de CHANGELOG.md (git show vX.Y.Z:CHANGELOG.md) y actualiza la versión donde la ficha la nombre (fase, descripcion, hitos) y, si ninguna novedad la cuenta ya, añade una con lo que gana quien usa el mod o el instalador. El repo es público: su enlace y el de la última versión van en `enlaces` (tipo `otro`).
- Commits para NOVEDADES: los de la rama por defecto (origin/HEAD) y, ojo, el trabajo de una versión vive en `version/X.Y.0` hasta su PR a main (cuenta como hecho solo lo que está en main o etiquetado). Para "fase" e "hitos", la cabecera de su bitácora, docs/handoff.md (filas «Fase / tarea» y «Siguiente paso»), y las tablas de docs/roadmap.md.
- HITOS: uno por versión de docs/roadmap.md (0.0 a 1.0 y 1.1; "version" es ese número); una versión es «hecho» cuando todas sus tareas lo están, «curso» si alguna lo está y «pendiente» si ninguna. «fases hechas» es «<hitos en hecho> / <hitos>», en el mismo cambio que los hitos.
- Particularidades: lo que se ve en pantalla (Instalador, Panel, temas, paleta) lo comprueba la persona en su máquina: sin esa prueba se dice «falta verlo en pantalla»; el código de Windows no se prueba aquí. Las novedades, en lenguaje de quien usa Claude Code con el mod (línea de estado, panel, temas, instalador), sin identificadores internos (T25, Q-138…), sin nombres de otros repos privados y sin jerga de flujo (PR, CI, tests). Los nombres del vocabulario (Mod, Instalador, Máquina, Estado) se escriben como en su GLOSSARY.md.
- Sin imágenes nuevas salvo que el usuario las pida.

## GALIVELOP-VOICE-GENERATOR (galivelop-voice-generator.json; repo Zeldris/galivelop-voice-generator)

- git fetch origin --tags. Versión publicada = la etiqueta vX.Y.Z más alta. Con etiqueta nueva, lee SOLO su entrada de CHANGELOG.md (git show vX.Y.Z:CHANGELOG.md) y actualiza la versión donde la ficha la nombre y, si ninguna novedad la cuenta ya, añade una con lo que gana quien usa el generador de voces.
- Commits para NOVEDADES: los de la rama por defecto (origin/HEAD) y la cabecera de su bitácora, docs/handoff.md (filas «Fase / tarea» y «Siguiente paso»), para "fase". HITOS: uno por versión de docs/plan.md; hecho = fusionada en main. «fases hechas» es «<hitos en hecho> / <hitos>», en el mismo cambio que los hitos.
- Es la voz del propio portal (`lectora-es`, `lectora-gl`, `lectora-en`): el audio de sus páginas no cambia por una versión nueva del repo.
- Sin imágenes nuevas salvo que el usuario las pida.

## GALIVELOP-RUNTIME (galivelop-runtime.json; repo Zeldris/galivelop-runtime)

- git fetch origin --tags. Versión publicada = la etiqueta vX.Y.Z más alta. Con etiqueta nueva, lee SOLO su entrada de CHANGELOG.md y actualiza la versión donde la ficha la nombre; añade una novedad si ninguna la cuenta ya.
- Commits para NOVEDADES: los de la rama por defecto (origin/HEAD) y la cabecera de su bitácora, docs/handoff.md. HITOS: la tabla «Versión | Hito» de docs/roadmap.md: el diseño, la 0.1 a la 0.7 y la 1.0 (9; la fila «en gimg» es de otro repo y no cuenta); una versión está hecha cuando todos los pasos de su sección lo están y tiene su etiqueta vX.Y.0. «fases hechas» es «<hitos en hecho> / <hitos>».
- Sin imágenes nuevas salvo que el usuario las pida.

## GALIVELOP-WORLDS (galivelop-worlds.json; repo Zeldris/galivelop-worlds)

- Lee en su rama por defecto (origin/HEAD) la tabla «Versión | Hito» de docs/plan.md, de 0.0 a 1.0 (7); hecha = fusionada en main (la bitácora, docs/handoff.md, lo dice; aún sin etiquetas). Con etiqueta nueva, lee SOLO su entrada de CHANGELOG.md.
- Actualiza "fase", hitos y «fases hechas» en el mismo cambio, y una novedad si ninguna cuenta ya lo nuevo. Sin lugares reales en lo que se escriba (la isla es imaginaria).
- Sin imágenes nuevas salvo que el usuario las pida.

## GALIVELOP-ARTIFACTS (galivelop-artifacts.json; repo Zeldris/galivelop-artifacts)

- Lee en su rama por defecto (origin/HEAD) la «Escalera de hitos» (§7) de docs/records/ddd-galivelop-artifacts.md, gart-H1 a H15 (15); hechas = hitos fusionados en main, y las filas «Fase / tarea» y «Siguiente paso» de docs/handoff.md. Con etiqueta nueva, lee SOLO su entrada de CHANGELOG.md.
- Actualiza "fase", hitos y «fases hechas» en el mismo cambio, y una novedad si ninguna cuenta ya lo nuevo.
- Sin imágenes nuevas salvo que el usuario las pida.

## GALIVELOP-SHARED-DEALER (galivelop-shared-dealer.json; repo Zeldris/galivelop-shared-dealer)

- git fetch origin --tags. Versión publicada = la etiqueta vX.Y.Z más alta. Con etiqueta nueva, lee SOLO su entrada de CHANGELOG.md (git show vX.Y.Z:CHANGELOG.md) y actualiza la versión donde la ficha la nombre (fase, enlaces, "descargas" con su SHA256SUMS) y añade una novedad si ninguna la cuenta ya.
- HITOS: uno por versión de docs/design/roadmap-1.0.md, 0.1 a 0.9 y 1.0 (10); hecho = publicada. «fases hechas» es «<hitos en hecho> / <hitos>», en el mismo cambio que "fase" y los hitos.
- El nombre visible es «Galivelop Share Dealer» (el repo es shared-dealer); la orden es `gvsd`. Lo que falta por probar de verdad se dice.
- Sin imágenes nuevas salvo que el usuario las pida.

## GALIVELOP-MARKETPLACE (galivelop-marketplace.json; repo Zeldris/galivelop-marketplace)

- git fetch origin --tags. Versión publicada = la etiqueta vX.Y.Z más alta. Con etiqueta nueva, lee SOLO su entrada de CHANGELOG.md y actualiza la versión donde la ficha la nombre; añade una novedad si ninguna la cuenta ya.
- HITOS: las versiones de docs/roadmap.md, 0.1, 0.2, 0.3, 0.4, 0.5, 0.9 y 1.0 (7); hecho = fusionada en main. «fases hechas», en el mismo cambio que "fase" y los hitos.
- El número de productos de "cifras" es el de su catálogo publicado. El cliente (`gvmarket`) no tiene descarga hasta que publique ejecutable: entonces, "descargas".
- Sin imágenes nuevas salvo que el usuario las pida.

## PRÓXIMAMENTE (src/data/proximamente.json; repos Zeldris/galivelop-forge, Zeldris/galivelop-watch, Zeldris/galivelop-ade, Zeldris/galivelop-music-generator y Zeldris/galivelop-video-generator; el slug de la entrada es el nombre de su repo; Zeldris/galivelop-developer es un producto privado, ADR 0005, y se ignora: se mantiene a mano)

- Son los proyectos sin ficha que salen atenuados al final del inicio. De cada uno lee SOLO, en su rama por defecto (origin/HEAD), la tabla de fases de docs/plan.md y las filas «Fase / tarea» y «Siguiente paso» de su bitácora, docs/handoff.md o docs/traspaso.md (git show origin/HEAD:<ruta>). Actualiza "fases" (hechas = fases cerradas en main; total = fases del plan) y "siguiente" (el paso que viene, en pocas palabras, sin identificadores internos, en es/gl/en). No toques nombre, lema, icono ni acento, y no escribas novedades: no tienen ficha.
- Dónde está la tabla de cada uno (el informe la trae en «roadmap» si `fuentes.json` la declara) y cómo se cuentan sus fases; la bitácora de todos es docs/handoff.md:
  · galivelop-forge: la tabla «Versión | Hito | … | Estado» de docs/roadmap.md, de 0.0.1 a 1.0.0 (8); hechas = filas con «hecho». Sus etiquetas pueden ser de prelanzamiento (v0.1.0-pre.1): no cierran una fase.
  · galivelop-watch: la tabla de hitos (§7) de docs/ddd.md, gvwatch-H1 a H7 (7); hechas = hitos fusionados en main (hoy H1).
  · galivelop-ade: las versiones de docs/roadmap.md, 0.0 a 0.5 (6); hecha = fusionada en main (la 0.0, diseño y spike, está hecha). Repo público.
  · galivelop-music-generator: las versiones de docs/roadmap.md, de 0.0.0 a 0.13.0 y 1.0.0 (15); hecha = cerrada y fusionada en main (hoy 0.0.0 y 0.1.0). Repo público; acento provisional.
  · galivelop-video-generator: las versiones de docs/roadmap.md, de 0.0.0 a 0.7.0 y 1.0.0 (9); hecha = fusionada en main (hoy la 0.0.0). El roadmap aún no está en main: se lee en origin/v/0.1.0 (`git show origin/v/0.1.0:docs/roadmap.md`) hasta que se fusione; entonces, declara `roadmap` en `fuentes.json`. Repo público; acento provisional.
- Si un repo tiene ya ficha en src/data/proyectos/, quita su entrada de proximamente.json. Un proyecto nuevo no se añade aquí: lo añade a mano una sesión de trabajo.

## Proyecto nuevo: lo que necesita

Lista por destino, la misma que en `SKILL.md` («Lo que necesita cada destino»). Imágenes: filas de la sección de proyectos nuevos de `docs/marca.md` (la H en 2026-11-27) y pedido en `docs/records/pedido-generador-<fecha>.md`; voz: `docs/records/pedido-voces-<fecha>.md`. Un pedido nace sin «entregado»: se anota en `marca.md` cuando llegue.

- **ficha**: `src/data/proyectos/<slug>.json` (es, gl, en), `acento` con contraste 4,5:1 (`estiloAcento`), portada, `-mini`, OG e icono, guion de lectura, `fuentes.json`, esta sección, enlace al código si el repo es público, README e inicio si lo enumeran.
- **proximamente**: entrada en `proximamente.json` con acento, `iconoPropio`, `fases` y `siguiente`. Sin imagen: la tarjeta no la pinta, no se pide.
- **ignorar**: `fuentes.json` con su motivo.

## Vídeos y sonidos (campos `videos` y `sonidos` de una ficha)

El informe lista en «vídeos y audios que no están en el portal» las piezas de los repos con `medios` en `fuentes.json`: las que ninguna ficha ni `src/data/canal.ts` cita en `origen` (`<repo>:<carpeta>`). Lo que un repo deja fuera de git (la presentación del canal, «It drew a coin») no sale: se pregunta a la persona. Una pieza entra solo si se cumple todo:

- **La persona la aprobó** (su hoja, `docs/questions.md` o `docs/records/escuchas.jsonl` de su repo lo dicen, con la pregunta o la fecha). «Sin publicar» o «propuesta» no es un sí.
- **No está descartada.** La persona descartó el 2026-12-26, por viejas, «demo de barras» (`galivelop-terminal/2026-12-22/02-demo-barras`) y el vídeo comercial de Workflow (`galivelop-workflow/2026-12-22/01-video-comercial`), de `galivelop-video-generator`: no se vuelven a proponer.
- **Su fecha ha llegado**: si acompaña a una publicación programada, o la adelanta, espera a ese día. Hoy esperan los dibujos del icono de Reputación (2027-01-04), «It drew a coin» (2027-01-12) y, por «Grito mi nombre» (2027-01-14), los gritos de los orcos y la pieza de música P-ghffwg.
- **Lleva su crédito** en `creditos`, tal como lo pide la licencia de cada muestra, y no enseña a clientes ni nada privado.
- **Cabe**: vídeo de 60 s y 10 MB como mucho (H.264, AAC, `faststart`), audio MP3 de 3 MB; lo mayor va a YouTube y aquí su portada con enlace. Nunca el reproductor incrustado (política de privacidad).

Los archivos .mp4 y .mp3 **no son contenido** para `.claude/gw.json`: van con revisión. En semanal solo se listan en «Para la próxima publicación».

## Escaparate (todas las fichas y próximamente)

Un proyecto con cambios no se da por revisado con sus novedades: todo lo que el portal enseña de él tiene que seguir siendo verdad. Con lo que el repo cambió desde F (y lo que dice ahora su README, su bitácora o su md de contenido), repasa:

- **La ficha entera**, no solo "novedades": lema, resumen, descripcion, fase, estado, etiquetas, caracteristicas, pasos, apartados, cifras, hitos, decisiones, aprendizajes, ficha.tecnologias, enlaces, portada, galeria y capturas. Una cifra, una fase o una tecnología que ya no es así se corrige; un hito alcanzado se marca.
- **Imágenes y diagramas** («imágenes y diagramas en el portal» del informe, con la fecha de su último cambio en el portal): una captura o un diagrama más viejo que un cambio visible del proyecto (otra pantalla, otra versión, otras fases o pasos, otro número) está desfasado. Si el proyecto trae la imagen nueva (un archivo vigilado, una pieza de difusión, una captura en su repo), se sustituye con las medidas y el formato de la que reemplaza (WebP y su -mini; los SVG de docs/diagramas/ se editan a mano y se renderizan sus WebP como digan su sección y docs/desarrollo.md). Si no hay de dónde sacarla, se apunta en «Para la próxima publicación» con qué imagen y por qué. El og.jpg de la ficha se regenera (tools/og/generar.py) si cambian su nombre, su lema o su portada.
- **El resto del portal** («otros archivos del portal que lo nombran»): las líneas que hablan del proyecto en cada archivo listado (productos, equipo, legal, otras fichas, README, diagramas, textos de la interfaz, index.html). Lo que diga algo que ya no es cierto se corrige si es «contenido»; si es «código», no se toca: se apunta en «Para la próxima publicación» con el archivo y el cambio.

Lee solo lo necesario para decidir (la línea que lo nombra, la imagen que podría estar desfasada), no los archivos enteros.

## Guiones de lectura (src/data/guiones/)

Cada página con guion (inicio.json para /, <slug>.json para cada ficha) tiene un texto para el oído que la voz lectora-es lee por trozos; su audio está en public/audio/<idioma>/<página>/<nn>-<seccion>.mp3 y lo graba la persona aparte. Formato y reglas de escritura: «Guiones de lectura» de docs/desarrollo.md (léelo antes de tocar uno). Cuando cambies una ficha, o lo que cuenta el inicio (proyectos con ficha, próximamente), lee el guion de esa página y comprueba que cada trozo sigue siendo verdad: una fase, un hito, una cifra del mundo, un proyecto que entra o sale, una característica que ya no es así. Las novedades de la semana no cuentan: el guion no las narra. Si un trozo ya no es verdad, reescribe solo ese trozo en castellano ("es"), gallego ("gl") e inglés ("en"), con las mismas reglas (frases cortas, sin siglas ni símbolos, números con letra, el tono del resto del guion; en gallego, sin «¿» ni «¡» iniciales), y pon "narra" a la fecha de la ficha ("actualizado"; en el inicio, hoy); si un nombre nuevo se pronuncia raro, añádelo a "notas". Revisa también los "enfoques" de ese guion: cada frase (es, gl y en) tiene que seguir en el texto de su trozo, y "ver" tiene que apuntar al mismo elemento que antes (los de hitos y características salen de su nombre en castellano, "hito-<versión>-<nombre>" y "caracteristica-<título>": si renombras uno, cambia también su "ver"; el test avisa si no existe). No toques los trozos que siguen siendo verdad, ni el orden, ni "seccion", ni los .mp3. Cada trozo reescrito necesita audio nuevo: apúntalo en «Para la próxima publicación» de docs/handoff.md como «audio pendiente: <página>/<nn>-<seccion>» y dilo en la respuesta. Una página nueva o una sección nueva de la página no se añade aquí: la añade una sesión de trabajo.

## Reglas para todas las fichas

ESTADO (la persona, 2026-12-22): lo decide la versión. Al cerrar un hito 1.0 o posterior, `estado` pasa a `publicado` («Estable», verde) y la `fase` empieza por «Estable · vX.Y.Z · …» (gl «Estable», en «Stable»); de la 0.0 a la 0.x, `desarrollo`. Lo exige `src/data/estado.test.ts`. El guion (`vistazo`) tampoco dice «en desarrollo» de una versión estable: eso no lo comprueba ninguna prueba, se mira a mano.

SOLO cambias los .json de src/data/, public/ (solo imágenes webp, png, jpg, svg o ico; los .mp3 de public/audio/, nunca) y docs/; si hiciera falta tocar cualquier otra ruta (los .ts de src/data/ o cualquier otro de src/, .claude/, .githooks/, scripts, package.json…), no la toques ni publiques ese cambio: apúntalo en «Para la próxima publicación» de docs/handoff.md y dilo en la respuesta (el pre-push rechaza en main el código sin revisar). "valor" siempre es texto igual en los 3 idiomas (nunca un objeto); todo texto visible, pies de foto incluidos, en castellano, gallego e inglés; nunca enlaces a código ni identificadores internos (QA-27, P164, CR-69, F24…); no cambies "orden" (el último añadido sale primero).
