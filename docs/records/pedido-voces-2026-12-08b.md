# Pedido de voces del 2026-12-08 (b): Galivelop Client Center y Galivelop Client Catcher

Texto para que la persona lo pase al generador de voces. Complementa a `pedido-voces-2026-12-08.md` (no lo sustituye).
Son las dos páginas de producto nuevas (ADR 0007 del portal), aún sin publicar: cuatro trozos cada una, en castellano,
gallego e inglés. Voces `lectora-es`, `lectora-gl` y `lectora-en`. El texto de cada trozo va tal cual abajo (es el de
`docs/records/pendiente-<slug>/guion.json` del portal). Aviso abierto del generador: en gallego «unha» suena «unga».

| Página | Trozos | Idiomas | Audios |
|---|---|---|---|
| `galivelop-client-center` (producto nuevo) | 01 a 04 | es, gl, en | 12 |
| `galivelop-client-catcher` (producto nuevo) | 01 a 04 | es, gl, en | 12 |

**24 audios (8 trozos × 3 idiomas).**

**Al recibirlos:** WAV a MP3 de 48 kbps mono en `public/audio/<idioma>/<slug>/<nn>-<seccion>.mp3`, luego
`node scripts/duracion-audios.mjs`. Los guiones pasan a `src/data/guiones/` al publicar las páginas.

## galivelop-client-center

Pronunciación: «Galivelop» como se escribe, con acento en la o final (ga-li-ve-LOP); «Client Center» a la inglesa (cláient cénter); «GVCE» letra a letra («ye-ve-ce-e» en castellano y gallego; «yi-vi-si-i» en inglés).

**01-cabecera · es** (voz `lectora-es`) → `public/audio/es/galivelop-client-center/01-cabecera.mp3`

Esto es Galivelop Client Center, también llamado GVCE. Pone en orden la parte administrativa y fiscal de un autónomo o de un equipo pequeño: contratos, facturas y lo que toca presentar cada trimestre y cada año, con cada paso explicado. Todavía no está disponible: llegará próximamente.

**01-cabecera · gl** (voz `lectora-gl`) → `public/audio/gl/galivelop-client-center/01-cabecera.mp3`

Isto é Galivelop Client Center, tamén chamado GVCE. Pon en orde a parte administrativa e fiscal dun autónomo ou dun equipo pequeno: contratos, facturas e o que toca presentar cada trimestre e cada ano, con cada paso explicado. Aínda non está dispoñible: chegará proximamente.

**01-cabecera · en** (voz `lectora-en`) → `public/audio/en/galivelop-client-center/01-cabecera.mp3`

This is Galivelop Client Center, also known as GVCE. It puts the admin and tax side of a freelancer or a small team in order: contracts, invoices and what has to be filed every quarter and every year, with every step explained. It is not available yet: it is coming soon.

**02-como · es** (voz `lectora-es`) → `public/audio/es/galivelop-client-center/02-como.mp3`

La idea cabe en cuatro pasos. Primero, contratos claros, que salen de plantillas y avisan de lo que falta. Después, facturas bien hechas, en Word y en PDF. Luego, el trimestre y el año: el libro de ingresos y gastos da las cifras de cada declaración. Y por último, decidir con datos: cuándo darse de alta, gastar o crecer, con su porqué y su fuente.

**02-como · gl** (voz `lectora-gl`) → `public/audio/gl/galivelop-client-center/02-como.mp3`

A idea cabe en catro pasos. Primeiro, contratos claros, que saen de modelos e avisan do que falta. Despois, facturas ben feitas, en Word e en PDF. Logo, o trimestre e o ano: o libro de ingresos e gastos dá as cifras de cada declaración. E por último, decidir con datos: cando darse de alta, gastar ou medrar, co seu porqué e a súa fonte.

**02-como · en** (voz `lectora-en`) → `public/audio/en/galivelop-client-center/02-como.mp3`

