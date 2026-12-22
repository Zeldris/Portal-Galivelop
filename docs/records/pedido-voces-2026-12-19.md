# Pedido de voces del 2026-12-19: Image Generator, Terminal y equipo (15 audios, **P-zkpsff**)

**Retirado el 2026-12-22**: lo sustituye P-qt0yf6 (`pedido-voces-2026-12-22.md`).

Pasada de `/gw-portal` del 2026-12-19. Image Generator publicó la v0.13.1 y Terminal la v1.4.2: en sus guiones dejan de
ser verdad `vistazo` (la versión y lo siguiente) y `avance` (lo que estaba en marcha ya está hecho). En `equipo`, el
trozo de Álvaro aún nombra Galivelop Developer y Galivelop Evaluator, que salieron del portal el 2026-12-15 (P-9h2jzm).
**Solo cambian estos trozos**; el resto de cada guion sigue valiendo (comprobado el 2026-12-19).

Voces `lectora-es`, `lectora-gl` y `lectora-en`. El texto va tal cual. El guion del portal **no cambia hasta que llegue
el audio**, para que texto y voz sigan coincidiendo. Archivos, en `final-mp3` del proyecto portal (ya existen con el
texto viejo; los nuevos los sustituyen):

- `<idioma>/galivelop-image-generator/02-vistazo.mp3` y `07-avance.mp3`
- `<idioma>/galivelop-terminal/02-vistazo.mp3` y `06-avance.mp3`
- `<idioma>/equipo/02-alvaro-garcia-grana.mp3`

Al integrar (portal): copiar los textos a los guiones, ajustar `enfoques` (abajo), `narra` a la fecha de entrega,
`notas` de Terminal (dice «hoy la uno punto uno punto uno»), quitar de `equipo` la nota de pronunciación de
«Developer» y «Evaluator», y `node scripts/duracion-audios.mjs`.

## Galivelop Image Generator

### `galivelop-image-generator` · `02-vistazo` · es
¿En qué punto está? Está en desarrollo, con el código abierto. La última versión publicada es la cero punto trece punto uno: la aplicación ya se instala, se actualiza y se desinstala sin clonar el repositorio, y la tarjeta gráfica se comparte por turnos con las demás aplicaciones del taller. Antes llegaron la bandeja, el taller y la entrega por carpetas. Lo siguiente es el piloto con el juego. Y faltan cosas importantes, y lo contamos igual: probar a mano el recorrido completo de la interfaz y la bandeja, y probar el servicio con el juego World-Maker-Fantasy. Lo último que ha cambiado lo tienes en las novedades, más abajo.

### `galivelop-image-generator` · `02-vistazo` · gl
En que punto está? Está en desenvolvemento, co código aberto. A última versión publicada é a cero punto trece punto un: a aplicación xa se instala, se actualiza e se desinstala sen clonar o repositorio, e a tarxeta gráfica compártese por quendas coas demais aplicacións do obradoiro. Antes chegaron a bandexa, o obradoiro e a entrega por cartafoles. O seguinte é o piloto co xogo. E faltan cousas importantes, e contámolo igual: probar á man o percorrido completo da interface e a bandexa, e probar o servizo co xogo World-Maker-Fantasy. O último que cambiou telo nas novidades, máis abaixo.

### `galivelop-image-generator` · `02-vistazo` · en
Where does it stand? It is in development, with open code. The latest published version is zero point thirteen point one: the application now installs, updates and uninstalls without cloning the repository, and the graphics card is shared in turns with the workshop's other applications. Before that came the tray, the workshop and delivery by folders. Next comes the pilot with the game. Important things are still missing, and we tell you anyway: trying by hand the full path through the interface and the tray, and testing the service with the game World-Maker-Fantasy. What changed most recently is in the What's new section, further down.

Cambia: la versión (0.11.1 a 0.13.1) y lo nuevo que trae; «antes» pasa a la bandeja y el taller; lo siguiente deja de ser el instalador (hecho) y pasa a ser el piloto.

### `galivelop-image-generator` · `07-avance` · es
En el avance ves el camino. Ya funcionan el núcleo, el motor real, la interfaz y las funciones de borrar y editar texto. El proceso de marca va muy avanzado: se puede recortar un intento, la hoja de marca es un dato, la pieza de marca está hecha y cada intento recibe su nota, con un descarte que se puede deshacer. También están hechos el taller, la entrega por carpetas y la bandeja de juicios. Y también el instalador, para tener la aplicación sin clonar el repositorio, y la tarjeta gráfica compartida con las demás aplicaciones del taller. Lo que viene ahora es el piloto con el juego. Después, un director local con un modelo de lenguaje que ayude a redactar pedidos. Y que funcione en cualquier equipo, no solo en el nuestro. Debajo están las novedades, semana a semana.

