# Questions

Questions for the user, one entry each; `python3 .claude/gw/scripts/questions.py` reads and rewrites this
file (format: header of scripts/questions.py). Answer by number: `questions.py answer "5. a, 6. ok"`.

## Q-1
- Refs:
- Status: answered
- Asked: 2026-11-22
- Question: gw-update 0.8.0→0.8.2: ¿aplico apply.py --update (79 archivos del flujo y version/workflowClone/workflowRepository en gw.json)?
- Recommendation: sí
- Answer: sí
- Answered: 2026-11-22

## Q-2
- Refs:
- Status: answered
- Asked: 2026-11-22
- Question: AGENTS.md: ¿traigo las dos líneas nuevas de la plantilla (Findings:/Retries: en el último párrafo con los trailers; no hacer un commit solo para el ledger de métricas)?
- Recommendation: sí, las dos
- Answer: sí
- Answered: 2026-11-22

## Q-3
- Refs:
- Status: answered
- Asked: 2026-11-22
- Question: REVIEW.md: ¿añado el criterio «el código que lee lo que escribe un agente o una persona lleva un test con una muestra real»?
- Recommendation: sí
- Answer: sí
- Answered: 2026-11-22

## Q-4
- Refs:
- Status: answered
- Asked: 2026-11-22
- Question: .github/workflows/check.yml (del portal): ¿añado paths-ignore del ledger para que un push que solo lo toca no arranque el CI?
- Recommendation: sí
- Answer: sí
- Answered: 2026-11-22

## Q-5
- Refs:
- Status: answered
- Asked: 2026-11-22
- Question: workflowClone: ¿dejo el valor por defecto ../Galivelop-workflow (tu clon local) aunque en la nube esté en ../zeldris/galivelop-workflow?
- Recommendation: dejar ../Galivelop-workflow
- Answer: dejar ../Galivelop-workflow
- Answered: 2026-11-22

## Q-6
- Refs:
- Status: answered
- Asked: 2026-11-22
- Question: Avisos de nombres viejos (41 usos, los mismos archivos de siempre): ¿los silencio con legacyNamesSkip o se quedan como hasta ahora?
- Recommendation: dejarlos como hasta ahora
- Answer: dejarlos como hasta ahora
- Answered: 2026-11-22

## Q-7
- Refs:
- Status: answered
- Asked: 2026-11-24
- Question: Escala de espaciado (margin, padding, gap; ~700 valores en global.css): a) de 2 en 2 px hasta 20 y luego 24, 28, 32, 40, 48, 56, 72 (–espacio-1…); solo se mueven los raros (3, 5, 7, 9, 11, 22, 26, 30, 36, 44, 60 px; ~50 usos, 1-2 px), casi sin cambio visible; b) retícula de 4 px (4, 8, 12, 16, 20, 24, 32, 40, 48, 64): más ordenada, pero ~300 usos (6, 10, 14, 18 px) se mueven 2 px y cambian las capturas
- Recommendation: a) escala de 2 en 2 px
- Answer: a
- Answered: 2026-11-24

## Q-8
- Refs:
- Status: answered
- Asked: 2026-11-24
- Question: Espaciados fluidos (clamp(40px, 6vw, 64px) y unos 15 parecidos, en cabeceras de sección y hero): ¿tokens con nombre por papel o se dejan fuera de Stylelint?
- Recommendation: fichas con nombre por papel (--espacio-seccion, --espacio-bloque…), una por cada clamp distinto que se repita; los sueltos, al más parecido
- Answer: ok
- Answered: 2026-11-24

## Q-9
- Refs:
- Status: answered
- Asked: 2026-11-24
- Question: Escala de letra (~45 tamaños rem distintos, 0.6-2.25rem): a) 11 pasos 0.7, 0.75, 0.8, 0.85, 0.9, 0.95, 1, 1.1, 1.25, 1.5, 2rem, redondeando al más cercano (0.92→0.9, 0.88→0.9, 1.15→1.1, 1.35→1.25…), más los títulos fluidos del hero y de h1/h2 como tokens con nombre; b) mantener cada tamaño actual como token (sin cambio visible, escala de ~45 pasos que no ordena nada)
- Recommendation: a) 11 pasos y títulos fluidos con nombre
- Answer: a
- Answered: 2026-11-24

## Q-10
- Refs:
- Status: answered
- Asked: 2026-11-24
- Question: ¿Te enseño capturas antes/después (inicio, /productos, una ficha; móvil y escritorio) antes de subir el cambio?
- Recommendation: sí, capturas antes/después antes de subir
- Answer: ok
- Answered: 2026-11-24

## Q-11
- Refs: auditoria-marca
- Status: answered
- Asked: 2026-11-24
- Question: Auditoría de marca, parte 1: ¿se añade a docs/marca.md la sección G de productos propuesta en el informe?
- Recommendation: Sí: sección G con acentos, portada, OG e icono de Evaluator, OG de Developer y regla de figuras; quitar la frase de «ignorar»
- Answer: ok (rec.)
- Answered: 2026-11-24

## Q-12
- Refs: auditoria-marca
- Status: answered
- Asked: 2026-11-24
- Question: ¿Qué motivo lleva la portada (y la OG) de Galivelop Evaluator?
- Recommendation: La balanza en el agua con dos boyas (grabado), como propone el informe
- Answer: ok (rec.)
- Answered: 2026-11-24

## Q-13
- Refs: auditoria-marca
- Status: answered
- Asked: 2026-11-24
- Question: Diseños D1-D3: ¿se hace la versión oscura de las figuras de producto y se ajustan retícula y nodos?
- Recommendation: Sí, variante oscura de las figuras (D1) y con ella D2 y D3, de una vez en productos.py
- Answer: ok (rec.)
- Answered: 2026-11-24

## Q-14
- Refs: auditoria-marca
- Status: answered
- Asked: 2026-11-24
- Question: Diseños D4-D9 (bordes, chaflanes, letra y excepciones de la hoja): ¿se aplican?
- Recommendation: Sí a D4-D7 (CSS de producto, cambio pequeño); D8 y D9, anotarlos en la hoja como excepciones
- Answer: ok (rec.)
- Answered: 2026-11-24

