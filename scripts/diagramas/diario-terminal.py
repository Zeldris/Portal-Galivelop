# Dibuja las figuras de la entrada del diario «Menos IDE, más terminal» (Galivelop Terminal):
#   diario-terminal-memoria.svg y diario-terminal-panel.svg, en scripts/diagramas/.
# Uso: python3 scripts/diagramas/diario-terminal.py [carpeta]   (por defecto, scripts/diagramas)
# y luego: node scripts/diagramas-webp.mjs diario-terminal-memoria diario-terminal-panel
# Estilo de scripts/diagramas/diario-proyectos.py: papel con retícula de 48 px, tarjetas con chaflán, tinta y celeste.
# Sin ninguna palabra ni número dentro (se usan en es, gl y en): solo formas e iconos.
# Clave: el bloque celeste con la red es el modelo de IA local; el contenedor con patillas, la memoria del equipo.
import sys

PAPEL, RET, SUP, TINTA, CEL, FIL = '#fbfcfd', '#eef3f6', '#ffffff', '#13212b', '#1aa6df', '#b9cbd6'
# Tema oscuro de docs/marca.md (papel, superficie, filete, tinta y tinta-2), para la ventana de la terminal
NOCHE, SUP_O, FIL_O, TXT, TXT2 = '#0d171e', '#16242e', '#2b3d49', '#e6eef3', '#9fb2bf'
# Estados: docs/marca.md no fija los cuatro; verde (acento de Worlds), celeste, ámbar (Runtime) y magenta (--peligro oscuro)
VERDE, AMBAR, MAGENTA = '#5aa832', '#e3a008', '#f27ab0'


