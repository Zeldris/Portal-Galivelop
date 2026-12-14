# Pedido de voces: Galivelop Terminal, Galivelop Voice Generator y Model Atlas (2026-12-04)

Texto para que la persona lo pase al generador de voces. **Estado:** los trozos de abajo son, tal cual, los `es`, `gl` y
`en` de los guiones `docs/records/pendiente-<slug>/guion.json` (`narra` 2026-12-04), cada uno con su nombre
`<nn>-<seccion>.wav` (`nn`: el orden del trozo desde `01`, como en `docs/desarrollo.md`, «Guiones de lectura»).
Terminal y Voice Generator, los siete trozos; Model Atlas, solo los reescritos (`02-vistazo`, `03-resumen` y
`06-avance`; los demás siguen como en `docs/records/pedido-voces-2026-11-27.md`). Si el guion cambia antes de grabar,
se vuelve a copiar aquí. Las voces de gallego e inglés (`lectora-gl`, `lectora-en`) se dan por las mismas que ya leen
esas páginas (confirmado, Q-70). Los guiones entran con `"audio": []` hasta que lleguen los MP3.

**Al recibirlos:** la persona pasa los WAV a MP3 (`ffmpeg`, 48 kbps mono) a `public/audio/<idioma>/<slug>/<nn>-<seccion>.mp3`
y después se corre `node scripts/duracion-audios.mjs` (escribe `duracion` y `secciones` de cada guion).


## Galivelop Terminal, castellano

```text
Pedido del Portal Galivelop del 2026-12-04: guion de lectura de la ficha de Galivelop Terminal, en castellano, con la voz lectora-es (la misma de los audios ya aprobados del portal). Proyecto portal; cada trozo va a final/es/galivelop-terminal/<nn>-<seccion>.wav.

Pronunciación: «Galivelop» como ga-li-ve-LOP; «GVTerm» letra a letra y luego «term», «ge-uve-term»; «Terminal» a la inglesa en «Galivelop Terminal» (tárminal); «Claude Code» a la inglesa (clod koud); «Tauri» (táuri); «Linux» (línux); «Windows» a la inglesa (uíndous); «CI» letra a letra, «si-ai»; «mod» a la inglesa (mod). «MIT» no se lee.

1. galivelop-terminal/01-cabecera.wav
¿Y si tu terminal te dijera, sin preguntarle, qué pasa dentro de Claude Code? Eso es Galivelop Terminal, o GVTerm: un mod con línea de estado, un instalador de escritorio y unos temas de color para tu terminal. Es código abierto.

2. galivelop-terminal/02-vistazo.wav
¿En qué punto está? Está en desarrollo, con el código abierto. La última versión publicada es la cero punto uno, el instalador. Lo siguiente es la cero punto dos, el lenguaje y la marca dentro del mod. Y falta algo importante, y lo contamos igual: probar el instalador, los temas y el mod en máquinas reales, con Linux y con Windows. Lo último que ha cambiado lo tienes en las novedades, más abajo.

3. galivelop-terminal/03-resumen.wav
Trabajar con Claude Code en la terminal deja muchas cosas por saber a simple vista. Cuánto contexto queda, qué modelo responde, qué hacen los subagentes, si el CI está en verde. GVTerm lo pone a la vista, dentro de tu sesión. Bajo el prompt hay una línea de estado con el proyecto, la rama, el modelo y los límites. Hay una tabla de subagentes, con su tiempo y su gasto. Muestra la tarea en curso y el estado del CI de la rama. Y usa colores con sentido: el verde, el celeste, el amarillo y el rojo dicen cómo está algo, siempre con su icono. Además hay temas de color para seis emuladores de terminal, y un instalador de escritorio que instala el mod y aplica los temas. Se usa así. Instalas el mod. Abres una sesión nueva. Eliges el idioma. Y aplicas un tema.

4. galivelop-terminal/04-afondo.wav
Si quieres ir a fondo, hay tres apartados. El primero cuenta qué enseña el mod hoy en tu sesión. El segundo explica los colores y lo que significan. Y el tercero lista los temas de terminal, y dice lo que aún falta por probar.

5. galivelop-terminal/05-tecnica.wav
¿Y cómo está hecho? Mod, instalador y temas viven en un mismo repositorio, pero en carpetas separadas, y instalar el mod no copia lo demás. Un mod no puede cambiar los colores de tu emulador, y por eso los temas van aparte, y el instalador elige emuladores. El instalador es una aplicación de escritorio hecha con Tauri, para Linux y Windows. Las versiones empiezan en la cero punto cero, una por rama. Y la tabla de trabajo en segundo plano tendrá su propio registro, aunque todavía no existe. Por el camino aprendimos que un mod no sabe en qué emulador corre. Y que una versión cerrada puede olvidar tareas hechas.

6. galivelop-terminal/06-avance.wav
En el avance ves el camino. Ya están hechos el diseño y el instalador. Después viene el lenguaje y la marca dentro del mod. Luego, saber qué se espera: el trabajo en segundo plano y la espera en la línea de estado. Y al final, las pruebas reales y la publicación. Debajo están las novedades, semana a semana.

7. galivelop-terminal/07-participar.wav
Galivelop Terminal está abierto a colaboración, y el código es público. Si quieres aportar, aprender o simplemente saber más, escríbenos y te contamos cómo. Gracias por escuchar.

Al entregarlos, dime cuáles están aprobados para pasarlos a MP3 en el portal.
```