## Q-15
- Refs: auditoria-marca
- Status: answered
- Asked: 2026-11-24
- Question: Guiones G1-G14: ¿qué se aplica ahora y qué espera a la tanda de grabación?
- Recommendation: Aplicar ya G1 y los guiones sin audio (G5-G11, G14); dejar G2, G3, G4, G12 y G13 para una sola tanda de grabación
- Answer: ok (rec.)
- Answered: 2026-11-24

## Q-16
- Refs: auditoria-marca
- Status: answered
- Asked: 2026-11-24
- Question: ¿Una segunda pasada de diseño sobre las páginas anteriores (inicio, fichas, equipo, unirse, proponer, novedades, 404) y el tema oscuro?
- Recommendation: Sí, una segunda pasada de diseño, con capturas en oscuro, sobre las páginas anteriores
- Answer: ok (rec.)
- Answered: 2026-11-24

## Q-17
- Refs: auditoria-marca
- Status: answered
- Asked: 2026-11-24
- Question: D10 (medio): la figura de producto tiene un filo más claro en oscuro (marco --superficie, figura --papel). ¿Se pone el fondo del marco a --papel?
- Recommendation: Sí: background: var(--papel) en .producto-figura (una línea); el filete de 1 px queda pegado al dibujo
- Answer: ok
- Answered: 2026-11-24

## Q-18
- Refs: auditoria-marca
- Status: answered
- Asked: 2026-11-24
- Question: D11 (leve): el separador se oscurece con filter invert en vez de tener su propia versión oscura. ¿Se anota como excepción en la hoja o se hace una variante?
- Recommendation: Anotar la excepción en docs/marca.md (el invert del separador funciona y no pide imagen nueva)
- Answer: ok
- Answered: 2026-11-24

## Q-19
- Refs: auditoria-marca
- Status: answered
- Asked: 2026-11-24
- Question: D12 (leve): bordes de 1,5 y 2 px en .estado-diseno, la caja del flujo y el punto de línea. ¿Se pasan a 1 px o se anotan como excepción?
- Recommendation: Pasar a 1 px los tres bordes; son puntos y cajas pequeñas, sin motivo de marca para ser más gruesos
- Answer: ok
- Answered: 2026-11-24

## Q-20
- Refs: auditoria-marca
- Status: answered
- Asked: 2026-11-24
- Question: D13 (leve): .producto-datos code sigue con 0.9em fuera de la escala. ¿Se pasa a un token --letra-*?
- Recommendation: Sí, token --letra-* (cierra lo que dejó D6)
- Answer: ok
- Answered: 2026-11-24

## Q-21
- Refs: auditoria-marca
- Status: answered
- Asked: 2026-11-24
- Question: ¿Qué sigue de «Auditoría de marca»? a) comprobar (b2) en el repo del generador, solo lectura (¿0.7 publicada? ¿la ficha debe enlazar otra release?); b) preparar la tanda de grabación (G2: data-guion en la banda de productos y lista de trozos G2-G4, G12, G13, G1 para grabar); c) redactar el pedido al generador de las filas 33-36 (portada, OG e icono de Evaluator; OG de Developer); d) otra cosa de pending.md
- Recommendation: a + c: las dos se hacen aquí y ya; a desbloquea la grabación de G1 y c es solo el texto del pedido que tú das al generador
- Answer: a + c (ok a la recomendación)
- Answered: 2026-11-24

## Q-22
- Refs: auditoria-marca
- Status: answered
- Asked: 2026-11-24
- Question: La sesión lleva 2 compactaciones con presupuesto 1 y arranca ya al 64 % del tope, casi todo sistema y MCP (84k). ¿Desactivas los conectores que no usas y abrimos sesión nueva tras esta tanda?
- Recommendation: Sí: al acabar esta tanda, sesión nueva con Claude Docs y los MCP que no usas desactivados (/context los muestra)
- Answer: ok; los conectores no se pueden desactivar en Claude en la nube
- Answered: 2026-11-24

## Q-23
- Refs: retro-main-2026-11-25
- Status: answered
- Asked: 2026-11-25
- Question: T1. ¿Entradas largas de pending.md y de «Para la próxima publicación» partidas en sub-viñetas cortas, y nota de leerlas con grep -n '^- ' | cut -c1-160?
- Recommendation: Sí
- Answer: ok
- Answered: 2026-11-25

## Q-24
- Refs: retro-main-2026-11-25
- Status: answered
- Asked: 2026-11-25
- Question: T2. ¿Hoja claro/oscuro de una figura en una sola imagen (como npm run capturas --hoja) para no abrir las dos por separado?
- Recommendation: Sí
- Answer: ok
- Answered: 2026-11-25

## Q-25
- Refs: retro-main-2026-11-25
- Status: answered
- Asked: 2026-11-25
- Question: T3. ¿Apuntar en gw-opt-tokens.md el arranque fijo de ~86k por llamada (73 %) como coste conocido sin arreglo en la nube?
- Recommendation: Sí
- Answer: ok
- Answered: 2026-11-25

## Q-26
- Refs: retro-main-2026-11-25
- Status: answered
- Asked: 2026-11-25
- Question: R1. ¿Token --foco-chaflan (−6px) para outline-offset de los elementos con chaflán, Stylelint que lo exija y arreglar ya .producto-copiar?
- Recommendation: Sí, ahora en esta rama
- Answer: ok
- Answered: 2026-11-25

## Q-27
- Refs: retro-main-2026-11-25
- Status: answered
- Asked: 2026-11-25
- Question: R2. ¿Tarea de barrido de los 5 leves de global.css para la próxima versión?
- Recommendation: Sí
- Answer: ok
- Answered: 2026-11-25

## Q-28
- Refs: retro-main-2026-11-25
- Status: answered
- Asked: 2026-11-25
- Question: R3. ¿Tras subir a main, merge de main en claude/galivelop-dev-portal-1h89ci (parada en el 2026-11-15, 57 commits por detrás) para que la tarea semanal no publique una rama vieja?
- Recommendation: Sí
- Answer: ok
- Answered: 2026-11-25

