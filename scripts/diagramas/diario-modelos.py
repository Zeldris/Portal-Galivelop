# Dibuja las figuras de la entrada del diario «Qué modelos de IA aguanta una Steam Deck»:
#   diario-modelos.svg (portada, sin texto: pictogramas), diario-modelos-tabla.svg (qué se queda y qué no, por tarea) y
#   diario-modelos-tiempos.svg (lo que tardan dos pares de modelos), las dos últimas con -gl y -en, en scripts/diagramas/.
# Uso: python3 scripts/diagramas/diario-modelos.py [carpeta]   (por defecto, scripts/diagramas)
# y luego: node scripts/diagramas-webp.mjs diario-modelos diario-modelos-tabla diario-modelos-tabla-gl diario-modelos-tabla-en \
#            diario-modelos-tiempos diario-modelos-tiempos-gl diario-modelos-tiempos-en
# Estilo de scripts/diagramas/diario-gvsd.py: papel con retícula de 48 px, tarjetas con chaflán, tinta y celeste.
# Los hechos salen de la hoja de la pieza de LinkedIn del 2026-12-23 (foto del 2026-12-16): narrador y cronista de
# Tarkor (World-Maker-Fantasy, docs/scout/propuestas.md P-001 a P-007), catálogo de imágenes (galivelop-image-generator,
# gimg/models.json y docs/plan.md), voces (galivelop-voice-generator, docs/investigacion) y programar (repo privado: solo
# los dos nombres). Los tiempos: 55 s y 181 s por turno (P-002); FLUX.3 solo en el procesador, 59 min y ~15 veces FLUX.2 (plan.md).
import sys

PAPEL, RET, SUP, TINTA, CEL, HONDO, GRIS = '#fbfcfd', '#eef3f6', '#ffffff', '#13212b', '#1aa6df', '#0072a8', '#e4ebf0'
TINTA2 = '#4a5c69'
TITULOS, MONO = "'Big Shoulders Display Variable', 'Big Shoulders Display', sans-serif", "'JetBrains Mono Variable', 'JetBrains Mono', monospace"
MIN_TEXTO = 30
ANCHO_MONO, ANCHO_TITULO = 0.6, 0.5
IDIOMAS = ('es', 'gl', 'en')


def hoja(h, cuerpo, nota, idioma=None):
    lang = f' lang="{idioma}"' if idioma else ''
    return f'''<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="{h}" viewBox="0 0 1600 {h}"{lang}>
<!-- {nota} Lo dibuja scripts/diagramas/diario-modelos.py: no se edita a mano. -->
<defs><pattern id="rejilla" width="48" height="48" patternUnits="userSpaceOnUse"><path d="M48 0H0V48" fill="none" stroke="{RET}" stroke-width="2"/></pattern></defs>
<rect width="1600" height="{h}" fill="{PAPEL}"/>
<rect width="1600" height="{h}" fill="url(#rejilla)"/>
<g stroke-linecap="round" stroke-linejoin="round">
{cuerpo}</g>
</svg>
'''


def chaflan(x, y, w, h, c):
    return f'M{x} {y}H{x + w - c}L{x + w} {y + c}V{y + h}H{x + c}L{x} {y + h - c}Z'


def texto(x, y, s, cuerpo, color, familia=MONO, peso=500, ancho_max=None, centro=False):
    assert cuerpo >= MIN_TEXTO, f'«{s}»: {cuerpo} px, por debajo de {MIN_TEXTO}'
    if ancho_max is not None:
        ancho = len(s) * cuerpo * (ANCHO_MONO if familia == MONO else ANCHO_TITULO)
        assert ancho <= ancho_max, f'«{s}» no cabe: {ancho:.0f} > {ancho_max}'
    s = s.replace('&', '&amp;').replace('<', '&lt;')
    ancla = ' text-anchor="middle"' if centro else ''
    return f'<text x="{x}" y="{y}"{ancla} font-family="{familia}" font-size="{cuerpo}" font-weight="{peso}" fill="{color}" stroke="none">{s}</text>\n'