The idea fits in four steps. First, clear contracts, built from templates that flag what is missing. Then, invoices done right, in Word and PDF. Next, the quarter and the year: the income and expense ledger gives the figures for each return. And finally, deciding with data: when to register, spend or grow, with the reason and the source.

**03-fiarse · es** (voz `lectora-es`) → `public/audio/es/galivelop-client-center/03-fiarse.mp3`

¿Por qué fiarse? Porque tus datos se quedan contigo: los personales y los de tus clientes viven en tu equipo, aparte. Porque cada norma lleva su fuente oficial y la fecha en que se comprobó. Y porque lo que falta se dice: si falta un dato o una cifra, se avisa antes de darlo por bueno.

**03-fiarse · gl** (voz `lectora-gl`) → `public/audio/gl/galivelop-client-center/03-fiarse.mp3`

Por que fiarse? Porque os teus datos quedan contigo: os persoais e os dos teus clientes viven no teu equipo, á parte. Porque cada norma leva a súa fonte oficial e a data en que se comprobou. E porque o que falta dise: se falta un dato ou unha cifra, avísase antes de dalo por bo.

**03-fiarse · en** (voz `lectora-en`) → `public/audio/en/galivelop-client-center/03-fiarse.mp3`

Why trust it? Because your data stays with you: your personal data and your clients' data live on your machine, kept apart. Because every rule carries its official source and the date it was checked. And because what is missing is said: if a detail or a figure is missing, you are told before it is accepted.

**04-contacto · es** (voz `lectora-es`) → `public/audio/es/galivelop-client-center/04-contacto.mp3`

Si te interesa, escríbele a Álvaro. No hay precios en la web ni formulario: todo se habla por correo. Cuéntale cómo llevas hoy tus papeles y qué te gustaría quitarte de encima. El botón abre el mensaje ya preparado, y debajo tienes la dirección para copiarla. Gracias por escuchar.

**04-contacto · gl** (voz `lectora-gl`) → `public/audio/gl/galivelop-client-center/04-contacto.mp3`

Se che interesa, escríbelle a Álvaro. Non hai prezos na web nin formulario: todo se fala por correo. Cóntalle como levas hoxe os teus papeis e que che gustaría quitar de enriba. O botón abre a mensaxe xa preparada, e debaixo tes o enderezo para copialo. Grazas por escoitar.

**04-contacto · en** (voz `lectora-en`) → `public/audio/en/galivelop-client-center/04-contacto.mp3`

If you are interested, write to Álvaro. There are no prices on the site and no form: everything is discussed by email. Tell him how you handle your paperwork today and what you would like off your plate. The button opens the message ready to send, and below it you have the address to copy. Thanks for listening.

## galivelop-client-catcher

Pronunciación: «Galivelop» como se escribe, con acento en la o final (ga-li-ve-LOP); «Client Catcher» a la inglesa (cláient cátcher); «GVCC» letra a letra («ye-ve-ce-ce» en castellano y gallego; «yi-vi-si-si» en inglés); «leads» a la inglesa (lids).

**01-cabecera · es** (voz `lectora-es`) → `public/audio/es/galivelop-client-catcher/01-cabecera.mp3`

Esto es Galivelop Client Catcher, también llamado GVCC. Parte de tu oferta y de tu cliente ideal, reúne pruebas de cada empresa con su procedencia y puntúa las oportunidades con un motor que explica cada nota. No busca leads ni recoge contactos. Todavía no está disponible: llegará próximamente.

**01-cabecera · gl** (voz `lectora-gl`) → `public/audio/gl/galivelop-client-catcher/01-cabecera.mp3`

Isto é Galivelop Client Catcher, tamén chamado GVCC. Parte da túa oferta e do teu cliente ideal, reúne probas de cada empresa coa súa procedencia e puntúa as oportunidades cun motor que explica cada nota. Non busca leads nin recolle contactos. Aínda non está dispoñible: chegará proximamente.

**01-cabecera · en** (voz `lectora-en`) → `public/audio/en/galivelop-client-catcher/01-cabecera.mp3`

