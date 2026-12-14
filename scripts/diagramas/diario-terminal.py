# Dibuja las figuras de la entrada del diario «Menos IDE, más terminal» (sobre Galivelop Terminal), en es, gl y en:
#   diario-terminal-datos.svg, -datos-gl.svg, -datos-en.svg (lo que enseña el mod, agrupado como en el mod) y
#   diario-terminal-instalar.svg, -instalar-gl.svg, -instalar-en.svg (instalarlo con el Instalador), en scripts/diagramas/.
# Uso: python3 scripts/diagramas/diario-terminal.py [carpeta]   (por defecto, scripts/diagramas)
# y luego: node scripts/diagramas-webp.mjs diario-terminal-datos diario-terminal-datos-gl diario-terminal-datos-en \
#            diario-terminal-instalar diario-terminal-instalar-gl diario-terminal-instalar-en
# Estilo de scripts/diagramas/diario-proyectos.py: papel con retícula de 48 px, tarjetas con chaflán, tinta y celeste.
# Estas llevan texto, así que cada una sale en los tres idiomas con la misma maquetación y las mismas medidas.
# Legibilidad: se ven a ~700 px de ancho (escritorio) y ~360 (móvil); ningún texto baja de MIN_TEXTO px en el de 1600.
# Los términos salen de src/data/proyectos/galivelop-terminal.json (apartados «mod» y «colores») y los pasos, del
# README público de Zeldris/galivelop-terminal («Descargar» e «Instalar»).
import sys

PAPEL, RET, SUP, TINTA, CEL, HONDO, FIL = '#fbfcfd', '#eef3f6', '#ffffff', '#13212b', '#1aa6df', '#0072a8', '#b9cbd6'
TINTA2 = '#4a5c69'
# Paleta oscura de docs/marca.md, para la ventana de terminal.
O_PAPEL, O_SUP, O_FIL, O_TINTA, O_TINTA2 = '#0d171e', '#111f29', '#2b3d49', '#e6eef3', '#9fb2bf'
# Colores de estado del mod: el magenta es el --peligro oscuro de docs/marca.md; verde y ámbar, los de Worlds y Runtime.
VERDE, AMBAR, MAGENTA = '#5aa832', '#e3a008', '#f27ab0'
TITULOS, MONO = "'Big Shoulders Display Variable', 'Big Shoulders Display', sans-serif", "'JetBrains Mono Variable', 'JetBrains Mono', monospace"
MIN_TEXTO = 30
ANCHO_MONO, ANCHO_TITULO = 0.6, 0.5  # ancho de un carácter respecto al cuerpo (el de títulos, por lo alto: mide ~0,45)
IDIOMAS = ('es', 'gl', 'en')


def hoja(h, cuerpo, nota, idioma):
    return f'''<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="{h}" viewBox="0 0 1600 {h}" lang="{idioma}">
<!-- {nota} Lo dibuja scripts/diagramas/diario-terminal.py: no se edita a mano. -->
<defs><pattern id="rejilla" width="48" height="48" patternUnits="userSpaceOnUse"><path d="M48 0H0V48" fill="none" stroke="{RET}" stroke-width="2"/></pattern></defs>
<rect width="1600" height="{h}" fill="{PAPEL}"/>
<rect width="1600" height="{h}" fill="url(#rejilla)"/>
<g stroke-linecap="round" stroke-linejoin="round">
{cuerpo}</g>
</svg>
'''


def chaflan(x, y, w, h, c):
    """Rectángulo con chaflán arriba a la derecha y abajo a la izquierda, como las tarjetas de la referencia."""
    return f'M{x} {y}H{x + w - c}L{x + w} {y + c}V{y + h}H{x + c}L{x} {y + h - c}Z'


def texto(x, y, s, cuerpo, color, familia=MONO, peso=500, ancho_max=None):
    """Una línea de texto con la línea base en y. Comprueba el cuerpo mínimo y, con ancho_max, que quepa."""
    assert cuerpo >= MIN_TEXTO, f'«{s}»: {cuerpo} px, por debajo de {MIN_TEXTO}'
    if ancho_max is not None:
        ancho = len(s) * cuerpo * (ANCHO_MONO if familia == MONO else ANCHO_TITULO)
        assert ancho <= ancho_max, f'«{s}» no cabe: {ancho:.0f} > {ancho_max}'
    s = s.replace('&', '&amp;').replace('<', '&lt;')
    return f'<text x="{x}" y="{y}" font-family="{familia}" font-size="{cuerpo}" font-weight="{peso}" fill="{color}" stroke="none">{s}</text>\n'


