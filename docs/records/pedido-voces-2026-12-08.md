# Pedido de voces del 2026-12-08: ocho trozos cuyo guion cambió tras el pedido del 2026-12-06

Texto para que la persona lo pase al generador de voces. Voces `lectora-es`, `lectora-gl`, `lectora-en`. Los textos son, tal cual, los de `src/data/guiones/<slug>.json` en el commit de este pedido (el guion cambió en `aa215c5`, después del pedido del 2026-12-06, y por eso no se integraron esos MP3). **La numeración es por posición** (`02-vistazo`, `07-avance`), la que usa el generador; en el portal, los audios viejos siguen con su nombre de archivo.

| Página | Trozos | Idiomas | Audios |
|---|---|---|---|
| `toveriai` | `02-vistazo` | es, gl, en | 3 |
| `galivelop-image-generator` | `02-vistazo`, `07-avance` | es, gl, en | 6 |
| `galivelop-workflow` | `02-vistazo`, `07-avance` | es, gl, en | 6 |
| `galivelop-terminal` | `02-vistazo`, `06-avance` | es, gl, en | 6 |
| `inicio` | `02-proyectos` (texto corregido, abajo) | es, gl, en | 3 |

**24 audios (8 trozos × 3 idiomas).** Ampliado el 2026-12-08 con la pasada de `gw-portal`: los textos de `galivelop-image-generator` y `galivelop-workflow` (`02-vistazo`, `07-avance`) son los reescritos ese día (0.9.0 del generador; 0.10.2 del flujo, sin Management Center), y entran `galivelop-terminal` `02-vistazo` y `06-avance` (versión 1.0.6). Sus otros 5 trozos coinciden con el audio integrado.

## Avisos para la persona

- **«unha» suena «unga»** en gallego (aviso abierto del generador). Hay que oírlo en los trozos gl de este pedido.
- **«ficheiros» en `galivelop-artifacts/03-resumen` (gl)**, ya integrado: la persona debe oír cómo suena antes de darlo por bueno.

## Textos

### `toveriai` · `02-vistazo` · es

¿En qué punto está? toVeriAI ya está en producción, y puedes usarlo hoy en su web. Ahora mismo toca pulir: el móvil, los textos en los cinco idiomas, las cuentas y la accesibilidad. Y aún falta algo, y lo contamos tal cual: el análisis de capturas está en pausa mientras se arregla. Después llegará volver a analizarlas de forma estable y poner al día las herramientas sobre las que funciona la web. Lo último que ha cambiado lo tienes en las novedades, más abajo.

### `toveriai` · `02-vistazo` · gl

En que punto está? toVeriAI xa está en produción, e podes usalo hoxe na súa web. Agora toca pulir: o móbil, os textos nos cinco idiomas, as contas e a accesibilidade. E aínda falta algo, e contámolo tal cal: a análise de capturas está en pausa mentres se arranxa. Despois chegará volver analizalas de forma estable e poñer ao día as ferramentas sobre as que funciona a web. O último que cambiou tesno nas novidades, máis abaixo.

### `toveriai` · `02-vistazo` · en

Where does it stand? toVeriAI is already in production, and you can use it today on its website. Right now it is time to polish: mobile, the texts in the five languages, accounts and accessibility. And something is still missing, and we say so plainly: screenshot analysis is paused while it gets fixed. Next will come analysing them again in a stable way and updating the tools the website runs on. The latest changes are in the What's new section, further down.

### `galivelop-image-generator` · `02-vistazo` · es

¿En qué punto está? Está en desarrollo, con el código abierto. La última versión publicada es la cero punto nueve, con la nota y el descarte: cada intento recibe una nota, y los peores se pueden apartar y recuperar después. Lo siguiente es el taller, con los recursos y la entrega, la versión cero punto diez. Y faltan cosas importantes, y lo contamos igual: comprobar a mano en la Steam Deck el recorrido completo de la interfaz, y probar el servicio con el juego World-Maker-Fantasy. Lo último que ha cambiado lo tienes en las novedades, más abajo.

### `galivelop-image-generator` · `02-vistazo` · gl