## Galivelop Terminal, gallego

```text
Pedido del Portal Galivelop del 2026-12-04: guion de lectura de la ficha de Galivelop Terminal, en gallego, con la voz lectora-gl (la misma de los audios ya aprobados del portal). Proyecto portal; cada trozo va a final/gl/galivelop-terminal/<nn>-<seccion>.wav.

Pronunciación: «Galivelop» como ga-li-ve-LOP; «GVTerm» letra a letra y luego «term», «ge-uve-term»; «Terminal» a la inglesa en «Galivelop Terminal» (tárminal); «Claude Code» a la inglesa (clod koud); «Tauri» (táuri); «Linux» (línux); «Windows» a la inglesa (uíndous); «CI» letra a letra, «si-ai»; «mod» a la inglesa (mod). «MIT» no se lee.

1. galivelop-terminal/01-cabecera.wav
E se o teu terminal che dixese, sen preguntarlle, que pasa dentro de Claude Code? Iso é Galivelop Terminal, ou GVTerm: un mod con liña de estado, un instalador de escritorio e uns temas de cor para o teu terminal. É código aberto.

2. galivelop-terminal/02-vistazo.wav
En que punto está? Está en desenvolvemento, co código aberto. A última versión publicada é a cero punto un, o instalador. O seguinte é a cero punto dous, a linguaxe e a marca dentro do mod. E falta algo importante, e contámolo igual: probar o instalador, os temas e o mod en máquinas reais, con Linux e con Windows. O último que cambiou tenolo nas novidades, máis abaixo.

3. galivelop-terminal/03-resumen.wav
Traballar con Claude Code no terminal deixa moitas cousas por saber a simple vista. Canto contexto queda, que modelo responde, que fan os subagentes, se o CI está en verde. GVTerm pono á vista, dentro da túa sesión. Baixo o prompt hai unha liña de estado co proxecto, a rama, o modelo e os límites. Hai unha táboa de subagentes, co seu tempo e o seu gasto. Mostra a tarefa en curso e o estado do CI da rama. E usa cores con sentido: o verde, o celeste, o amarelo e o vermello din como está algo, sempre coa súa icona. Ademais hai temas de cor para seis emuladores de terminal, e un instalador de escritorio que instala o mod e aplica os temas. Úsase así. Instalas o mod. Abres unha sesión nova. Elixes o idioma. E aplicas un tema.

4. galivelop-terminal/04-afondo.wav
Se queres ir a fondo, hai tres apartados. O primeiro conta que ensina o mod hoxe na túa sesión. O segundo explica as cores e o que significan. E o terceiro lista os temas de terminal, e di o que aínda falta por probar.

5. galivelop-terminal/05-tecnica.wav
E como está feito? Mod, instalador e temas viven nun mesmo repositorio, pero en cartafoles separados, e instalar o mod non copia o demais. Un mod non pode cambiar as cores do teu emulador, e por iso os temas van á parte, e o instalador elixe emuladores. O instalador é unha aplicación de escritorio feita con Tauri, para Linux e Windows. As versións comezan na cero punto cero, unha por rama. E a táboa de traballo en segundo plano terá o seu propio rexistro, aínda que aínda non existe. Polo camiño aprendemos que un mod non sabe en que emulador corre. E que unha versión pechada pode esquecer tarefas feitas.

6. galivelop-terminal/06-avance.wav
No avance ves o camiño. Xa están feitos o deseño e o instalador. Despois vén a linguaxe e a marca dentro do mod. Logo, saber que se espera: o traballo en segundo plano e a espera na liña de estado. E ao final, as probas reais e a publicación. Debaixo están as novidades, semana a semana.

7. galivelop-terminal/07-participar.wav
Galivelop Terminal está aberto á colaboración, e o código é público. Se queres achegar, aprender ou simplemente saber máis, escríbenos e contámosche como. Grazas por escoitar.

Al entregarlos, dime cuáles están aprobados para pasarlos a MP3 en el portal.
```

