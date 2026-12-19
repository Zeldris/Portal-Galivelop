# Pedido de voces del 2026-12-20: Galivelop Share Dealer y el inicio (24 audios)

Enviado por gvsd como **P-5v9dav** (2026-12-20).

Galivelop Share Dealer pasa de «Próximamente» a ficha (la persona, 2026-12-20). Su ficha y su guion esperan en
`docs/records/pendiente-galivelop-shared-dealer/`; se publican cuando lleguen estos audios y las imágenes de
`docs/records/pedido-generador-2026-12-20.md`. Son **24 audios**: 7 trozos × 3 idiomas del guion nuevo (21) y el trozo
`proyectos` de `inicio`, reescrito, × 3 (3). El guion del portal **no cambia hasta que llegue el audio**.

Voces `lectora-es`, `lectora-gl` y `lectora-en`. El texto va tal cual. Para el adelanto, carpeta
`~/.local/share/galivelop-voice/proyectos/portal/escucha/adelanto/galivelop-shared-dealer@0.6.0/` con `<nn>-<sección>.txt`
y `.wav` (`01-cabecera` … `07-participar`); el trozo de `inicio`, en `adelanto/inicio@2026-12-20/02-proyectos.txt` y
`.wav`. Los definitivos, en `final-mp3` del proyecto portal: `<idioma>/galivelop-shared-dealer/<nn>-<sección>.mp3` y
`<idioma>/inicio/02-proyectos.mp3` (este ya existe con el texto viejo; el nuevo lo sustituye).

**Pronunciación.** «Galivelop» ga-li-ve-LOP. «Share Dealer» a la inglesa (share díler); «GVSDealer», «ge-uve-ese-díler».
«Python» a la inglesa (páizon). «Rust» a la inglesa (rast). «Freya» (fréi-a). «skills» a la inglesa (eskils). «Windows»
(uíndous). «repo» (rrépo). En gallego, «unha» suena «unga» (se pasa, regrabar). El guion no dice «gvsd» en voz alta.

Al integrar (portal): copiar `ficha.json` a `src/data/proyectos/galivelop-shared-dealer.json` y `guion.json` a
`src/data/guiones/galivelop-shared-dealer.json`; copiar los textos de `inicio` y ajustar sus `enfoques` (abajo); `narra`
a la fecha de entrega; `node scripts/duracion-audios.mjs`.

### `galivelop-shared-dealer` · `01-cabecera` · es
¿Y si un repositorio pudiera pedirle algo a otro sin que tú hagas de mensajero? Eso es Galivelop Share Dealer, o GVSDealer: un buzón común donde el mensaje se guarda, llega a su destino y se sigue hasta cerrarlo. Es código abierto.

### `galivelop-shared-dealer` · `01-cabecera` · gl
E se un repositorio puidese pedirlle algo a outro sen que ti fagas de mensaxeiro? Iso é Galivelop Share Dealer, ou GVSDealer: un buzón común onde a mensaxe se garda, chega ao seu destino e se segue ata pechala. É código aberto.

### `galivelop-shared-dealer` · `01-cabecera` · en
What if one repository could ask another for something without you playing messenger? That is Galivelop Share Dealer, or GVSDealer: a shared mailbox where the message is kept, reaches its destination and is tracked until it is closed. It is open source.

### `galivelop-shared-dealer` · `02-vistazo` · es
¿En qué punto está? Está en desarrollo, en beta y con el código abierto. La última versión publicada es la cero punto seis punto cero, del diecinueve de diciembre: un repo puede avisar de un cambio de contrato a todos los que lo usan, y cada uno responde. Antes llegaron los equipos, las peticiones con archivos y la aplicación que trabaja sola. Lo siguiente son más canales: propuestas al flujo de trabajo y consultas a otro repo. Y faltan cosas importantes, y lo contamos igual: probar un cambio de contrato con dos personas de verdad, el vigía en una máquina real y los archivos en Windows. Lo último que ha cambiado lo tienes en las novedades, más abajo.

### `galivelop-shared-dealer` · `02-vistazo` · gl
En que punto está? Está en desenvolvemento, en beta e co código aberto. A última versión publicada é a cero punto seis punto cero, do dezanove de decembro: un repo pode avisar dun cambio de contrato a todos os que o usan, e cada un responde. Antes chegaron os equipos, as peticións con ficheiros e a aplicación que traballa soa. O seguinte son máis canles: propostas ao fluxo de traballo e consultas a outro repo. E faltan cousas importantes, e contámolo igual: probar un cambio de contrato con dúas persoas de verdade, a vixía nunha máquina real e os ficheiros en Windows. O último que cambiou telo nas novidades, máis abaixo.