En que punto está? Está en desenvolvemento, co código aberto. A última versión publicada é a cero punto nove, coa nota e o descarte: cada intento recibe unha nota, e os peores pódense apartar e recuperar despois. O seguinte é o obradoiro, cos recursos e a entrega, a versión cero punto dez. E faltan cousas importantes, e contámolo igual: comprobar a man na Steam Deck o percorrido completo da interface, e probar o servizo co xogo World-Maker-Fantasy. O último que cambiou tenolo nas novidades, máis abaixo.

### `galivelop-image-generator` · `02-vistazo` · en

Where does it stand? It is in development, with open code. The latest published version is zero point nine, with score and discard: each attempt gets a score, and the worst ones can be set aside and brought back later. Next comes the workshop, with assets and delivery, version zero point ten. Important things are still missing, and we tell you anyway: checking by hand on the Steam Deck the full path through the interface, and testing the service with the game World-Maker-Fantasy. What changed most recently is in the What's new section, further down.

### `galivelop-image-generator` · `07-avance` · es

En el avance ves el camino. Ya funcionan el núcleo, el motor real, la interfaz y las funciones de borrar y editar texto. Ya está terminado el proceso de marca: se puede recortar un intento, la hoja de marca es un dato, la pieza de marca está hecha y cada intento recibe su nota, con un descarte que se puede deshacer. Falta el taller con la entrega por carpetas, la bandeja de juicios, el piloto con el juego, y un director local con un modelo de lenguaje que ayude a redactar pedidos. Y que funcione en cualquier equipo, no solo en el nuestro. Debajo están las novedades, semana a semana.

### `galivelop-image-generator` · `07-avance` · gl

No avance ves o camiño. Xa funcionan o núcleo, o motor real, a interface e as funcións de borrar e editar texto. Xa está rematado o proceso de marca: pódese recortar un intento, a folla de marca é un dato, a peza de marca está feita e cada intento recibe a súa nota, cun descarte que se pode desfacer. Falta o obradoiro coa entrega por cartafoles, a bandexa de xuízos, o piloto co xogo, e un director local cun modelo de linguaxe que axude a redactar pedidos. E que funcione en calquera equipo, non só no noso. Debaixo están as novidades, semana a semana.

### `galivelop-image-generator` · `07-avance` · en

In the progress section you see the road. The core, the real engine, the interface and the delete and edit text functions already work. The brand process is finished: an attempt can be cropped, the brand sheet is data, the brand piece is done and each attempt gets its score, with a discard that can be undone. Still missing are the workshop with delivery by folders, the judgment inbox, the pilot with the game, and a local director with a language model that helps write requests. And making it work on any computer, not just ours. Below is the news, week by week.

### `galivelop-workflow` · `02-vistazo` · es

¿En qué punto está? Está en desarrollo, en la versión cero punto diez punto dos, de la serie «Estable»: solo correcciones y revisiones. La próxima es la cero punto once, con las funciones nuevas que salieron de las recogidas, y después llegará la uno punto cero como versión base. El panel para ver y configurar los proyectos ya no va aquí: lo cubre Galivelop ADE. Falta todavía, y lo decimos claro: un instalador que lo ponga sin inteligencia artificial, y esa versión uno punto cero. Lo último que ha cambiado lo tienes en las novedades, más abajo.

### `galivelop-workflow` · `02-vistazo` · gl

En que punto está? Está en desenvolvemento, na versión cero punto dez punto dous, da serie «Estable»: só correccións e revisións. A próxima é a cero punto once, coas funcións novas que saíron das recollidas, e despois chegará a un punto cero como versión base. O panel para ver e configurar os proxectos xa non vai aquí: cóbreo Galivelop ADE. Falta aínda, e dicímolo claro: un instalador que o poña sen intelixencia artificial, e esa versión un punto cero. O último que cambiou tenlo nas novidades, máis abaixo.

### `galivelop-workflow` · `02-vistazo` · en

Where does it stand? It is in development, at version zero point ten point two, part of the «Stable» series: fixes and reviews only. The next one is zero point eleven, with the new features that came out of the harvests, and after that version one point zero will arrive as the base version. The dashboard to see and configure projects no longer belongs here: Galivelop ADE covers it. Work remains, and we say so plainly: an installer that sets it up without artificial intelligence, and that version one point zero. The latest changes are in the What's new section, further down.

### `galivelop-workflow` · `07-avance` · es

