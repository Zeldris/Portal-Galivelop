#!/usr/bin/env python3
"""Genera los monogramas de los proyectos: public/marca/monogramas/<slug>.svg y su hoja de contacto.

Misma forma que el logo (`MarcaGV`): cuadrado de 128 con chaflán de 28 arriba a la derecha, acento del proyecto de
fondo y trazo blanco redondeado. Las letras se dibujan aquí (sin fuentes). Una fila si el código es GV o GW;
si no, GV arriba y el resto debajo, más pequeño. Uso: python3 scripts/monogramas.py
"""
import math
import pathlib

RAIZ = pathlib.Path(__file__).resolve().parent.parent
SALIDA = RAIZ / "public" / "marca" / "monogramas"

# (slug, código, acento, nombre). Los acentos salen de docs/marca.md y de las fichas; los dos con `*` son provisionales.
PROYECTOS = [
    ("galivelop", "GV", "#1aa6df", "Galivelop"),
    ("galivelop-workflow", "GW", "#3D6FD9", "Galivelop Workflow"),
    ("galivelop-image-generator", "GVIG", "#7C5CD6", "Galivelop Image Generator"),
    ("galivelop-voice-generator", "GVVG", "#D9467A", "Galivelop Voice Generator"),
    ("galivelop-models", "GVMA", "#B455C8", "Galivelop Model Atlas"),
    ("galivelop-forge", "GVF", "#DC4A2C", "Galivelop Forge"),
    ("galivelop-runtime", "GVR", "#E3A008", "Galivelop Runtime"),
    ("galivelop-worlds", "GVWD", "#5AA832", "Galivelop Worlds"),
    ("galivelop-watch", "GVWH", "#E8801A", "Galivelop Watch"),
    ("galivelop-terminal", "GVT", "#6C5CE7", "Galivelop Terminal"),
    ("galivelop-artifacts", "GVA", "#B0683A", "Galivelop Artifacts"),
    ("galivelop-ade", "GVADE", "#0097AC", "Galivelop ADE"),
    ("tarkor", "GVTK", "#b8862b", "Tarkor"),
    ("toveriai", "GVAI", "#2F7A55", "toVeriAI"),
    ("galivelop-developer", "GVD", "#0E9A93", "Galivelop Developer"),
    ("galivelop-evaluator", "GVE", "#B4C424", "Galivelop Evaluator"),
    ("galivelop-client-catcher", "GVCC", "#159A5C", "Galivelop Client Catcher"),
    ("galivelop-client-center", "GVCE", "#1aa6df", "Galivelop Client Center *"),
    ("galivelop-shared-dealer", "GVSD", "#4391d7", "Galivelop Share Dealer"),
    ("galivelop-social-manage", "GVSM", "#0ca387", "GVSocial"),
]


def n(v):
    return f"{v:.1f}".rstrip("0").rstrip(".")


def glifo(c, x, y, h):
    """Devuelve (trazo, ancho) de la letra c con su esquina superior izquierda en (x, y) y alto h."""
    w = 0.78 * h
    r = h / 2
    if c == "G":
        cx, cy = x + r, y + r
        a = math.radians(-40)
        d = (f"M{n(cx + r * math.cos(a))} {n(cy + r * math.sin(a))} A{n(r)} {n(r)} 0 1 0 {n(cx + r)} {n(cy)} "
             f"H{n(cx + 0.05 * r)}")
        return d, h
    if c == "V":
        return f"M{n(x)} {n(y)} L{n(x + w / 2)} {n(y + h)} L{n(x + w)} {n(y)}", w
    if c == "W":
        w = 1.25 * h
        pts = [(0, 0), (0.25, 1), (0.5, 0.25), (0.75, 1), (1, 0)]
        return "M" + " L".join(f"{n(x + px * w)} {n(y + py * h)}" for px, py in pts), w
    if c == "T":
        return f"M{n(x)} {n(y)} H{n(x + w)} M{n(x + w / 2)} {n(y)} V{n(y + h)}", w
    if c == "A":
        return (f"M{n(x)} {n(y + h)} L{n(x + w / 2)} {n(y)} L{n(x + w)} {n(y + h)} "
                f"M{n(x + 0.2 * w)} {n(y + 0.68 * h)} H{n(x + 0.8 * w)}"), w
    if c == "D":
        return (f"M{n(x)} {n(y)} H{n(x + 0.4 * w)} A{n(0.6 * w)} {n(r)} 0 0 1 {n(x + 0.4 * w)} {n(y + h)} "
                f"H{n(x)} Z"), w
    if c == "E":
        return (f"M{n(x + w)} {n(y)} H{n(x)} V{n(y + h)} H{n(x + w)} M{n(x)} {n(y + r)} H{n(x + 0.8 * w)}"), w
    if c == "F":
        return f"M{n(x + w)} {n(y)} H{n(x)} V{n(y + h)} M{n(x)} {n(y + r)} H{n(x + 0.8 * w)}", w
    if c == "R":
        return (f"M{n(x)} {n(y + h)} V{n(y)} H{n(x + 0.45 * w)} A{n(0.55 * w)} {n(0.25 * h)} 0 0 1 "
                f"{n(x + 0.45 * w)} {n(y + 0.5 * h)} H{n(x)} M{n(x + 0.45 * w)} {n(y + 0.5 * h)} "
                f"L{n(x + w)} {n(y + h)}"), w
    if c == "I":
        return f"M{n(x)} {n(y)} V{n(y + h)}", 0
    if c == "M":
        return (f"M{n(x)} {n(y + h)} V{n(y)} L{n(x + w / 2)} {n(y + 0.62 * h)} L{n(x + w)} {n(y)} "
                f"V{n(y + h)}"), w
    if c == "K":
        return (f"M{n(x)} {n(y)} V{n(y + h)} M{n(x + w)} {n(y)} L{n(x)} {n(y + 0.62 * h)} "
                f"M{n(x + 0.28 * w)} {n(y + 0.42 * h)} L{n(x + w)} {n(y + h)}"), w
    if c == "C":
        cx, cy = x + w / 2, y + r
        a = math.radians(45)
        return (f"M{n(cx + w / 2 * math.cos(a))} {n(cy - r * math.sin(a))} A{n(w / 2)} {n(r)} 0 1 0 "
                f"{n(cx + w / 2 * math.cos(a))} {n(cy + r * math.sin(a))}"), w
    if c == "S":
        p = lambda px, py: f"{n(x + px * w)} {n(y + py * h)}"
        return (f"M{p(0.95, 0.2)} C{p(0.8, 0)} {p(0.05, 0)} {p(0.05, 0.27)} C{p(0.05, 0.5)} {p(0.95, 0.5)} "
                f"{p(0.95, 0.73)} C{p(0.95, 1)} {p(0.2, 1)} {p(0.05, 0.8)}"), w
    if c == "H":
        return (f"M{n(x)} {n(y)} V{n(y + h)} M{n(x + w)} {n(y)} V{n(y + h)} M{n(x)} {n(y + r)} H{n(x + w)}"), w
    raise ValueError(f"sin glifo para {c}")


