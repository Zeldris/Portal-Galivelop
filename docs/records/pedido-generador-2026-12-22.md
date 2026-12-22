# Pedido al generador: portada y OG de Galivelop Marketplace (2026-12-22)

Enviado por gvsd como **P-7ye3qe** (2026-12-22).

Texto para el generador (`Zeldris/galivelop-image-generator`); desde el portal no se modifica ese repo. Son las filas 79 y
80 de la sección H de `docs/marca.md`. Galivelop Marketplace pasa de «Próximamente» a ficha; su ficha y su guion esperan en
`docs/records/pendiente-galivelop-marketplace/`.

| Fila | Pieza | Perfil | Acento | Llega a |
|---|---|---|---|---|
| 79 | Portada de Marketplace | `portada` 1344×768 (se entrega en 1600×900) | `#1a85c8` | `src/img/galivelop-marketplace/79-portada-marketplace.png`; el portal saca `public/proyectos/galivelop-marketplace/portada.webp` (1600×900) y `portada-mini.webp` (720×405) |
| 80 | OG de Marketplace | 1200×630 | `#1a85c8` | `tools/og/fuentes/galivelop-marketplace/og-base.png` (luego `node tools/og/traducir.mjs galivelop-marketplace --es`) |

**2 imágenes**, 2 a 4 candidatas de la portada.

## Fila 79: portada

Estilo grabado rico sobre el mar q1670, sin texto en la imagen. **Tercio inferior de agua tranquila** (ahí se pone el
título en la web). La escena es la de su tarjeta (q2069, `public/proyectos/galivelop-marketplace/proxima.webp`), más grande
y con más aire: un muelle a la derecha con cajas selladas bien apiladas y una balanza, junto a una baliza con el banderín
en el acento `#1a85c8`. Idea: todo llega al mismo muelle, sellado y pesado antes de que te lo lleves.

## Fila 80: OG

Misma escena, a 1200×630: **tercio izquierdo de agua tranquila** (ahí va el título), la baliza con su banderín a la
derecha y las cajas con la balanza al pie. Sin texto. Debe leerse bien a tamaño de miniatura.

## Contexto de marca

Taller artesano: no vende, enseña lo que hace. Nada de carteles, precios, monedas ni carros de compra. Acento `#1a85c8`
(celeste) solo en el banderín y, a lo sumo, en el sello de las cajas; el resto, en la paleta del mar q1670.

Al entregar, márquese «entregado» en las filas 79 y 80 de `docs/marca.md` con su número de q.
