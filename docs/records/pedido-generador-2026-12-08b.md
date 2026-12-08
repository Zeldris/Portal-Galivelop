# Pedido al generador: icono y OG de Tarkor en oro (2026-12-08)

Texto para que la persona lo pase a la sesión del generador (`Zeldris/galivelop-image-generator`); desde el portal no
se modifica ese repo. Filas 73 y 74 de la sección H de `docs/marca.md`. Motivo: el acento de Tarkor pasa de naranja
`#E0703A` a **oro `#b8862b`** (petición P-j0ckw7, 2026-12-08). El monograma GVTK ya está redibujado en el portal
(`public/marca/monogramas/tarkor.svg`); faltan estas dos piezas.

| Fila | Pieza | Perfil | Acento | Llega a |
|---|---|---|---|---|
| 73 | Icono de Tarkor en oro | `icono`, SVG 512 de una tinta | `#b8862b` | `public/proyectos/tarkor/icono.svg` |
| 74 | OG de Tarkor en oro | 1200×630 | `#b8862b` | `tools/og/fuentes/tarkor/og-base.png` |

**2 imágenes.**

## 73 · Icono de Tarkor en oro

El mismo dibujo del icono actual (q1417, retrazado el 2026-11-18): un colmillo hueco con cordón y cuenta, en línea
simple de una sola tinta, ahora en `#b8862b` en lugar de `#E0703A`. Fondo transparente, sin texto ni letras, `viewBox`
recortado al dibujo (como el resto de iconos de proyecto). Basta con recolorear el SVG si el trazo se conserva; si se
retraza, que se lea a 32 px.

## 74 · OG de Tarkor en oro

La base del OG actual (q1438: dos colmillos de marfil atados, grabado sobre el mar del estilo q1670), con el acento
oro `#b8862b` donde hoy va el naranja; el resto, en la paleta del Portal. 1200×630, **tercio izquierdo de agua
tranquila** (ahí el portal compone el título y el lema) y **sin texto en la imagen**. El portal genera después los
`og*.jpg` con `tools/og/generar.py`; no hace falta nada más.

## Contexto de marca

- Tarkor es un juego de rol por texto con un mundo vivo; su marca propia usa **Cinzel 700** en los titulares, pero las
  piezas para el portal no llevan texto, así que no aplica aquí.
- Del proyecto solo entra su acento, donde el Portal usa el alga; nunca su paleta entera.
- Al entregar, márquese «entregado» en las filas 73 y 74 de `docs/marca.md` con su número de q.