This is Galivelop Client Catcher, also known as GVCC. It starts from your offer and your ideal customer, gathers evidence on each company with its source and scores the opportunities with an engine that explains every score. It does not hunt for leads or collect contacts. It is not available yet: it is coming soon.

**02-como · es** (voz `lectora-es`) → `public/audio/es/galivelop-client-catcher/02-como.mp3`

La idea cabe en cuatro pasos. Primero escribes tu oferta y cómo es tu cliente ideal. Después se reúnen pruebas de cada empresa, cada una con de dónde sale y cuándo se tomó. Luego un motor sin azar puntúa y explica qué criterios cumple, cuáles no y cuáles no se saben. Y por último recibes un informe que, si lo rehaces, da lo mismo.

**02-como · gl** (voz `lectora-gl`) → `public/audio/gl/galivelop-client-catcher/02-como.mp3`

A idea cabe en catro pasos. Primeiro escribes a túa oferta e como é o teu cliente ideal. Despois reúnense probas de cada empresa, cada unha con de onde sae e cando se tomou. Logo un motor sen azar puntúa e explica que criterios cumpre, cales non e cales non se saben. E por último recibes un informe que, se o refás, dá o mesmo.

**02-como · en** (voz `lectora-en`) → `public/audio/en/galivelop-client-catcher/02-como.mp3`

The idea fits in four steps. First you write down your offer and what your ideal customer looks like. Then evidence on each company is gathered, each piece with where it came from and when it was taken. Next an engine with no randomness scores and explains which criteria are met, which are not and which are unknown. And finally you get a report that gives the same result if you run it again.

**03-fiarse · es** (voz `lectora-es`) → `public/audio/es/galivelop-client-catcher/03-fiarse.mp3`

¿Por qué fiarse? Porque no recoge contactos: mira empresas, no personas. Porque cada nota tiene su porqué, con los criterios y las pruebas en que se apoya, y lo que no se sabe no cuenta como acierto. Y porque las pruebas caducan: lo que no se usa se borra pasado un plazo.

**03-fiarse · gl** (voz `lectora-gl`) → `public/audio/gl/galivelop-client-catcher/03-fiarse.mp3`

Por que fiarse? Porque non recolle contactos: mira empresas, non persoas. Porque cada nota ten o seu porqué, cos criterios e as probas nas que se apoia, e o que non se sabe non conta como acerto. E porque as probas caducan: o que non se usa bórrase pasado un prazo.

**03-fiarse · en** (voz `lectora-en`) → `public/audio/en/galivelop-client-catcher/03-fiarse.mp3`

Why trust it? Because it does not collect contacts: it looks at companies, not people. Because every score has its reason, with the criteria and evidence behind it, and what is not known never counts as a pass. And because evidence expires: what is not used is deleted after a set period.

**04-contacto · es** (voz `lectora-es`) → `public/audio/es/galivelop-client-catcher/04-contacto.mp3`

Si te interesa, escríbele a Álvaro. No hay precios en la web ni formulario: todo se habla por correo. Cuéntale qué vendes y a qué empresas te gustaría llegar. El botón abre el mensaje ya preparado, y debajo tienes la dirección para copiarla. Gracias por escuchar.

**04-contacto · gl** (voz `lectora-gl`) → `public/audio/gl/galivelop-client-catcher/04-contacto.mp3`

Se che interesa, escríbelle a Álvaro. Non hai prezos na web nin formulario: todo se fala por correo. Cóntalle que vendes e a que empresas che gustaría chegar. O botón abre a mensaxe xa preparada, e debaixo tes o enderezo para copialo. Grazas por escoitar.

**04-contacto · en** (voz `lectora-en`) → `public/audio/en/galivelop-client-catcher/04-contacto.mp3`

If you are interested, write to Álvaro. There are no prices on the site and no form: everything is discussed by email. Tell him what you sell and which companies you would like to reach. The button opens the message ready to send, and below it you have the address to copy. Thanks for listening.