## Q-29
- Refs:
- Status: answered
- Asked: 2026-11-25
- Question: CI en rojo desde 437e5ad: 7 de 12 capturas @visual de cabecera difieren un 3 % (máx. 2 %) entre el Chromium del runner y el del contenedor donde se generaron; fuentes ya esperadas. ¿Qué hago? a) subir maxDiffPixelRatio a 0.05 en esa prueba, con comentario del porqué (un fallo de maquetación en la franja de 160 px mueve mucho más); b) regenerarlas en el runner: hace falta que el CI suba las capturas (archivo copiado del flujo: propuesta al flujo y espera); c) otra.
- Recommendation: a
- Answer: a
- Answered: 2026-11-25

## Q-30
- Refs:
- Status: answered
- Asked: 2026-11-25
- Question: Roadmap: ¿dominio propio sí o no, y cuándo?
- Recommendation: decidirlo ya aunque se aplique más tarde
- Answer: sí, pero aún queda mucho: no se aplica por ahora
- Answered: 2026-11-25

## Q-31
- Refs:
- Status: answered
- Asked: 2026-11-25
- Question: Roadmap: ¿bloque Ahora (LCP de fichas en móvil, barrido y partición de global.css, tema del sistema y forced-colors, aviso del check por fecha del guion)?
- Recommendation: sí, una tarea con su revisión
- Answer: sí
- Answered: 2026-11-25

## Q-32
- Refs:
- Status: answered
- Asked: 2026-11-25
- Question: Roadmap: ¿diario del taller (artículos largos sobre cómo se construye)?
- Recommendation: prototipo de una entrada con el storyboard aprobado
- Answer: ok (prototipo)
- Answered: 2026-11-25

## Q-33
- Refs:
- Status: answered
- Asked: 2026-11-25
- Question: Roadmap: muro, ¿llenarlo u ocultarlo?
- Recommendation: ocultarlo hasta tener 3 piezas o más
- Answer: ocultar
- Answered: 2026-11-25

## Q-34
- Refs:
- Status: answered
- Asked: 2026-11-25
- Question: Roadmap: ¿analítica sin cookies?
- Recommendation: GoatCounter: sin cookies ni banner
- Answer: ok (GoatCounter)
- Answered: 2026-11-25

## Q-35
- Refs: R-3
- Status: answered
- Asked: 2026-11-25
- Question: ¿Pintamos la imagen de cabecera de la ficha ya en el HTML estático, antes de que cargue el JS (R-3b), para bajar el LCP móvil de ~4 s?
- Recommendation: sí, como tarea aparte después de R-6
- Answer: sí
- Answered: 2026-11-25

## Q-36
- Refs: R-5
- Status: answered
- Asked: 2026-11-25
- Question: R-5 choca con la regla 1 de docs/marca.md («Tema claro por defecto»; Tema.tsx da claro aunque el sistema pida oscuro). ¿a) seguir el tema del sistema cuando no hay uno guardado, cambiando la regla 1, o b) mantener el claro por defecto y hacer solo forced-colors?
- Recommendation: b: seguir con el claro por defecto (regla 1 de la marca) y hacer solo forced-colors
- Answer: b
- Answered: 2026-11-25

## Q-37
- Refs: Q-32
- Status: answered
- Asked: 2026-11-26
- Question: Diario del taller (prototipo https://claude.ai/artifact/QHa1FGPtHzvaZZd9AY32Pz): ¿dónde vive en la navegación?
- Recommendation: /diario con enlace discreto en la cabecera (como Productos) y una banda al final del inicio
- Answer: ok
- Answered: 2026-11-26

## Q-38
- Refs: Q-32
- Status: answered
- Asked: 2026-11-26
- Question: Diario: ¿cabecera en bloque celeste hondo con chaflán, o sobria sobre papel?
- Recommendation: bloque celeste hondo con chaflán y metadatos en mono; tiempo de lectura calculado
- Answer: ok
- Answered: 2026-11-26

## Q-39
- Refs: Q-32
- Status: answered
- Asked: 2026-11-26
- Question: Diario: ¿quién firma y cómo?
- Recommendation: firma enlazada al perfil del miembro; puede firmar cualquier miembro
- Answer: ok
- Answered: 2026-11-26

## Q-40
- Refs: Q-32
- Status: answered
- Asked: 2026-11-26
- Question: Diario: ¿figura animada o fija?
- Recommendation: figura estática con reposo en cada entrada; animación solo opcional
- Answer: ok
- Answered: 2026-11-26

## Q-41
- Refs: Q-32
- Status: answered
- Asked: 2026-11-26
- Question: Diario: ¿entradas en es, gl y en, o solo castellano con excepción a la regla de tres idiomas?
- Recommendation: traducir cada entrada a gl y en, como el resto de la web (sin excepción a la regla)
- Answer: ok
- Answered: 2026-11-26

## Q-42
- Refs: Q-32
- Status: answered
- Asked: 2026-11-26
- Question: Diario: ¿el prototipo vale como base para construirlo?
- Recommendation: aprobar el prototipo con las respuestas de arriba
- Answer: ok
- Answered: 2026-11-26

## Q-43
- Refs:
- Status: answered
- Asked: 2026-11-27
- Question: ¿Fusiono el arreglo del LCP de las páginas con imagen (ccr-b5664d58-ozb4cv, revisado y con su marca) en claude/galivelop-dev-portal-1h89ci para la publicación del domingo? Recomendación: sí.
- Answer: si
- Answered: 2026-11-27

## Q-44
- Refs: R-3
- Status: answered
- Asked: 2026-11-27
- Question: Siguiente del LCP: ¿cabecera de /productos/galivelop-developer/ en el HTML estático (a) o se deja en 2,7 s (b)?
- Recommendation: a) empezar ya la cabecera estática de Developer, en una sesión nueva (esta ya gastó su presupuesto de compactaciones)
- Answer: a
- Answered: 2026-11-27