# --- Iconos de estado: centrados en (0,0), radio 18. Dibujados, no glifos: ● y ◌ no están en las fuentes del render ---

def e_bien(c=VERDE):
    return f'<path d="M-16 1L-5 13L17 -13" fill="none" stroke="{c}" stroke-width="7"/>'


def e_marcha(c=CEL):
    return f'<circle r="14" fill="{c}"/>'


def e_espera(c=AMBAR):
    return f'<circle r="14" fill="none" stroke="{c}" stroke-width="6" stroke-dasharray="0.1 10.9" />'


def e_fallo(c=MAGENTA):
    return f'<path d="M-14 -14L14 14M14 -14L-14 14" fill="none" stroke="{c}" stroke-width="7"/>'


# --- Figura 1: lo que enseña la terminal ---

DATOS = {
    'es': {
        'bloques': [
            ('Línea de estado', ['proyecto · rama · modelo · contexto · límites', 'temperaturas · commits sin subir'], None),
            ('Trabajo en segundo plano', ['subagentes · shells · monitores · workflows', 'tareas programadas'], 'estado · tiempo · gasto'),
            ('Qué espera la sesión', ['un permiso · una pregunta', 'el límite de uso y a qué hora vuelve'], None),
            ('Flujo de trabajo', ['siguiente paso · preguntas abiertas · compactaciones'], None),
            ('CI de la rama', [], None),
        ],
        'leyenda': ('Los colores y lo que significan', ['Bien o terminado.', 'En marcha.', 'En espera, en cola o pide tu atención.', 'Fallo, detenido o peligro.']),
    },
    'gl': {
        'bloques': [
            ('Liña de estado', ['proxecto · rama · modelo · contexto · límites', 'temperaturas · commits sen subir'], None),
            ('Traballo en segundo plano', ['subaxentes · shells · monitores · workflows', 'tarefas programadas'], 'estado · tempo · gasto'),
            ('Que espera a sesión', ['un permiso · unha pregunta', 'o límite de uso e a que hora volve'], None),
            ('Fluxo de traballo', ['seguinte paso · preguntas abertas · compactacións'], None),
            ('CI da rama', [], None),
        ],
        'leyenda': ('As cores e o que significan', ['Ben ou terminado.', 'En marcha.', 'En espera, en cola ou pide a túa atención.', 'Fallo, detido ou perigo.']),
    },
    'en': {
        'bloques': [
            ('Status line', ['project · branch · model · context · limits', 'temperatures · unpushed commits'], None),
            ('Background work', ['subagents · shells · monitors · workflows', 'scheduled tasks'], 'status · time · cost'),
            ('What the session awaits', ['a permission · a question', 'the usage limit and the time it returns'], None),
            ('Workflow', ['next step · open questions · compactions'], None),
            ('Branch CI', [], None),
        ],
        'leyenda': ('The colours and what they mean', ['Fine or finished.', 'Running.', 'Waiting, queued or needing your attention.', 'Failure, stopped or danger.']),
    },
}

V_X, V_Y, V_W, BARRA = 48, 48, 1504, 80       # ventana de terminal y su barra de título
B_X, B_W, B_PAD, B_SEP = 80, 1440, 32, 24      # bloques dentro de la ventana
C_TIT, C_TXT, ALTO_LINEA, ALTO_FILA = 56, 40, 60, 68
T_X, T_W = B_X + B_PAD, B_W - 2 * B_PAD


def bloque(y, titulo, alto, dentro):
    s = f'<path d="{chaflan(B_X, y, B_W, alto, 24)}" fill="{O_SUP}" stroke="{O_FIL}" stroke-width="3" stroke-linejoin="miter"/>\n'
    s += f'<path d="M{B_X} {y + 20}V{y + alto - 44}" stroke="{CEL}" stroke-width="8" stroke-linecap="butt"/>\n'
    s += texto(T_X, y + B_PAD + 46, titulo, C_TIT, CEL, TITULOS, 800, T_W - 80)
    return s + dentro


