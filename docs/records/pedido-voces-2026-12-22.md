# Pedido de voces del 2026-12-22: Terminal, Image Generator, Models y equipo (18 audios, **P-qt0yf6**)

Pasada de `/gw-portal` del 2026-12-22. **Sustituye a P-zkpsff**, que se retira: entre el pedido y la grabación Terminal
publicó la v1.5.1 y pasó a estable, e Image Generator la v0.14.0, así que sus textos ya no eran verdad. Se añade Models
(v0.7.2). **Solo cambian estos trozos**; el resto de cada guion sigue valiendo.

Voces `lectora-es`, `lectora-gl` y `lectora-en`. El texto va tal cual. El guion del portal **no cambia hasta que llegue
el audio**. Archivos, en `final-mp3` del proyecto portal (los nuevos sustituyen a los que hay):

- `<idioma>/galivelop-terminal/02-vistazo.mp3` y `06-avance.mp3`
- `<idioma>/galivelop-image-generator/02-vistazo.mp3` y `07-avance.mp3`
- `<idioma>/galivelop-models/02-vistazo.mp3`
- `<idioma>/equipo/02-alvaro-garcia-grana.mp3`

Al integrar (portal): copiar los textos a los guiones, ajustar `enfoques`, `narra` a la fecha de entrega y las `notas` que
nombren versiones viejas, quitar de `equipo` la nota de pronunciación de «Developer» y «Evaluator», y
`node scripts/duracion-audios.mjs`.

## Galivelop Terminal

### `galivelop-terminal` · `02-vistazo` · es
¿En qué punto está? Es estable, con el código abierto. La última versión publicada es la uno punto cinco punto uno, del veinte de diciembre. El panel tiene cinco vistas, para lo general, la sesión, la máquina, los procesos y el ecosistema. En Linux enseña cómo va la máquina y lo que cuelga de Claude Code. Y si tienes las demás herramientas del taller, también los avisos pendientes, quién usa la gráfica y si el servicio de imágenes está en marcha. Lo contamos igual: falta ver todo eso en pantalla, y la vista de procesos aún no llega a Windows. El instalador, los temas y el mod se han probado en máquinas reales, con Linux y con Windows, y se pueden descargar. Lo siguiente son el historial y los avisos. Lo último que ha cambiado lo tienes en las novedades, más abajo.

### `galivelop-terminal` · `02-vistazo` · gl
En que punto está? É estable, co código aberto. A última versión publicada é a un punto cinco punto un, do vinte de decembro. O panel ten cinco vistas, para o xeral, a sesión, a máquina, os procesos e o ecosistema. En Linux amosa como vai a máquina e o que colga de Claude Code. E se tes as demais ferramentas do obradoiro, tamén os avisos pendentes, quen usa a gráfica e se o servizo de imaxes está en marcha. Contámolo igual: falta ver todo iso en pantalla, e a vista de procesos aínda non chega a Windows. O instalador, os temas e o mod están probados en máquinas reais, con Linux e con Windows, e pódense descargar. O seguinte son o historial e os avisos. O último que cambiou telo nas novidades, máis abaixo.

### `galivelop-terminal` · `02-vistazo` · en
Where does it stand? It is stable, with open code. The latest published version is one point five point one, from the twentieth of December. The panel has five views, for the overview, the session, the machine, the processes and the ecosystem. On Linux it shows how the machine is doing and what hangs from Claude Code. And if you have the workshop's other tools, it also shows the pending notices, who is using the graphics card and whether the image service is running. We tell you anyway: all of that is still to be seen on screen, and the processes view does not reach Windows yet. The installer, the themes and the mod have been tested on real machines, with Linux and with Windows, and can be downloaded. Next come the history and the alerts. The latest changes are in the What's new section, further down.

### `galivelop-terminal` · `06-avance` · es
En el avance ves el camino. Está hecho todo lo previsto para la primera versión completa: el diseño, el instalador, el lenguaje y la marca dentro del mod, saber qué se espera y las pruebas reales. Después llegaron la vista de Ayuda del instalador y las vistas del panel, con un barrido. Más tarde, enseñar cómo va la máquina y los procesos en segundo plano, en Linux. Lo que está en marcha es unir el panel con el resto del taller: casi todo está publicado, y falta ver qué tienen cargado los servicios de imágenes y de voz. Lo siguiente son el historial y los avisos. Después, más datos en el instalador. Debajo están las novedades, semana a semana.

