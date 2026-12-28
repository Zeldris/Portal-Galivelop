# Pedido de voces del 2026-12-22: Galivelop Marketplace y el inicio (24 audios)

Enviado por gvsd como **P-nehp8e** (2026-12-22).

Galivelop Marketplace pasa de «Próximamente» a ficha. Su ficha y su guion esperan en
`docs/records/pendiente-galivelop-marketplace/`; se publican cuando lleguen estos audios y las imágenes de
`docs/records/pedido-generador-2026-12-22.md` y la persona lo confirme. Son **24 audios**: 7 trozos × 3 idiomas (21) y el
trozo `proyectos` de `inicio` × 3 (3). **Va detrás de P-5v9dav** (Share Dealer), que se publica antes.

Voces `lectora-es`, `lectora-gl` y `lectora-en`. El texto va tal cual. Los definitivos, en `final-mp3` del proyecto portal:
`<idioma>/galivelop-marketplace/<nn>-<sección>.mp3` y, para el inicio, `<idioma>/inicio/02-proyectos.mp3`. Este último
**no debe pisar el de P-5v9dav**: hasta que se integre, déjalo en `adelanto/inicio@2026-12-22/02-proyectos.wav`.

Si Marketplace etiqueta una versión nueva antes de grabar, `02-vistazo` cambia: **grábalo el último**.

**Pronunciación.** «Galivelop» ga-li-ve-LOP. «Marketplace» a la inglesa (márket-pleis). «Share Dealer» a la inglesa (share
díler). «Linux» (línux). «Windows» (uíndous). «beta» (béta). En gallego, «unha» suena «unga» (se pasa, regrabar).

### `galivelop-marketplace` · `01-cabecera` · es
¿Y si todos los programas de un taller se pudieran descargar desde un mismo muelle? Eso es Galivelop Marketplace: un catálogo que reúne los instaladores de cada proyecto, con una web y una orden para la terminal. Es código abierto.

### `galivelop-marketplace` · `01-cabecera` · gl
E se todos os programas dun obradoiro se puidesen descargar desde un mesmo peirao? Iso é Galivelop Marketplace: un catálogo que xunta os instaladores de cada proxecto, cunha web e unha orde para o terminal. É código aberto.

### `galivelop-marketplace` · `01-cabecera` · en
What if every program from a workshop could be downloaded from the same quay? That is Galivelop Marketplace: a catalogue that gathers the installers of each project, with a website and a command for the terminal. It is open source.

### `galivelop-marketplace` · `02-vistazo` · es
¿En qué punto está? Está en desarrollo, en beta y con el código abierto. La última versión etiquetada es la cero punto dos punto cero, del once de diciembre: el catálogo y la web en tres idiomas, que se ponen al día cada día. La orden para la terminal ya está en el código principal, pero sin etiquetar, y hay que construirla. Lo siguiente es la aplicación de escritorio. Y faltan cosas importantes, y lo contamos igual: probar la parte de Windows y los paquetes en máquinas reales. Lo último que ha cambiado lo tienes en las novedades, más abajo.

### `galivelop-marketplace` · `02-vistazo` · gl
En que punto está? Está en desenvolvemento, en beta e co código aberto. A última versión etiquetada é a cero punto dous punto cero, do once de decembro: o catálogo e a web en tres idiomas, que se poñen ao día cada día. A orde para o terminal xa está no código principal, pero sen etiquetar, e hai que construíla. O seguinte é a aplicación de escritorio. E faltan cousas importantes, e contámolo igual: probar a parte de Windows e os paquetes en máquinas reais. O último que cambiou telo nas novidades, máis abaixo.

### `galivelop-marketplace` · `02-vistazo` · en
Where does it stand? It is in development, in beta and with open code. The latest tagged version is zero point two point zero, from the eleventh of December: the catalogue and the website in three languages, refreshed every day. The terminal command is already in the main code, but not tagged, and you have to build it. Next comes the desktop app. Important things are still missing, and we tell you anyway: trying the Windows part and the packages on real machines. What changed most recently is in the What's new section, further down.

### `galivelop-marketplace` · `03-resumen` · es
Cuando hay varios programas, cada uno vive en su repositorio, con sus archivos y sus nombres. El Marketplace los junta. Hay un catálogo para todos, con una tarjeta por producto. Cada producto se describe en un archivo propio. Hay una puesta al día diaria, y descargas que se comprueban antes de instalar. Hay una orden para la terminal. La web y la orden están en tres idiomas. Se usa así. Abres la web y miras el catálogo. Descargas el archivo de tu sistema. Si prefieres la terminal, construyes la orden. Y con ella instalas, actualizas y quitas.

### `galivelop-marketplace` · `03-resumen` · gl
Cando hai varios programas, cada un vive no seu repositorio, cos seus ficheiros e os seus nomes. O Marketplace xúntaos. Hai un catálogo para todos, cunha tarxeta por produto. Cada produto descríbese nun ficheiro propio. Hai unha posta ao día diaria, e descargas que se comproban antes de instalar. Hai unha orde para o terminal. A web e a orde están en tres idiomas. Úsase así. Abres a web e miras o catálogo. Descargas o ficheiro do teu sistema. Se prefires o terminal, constrúes a orde. E con ela instalas, actualizas e quitas.