### `galivelop-shared-dealer` · `02-vistazo` · en
Where does it stand? It is in development, in beta and with open code. The latest published version is zero point six point zero, from the nineteenth of December: a repo can announce a contract change to everyone who uses it, and each one answers. Before that came teams, requests with files and the app that works on its own. Next come more channels: proposals to the workflow and queries to another repo. Important things are still missing, and we tell you anyway: trying a contract change with two real people, the watcher on a real machine and the files on Windows. What changed most recently is in the What's new section, further down.

### `galivelop-shared-dealer` · `03-resumen` · es
Cuando trabajas con varios repositorios, las peticiones viajan en archivos sueltos o en issues, y tú acabas copiando mensajes de una sesión a otra. Y se pierden, porque nadie da acuse. GVSDealer es el sitio común. Un repo deja un mensaje para otro, el destino lo encuentra al empezar su sesión, y el estado se sigue hasta cerrarlo. Hay peticiones con seguimiento, y cuatro canales: petición, aviso, anuncio y cambio de contrato. Las entregas pueden traer archivos, que se comprueban antes de guardarlos. Hay equipos, con permisos por correo. Hay skills para que los agentes lo usen solos. Y hay una aplicación de escritorio para ti. Se usa así. Instalas la aplicación. Preparas el repo de datos. Das de alta tus repos y envías la primera petición. Y recibes, aceptas y sigues.

### `galivelop-shared-dealer` · `03-resumen` · gl
Cando traballas con varios repositorios, as peticións viaxan en ficheiros soltos ou en issues, e ti acabas copiando mensaxes dunha sesión a outra. E pérdense, porque ninguén dá acuse. GVSDealer é o sitio común. Un repo deixa unha mensaxe para outro, o destino atópaa ao comezar a súa sesión, e o estado séguese ata pechala. Hai peticións con seguimento, e catro canles: petición, aviso, anuncio e cambio de contrato. As entregas poden traer ficheiros, que se comproban antes de gardalos. Hai equipos, con permisos por correo. Hai skills para que os axentes o usen sós. E hai unha aplicación de escritorio para ti. Úsase así. Instalas a aplicación. Preparas o repo de datos. Das de alta os teus repos e envías a primeira petición. E recibes, aceptas e segues.

### `galivelop-shared-dealer` · `03-resumen` · en
When you work with several repositories, requests travel in loose files or issues, and you end up copying messages from one session to another. And they get lost, because nobody acknowledges. GVSDealer is the shared place. One repo leaves a message for another, the target finds it when its session starts, and the state is tracked until it is closed. There are requests that are tracked, and four channels: request, notice, announcement and contract change. Deliveries can bring files, which are checked before being saved. There are teams, with e-mail permissions. There are skills so agents use it on their own. And there is a desktop app for you. You use it like this. You install the app. You prepare the data repo. You register your repos and send the first request. And you receive, accept and follow.

### `galivelop-shared-dealer` · `04-afondo` · es
Si quieres ir a fondo, hay tres apartados. El primero explica los canales. El segundo cuenta cómo avanza una petición, de abierta a cerrada. Y el tercero dice lo que todavía no hemos probado.

### `galivelop-shared-dealer` · `04-afondo` · gl
Se queres ir ao fondo, hai tres apartados. O primeiro explica as canles. O segundo conta como avanza unha petición, de aberta a pechada. E o terceiro di o que aínda non probamos.

### `galivelop-shared-dealer` · `04-afondo` · en
If you want to go deeper, there are three sections. The first explains the channels. The second tells how a request moves along, from open to closed. And the third says what we have not tried yet.

### `galivelop-shared-dealer` · `05-tecnica` · es
¿Y cómo está hecho? Los mensajes viven en un repositorio de datos aparte y privado, y GVSDealer nunca escribe en el repo de destino. Cada cambio es un evento que no se edita, y el estado se calcula leyéndolos en orden. Una escritura solo cuenta cuando está en el remoto: si el envío se rechaza, se rehace entera. Una sola orden, en Python y sin dependencias, es la única que lee y escribe los datos, y la aplicación, en Rust con Freya, solo pinta lo que ella devuelve. Y es la persona quien acepta o rechaza; el agente hace lo demás. Por el camino aprendimos que una petición sin acuse es una petición que nadie sabe si se leyó. Y que una versión vieja puede saltarse lo nuevo sin avisar.