## Galivelop Terminal, inglés

```text
Pedido del Portal Galivelop del 2026-12-04: guion de lectura de la ficha de Galivelop Terminal, en inglés, con la voz lectora-en (la misma de los audios ya aprobados del portal). Proyecto portal; cada trozo va a final/en/galivelop-terminal/<nn>-<seccion>.wav.

Pronunciación: «Galivelop» como ga-li-ve-LOP; «GVTerm» letra a letra y luego «term», «ge-uve-term»; «Terminal» a la inglesa en «Galivelop Terminal» (tárminal); «Claude Code» a la inglesa (clod koud); «Tauri» (táuri); «Linux» (línux); «Windows» a la inglesa (uíndous); «CI» letra a letra, «si-ai»; «mod» a la inglesa (mod). «MIT» no se lee.

1. galivelop-terminal/01-cabecera.wav
What if your terminal told you, without asking, what is going on inside Claude Code? That is Galivelop Terminal, or GVTerm: a mod with a status line, a desktop installer and colour themes for your terminal. It is open source.

2. galivelop-terminal/02-vistazo.wav
Where does it stand? It is in development, with open code. The latest published version is zero point one, the installer. Next is zero point two, the language and the brand inside the mod. And something important is still missing, and we tell you anyway: testing the installer, the themes and the mod on real machines, with Linux and with Windows. What changed most recently is in the What's new section, further down.

3. galivelop-terminal/03-resumen.wav
Working with Claude Code in the terminal leaves many things you cannot see at a glance. How much context is left, which model is answering, what the subagents are doing, whether the CI is green. GVTerm puts it in view, inside your session. Under the prompt there is a status line with the project, the branch, the model and the limits. There is a subagent table, with their time and cost. It shows the current task and the branch's CI status. And it uses colours that mean something: green, light blue, yellow and red say how something is, always with its icon. There are also colour themes for six terminal emulators, and a desktop installer that installs the mod and applies the themes. This is how you use it. You install the mod. You open a new session. You choose the language. And you apply a theme.

4. galivelop-terminal/04-afondo.wav
If you want to go deeper, there are three sections. The first tells what the mod shows in your session today. The second explains the colours and what they mean. And the third lists the terminal themes, and says what is still to be tested.

5. galivelop-terminal/05-tecnica.wav
And how is it made? Mod, installer and themes live in one repository, but in separate folders, and installing the mod does not copy the rest. A mod cannot change your emulator's colours, so the themes go apart, and the installer picks emulators. The installer is a desktop app made with Tauri, for Linux and Windows. Versions start at zero point zero, one per branch. And the background-work table will have its own record, although it does not exist yet. Along the way we learned that a mod does not know which emulator it runs in. And that a closed version can forget finished tasks.

6. galivelop-terminal/06-avance.wav
In the roadmap you see the path. The design and the installer are already done. Next comes the language and the brand inside the mod. Then, knowing what is awaited: background work and waiting shown in the status line. And at the end, the real tests and the release. Below are the news, week by week.

7. galivelop-terminal/07-participar.wav
Galivelop Terminal is open to collaboration, and the code is public. If you want to contribute, learn, or simply find out more, write to us and we will tell you how. Thanks for listening.

Al entregarlos, dime cuáles están aprobados para pasarlos a MP3 en el portal.
```