def alto_de(fin):
    return -(-(fin + 72) // 48) * 48


# --- Marcas: visto (se queda) y aspa (no pasó), dibujadas con trazos para no depender de la fuente ---

def visto(cx, cy, r=14, color=CEL, grosor=8):
    return f'<path d="M{cx - r} {cy}L{cx - r * 0.25:.1f} {cy + r * 0.8:.1f}L{cx + r} {cy - r * 0.8:.1f}" fill="none" stroke="{color}" stroke-width="{grosor}"/>\n'


def aspa(cx, cy, r=14, color=TINTA2, grosor=7):
    return f'<path d="M{cx - r} {cy - r}L{cx + r} {cy + r}M{cx + r} {cy - r}L{cx - r} {cy + r}" fill="none" stroke="{color}" stroke-width="{grosor}"/>\n'


# --- Portada: cuatro tareas, lo que se queda arriba y lo que no pasó abajo (sin texto) ---

def pic_narrar():  # bocadillo
    return (f'<path d="M-56 -44H56V28H-8L-34 54V28H-56Z" fill="{SUP}" stroke="{TINTA}" stroke-width="6" stroke-linejoin="miter"/>'
            f'<path d="M-34 -18H34M-34 4H12" fill="none" stroke="{CEL}" stroke-width="7"/>')


def pic_imagen():  # marco con montaña
    return (f'<path d="{chaflan(-58, -48, 116, 96, 18)}" fill="{CEL}" stroke="{TINTA}" stroke-width="6" stroke-linejoin="miter"/>'
            f'<path d="M-44 34L-12 -8L8 18L24 0L44 34" fill="none" stroke="#fff" stroke-width="6"/>')


def pic_voz():  # onda de barras
    barras = [(-48, 14), (-28, 40), (-8, 64), (12, 34), (32, 52), (52, 20)]
    s = ''.join(f'<path d="M{x} {-a / 2}V{a / 2}" stroke="{CEL if i % 2 == 0 else TINTA}" stroke-width="10"/>' for i, (x, a) in enumerate(barras))
    return s


def pic_codigo():  # < / >
    return (f'<path d="M-24 -38L-58 0L-24 38M24 -38L58 0L24 38" fill="none" stroke="{TINTA}" stroke-width="10"/>'
            f'<path d="M10 -46L-10 46" fill="none" stroke="{CEL}" stroke-width="9"/>')


def pieza(cx, cy, lado, estado, fill=SUP):
    """Tarjeta pequeña. estado: 'queda' (borde de tinta, visto), 'pruebas' (borde de puntos, visto) o 'no' (gris, aspa)."""
    c = round(lado * 0.15)
    if estado == 'no':
        s = f'<path d="{chaflan(cx - lado / 2, cy - lado / 2, lado, lado, c)}" fill="{GRIS}" stroke="{TINTA2}" stroke-width="4" stroke-linejoin="miter"/>\n'
        return s + aspa(cx, cy, lado * 0.2)
    trazo = ' stroke-dasharray="14 10"' if estado == 'pruebas' else ''
    s = f'<path d="{chaflan(cx - lado / 2, cy - lado / 2, lado, lado, c)}" fill="{fill}" stroke="{TINTA}" stroke-width="5" stroke-linejoin="miter"{trazo}/>\n'
    return s + visto(cx, cy, lado * 0.2)


def portada():
    columnas = [  # (centro, pictograma, [estados de lo que queda], cuántos no pasaron)
        (232, pic_narrar, ['queda', 'queda'], 6),
        (616, pic_imagen, ['queda', 'queda'], 1),
        (1000, pic_voz, ['queda'], 1),
        (1384, pic_codigo, ['pruebas'], 1),
    ]
    s = ''
    for cx, pic, quedan, nopasan in columnas:
        s += f'<path d="{chaflan(cx - 130, 70, 260, 260, 34)}" fill="{SUP}" stroke="{TINTA}" stroke-width="6" stroke-linejoin="miter"/>\n'
        s += f'<path d="M{cx - 130} 90V280" stroke="{CEL}" stroke-width="10" stroke-linecap="butt"/>\n'
        s += f'<g transform="translate({cx} 200) scale(1.4)">{pic()}</g>\n'
        n = len(quedan)
        for i, estado in enumerate(quedan):
            x = cx + (i - (n - 1) / 2) * 150
            s += pieza(x, 450, 124, estado)
        s += f'<path d="M{cx - 150} 560H{cx + 150}" stroke="{TINTA2}" stroke-width="4" stroke-dasharray="14 12"/>\n'
        filas = [nopasan] if nopasan <= 3 else [3, nopasan - 3]
        for j, k in enumerate(filas):
            for i in range(k):
                x = cx + (i - (k - 1) / 2) * 108
                s += pieza(x, 636 + j * 108, 88, 'no')
    return 900, s


# --- Textos de las dos figuras con texto ---

T = {
    'es': {
        'queda': 'Se queda', 'no': 'No pasó',
        'tareas': ['Narrar', 'Imágenes', 'Voces', 'Programar'],
        'filas': [
            (['Llama 3.1 8B', 'Qwen 2.5 1.5B (cronista)'], ['Mistral Nemo 12B', 'Celeste 12B', 'Gemma 3 4B · Qwen 3.5 4B', 'Gemma 4 E2B', 'Qwen 2.5 3B (cronista)']),
            (['FLUX.2 klein 4B', 'Z-Image Turbo'], ['FLUX.3 klein (59 min)']),
            (['Qwen3-TTS'], ['Chatterbox (en revisión)']),
            (['Qwen 3.5 9B (en pruebas)'], ['Qwen 2.5 Coder 7B']),
        ],
        'turno': 'Narrar · tiempo por turno', 'imagen': 'Imágenes · tiempo por imagen',
        'v_llama': '~55 s', 'v_nemo': '181 s', 'v_f2': 'referencia', 'v_f3': '~15 veces · 59 min',
    },
    'gl': {
        'queda': 'Queda', 'no': 'Non pasou',
        'tareas': ['Narrar', 'Imaxes', 'Voces', 'Programar'],
        'filas': [
            (['Llama 3.1 8B', 'Qwen 2.5 1.5B (cronista)'], ['Mistral Nemo 12B', 'Celeste 12B', 'Gemma 3 4B · Qwen 3.5 4B', 'Gemma 4 E2B', 'Qwen 2.5 3B (cronista)']),
            (['FLUX.2 klein 4B', 'Z-Image Turbo'], ['FLUX.3 klein (59 min)']),
            (['Qwen3-TTS'], ['Chatterbox (en revisión)']),
            (['Qwen 3.5 9B (en probas)'], ['Qwen 2.5 Coder 7B']),
        ],
        'turno': 'Narrar · tempo por quenda', 'imagen': 'Imaxes · tempo por imaxe',
        'v_llama': '~55 s', 'v_nemo': '181 s', 'v_f2': 'referencia', 'v_f3': '~15 veces · 59 min',
    },
    'en': {
        'queda': 'Stays', 'no': 'Did not pass',
        'tareas': ['Narrate', 'Images', 'Voices', 'Code'],
        'filas': [
            (['Llama 3.1 8B', 'Qwen 2.5 1.5B (note-taker)'], ['Mistral Nemo 12B', 'Celeste 12B', 'Gemma 3 4B · Qwen 3.5 4B', 'Gemma 4 E2B', 'Qwen 2.5 3B (note-taker)']),
            (['FLUX.2 klein 4B', 'Z-Image Turbo'], ['FLUX.3 klein (59 min)']),
            (['Qwen3-TTS'], ['Chatterbox (under review)']),
            (['Qwen 3.5 9B (in testing)'], ['Qwen 2.5 Coder 7B']),
        ],
        'turno': 'Narrate · time per turn', 'imagen': 'Images · time per image',
        'v_llama': '~55 s', 'v_nemo': '181 s', 'v_f2': 'reference', 'v_f3': '~15 times · 59 min',
    },
}


def tabla(idioma):
    t = T[idioma]
    xq, xn = 440, 1010
    s = texto(xq, 76, t['queda'], 44, HONDO, TITULOS, 800)
    s += texto(xn, 76, t['no'], 44, TINTA2, TITULOS, 800)
    y = 112
    for tarea, (quedan, no_pasan) in zip(t['tareas'], t['filas']):
        lineas = max(len(quedan), len(no_pasan))
        alto = max(144, lineas * 48 + 48)
        s += f'<path d="{chaflan(64, y, 328, alto, 24)}" fill="{TINTA}" stroke="{TINTA}" stroke-width="5" stroke-linejoin="miter"/>\n'
        s += texto(96, y + alto / 2 + 18, tarea, 52, '#ffffff', TITULOS, 800, 280)
        for i, nombre in enumerate(quedan):
            ly = y + 48 + i * 48
            s += f'<path d="M{xq} {ly - 24}h22v22h-22z" fill="{CEL}"/>\n'
            s += texto(xq + 40, ly, nombre, 30, TINTA, MONO, 600, 1000 - xq - 40)
        for i, nombre in enumerate(no_pasan):
            ly = y + 48 + i * 48
            s += aspa(xn + 11, ly - 11, 9, TINTA2, 5)
            s += texto(xn + 40, ly, nombre, 30, TINTA2, MONO, 500, 1536 - xn - 40)
        y += alto + 24
    return alto_de(y - 24), s


def barra(x, y, largo, color, nombre, valor, ancho_nombre=400):
    s = texto(64, y + 34, nombre, 30, TINTA, MONO, 600, ancho_nombre - 24)
    s += f'<path d="M{x} {y}h{largo}v48h-{largo}z" fill="{color}" stroke="{TINTA}" stroke-width="4" stroke-linejoin="miter"/>\n'
    s += texto(x + largo + 24, y + 34, valor, 30, TINTA, MONO, 600, 1560 - (x + largo + 24))
    return s


def tiempos(idioma):
    t = T[idioma]
    x, largo = 464, 640
    s = texto(64, 76, t['turno'], 44, TINTA, TITULOS, 800)
    s += barra(x, 112, round(largo * 55 / 181), CEL, 'Llama 3.1 8B', t['v_llama'])
    s += barra(x, 184, largo, TINTA2, 'Mistral Nemo 12B', t['v_nemo'])
    s += texto(64, 340, t['imagen'], 44, TINTA, TITULOS, 800)
    s += barra(x, 376, round(largo / 15), CEL, 'FLUX.2 klein 4B', t['v_f2'])
    s += barra(x, 448, largo, TINTA2, 'FLUX.3 klein', t['v_f3'])
    return 576, s


FIGURAS = {
    'tabla': (tabla, 'Qué modelo se queda y cuáles no pasaron, por tarea.'),
    'tiempos': (tiempos, 'Lo que tardan Llama 3.1 y Mistral Nemo por turno, y FLUX.2 y FLUX.3 por imagen.'),
}

if __name__ == '__main__':
    carpeta = sys.argv[1] if len(sys.argv) > 1 else 'scripts/diagramas'
    alto, cuerpo = portada()
    ruta = f'{carpeta}/diario-modelos.svg'
    with open(ruta, 'w', encoding='utf-8') as f:
        f.write(hoja(alto, cuerpo, 'Portada: cuatro tareas; arriba lo que se queda (de puntos, en pruebas) y abajo lo que no pasó.'))
    print(f'{ruta} 1600×{alto}')
    for nombre, (figura, nota) in FIGURAS.items():
        hechas = {idioma: figura(idioma) for idioma in IDIOMAS}
        altos = {a for a, _ in hechas.values()}
        assert len(altos) == 1, f'{nombre}: las tres versiones no miden lo mismo ({altos})'
        for idioma, (alto, cuerpo) in hechas.items():
            sufijo = '' if idioma == 'es' else f'-{idioma}'
            ruta = f'{carpeta}/diario-modelos-{nombre}{sufijo}.svg'
            with open(ruta, 'w', encoding='utf-8') as f:
                f.write(hoja(alto, cuerpo, f'{nota} Idioma: {idioma}.', idioma))
            print(f'{ruta} 1600×{alto}')
