# 0007 · Galivelop Client Center (GVCE) y Galivelop Client Catcher (GVCC), productos de Álvaro

- **Fecha:** 2026-12-08
- **Estado:** **aceptada** el 2026-12-08 (decisión de la persona, Q-88 a Q-92 de `docs/questions.md`). Corrige el
  «dos productos» de la [0006](0006-galivelop-evaluator-segundo-producto.md): ahora son cuatro. El resto de la 0006 sigue.
- **Decide:** Álvaro García Graña (fundador)

## Contexto

Developer y Evaluator eran los dos productos de la marca (ADR 0005 y 0006). Otros dos repos privados de Álvaro estaban
fuera del portal:

- `galivelop-client-center`: la gestión administrativa y fiscal del taller (contratos, facturas, obligaciones de cada
  trimestre y del año). Se excluyó en Q-64 (2026-12-04) porque el repo lleva datos de clientes y de los miembros.
- `galivelop-client-catcher`: inteligencia comercial. Parte de una oferta y de su cliente ideal, reúne evidencias con
  su procedencia y puntúa oportunidades con un motor explicable; no busca leads ni extrae contactos. Estaba oculto por
  decisión de la persona (2026-11-18).

La persona, 2026-12-08, quiere que los dos sean productos, como Evaluator. En la misma ronda (Q-91), GVSDealer
(`galivelop-shared-dealer`, coordinación entre repos, en diseño) entra en «Próximamente» del taller: no es producto.

## Decisión

1. **Galivelop Client Center (alias GVCE, slug `galivelop-client-center`)** es producto de Álvaro: gestión
   administrativa y fiscal para autónomos y equipos pequeños. Estado `proximamente`, privado, sin enlace al código.
   **Su página no publica nada interno**: ni clientes, ni fichas de miembros, ni fechas de alta, ni cifras, ni el
   régimen de nadie; solo lo que hace el producto. Lo que motivó la exclusión de Q-64 (los datos) sigue fuera.
2. **Galivelop Client Catcher (alias GVCC, slug `galivelop-client-catcher`)** es producto de Álvaro, acento
   `#159A5C`. Estado `proximamente`, privado, sin enlace al código ni nombres de clientes o socios comerciales.
3. **Mismo formato que Evaluator**: página `/productos/<slug>` en es, gl y en, con su guion de lectura, su icono, su
   portada y su vista previa. Sin precios: todo por correo con Álvaro.
4. **`gw-portal` sigue ignorando los dos repos** (`fuentes.json`), con el motivo «producto privado de Álvaro (ADR
   0007)»: sus páginas se mantienen a mano.
5. **Nada se publica todavía.** Los borradores viven en `docs/records/pendiente-galivelop-client-center/` y
   `docs/records/pendiente-galivelop-client-catcher/` (y el de GVSDealer en
   `docs/records/pendiente-galivelop-shared-dealer/`) hasta que lleguen las imágenes (filas nuevas de la sección H de
   `docs/marca.md`) y las voces; entonces pasan a `src/data/`.

## Consecuencias

- Dos rutas nuevas al publicar (`/productos/galivelop-client-center` y `/productos/galivelop-client-catcher`): sitemap,
  `llms.txt` y páginas estáticas salen de los datos; el índice `/productos`, la banda del inicio, el perfil de Álvaro y
  su guion pasan de dos a cuatro productos en ese mismo cambio.
- El acento de Client Center (`#56708C`, pizarra) queda por confirmar por la persona; el monograma GVCE ya lo usa.
- Pedidos: `docs/records/pedido-generador-2026-12-08.md` y `docs/records/pedido-voces-2026-12-08b.md`.