### `galivelop-shared-dealer` · `05-tecnica` · gl
E como está feito? As mensaxes viven nun repositorio de datos á parte e privado, e GVSDealer nunca escribe no repo de destino. Cada cambio é un evento que non se edita, e o estado calcúlase lendo os en orde. Unha escritura só conta cando está no remoto: se o envío se rexeita, refaise enteira. Unha soa orde, en Python e sen dependencias, é a única que le e escribe os datos, e a aplicación, en Rust con Freya, só pinta o que ela devolve. E é a persoa quen acepta ou rexeita; o axente fai o demais. Polo camiño aprendemos que unha petición sen acuse é unha petición que ninguén sabe se se leu. E que unha versión vella pode saltarse o novo sen avisar.

### `galivelop-shared-dealer` · `05-tecnica` · en
And how is it built? Messages live in a separate, private data repository, and GVSDealer never writes to the target repo. Every change is an event that is never edited, and the state is computed by reading them in order. A write only counts once it is on the remote: if the push is rejected, it is redone whole. A single command, in Python and with no dependencies, is the only one that reads and writes the data, and the app, in Rust with Freya, only paints what it returns. And it is the person who accepts or rejects; the agent does the rest. Along the way we learned that a request with no acknowledgement is one nobody knows was read. And that an old version can skip the new without telling you.

### `galivelop-shared-dealer` · `06-avance` · es
En el avance ves el camino. Está hecho lo básico: la primera beta, con sus peticiones, avisos y anuncios, y su aplicación. Después llegaron el pulido, la aplicación que trabaja sola y los equipos. Más tarde, las peticiones con archivos y los cambios de contrato. Lo que viene ahora son más canales: propuestas al flujo de trabajo y consultas a otro repo. Después, las integraciones con otras herramientas del taller. Y al final, el camino que cierra la beta. Debajo están las novedades, semana a semana.

### `galivelop-shared-dealer` · `06-avance` · gl
No avance ves o camiño. Está feito o básico: a primeira beta, coas súas peticións, avisos e anuncios, e a súa aplicación. Despois chegaron o pulido, a aplicación que traballa soa e os equipos. Máis tarde, as peticións con ficheiros e os cambios de contrato. O que vén agora son máis canles: propostas ao fluxo de traballo e consultas a outro repo. Despois, as integracións con outras ferramentas do obradoiro. E ao final, o camiño que pecha a beta. Debaixo están as novidades, semana a semana.

### `galivelop-shared-dealer` · `06-avance` · en
In the progress section you see the road. The basics are done: the first beta, with its requests, notices and announcements, and its app. Then came the polish, the app that works on its own and teams. Later, requests with files and contract changes. What comes now are more channels: proposals to the workflow and queries to another repo. After that, the integrations with other workshop tools. And at the end, the road that closes the beta. Below is the news, week by week.

### `galivelop-shared-dealer` · `07-participar` · es
Galivelop Share Dealer está abierto a colaboración, y el código es público. Si quieres aportar, aprender o simplemente saber más, escríbenos y te contamos cómo. Gracias por escuchar.

### `galivelop-shared-dealer` · `07-participar` · gl
Galivelop Share Dealer está aberto a colaboración, e o código é público. Se queres achegar, aprender ou simplemente saber máis, escríbenos e contámosche como. Grazas por escoitar.

### `galivelop-shared-dealer` · `07-participar` · en
Galivelop Share Dealer is open to collaboration, and the code is public. If you want to contribute, learn or simply find out more, write to us and we will tell you how. Thank you for listening.

## Inicio: el trozo `proyectos` (reescrito)

Con la ficha, Share Dealer deja de ser «un recadero» entre los proyectos que nacen: pasa a la lista de los que ya
tienen ficha y «cinco» pasa a «cuatro». **Cambia solo este trozo** de `inicio` (posición 2); el resto de `inicio` sigue
valiendo. Al integrar: quitar el `enfoque` de «un recadero» (`proxima-galivelop-shared-dealer`), añadir
`Galivelop Share Dealer es` / `Galivelop Share Dealer é` / `Galivelop Share Dealer is` con
`ver: proyecto-galivelop-shared-dealer` (entre el de Voice Generator y el de «Y Model Atlas»), y cambiar el de
«Justo debajo hay cinco proyectos» a `Justo debajo hay cuatro proyectos` / `Xusto debaixo hai catro proxectos` /
`Right below are four projects`. Después, `narra` de `inicio`.

