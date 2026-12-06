# Pedido de voces: Galivelop Terminal, trozos que cambian con la v0.3.0 (2026-12-05)

Texto para que la persona lo pase al generador de voces. **Por qué:** el pedido del 2026-12-04 llegó entero y aprobado
(54/54), pero Terminal publicó la v0.3.0 el mismo día y tres de sus trozos dejan de ser verdad. Se vuelven a grabar
solo esos (`02-vistazo`, `05-tecnica` y `06-avance`, en es, gl y en), más el trozo `02-proyectos` de la portada (al pasar Terminal, Voice Generator y Model Atlas a ficha cambian los nombres y la cuenta de «Próximamente»); los demás trozos de Terminal, y los de Voice
Generator y Model Atlas, son los ya aprobados. Los textos son, tal cual, los de
`docs/records/pendiente-galivelop-terminal/guion.json` (2026-12-05). Mismas voces (`lectora-es`, `lectora-gl`,
`lectora-en`). Aviso del generador que sigue abierto: en gallego «unha» suena «unga».

**Al recibirlos:** igual que el pedido del 2026-12-04 (WAV a MP3 de 48 kbps mono en `public/audio/<idioma>/galivelop-terminal/`,
luego `node scripts/duracion-audios.mjs`).

## Galivelop Terminal, castellano

```text
Pedido del Portal Galivelop del 2026-12-05: tres trozos nuevos del guion de lectura de la ficha de Galivelop Terminal, en castellano, con la voz lectora-es (la misma de los audios ya aprobados del portal). Proyecto portal; cada trozo va a final/es/galivelop-terminal/<nn>-<seccion>.wav.

Pronunciación: «Galivelop» como ga-li-ve-LOP; «GVTerm» letra a letra y luego «term», «ge-uve-term»; «Terminal» a la inglesa en «Galivelop Terminal» (tárminal); «Claude Code» a la inglesa (clod koud); «Tauri» (táuri); «Linux» (línux); «Windows» a la inglesa (uíndous); «CI» letra a letra, «si-ai»; «mod» a la inglesa (mod). «MIT» no se lee.

2. galivelop-terminal/02-vistazo.wav
¿En qué punto está? Está en desarrollo, con el código abierto. La última versión publicada es la cero punto tres, saber qué se espera. Lo siguiente es la uno punto cero. Y falta algo importante, y lo contamos igual: probar el instalador, los temas y el mod en máquinas reales, con Linux y con Windows. Lo último que ha cambiado lo tienes en las novedades, más abajo.

5. galivelop-terminal/05-tecnica.wav
¿Y cómo está hecho? Mod, instalador y temas viven en un mismo repositorio, pero en carpetas separadas, y instalar el mod no copia lo demás. Un mod no puede cambiar los colores de tu emulador, y por eso los temas van aparte, y el instalador elige emuladores. El instalador es una aplicación de escritorio hecha con Tauri, para Linux y Windows. Las versiones empiezan en la cero punto cero, una por rama. Y la tabla de trabajo en segundo plano tiene su propio registro. Por el camino aprendimos que un mod no sabe en qué emulador corre. Y que una versión cerrada puede olvidar tareas hechas.

6. galivelop-terminal/06-avance.wav
En el avance ves el camino. Ya están hechos el diseño, el instalador, el lenguaje y la marca dentro del mod, y saber qué se espera: el trabajo en segundo plano y la espera en la línea de estado. Y al final, las pruebas reales y la publicación. Debajo están las novedades, semana a semana.

Al entregarlos, dime cuáles están aprobados para pasarlos a MP3 en el portal.
```

## Galivelop Terminal, gallego

