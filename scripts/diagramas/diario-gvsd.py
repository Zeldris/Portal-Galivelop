# Dibuja las figuras de la entrada del diario «Dejar de hacer de mensajero» (sobre Galivelop Share Dealer), en es, gl y en:
#   diario-gvsd-local.svg (dos proyectos en el mismo equipo), diario-gvsd-nube.svg (una sesión temporal en la nube) y
#   diario-gvsd-equipos.svg (varios equipos y personas), cada una con -gl y -en, en scripts/diagramas/.
# Uso: python3 scripts/diagramas/diario-gvsd.py [carpeta]   (por defecto, scripts/diagramas)
# y luego: node scripts/diagramas-webp.mjs diario-gvsd-local diario-gvsd-local-gl diario-gvsd-local-en \
#            diario-gvsd-nube diario-gvsd-nube-gl diario-gvsd-nube-en diario-gvsd-equipos diario-gvsd-equipos-gl diario-gvsd-equipos-en
# Estilo de scripts/diagramas/diario-terminal.py: papel con retícula de 48 px, tarjetas con chaflán, tinta y celeste.
# Los hechos salen del repo Zeldris/galivelop-shared-dealer: los mensajes viajan siempre por un repo git privado de datos;
# cada equipo tiene su copia (clon) y escribe con commit y push en el acto, sin cola local (ADR 0001 y 0004); el gancho de
# inicio de cada proyecto lee su Buzón; los permisos por persona son de la v0.4 (ADR 0006); consultado el 2026-12-15.
import sys

PAPEL, RET, SUP, TINTA, CEL, HONDO = '#fbfcfd', '#eef3f6', '#ffffff', '#13212b', '#1aa6df', '#0072a8'
TINTA2 = '#4a5c69'
TITULOS, MONO = "'Big Shoulders Display Variable', 'Big Shoulders Display', sans-serif", "'JetBrains Mono Variable', 'JetBrains Mono', monospace"
MIN_TEXTO = 30
ANCHO_MONO, ANCHO_TITULO = 0.6, 0.5
IDIOMAS = ('es', 'gl', 'en')
W_TAR, H_TAR = 400, 144  # tarjeta
C_TIT, C_SUB, C_LEY = 52, 30, 34