def fila(letras, y, h):
    """Trazos de una fila centrada en x = 64 (el chaflán queda a la derecha, no a plomo con el centro)."""
    sep = 0.3 * h
    anchos = [glifo(c, 0, 0, h)[1] for c in letras]
    total = sum(anchos) + sep * (len(letras) - 1)
    x = 64 - total / 2
    trazos = []
    for c, a in zip(letras, anchos):
        trazos.append(glifo(c, x, y, h)[0])
        x += a + sep
    return trazos


def svg(codigo, acento, nombre):
    if len(codigo) == 2:
        trazos, grosor = fila(codigo, 44 if codigo == 'GW' else 40, 40 if codigo == 'GW' else 48), 12
    else:
        trazos, grosor = fila(codigo[:2], 24, 34) + fila(codigo[2:], 72, 28), 9
    cuerpo = "\n    ".join(f'<path d="{t}"/>' for t in trazos)
    return (
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128" width="512" height="512" role="img" '
        f'aria-label="Monograma {codigo} de {nombre}">\n'
        f'  <path d="M0 0H100L128 28V128H0Z" fill="{acento}"/>\n'
        f'  <g fill="none" stroke="#fff" stroke-width="{grosor}" stroke-linecap="round" stroke-linejoin="round">\n'
        f"    {cuerpo}\n  </g>\n</svg>\n"
    )


def hoja():
    celda, cols = 150, 5
    filas = math.ceil(len(PROYECTOS) / cols)
    partes = [f'<svg xmlns="http://www.w3.org/2000/svg" width="{cols * celda}" height="{filas * (celda + 20)}" '
              f'font-family="sans-serif" font-size="11"><rect width="100%" height="100%" fill="#f4efe4"/>']
    for i, (slug, codigo, acento, nombre) in enumerate(PROYECTOS):
        x, y = (i % cols) * celda + 11, (i // cols) * (celda + 20) + 8
        interior = svg(codigo, acento, nombre).split("\n", 1)[1].rsplit("</svg>", 1)[0]
        partes.append(f'<g transform="translate({x} {y}) scale(1)"><svg width="128" height="128" viewBox="0 0 128 128">'
                      f"{interior}</svg><text x='0' y='146' fill='#10202d'>{codigo} · {slug.replace('galivelop-', '')}</text></g>")
    partes.append("</svg>\n")
    return "".join(partes)


def main():
    SALIDA.mkdir(parents=True, exist_ok=True)
    for slug, codigo, acento, nombre in PROYECTOS:
        (SALIDA / f"{slug}.svg").write_text(svg(codigo, acento, nombre), encoding="utf-8")
    (SALIDA / "hoja.svg").write_text(hoja(), encoding="utf-8")
    print(f"{len(PROYECTOS)} monogramas en {SALIDA.relative_to(RAIZ)}")


if __name__ == "__main__":
    main()