### `galivelop-marketplace` · `03-resumen` · en
When there are several programs, each one lives in its own repository, with its own files and names. The Marketplace brings them together. There is a catalogue for everything, with a card per product. Each product describes itself in its own file. There is a daily refresh, and downloads that are checked before installing. There is a command for the terminal. The website and the command are in three languages. You use it like this. You open the website and browse the catalogue. You download the file for your system. If you prefer the terminal, you build the command. And with it you install, update and remove.

### `galivelop-marketplace` · `04-afondo` · es
Si quieres ir a fondo, hay tres apartados. El primero explica cómo se arma el catálogo. El segundo cuenta qué hace la orden con cada archivo. Y el tercero dice lo que todavía no está.

### `galivelop-marketplace` · `04-afondo` · gl
Se queres ir ao fondo, hai tres apartados. O primeiro explica como se arma o catálogo. O segundo conta que fai a orde con cada ficheiro. E o terceiro di o que aínda non está.

### `galivelop-marketplace` · `04-afondo` · en
If you want to go deeper, there are three sections. The first explains how the catalogue is built. The second tells what the command does with each file. And the third says what is not there yet.

### `galivelop-marketplace` · `05-tecnica` · es
¿Y cómo está hecho? La web y la orden leen un solo catálogo, que se genera a partir de los repositorios. Cada producto publica su propia descripción, y sin ella no aparece. Los archivos se quedan en las publicaciones de cada proyecto, y aquí solo se enlazan. Si algo falla, se conserva la última entrada buena. Y en la terminal, ningún instalador se ejecuta sin tu permiso. Por el camino aprendimos que un catálogo hecho de otros repositorios no puede caerse porque uno falle. Y que quien lo genera y quien lo lee tienen que exigir lo mismo.

### `galivelop-marketplace` · `05-tecnica` · gl
E como está feito? A web e a orde len un só catálogo, que se xera a partir dos repositorios. Cada produto publica a súa propia descrición, e sen ela non aparece. Os ficheiros quedan nas publicacións de cada proxecto, e aquí só se enlazan. Se algo falla, consérvase a última entrada boa. E no terminal, ningún instalador se executa sen o teu permiso. Polo camiño aprendemos que un catálogo feito doutros repositorios non pode caer porque un falle. E que quen o xera e quen o le teñen que esixir o mesmo.

### `galivelop-marketplace` · `05-tecnica` · en
And how is it built? The website and the command read a single catalogue, generated from the repositories. Each product publishes its own description, and without it, it does not appear. The files stay in each project's releases, and here they are only linked. If something fails, the last good entry is kept. And in the terminal, no installer runs without your permission. Along the way we learned that a catalogue made from other repositories cannot go down because one of them fails. And that whoever builds it and whoever reads it have to demand the same.

### `galivelop-marketplace` · `06-avance` · es
En el avance ves el camino. Están hechos el catálogo y la página, y después vino lo necesario para que entraran los productos. Luego llegó la orden para Linux, y más tarde la parte de Windows, todavía sin probar en un equipo real. Lo que viene ahora es la aplicación de escritorio. Después, la estabilización, para que el formato deje de cambiar. Y al final, el fin de la beta. Debajo están las novedades, día a día.

### `galivelop-marketplace` · `06-avance` · gl
No avance ves o camiño. Están feitos o catálogo e a páxina, e despois veu o necesario para que entrasen os produtos. Logo chegou a orde para Linux, e máis tarde a parte de Windows, aínda sen probar nun equipo real. O que vén agora é a aplicación de escritorio. Despois, a estabilización, para que o formato deixe de cambiar. E ao final, o fin da beta. Debaixo están as novidades, día a día.

### `galivelop-marketplace` · `06-avance` · en
In the progress section you see the road. The catalogue and the website are done, and then came what was needed for the products to get in. Next arrived the command for Linux, and later the Windows part, still untried on a real computer. What comes now is the desktop app. After that, stabilisation, so the format stops changing. And at the end, the end of the beta. Below is the news, day by day.

### `galivelop-marketplace` · `07-participar` · es
Galivelop Marketplace está abierto a colaboración, y el código es público. Si quieres aportar, aprender o simplemente saber más, escríbenos y te contamos cómo. Gracias por escuchar.

### `galivelop-marketplace` · `07-participar` · gl
Galivelop Marketplace está aberto a colaboración, e o código é público. Se queres achegar, aprender ou simplemente saber máis, escríbenos e contámosche como. Grazas por escoitar.

### `galivelop-marketplace` · `07-participar` · en
Galivelop Marketplace is open to collaboration, and the code is public. If you want to contribute, learn or simply find out more, write to us and we will tell you how. Thank you for listening.