## Galivelop Voice Generator, castellano

```text
Pedido del Portal Galivelop del 2026-12-04: guion de lectura de la ficha de Galivelop Voice Generator, en castellano, con la voz lectora-es (la misma de los audios ya aprobados del portal). Proyecto portal; cada trozo va a final/es/galivelop-voice-generator/<nn>-<seccion>.wav.

Pronunciación: «Galivelop» como ga-li-ve-LOP; «Voice Generator» a la inglesa (vois yénereitor); «Steam Deck» a la inglesa (estim dek); «Python» a la inglesa (páizon). Los nombres «gvoice», «qwentts.cpp» y «Ollama» no se nombran en el guion.

1. galivelop-voice-generator/01-cabecera.wav
¿Cómo se consigue una voz que suene siempre igual, hecha con inteligencia artificial en tu propio equipo? Eso es Galivelop Voice Generator. Un servicio local para diseñar, elegir y producir voces para los proyectos del taller.

2. galivelop-voice-generator/02-vistazo.wav
¿En qué punto está? Está en desarrollo, con el código público. La versión publicada es la cero punto dos. Ya trae el motor de voz real, la línea de órdenes y la interfaz web. En la rama principal hay más: la voz desde una muestra y la ficha de escucha. Falta algo importante, y lo contamos igual: la comprobación final a mano en la Steam Deck. Lo último que ha cambiado lo tienes en las novedades, más abajo.

3. galivelop-voice-generator/03-resumen.wav
Las voces hechas con inteligencia artificial tienen un problema: la misma semilla no da la misma toma en cualquier máquina. Sin un proceso, cada proyecto acaba con voces sueltas que nadie sabe rehacer. Galivelop Voice Generator pone ese proceso. Una voz se diseña y produce varias tomas. Se escuchan, se comparan y se elige una, que queda fijada. Las frases se generan con esa voz, y si la voz cambia, las ya hechas se marcan como desfasadas. Cada toma se revisa sola, y después una persona la escucha. También puede partir de una muestra de audio. Todo queda guardado, y el servicio cuida la memoria de la máquina. No decide quién habla: eso lo decide cada proyecto.

4. galivelop-voice-generator/04-afondo.wav
Si quieres ir a fondo, hay dos apartados. El primero cuenta qué hay hoy: la línea de órdenes, el motor de voz, la interfaz y las pruebas. Y el segundo dice dónde acaba, lo que el generador no hace.

5. galivelop-voice-generator/05-tecnica.wav
¿Y cómo está hecho? Es una herramienta de desarrollo, no de juego: prepara las voces y el juego las reproduce. Cada toma guarda la máquina, la semilla, el motor y los modelos, porque la misma semilla suena distinta en el procesador y en la gráfica. Hay dos vías de voz: una rápida, por descripción, y otra de calidad, desde una muestra. Y el motor actual es solo el primer candidato, no el definitivo. Está escrito solo con la biblioteca estándar de Python. Por el camino aprendimos que una voz con inteligencia artificial no se repite entre máquinas. Y que el acento sale de una muestra, no de una instrucción.

6. galivelop-voice-generator/06-avance.wav
En el avance ves el camino. Ya están hechas la primera versión, con el motor y la interfaz, y la segunda, con los efectos. Están en curso la voz desde una muestra y la ficha de escucha, que falta probar a mano en la Steam Deck. Después vienen el paquete de voces para los juegos, la conversión de voz y el servicio local. Y al final, el piloto y la fauna. Debajo están las novedades, semana a semana.

7. galivelop-voice-generator/07-participar.wav
Galivelop Voice Generator está abierto a colaboración, y el código es público. Si quieres aportar, aprender o simplemente saber más, escríbenos y te contamos cómo. Gracias por escuchar.

Al entregarlos, dime cuáles están aprobados para pasarlos a MP3 en el portal.
```