### `inicio` · `02-proyectos` · es
Empezamos por los proyectos, cada uno tal y como está hoy: qué es, cómo está hecho, en qué punto se encuentra y qué viene después. Tarkor es un juego de rol por texto donde el mundo sigue adelante aunque tú te detengas. toVeriAI parte de una idea: la verdad no es binaria. Por eso da un índice que explica cuánto puedes fiarte de una noticia. Galivelop-workflow es nuestra forma de trabajar con inteligencia artificial, empaquetada para que la use cualquier proyecto. Galivelop IG es un servicio para generar imágenes en tu propio equipo: pides, pruebas y eliges. Galivelop Terminal pone una línea de estado y temas de color en tu terminal. Galivelop Artifacts es un formato común y un validador para los archivos que se pasan entre proyectos. Galivelop Runtime es el núcleo común de los generadores locales: cola, turnos y un candado de máquina compartido. Galivelop Worlds es un kit para crear mundos de ficción vivos con inteligencia artificial local. Galivelop Voice Generator crea voces con inteligencia artificial local para los proyectos del taller. Galivelop Share Dealer es un recadero para que un repositorio le pida cosas a otro. Y Model Atlas te dice qué modelo cabe en qué máquina. Justo debajo hay cuatro proyectos que están naciendo: una fábrica de datos para afinar nuestros modelos, un informe de cómo aguanta la máquina cada trabajo, un entorno para trabajar con agentes sobre tus repositorios y un sitio para descargar los productos del taller. Cada uno tendrá su ficha cuando haya algo que enseñar.

### `inicio` · `02-proyectos` · gl
Comezamos polos proxectos, cada un tal e como está hoxe: que é, como está feito, en que punto se atopa e que vén despois. Tarkor é un xogo de rol por texto onde o mundo segue adiante aínda que ti te deteñas. toVeriAI parte dunha idea: a verdade non é binaria. Por iso dá un índice que explica canto podes fiarte dunha noticia. Galivelop-workflow é a nosa forma de traballar con intelixencia artificial, empaquetada para que a use calquera proxecto. Galivelop IG é un servizo para xerar imaxes no teu propio equipo: pides, probas e escolles. Galivelop Terminal pon unha liña de estado e temas de cor no teu terminal. Galivelop Artifacts é un formato común e un validador para os ficheiros que se pasan entre proxectos. Galivelop Runtime é o núcleo común dos xeradores locais: cola, quendas e un cadeado de máquina compartido. Galivelop Worlds é un kit para crear mundos de ficción vivos con intelixencia artificial local. Galivelop Voice Generator crea voces con intelixencia artificial local para os proxectos do obradoiro. Galivelop Share Dealer é un recadeiro para que un repositorio lle pida cousas a outro. E Model Atlas dite que modelo cabe en que máquina. Xusto debaixo hai catro proxectos que están a nacer: unha fábrica de datos para afinar os nosos modelos, un informe de como aguanta a máquina cada traballo, un contorno para traballar con axentes sobre os teus repositorios e un sitio para descargar os produtos do obradoiro. Cada un terá a súa ficha cando haxa algo que ensinar.

### `inicio` · `02-proyectos` · en
We start with the projects, each one just as it is today: what it is, how it is built, where it stands and what comes next. Tarkor is a text role-playing game where the world keeps moving even when you stop. toVeriAI starts from one idea: truth is not binary. So it gives an index that explains how far you can trust a piece of news. Galivelop-workflow is our way of working with artificial intelligence, packaged so any project can use it. Galivelop IG is a service for generating images on your own computer: you ask, you try and you choose. Galivelop Terminal puts a status line and color themes in your terminal. Galivelop Artifacts is a shared format and a validator for the files projects pass to each other. Galivelop Runtime is the shared core of the local generators: queue, turns and a shared machine lock. Galivelop Worlds is a kit for making living fictional worlds with local artificial intelligence. Galivelop Voice Generator creates voices with local artificial intelligence for the workshop's projects. Galivelop Share Dealer is a messenger so that one repository can ask another for things. And Model Atlas tells you which model fits on which machine. Right below are four projects that are being born: a data factory to fine-tune our models, a report on how the machine copes with each job, an environment for working with agents on your repositories and a place to download the workshop's products. Each one will get its own page when there is something to show.