## Q-45
- Refs: R-3
- Status: answered
- Asked: 2026-11-27
- Question: image-generator (3,0 s, portada-movil.webp de 138 KB): ¿recorte vertical para móvil (a), menos calidad (b) o se deja (c)?
- Recommendation: a) recorte vertical para móvil de portada-movil.webp (mejor que bajar calidad: la imagen se ve igual de nítida)
- Answer: a
- Answered: 2026-11-27

## Q-46
- Refs: R-3
- Status: answered
- Asked: 2026-11-27
- Question: ¿Se dejan galivelop-workflow (2,52 s) y las páginas que rozan (2,3-2,4 s) sin tocar?
- Recommendation: ok, dejar galivelop-workflow (2,52 s) y los que rozan como están: el margen es de centésimas y cada arreglo cuesta una sesión
- Answer: ok
- Answered: 2026-11-27

## Q-47
- Refs: R-3
- Status: answered
- Asked: 2026-11-27
- Question: ¿Fusiono el LCP de image-generator y Developer (recorte cuadrado y sizes de la portada de producto, a403305) en claude/galivelop-dev-portal-1h89ci?
- Recommendation: Sí, en cuanto el CI de la marca salga en verde: el diff está revisado, con check en verde, y la publicación del domingo lo recoge.
- Answer: Si
- Answered: 2026-11-27

## Q-48
- Refs: Q-32
- Status: answered
- Asked: 2026-11-27
- Question: Diario: ¿qué entradas nuevas escribo? a) la portada que tardaba (LCP móvil), b) una SPA que Google sí lee (páginas estáticas y SEO), c) el taller no vende (ADR 0001 a 0006), d) probar el lector sin la persona, e) el piloto del flujo en el portal, f) la identidad visual, g) publicar cada domingo sin nadie delante
- Recommendation: a y b: son las dos con más cifras ya medidas en el repo (LCP 3324 → 2008 ms; páginas estáticas e indexación) y no dependen de nada pendiente. Una por semana, para que la publicación del domingo lleve entrada nueva.
- Answer: Ninguna de la lista técnica: el diario pasa a ser para cualquier lector (normas en docs/desarrollo.md#diario-del-taller). «El taller no vende», descartada. Escritas a nombre de Álvaro seis entradas nuevas y reescrita la del relevo.
- Answered: 2026-11-27

## Q-49
- Refs: Q-32
- Status: answered
- Asked: 2026-11-27
- Question: Diario: ¿doy por buenas las siete entradas (seis nuevas y la del relevo reescrita) para publicarlas a tu nombre?
- Recommendation: Leerlas antes (están en castellano en un solo archivo) y contestar «ok» o qué cambia: van en primera persona y a tu nombre. Con el ok, las fusiono en la rama de publicación y salen el domingo; si las quieres hoy, dilo y las subo a main.
- Answer: Sí: se fusionan en la rama de publicación y salen el domingo
- Answered: 2026-11-27

## Q-50
- Refs: Q-32
- Status: answered
- Asked: 2026-11-27
- Question: Diario: ¿qué entrada sustituye a «Dijimos único y eran dos»? a) «Por qué nos llamamos Galivelop» (Galicia + Develop), b) «No enseñamos una sala vacía» (el muro no aparece hasta tener tres piezas), c) «Lo que aún no está también se enseña» (los proyectos de próximamente, con su avance tal cual), d) «Claro por defecto» (por qué la web nace en tema claro), e) ninguna: se borra sin sustituta
- Recommendation: b: es la que mejor cuenta una decisión del taller sin jerga (no abrir una sección hasta tener qué enseñar) y consta en la bitácora (R-2)
- Answer: Sustituida: se retiran las siete entradas y entran cinco de proyectos y curiosidades
- Answered: 2026-11-27

## Q-51
- Refs: Q-32
- Status: answered
- Asked: 2026-11-27
- Question: Diario: ¿qué entrada sustituye a «Cómo dibujamos el relevo entre sesiones»? a) «Quién decide cuando trabajas con una IA» (preguntas con número y recomendación; publicar, solo con tu sí), b) «Nada sale sin que alguien lo mire» (la revisión antes de publicar), c) «Lo que no está probado se dice» (no dar por comprobado lo que depende de otra máquina), d) ninguna: se borra sin sustituta
- Recommendation: a: sigue hablando de trabajar con una IA, que es lo que perdería el diario al quitar la del relevo, pero desde quién decide y no desde un dibujo
- Answer: Igual que la 50
- Answered: 2026-11-27

## Q-52
- Refs: Q-32
- Status: answered
- Asked: 2026-11-27
- Question: Diario: ¿imágenes en las entradas? a) una portada por entrada, reutilizando las de la marca donde encajen y con pedido al generador para el resto, b) solo las que ya tenemos (unas tres entradas con portada, el resto sin ella), c) además de la portada, imágenes dentro del texto
- Recommendation: a: una portada por entrada (arriba, en la tarjeta del índice y como imagen al compartir); reutilizar las de la marca donde encajen y pedir al generador las que falten, con el estilo grabado sobre mar
- Answer: c: portada y también imágenes dentro del texto
- Answered: 2026-11-27

## Q-53
- Refs: diario-indice
- Status: answered
- Asked: 2026-11-28
- Question: Índice del diario con muchas entradas: ¿filtros por tipo y proyecto en vez de por fechas?
- Recommendation: Por tipo y proyecto; la fecha, solo como encabezado por mes
- Answer: ok
- Answered: 2026-11-28

## Q-54
- Refs: diario-indice
- Status: answered
- Asked: 2026-11-28
- Question: ¿«Ver más» o páginas numeradas?
- Recommendation: «Ver más» tras 12 entradas
- Answer: ok
- Answered: 2026-11-28

## Q-55
- Refs: diario-indice
- Status: answered
- Asked: 2026-11-28
- Question: ¿Bloque «Del diario» en las fichas y en los perfiles?
- Recommendation: Sí, y ya
- Answer: ok
- Answered: 2026-11-28

## Q-56
- Refs: diario-indice
- Status: answered
- Asked: 2026-11-28
- Question: ¿Filtros desde ya o a partir de N entradas?
- Recommendation: A partir de 10 entradas
- Answer: ok
- Answered: 2026-11-28