```text
Pedido del Portal Galivelop del 2026-12-05: tres trozos nuevos del guion de lectura de la ficha de Galivelop Terminal, en gallego, con la voz lectora-gl (la misma de los audios ya aprobados del portal). Proyecto portal; cada trozo va a final/gl/galivelop-terminal/<nn>-<seccion>.wav.

Pronunciación: «Galivelop» como ga-li-ve-LOP; «GVTerm» letra a letra y luego «term», «ge-uve-term»; «Terminal» a la inglesa en «Galivelop Terminal» (tárminal); «Claude Code» a la inglesa (clod koud); «Tauri» (táuri); «Linux» (línux); «Windows» a la inglesa (uíndous); «CI» letra a letra, «si-ai»; «mod» a la inglesa (mod). «MIT» no se lee.

2. galivelop-terminal/02-vistazo.wav
En que punto está? Está en desenvolvemento, co código aberto. A última versión publicada é a cero punto tres, saber que se espera. O seguinte é a un punto cero. E falta algo importante, e contámolo igual: probar o instalador, os temas e o mod en máquinas reais, con Linux e con Windows. O último que cambiou telo nas novidades, máis abaixo.

5. galivelop-terminal/05-tecnica.wav
E como está feito? Mod, instalador e temas viven nun mesmo repositorio, pero en cartafoles separados, e instalar o mod non copia o demais. Un mod non pode cambiar as cores do teu emulador, e por iso os temas van á parte, e o instalador elixe emuladores. O instalador é unha aplicación de escritorio feita con Tauri, para Linux e Windows. As versións comezan na cero punto cero, unha por rama. E a táboa de traballo en segundo plano ten o seu propio rexistro. Polo camiño aprendemos que un mod non sabe en que emulador corre. E que unha versión pechada pode esquecer tarefas feitas.

6. galivelop-terminal/06-avance.wav
No avance ves o camiño. Xa están feitos o deseño, o instalador, a linguaxe e a marca dentro do mod, e saber que se espera: o traballo en segundo plano e a espera na liña de estado. E ao final, as probas reais e a publicación. Debaixo están as novidades, semana a semana.

Al entregarlos, dime cuáles están aprobados para pasarlos a MP3 en el portal.
```

## Galivelop Terminal, inglés

```text
Pedido del Portal Galivelop del 2026-12-05: tres trozos nuevos del guion de lectura de la ficha de Galivelop Terminal, en inglés, con la voz lectora-en (la misma de los audios ya aprobados del portal). Proyecto portal; cada trozo va a final/en/galivelop-terminal/<nn>-<seccion>.wav.

Pronunciación: «Galivelop» como ga-li-ve-LOP; «GVTerm» letra a letra y luego «term», «ge-uve-term»; «Terminal» a la inglesa en «Galivelop Terminal» (tárminal); «Claude Code» a la inglesa (clod koud); «Tauri» (táuri); «Linux» (línux); «Windows» a la inglesa (uíndous); «CI» letra a letra, «si-ai»; «mod» a la inglesa (mod). «MIT» no se lee.

2. galivelop-terminal/02-vistazo.wav
Where does it stand? It is in development, with open code. The latest published version is zero point three, knowing what is awaited. Next is one point zero. And something important is still missing, and we tell you anyway: testing the installer, the themes and the mod on real machines, with Linux and with Windows. What changed most recently is in the What's new section, further down.

5. galivelop-terminal/05-tecnica.wav
And how is it made? Mod, installer and themes live in one repository, but in separate folders, and installing the mod does not copy the rest. A mod cannot change your emulator's colours, so the themes go apart, and the installer picks emulators. The installer is a desktop app made with Tauri, for Linux and Windows. Versions start at zero point zero, one per branch. And the background-work table has its own record. Along the way we learned that a mod does not know which emulator it runs in. And that a closed version can forget finished tasks.

6. galivelop-terminal/06-avance.wav
In the roadmap you see the path. The design, the installer, the language and the brand inside the mod, and knowing what is awaited, background work and waiting shown in the status line, are already done. And at the end, the real tests and the release. Below is the news, week by week.

Al entregarlos, dime cuáles están aprobados para pasarlos a MP3 en el portal.
```

## Portada (inicio), trozo 02-proyectos

Al pasar tres proyectos a ficha (Terminal, Voice Generator y Model Atlas) cambian los nombres que cita el trozo y la cuenta de «Próximamente» (de siete a seis). Tres pedidos, uno por idioma, con las mismas voces.

### castellano

```text
Pedido del Portal Galivelop del 2026-12-05: un trozo del guion de lectura de la portada, en castellano, con la voz lectora-es (la misma de los audios ya aprobados del portal). Proyecto portal; va a final/es/inicio/02-proyectos.wav.

Pronunciación: «Galivelop» como ga-li-ve-LOP; «toVeriAI» como tu-veri-ei-ai; «IG» letra a letra (i-ge); «workflow» a la inglesa (uérkflou); «Terminal» a la inglesa (tárminal); «Voice Generator» a la inglesa (vois yénereitor); «Model Atlas» a la inglesa (módel átlas); «ADE» letra a letra (a-de-e); «Tarkor» como se escribe.

2. inicio/02-proyectos.wav
Empezamos por los proyectos, cada uno tal y como está hoy: qué es, cómo está hecho, en qué punto se encuentra y qué viene después. Tarkor es un juego de rol por texto donde el mundo sigue adelante aunque tú te detengas. toVeriAI parte de una idea: la verdad no es binaria. Por eso da un índice que explica cuánto puedes fiarte de una noticia. Galivelop-workflow es nuestra forma de trabajar con inteligencia artificial, empaquetada para que la use cualquier proyecto. Galivelop IG es un servicio para generar imágenes en tu propio equipo: pides, pruebas y eliges. Galivelop Terminal pone una línea de estado y temas de color en tu terminal. Galivelop Voice Generator crea voces con inteligencia artificial local. Y Model Atlas es un catálogo de qué modelo cabe en cada máquina. Justo debajo hay seis proyectos que están naciendo: una fábrica de datos para afinar nuestros modelos, un núcleo común para todos los generadores, un kit para crear mundos de ficción vivos, un formato común para los archivos que se pasan entre proyectos, un informe de cómo aguanta la máquina cada trabajo y un entorno para trabajar con agentes sobre tus repositorios. Cada uno tendrá su ficha cuando haya algo que enseñar.

Al entregarlo, dime si está aprobado para pasarlo a MP3 en el portal.
```