### `galivelop-terminal` · `06-avance` · gl
No avance ves o camiño. Está feito todo o previsto para a primeira versión completa: o deseño, o instalador, a linguaxe e a marca dentro do mod, saber que se espera e as probas reais. Despois chegaron a vista de Axuda do instalador e as vistas do panel, cun varrido. Máis tarde, amosar como vai a máquina e os procesos en segundo plano, en Linux. O que está en marcha é unir o panel co resto do obradoiro: case todo está publicado, e falta ver que teñen cargado os servizos de imaxes e de voz. O seguinte son o historial e os avisos. Despois, máis datos no instalador. Debaixo están as novidades, semana a semana.

### `galivelop-terminal` · `06-avance` · en
In the progress section you see the road. Everything planned for the first complete version is done: the design, the installer, the language and the brand inside the mod, knowing what is awaited and the real tests. Then came the installer's Help view and the panel views, with a clean-up. Later, showing how the machine is doing and the background processes, on Linux. What is in progress is joining the panel with the rest of the workshop: almost all of it is published, and seeing what the image and voice services have loaded is still to come. Next come the history and the alerts. After that, more detail in the installer. Below is the news, week by week.

Cambia: «en desarrollo» pasa a «estable» (la persona, 2026-12-22: desde la 1.0.0 es estable), la versión y el ecosistema, ya en el panel.
Enfoques de `06-avance`, a añadir al aplicar: «los procesos en segundo plano» → `hito-1-4-procesos-en-segundo-plano`; «unir el panel con el resto del taller» → `hito-1-5-ecosistema-galivelop`; «el historial y los avisos» → `hito-1-6-historial-y-avisos`; «más datos en el instalador» → `hito-1-7-instalador`. Los demás siguen.

## Galivelop Image Generator

### `galivelop-image-generator` · `02-vistazo` · es
¿En qué punto está? Está en desarrollo, con el código abierto. La última versión publicada es la cero punto catorce punto cero: las demás aplicaciones del taller ya pueden preguntarle si está en marcha, qué modelo tiene cargado y en qué trabaja. Antes llegaron instalar la aplicación sin clonar el repositorio y compartir la tarjeta gráfica por turnos. Lo siguiente es un instalador gráfico. Y faltan cosas importantes, y lo contamos igual: probar a mano el recorrido completo de la interfaz y la bandeja, y probar el servicio con el juego World-Maker-Fantasy. Lo último que ha cambiado lo tienes en las novedades, más abajo.

### `galivelop-image-generator` · `02-vistazo` · gl
En que punto está? Está en desenvolvemento, co código aberto. A última versión publicada é a cero punto catorce punto cero: as demais aplicacións do obradoiro xa poden preguntarlle se está en marcha, que modelo ten cargado e en que traballa. Antes chegaron instalar a aplicación sen clonar o repositorio e compartir a tarxeta gráfica por quendas. O seguinte é un instalador gráfico. E faltan cousas importantes, e contámolo igual: probar á man o percorrido completo da interface e a bandexa, e probar o servizo co xogo World-Maker-Fantasy. O último que cambiou telo nas novidades, máis abaixo.

### `galivelop-image-generator` · `02-vistazo` · en
Where does it stand? It is in development, with open code. The latest published version is zero point fourteen point zero: the workshop's other applications can now ask it whether it is running, which model it has loaded and what it is working on. Before that came installing the application without cloning the repository and sharing the graphics card in turns. Next comes a graphical installer. Important things are still missing, and we tell you anyway: trying by hand the full path through the interface and the tray, and testing the service with the game World-Maker-Fantasy. What changed most recently is in the What's new section, further down.

### `galivelop-image-generator` · `07-avance` · es
En el avance ves el camino. Ya funcionan el núcleo, el motor real, la interfaz y las funciones de borrar y editar texto. El proceso de marca va muy avanzado: se puede recortar un intento, la hoja de marca es un dato, la pieza de marca está hecha y cada intento recibe su nota, con un descarte que se puede deshacer. También están hechos el taller, la entrega por carpetas y la bandeja de juicios. Y también el instalador, para tener la aplicación sin clonar el repositorio, la tarjeta gráfica compartida y el estado del servicio, que las demás aplicaciones del taller pueden consultar. Lo que viene ahora es un instalador con ventanas. Después, el piloto con el juego y un director local con un modelo de lenguaje que ayude a redactar pedidos. Y que funcione en cualquier equipo, no solo en el nuestro. Debajo están las novedades, semana a semana.

### `galivelop-image-generator` · `07-avance` · gl
No avance ves o camiño. Xa funcionan o núcleo, o motor real, a interface e as funcións de borrar e editar texto. O proceso de marca vai moi avanzado: pódese recortar un intento, a folla de marca é un dato, a peza de marca está feita e cada intento recibe a súa nota, cun descarte que se pode desfacer. Tamén están feitos o obradoiro, a entrega por cartafoles e a bandexa de xuízos. E tamén o instalador, para ter a aplicación sen clonar o repositorio, a tarxeta gráfica compartida e o estado do servizo, que as demais aplicacións do obradoiro poden consultar. O que vén agora é un instalador con xanelas. Despois, o piloto co xogo e un director local cun modelo de linguaxe que axude a redactar pedidos. E que funcione en calquera equipo, non só no noso. Debaixo están as novidades, semana a semana.