## Q-57
- Refs: diario-indice
- Status: answered
- Asked: 2026-11-28
- Question: ¿Prototipo antes del código?
- Recommendation: Sí, prototipo para el móvil antes del código
- Answer: ok
- Answered: 2026-11-28

## Q-58
- Refs: diario
- Status: answered
- Asked: 2026-11-28
- Question: Entrada del diario sobre cómo los proyectos se conectan y se retroalimentan (sobre todo los de próximamente)
- Recommendation: Sí: taller en primera persona, «ningún proyecto nace solo», con las cadenas que consten en los repos; lo de próximamente como planes
- Answer: ok (la propone la persona, 2026-11-28)
- Answered: 2026-11-28

## Q-59
- Refs:
- Status: answered
- Asked: 2026-12-03
- Question: Audio del lector que suena mal en la primera visita: ¿en qué aparato y navegador pasa?
- Recommendation: Dime el aparato y el navegador exactos (p. ej. iPhone 13, Safari)
- Answer: Android Chrome
- Answered: 2026-12-03

## Q-60
- Refs:
- Status: answered
- Asked: 2026-12-03
- Question: ¿Cómo suena mal? a) entrecortado, con cortes o saltos; b) distorsionado o metálico, como un teléfono; c) más rápido, lento o con otro tono; d) dos voces a la vez o con eco
- Recommendation: a, b, c o d; si es otra cosa, descríbela
- Answer: con eco, como en un baño y con la voz de fondo; al recargar suena bien
- Answered: 2026-12-03

## Q-61
- Refs:
- Status: answered
- Asked: 2026-12-03
- Question: ¿Suena mal toda la lectura o solo el principio (la primera sección)?
- Recommendation: Indica si pasa en todas las secciones o solo en la primera
- Answer: solo la cabecera; también al cambiar de idioma sin recargar
- Answered: 2026-12-03

## Q-62
- Refs: gw-portal
- Status: answered
- Asked: 2026-12-04
- Question: galivelop-terminal (GVTerm: mod de Claude Code con línea de estado, panel, subagentes y CI de la rama, temas de terminal e instalador Tauri; público, v0.1.0 cerrada el 2026-12-04): ¿ficha, próximamente o ignorar?
- Recommendation: ficha (pública, v0.1.0 publicada y se instala; pedido de imágenes y voz)
- Answer: ficha
- Answered: 2026-12-04

## Q-63
- Refs: gw-portal
- Status: answered
- Asked: 2026-12-04
- Question: galivelop-ade (privado, 1 commit del 2026-12-04, fase F0 de diseño sin empezar): ¿ignorar hasta que tenga algo, o próximamente?
- Recommendation: ignorar por ahora (sin README ni código; solo el flujo instalado)
- Answer: entra (próximamente: un commit y sin README)
- Answered: 2026-12-04

## Q-64
- Refs: gw-portal
- Status: answered
- Asked: 2026-12-04
- Question: galivelop-client-center (privado, gestoría interna de Galivelop con contratos y facturas; 60 commits, fase 2): ¿ignorar, o producto privado con página a mano (ADR nuevo, como Developer y Evaluator)?
- Recommendation: ignorar: herramienta interna con datos de clientes
- Answer: ignorar, no entra
- Answered: 2026-12-04

## Q-65
- Refs: gw-portal
- Status: answered
- Asked: 2026-12-04
- Question: Saul-BT/mayoral-harness (privado, otra cuenta: harness de Claude Code para los repos de Mayoral, plugins y biblioteca de contexto): ¿entra en extras o se ignora?
- Recommendation: ignorar: harness de Mayoral, ajeno a Galivelop
- Answer: ignorar, no entra
- Answered: 2026-12-04

## Q-66
- Refs: gw-portal
- Status: answered
- Asked: 2026-12-04
- Question: IBM-i-Logistica (privado, otra cuenta: mini WMS en RPG IV para IBM i, preparado para una entrevista; parado desde el 2026-11-05): ¿entra o se ignora?
- Recommendation: ignorar: ejercicio de entrevista de Raquel
- Answer: ignorar, no entra
- Answered: 2026-12-04

## Q-67
- Refs: gw-portal
- Status: answered
- Asked: 2026-12-04
- Question: Labs-Log-Detective (privado, otra cuenta: laboratorio para diagnosticar fallos reales con evaluación determinista, FastAPI + Angular, portfolio; solo diseño y ADR, parado desde el 2026-10-24): ¿próximamente o ignorar?
- Recommendation: ignorar por ahora: parado desde el 2026-10-24 y aún en diseño
- Answer: ignorar, no entra
- Answered: 2026-12-04

## Q-68
- Refs: gw-portal
- Status: answered
- Asked: 2026-12-04
- Question: Acento de Galivelop Terminal: ¿#6C5CE7 (el de su repo, casi igual que el violeta del generador #7C5CD6) o #3B5BDB?
- Recommendation: #3B5BDB (índigo): se distingue del violeta del generador y da 5,52 en claro
- Answer: #6C5CE7, el de la marca de Terminal
- Answered: 2026-12-04

## Q-69
- Refs: gw-portal
- Status: answered
- Asked: 2026-12-04
- Question: Voice Generator es público pero sin LICENSE y su ficha dice «código abierto»: ¿se cambia a «código público» o le pones licencia al repo antes de publicar?
- Recommendation: quitar «código abierto» y dejar «código público» hasta que tenga LICENSE
- Answer: ok
- Answered: 2026-12-04

## Q-70
- Refs: gw-portal
- Status: answered
- Asked: 2026-12-04
- Question: Pedido de voces: ¿cómo se llaman las voces de gallego e inglés del portal? El pedido pone lectora-gl y lectora-en, supuestos.
- Recommendation: dime los nombres que usas en el generador de voces
- Answer: ok
- Answered: 2026-12-04