def hoja(h, cuerpo, nota, idioma):
    return f'''<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="{h}" viewBox="0 0 1600 {h}" lang="{idioma}">
<!-- {nota} Lo dibuja scripts/diagramas/diario-gvsd.py: no se edita a mano. -->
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


def tarjeta(x, y, titulo, sub, oscura=False, w=W_TAR):
    """Tarjeta con chaflán: título en letra de títulos y una línea debajo."""
    fondo, borde, c1, c2 = (HONDO, HONDO, '#ffffff', '#d7ecf7') if oscura else (SUP, TINTA, TINTA, TINTA2)
    s = f'<path d="{chaflan(x, y, w, H_TAR, 24)}" fill="{fondo}" stroke="{borde}" stroke-width="5" stroke-linejoin="miter"/>\n'
    if not oscura:
        s += f'<path d="M{x} {y + 20}V{y + H_TAR - 44}" stroke="{CEL}" stroke-width="8" stroke-linecap="butt"/>\n'
    s += texto(x + 32, y + 64, titulo, C_TIT, c1, TITULOS, 800, w - 56)
    s += texto(x + 32, y + 112, sub, C_SUB, c2, MONO, 500, w - 48)
    return s


def marco(x, y, w, h, etiqueta):
    """Recuadro discontinuo que agrupa lo que está en una misma máquina."""
    s = f'<path d="M{x} {y}h{w}v{h}h-{w}z" fill="none" stroke="{TINTA2}" stroke-width="4" stroke-dasharray="14 12" stroke-linejoin="miter"/>\n'
    ancho = len(etiqueta) * 44 * 0.42 + 56  # Big Shoulders 800 es más estrecha que ANCHO_TITULO, que es una cota
    s += f'<path d="M{x + 32} {y - 26}h{ancho}v52h-{ancho}z" fill="{PAPEL}" stroke="none"/>\n'
    return s + texto(x + 48, y + 16, etiqueta, 44, TINTA, TITULOS, 800, w - 80)


def flecha(x1, y1, x2, y2, doble=False, numero=None):
    """Flecha celeste de (x1,y1) a (x2,y2), con punta (y otra al principio si es doble) y su número en un círculo."""
    import math
    a = math.atan2(y2 - y1, x2 - x1)

    def punta(x, y, ang):
        p1 = (x - 30 * math.cos(ang - 0.45), y - 30 * math.sin(ang - 0.45))
        p2 = (x - 30 * math.cos(ang + 0.45), y - 30 * math.sin(ang + 0.45))
        return f'<path d="M{p1[0]:.1f} {p1[1]:.1f}L{x} {y}L{p2[0]:.1f} {p2[1]:.1f}" fill="none" stroke="{CEL}" stroke-width="8"/>\n'

    s = f'<path d="M{x1} {y1}L{x2} {y2}" stroke="{CEL}" stroke-width="8"/>\n' + punta(x2, y2, a)
    if doble:
        s += punta(x1, y1, a + math.pi)
    if numero is not None:
        mx, my = (x1 + x2) / 2, (y1 + y2) / 2
        s += f'<circle cx="{mx:.1f}" cy="{my:.1f}" r="30" fill="{TINTA}" stroke="{PAPEL}" stroke-width="6"/>\n'
        s += texto(round(mx, 1), round(my + 15, 1), str(numero), 44, '#ffffff', TITULOS, 800, centro=True)
    return s


def leyenda(y, lineas):
    """Pasos numerados (o puntos, con numero None) bajo el dibujo. Devuelve (svg, y final)."""
    s = ''
    for i, (numero, linea) in enumerate(lineas):
        ly = y + i * 64
        if numero is not None:
            s += f'<circle cx="122" cy="{ly - 12}" r="26" fill="{TINTA}"/>\n'
            s += texto(122, ly + 2, str(numero), 40, '#ffffff', TITULOS, 800, centro=True)
        else:
            s += f'<path d="M110 {ly - 24}h24v24h-24z" fill="{CEL}"/>\n'
        s += texto(176, ly, linea, C_LEY, TINTA, ancho_max=1600 - 176 - 64)
    return s, y + (len(lineas) - 1) * 64


def alto_de(fin):
    return -(-(fin + 72) // 48) * 48


# --- Textos ---

T = {
    'es': {
        'registro': ('Registro', 'privado, en la nube'),
        'copia': ('Copia', 'del registro'),
        'a': ('Proyecto A', 'el que pide'),
        'b': ('Proyecto B', 'el que recibe'),
        'mi_equipo': 'Mi ordenador',
        'sesion': 'Sesión en la nube · temporal',
        'a_nube': ('Proyecto A', 'en una sesión'),
        'b_casa': ('Proyecto B', 'en mi ordenador'),
        'local': [
            (1, 'Proyecto A pide algo y se prepara en la copia.'),
            (2, 'La copia se sube al registro y se pone al día con él.'),
            (3, 'Proyecto B lo ve en su buzón en cuanto se abre.'),
        ],
        'nube': [
            (1, 'El proyecto pide algo desde una sesión en la nube.'),
            (2, 'Se sube al registro en el acto: la sesión no guarda nada.'),
            (3, 'El otro proyecto lo ve al abrirse, esté donde esté.'),
        ],
        'equipos_nodos': [('Mi ordenador', 'su copia'), ('Steam Deck', 'su copia'), ('Windows', 'su copia'), ('Otra persona', 'su copia')],
        'equipos': [
            (None, 'Cada equipo tiene su copia, al día con el mismo registro.'),
            (None, 'Cada persona tiene sus permisos: qué puede pedir y a quién.'),
        ],
    },
    'gl': {
        'registro': ('Rexistro', 'privado, na nube'),
        'copia': ('Copia', 'do rexistro'),
        'a': ('Proxecto A', 'o que pide'),
        'b': ('Proxecto B', 'o que recibe'),
        'mi_equipo': 'O meu ordenador',
        'sesion': 'Sesión na nube · temporal',
        'a_nube': ('Proxecto A', 'nunha sesión'),
        'b_casa': ('Proxecto B', 'no meu ordenador'),
        'local': [
            (1, 'O proxecto A pide algo e prepárase na copia.'),
            (2, 'A copia súbese ao rexistro e ponse ao día con el.'),
            (3, 'O proxecto B veo no seu buzón en canto se abre.'),
        ],
        'nube': [
            (1, 'O proxecto pide algo desde unha sesión na nube.'),
            (2, 'Súbese ao rexistro no acto: a sesión non garda nada.'),
            (3, 'O outro proxecto veo ao abrirse, estea onde estea.'),
        ],
        'equipos_nodos': [('O meu ordenador', 'a súa copia'), ('Steam Deck', 'a súa copia'), ('Windows', 'a súa copia'), ('Outra persoa', 'a súa copia')],
        'equipos': [
            (None, 'Cada equipo ten a súa copia, ao día co mesmo rexistro.'),
            (None, 'Cada persoa ten os seus permisos: que pode pedir e a quen.'),
        ],
    },
    'en': {
        'registro': ('Record', 'private, online'),
        'copia': ('Copy', 'of the record'),
        'a': ('Project A', 'the one asking'),
        'b': ('Project B', 'the one receiving'),
        'mi_equipo': 'My computer',
        'sesion': 'Cloud session · temporary',
        'a_nube': ('Project A', 'in a session'),
        'b_casa': ('Project B', 'on my computer'),
        'local': [
            (1, 'Project A asks for something; it is prepared in the copy.'),
            (2, 'The copy is pushed to the record and kept up to date.'),
            (3, 'Project B sees it in its mailbox as soon as it opens.'),
        ],
        'nube': [
            (1, 'The project asks for something from a cloud session.'),
            (2, 'It goes to the record at once: the session keeps nothing.'),
            (3, 'The other project sees it when it opens, wherever it is.'),
        ],
        'equipos_nodos': [('My computer', 'its copy'), ('Steam Deck', 'its copy'), ('Windows', 'its copy'), ('Someone else', 'their copy')],
        'equipos': [
            (None, 'Each machine has its own copy, synced with the same record.'),
            (None, 'Each person has their permissions: what to ask, and of whom.'),
        ],
    },
}


# --- Figura 1: en el mismo ordenador ---

def figura_local(idioma):
    t = T[idioma]
    s = marco(48, 96, 976, 528, t['mi_equipo'])
    s += tarjeta(96, 168, *t['a'])
    s += tarjeta(96, 432, *t['b'])
    s += tarjeta(576, 300, *t['copia'])
    s += tarjeta(1152, 300, *t['registro'], oscura=True)
    s += flecha(496, 248, 576, 344, numero=1)
    s += flecha(976, 372, 1152, 372, doble=True, numero=2)
    s += flecha(576, 400, 496, 496, numero=3)
    ley, fin = leyenda(728, t['local'])
    return alto_de(fin), s + ley


# --- Figura 2: desde una sesión en la nube ---

def figura_nube(idioma):
    t = T[idioma]
    s = marco(48, 96, 976, 528, t['sesion'])
    s += tarjeta(96, 168, *t['a_nube'])
    s += tarjeta(576, 300, *t['copia'])
    s += tarjeta(1152, 168, *t['registro'], oscura=True)
    s += tarjeta(1152, 456, *t['b_casa'])
    s += flecha(496, 248, 576, 344, numero=1)
    s += flecha(976, 340, 1152, 260, numero=2)
    s += flecha(1352, 312, 1352, 456, numero=3)
    ley, fin = leyenda(728, t['nube'])
    return alto_de(fin), s + ley


# --- Figura 3: varios equipos y personas ---

def figura_equipos(idioma):
    t = T[idioma]
    s = tarjeta(600, 276, *t['registro'], oscura=True)
    w = 460
    sitios = [(64, 96), (1076, 96), (64, 456), (1076, 456)]
    for (x, y), (titulo, sub) in zip(sitios, t['equipos_nodos']):
        s += tarjeta(x, y, titulo, sub, w=w)
    cx, cy = 800, 348
    for x, y in sitios:
        izquierda = x < 600
        ex = x + w if izquierda else x
        ey = y + H_TAR / 2
        dx = 600 if izquierda else 1000
        dy = cy - 36 if y < 276 else cy + 36
        s += flecha(ex + (16 if izquierda else -16), ey, dx - (16 if izquierda else -16), dy, doble=True)
    ley, fin = leyenda(728, t['equipos'])
    return alto_de(fin), s + ley


FIGURAS = {
    'local': (figura_local, 'Dos proyectos en el mismo ordenador se piden cosas a través del registro.'),
    'nube': (figura_nube, 'Un proyecto pide algo desde una sesión temporal en la nube.'),
    'equipos': (figura_equipos, 'Varios equipos y personas comparten el mismo registro, cada uno con su copia.'),
}

if __name__ == '__main__':
    carpeta = sys.argv[1] if len(sys.argv) > 1 else 'scripts/diagramas'
    for nombre, (figura, nota) in FIGURAS.items():
        hechas = {idioma: figura(idioma) for idioma in IDIOMAS}
        altos = {alto for alto, _ in hechas.values()}
        assert len(altos) == 1, f'{nombre}: las tres versiones no miden lo mismo ({altos})'
        for idioma, (alto, cuerpo) in hechas.items():
            sufijo = '' if idioma == 'es' else f'-{idioma}'
            ruta = f'{carpeta}/diario-gvsd-{nombre}{sufijo}.svg'
            with open(ruta, 'w', encoding='utf-8') as f:
                f.write(hoja(alto, cuerpo, f'{nota} Idioma: {idioma}.', idioma))
            print(f'{ruta} 1600×{alto}')