## Galivelop Voice Generator, gallego

```text
Pedido del Portal Galivelop del 2026-12-04: guion de lectura de la ficha de Galivelop Voice Generator, en gallego, con la voz lectora-gl (la misma de los audios ya aprobados del portal). Proyecto portal; cada trozo va a final/gl/galivelop-voice-generator/<nn>-<seccion>.wav.

Pronunciación: «Galivelop» como ga-li-ve-LOP; «Voice Generator» a la inglesa (vois yénereitor); «Steam Deck» a la inglesa (estim dek); «Python» a la inglesa (páizon). Los nombres «gvoice», «qwentts.cpp» y «Ollama» no se nombran en el guion.

1. galivelop-voice-generator/01-cabecera.wav
Como se consegue unha voz que soe sempre igual, feita con intelixencia artificial no teu propio equipo? Iso é Galivelop Voice Generator. Un servizo local para deseñar, elixir e producir voces para os proxectos do obradoiro.

2. galivelop-voice-generator/02-vistazo.wav
En que punto está? Está en desenvolvemento, co código público. A versión publicada é a cero punto dous. Xa trae o motor de voz real, a liña de ordes e a interface web. Na rama principal hai máis: a voz desde unha mostra e a ficha de escoita. Falta algo importante, e contámolo igual: a comprobación final a man na Steam Deck. O último que cambiou tenolo nas novidades, máis abaixo.

3. galivelop-voice-generator/03-resumen.wav
As voces feitas con intelixencia artificial teñen un problema: a mesma semente non dá a mesma toma en calquera máquina. Sen un proceso, cada proxecto remata con voces soltas que ninguén sabe refacer. Galivelop Voice Generator pon ese proceso. Unha voz deséñase e produce varias tomas. Escóitanse, compáranse e elíxese unha, que queda fixada. As frases xéranse con esa voz, e se a voz cambia, as xa feitas márcanse como desfasadas. Cada toma revísase soa, e despois unha persoa escóitaa. Tamén pode partir dunha mostra de audio. Todo queda gardado, e o servizo coida a memoria da máquina. Non decide quen fala: iso decídeo cada proxecto.

4. galivelop-voice-generator/04-afondo.wav
Se queres ir a fondo, hai dous apartados. O primeiro conta que hai hoxe: a liña de ordes, o motor de voz, a interface e as probas. E o segundo di onde remata, o que o xerador non fai.

5. galivelop-voice-generator/05-tecnica.wav
E como está feito? É unha ferramenta de desenvolvemento, non de xogo: prepara as voces e o xogo reprodúceas. Cada toma garda a máquina, a semente, o motor e os modelos, porque a mesma semente soa distinta no procesador e na gráfica. Hai dúas vías de voz: unha rápida, por descrición, e outra de calidade, desde unha mostra. E o motor actual é só o primeiro candidato, non o definitivo. Está escrito só coa biblioteca estándar de Python. Polo camiño aprendemos que unha voz con intelixencia artificial non se repite entre máquinas. E que o acento sae dunha mostra, non dunha instrución.

6. galivelop-voice-generator/06-avance.wav
No avance ves o camiño. Xa están feitas a primeira versión, co motor e a interface, e a segunda, cos efectos. Están en curso a voz desde unha mostra e a ficha de escoita, que falta probar a man na Steam Deck. Despois veñen o paquete de voces para os xogos, a conversión de voz e o servizo local. E ao final, o piloto e a fauna. Debaixo están as novidades, semana a semana.

7. galivelop-voice-generator/07-participar.wav
Galivelop Voice Generator está aberto a colaboración, e o código é público. Se queres achegar, aprender ou simplemente saber máis, escríbenos e contámosche como. Grazas por escoitar.

Al entregarlos, dime cuáles están aprobados para pasarlos a MP3 en el portal.
```