### gallego

```text
Pedido del Portal Galivelop del 2026-12-05: un trozo del guion de lectura de la portada, en gallego, con la voz lectora-gl (la misma de los audios ya aprobados del portal). Proyecto portal; va a final/gl/inicio/02-proyectos.wav.

Pronunciación: «Galivelop» como ga-li-ve-LOP; «toVeriAI» como tu-veri-ei-ai; «IG» letra a letra (i-ge); «workflow» a la inglesa (uérkflou); «Terminal» a la inglesa (tárminal); «Voice Generator» a la inglesa (vois yénereitor); «Model Atlas» a la inglesa (módel átlas); «ADE» letra a letra (a-de-e); «Tarkor» como se escribe.

2. inicio/02-proyectos.wav
Comezamos polos proxectos, cada un tal e como está hoxe: que é, como está feito, en que punto se atopa e que vén despois. Tarkor é un xogo de rol por texto onde o mundo segue adiante aínda que ti te deteñas. toVeriAI parte dunha idea: a verdade non é binaria. Por iso dá un índice que explica canto podes fiarte dunha noticia. Galivelop-workflow é a nosa forma de traballar con intelixencia artificial, empaquetada para que a use calquera proxecto. Galivelop IG é un servizo para xerar imaxes no teu propio equipo: pides, probas e escolles. Galivelop Terminal pon unha liña de estado e temas de cor no teu terminal. Galivelop Voice Generator crea voces con intelixencia artificial local. E Model Atlas é un catálogo de que modelo cabe en cada máquina. Xusto debaixo hai seis proxectos que están a nacer: unha fábrica de datos para afinar os nosos modelos, un núcleo común para todos os xeradores, un kit para crear mundos de ficción vivos, un formato común para os ficheiros que se pasan entre proxectos, un informe de como aguanta a máquina cada traballo e un contorno para traballar con axentes sobre os teus repositorios. Cada un terá a súa ficha cando haxa algo que ensinar.

Al entregarlo, dime si está aprobado para pasarlo a MP3 en el portal.
```

### inglés

```text
Pedido del Portal Galivelop del 2026-12-05: un trozo del guion de lectura de la portada, en inglés, con la voz lectora-en (la misma de los audios ya aprobados del portal). Proyecto portal; va a final/en/inicio/02-proyectos.wav.

Pronunciación: «Galivelop» como ga-li-ve-LOP; «toVeriAI» como tu-veri-ei-ai; «IG» letra a letra (i-ge); «workflow» a la inglesa (uérkflou); «Terminal» a la inglesa (tárminal); «Voice Generator» a la inglesa (vois yénereitor); «Model Atlas» a la inglesa (módel átlas); «ADE» letra a letra (a-de-e); «Tarkor» como se escribe.

2. inicio/02-proyectos.wav
We start with the projects, each one just as it is today: what it is, how it is built, where it stands and what comes next. Tarkor is a text role-playing game where the world keeps moving even when you stop. toVeriAI starts from one idea: truth is not binary. So it gives an index that explains how far you can trust a piece of news. Galivelop-workflow is our way of working with artificial intelligence, packaged so any project can use it. Galivelop IG is a service for generating images on your own computer: you ask, you try and you choose. Galivelop Terminal puts a status line and color themes in your terminal. Galivelop Voice Generator creates voices with local artificial intelligence. And Model Atlas is a catalog of which model fits on which machine. Right below are six projects that are being born: a data factory to fine-tune our models, a shared core for all the generators, a kit for making living fictional worlds, a shared format for the files projects pass to each other, a report on how the machine copes with each job and an environment for working with agents on your repositories. Each one will get its own page when there is something to show.

Al entregarlo, dime si está aprobado para pasarlo a MP3 en el portal.
```