## Inicio

Parte del texto de P-5v9dav (Share Dealer ya con ficha), así que **se graba aparte y se integra después**: suma
Marketplace y «cuatro» pasa a «tres». Al integrar: enfoque «Galivelop Marketplace reúne» / «Galivelop Marketplace xunta» /
«Galivelop Marketplace gathers» con `ver: proyecto-galivelop-marketplace`, quitar el de `proxima-galivelop-marketplace` y
cambiar el de «Justo debajo hay cuatro proyectos» a «tres» en los tres idiomas.

### `inicio` · `02-proyectos` · es
Empezamos por los proyectos, cada uno tal y como está hoy: qué es, cómo está hecho, en qué punto se encuentra y qué viene después. Tarkor es un juego de rol por texto donde el mundo sigue adelante aunque tú te detengas. toVeriAI parte de una idea: la verdad no es binaria. Por eso da un índice que explica cuánto puedes fiarte de una noticia. Galivelop-workflow es nuestra forma de trabajar con inteligencia artificial, empaquetada para que la use cualquier proyecto. Galivelop IG es un servicio para generar imágenes en tu propio equipo: pides, pruebas y eliges. Galivelop Terminal pone una línea de estado y temas de color en tu terminal. Galivelop Artifacts es un formato común y un validador para los archivos que se pasan entre proyectos. Galivelop Runtime es el núcleo común de los generadores locales: cola, turnos y un candado de máquina compartido. Galivelop Worlds es un kit para crear mundos de ficción vivos con inteligencia artificial local. Galivelop Voice Generator crea voces con inteligencia artificial local para los proyectos del taller. Galivelop Share Dealer es un recadero para que un repositorio le pida cosas a otro. Galivelop Marketplace reúne las descargas de los productos del taller en un solo sitio. Y Model Atlas te dice qué modelo cabe en qué máquina. Justo debajo hay tres proyectos que están naciendo: una fábrica de datos para afinar nuestros modelos, un informe de cómo aguanta la máquina cada trabajo y un entorno para trabajar con agentes sobre tus repositorios. Cada uno tendrá su ficha cuando haya algo que enseñar.

### `inicio` · `02-proyectos` · gl
Comezamos polos proxectos, cada un tal e como está hoxe: que é, como está feito, en que punto se atopa e que vén despois. Tarkor é un xogo de rol por texto onde o mundo segue adiante aínda que ti te deteñas. toVeriAI parte dunha idea: a verdade non é binaria. Por iso dá un índice que explica canto podes fiarte dunha noticia. Galivelop-workflow é a nosa forma de traballar con intelixencia artificial, empaquetada para que a use calquera proxecto. Galivelop IG é un servizo para xerar imaxes no teu propio equipo: pides, probas e escolles. Galivelop Terminal pon unha liña de estado e temas de cor no teu terminal. Galivelop Artifacts é un formato común e un validador para os ficheiros que se pasan entre proxectos. Galivelop Runtime é o núcleo común dos xeradores locais: cola, quendas e un cadeado de máquina compartido. Galivelop Worlds é un kit para crear mundos de ficción vivos con intelixencia artificial local. Galivelop Voice Generator crea voces con intelixencia artificial local para os proxectos do obradoiro. Galivelop Share Dealer é un recadeiro para que un repositorio lle pida cousas a outro. Galivelop Marketplace xunta as descargas dos produtos do obradoiro nun só sitio. E Model Atlas dite que modelo cabe en que máquina. Xusto debaixo hai tres proxectos que están a nacer: unha fábrica de datos para afinar os nosos modelos, un informe de como aguanta a máquina cada traballo e un contorno para traballar con axentes sobre os teus repositorios. Cada un terá a súa ficha cando haxa algo que ensinar.

### `inicio` · `02-proyectos` · en
We start with the projects, each one just as it is today: what it is, how it is built, where it stands and what comes next. Tarkor is a text role-playing game where the world keeps moving even when you stop. toVeriAI starts from one idea: truth is not binary. So it gives an index that explains how far you can trust a piece of news. Galivelop-workflow is our way of working with artificial intelligence, packaged so any project can use it. Galivelop IG is a service for generating images on your own computer: you ask, you try and you choose. Galivelop Terminal puts a status line and color themes in your terminal. Galivelop Artifacts is a shared format and a validator for the files projects pass to each other. Galivelop Runtime is the shared core of the local generators: queue, turns and a shared machine lock. Galivelop Worlds is a kit for making living fictional worlds with local artificial intelligence. Galivelop Voice Generator creates voices with local artificial intelligence for the workshop's projects. Galivelop Share Dealer is a messenger so that one repository can ask another for things. Galivelop Marketplace gathers the downloads of the workshop's products in a single place. And Model Atlas tells you which model fits on which machine. Right below are three projects that are being born: a data factory to fine-tune our models, a report on how the machine copes with each job and an environment for working with agents on your repositories. Each one will get its own page when there is something to show.
