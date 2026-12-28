# Direcciones en el idioma de cada página

**Estado:** en curso; aprobado por la persona el 2026-12-24 (Q-108: ahora, sin esperar al dominio; Q-109: la tabla tal
cual; Q-110: las antiguas se quedan siempre). Paso 1 hecho. Riesgo alto: cambia rutas ya
indexadas. Rama `claude/urls-traducidas`: **no se fusiona con `claude/galivelop-dev-portal-1h89ci` hasta el sí de la
persona**, porque la tarea del domingo publica esa rama sin preguntar.

## Qué cambia

Hoy solo cambia el prefijo (`/gl/`, `/en/`). El castellano se queda como está. En el sitemap publicado (2026-12-24) hay
37 direcciones por idioma: cambian 18 en gallego y 36 en inglés, **54 en total**.

| Castellano (igual) | Gallego | Inglés |
|---|---|---|
| `proyectos` | `proxectos` | `projects` |
| `novedades` | `novidades` | `news` |
| `equipo` | `equipo` | `team` |
| `descargas` | `descargas` | `downloads` |
| `diario` | `diario` | `journal` |
| `participa/proponer` | `participa/propor` | `get-involved/propose` |
| `participa/unirse` | `participa/unirse` | `get-involved/join` |
| `aviso-legal` | `aviso-legal` | `legal-notice` |
| `privacidad` | `privacidade` | `privacy` |
| `terminos` | `termos` | `terms` |
| `muro` (oculto) | `muro` | `feed` |

Son las palabras que ya usan el menú y los títulos. No cambian los slugs de contenido (`tarkor`, las entradas del diario,
`atlas`), las anclas, los parámetros (`?proyecto=`) ni las carpetas de audio.

## Cómo

- **Una tabla y dos funciones puras** en `src/rutas.ts` (sin imports, ya compartido con el generador):
  `rutaPublica(idioma, interna)` y `rutaInterna(idioma, publica)`. Dentro del código la ruta sigue siendo la
  castellana; solo se traduce en el borde.
- **App:** un router propio en lugar de `BrowserRouter`, que traduce la dirección al entrar y al salir (`createHref`,
  `push`, `replace`). Así `<Route>`, `Link`, el menú, el lector y los enlaces de los JSON no se tocan. Sí cambian los que
  leen `location.pathname` a mano: `main.tsx` (cambio de idioma) y `paginas.ts` (precarga).
- **Generador:** `urlDe` y `hrefDe` pasan por `rutaPublica`, y con ellas canónicas, `hreflang`, sitemap, `llms.txt` y
  menús. Revisar aparte las carpetas de `dist/`, el feed y el enlace al feed de `Novedades.tsx`.
- **Direcciones antiguas:** página de paso en cada una de las 54, con canónica y tarjeta del destino, fuera del sitemap.
  Un guion corto lleva a la nueva conservando `?…` y `#…` (el meta refresh los pierde); sin JS, meta refresh de 0 s. Sin
  `noindex`, al revés que las de `/productos`: el buscador tiene que poder seguirlas (deducción, no cita).
- **Feeds:** `/gl/novedades/feed.xml` y `/en/novedades/feed.xml` se siguen generando con el mismo contenido: un lector de
  feeds no sigue un meta refresh. Los `id` de las entradas no cambian.

GitHub Pages no permite redirecciones de servidor. Fuentes de Google (consultadas el 2026-12-24):

- Un meta refresh instantáneo cuenta como redirección permanente
  (<https://developers.google.com/search/docs/crawling-indexing/301-redirects>).
- Mantenerlas todo lo posible, como mínimo un año; en un sitio pequeño, mover todo a la vez
  (<https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes>).

## Pruebas

- Ida y vuelta de cada ruta fija y de una con slug, en los tres idiomas; una ruta nueva sin fila en la tabla falla.
- Dos segmentos no pueden dar la misma dirección en un idioma.
- En `dist/`: cada dirección del sitemap de hoy existe, como página o como paso, y ningún paso lleva a otro paso.
- Navegador: entrar por una antigua con ancla y parámetro, cambiar de idioma en la misma página, atrás y adelante.
- `npm run seo` con 0 errores.

## Pasos

1. Tabla, funciones y sus pruebas. **Hecho** (`src/rutas.ts`, `src/rutas.test.ts`).
2. Router y precarga. **Hecho** (`src/i18n/Enrutador.tsx`; revisado). El único oyente de la dirección cambia ruta e
   idioma a la vez: arregla de paso lo escrito que se perdía con atrás entre idiomas y una página en blanco, que ya
   estaban en la web.
3. Generador, páginas de paso y feeds. **Hecho** (revisado; las 54 antiguas, fijas en `src/direcciones-antiguas.json`).
4. Barrido de `scripts/paginas-estaticas.mjs` (Q-107; lista en `docs/records/retro-2026-12-24-model-atlas-y-fichas.md`,
   P5) y código muerto de productos, en commits aparte.
5. `gw-seo`, revisión con lectura completa del diff y confirmación de la persona antes de `main`.
6. Tras publicar: mirar el paso `avisar` de IndexNow en ese despliegue (las antiguas se avisan una sola vez y un fallo
   no se reintenta); añadir las 54 direcciones nuevas a la lista fija (hasta entonces no están publicadas); aviso por
   gvsd a los repos que enlacen a `/gl/` o `/en/`; la persona reenvía el sitemap en Search Console.