## Q-71
- Refs:
- Status: answered
- Asked: 2026-12-05
- Question: Portada, fichas: ¿cuántas se ven y qué pasa con el resto?
- Recommendation: a) mostrar 6 fichas (dos filas en escritorio) y el resto plegado en un <details> «Ver los N restantes»; con un filtro activo se ven todas las de ese filtro
- Answer: a
- Answered: 2026-12-05

## Q-72
- Refs:
- Status: answered
- Asked: 2026-12-05
- Question: Portada, próximamente: ¿cómo se compacta?
- Recommendation: a) tarjetas compactas (monograma, nombre, una línea y la barra de avance) en rejilla densa; mismas anclas data-guion
- Answer: a
- Answered: 2026-12-05

## Q-73
- Refs:
- Status: answered
- Asked: 2026-12-05
- Question: Menú «Proyectos»: ¿cómo se compacta en escritorio y en móvil?
- Recommendation: a) escritorio: panel a dos columnas agrupado por estado, sin miniaturas a partir de 8; móvil: «Proyectos» plegado por defecto (hoy va siempre abierto)
- Answer: a
- Answered: 2026-12-05

## Q-74
- Refs:
- Status: answered
- Asked: 2026-12-05
- Question: ¿Página propia /proyectos con la lista entera?
- Recommendation: a) no todavía: con el plegado basta; una página /proyectos cuando pasen de ~15 (ruta nueva, no toca las indexadas)
- Answer: sustituida por Q-77
- Answered: 2026-12-05

## Q-75
- Refs:
- Status: answered
- Asked: 2026-12-05
- Question: ¿Prototipo antes de implementar?
- Recommendation: a) sí: prototipo con 2-3 variantes publicado como Artifact para verlo en el móvil antes de tocar el código
- Answer: no: aplicar ya sin prototipo
- Answered: 2026-12-05

## Q-76
- Refs:
- Status: answered
- Asked: 2026-12-05
- Question: Categorías: ¿usamos las líneas de trabajo o una categoría nueva, y cuáles?
- Recommendation: a) un campo nuevo «familia» con UNA por proyecto (las líneas se solapan: ia-local y producto están en 3 de 4 fichas); propuesta: Juegos y mundos · IA en tu equipo · Información verificable · Método y herramientas del taller
- Answer: por tipo (Herramientas, Juegos, Servicios…); una por proyecto; la lista concreta, en Q-78
- Answered: 2026-12-05

## Q-77
- Refs:
- Status: answered
- Asked: 2026-12-05
- Question: Con 30+ proyectos, ¿página /proyectos con todo (cambia la recomendación de Q-74)?
- Recommendation: a) sí, ahora que se esperan 30+: portada con destacados por familia (3 por familia + «ver los N de esta familia») y /proyectos con todo, filtrable por familia y estado; el menú agrupa por familia
- Answer: a
- Answered: 2026-12-05

## Q-78
- Refs:
- Status: answered
- Asked: 2026-12-05
- Question: ¿Valen estos cinco tipos y este reparto de los repos?
- Recommendation: a) cinco tipos: Juegos (Tarkor, Worlds) · Aplicaciones (toVeriAI, Client Catcher, Log Detective) · Servicios (Image Generator, Voice Generator) · Herramientas (Workflow, Terminal, ADE, Watch; Developer y Evaluator si pasan a ficha) · Componentes (Runtime, Artifacts, Models, Forge, Shared Dealer); gl Xogos/Aplicacións/Servizos/Ferramentas/Compoñentes, en Games/Apps/Services/Tools/Components
- Answer: a
- Answered: 2026-12-05

## Q-79
- Refs: P-w9kr3m
- Status: answered
- Asked: 2026-12-08
- Question: Petición P-w9kr3m (image-generator): OG de Developer con q1756 en lugar de q1146 (fila 35 de docs/marca.md). a) aceptar, b) rechazar
- Recommendation: a) aceptar: el material ya existe (q1756) y la fila 35 cita una imagen descartada; cuesta copiar la base, regenerar el OG de Developer y corregir la fila
- Answer: a
- Answered: 2026-12-08

## Q-80
- Refs: P-t07fgf
- Status: answered
- Asked: 2026-12-08
- Question: Petición P-t07fgf (image-generator): icono GVADE (fila 62) y tarjeta proxima.webp (fila 63) del ADE. a) aceptar, b) rechazar
- Recommendation: a) aceptar: icono y tarjeta ya aprobados por la persona (5 y 6 de diciembre); cuesta crear public/proyectos/galivelop-ade/ con icono.svg y proxima.webp y marcar las filas 62-63
- Answer: a
- Answered: 2026-12-08

## Q-81
- Refs: descargas
- Status: answered
- Asked: 2026-12-08
- Question: ¿Dónde viven los datos de cada descarga?
- Recommendation: En la ficha de cada proyecto (campo nuevo descargas); /descargas las junta, y gw-portal las pone al día cada domingo
- Answer: ok
- Answered: 2026-12-08

## Q-82
- Refs: descargas
- Status: answered
- Asked: 2026-12-08
- Question: ¿Entran solo los proyectos con instalador (hoy, solo Terminal) o también los que se instalan con una orden?
- Recommendation: Sí: binarios y, para lo que no tiene binario, la orden de instalación (pip, npx, git clone + script)
- Answer: Solo instaladores: todo lo instalable tendrá el suyo; hoy solo Terminal. Llegará un marketplace, un instalador que reúne todos los instaladores
- Answered: 2026-12-08

## Q-83
- Refs: descargas
- Status: answered
- Asked: 2026-12-08
- Question: ¿Enlace fijo a la versión (v1.0.5) o a releases/latest?
- Recommendation: Enlace fijo a la versión, con su SHA256SUMS; lo actualiza gw-portal el domingo
- Answer: ok
- Answered: 2026-12-08

## Q-84
- Refs: descargas
- Status: answered
- Asked: 2026-12-08
- Question: ¿Detectamos el sistema del visitante (Linux/Windows) para destacar su botón?
- Recommendation: Sí: el botón del sistema del visitante destacado y el resto debajo
- Answer: ok
- Answered: 2026-12-08