## Galivelop Voice Generator, inglés

```text
Pedido del Portal Galivelop del 2026-12-04: guion de lectura de la ficha de Galivelop Voice Generator, en inglés, con la voz lectora-en (la misma de los audios ya aprobados del portal). Proyecto portal; cada trozo va a final/en/galivelop-voice-generator/<nn>-<seccion>.wav.

Pronunciación: «Galivelop» como ga-li-ve-LOP; «Voice Generator» a la inglesa (vois yénereitor); «Steam Deck» a la inglesa (estim dek); «Python» a la inglesa (páizon). Los nombres «gvoice», «qwentts.cpp» y «Ollama» no se nombran en el guion.

1. galivelop-voice-generator/01-cabecera.wav
How do you get a voice that always sounds the same, made with artificial intelligence on your own computer? That is Galivelop Voice Generator. A local service to design, choose and produce voices for the workshop's projects.

2. galivelop-voice-generator/02-vistazo.wav
Where does it stand? It is in development, with public code. The published version is zero point two. It already brings the real voice engine, the command line and the web interface. The main branch has more: voice from a sample and the listening sheet. Something important is still missing, and we tell you anyway: the final hands-on check on the Steam Deck. What changed most recently is in the What's new section, further down.

3. galivelop-voice-generator/03-resumen.wav
Voices made with artificial intelligence have a problem: the same seed does not give the same take on every machine. Without a process, each project ends up with loose voices nobody knows how to redo. Galivelop Voice Generator provides that process. A voice is designed and produces several takes. You listen, compare and choose one, which gets fixed. Lines are generated with that voice, and if the voice changes, those already made are marked as stale. Each take is checked automatically, and then a person listens to it. It can also start from an audio sample. Everything is recorded, and the service looks after the machine's memory. It does not decide who speaks: each project does.

4. galivelop-voice-generator/04-afondo.wav
If you want to go deeper, there are two sections. The first tells what there is today: the command line, the voice engine, the interface and the tests. And the second says where it ends, what the generator does not do.

5. galivelop-voice-generator/05-tecnica.wav
And how is it built? It is a development tool, not a game one: it prepares the voices and the game plays them. Each take records the machine, the seed, the engine and the models, because the same seed sounds different on the processor and on the graphics card. There are two voice routes: a fast one, by description, and a quality one, from a sample. And the current engine is only the first candidate, not the final one. It is written using only Python's standard library. Along the way we learned that a voice made with artificial intelligence does not repeat across machines. And that the accent comes from a sample, not from an instruction.

6. galivelop-voice-generator/06-avance.wav
In the progress section you see the road. The first version, with the engine and the interface, and the second, with the effects, are already done. In progress are voice from a sample and the listening sheet, which still need testing by hand on the Steam Deck. Then come the voice package for games, voice conversion and the local service. And at the end, the pilot and fauna. Below are the news, week by week.

7. galivelop-voice-generator/07-participar.wav
Galivelop Voice Generator is open to collaboration, and the code is public. If you want to contribute, learn or just know more, write to us and we will tell you how. Thanks for listening.

Al entregarlos, dime cuáles están aprobados para pasarlos a MP3 en el portal.
```