En el avance ves el camino. Las primeras versiones y los pilotos ya están hechos, y también las que añadieron la base, la medida del gasto, las preguntas con otros agentes, la interfaz y, la última, una versión estable, con un repaso de la documentación, la seguridad y los datos privados. Lo que falta: las funciones nuevas que salieron de las recogidas y, después, la versión base. Esa versión no trae panel propio: el panel lo cubre Galivelop ADE. Debajo están las novedades, semana a semana.

### `galivelop-workflow` · `07-avance` · gl

No avance ves o camiño. As primeiras versións e os pilotos xa están feitos, e tamén as que engadiron a base, a medida do gasto, as preguntas con outros axentes, a interface e, a última, unha versión estable, cunha revisión da documentación, da seguridade e dos datos privados. O que falta: as funcións novas que saíron das recollidas e, despois, a versión base. Esa versión non trae panel propio: o panel cóbreo Galivelop ADE. Debaixo están as novidades, semana a semana.

### `galivelop-workflow` · `07-avance` · en

In the progress section you see the road. The first versions and the pilots are done, and so are the ones that added the foundation, the spending measurement and the questions with other agents, the interface and, the latest, a stable version, with a review of the documentation, security and private data. What is missing: the new features that came out of the harvests and, after that, the base version. That version brings no dashboard of its own: Galivelop ADE covers the dashboard. Below is the news, week by week.

### `galivelop-terminal` · `02-vistazo` · es

¿En qué punto está? Está en desarrollo, con el código abierto. La última versión publicada es la uno punto cero punto seis, del ocho de diciembre. Tras la primera versión completa llegaron varios arreglos de las pruebas a mano: el instalador abierto desde el escritorio encuentra Claude Code y reconoce un mod puesto a mano. El instalador, los temas y el mod están probados en máquinas reales, con Linux y con Windows, y se pueden descargar. Lo siguiente son los recursos de marca del instalador, y después un barrido de sus detalles. Lo último que ha cambiado lo tienes en las novedades, más abajo.

### `galivelop-terminal` · `02-vistazo` · gl

En que punto está? Está en desenvolvemento, co código aberto. A última versión publicada é a un punto cero punto seis, do oito de decembro. Tras a primeira versión completa chegaron varios arranxos das probas a man: o instalador aberto desde o escritorio atopa Claude Code e recoñece un mod posto a man. O instalador, os temas e o mod están probados en máquinas reais, con Linux e con Windows, e pódense descargar. O seguinte son os recursos de marca do instalador, e despois un varrido dos seus detalles. O último que cambiou tes nas novidades, máis abaixo.

### `galivelop-terminal` · `02-vistazo` · en

Where does it stand? It is in development, with open code. The latest published version is one point zero point six, from the eighth of December. After the first complete version came several fixes from the hands-on tests: the installer opened from the desktop finds Claude Code and recognises a mod installed by hand. The installer, the themes and the mod are tested on real machines, with Linux and with Windows, and can be downloaded. Next come the installer's brand assets, and after that a sweep of its details. The latest changes are in the What's new section, further down.

### `galivelop-terminal` · `06-avance` · es

En el avance ves el camino. Está hecho todo lo previsto: el diseño, el instalador, el lenguaje y la marca dentro del mod, saber qué se espera, y las pruebas reales con la primera versión publicada, más sus arreglos. Lo que viene son los recursos de marca del instalador y, después, un barrido del instalador. Debajo están las novedades, semana a semana.

### `galivelop-terminal` · `06-avance` · gl

No avance ves o camiño. Está feito todo o previsto: o deseño, o instalador, a linguaxe e a marca dentro do mod, saber que se espera, e as probas reais coa primeira versión publicada, máis os seus arranxos. O que vén son os recursos de marca do instalador e, despois, un varrido do instalador. Debaixo están as novidades, semana a semana.

### `galivelop-terminal` · `06-avance` · en

In the roadmap you see the path. Everything planned is done. The design, the installer, the language and the brand inside the mod, knowing what is awaited, and the real tests with the first published version, plus its fixes. What comes next is the installer's brand assets and, after that, an installer clean-up. Below is the news, week by week.

## `inicio` · `02-proyectos` (texto corregido, 2026-12-08)