### `galivelop-image-generator` · `07-avance` · gl
No avance ves o camiño. Xa funcionan o núcleo, o motor real, a interface e as funcións de borrar e editar texto. O proceso de marca vai moi avanzado: pódese recortar un intento, a folla de marca é un dato, a peza de marca está feita e cada intento recibe a súa nota, cun descarte que se pode desfacer. Tamén están feitos o obradoiro, a entrega por cartafoles e a bandexa de xuízos. E tamén o instalador, para ter a aplicación sen clonar o repositorio, e a tarxeta gráfica compartida coas demais aplicacións do obradoiro. O que vén agora é o piloto co xogo. Despois, un director local cun modelo de linguaxe que axude a redactar pedidos. E que funcione en calquera equipo, non só no noso. Debaixo están as novidades, semana a semana.

### `galivelop-image-generator` · `07-avance` · en
In the progress section you see the road. The core, the real engine, the interface and the delete and edit text functions already work. The brand process is well advanced: an attempt can be cropped, the brand sheet is data, the brand piece is done and each attempt gets its score, with a discard that can be undone. The workshop, delivery by folders and the judgement tray are also done. So are the installer, to have the application without cloning the repository, and the graphics card shared with the workshop's other applications. What comes now is the pilot with the game. After that, a local director with a language model that helps write requests. And making it work on any computer, not just ours. Below is the news, week by week.

Cambia: lo «en marcha» (instalador) pasa a hecho y se suma la GPU compartida; el piloto pasa a ser lo que viene y el director local, «después». Sin números de versión.
Enfoques del trozo `avance` (a ajustar al aplicar el guion): la frase `un instalador` (ver `hito-0-12-instalador`) pasa a `Y también el instalador` y se añade `la tarjeta gráfica compartida` (ver `hito-0-13-gpu-compartida`); `el piloto con el juego` sigue; en gl: `E tamén o instalador` y `a tarxeta gráfica compartida`; en en: `So are the installer` y `the graphics card shared`. `hito-0-13-gpu-compartida` es el `data-guion` esperado del hito nuevo (slug de «0.13 GPU compartida»); compruébalo en el test de enfoques.

## Galivelop Terminal

### `galivelop-terminal` · `02-vistazo` · es
¿En qué punto está? Está en desarrollo, con el código abierto. La última versión publicada es la uno punto cuatro punto dos, del diecisiete de diciembre. El panel tiene cinco vistas, para lo general, la sesión, la máquina, los procesos y el ecosistema. En Linux enseña cómo va la máquina, con la memoria de cada modelo de IA local, y lo que cuelga de Claude Code, aunque aún falta verlo en pantalla. Windows todavía no lo tiene. El instalador, los temas y el mod se han probado en máquinas reales, con Linux y con Windows, y se pueden descargar. Lo siguiente es el ecosistema de Galivelop: el buzón de gvsd, la cola de grun y los servicios de imágenes y voz. Lo último que ha cambiado lo tienes en las novedades, más abajo.

### `galivelop-terminal` · `02-vistazo` · gl
En que punto está? Está en desenvolvemento, co código aberto. A última versión publicada é a un punto catro punto dous, do dezasete de decembro. O panel ten cinco vistas, para o xeral, a sesión, a máquina, os procesos e o ecosistema. En Linux ensina como vai a máquina, coa memoria de cada modelo de IA local, e o que colga de Claude Code, aínda que falta velo en pantalla. Windows aínda non o ten. O instalador, os temas e o mod están probados en máquinas reais, con Linux e con Windows, e pódense descargar. O seguinte é o ecosistema de Galivelop: o buzón de gvsd, a cola de grun e os servizos de imaxes e voz. O último que cambiou telo nas novidades, máis abaixo.

### `galivelop-terminal` · `02-vistazo` · en
Where does it stand? It is in development, with open code. The latest published version is one point four point two, from the seventeenth of December. The panel has five views, for the overview, the session, the machine, the processes and the ecosystem. On Linux it shows how the machine is doing, with the memory of each local AI model, and what hangs from Claude Code, although it is still to be seen on screen. Windows does not have it yet. The installer, the themes and the mod have been tested on real machines, with Linux and with Windows, and can be downloaded. Next comes the Galivelop ecosystem: the gvsd inbox, the grun queue and the image and voice services. The latest changes are in the What's new section, further down.