## Model Atlas, castellano

```text
Pedido del Portal Galivelop del 2026-12-04: guion de lectura de la ficha de Model Atlas, en castellano, con la voz lectora-es (la misma de los audios ya aprobados del portal). Proyecto portal; cada trozo va a final/es/galivelop-models/<nn>-<seccion>.wav.

Pronunciación: «Galivelop» como ga-li-ve-LOP; «Model Atlas» a la inglesa (módel átlas); «Steam Deck» a la inglesa (estim dek); «Linux» (línux); «Windows» a la inglesa (uíndous); «Python» a la inglesa (páizon); «Evaluator» a la inglesa (evaliuéitor); «hardware» a la inglesa (járdgüer). El paquete «gmod» no se nombra en el guion.

1. galivelop-models/02-vistazo.wav
¿En qué punto está? Está en desarrollo, con el código abierto. La versión publicada es la cero punto tres punto uno. Con ella el atlas ya lee el hardware del equipo, valida el catálogo, dice si un modelo cabe en una máquina, recomienda y exporta el catálogo para otras herramientas. El catálogo tiene quince modelos y dos máquinas. Lo siguiente son las medidas reales, que esperan a Galivelop Evaluator. Y falta algo importante, y lo contamos igual: probar la detección de verdad en la Steam Deck y en Windows. Lo último que ha cambiado lo tienes en las novedades, más abajo.

2. galivelop-models/03-resumen.wav
Las herramientas del taller que usan inteligencia artificial local llevaban cada una su propia lista de modelos. Los mismos modelos, descritos varias veces, y no siempre igual. Model Atlas los reúne en un solo catálogo. De cada modelo dice con qué variante se descarga, de dónde sale y con qué licencia. Cada máquina es un perfil con nombre, y la Steam Deck es el mínimo de referencia. El atlas también lee el hardware de tu equipo, en Linux y en Windows. Todo se puede comprobar, porque cada origen queda fijado a una revisión concreta. Y ya dice si un modelo cabe o no cabe en una máquina, con su motivo, y recomienda variantes por tarea y por licencia. Se maneja desde una línea de órdenes y exporta el catálogo con una huella. El atlas no descarga, no ejecuta y no mide modelos: eso sigue siendo cosa de cada herramienta.

3. galivelop-models/06-avance.wav
En el avance ves el camino. Ya están hechos el diseño, la primera versión, con el catálogo y la detección, los esquemas y el encaje, que dicen si un modelo cabe, y la exportación para cada herramienta, con la línea de órdenes. Queda la última etapa, las medidas reales, que esperan a Galivelop Evaluator. Debajo están las novedades, semana a semana.

Al entregarlos, dime cuáles están aprobados para pasarlos a MP3 en el portal.
```

## Model Atlas, gallego

