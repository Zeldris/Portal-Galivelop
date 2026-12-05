# Pedido de voces: Galivelop Terminal, trozos que cambian con la v0.3.0 (2026-12-05)

Texto para que la persona lo pase al generador de voces. **Por qué:** el pedido del 2026-12-04 llegó entero y aprobado
(54/54), pero Terminal publicó la v0.3.0 el mismo día y tres de sus trozos dejan de ser verdad. Se vuelven a grabar
solo esos (`02-vistazo`, `05-tecnica` y `06-avance`, en es, gl y en); los demás trozos de Terminal, y los de Voice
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