### `galivelop-terminal` · `06-avance` · es
En el avance ves el camino. Está hecho todo lo previsto para la primera versión completa: el diseño, el instalador, el lenguaje y la marca dentro del mod, saber qué se espera y las pruebas reales. Después llegaron la vista de Ayuda del instalador y las vistas del panel, con un barrido. Más tarde, enseñar cómo va la máquina y los procesos en segundo plano, que ya están hechos en Linux. Lo que viene es unir el panel con el resto del ecosistema de Galivelop. Debajo están las novedades, semana a semana.

### `galivelop-terminal` · `06-avance` · gl
No avance ves o camiño. Está feito todo o previsto para a primeira versión completa: o deseño, o instalador, a linguaxe e a marca dentro do mod, saber que se espera e as probas reais. Despois chegaron a vista de Axuda do instalador e as vistas do panel, cun varrido. Máis tarde, amosar como vai a máquina e os procesos en segundo plano, que xa están feitos en Linux. O que vén é unir o panel co resto do ecosistema de Galivelop. Debaixo están as novidades, semana a semana.

### `galivelop-terminal` · `06-avance` · en
In the progress section you see the road. Everything planned for the first complete version is done: the design, the installer, the language and the brand inside the mod, knowing what is awaited and the real tests. Then came the installer's Help view and the panel views, with a clean-up. Later, showing how the machine is doing and the background processes, which are already done on Linux. What comes next is joining the panel with the rest of the Galivelop ecosystem. Below is the news, week by week.

**Qué cambia y por qué:**
- `02-vistazo`: versión 1.4.2 del 17 de diciembre; lo siguiente deja de ser los datos de la máquina (ya hechos) y pasa a ser el ecosistema (hito 1.5); dice que Windows aún no. Conserva la única mención de versión.
- `06-avance`: «cómo va la máquina» ya no es lo que está en marcha; se añaden máquina y procesos como hechos y el ecosistema como lo que viene. Sin números.
- `enfoques` de `06-avance` (en el JSON, al aplicar): la frase «cómo va la máquina» sigue apuntando a `hito-1-3-la-maquina`; añadir «los procesos en segundo plano» (gl «os procesos en segundo plano», en «the background processes») con `ver: hito-1-4-procesos-en-segundo-plano`. Comprobar que las frases quedan únicas en el es.
- Sin cambios (siguen siendo verdad): `01-cabecera`, `03-resumen`, `04-afondo` (siguen siendo tres apartados), `05-tecnica`, `07-participar`.
- `notas` del guion (no es trozo): dice «hoy la uno punto uno punto uno»; actualizar a la 1.4.2 y «lo siguiente, el ecosistema» al aplicar. `narra` pasa a 2026-12-19 y hay que rehacer `duracion` con `node scripts/duracion-audios.mjs` al llegar el audio.

## Equipo

### `equipo` · `02-alvaro-garcia-grana` · es
Empezamos por Álvaro García Graña, fundador del taller. Es arquitecto de software e ingeniero de sistemas de inteligencia artificial, y le interesa sobre todo la infraestructura que funciona en local. Creó Tarkor, Galivelop-workflow y Galivelop IG, y forma parte del equipo de toVeriAI. Pulsa Ver perfil para conocer más de él.

### `equipo` · `02-alvaro-garcia-grana` · gl
Comezamos por Álvaro García Graña, fundador do obradoiro. É arquitecto de software e enxeñeiro de sistemas de intelixencia artificial, e interésalle sobre todo a infraestrutura que funciona en local. Creou Tarkor, Galivelop-workflow e Galivelop IG, e forma parte do equipo de toVeriAI. Preme Ver perfil para coñecer máis del.

### `equipo` · `02-alvaro-garcia-grana` · en
We start with Álvaro García Graña, founder of the workshop. He is a software architect and an artificial intelligence systems engineer, and he is especially interested in infrastructure that runs locally. He created Tarkor, Galivelop-workflow and Galivelop IG, and he is part of the toVeriAI team. Click View profile to find out more about him.

Cambia: se quita la frase de los dos productos; la bio y el perfil de Álvaro hablan de Tarkor, Galivelop-workflow, Galivelop IG y toVeriAI. Los demás trozos de `equipo` no cambian.