```text
Pedido del Portal Galivelop del 2026-12-04: guion de lectura de la ficha de Model Atlas, en gallego, con la voz lectora-gl (la misma de los audios ya aprobados del portal). Proyecto portal; cada trozo va a final/gl/galivelop-models/<nn>-<seccion>.wav.

Pronunciación: «Galivelop» como ga-li-ve-LOP; «Model Atlas» a la inglesa (módel átlas); «Steam Deck» a la inglesa (estim dek); «Linux» (línux); «Windows» a la inglesa (uíndous); «Python» a la inglesa (páizon); «Evaluator» a la inglesa (evaliuéitor); «hardware» a la inglesa (járdgüer). El paquete «gmod» no se nombra en el guion.

1. galivelop-models/02-vistazo.wav
En que punto está? Está en desenvolvemento, co código aberto. A versión publicada é a cero punto tres punto un. Con ela o atlas xa le o hardware do equipo, valida o catálogo, di se un modelo cabe nunha máquina, recomenda e exporta o catálogo para outras ferramentas. O catálogo ten quince modelos e dúas máquinas. O seguinte son as medidas reais, que agardan por Galivelop Evaluator. E falta algo importante, e contámolo igual: probar a detección de verdade na Steam Deck e en Windows. O último que cambiou tenolo nas novidades, máis abaixo.

2. galivelop-models/03-resumen.wav
As ferramentas do obradoiro que usan intelixencia artificial local levaban cada unha a súa propia lista de modelos. Os mesmos modelos, descritos varias veces, e non sempre igual. Model Atlas xúntaos nun só catálogo. De cada modelo di con que variante se descarga, de onde sae e con que licenza. Cada máquina é un perfil con nome, e a Steam Deck é o mínimo de referencia. O atlas tamén le o hardware do teu equipo, en Linux e en Windows. Todo se pode comprobar, porque cada orixe queda fixada a unha revisión concreta. E xa di se un modelo cabe ou non cabe nunha máquina, co seu motivo, e recomenda variantes por tarefa e por licenza. Manexase desde unha liña de ordes e exporta o catálogo cunha pegada. O atlas non descarga, non executa e non mide modelos: iso segue sendo cousa de cada ferramenta.

3. galivelop-models/06-avance.wav
No avance ves o camiño. Xa están feitos o deseño, a primeira versión, co catálogo e a detección, os esquemas e o encaixe, que din se un modelo cabe, e a exportación para cada ferramenta, coa liña de ordes. Queda a última etapa, as medidas reais, que agardan por Galivelop Evaluator. Debaixo están as novidades, semana a semana.

Al entregarlos, dime cuáles están aprobados para pasarlos a MP3 en el portal.
```

## Model Atlas, inglés

```text
Pedido del Portal Galivelop del 2026-12-04: guion de lectura de la ficha de Model Atlas, en inglés, con la voz lectora-en (la misma de los audios ya aprobados del portal). Proyecto portal; cada trozo va a final/en/galivelop-models/<nn>-<seccion>.wav.

Pronunciación: «Galivelop» como ga-li-ve-LOP; «Model Atlas» a la inglesa (módel átlas); «Steam Deck» a la inglesa (estim dek); «Linux» (línux); «Windows» a la inglesa (uíndous); «Python» a la inglesa (páizon); «Evaluator» a la inglesa (evaliuéitor); «hardware» a la inglesa (járdgüer). El paquete «gmod» no se nombra en el guion.

1. galivelop-models/02-vistazo.wav
Where does it stand? It is in development, with open code. The published version is zero point three point one. With it the atlas already reads the computer's hardware, validates the catalogue, says whether a model fits on a machine, recommends, and exports the catalogue for other tools. The catalogue has fifteen models and two machines. Next come the real measurements, which wait for Galivelop Evaluator. And something important is still missing, and we tell you anyway: testing detection for real on the Steam Deck and on Windows. What changed most recently is in the What's new section, further down.

2. galivelop-models/03-resumen.wav
The workshop tools that use local artificial intelligence each carried their own list of models. The same models, described several times, and not always the same way. Model Atlas brings them together in one catalogue. For each model it says which variant it is downloaded as, where it comes from and under which licence. Each machine is a named profile, and the Steam Deck is the reference minimum. The atlas also reads the hardware of your computer, on Linux and on Windows. Everything can be checked, because every source is pinned to a specific revision. And it already says whether a model fits or does not fit on a machine, with its reason, and recommends variants by task and by licence. It is driven from a command line and exports the catalogue with a fingerprint. The atlas does not download, run or measure models: that is still each tool's job.

3. galivelop-models/06-avance.wav
In the progress section you see the road. Already done are the design, the first version, with the catalogue and detection, the schemas and the fit, which say whether a model fits, and the export for each tool, with the command line. The last stage remains, the real measurements, which wait for Galivelop Evaluator. Below is the news, week by week.

Al entregarlos, dime cuáles están aprobados para pasarlos a MP3 en el portal.
```
