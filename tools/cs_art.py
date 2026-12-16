"""Drawing bits for the Computer Science books (tools/batches/cs_*.py), in the flat style of math_book.py:
devices, networks, data and robots on the 700 x 520 picture (drawn on y 20..505, see math_book.svg)."""
from math_book import svg, kid, adult, text, circle, rect, poly, line

INK = "#3a3a4a"


def tablet(x, y, w=150, h=105, screen="#bfe3ff", inner=""):
    """a tablet centred at x, y; inner is drawn in the screen's own coordinates (0..w-24, 0..h-24)"""
    return (rect(x - w // 2, y - h // 2, w, h, "#3d4254", INK, 3, 14) + rect(x - w // 2 + 12, y - h // 2 + 12, w - 24, h - 24, screen, INK, 2, 6)
            + '<g transform="translate(%d,%d)">%s</g>' % (x - w // 2 + 12, y - h // 2 + 12, inner))


def phone(x, y, screen="#bfe3ff", inner="", s=1.0):
    w, h = int(62 * s), int(110 * s)
    return (rect(x - w // 2, y - h // 2, w, h, "#2f3342", INK, 3, 12) + rect(x - w // 2 + 6, y - h // 2 + 12, w - 12, h - 26, screen, INK, 2, 4)
            + '<g transform="translate(%d,%d)">%s</g>' % (x - w // 2 + 6, y - h // 2 + 12, inner))


def laptop(x, y, screen="#bfe3ff", inner="", w=190):
    h = int(w * .62)
    return (rect(x - w // 2, y - h, w, h, "#3d4254", INK, 3, 10) + rect(x - w // 2 + 10, y - h + 10, w - 20, h - 20, screen, INK, 2, 4)
            + '<g transform="translate(%d,%d)">%s</g>' % (x - w // 2 + 10, y - h + 10, inner)
            + poly([(x - w // 2 - 22, y + 18), (x + w // 2 + 22, y + 18), (x + w // 2, y), (x - w // 2, y)], "#9aa3b5", INK, 3))


def monitor(x, y, screen="#bfe3ff", inner="", w=170):
    h = int(w * .66)
    return (rect(x - 8, y, 16, 34, "#9aa3b5", INK, 2.5, 3) + rect(x - 40, y + 30, 80, 12, "#9aa3b5", INK, 2.5, 5)
            + rect(x - w // 2, y - h, w, h, "#3d4254", INK, 3, 10) + rect(x - w // 2 + 10, y - h + 10, w - 20, h - 20, screen, INK, 2, 4)
            + '<g transform="translate(%d,%d)">%s</g>' % (x - w // 2 + 10, y - h + 10, inner))


def router(x, y, s=1.0):
    return ('<g transform="translate(%d,%d) scale(%s)">' % (x, y, s) + line(-30, -10, -38, -55, INK, 5) + line(30, -10, 38, -55, INK, 5)
            + rect(-55, -12, 110, 36, "#e6e9f2", INK, 3, 10) + circle(-30, 6, 5, "#4fc26b", INK, 1.5) + circle(-12, 6, 5, "#4fc26b", INK, 1.5)
            + circle(6, 6, 5, "#f4b942", INK, 1.5) + "</g>")


def waves(x, y, n=3, color="#4a90d9"):
    """wifi arcs above x, y"""
    return "".join('<path d="M%d,%d q%d,-%d %d,0" fill="none" stroke="%s" stroke-width="5" stroke-linecap="round"/>' % (
        x - 14 * (i + 1), y - 8 * i, 14 * (i + 1), 12 * (i + 1), 28 * (i + 1), color) for i in range(n))


def robot(x, y, body="#8fb8de", s=1.0, face="smile"):
    m = ('<path d="M-12,-52 q12,10 24,0" fill="none" stroke="%s" stroke-width="3" stroke-linecap="round"/>' % INK if face == "smile"
         else line(-12, -50, 12, -50, INK, 3))
    return ('<g transform="translate(%d,%d) scale(%s)">' % (x, y, s) + line(0, -92, 0, -108, INK, 3) + circle(0, -112, 6, "#f26b5b", INK, 2)
            + rect(-34, -92, 68, 56, body, INK, 3, 14) + circle(-13, -66, 8, "#fff", INK, 2) + circle(13, -66, 8, "#fff", INK, 2)
            + circle(-13, -66, 3.5, INK, INK, 1) + circle(13, -66, 3.5, INK, INK, 1) + m
            + rect(-40, -32, 80, 62, body, INK, 3, 12) + rect(-18, -18, 36, 22, "#f4f6fb", INK, 2, 4)
            + rect(-60, -26, 18, 46, body, INK, 3, 8) + rect(42, -26, 18, 46, body, INK, 3, 8)
            + rect(-30, 30, 20, 26, "#6a7a90", INK, 3, 6) + rect(10, 30, 20, 26, "#6a7a90", INK, 3, 6) + "</g>")


def cloud(x, y, s=1.0, fill="#ffffff"):
    return ('<g transform="translate(%d,%d) scale(%s)"><path d="M-70,20 q-30,0 -30,-28 q0,-28 32,-28 q6,-34 46,-34 q34,0 44,28 '
            'q40,-4 44,30 q2,32 -34,32z" fill="%s" stroke="%s" stroke-width="3"/></g>' % (x, y, s, fill, INK))


def server(x, y, h=130):
    s = rect(x - 40, y - h, 80, h, "#5b6478", INK, 3, 8)
    for i in range(int(h // 32)):
        s += rect(x - 30, y - h + 10 + i * 32, 60, 22, "#7d879c", INK, 2, 4) + circle(x + 20, y - h + 21 + i * 32, 4, "#4fc26b", INK, 1)
    return s


def wire(points, color="#4a90d9", w=5):
    return '<polyline points="%s" fill="none" stroke="%s" stroke-width="%d" stroke-linecap="round" stroke-linejoin="round"/>' % (
        " ".join("%d,%d" % p for p in points), color, w)


def envelope(x, y, s=1.0, fill="#fff6d8"):
    return ('<g transform="translate(%d,%d) scale(%s)">' % (x, y, s) + rect(-36, -24, 72, 48, fill, INK, 3, 4)
            + '<path d="M-36,-24 l36,28 l36,-28" fill="none" stroke="%s" stroke-width="3" stroke-linejoin="round"/></g>' % INK)


def lock(x, y, s=1.0, fill="#f4b942", open_=False):
    arc = 'M-16,-8 v-14 q0,-20 16,-20 q16,0 16,20' + ('' if open_ else ' v14')
    return ('<g transform="translate(%d,%d) scale(%s)"><path d="%s" fill="none" stroke="%s" stroke-width="7" stroke-linecap="round"/>' % (x, y, s, arc, INK)
            + rect(-26, -10, 52, 42, fill, INK, 3, 7) + circle(0, 6, 6, INK, INK, 1) + rect(-2, 8, 4, 12, INK, INK, 1, 1) + "</g>")


def bars(x, y, values, colors=("#4a90d9", "#f26b5b", "#4fc26b", "#f4b942", "#a98bd6"), w=38, gap=16, unit=18, labels=None):
    """a bar graph standing on y, its left edge at x"""
    s = line(x - 10, y, x + len(values) * (w + gap) + 4, y, INK, 3) + line(x - 10, y, x - 10, y - max(values) * unit - 20, INK, 3)
    for i, v in enumerate(values):
        s += rect(x + i * (w + gap), y - v * unit, w, v * unit, colors[i % len(colors)], INK, 2.5, 3)
        if labels:
            s += text(x + i * (w + gap) + w // 2, y + 26, labels[i], 20, INK)
    return s


def grid(x, y, rows, cell_w=90, cell_h=38, head="#d9e7fb", fill="#ffffff", size=18):
    """a table: rows is a list of lists of strings, the first row is the header"""
    s = ""
    for r, cells in enumerate(rows):
        for c, t in enumerate(cells):
            s += rect(x + c * cell_w, y + r * cell_h, cell_w, cell_h, head if r == 0 else fill, INK, 2, 0)
            s += text(x + c * cell_w + cell_w // 2, y + r * cell_h + cell_h // 2 + size // 3, t, size, INK, weight=700 if r else 800)
    return s


def bubble(x, y, w, h, t, size=22, fill="#ffffff", tail="left"):
    tx = x + 24 if tail == "left" else x + w - 24
    return (rect(x, y, w, h, fill, INK, 2.5, 16) + poly([(tx - 10, y + h - 1), (tx + 10, y + h - 1), (tx - 14 if tail == "left" else tx + 14, y + h + 22)], fill, INK, 2.5)
            + rect(tx - 9, y + h - 4, 18, 6, fill, fill, 0, 0) + text(x + w // 2, y + h // 2 + size // 3, t, size, INK))


def check_mark(x, y, s=1.0, color="#3aa55c"):
    return '<path d="M%d,%d l%d,%d l%d,-%d" fill="none" stroke="%s" stroke-width="%d" stroke-linecap="round" stroke-linejoin="round"/>' % (
        x - 18 * s, y, 12 * s, 14 * s, 26 * s, 30 * s, color, 8 * s)


def cross(x, y, s=1.0, color="#d9453c"):
    d = 15 * s
    return line(x - d, y - d, x + d, y + d, color, 8 * s) + line(x + d, y - d, x - d, y + d, color, 8 * s)


def arrow(x1, y1, x2, y2, color="#4a90d9", w=6):
    import math
    a = math.atan2(y2 - y1, x2 - x1)
    p1 = (x2 - 18 * math.cos(a - .45), y2 - 18 * math.sin(a - .45))
    p2 = (x2 - 18 * math.cos(a + .45), y2 - 18 * math.sin(a + .45))
    return line(x1, y1, x2 - 8 * math.cos(a), y2 - 8 * math.sin(a), color, w) + poly([(x2, y2), p1, p2], color, color, 1)


def chip(x, y, s=1.0, label="CPU"):
    g = '<g transform="translate(%d,%d) scale(%s)">' % (x, y, s)
    for i in range(5):
        g += line(-30 + i * 15, -48, -30 + i * 15, -36, INK, 4) + line(-30 + i * 15, 36, -30 + i * 15, 48, INK, 4)
        g += line(-48, -30 + i * 15, -36, -30 + i * 15, INK, 4) + line(36, -30 + i * 15, 48, -30 + i * 15, INK, 4)
    return g + rect(-38, -38, 76, 76, "#3d4254", INK, 3, 8) + text(0, 8, label, 20, "#ffffff") + "</g>"


def sun(x, y, r=34):
    return "".join(line(x, y, x + int(1.7 * r * __import__("math").cos(i * .785)), y + int(1.7 * r * __import__("math").sin(i * .785)), "#f4b942", 5) for i in range(8)) + circle(x, y, r, "#ffd23f", "#d99a00", 3)


def tree(x, y, s=1.0):
    return '<g transform="translate(%d,%d) scale(%s)">' % (x, y, s) + rect(-10, -20, 20, 60, "#8a5a2b", INK, 2.5, 3) + circle(0, -50, 46, "#6cbf5c", INK, 3) + "</g>"


def house(x, y, s=1.0, wall="#f7d9a8", roof="#d9534f"):
    return ('<g transform="translate(%d,%d) scale(%s)">' % (x, y, s) + rect(-60, -70, 120, 90, wall, INK, 3, 4)
            + poly([(-74, -66), (0, -126), (74, -66)], roof, INK, 3) + rect(-14, -22, 28, 42, "#8a5a2b", INK, 2.5, 3)
            + rect(-48, -52, 26, 24, "#bfe3ff", INK, 2.5, 3) + rect(22, -52, 26, 24, "#bfe3ff", INK, 2.5, 3) + "</g>")


def magnifier(x, y, s=1.0):
    return ('<g transform="translate(%d,%d) scale(%s)">' % (x, y, s) + line(22, 22, 52, 52, "#8a5a2b", 10)
            + circle(0, 0, 32, "#e6f4ff", INK, 6) + "</g>")


def gear(x, y, r=30, fill="#9aa3b5"):
    import math
    pts = []
    for i in range(16):
        rr = r + 10 if i % 2 == 0 else r
        pts.append((x + rr * math.cos(i * math.pi / 8), y + rr * math.sin(i * math.pi / 8)))
    return poly(pts, fill, INK, 3) + circle(x, y, r // 3, "#ffffff", INK, 3)


def desk(x, y, w=360):
    return rect(x - w // 2, y, w, 18, "#c99a64", INK, 3, 5) + rect(x - w // 2 + 16, y + 18, 14, 80, "#a87a48", INK, 2.5, 3) + rect(x + w // 2 - 30, y + 18, 14, 80, "#a87a48", INK, 2.5, 3)