## Q-85
- Refs: descargas
- Status: answered
- Asked: 2026-12-08
- Question: ¿Guion de voz e imagen de portada para /descargas desde el principio?
- Recommendation: No por ahora: ni guion de voz ni foto nueva; se añaden si la página se queda
- Answer: ok
- Answered: 2026-12-08

## Q-86
- Refs: descargas
- Status: answered
- Asked: 2026-12-08
- Question: ¿El marketplace (el instalador de todos los instaladores) sale ya en /descargas como próximo? ¿Tiene nombre y repo?
- Recommendation: Sí: arriba del todo, como entrada «Próximamente» si se añade a proximamente.json con nombre y repo; cuando tenga release, pasa a ficha y su botón encabeza la página
- Answer: ok: sale como Próximamente; repo local galivelop-marketplace, vacío (sin commits ni remoto) hasta que haya más instaladores
- Answered: 2026-12-08

## Q-87
- Refs: descargas
- Status: answered
- Asked: 2026-12-08
- Question: ¿Publicamos /descargas ya con solo Terminal, o esperamos a que haya dos o tres instaladores?
- Recommendation: Ahora, con Terminal sola y un texto de que irán llegando más; así el botón de la ficha y la tarea semanal ya funcionan cuando salga el siguiente
- Answer: ok
- Answered: 2026-12-08

## Q-88
- Refs: P-veb0hz
- Status: answered
- Asked: 2026-12-09
- Question: Portada E2 de Tarkor (P-veb0hz): en la ficha el emblema queda detrás del título (en escritorio la cabecera recorta 3:1 a ~2,3:1 por los dos lados y corta el emblema; en móvil va centrado detrás del texto). a) dejarlo así, b) anclar la imagen a la izquierda (emblema entero, pero pegado al título), c) pedir una variante con el emblema a la derecha para la cabecera, d) seguir con la portada de antes
- Recommendation: c) pedir al generador una variante de E2 con el emblema a la derecha para la cabecera; E2 tal cual en la tarjeta (miniatura recortada por la izquierda)
- Answer: c
- Answered: 2026-12-09

## Q-89
- Refs: P-j0ckw7
- Status: answered
- Asked: 2026-12-10
- Question: ¿Aceptas P-j0ckw7 (Tarkor en oro #b8862b y Cinzel)? a) aceptar b) rechazar
- Recommendation: a, aceptar: ya está hecho en la rama; se entrega al publicar en main
- Answer: a
- Answered: 2026-12-10

## Q-90
- Refs: P-9qprhr
- Status: answered
- Asked: 2026-12-10
- Question: ¿Aceptas P-9qprhr (93 audios del 2026-12-06, ya copiados salvo los sustituidos después)? a) aceptar b) rechazar
- Recommendation: a, aceptar y entregar con el commit de la rama
- Answer: a
- Answered: 2026-12-10

## Q-91
- Refs: P-56k88a
- Status: answered
- Asked: 2026-12-10
- Question: ¿Aceptas P-56k88a (número de versión solo en vistazo y guiones adelantados)? a) aceptar b) rechazar
- Recommendation: a, aceptar: coste pequeño (regla en AGENTS.md o gw-portal, quitar números de los avance y pedir voces de los que cambien)
- Answer: a
- Answered: 2026-12-10

## Q-92
- Refs: P-3nvy3g, P-r7h664
- Status: answered
- Asked: 2026-12-10
- Question: ¿Cierro los pedidos de voces entregados P-3nvy3g y P-r7h664? a) sí b) no
- Recommendation: a, cerrar: los 48 MP3 están en final-mp3
- Answer: a
- Answered: 2026-12-10

## Q-93
- Refs:
- Status: answered
- Asked: 2026-12-11
- Question: Iconos 67, 70 y 71 de P-v6t8a8 (Client Center, Client Catcher, Shared Dealer): ¿los integro en la rama claude/productos-clientes, donde viven esas páginas, y cierro P-v6t8a8? Recomiendo: sí.
- Answer: sí
- Answered: 2026-12-11

## Q-94
- Refs:
- Status: answered
- Asked: 2026-12-11
- Question: Repo nuevo galivelop-marketplace (vacío, sin README): ¿lo pongo a ignorar en fuentes.json con motivo «repo vacío, sin README ni plan»? Recomiendo: sí, hasta que tenga contenido.
- Answer: revisar otra vez el repo
- Answered: 2026-12-11

## Q-95
- Refs:
- Status: answered
- Asked: 2026-12-11
- Question: galivelop-marketplace ya tiene contenido (0.1.0 beta del 2026-12-11: catálogo de instaladores de los productos, web en zeldris.github.io/galivelop-marketplace con el catálogo aún vacío). ¿Destino? a) próximamente b) ficha c) ignorar por ahora
- Recommendation: a: tiene README, página publicada y hoja de ruta hasta la 1.0, pero aún sin etiqueta, sin productos en el catálogo y sin 3 novedades; no da para ficha
- Answer: a
- Answered: 2026-12-11

## Q-96
- Refs:
- Status: answered
- Asked: 2026-12-11
- Question: P-37qzyb (el marketplace pide un enlace visible desde el portal, marcado beta; espera a su etiqueta 0.1.0): a) aceptar, y enlazar desde /descargas cuando exista la etiqueta y el catálogo tenga al menos un producto b) aceptar y enlazar ya, en el menú c) rechazar
- Recommendation: a: enlazar a un catálogo vacío queda mal, y /descargas ya enseña las descargas de cada producto
- Answer: a
- Answered: 2026-12-11