### `galivelop-image-generator` · `07-avance` · en
In the progress section you see the road. The core, the real engine, the interface and the delete and edit text functions already work. The brand process is well advanced: an attempt can be cropped, the brand sheet is data, the brand piece is done and each attempt gets its score, with a discard that can be undone. The workshop, delivery by folders and the judgement tray are also done. So are the installer, to have the application without cloning the repository, the shared graphics card and the service status, which the workshop's other applications can check. What comes now is an installer with windows. After that, the pilot with the game and a local director with a language model that helps write requests. And making it work on any computer, not just ours. Below is the news, week by week.

Cambia: la 0.14.0 y el estado del servicio; lo siguiente es el instalador gráfico y el piloto pasa a «después».
Enfoques de `07-avance`, a ajustar al aplicar: «un instalador» pasa a «Y también el instalador» (gl «E tamén o instalador», en «So are the installer») → `hito-0-12-instalador`; se añaden «la tarjeta gráfica compartida» → `hito-0-13-gpu-compartida` y «el estado del servicio» → `hito-0-14-estado-del-servicio`. Los demás siguen.

## Galivelop Models (Model Atlas)

### `galivelop-models` · `02-vistazo` · es
¿En qué punto está? Está en desarrollo, con el código abierto. La versión publicada es la cero punto siete punto dos. Con ella el atlas ya lee el hardware del equipo, y lo dice en un formato fijo que otros programas pueden leer. También valida el catálogo, dice si un modelo cabe en una máquina, recomienda y exporta el catálogo para otras herramientas. El catálogo tiene quince modelos y dos máquinas. Lo siguiente son las medidas reales, que esperan a Galivelop Evaluator. Y falta algo importante, y lo contamos igual: probar la detección de verdad en la Steam Deck y en Windows. Lo último que ha cambiado lo tienes en las novedades, más abajo.

### `galivelop-models` · `02-vistazo` · gl
En que punto está? Está en desenvolvemento, co código aberto. A versión publicada é a cero punto sete punto dous. Con ela o atlas xa le o hardware do equipo, e dío nun formato fixo que outros programas poden ler. Tamén valida o catálogo, di se un modelo cabe nunha máquina, recomenda e exporta o catálogo para outras ferramentas. O catálogo ten quince modelos e dúas máquinas. O seguinte son as medidas reais, que agardan por Galivelop Evaluator. E falta algo importante, e contámolo igual: probar a detección de verdade na Steam Deck e en Windows. O último que cambiou telo nas novidades, máis abaixo.

### `galivelop-models` · `02-vistazo` · en
Where does it stand? It is in development, with open code. The published version is zero point seven point two. With it the atlas already reads the computer's hardware, and reports it in a fixed format that other programs can read. It also validates the catalogue, says whether a model fits on a machine, recommends, and exports the catalogue for other tools. The catalogue has fifteen models and two machines. Next come the real measurements, which wait for Galivelop Evaluator. And something important is still missing, and we tell you anyway: testing detection for real on the Steam Deck and on Windows. What changed most recently is in the What's new section, further down.

Cambia: la versión (0.3.2 a 0.7.2) y el formato fijo de la detección.

## Equipo

### `equipo` · `02-alvaro-garcia-grana` · es
Empezamos por Álvaro García Graña, fundador del taller. Es arquitecto de software e ingeniero de sistemas de inteligencia artificial, y le interesa sobre todo la infraestructura que funciona en local. Creó Tarkor, Galivelop-workflow y Galivelop IG, y forma parte del equipo de toVeriAI. Pulsa Ver perfil para conocer más de él.

### `equipo` · `02-alvaro-garcia-grana` · gl
Comezamos por Álvaro García Graña, fundador do obradoiro. É arquitecto de software e enxeñeiro de sistemas de intelixencia artificial, e interésalle sobre todo a infraestrutura que funciona en local. Creou Tarkor, Galivelop-workflow e Galivelop IG, e forma parte do equipo de toVeriAI. Preme Ver perfil para coñecer máis del.

### `equipo` · `02-alvaro-garcia-grana` · en
We start with Álvaro García Graña, founder of the workshop. He is a software architect and an artificial intelligence systems engineer, and he is especially interested in infrastructure that runs locally. He created Tarkor, Galivelop-workflow and Galivelop IG, and he is part of the toVeriAI team. Click View profile to find out more about him.

Igual que en P-zkpsff: se quita la frase de los dos productos privados.