def hoja(h, cuerpo, nota):
    return f'''<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="{h}" viewBox="0 0 1600 {h}">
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


def barra(x, y, w, color, h=12):
    """Una línea de texto esquemática: barra centrada en y."""
    return f'<rect x="{x}" y="{y - h / 2}" width="{w}" height="{h}" fill="{color}"/>'


# --- Figura 1: la memoria ---

def ide(x, y, w, h):
    """Ventana de editor esquemática: pestañas, árbol de archivos, líneas de código y barra de estado."""
    s = f'<path d="{chaflan(x, y, w, h, 16)}" fill="{SUP}" stroke="{TINTA}" stroke-width="5" stroke-linejoin="miter"/>'
    lat = min(86, round(w * 0.26))                                   # ancho del árbol de archivos
    s += f'<path d="M{x} {y + 30}H{x + w}M{x + lat} {y + 30}V{y + h - 20}" fill="none" stroke="{TINTA}" stroke-width="4" stroke-linecap="butt"/>'
    s += f'<path d="M{x} {y + h - 20}H{x + w}V{y + h}H{x + 16}L{x} {y + h - 16}Z" fill="{TINTA}"/>'   # barra de estado, con el chaflán
    for i, c in enumerate((TINTA, FIL, FIL)):                        # pestañas
        if lat + 14 + i * 62 + 50 < w - 24:
            s += f'<rect x="{x + lat + 14 + i * 62}" y="{y + 10}" width="50" height="12" fill="{c}"/>'
    s += f'<rect x="{x + 12}" y="{y + 10}" width="{lat - 26}" height="12" fill="{TINTA}"/>'
    yy, i = y + 50, 0
    while yy < y + h - 34:                                           # árbol: líneas con sangría; código: líneas desiguales
        sang = (0, 12, 12, 24, 12, 0, 12)[i % 7]
        s += barra(x + 14 + sang, yy, lat - 30 - sang, FIL, 8)
        ancho = (0.78, 0.5, 0.64, 0.3, 0.7, 0.44, 0.58)[i % 7] * (w - lat - 40)
        s += barra(x + lat + 16 + (0, 16, 16, 32, 16, 0, 16)[i % 7], yy, round(ancho), TINTA if i % 3 else FIL, 8)
        yy, i = yy + 20, i + 1
    return s + '\n'


def terminal(x, y, w, h):
    """Ventana de terminal: fondo de tinta y el indicador «>_» dibujado."""
    cx, cy = x + 34, y + h / 2 + 8
    return (f'<path d="{chaflan(x, y, w, h, 16)}" fill="{TINTA}" stroke="{TINTA}" stroke-width="5" stroke-linejoin="miter"/>'
            f'<path d="M{x + 2} {y + 28}H{x + w - 2}" stroke="{SUP}" stroke-width="3" stroke-linecap="butt"/>'
            f'<path d="M{cx - 12} {cy - 16}L{cx + 6} {cy}L{cx - 12} {cy + 16}" fill="none" stroke="{SUP}" stroke-width="7"/>'
            f'<path d="M{cx + 22} {cy + 16}H{cx + 54}" stroke="{CEL}" stroke-width="7" stroke-linecap="butt"/>\n')


def modelo(x, y, lado):
    """El modelo local: bloque celeste con una red neuronal sencilla (2-3-2)."""
    e = lado / 100
    capas = [(-28, (-18, 18)), (0, (-30, 0, 30)), (28, (-18, 18))]
    s = f'<path d="{chaflan(x, y, lado, lado, round(lado * 0.15))}" fill="{CEL}" stroke="{TINTA}" stroke-width="5" stroke-linejoin="miter"/>'
    s += f'<g transform="translate({x + lado / 2} {y + lado / 2}) scale({e:.3f})">'
    for (xa, ya), (xb, yb) in zip(capas, capas[1:]):
        s += ''.join(f'<path d="M{xa} {a}L{xb} {b}" stroke="{TINTA}" stroke-width="{max(2.2, 4 / e):.1f}"/>' for a in ya for b in yb)
    s += ''.join(f'<circle cx="{cx}" cy="{cy}" r="8" fill="{SUP}" stroke="{TINTA}" stroke-width="{max(2.6, 5 / e):.1f}"/>' for cx, ys in capas for cy in ys)
    return s + '</g>\n'


def equipo(x, y, w, h):
    """La memoria del equipo: contenedor con chaflán y patillas debajo, como un módulo de memoria."""
    s = ''.join(f'<path d="M{px} {y + h}V{y + h + 30}" stroke="{TINTA}" stroke-width="8" stroke-linecap="butt"/>' for px in range(x + 56, x + w - 20, 48))
    return s + f'<path d="{chaflan(x, y, w, h, 40)}" fill="{SUP}" stroke="{TINTA}" stroke-width="6" stroke-linejoin="miter"/>\n'


def memoria():
    y, w, h, m = 84, 640, 440, 24
    s = ''
    # Izquierda: tres editores lo llenan casi todo; el modelo, apretado en la esquina
    x = 64
    s += equipo(x, y, w, h)
    s += ide(x + m, y + m, 290, 196) + ide(x + m + 302, y + m, 290, 196)
    s += ide(x + m + 40, y + m + 208, 444, 184)
    s += modelo(x + w - m - 96, y + h - m - 96, 96)
    # El paso de una escena a la otra
    s += f'<path d="M736 304H858" fill="none" stroke="{CEL}" stroke-width="8"/><path d="M842 282L864 304L842 326" fill="none" stroke="{CEL}" stroke-width="8"/>\n'
    # Derecha: tres terminales estrechas, el modelo en grande y hueco libre
    x = 896
    s += equipo(x, y, w, h)
    for i in range(3):
        s += terminal(x + m, y + m + i * 136, 168, 120)
    s += modelo(x + m + 200, y + m, 300)
    return hoja(640, s, 'La memoria del equipo: tres editores dejan al modelo local en una esquina; tres terminales le dejan sitio.')


# --- Figura 2: el panel ---

def i_hecho(c):
    return f'<path d="M-16 1L-5 12L16 -11" fill="none" stroke="{c}" stroke-width="7"/>'


def i_marcha(c):
    return f'<circle r="13" fill="{c}"/>'


def i_espera(c):
    return f'<circle r="14" fill="none" stroke="{c}" stroke-width="6" stroke-dasharray="0 11"/>'


def i_fallo(c):
    return f'<path d="M-13 -13L13 13M13 -13L-13 13" fill="none" stroke="{c}" stroke-width="7"/>'


def i_flecha(c):
    return f'<path d="M-17 0H15M3 -13L16 0L3 13" fill="none" stroke="{c}" stroke-width="6"/>'


def i_pregunta(c):
    return f'<path d="M-10 -8A10 10 0 1 1 0 2V7" fill="none" stroke="{c}" stroke-width="6"/><circle cy="17" r="4" fill="{c}"/>'


def i_reloj(c):
    return f'<circle r="16" fill="none" stroke="{c}" stroke-width="5"/><path d="M0 -9V0L7 5" fill="none" stroke="{c}" stroke-width="5"/>'


def i_carpeta(c):
    return f'<path d="M-18 -13H-6L-1 -7H18V13H-18Z" fill="none" stroke="{c}" stroke-width="5" stroke-linejoin="miter"/>'


def i_rama(c):
    return (f'<path d="M-8 -8V8M10 -2Q10 6 -8 8" fill="none" stroke="{c}" stroke-width="5"/>'
            + ''.join(f'<circle cx="{x}" cy="{y}" r="5" fill="{NOCHE}" stroke="{c}" stroke-width="5"/>' for x, y in ((-8, -13), (-8, 13), (10, -7))))


def i_chip(c):
    patas = ''.join(f'M{d} -18V-11M{d} 11V18M-18 {d}H-11M11 {d}H18' for d in (-5, 5))
    return (f'<path d="{patas}" fill="none" stroke="{c}" stroke-width="4" stroke-linecap="butt"/>'
            f'<rect x="-11" y="-11" width="22" height="22" fill="none" stroke="{c}" stroke-width="5"/><rect x="-4" y="-4" width="8" height="8" fill="{c}"/>')


def icono(f, x, y, color, e=1.3):
    return f'<g transform="translate({x} {y}) scale({e})">{f(color)}</g>'


def panel():
    x0, y0, w, h = 80, 56, 1440, 788
    s = f'<path d="{chaflan(x0, y0, w, h, 44)}" fill="{NOCHE}" stroke="{TINTA}" stroke-width="6" stroke-linejoin="miter"/>\n'
    # Cabecera de la ventana: tres botones cuadrados y la pestaña con la marca (un chaflán celeste)
    s += f'<path d="M{x0 + 3} {y0 + 62}H{x0 + w - 3}" stroke="{FIL_O}" stroke-width="3" stroke-linecap="butt"/>'
    s += ''.join(f'<rect x="{x0 + 40 + i * 34}" y="{y0 + 22}" width="18" height="18" fill="{FIL_O}"/>' for i in range(3))
    s += f'<path d="{chaflan(x0 + 170, y0 + 18, 26, 26, 8)}" fill="{CEL}"/>' + barra(x0 + 210, y0 + 31, 150, TXT2) + '\n'
    # Conversación: una petición y su respuesta, en barras
    s += f'<path d="M134 154L148 166L134 178" fill="none" stroke="{CEL}" stroke-width="6"/>' + barra(172, 166, 520, TXT, 14)
    s += barra(172, 206, 900, TXT2) + barra(172, 238, 720, TXT2) + barra(172, 270, 420, TXT2) + '\n'
    # Tabla del trabajo en segundo plano: cuatro filas, cada una con su estado
    tx, ty, tw, fila = 128, 316, 760, 90
    s += f'<rect x="{tx}" y="{ty}" width="{tw}" height="{fila * 4}" fill="{SUP_O}" stroke="{FIL_O}" stroke-width="3"/>'
    filas = [(i_hecho, VERDE, 250, 1), (i_marcha, CEL, 310, 0.55), (i_espera, AMBAR, 210, 0), (i_fallo, MAGENTA, 280, 0.3)]
    for i, (f, c, ancho, hecho) in enumerate(filas):
        cy = ty + fila * i + fila / 2
        if i:
            s += f'<path d="M{tx} {ty + fila * i}H{tx + tw}" stroke="{FIL_O}" stroke-width="3" stroke-linecap="butt"/>'
        s += icono(f, tx + 54, cy, c) + barra(tx + 110, cy, ancho, TXT, 14) + barra(tx + 450, cy, 100, TXT2)
        s += f'<rect x="{tx + 590}" y="{cy - 8}" width="130" height="16" fill="{FIL_O}"/>'       # avance de la fila
        if hecho:
            s += f'<rect x="{tx + 590}" y="{cy - 8}" width="{130 * hecho:.0f}" height="16" fill="{c}"/>'
        s += '\n'
    # Bloque de flujo: siguiente paso, pregunta abierta y la sesión espera
    fx, fw, alto = 932, 540, 120
    s += f'<rect x="{fx}" y="{ty}" width="{fw}" height="{alto * 3}" fill="{SUP_O}" stroke="{FIL_O}" stroke-width="3"/>'
    s += f'<rect x="{fx}" y="{ty}" width="10" height="{alto}" fill="{CEL}"/>'
    for i, (f, c, a, b) in enumerate([(i_flecha, CEL, 330, 220), (i_pregunta, AMBAR, 280, 340), (i_reloj, TXT, 300, 160)]):
        cy = ty + alto * i + alto / 2
        if i:
            s += f'<path d="M{fx} {ty + alto * i}H{fx + fw}" stroke="{FIL_O}" stroke-width="3" stroke-linecap="butt"/>'
        s += f'<path d="{chaflan(fx + 36, cy - 34, 68, 68, 14)}" fill="{NOCHE}" stroke="{c}" stroke-width="4" stroke-linejoin="miter"/>'
        s += icono(f, fx + 70, cy, c, 1.2) + barra(fx + 136, cy - 16, a, TXT, 14) + barra(fx + 136, cy + 16, b, TXT2) + '\n'
    # Línea de estado: carpeta, rama, modelo y el contexto a medio llenar
    ly = 772
    s += f'<path d="M{x0 + 3} 716H{x0 + w - 3}" stroke="{FIL_O}" stroke-width="3" stroke-linecap="butt"/>'
    for f, x, ancho, c in ((i_carpeta, 160, 170, TXT), (i_rama, 440, 150, VERDE), (i_chip, 700, 130, CEL)):
        s += icono(f, x, ly, c, 1.25) + barra(x + 42, ly, ancho, TXT2, 14)
    s += f'<rect x="1040" y="{ly - 14}" width="420" height="28" fill="none" stroke="{TXT2}" stroke-width="4"/>'
    s += f'<rect x="1048" y="{ly - 6}" width="190" height="12" fill="{CEL}"/>\n'
    return hoja(900, s, 'El panel en la terminal: conversación, tabla del trabajo en segundo plano, bloque de flujo y línea de estado.')


if __name__ == '__main__':
    carpeta = sys.argv[1] if len(sys.argv) > 1 else 'scripts/diagramas'
    for nombre, f in (('diario-terminal-memoria', memoria), ('diario-terminal-panel', panel)):
        with open(f'{carpeta}/{nombre}.svg', 'w', encoding='utf-8') as fh:
            fh.write(f())
        print(f'{carpeta}/{nombre}.svg')