## Q-97
- Refs:
- Status: answered
- Asked: 2026-12-11
- Question: Acento de Galivelop Marketplace en próximamente y en su pedido de imágenes (filas 75-76, sin enviar): a) celeste #1a85c8 b) otro (dime cuál)
- Recommendation: a: lo eligió el portal porque el marketplace no declara acento; no se repite y pasa el contraste, pero es vecino del azul de Share Dealer (#4391d7)
- Answer: a
- Answered: 2026-12-11

## Q-98
- Refs: P-xkyb5b
- Status: answered
- Asked: 2026-12-22
- Question: ¿Cómo se publica la página del Model Atlas: (a) página del portal a partir de atlas.json o (b) el index.html de gmod tal cual?
- Recommendation: a: página propia del portal hecha con atlas.json (diseño del portal, es/gl/en, buscadores); b: copiar el index.html de gmod tal cual (solo es/en, sin estilo del portal)
- Answer: a
- Answered: 2026-12-22

## Q-99
- Refs: P-xkyb5b
- Status: answered
- Asked: 2026-12-22
- Question: ¿Qué dirección lleva? Queda fija en cuanto se indexe.
- Recommendation: /proyectos/galivelop-models/atlas (y /gl, /en), enlazada desde la ficha
- Answer: ok
- Answered: 2026-12-22

## Q-100
- Refs: P-xkyb5b
- Status: answered
- Asked: 2026-12-24
- Question: ¿Subo claude/model-atlas-pagina a main tras la retro? a) Sin esperar a P-shas8r: la voz de Image Generator dirá 0.14 y su ficha 0.15 hasta que llegue. b) Esperar a que llegue el audio.
- Recommendation: a
- Answer: a
- Answered: 2026-12-24

## Q-101
- Refs: P-xkyb5b
- Status: answered
- Asked: 2026-12-24
- Question: La ficha de Terminal anuncia dos «siguientes»: la fase dice «más datos en el instalador» (1.7) y los hitos, la 1.5 «Ecosistema Galivelop», en curso. a) Que la fase nombre el ecosistema. b) Dar la 1.5 por hecha, si ya lo está.
- Recommendation: a
- Answer: a
- Answered: 2026-12-24

## Q-102
- Refs: P-xkyb5b
- Status: answered
- Asked: 2026-12-24
- Question: ¿Borro el worktree agent-a3f5fd7b24fd825d0 y su rama agent/P-qt0yf6-fichas-1.6-0.15? Sus fichas ya están integradas; solo difiere en las descargas de Terminal, que siguen en la 1.4.2. a) Sí. b) No.
- Recommendation: a
- Answer: a
- Answered: 2026-12-24

## Q-103
- Refs: P-xkyb5b
- Status: answered
- Asked: 2026-12-24
- Question: Retro P1: la descripción de /descargas (buscadores y vistas previas) dice «Pronto, Galivelop Marketplace…» en es/gl/en, y esta subida lo publica en beta. a) Corregirla antes de main. b) Dejarla.
- Recommendation: a
- Answer: a
- Answered: 2026-12-24

## Q-104
- Refs: P-xkyb5b
- Status: answered
- Asked: 2026-12-24
- Question: Retro P2: cada revisión lee el diff dos veces (gw-reviewer y el agente de /code-review). a) Que el gw-reviewer solo compruebe los hallazgos, salvo riesgo alto. b) Seguir igual.
- Recommendation: a
- Answer: a
- Answered: 2026-12-24

## Q-105
- Refs: P-xkyb5b
- Status: answered
- Asked: 2026-12-24
- Question: Retro P3: fijar TMPDIR en el disco (~/.cache/portal-push-tmp) en .claude/settings.local.json, porque /tmp llegó a su cuota y paró una subida. a) Sí. b) No.
- Recommendation: a
- Answer: con gvrun (checkWrapper) en vez de TMPDIR
- Answered: 2026-12-24

## Q-106
- Refs: P-xkyb5b
- Status: answered
- Asked: 2026-12-24
- Question: Retro P4: prueba que avisa cuando un test nuevo depende del contenido publicado. a) Sí. b) No, basta con la revisión.
- Recommendation: a
- Answer: a
- Answered: 2026-12-24

## Q-107
- Refs: P-xkyb5b
- Status: answered
- Asked: 2026-12-24
- Question: Retro P5: barrido de los leves de scripts/paginas-estaticas.mjs. a) Junto a las URLs traducidas, después de main. b) Aplazarlo.
- Recommendation: a
- Answer: a
- Answered: 2026-12-24

## Q-108
- Refs: urls-traducidas
- Status: answered
- Asked: 2026-12-24
- Question: URLs traducidas: cambian 54 direcciones ya indexadas (18 en gallego, 36 en inglés) y el dominio propio (Q-30: sí, pero sin fecha) las volverá a cambiar todas. ¿Cuándo? a) Ahora. b) Junto con el dominio, en una sola mudanza.
- Recommendation: a: el dominio no tiene fecha y cada semana hay más direcciones que mudar
- Answer: a
- Answered: 2026-12-24

## Q-109
- Refs: urls-traducidas
- Status: answered
- Asked: 2026-12-24
- Question: URLs traducidas: ¿vale la tabla de palabras de docs/tasks/urls-traducidas.md (gl: proxectos, novidades, participa/propor, privacidade, termos; en: projects, news, team, downloads, journal, get-involved/propose y /join, legal-notice, privacy, terms)? a) Sí. b) Con cambios.
- Recommendation: a: son las palabras que ya usan el menú y los títulos
- Answer: a
- Answered: 2026-12-24

## Q-110
- Refs: urls-traducidas
- Status: answered
- Asked: 2026-12-24
- Question: URLs traducidas: ¿cuánto tiempo siguen funcionando las direcciones antiguas? a) Siempre. b) Un año, el mínimo que recomienda Google.
- Recommendation: a: son páginas mínimas que genera el script y así no se rompe ningún enlace compartido
- Answer: a
- Answered: 2026-12-24

## Q-111
- Refs:
- Status: answered
- Asked: 2026-12-28
- Question: ¿Aceptas P-88v63n (corregir «cada página tiene dos textos» en el diario, publicada antes del 2027-01-12)? a) sí b) no
- Recommendation: a
- Answer: a
- Answered: 2026-12-28

## Q-112
- Refs:
- Status: answered
- Asked: 2026-12-28
- Question: ¿Integro ya en una rama de contenido desde main las voces de P-shas8r y los iconos de P-fg9jnk (candidatas a recomendadas por el generador)? a) sí, con los iconos a b) elijo yo los iconos c) más tarde
- Recommendation: a
- Answer: a
- Answered: 2026-12-28
