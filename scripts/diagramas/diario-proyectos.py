# Dibuja las figuras de la entrada del diario «Ningún proyecto nace solo» (docs/tasks/entrada-proyectos-conectados.md):
#   diario-proyectos.svg (portada), diario-proyectos-ida-vuelta.svg, diario-proyectos-cinco-nombres.svg y
#   diario-proyectos-banco.svg, en scripts/diagramas/.
# Uso: python3 scripts/diagramas/diario-proyectos.py [carpeta]   (por defecto, scripts/diagramas)
# y luego: node scripts/diagramas-webp.mjs diario-proyectos diario-proyectos-ida-vuelta diario-proyectos-cinco-nombres diario-proyectos-banco
# Estilo de public/marca/diario-turnos.webp: papel con retícula de 48 px, tarjetas con chaflán, tinta y celeste.
# Sin ninguna palabra dentro (se usan en es, gl y en): cada proyecto es un pictograma.
# Clave: flecha continua = funciona hoy; flecha de puntos = plan.
import math, sys

PAPEL, RET, SUP, TINTA, CEL, HONDO, ALGA, FIL = '#fbfcfd', '#eef3f6', '#ffffff', '#13212b', '#1aa6df', '#0072a8', '#5d7a6a', '#b9cbd6'


def hoja(h, cuerpo, nota):
    return f'''<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="{h}" viewBox="0 0 1600 {h}">
<!-- {nota} Lo dibuja scripts/diagramas/diario-proyectos.py: no se edita a mano. -->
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


def tarjeta(cx, cy, lado, icono=None, escala=None, fill=SUP):
    c = round(lado * 0.15)
    s = f'<path d="{chaflan(cx - lado / 2, cy - lado / 2, lado, lado, c)}" fill="{fill}" stroke="{TINTA}" stroke-width="5" stroke-linejoin="miter"/>\n'
    if icono:
        e = escala if escala else lado / 200
        s += f'<g transform="translate({cx} {cy}) scale({e:.3f})">{icono()}</g>\n'
    return s


def flecha(puntos, puntos_sueltos=False, cabeza=True, t=22):
    """Flecha por los puntos dados. Continua (funciona hoy) o de puntos (plan); la cabeza es un ángulo abierto."""
    (x0, y0), (x1, y1) = puntos[-2], puntos[-1]
    largo = math.hypot(x1 - x0, y1 - y0)
    ux, uy = (x1 - x0) / largo, (y1 - y0) / largo
    fin = (x1 - ux * 5, y1 - uy * 5) if cabeza else (x1, y1)
    d = 'M' + 'L'.join(f'{x:.1f} {y:.1f}' for x, y in puntos[:-1] + [fin])
    trazo = ' stroke-dasharray="0 24"' if puntos_sueltos else ''
    s = f'<path d="{d}" fill="none" stroke="{CEL}" stroke-width="8"{trazo}/>\n'
    if cabeza:
        a = (x1 - ux * t - uy * t, y1 - uy * t + ux * t)
        b = (x1 - ux * t + uy * t, y1 - uy * t - ux * t)
        s += f'<path d="M{a[0]:.1f} {a[1]:.1f}L{x1:.1f} {y1:.1f}L{b[0]:.1f} {b[1]:.1f}" fill="none" stroke="{CEL}" stroke-width="8"/>\n'
    return s


# --- Pictogramas: centrados en (0,0), dentro de ±62 ---

def p_imagen():  # imágenes: marco con montaña
    return (f'<path d="{chaflan(-60, -52, 120, 104, 18)}" fill="{CEL}" stroke="{TINTA}" stroke-width="5" stroke-linejoin="miter"/>'
            f'<path d="M-46 36L-14 -8L8 20L24 2L46 36" fill="none" stroke="#fff" stroke-width="6"/>'
            f'<circle cx="26" cy="-26" r="8" fill="#fff"/>')


def p_voz():  # voz: onda
    barras = [(-50, 6), (-30, 28), (-10, 56), (10, 40), (30, 18), (50, 8)]
    return ''.join(f'<path d="M{x} {-a}V{a}" stroke="{TINTA}" stroke-width="7" stroke-linecap="butt"/>' for x, a in barras)


def p_runtime():  # Runtime: engranaje
    n, r1, r2 = 8, 40, 58
    pts = []
    for i in range(n):
        a = 2 * math.pi * i / n
        for da, r in ((-0.26, r1), (-0.16, r2), (0.16, r2), (0.26, r1)):
            pts.append(f'{r * math.cos(a + da):.1f} {r * math.sin(a + da):.1f}')
    return (f'<path d="M{"L".join(pts)}Z" fill="{SUP}" stroke="{TINTA}" stroke-width="6" stroke-linejoin="miter"/>'
            f'<circle r="16" fill="{CEL}" stroke="{TINTA}" stroke-width="5"/>')


def p_atlas():  # Model Atlas: fichas de un catálogo, una detrás de otra
    def ficha(x, y, px, fill):
        return (f'<path d="M{x} {y - 14}H{x + px}V{y - 28}H{x + px + 34}V{y - 14}H{x + 96}V{y + 62}H{x}Z" '
                f'fill="{fill}" stroke="{TINTA}" stroke-width="5" stroke-linejoin="miter"/>')
    return (ficha(-36, -14, 54, SUP) + ficha(-48, 0, 30, SUP) + ficha(-60, 14, 6, SUP)
            + f'<path d="M-46 28h26v26h-26z" fill="{CEL}"/>'
            + f'<path d="M-8 32H22M-8 50H10" stroke="{TINTA}" stroke-width="6" stroke-linecap="butt"/>')


def p_forge():  # Forge: yunque, con chispas
    return (f'<path d="M-64 -22H52V2H26L16 22L40 36V52H-40V36L-16 22L-24 2H-34Z" fill="{TINTA}" stroke="{TINTA}" stroke-width="4" stroke-linejoin="miter"/>'
            f'<path d="M-6 -40V-58M18 -42L30 -56M-30 -42L-42 -56" stroke="{CEL}" stroke-width="7"/>')


def p_worlds():  # Worlds: globo
    return (f'<circle r="54" fill="{SUP}" stroke="{TINTA}" stroke-width="6"/>'
            f'<ellipse rx="23" ry="54" fill="none" stroke="{TINTA}" stroke-width="5"/>'
            f'<path d="M-54 0H54" stroke="{CEL}" stroke-width="7" stroke-linecap="butt"/>'
            f'<path d="M-46 -28H46M-46 28H46" stroke="{TINTA}" stroke-width="5" stroke-linecap="butt"/>')


def p_tarkor():  # Tarkor: dado
    pips = ''.join(f'<circle cx="{x}" cy="{y}" r="9" fill="{CEL if (x, y) == (0, 0) else TINTA}"/>' for x, y in [(-28, -28), (28, -28), (0, 0), (-28, 28), (28, 28)])
    return f'<path d="{chaflan(-56, -56, 112, 112, 20)}" fill="{SUP}" stroke="{TINTA}" stroke-width="6" stroke-linejoin="miter"/>' + pips


def p_datos():  # datos: pila de hojas
    def hoja_(x, y):
        return f'<path d="{chaflan(x, y, 84, 100, 16)}" fill="{SUP}" stroke="{TINTA}" stroke-width="5" stroke-linejoin="miter"/>'
    return (hoja_(-26, -62) + hoja_(-42, -50) + hoja_(-58, -38)
            + ''.join(f'<path d="M-44 {y}H{x}" stroke="{c}" stroke-width="6" stroke-linecap="butt"/>' for y, x, c in [(-14, 0, TINTA), (6, 12, CEL), (26, 12, TINTA), (46, -10, TINTA)]))


def p_copia():  # la copia: dos hojas iguales
    return (f'<path d="{chaflan(-14, -50, 60, 76, 14)}" fill="{SUP}" stroke="{TINTA}" stroke-width="7" stroke-linejoin="miter"/>'
            f'<path d="{chaflan(-46, -26, 60, 76, 14)}" fill="{CEL}" stroke="{TINTA}" stroke-width="7" stroke-linejoin="miter"/>')


def p_turno():  # el turno de la máquina: un candado
    return (f'<path d="M-24 -6V-26A24 24 0 0 1 24 -26V-6" fill="none" stroke="{TINTA}" stroke-width="9" stroke-linecap="butt"/>'
            f'<path d="M-40 -6H40V50H-40Z" fill="{TINTA}" stroke="{TINTA}" stroke-width="6" stroke-linejoin="miter"/>'
            f'<circle cx="0" cy="22" r="10" fill="{CEL}"/>')


def cinta(x, y, w, h):  # el flujo: una cinta bajo todos, con su sentido de avance
    s = f'<path d="{chaflan(x, y, w, h, 24)}" fill="{TINTA}" stroke="{TINTA}" stroke-width="5" stroke-linejoin="miter"/>\n'
    paso, m, k = 64, h / 2, h / 4
    n = int((w - 120) // paso)
    x0 = x + (w - (n - 1) * paso) / 2
    for i in range(n):
        cx = x0 + i * paso
        s += f'<path d="M{cx - k / 2:.1f} {y + m - k}L{cx + k / 2:.1f} {y + m}L{cx - k / 2:.1f} {y + m + k}" fill="none" stroke="{CEL}" stroke-width="7"/>\n'
    return s


# --- Figuras ---

def portada():
    L, g = 180, 14          # lado de la tarjeta y aire entre tarjeta y flecha
    r = L / 2 + g
    img, voz, run, atl, frg, wld, tak = (170, 150), (170, 550), (480, 350), (800, 350), (1120, 150), (1120, 550), (1430, 350)
    s = ''
    # voz → Runtime: lo único que funciona hoy
    s += flecha([(voz[0] + r, voz[1] - 30), (run[0], voz[1] - 30), (run[0], run[1] + r)])
    # imágenes → Runtime (plan)
    s += flecha([(img[0] + r, img[1] + 30), (run[0], img[1] + 30), (run[0], run[1] - r)], True)
    # todos → Model Atlas (plan)
    s += flecha([(img[0] + r, img[1] - 30), (atl[0] - 44, img[1] - 30), (atl[0] - 44, atl[1] - r)], True)
    s += flecha([(voz[0] + r, voz[1] + 30), (atl[0] - 44, voz[1] + 30), (atl[0] - 44, atl[1] + r)], True)
    s += flecha([(run[0] + r, run[1]), (atl[0] - r, atl[1])], True)
    s += flecha([(frg[0] - r, frg[1]), (atl[0] + 44, frg[1]), (atl[0] + 44, atl[1] - r)], True)
    s += flecha([(wld[0] - r, wld[1]), (atl[0] + 44, wld[1]), (atl[0] + 44, atl[1] + r)], True)
    s += flecha([(tak[0] - r, tak[1]), (atl[0] + r, atl[1])], True)
    # Tarkor → Forge y Tarkor → Worlds (plan)
    s += flecha([(tak[0], tak[1] - r), (tak[0], frg[1]), (frg[0] + r, frg[1])])
    s += flecha([(tak[0], tak[1] + r), (tak[0], wld[1]), (wld[0] + r, wld[1])], True)
    for c, p in ((img, p_imagen), (voz, p_voz), (run, p_runtime), (atl, p_atlas), (frg, p_forge), (wld, p_worlds), (tak, p_tarkor)):
        s += tarjeta(*c, L, p)
    s += cinta(80, 736, 1440, 88)
    return hoja(900, s, 'Portada: los siete proyectos y el flujo como cinta bajo todos. Son continuas voz → Runtime y Tarkor → Forge.')


def ida_vuelta():
    L, g = 220, 14
    r = L / 2 + g
    img, voz, run = (250, 180), (1350, 180), (800, 480)
    m = 96                  # lado de las tarjetas pequeñas que van sobre las flechas
    cop, tur = (660, 130), (940, 240)
    s = ''
    # imágenes → voz: la copia (hecha)
    s += flecha([(img[0] + r, cop[1]), (cop[0] - m / 2 - g, cop[1])], cabeza=False)
    s += flecha([(cop[0] + m / 2 + g, cop[1]), (voz[0] - r, cop[1])])
    # voz → imágenes: el turno (plan)
    s += flecha([(voz[0] - r, tur[1]), (tur[0] + m / 2 + g + 4, tur[1])], True, cabeza=False)
    s += flecha([(tur[0] - m / 2 - g - 6, tur[1]), (img[0] + r, tur[1])], True)
    # Runtime debajo: voz ya corre sobre él; imágenes, todavía no
    s += flecha([(voz[0], voz[1] + r), (voz[0], run[1]), (run[0] + 100 + g, run[1])])
    s += flecha([(img[0], img[1] + r), (img[0], run[1]), (run[0] - 100 - g, run[1])], True)
    s += tarjeta(*img, L, p_imagen) + tarjeta(*voz, L, p_voz) + tarjeta(*run, 200, p_runtime)
    s += tarjeta(*cop, m, p_copia, 0.62) + tarjeta(*tur, m, p_turno, 0.62)
    return hoja(640, s, 'De ida y vuelta: imágenes → voz (la copia, continua), voz → imágenes (el turno, de puntos) y Runtime debajo.')


def cinco_nombres():
    s = ''
    cat = (1280, 320)
    ys = [80, 200, 320, 440, 560]
    x, w, h = 150, 230, 84
    dato = lambda cx, cy, c: f'<path d="{chaflan(cx - 15, cy - 15, 30, 30, 9)}" fill="{c}"/>'
    lleg = [cat[1] + (i - 2) * 58 for i in range(5)]
    for i, y in enumerate(ys):
        s += flecha([(x + w + 22, y), (cat[0] - 150 - 14, lleg[i])], True, t=15)
    t, b = lambda y: y - h / 2, lambda y: y + h / 2
    borde = f'stroke="{TINTA}" stroke-width="5" stroke-linejoin="miter"'
    # Cinco etiquetas, cada una con otra forma y otro color, y el mismo dato dentro
    y = ys[0]  # 1: etiqueta de punta, celeste
    s += f'<path d="M{x} {t(y)}H{x + w - 44}L{x + w} {y}L{x + w - 44} {b(y)}H{x}Z" fill="{CEL}" {borde}/>' + dato(x + 60, y, TINTA) + '\n'
    y = ys[1]  # 2: redondeada, tinta
    s += f'<rect x="{x}" y="{t(y)}" width="{w}" height="{h}" rx="42" fill="{TINTA}" {borde}/>' + dato(x + 60, y, '#fff') + '\n'
    y = ys[2]  # 3: chaflán, blanca
    s += f'<path d="{chaflan(x, t(y), w, h, 22)}" fill="{SUP}" {borde}/>' + dato(x + 60, y, TINTA) + '\n'
    y = ys[3]  # 4: hexágono, alga
    s += f'<path d="M{x + 34} {t(y)}H{x + w - 34}L{x + w} {y}L{x + w - 34} {b(y)}H{x + 34}L{x} {y}Z" fill="{ALGA}" {borde}/>' + dato(x + 72, y, '#fff') + '\n'
    y = ys[4]  # 5: tique con muescas, celeste hondo
    s += (f'<path d="M{x} {t(y)}H{x + w}V{y - 14}A14 14 0 0 0 {x + w} {y + 14}V{b(y)}H{x}V{y + 14}A14 14 0 0 0 {x} {y - 14}Z" fill="{HONDO}" {borde}/>'
          + dato(x + 60, y, '#fff') + '\n')
    s += tarjeta(*cat, 300, p_atlas, 1.7)
    return hoja(640, s, 'Un dato, cinco nombres: cinco etiquetas distintas con el mismo dato convergen (plan) en un catálogo.')


def banco():
    g = 14
    tak, frg, dat, wld = (250, 320), (780, 170), (1310, 170), (1045, 480)
    s = ''
    # Tarkor → Forge → datos: funciona hoy
    s += flecha([(tak[0] + 120 + g, tak[1] - 50), (520, tak[1] - 50), (520, frg[1]), (frg[0] - 100 - g, frg[1])])
    s += flecha([(frg[0] + 100 + g, frg[1]), (dat[0] - 100 - g, dat[1])])
    # Tarkor → Worlds: plan
    s += flecha([(tak[0] + 120 + g + 2, tak[1] + 50), (520, tak[1] + 50), (520, wld[1]), (wld[0] - 100 - g, wld[1])], True)
    s += tarjeta(*tak, 240, p_tarkor) + tarjeta(*frg, 200, p_forge) + tarjeta(*dat, 200, p_datos) + tarjeta(*wld, 200, p_worlds)
    return hoja(640, s, 'Tarkor como banco de pruebas: Tarkor → Forge → datos (continua) y Tarkor → Worlds (de puntos).')


if __name__ == '__main__':
    carpeta = sys.argv[1] if len(sys.argv) > 1 else 'scripts/diagramas'
    for nombre, f in (('diario-proyectos', portada), ('diario-proyectos-ida-vuelta', ida_vuelta),
                      ('diario-proyectos-cinco-nombres', cinco_nombres), ('diario-proyectos-banco', banco)):
        with open(f'{carpeta}/{nombre}.svg', 'w', encoding='utf-8') as fh:
            fh.write(f())
        print(f'{carpeta}/{nombre}.svg')