El audio integrado el 2026-12-08 dice «cinco proyectos que están naciendo» y nombra a Voice Generator y Model Atlas entre ellos, pero ya tienen ficha: en «Próximamente» quedan tres (Forge, Watch y ADE). Al llegar este audio, el texto de abajo sustituye al `proyectos` de `src/data/guiones/inicio.json` (los `enfoques` siguen valiendo: ya apuntan a las fichas de Voice y Models). 3 audios más: **18 en total**.

### `inicio` · `02-proyectos` · es

Empezamos por los proyectos, cada uno tal y como está hoy: qué es, cómo está hecho, en qué punto se encuentra y qué viene después. Tarkor es un juego de rol por texto donde el mundo sigue adelante aunque tú te detengas. toVeriAI parte de una idea: la verdad no es binaria. Por eso da un índice que explica cuánto puedes fiarte de una noticia. Galivelop-workflow es nuestra forma de trabajar con inteligencia artificial, empaquetada para que la use cualquier proyecto. Galivelop IG es un servicio para generar imágenes en tu propio equipo: pides, pruebas y eliges. Galivelop Terminal pone una línea de estado y temas de color en tu terminal. Galivelop Artifacts es un formato común y un validador para los archivos que se pasan entre proyectos. Galivelop Runtime es el núcleo común de los generadores locales: cola, turnos y un candado de máquina compartido. Galivelop Worlds es un kit para crear mundos de ficción vivos con inteligencia artificial local. Galivelop Voice Generator crea voces con inteligencia artificial local para los proyectos del taller. Y Model Atlas te dice qué modelo cabe en qué máquina. Justo debajo hay tres proyectos que están naciendo: una fábrica de datos para afinar nuestros modelos, un informe de cómo aguanta la máquina cada trabajo y un entorno para trabajar con agentes sobre tus repositorios. Cada uno tendrá su ficha cuando haya algo que enseñar.

### `inicio` · `02-proyectos` · gl

Comezamos polos proxectos, cada un tal e como está hoxe: que é, como está feito, en que punto se atopa e que vén despois. Tarkor é un xogo de rol por texto onde o mundo segue adiante aínda que ti te deteñas. toVeriAI parte dunha idea: a verdade non é binaria. Por iso dá un índice que explica canto podes fiarte dunha noticia. Galivelop-workflow é a nosa forma de traballar con intelixencia artificial, empaquetada para que a use calquera proxecto. Galivelop IG é un servizo para xerar imaxes no teu propio equipo: pides, probas e escolles. Galivelop Terminal pon unha liña de estado e temas de cor no teu terminal. Galivelop Artifacts é un formato común e un validador para os ficheiros que se pasan entre proxectos. Galivelop Runtime é o núcleo común dos xeradores locais: cola, quendas e un cadeado de máquina compartido. Galivelop Worlds é un kit para crear mundos de ficción vivos con intelixencia artificial local. Galivelop Voice Generator crea voces con intelixencia artificial local para os proxectos do obradoiro. E Model Atlas dite que modelo cabe en que máquina. Xusto debaixo hai tres proxectos que están a nacer: unha fábrica de datos para afinar os nosos modelos, un informe de como aguanta a máquina cada traballo e un contorno para traballar con axentes sobre os teus repositorios. Cada un terá a súa ficha cando haxa algo que ensinar.

### `inicio` · `02-proyectos` · en

We start with the projects, each one just as it is today: what it is, how it is built, where it stands and what comes next. Tarkor is a text role-playing game where the world keeps moving even when you stop. toVeriAI starts from one idea: truth is not binary. So it gives an index that explains how far you can trust a piece of news. Galivelop-workflow is our way of working with artificial intelligence, packaged so any project can use it. Galivelop IG is a service for generating images on your own computer: you ask, you try and you choose. Galivelop Terminal puts a status line and color themes in your terminal. Galivelop Artifacts is a shared format and a validator for the files projects pass to each other. Galivelop Runtime is the shared core of the local generators: queue, turns and a shared machine lock. Galivelop Worlds is a kit for making living fictional worlds with local artificial intelligence. Galivelop Voice Generator creates voices with local artificial intelligence for the workshop's projects. And Model Atlas tells you which model fits on which machine. Right below are three projects that are being born: a data factory to fine-tune our models, a report on how the machine copes with each job and an environment for working with agents on your repositories. Each one will get its own page when there is something to show.