def figura_datos(idioma):
    d = DATOS[idioma]
    s, y = '', V_Y + BARRA + 32
    for titulo, lineas, segunda in d['bloques']:
        todas = [(l, O_TINTA) for l in lineas] + ([(segunda, O_TINTA2)] if segunda else [])
        alto = B_PAD + 64 + (12 + len(todas) * ALTO_LINEA if todas else 0) + 28
        dentro = ''.join(texto(T_X, y + B_PAD + 64 + 12 + i * ALTO_LINEA + 42, l, C_TXT, c, ancho_max=T_W) for i, (l, c) in enumerate(todas))
        if not todas:  # el CI: su estado es un icono, como en el mod
            dentro = f'<g transform="translate({B_X + B_W - 80} {y + alto / 2}) scale(1.5)">{e_bien()}</g>\n'
        s += bloque(y, titulo, alto, dentro)
        y += alto + B_SEP
    titulo, filas = d['leyenda']
    alto = B_PAD + 64 + 12 + len(filas) * ALTO_FILA + 28
    dentro = ''
    for i, (fila, icono) in enumerate(zip(filas, (e_bien, e_marcha, e_espera, e_fallo))):
        fy = y + B_PAD + 64 + 12 + i * ALTO_FILA
        dentro += f'<g transform="translate({T_X + 22} {fy + 30})">{icono()}</g>\n'
        dentro += texto(T_X + 72, fy + 44, fila, C_TXT, O_TINTA, ancho_max=T_W - 72)
    s += bloque(y, titulo, alto, dentro)
    fin = y + alto + 32
    alto_total = -(-(fin + 48) // 48) * 48
    ventana = f'<path d="{chaflan(V_X, V_Y, V_W, fin - V_Y, 40)}" fill="{O_PAPEL}" stroke="{TINTA}" stroke-width="5" stroke-linejoin="miter"/>\n'
    ventana += f'<path d="M{V_X} {V_Y + BARRA}H{V_X + V_W}" stroke="{O_FIL}" stroke-width="3" stroke-linecap="butt"/>\n'
    ventana += ''.join(f'<path d="M{V_X + 36 + i * 44} {V_Y + 28}h24v24h-24z" fill="{c}"/>\n' for i, c in enumerate((O_FIL, O_FIL, CEL)))
    ventana += texto(V_X + 180, V_Y + 52, 'GVTERM', 32, O_TINTA2, MONO, 500)
    return alto_total, ventana + s


# --- Figura 2: instalarlo con el Instalador ---

PASOS = {
    'es': [
        ('Descarga el instalador', 'AppImage, .deb o .exe'),
        ('Marca tus emuladores', 'instala el mod y les aplica el tema'),
        ('Abre una sesión nueva', 'de Claude Code y escribe /gvterm'),
    ],
    'gl': [
        ('Descarga o instalador', 'AppImage, .deb ou .exe'),
        ('Marca os teus emuladores', 'instala o mod e aplícalles o tema'),
        ('Abre unha sesión nova', 'de Claude Code e escribe /gvterm'),
    ],
    'en': [
        ('Download the installer', 'AppImage, .deb or .exe'),
        ('Tick your emulators', 'it installs the mod and applies the theme'),
        ('Open a new session', 'of Claude Code and type /gvterm'),
    ],
}


def i_descarga():  # flecha que baja a una bandeja
    return (f'<path d="M0 -56V14" stroke="{CEL}" stroke-width="12" fill="none"/>'
            f'<path d="M-30 -14L0 18L30 -14" stroke="{CEL}" stroke-width="12" fill="none"/>'
            f'<path d="M-58 22V54H58V22" stroke="{TINTA}" stroke-width="9" fill="none" stroke-linejoin="miter"/>')


def i_marcar():  # lista con casillas: dos marcadas, una sin marcar
    s = ''
    for i, marcada in enumerate((True, True, False)):
        y = -50 + i * 38
        s += f'<path d="M-58 {y}h26v26h-26z" fill="{SUP}" stroke="{TINTA}" stroke-width="6" stroke-linejoin="miter"/>'
        if marcada:
            s += f'<path d="M-54 {y + 12}L-46 {y + 21}L-28 {y - 2}" stroke="{CEL}" stroke-width="8" fill="none"/>'
        s += f'<path d="M-14 {y + 13}H{56 if i != 1 else 34}" stroke="{TINTA}" stroke-width="8" stroke-linecap="butt"/>'
    return s


def i_sesion():  # ventana de terminal con prompt y, debajo, la línea de estado
    return (f'<path d="{chaflan(-62, -52, 124, 104, 18)}" fill="{TINTA}" stroke="{TINTA}" stroke-width="5" stroke-linejoin="miter"/>'
            f'<path d="M-42 -30L-22 -12L-42 6" stroke="#fff" stroke-width="8" fill="none"/>'
            f'<path d="M-8 6H22" stroke="#fff" stroke-width="8" stroke-linecap="butt"/>'
            f'<path d="M-42 32H42" stroke="{CEL}" stroke-width="9" stroke-linecap="butt"/>')


P_X, P_W, P_ALTO, P_SEP = 96, 1408, 224, 64


def figura_instalar(idioma):
    s, y = '', 72
    pasos = PASOS[idioma]
    for i, ((titulo, detalle), icono) in enumerate(zip(pasos, (i_descarga, i_marcar, i_sesion))):
        s += f'<path d="{chaflan(P_X, y, P_W, P_ALTO, 34)}" fill="{SUP}" stroke="{TINTA}" stroke-width="5" stroke-linejoin="miter"/>\n'
        s += f'<path d="M{P_X} {y}h152v{P_ALTO - 34}l-34 34h-118z" fill="{TINTA}" stroke="{TINTA}" stroke-width="5" stroke-linejoin="miter"/>\n'
        s += f'<text x="{P_X + 76}" y="{y + P_ALTO / 2 + 46}" text-anchor="middle" font-family="{TITULOS}" font-size="128" font-weight="800" fill="#fff" stroke="none">{i + 1}</text>\n'
        s += f'<g transform="translate({P_X + 272} {y + P_ALTO / 2}) scale(1.15)">{icono()}</g>\n'
        tx = P_X + 400
        s += texto(tx, y + 104, titulo, 72, TINTA, TITULOS, 800, P_X + P_W - 48 - tx)
        s += texto(tx, y + 166, detalle, 36, TINTA2, MONO, 500, P_X + P_W - 48 - tx)
        if i < len(pasos) - 1:  # ángulo celeste hacia el paso siguiente
            cx, cy = P_X + 76, y + P_ALTO + P_SEP / 2
            s += f'<path d="M{cx - 22} {cy - 11}L{cx} {cy + 11}L{cx + 22} {cy - 11}" fill="none" stroke="{CEL}" stroke-width="8"/>\n'
        y += P_ALTO + P_SEP
    return y - P_SEP + 72, s


FIGURAS = {
    'datos': (figura_datos, 'Lo que enseña Galivelop Terminal, agrupado como en el mod.'),
    'instalar': (figura_instalar, 'Instalar Galivelop Terminal con el Instalador, en tres pasos.'),
}

if __name__ == '__main__':
    carpeta = sys.argv[1] if len(sys.argv) > 1 else 'scripts/diagramas'
    for nombre, (figura, nota) in FIGURAS.items():
        hechas = {idioma: figura(idioma) for idioma in IDIOMAS}
        altos = {alto for alto, _ in hechas.values()}
        assert len(altos) == 1, f'{nombre}: las tres versiones no miden lo mismo ({altos})'
        for idioma, (alto, cuerpo) in hechas.items():
            sufijo = '' if idioma == 'es' else f'-{idioma}'
            ruta = f'{carpeta}/diario-terminal-{nombre}{sufijo}.svg'
            with open(ruta, 'w', encoding='utf-8') as f:
                f.write(hoja(alto, cuerpo, f'{nota} Idioma: {idioma}.', idioma))
            print(f'{ruta} 1600×{alto}')
