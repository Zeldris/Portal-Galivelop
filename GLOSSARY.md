<!-- galivelop-workflow v0.11.0 -->
# Glosario del portal

Vocabulario del portal Galivelop. Los términos de cada proyecto (Tarkor, toVeriAI) viven en su repositorio.

- **Marca**: Galivelop. Contiene el taller y Productos ([ADR 0002](docs/adr/0002-marca-taller-y-productos.md)). No
  es una sociedad: cada integrante es autónomo.
- **Taller**: la parte de Galivelop que crea, investiga, innova y aprende; expone sus proyectos, no los vende. Es
  para aprender.
- **Productos**: la parte de la marca que ofrece lo que se puede contratar. Desde la
  [ADR 0006](docs/adr/0006-galivelop-evaluator-segundo-producto.md) hay **dos productos**, los dos de Álvaro y privados:
  Galivelop Developer (alias GalivelopCode) y Galivelop Evaluator (alias GVE), cada uno con página propia
  (`/productos/<slug>`) y su tarjeta en el perfil de su responsable;
  `/productos` es el índice de los productos (desde el 2026-11-24; antes, paso a `/equipo`; [ADR 0004](docs/adr/0004-productos-en-el-perfil.md)). Sin
  precios: lo legal y lo financiero, por correo con Álvaro.
- **Producto**: lo que la marca ofrece en Productos; código privado. Tiene un responsable (el creador) y, si los hay,
  colaboradores. Datos en `src/data/productos/<slug>.json`; estado `disponible` o `proximamente`. Los proyectos de
  código abierto (Galivelop-workflow, Galivelop IG) **no** son productos: su ficha dice que también se implantan
  ([ADR 0003](docs/adr/0003-codigo-abierto-e-implantacion.md), ajustada por la 0005).
- **Diario**: el diario del taller (`/diario`), entradas en llano, para cualquier lector, sobre por qué se hacen las cosas como se hacen (lo técnico vive en las fichas). Cada
  **entrada** es un `src/data/diario/<slug>.json` (en `/diario/<slug>`), con autor del equipo, fecha, secciones y
  bloques, y los tres idiomas; no es una novedad ni una publicación del muro. Cómo añadir una: `docs/desarrollo.md#diario-del-taller`.
- **Entrada** (del diario): ver «Diario».
- **Novedades**: lo último de cada proyecto (las `novedades` de su ficha) y las publicaciones del muro, juntos y lo
  más reciente primero, en `/novedades`.
- **Encargo**: proyecto de pago que alguien contrata directamente con un miembro del taller, no con Galivelop
  ([ADR 0001](docs/adr/0001-encargos-por-miembro.md)). En la web no se dice «encargo» ni «de pago»: el miembro
  «colabora de vez en cuando en proyectos de otras personas, por su cuenta».
- **Página de miembro**: `/equipo/<id>`, el perfil completo de una persona del equipo; sale de
  `src/data/equipo.json` y, si lo quiere, termina con cómo proponerle un proyecto (`colabora`).
- **Proyecto**: un desarrollo del taller con su ficha. Datos en `src/data/proyectos/<slug>.json`.
- **Estable / En desarrollo**: estado de un proyecto según su versión: estable desde la 1.0 hecha (punto verde); en
  desarrollo, de la 0.0 a la 0.x (punto celeste). En los datos, `publicado` y `desarrollo`.
- **Ficha**: la página de un proyecto (`/proyectos/<slug>/`).
- **Apartado**: sección propia de una ficha (mundo, bestiario…), con elementos (`items`) y, opcionalmente, una
  galería por pestañas (`grupos`).
- **Línea de trabajo**: área en la que encaja un proyecto (`src/data/lineas.ts`).
- **Galería**: el apartado de la ficha con lo que se ve y se oye del proyecto, en tres pestañas: **Imágenes** (el
  carrusel, que junta `capturas` de la interfaz e ilustraciones, `galeria`), **Vídeos** y **Sonido**. Solo sale la que
  tiene algo.
- **Pieza**: un vídeo o un sonido hecho en uno de los generadores del taller. Entra en la galería cuando la persona la aprueba.
- **Colaboración abierta / privada**: si se puede participar en el desarrollo de un proyecto.
- **Tarea semanal**: la tarea programada «Proyectos semanal», que cada domingo actualiza las fichas de todos los proyectos y la
  publica.
- **Bitácora**: `docs/handoff.md`, el estado del trabajo para la siguiente sesión.
