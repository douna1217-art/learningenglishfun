"""Grade 2 Math, batch 1: eleven books so every Grade 2 unit has at least four (2026-12).
Build: python3 tools/math_book.py build tools/batches/math_g2_batch_1.py ; then register.

Rules the pictures follow (from the Kindergarten and Grade 1 reviews): every number in the text is drawn
exactly; what happens in the text is drawn (a ten broken into ones, a hop, a strawberry eaten); two groups
are split by a gap or a divider and labelled; a page shows only what it teaches; the same thing keeps the
same colour on every page (blue = what we had, orange = ones or tens that came from breaking a bigger block)."""
from k1_storybook import Q, T, LOOK, LAST
from math_book import svg, kid, adult, text, circle, rect, poly, line, row

TEMPLATE = "number-lines-and-lengths"
GRADE, BAND, MINUTES = "Grade 2", "Growing Reader", "8 min"
BOOKS = {}

GREEN, CREAM, BLUE, PINK, LILAC, SAND = "#eef8de", "#fdf3e1", "#e6f2fb", "#fbe9f0", "#efeafb", "#f7efd9"
P = "#5b3fc4"          # labels
INK = "#2c2933"
OLD, NEW = "#4a90d9", "#f39c34"


def mark(x, y, w, h, label, lx=None, ly=None, size=24):
    """a solid outline round a group, with its label above"""
    return rect(x, y, w, h, "none", P, 4, 14) + text(lx if lx is not None else x + w // 2, ly if ly is not None else y - 12, label, size, P)


def divider(x, y1, y2):
    return line(x, y1, x, y2, P, 5)


def arrow(x1, y1, x2, y2, c=INK):
    """a straight arrow pointing right"""
    return line(x1, y1, x2 - 10, y2, c, 5) + poly([(x2, y2), (x2 - 14, y2 - 10), (x2 - 14, y2 + 10)], c, c, 1)


def card(x, y, w, h, t, size=30, fill="#ffffff", c=P):
    return rect(x, y, w, h, fill, "#b8b0c8", 3, 12) + text(x + w // 2, y + h // 2 + size // 3, t, size, c)


def tray(x=410, y=120, w=160, h=230, label="taken away"):
    return rect(x, y, w, h, "#ece8f4", "#8a80a8", 3, 14) + text(x + w // 2, y - 12, label, 22, P)


# ================================================================ base-ten blocks (Units 2, 5, 7)
C = 16      # one cube


def one(x, y, fill=OLD):
    return rect(x, y, C, C, fill, "#3a3a3a", 2, 3)


def ten(x, y, fill=OLD, w=16, h=110):
    """a stick of ten: one bar cut into ten cubes"""
    out = rect(x, y, w, h, fill, "#3a3a3a", 2, 3)
    for k in range(1, 10):
        out += line(x, y + k * h / 10, x + w, y + k * h / 10, "#3a3a3a", 1.5)
    return out


def hundred(x, y, fill=OLD, s=100):
    out = rect(x, y, s, s, fill, "#3a3a3a", 2, 3)
    for k in range(1, 10):
        out += line(x + k * s / 10, y, x + k * s / 10, y + s, "#3a3a3a", 1.2) + line(x, y + k * s / 10, x + s, y + k * s / 10, "#3a3a3a", 1.2)
    return out


def tens(x, y, colors, gap=24, h=110):
    return "".join(ten(x + i * gap, y, c, h=h) for i, c in enumerate(colors))


def ones(x, y, colors, per=5, gap=22):
    return "".join(one(x + (i % per) * gap, y + (i // per) * gap, c) for i, c in enumerate(colors))


def hundreds(x, y, n, fill=OLD, s=96, gap=8):
    """up to four flats in a 2 x 2 block"""
    return "".join(hundred(x + (i % 2) * (s + gap), y + (i // 2) * (s + gap), fill, s) for i in range(n))


# ================================================================ number line (Unit 4)
class NL:
    def __init__(self, lo, hi, x0=50, x1=550, y=300):
        self.lo, self.hi, self.x0, self.x1, self.y = lo, hi, x0, x1, y

    def px(self, v):
        return self.x0 + (v - self.lo) * (self.x1 - self.x0) / (self.hi - self.lo)

    def draw(self, labels=(), every=10, small=1):
        out = line(self.x0 - 14, self.y, self.x1 + 14, self.y, INK, 4)
        v = self.lo
        while v <= self.hi:
            big = v % every == 0
            out += line(self.px(v), self.y - (12 if big else 7), self.px(v), self.y + (12 if big else 7), INK, 3 if big else 2)
            if big:
                out += text(self.px(v), self.y + 40, str(v), 22, INK)
            v += small
        near_px = lambda a, b: abs(self.px(a) - self.px(b)) < 34
        placed = {w: 40 for w in range(self.lo, self.hi + 1, every) if self.px(w) <= self.x1 + 1}
        for v in sorted(labels):
            if v in placed:
                continue
            near = [w for w in placed if near_px(v, w)]
            dy = 66 if near and all(placed[w] == 40 for w in near) else 40
            out += text(self.px(v), self.y + dy, str(v), 22, P)
            placed[v] = dy
        for v in labels:            # every number the story names gets a red dot at its spot on the line
            out += self.dot(v)
        return out

    def hop(self, a, b, label, h=None, c=P, size=22):
        """a solid arc from a to b with an arrow head and its label on top"""
        xa, xb = self.px(a), self.px(b)
        h = h or max(26, min(90, abs(xb - xa) * 0.55))
        mx, top = (xa + xb) / 2, self.y - 2 * h
        d = 1 if xb > xa else -1
        k = 1.0 if abs(xb - xa) > 40 else 0.55
        return ('<path d="M%d,%d Q%d,%d %d,%d" fill="none" stroke="%s" stroke-width="%s" stroke-linecap="round"/>' % (xa, self.y - 6, mx, top, xb, self.y - 6, c, 4 if k == 1 else 3)
                + poly([(xb, self.y - 4), (xb - d * 13 * k, self.y - 14 * k), (xb - d * 3 * k, self.y - 20 * k)], c, c, 1)
                + (text(mx, self.y - h - 10, label, size, c) if label else ""))

    def dot(self, v, c="#e64a4a"):
        return circle(self.px(v), self.y, 9, c, "#8a1f1f", 2)


def frog(x, y, s=1.0):
    return ('<ellipse cx="%d" cy="%d" rx="%d" ry="%d" fill="#5cbf4a" stroke="#2f7a2a" stroke-width="2"/>' % (x, y, 26 * s, 19 * s)
            + circle(x - 11 * s, y - 18 * s, int(8 * s), "#5cbf4a", "#2f7a2a", 2) + circle(x + 11 * s, y - 18 * s, int(8 * s), "#5cbf4a", "#2f7a2a", 2)
            + circle(x - 11 * s, y - 18 * s, int(3.5 * s), INK, INK, 1) + circle(x + 11 * s, y - 18 * s, int(3.5 * s), INK, INK, 1)
            + '<path d="M%d,%d q%d,%d %d,0" fill="none" stroke="#2f7a2a" stroke-width="2.5"/>' % (x - 9 * s, y + 2 * s, 9 * s, 7 * s, 18 * s))


# ================================================================ 1  Unit 1: Take Away by Making Ten (2.OA.2)
def berry(x, y, s=1.0):
    r = 15 * s
    return (poly([(x - r, y - r * 0.4), (x + r, y - r * 0.4), (x, y + r * 1.3)], "#e64a4a", "#9a2020", 2)
            + circle(x, y - r * 0.4, int(r), "#e64a4a", "#9a2020", 2)
            + poly([(x - r * 0.8, y - r * 1.2), (x, y - r * 0.7), (x + r * 0.8, y - r * 1.2), (x, y - r * 1.6)], "#3aa06a", "#1f6a40", 2))


def stem(x, y):
    """the green top left after a strawberry is eaten"""
    return poly([(x - 12, y), (x, y + 5), (x + 12, y), (x, y - 7)], "#3aa06a", "#1f6a40", 2)


FX, FY, CELL = 60, 150, 52       # ten frame


def frame(filled=10, empty_from=None):
    """a ten frame (2 rows of 5); the first `filled` cells hold a strawberry"""
    out = rect(FX, FY, 5 * CELL, 2 * CELL, "#ffffff", INK, 3, 4)
    for k in range(1, 5):
        out += line(FX + k * CELL, FY, FX + k * CELL, FY + 2 * CELL, INK, 2)
    out += line(FX, FY + CELL, FX + 5 * CELL, FY + CELL, INK, 2)
    for i in range(filled):
        out += berry(FX + (i % 5) * CELL + CELL // 2, FY + (i // 5) * CELL + CELL // 2 - 2)
    return out


def extra(n, x=390):
    """n strawberries outside the frame, split from it by a divider"""
    return divider(350, FY - 6, FY + 2 * CELL + 6) + row(n, x, FY + 50, 46, berry)


def plate(x, y, n, label, w=None):
    w = w or max(120, n * 30 + 40)
    return ('<ellipse cx="%d" cy="%d" rx="%d" ry="26" fill="#ffffff" stroke="#9a90b0" stroke-width="3"/>' % (x + w // 2, y, w // 2)
            + row(n, x + w // 2 - (n - 1) * 15, y, 30, stem) + text(x + w // 2, y + 56, label, 22, P))


ZOE = lambda x=630: kid(x, 450, "#e65a7a", long_hair=True)

BOOKS["take-away-by-making-ten"] = dict(
    title="Take Away by Making Ten", subtitle="Subtracting Within 20 in Two Easy Steps", game="fair-day", after="making-ten-to-add-within-20",
    focus=["strawberries", "frame", "ten", "left", "take away", "subtract"],
    pages=[
        "Zoe had 13 strawberries. She put 10 in a ten frame and 3 more next to it.",
        "Zoe wanted to eat 5 strawberries. How many would be left? She wrote 13 − 5.",
        "First, Zoe ate the 3 strawberries next to the frame. That left exactly 10.",
        "She still had to eat 2 more, because 3 and 2 make 5.",
        "Zoe ate 2 strawberries from the frame. Now 8 were left. So 13 − 5 = 8.",
        "The next day, Zoe found 15 − 7. She took away 5 to make 10, then 2 more. 15 − 7 = 8.",
        "Making ten helps us subtract in two easy steps. First get to 10, then take away the rest.",
    ],
    art=[
        svg(frame(10), extra(3), text(300, 330, "13 − 5 = ?", 40, P), ZOE(), bg=PINK),
        svg(frame(10), extra(3), text(190, 120, "10", 30, P), text(436, 120, "3 more", 26, P), ZOE(), bg=PINK),
        svg(frame(10), extra(3), card(140, 300, 260, 70, "13 − 5 = ?", 36), ZOE(), bg=PINK),
        svg(frame(10), divider(350, FY - 6, FY + 2 * CELL + 6), plate(380, 200, 3, "ate 3"), text(190, 120, "10 left", 30, P), ZOE(), bg=PINK),
        svg(card(70, 140, 130, 80, "5", 46), text(240, 196, "is", 32, INK), card(270, 140, 100, 80, "3", 46), text(415, 196, "and", 30, INK),
            card(460, 140, 100, 80, "2", 46), text(320, 270, "ate 3 already", 22, P), text(510, 270, "2 more to eat", 22, P), ZOE(640), bg=PINK),
        svg(frame(8), divider(350, FY - 6, FY + 2 * CELL + 6), plate(370, 200, 5, "ate 5", w=190), text(190, 120, "8 left", 30, P),
            text(300, 340, "13 − 5 = 8", 40, P), ZOE(), bg=PINK),
        svg(frame(8), divider(350, FY - 6, FY + 2 * CELL + 6), plate(372, 170, 5, "take away 5", w=180), plate(400, 300, 2, "then 2 more"),
            text(190, 120, "8 left", 30, P), text(190, 330, "15 − 7 = 8", 36, P), ZOE(), bg=PINK),
        svg(card(40, 180, 120, 80, "13", 44), arrow(170, 220, 250, 220), text(210, 205, "− 3", 24, P), card(260, 180, 120, 80, "10", 44),
            arrow(390, 220, 470, 220), text(430, 205, "− 2", 24, P), card(480, 180, 100, 80, "8", 44), text(310, 330, "first get to 10", 30, P), ZOE(650), bg=PINK),
    ],
    comprehension=[
        Q("How many strawberries did Zoe have at first?", "13 strawberries", "10 strawberries", "15 strawberries", 1, LOOK(1), "Zoe had 13 strawberries."),
        Q("Which strawberries did Zoe eat first?", "the 3 next to the frame", "the 2 in the top row", "the 5 in the frame", 3, LOOK(3),
          "First, Zoe ate the 3 strawberries next to the frame."),
        Q("Why did Zoe still eat 2 more?", "because 3 and 2 make 5", "because 2 and 2 make 4", "because 10 and 2 make 12", 4, LOOK(4),
          "She had to eat 5 in all, and 3 and 2 make 5."),
        Q("What is 13 − 5?", "eight", "seven", "ten", 5, LOOK(5), "Now 8 were left, so 13 − 5 = 8."),
        Q("What is the first step when we subtract by making ten?", "get to 10", "count to 20", "add the ones", 7, LAST,
          "First get to 10, then take away the rest."),
    ],
    grammar=[
        Q("Which word names more than one strawberry?", "strawberries", "strawberry", "strawberrys", 1, LOOK(1),
          "Strawberry ends in y, so we change y to i and add es.",
          T("When a naming word ends in a consonant and <b>y</b>, change the <b>y</b> to <b>i</b> and add <b>es</b>. One <b>strawberry</b>, two <b>strawberries</b>.",
            "名词以辅音字母加 <b>y</b> 结尾时，把 <b>y</b> 变成 <b>i</b> 再加 <b>es</b>。一个 <b>strawberry</b>（草莓），两个 <b>strawberries</b>。")),
        Q("First, Zoe ___ the 3 strawberries next to the frame.", "ate", "eats", "eating", 3, LOOK(3), "Ate tells what Zoe did in the past.",
          T("Some action words change a lot in the past. Today we <b>eat</b>. Yesterday we <b>ate</b>.",
            "有些动作词变成过去式时变化很大。今天我们 <b>eat</b>（吃），昨天我们 <b>ate</b>（吃了）。")),
        Q("Now 8 ___ left.", "were", "was", "is", 5, LOOK(5), "We use were for more than one, and 8 is more than one.",
          T("Use <b>was</b> for one thing and <b>were</b> for more than one in the past.",
            "过去时，一个东西用 <b>was</b>，不止一个用 <b>were</b>。")),
    ],
    vocabulary=[
        Q("‘Ten frame’ means ___.", "a box with ten spaces", "a picture on the wall", "a fence around a farm", 1, LOOK(1),
          "Zoe put 10 strawberries in a ten frame with ten spaces."),
        Q("‘Left’ in this story means ___.", "still there after some are gone", "the side where the sun comes up", "the very first one in a line", 5, LOOK(5),
          "Now 8 were left, still there after she ate 5."),
        Q("‘Exactly’ means ___.", "not one more and not one less", "a little more than the number", "about the same as before", 3, LOOK(3),
          "That left exactly 10, not 9 and not 11."),
    ],
)


# ================================================================ 2  Unit 2: Break a Ten to Subtract (2.NBT.5)
SAM = lambda x=640: kid(x, 450, "#3a7ac0")
# Laid out like the written method: a tens column and a ones column, 42 on top (blue), 17 under it (orange)
# with a minus sign, a line, and the answer under the line. A crossed-out block is one taken away.
SUB = "#f39c34"
TCOL, OCOL, ROWS = 80, 316, (80, 205, 345)       # tens column x, ones column x, top of each row
RW, RH, OC, OG = 22, 110, 24, 30                 # stick width and height, one cube, gap


def stick(x, y, fill):
    return ten(x, y, fill, w=RW, h=RH)


def cube(x, y, fill):
    return rect(x, y, OC, OC, fill, "#3a3a3a", 2, 3)


def cross(x, y, w, h):
    return line(x - 3, y - 3, x + w + 3, y + h + 3, "#d0302a", 4) + line(x + w + 3, y - 3, x - 3, y + h + 3, "#d0302a", 4)


def ghost(x, y, w, h):
    """where a block used to be: a dashed outline (only for a block that was moved, at the user's request)"""
    return '<rect x="%d" y="%d" width="%d" height="%d" rx="3" fill="none" stroke="#4a5878" stroke-width="2.5" stroke-dasharray="7 5"/>' % (x, y, w, h)


def curve_arrow(x1, y1, cx, cy, x2, y2, c=P):
    """a solid curved arrow from (x1, y1) to (x2, y2), bending toward (cx, cy)"""
    import math
    ang = math.atan2(y2 - cy, x2 - cx)
    hx, hy = x2 - 16 * math.cos(ang), y2 - 16 * math.sin(ang)
    px, py = -math.sin(ang) * 9, math.cos(ang) * 9
    return ('<path d="M%d,%d Q%d,%d %d,%d" fill="none" stroke="%s" stroke-width="4" stroke-linecap="round"/>' % (x1, y1, cx, cy, hx, hy, c)
            + poly([(x2, y2), (hx + px, hy + py), (hx - px, hy - py)], c, c, 1))


def trow(r, n, fill=OLD, crossed=()):
    y = ROWS[r]
    return "".join(stick(TCOL + k * 34, y, fill) + (cross(TCOL + k * 34, y, RW, RH) if k in crossed else "") for k in range(n))


def orow(r, cols, crossed=(), per=5, start=0):
    """cubes in the ones column of row r, five to a line; `start` skips spots on the first line"""
    y, out = ROWS[r], ""
    for k, c in enumerate(cols):
        q = k + start
        x, yy = OCOL + (q % per) * OG, y + (q // per) * OG
        out += cube(x, yy, c) + (cross(x, yy, OC, OC) if k in crossed else "")
    return out


def colframe(top="42", bottom="17", answer="", heads=("tens", "ones"), hc=INK):
    return (text(TCOL + 60, 62, heads[0], 26, hc) + text(OCOL + 72, 62, heads[1], 26, hc)
            + line(286, 72, 286, 450, "#b8b0c8", 3)
            + text(42, ROWS[1] + 66, "−", 60, INK) + line(30, 325, 480, 325, INK, 5)
            + text(530, ROWS[0] + 60, top, 34, P) + text(530, ROWS[1] + 60, bottom, 34, SUB) + (text(530, ROWS[2] + 60, answer, 34, P) if answer else ""))


TOP = trow(0, 4) + orow(0, [OLD] * 2)
BOTTOM = trow(1, 1, SUB) + orow(1, [SUB] * 7)
BROKEN = trow(0, 3) + orow(0, [OLD] * 2) + orow(0, [OLD] * 10, start=5)
BOTTOM_ONES_DONE = trow(1, 1, SUB) + orow(1, [SUB] * 7, crossed=range(7))
BOTTOM_ALL_DONE = trow(1, 1, SUB, crossed=(0,)) + orow(1, [SUB] * 7, crossed=range(7))
TEN_BOX = mark(OCOL - 6, ROWS[0] + OG - 6, 5 * OG + 6, 2 * OG + 6, "", size=1)


BOOKS["break-a-ten-to-subtract"] = dict(
    title="Break a Ten to Subtract", subtitle="Subtracting Within 100 When There Are Not Enough Ones", game="rocket-base", after="doubling-and-halving-numbers",
    focus=["tens", "ones", "broke", "take away"],
    pages=[
        "Sam had 42 blocks. He had 4 sticks of ten and 2 ones.",
        "He needed to take away 17. 17 is 1 ten and 7 ones.",
        "There were only 2 ones. Sam could not take 7 ones away from 2 ones.",
        "So Sam broke one stick of ten into 10 ones. Now he had 3 tens and 12 ones.",
        "He took away 7 ones. 5 ones were left.",
        "Then he took away 1 ten. 2 tens were left.",
        "2 tens and 5 ones make 25. So 42 − 17 = 25.",
    ],
    art=[
        svg(colframe(answer="25"), trow(0, 3, crossed=(2,)), orow(0, [OLD] * 2), orow(0, [OLD] * 10, start=5, crossed=range(3, 10)), TEN_BOX,
            BOTTOM_ALL_DONE, trow(2, 2), orow(2, [OLD] * 5), SAM(), bg=BLUE),
        svg(text(TCOL + 60, 62, "tens", 24, INK), text(OCOL + 62, 62, "ones", 24, INK), line(286, 72, 286, 200, "#b8b0c8", 3), TOP,
            text(530, ROWS[0] + 60, "42", 34, P), text(TCOL + 60, 215, "4 tens", 26, P), text(OCOL + 26, 140, "2 ones", 26, P), SAM(), bg=BLUE),
        svg(colframe(), TOP, BOTTOM, text(260, 490, "17 is 1 ten and 7 ones", 28, SUB), SAM(), bg=BLUE),
        svg(colframe(), TOP, BOTTOM, mark(OCOL - 8, ROWS[0] - 8, 76, 40, "", size=1), text(260, 490, "2 ones, not enough to take away 7", 26, P), SAM(), bg=BLUE),
        svg(colframe(heads=("3 tens", "12 ones"), hc=P), BROKEN, ghost(TCOL + 3 * 34, ROWS[0], RW, RH), TEN_BOX, BOTTOM,
            curve_arrow(TCOL + 3 * 34 + RW + 6, ROWS[0] + 24, 262, ROWS[0] - 6, OCOL - 12, ROWS[0] + OG + 26),
            text(260, 490, "1 ten broke into 10 ones", 28, P), SAM(), bg=BLUE),
        svg(colframe(answer="5 ones"), trow(0, 3), orow(0, [OLD] * 2), orow(0, [OLD] * 10, start=5, crossed=range(3, 10)), TEN_BOX, BOTTOM_ONES_DONE,
            orow(2, [OLD] * 5), SAM(), bg=BLUE),
        svg(colframe(answer="2 tens"), trow(0, 3, crossed=(2,)), orow(0, [OLD] * 2), orow(0, [OLD] * 10, start=5, crossed=range(3, 10)), TEN_BOX,
            BOTTOM_ALL_DONE, trow(2, 2), orow(2, [OLD] * 5), SAM(), bg=BLUE),
        svg(colframe(answer="25"), trow(0, 3, crossed=(2,)), orow(0, [OLD] * 2), orow(0, [OLD] * 10, start=5, crossed=range(3, 10)), TEN_BOX,
            BOTTOM_ALL_DONE, trow(2, 2), orow(2, [OLD] * 5), text(260, 492, "42 − 17 = 25", 34, P), SAM(), bg=BLUE),
    ],
    comprehension=[
        Q("How many blocks did Sam have at first?", "forty-two", "seventeen", "twenty-five", 1, LOOK(1), "Sam had 42 blocks."),
        Q("Why could Sam not take away 7 ones at first?", "there were only 2 ones", "there were no tens", "the blocks were too big", 3, LOOK(3),
          "There were only 2 ones, not enough to take away 7."),
        Q("What did Sam do to get more ones?", "broke a ten into 10 ones", "asked a friend for 7 ones", "counted the ones again", 4, LOOK(4),
          "Sam broke one stick of ten into 10 ones."),
        Q("How many ones did Sam have after he broke a ten?", "12 ones", "2 ones", "10 ones", 4, LOOK(4), "Now he had 3 tens and 12 ones."),
        Q("What is 42 − 17?", "twenty-five", "thirty-five", "twenty-four", 7, LAST, "2 tens and 5 ones make 25."),
    ],
    grammar=[
        Q("So Sam ___ one stick of ten into 10 ones.", "broke", "breaks", "breaked", 4, LOOK(4), "Broke is the past of break.",
          T("Some action words do not add <b>ed</b> in the past. Today I <b>break</b>. Yesterday I <b>broke</b>.",
            "有些动作词的过去式不加 <b>ed</b>。今天我 <b>break</b>（打破），昨天我 <b>broke</b>（打破了）。")),
        Q("Which word names more than one block?", "blocks", "block", "blockes", 1, LOOK(1), "Blocks ends with s, so it means more than one.",
          T("Add <b>s</b> to most naming words to show <b>more than one</b>, like <b>block</b> and <b>blocks</b>.",
            "大多数名词加 <b>s</b> 表示<b>不止一个</b>，比如 <b>block</b>（积木）和 <b>blocks</b>。")),
        Q("Sam ___ not take 7 ones away from 2 ones.", "could", "can't", "cans", 3, LOOK(3), "Could not tells what Sam was not able to do.",
          T("<b>Could not</b> means someone was <b>not able</b> to do something in the past.",
            "<b>could not</b> 表示过去<b>做不到</b>某件事。")),
    ],
    vocabulary=[
        Q("‘Stick of ten’ means ___.", "ten cubes joined in a line", "a long thin piece of wood", "ten pencils in a pencil box", 1, LOOK(1),
          "Sam had 4 sticks of ten and 2 ones."),
        Q("‘Take away’ means ___.", "to make a group smaller", "to put two groups together", "to count by tens", 2, LOOK(2),
          "Sam needed to take away 17, so the group got smaller."),
        Q("‘Break’ a ten means ___.", "to change it into 10 ones", "to throw it on the floor", "to add one more cube", 4, LOOK(4),
          "Sam broke one ten into 10 ones."),
    ],
)


# ================================================================ 3  Unit 3: Big Units, Small Units (2.MD.2)
TX0, TX1 = 60, 540          # the table, 36 inches long: 40 px a foot ... 480 px in all
INCH = (TX1 - TX0) / 36.0


def table(y=180):
    return (rect(TX0, y, TX1 - TX0, 24, "#b07a45", "#6a4520", 3, 4) + rect(TX0 + 14, y + 24, 16, 100, "#9a6535", "#6a4520", 2, 2)
            + rect(TX1 - 30, y + 24, 16, 100, "#9a6535", "#6a4520", 2, 2))


def foot_ruler(x, y, n_label=None, ticks=True):
    w = 12 * INCH
    out = rect(x, y, w, 34, "#ffd23f", "#a07a00", 2, 3)
    if ticks:
        for k in range(1, 12):
            out += line(x + k * INCH, y, x + k * INCH, y + 10, "#6a5000", 1.5)
    if n_label:
        out += text(x + w / 2, y + 26, n_label, 20, INK)
    return out


def inch_tape(y, labels=(0, 12, 24, 36)):
    out = rect(TX0, y, TX1 - TX0, 34, "#ffffff", "#8a80a8", 2, 3)
    for k in range(37):
        out += line(TX0 + k * INCH, y, TX0 + k * INCH, y + (16 if k % 12 == 0 else 9), INK, 2 if k % 12 == 0 else 1.2)
    for v in labels:
        out += text(TX0 + v * INCH, y + 56, str(v), 20, INK)
    return out


MAYA = lambda x=630: kid(x, 450, "#3aa06a", long_hair=True)

BOOKS["big-units-small-units"] = dict(
    title="Big Units, Small Units", subtitle="Measuring the Same Thing in Inches and Feet", game="bridge-builders", after="estimate-then-measure",
    focus=["inches", "inch", "feet", "foot", "unit", "measure", "measured"],
    pages=[
        "Maya wanted to measure the table in her room.",
        "First, she used a ruler that is 1 foot long. The table was 3 feet long.",
        "Then she measured with inches. The table was 36 inches long.",
        "3 feet and 36 inches are the same length. Only the unit changed.",
        "An inch is a small unit. A foot is a bigger unit. 12 inches make 1 foot.",
        "When the unit is small, we need more of them. When the unit is big, we need fewer of them.",
        "Maya always says the unit, like 3 feet or 36 inches, so everyone knows what she means.",
    ],
    art=[
        svg(table(170), foot_ruler(TX0, 120, "1 foot"), foot_ruler(TX0 + 160, 120, "2 feet"), foot_ruler(TX0 + 320, 120, "3 feet"),
            inch_tape(330), text(300, 425, "36 inches", 26, P), MAYA(), bg=SAND),
        svg(table(220), text(300, 150, "How long is the table?", 30, P), MAYA(), bg=SAND),
        svg(table(220), foot_ruler(TX0, 175, "1 foot"), foot_ruler(TX0 + 160, 175, "2 feet"), foot_ruler(TX0 + 320, 175, "3 feet"),
            text(300, 140, "3 feet long", 30, P), MAYA(), bg=SAND),
        svg(table(220), inch_tape(120), text(300, 98, "36 inches long", 30, P), MAYA(), bg=SAND),
        svg(text(300, 84, "36 inches", 26, P), inch_tape(96), foot_ruler(TX0, 175, "1 foot"), foot_ruler(TX0 + 160, 175, "2 feet"),
            foot_ruler(TX0 + 320, 175, "3 feet"), table(215), line(TX0, 92, TX0, 215, "#6a4520", 2.5), line(TX1, 92, TX1, 215, "#6a4520", 2.5),
            text(300, 400, "the same length", 32, P), MAYA(), bg=SAND),
        svg(rect(60, 170, 480, 64, "#ffd23f", "#a07a00", 3, 4), "".join(line(60 + k * 40, 170, 60 + k * 40, 196, "#6a5000", 2.5) for k in range(1, 12)),
            "".join(text(80 + k * 40, 224, str(k + 1), 22, INK) for k in range(12)),
            text(300, 150, "1 foot", 30, P), text(300, 310, "12 inches make 1 foot", 32, P), MAYA(), bg=SAND),
        svg(inch_tape(150, labels=()), text(300, 225, "small unit, more of them", 26, P),
            foot_ruler(TX0, 280, "1"), foot_ruler(TX0 + 160, 280, "2"), foot_ruler(TX0 + 320, 280, "3"), text(300, 355, "big unit, fewer of them", 26, P),
            MAYA(), bg=SAND),
        svg(card(70, 170, 200, 90, "3 feet", 38), text(310, 228, "or", 30, INK), card(350, 170, 210, 90, "36 inches", 36),
            text(310, 330, "always say the unit", 30, P), MAYA(), bg=SAND),
    ],
    comprehension=[
        Q("What did Maya want to measure?", "the table in her room", "the window in her room", "the bed in her room", 1, LOOK(1),
          "Maya wanted to measure the table in her room."),
        Q("How many feet long was the table?", "three", "twelve", "six", 2, LOOK(2), "The table was 3 feet long."),
        Q("How many inches long was the table?", "36 inches", "12 inches", "3 inches", 3, LOOK(3), "The table was 36 inches long."),
        Q("How many inches make 1 foot?", "twelve", "eleven", "three", 5, LOOK(5), "12 inches make 1 foot."),
        Q("When the unit is small, what do we need?", "more of them", "fewer of them", "no unit", 6, LOOK(6),
          "When the unit is small, we need more of them."),
    ],
    grammar=[
        Q("Which word names more than one foot?", "feet", "foots", "footes", 2, LOOK(2), "Feet means more than one foot.",
          T("Some words change inside to show <b>more than one</b>. One <b>foot</b>, three <b>feet</b>.",
            "有些名词的复数是在词里面变化的。一 <b>foot</b>（英尺），三 <b>feet</b>（英尺）。")),
        Q("An inch is a small unit. A foot is a ___ unit.", "bigger", "biggest", "big more", 5, LOOK(5), "Bigger compares two things.",
          T("Add <b>er</b> to compare two things, like <b>big</b> and <b>bigger</b>.",
            "比较两样东西时在形容词后加 <b>er</b>，比如 <b>big</b>（大）和 <b>bigger</b>（更大）。")),
        Q("Maya always says the unit. Which word tells how often?", "always", "everyone", "knows", 7, LAST, "Always tells how often Maya does it.",
          T("Words like <b>always</b> and <b>sometimes</b> tell <b>how often</b> something happens.",
            "<b>always</b>（总是）和 <b>sometimes</b>（有时）这样的词告诉我们事情<b>多久发生一次</b>。")),
    ],
    vocabulary=[
        Q("‘Unit’ means ___.", "the size we measure with", "the color of a long ruler", "a big table in a room", 4, LOOK(4),
          "Inches and feet are units, the sizes we measure with."),
        Q("‘Inch’ means ___.", "a small unit of length", "a big unit of weight", "a kind of yellow ruler", 5, LOOK(5), "An inch is a small unit."),
        Q("‘Same length’ means ___.", "just as long as each other", "one is much longer than the other", "both are very short", 4, LOOK(4),
          "3 feet and 36 inches are the same length."),
    ],
)


# ================================================================ 4  Unit 4: Hops on a Number Line (2.MD.6, 2.NBT.5)
H = NL(30, 60)
Z = NL(50, 60, x0=60, x1=540)                   # zoomed in for the small hops
FERN_AT = lambda v, s=1.0, up=30: frog(H.px(v), H.y - up, s)
SMALL = "".join(H.hop(54 + k, 55 + k, "", h=12) for k in range(5))

BOOKS["hops-on-a-number-line"] = dict(
    title="Hops on a Number Line", subtitle="Adding Tens and Ones with Big and Small Hops", game="frog-jump", after="number-lines-and-lengths",
    focus=["hop", "hops", "number line", "landed", "tens", "ones"],
    pages=[
        "Fern the frog sat on 34 on a number line. She wanted to add 25.",
        "25 is 2 tens and 5 ones. Fern planned 2 big hops of ten and 5 small hops of one.",
        "Hop! Fern jumped 10 and landed on 44.",
        "Hop! She jumped 10 more and landed on 54.",
        "Then she took 5 small hops. 55, 56, 57, 58, 59.",
        "Fern landed on 59. So 34 + 25 = 59.",
        "Big hops of ten and small hops of one help us add on a number line.",
    ],
    art=[
        svg(H.draw((34, 54, 59)), H.hop(34, 44, "+10"), H.hop(44, 54, "+10"), SMALL,
            text(H.px(56.5), 250, "+5", 24, P), FERN_AT(59, 0.8, 90), text(300, 120, "34 + 25 = 59", 34, P), bg=GREEN),
        svg(H.draw((34,)), FERN_AT(34), text(300, 150, "34 + 25", 40, P), bg=GREEN),
        svg(card(60, 140, 100, 70, "10", 34), card(180, 140, 100, 70, "10", 34), text(170, 250, "2 big hops", 26, P),
            "".join(card(320 + k * 48, 150, 40, 50, "1", 24) for k in range(5)), text(430, 250, "5 small hops", 26, P), frog(600, 400, 1.3), bg=GREEN),
        svg(H.draw((34, 44)), H.hop(34, 44, "+10"), FERN_AT(44), bg=GREEN),
        svg(H.draw((34, 44, 54)), H.hop(34, 44, "+10"), H.hop(44, 54, "+10"), FERN_AT(54), bg=GREEN),
        svg(Z.draw((54, 55, 56, 57, 58, 59), every=10), Z.dot(54), "".join(Z.hop(54 + k, 55 + k, "+1", h=34) for k in range(5)),
            frog(Z.px(59), Z.y - 110, 1.0), text(300, 140, "5 small hops", 32, P), bg=GREEN),
        svg(H.draw((34, 59)), H.dot(34), H.dot(59), FERN_AT(59), text(300, 150, "34 + 25 = 59", 40, P), bg=GREEN),
        svg(H.draw((34, 44, 54, 59)), H.hop(34, 44, "big"), H.hop(44, 54, "big"), SMALL,
            text(H.px(56.5), 250, "small", 22, P), FERN_AT(59, 0.8, 90), bg=GREEN),
    ],
    comprehension=[
        Q("Where did Fern start on the number line?", "at 34", "at 25", "at 30", 1, LOOK(1), "Fern sat on 34."),
        Q("How many big hops of ten did Fern plan?", "two", "five", "three", 2, LOOK(2), "25 is 2 tens, so she planned 2 big hops."),
        Q("Where did Fern land after the first big hop?", "on 44", "on 35", "on 54", 3, LOOK(3), "Fern jumped 10 and landed on 44."),
        Q("How many small hops did Fern take?", "five", "two", "ten", 5, LOOK(5), "Then she took 5 small hops."),
        Q("What is 34 + 25?", "fifty-nine", "fifty-four", "forty-nine", 6, LOOK(6), "Fern landed on 59, so 34 + 25 = 59."),
    ],
    grammar=[
        Q("Fern ___ 10 and landed on 44.", "jumped", "jumps", "jumping", 3, LOOK(3), "Jumped tells what Fern did in the past.",
          T("Add <b>ed</b> to many action words to tell about the past, like <b>jump</b> and <b>jumped</b>.",
            "很多动作词加 <b>ed</b> 表示过去，比如 <b>jump</b>（跳）和 <b>jumped</b>（跳了）。")),
        Q("Which word names more than one hop?", "hops", "hop", "hopes", 2, LOOK(2), "Hops ends with s, so it means more than one hop.",
          T("Add <b>s</b> to show <b>more than one</b>. One <b>hop</b>, two <b>hops</b>. Be careful, <b>hopes</b> is a different word.",
            "加 <b>s</b> 表示<b>不止一个</b>。一次 <b>hop</b>（跳），两次 <b>hops</b>。注意 <b>hopes</b> 是另一个词（希望）。")),
        Q("Fern planned 2 ___ hops of ten.", "big", "bigly", "bigs", 2, LOOK(2), "Big describes the hops.",
          T("A <b>describing word</b> tells more about a naming word, like <b>big</b> hops and <b>small</b> hops.",
            "<b>形容词</b>描述名词，比如 <b>big</b> hops（大跳）和 <b>small</b> hops（小跳）。")),
    ],
    vocabulary=[
        Q("‘Number line’ means ___.", "a line with numbers in order", "a line of children at school", "a list of phone numbers", 1, LOOK(1),
          "Fern sat on 34 on a number line."),
        Q("‘Landed’ means ___.", "came down at a spot", "flew far away from it", "stood very still", 3, LOOK(3), "Fern jumped and landed on 44."),
        Q("‘Planned’ means ___.", "thought about what to do first", "forgot all about what to do", "did it all very fast", 2, LOOK(2),
          "Fern planned her hops before she jumped."),
    ],
)


# ================================================================ 5  Unit 4: Jump Back to Subtract (2.MD.6, 2.NBT.5)
J = NL(20, 55)
KIM = lambda x=640: kid(x, 450, "#9a6ad0", long_hair=True)

BOOKS["jump-back-to-subtract"] = dict(
    title="Jump Back to Subtract", subtitle="Subtracting on a Number Line, One Step at a Time", game="frog-jump", after="hops-on-a-number-line",
    focus=["jump", "jumped", "back", "number line", "subtract", "landed"],
    pages=[
        "Kim wanted to find 52 − 28. She put her finger on 52 on a number line.",
        "28 is 2 tens and 8 ones. Kim would jump back 2 tens, then 8 ones.",
        "She jumped back 10 to 42, then back 10 more to 32.",
        "Next she jumped back 2 to land on 30, a ten.",
        "She still had 6 to go, because 2 and 6 make 8. She jumped back 6 to 24.",
        "Kim landed on 24. So 52 − 28 = 24.",
        "Jumping back on a number line helps us subtract big numbers step by step.",
    ],
    art=[
        svg(J.draw((52, 42, 32, 30, 24)), J.hop(52, 42, "−10"), J.hop(42, 32, "−10"), J.hop(32, 30, "−2", h=26), J.hop(30, 24, "−6"), J.dot(24),
            text(300, 120, "52 − 28 = 24", 34, P), KIM(), bg=LILAC),
        svg(J.draw((52,)), J.dot(52), text(300, 150, "52 − 28", 40, P), KIM(), bg=LILAC),
        svg(card(60, 140, 100, 70, "10", 34), card(180, 140, 100, 70, "10", 34), text(170, 250, "2 tens", 26, P),
            card(330, 140, 100, 70, "8", 34), text(380, 250, "8 ones", 26, P), text(300, 330, "jump back", 30, P), KIM(), bg=LILAC),
        svg(J.draw((52, 42, 32)), J.hop(52, 42, "−10"), J.hop(42, 32, "−10"), J.dot(32), KIM(), bg=LILAC),
        svg(J.draw((52, 42, 32, 30)), J.hop(52, 42, "−10"), J.hop(42, 32, "−10"), J.hop(32, 30, "−2", h=26), J.dot(30), KIM(), bg=LILAC),
        svg(J.draw((52, 42, 32, 30, 24)), J.hop(52, 42, "−10"), J.hop(42, 32, "−10"), J.hop(32, 30, "−2", h=26), J.hop(30, 24, "−6"), J.dot(24),
            text(300, 120, "2 and 6 make 8", 30, P), KIM(), bg=LILAC),
        svg(J.draw((52, 24)), J.dot(52), J.dot(24), text(300, 150, "52 − 28 = 24", 40, P), KIM(), bg=LILAC),
        svg(J.draw((52, 42, 32, 30, 24)), J.hop(52, 42, "1"), J.hop(42, 32, "2"), J.hop(32, 30, "3", h=26), J.hop(30, 24, "4"), J.dot(24),
            text(300, 120, "step by step", 32, P), KIM(), bg=LILAC),
    ],
    comprehension=[
        Q("Where did Kim put her finger first?", "on 52", "on 28", "on 24", 1, LOOK(1), "She put her finger on 52."),
        Q("How many tens did Kim jump back?", "two", "eight", "five", 2, LOOK(2), "28 is 2 tens, so she jumped back 2 tens."),
        Q("Where did Kim land after two jumps of ten?", "on 32", "on 42", "on 30", 3, LOOK(3), "She jumped back 10 to 42, then back 10 more to 32."),
        Q("Why did Kim jump back 2 first?", "to land on 30, a ten", "to get back to 52", "because 2 is the biggest", 4, LOOK(4),
          "She jumped back 2 to land on 30, a ten."),
        Q("What is 52 − 28?", "twenty-four", "thirty-four", "twenty-six", 6, LOOK(6), "Kim landed on 24."),
    ],
    grammar=[
        Q("She ___ had 6 to go.", "still", "stills", "stilled", 5, LOOK(5), "Still means there was more to do.",
          T("<b>Still</b> tells us something is not finished yet.",
            "<b>still</b> 表示事情<b>还没有</b>做完。")),
        Q("Kim ___ jump back 2 tens, then 8 ones.", "would", "woulds", "wooding", 2, LOOK(2), "Would tells what Kim planned to do.",
          T("<b>Would</b> tells what someone planned to do next.",
            "<b>would</b> 表示某人<b>打算</b>接下来做什么。")),
        Q("Which word joins two parts in “2 and 6 make 8”?", "and", "make", "six", 5, LOOK(5), "And joins 2 and 6.",
          T("<b>And</b> joins two things, like <b>2 and 6</b>.",
            "<b>and</b> 把两样东西连在一起，比如 <b>2 and 6</b>（2 和 6）。")),
    ],
    vocabulary=[
        Q("‘Jump back’ on a number line means ___.", "to move to smaller numbers", "to move to bigger numbers", "to stay on the same number", 2, LOOK(2),
          "Kim jumped back from 52 to smaller numbers."),
        Q("‘Step by step’ means ___.", "one small part at a time", "all at once very fast", "with both of your eyes closed", 7, LAST,
          "Kim subtracted step by step, one part at a time."),
        Q("‘To go’ in “6 to go” means ___.", "still left to do", "time to leave home", "already finished", 5, LOOK(5),
          "She still had 6 to go, 6 more to jump back."),
    ],
)


# ================================================================ 6  Unit 4: The Ribbon Problem (2.MD.5)
R = NL(0, 45, x0=60, x1=540, y=320)
RED, BLU = "#e64a4a", "#4a90d9"


def ribbon(a, b, fill, y=None, h=26):
    y = y if y is not None else R.y - 80
    return rect(R.px(a), y, R.px(b) - R.px(a), h, fill, "#3a3a3a", 2, 6)


def bow(x, y):
    return (poly([(x, y), (x - 22, y - 16), (x - 22, y + 16)], "#f4b942", "#a07a00", 2)
            + poly([(x, y), (x + 22, y - 16), (x + 22, y + 16)], "#f4b942", "#a07a00", 2) + circle(x, y, 6, "#f4b942", "#a07a00", 2))


NORA = lambda x=640: kid(x, 450, "#e8823a", long_hair=True)
HIGH = (ribbon(0, 18, RED, 120) + ribbon(18, 45, BLU, 120)
        + "".join(line(R.px(v), 146, R.px(v), R.y - 14, "#9a90b0", 2) for v in (0, 18, 45)))
RIB = ribbon(0, 18, RED, 180) + ribbon(18, 45, BLU, 180) + bow(R.px(18), 193)

BOOKS["the-ribbon-problem"] = dict(
    title="The Ribbon Problem", subtitle="Finding a Missing Length on a Number Line", game="frog-jump", after="jump-back-to-subtract",
    focus=["ribbon", "centimeters", "length", "missing", "number line"],
    pages=[
        "Nora tied a red ribbon and a blue ribbon together. The long ribbon was 45 centimeters.",
        "The red ribbon was 18 centimeters. How long was the blue ribbon?",
        "Nora wrote 18 + ? = 45. She needed to find the missing part.",
        "She put the ribbon on a number line. The red part went from 0 to 18.",
        "She jumped from 18 to 20, then from 20 to 40, then from 40 to 45. That is 2 and 20 and 5.",
        "2 and 20 and 5 make 27. The blue ribbon was 27 centimeters.",
        "Nora checked. 18 + 27 = 45. A number line helps us find a missing length.",
    ],
    art=[
        svg(RIB, text(R.px(9), 160, "18 cm", 24, P), text(R.px(31.5), 160, "27 cm", 24, P), R.draw((18,), every=10, small=5), NORA(), bg=CREAM),
        svg(RIB, line(R.px(0), 240, R.px(45), 240, P, 4), line(R.px(0), 228, R.px(0), 252, P, 4), line(R.px(45), 228, R.px(45), 252, P, 4),
            text(300, 280, "45 centimeters", 28, P), NORA(), bg=CREAM),
        svg(RIB, text(R.px(9), 160, "18 cm", 26, P), text(R.px(31.5), 160, "? cm", 26, P), line(R.px(0), 240, R.px(45), 240, P, 4),
            line(R.px(0), 228, R.px(0), 252, P, 4), line(R.px(45), 228, R.px(45), 252, P, 4), text(300, 280, "45 cm in all", 28, P), NORA(), bg=CREAM),
        svg(card(120, 170, 340, 90, "18 + ? = 45", 42), text(290, 320, "find the missing part", 28, P), NORA(), bg=CREAM),
        svg(ribbon(0, 18, RED, 250), ribbon(18, 45, BLU, 250), R.draw((0, 18), every=10, small=1), text(R.px(9), 235, "red", 22, P), NORA(), bg=CREAM),
        svg(HIGH, R.draw((18, 20, 40, 45), every=10, small=1),
            R.hop(18, 20, "+2", h=36), R.hop(20, 40, "+20", h=64), R.hop(40, 45, "+5", h=36), NORA(), bg=CREAM),
        svg(HIGH, R.draw((18, 45), every=10, small=1), text(R.px(31.5), 100, "27 cm", 30, P), text(300, 425, "2 and 20 and 5 make 27", 28, P),
            NORA(), bg=CREAM),
        svg(RIB, text(R.px(9), 160, "18 cm", 24, P), text(R.px(31.5), 160, "27 cm", 24, P), text(300, 300, "18 + 27 = 45", 40, P), NORA(), bg=CREAM),
    ],
    comprehension=[
        Q("How long was the long ribbon?", "45 centimeters", "18 centimeters", "27 centimeters", 1, LOOK(1), "The long ribbon was 45 centimeters."),
        Q("How long was the red ribbon?", "18 centimeters", "45 centimeters", "20 centimeters", 2, LOOK(2), "The red ribbon was 18 centimeters."),
        Q("What did Nora need to find?", "the missing part", "the red part", "a new ribbon", 3, LOOK(3), "She needed to find the missing part."),
        Q("Where did the red part go on the number line?", "from 0 to 18", "from 18 to 45", "from 20 to 40", 4, LOOK(4),
          "The red part went from 0 to 18."),
        Q("How long was the blue ribbon?", "27 centimeters", "25 centimeters", "63 centimeters", 6, LOOK(6), "The blue ribbon was 27 centimeters."),
    ],
    grammar=[
        Q("Nora ___ a red ribbon and a blue ribbon together.", "tied", "tie", "tying", 1, LOOK(1), "Tied tells what Nora did in the past.",
          T("For action words that end in <b>e</b>, just add <b>d</b> for the past. <b>Tie</b>, <b>tied</b>.",
            "以 <b>e</b> 结尾的动作词，过去式只加 <b>d</b>。<b>tie</b>（系），<b>tied</b>（系了）。")),
        Q("Which sentence asks a question?", "How long was the blue ribbon?", "The red ribbon was 18 centimeters.", "The long ribbon was 45 centimeters.", 2, LOOK(2),
          "It ends with a question mark.",
          T("A <b>question</b> asks something and ends with a <b>question mark</b>.",
            "<b>问句</b>是在问问题，句末用<b>问号</b>。")),
        Q("The red ribbon was 18 centimeters. Which word tells the color?", "red", "ribbon", "was", 2, LOOK(2), "Red tells the color of the ribbon.",
          T("A <b>color word</b> describes a thing, like the <b>red</b> ribbon and the <b>blue</b> ribbon.",
            "<b>颜色词</b>描述东西，比如 <b>red</b> ribbon（红丝带）和 <b>blue</b> ribbon（蓝丝带）。")),
    ],
    vocabulary=[
        Q("‘Centimeter’ means ___.", "a small unit of length", "a kind of pretty ribbon", "a big jump forward", 1, LOOK(1),
          "The long ribbon was 45 centimeters long."),
        Q("‘Missing’ means ___.", "not known yet", "tied in a bow", "colored red", 3, LOOK(3), "She needed to find the missing part."),
        Q("‘Checked’ means ___.", "made sure it was right", "made the ribbon longer", "threw the ribbon away", 7, LAST, "Nora checked that 18 + 27 = 45."),
    ],
)


# ================================================================ 7  Unit 5: Three Ways to Write a Number (2.NBT.3)
LIAM = lambda x=630: kid(x, 450, "#3aa06a")
HX, TX, OX = 50, 270, 390          # where hundreds, tens and ones sit


def number_blocks(h, t, o, y=120):
    return hundreds(HX, y, h) + tens(TX, y, [OLD] * t) + ones(OX, y, [OLD] * o, per=3, gap=24)


def pv_chart(h, t, o, x=60, y=140):
    out = ""
    for i, (name, d) in enumerate((("hundreds", h), ("tens", t), ("ones", o))):
        out += rect(x + i * 160, y, 150, 60, "#ffffff", "#8a80a8", 3, 6) + text(x + i * 160 + 75, y + 40, name, 22, INK)
        out += rect(x + i * 160, y + 60, 150, 100, "#ffffff", "#8a80a8", 3, 6) + text(x + i * 160 + 75, y + 135, str(d), 60, P)
    return out


BOOKS["three-ways-to-write-a-number"] = dict(
    title="Three Ways to Write a Number", subtitle="Digits, Words, and Expanded Form", game="block-city", after="which-number-is-greater",
    focus=["hundreds", "tens", "ones", "words", "expanded form", "digits"],
    pages=[
        "Liam built a number with blocks. He used 3 hundreds, 5 tens, and 2 ones.",
        "He wrote the number with digits. It is 352. The 3 is in the hundreds place.",
        "Liam can also write it in words, three hundred fifty-two.",
        "He can write it in expanded form, too. 352 = 300 + 50 + 2.",
        "Digits, words, and expanded form all show the same number.",
        "Then Liam built 408. It has 4 hundreds, 0 tens, and 8 ones. In words, it is four hundred eight.",
        "408 = 400 + 8. The zero holds the tens place, so the 4 stays in the hundreds place.",
    ],
    art=[
        svg(number_blocks(3, 5, 2), card(110, 330, 360, 64, "three hundred fifty-two", 26), text(500, 160, "352", 44, P), LIAM(), bg=BLUE),
        svg(number_blocks(3, 5, 2), text(150, 345, "3 hundreds", 24, P), text(320, 345, "5 tens", 24, P), text(430, 345, "2 ones", 24, P), LIAM(), bg=BLUE),
        svg(pv_chart(3, 5, 2), LIAM(), bg=BLUE),
        svg(card(60, 180, 500, 90, "three hundred fifty-two", 38), LIAM(), bg=BLUE),
        svg(card(40, 180, 120, 80, "300", 38), text(180, 232, "+", 36, INK), card(200, 180, 110, 80, "50", 38), text(330, 232, "+", 36, INK),
            card(350, 180, 90, 80, "2", 38), text(300, 330, "352 = 300 + 50 + 2", 32, P), LIAM(), bg=BLUE),
        svg(card(60, 110, 200, 70, "352", 38), card(60, 200, 480, 70, "three hundred fifty-two", 30), card(60, 290, 330, 70, "300 + 50 + 2", 34),
            text(420, 160, "same number", 28, P), LIAM(), bg=BLUE),
        svg(hundreds(HX, 120, 4), mark(TX - 10, 120, 90, 110, "0 tens", lx=TX + 35, ly=108), ones(OX, 130, [OLD] * 8, per=3, gap=24),
            text(150, 360, "4 hundreds", 24, P), text(OX + 24, 230, "8 ones", 24, P), card(260, 300, 300, 60, "four hundred eight", 26), LIAM(), bg=BLUE),
        svg(pv_chart(4, 0, 8), text(300, 350, "408 = 400 + 8", 34, P), LIAM(), bg=BLUE),
    ],
    comprehension=[
        Q("How many hundreds did Liam use for 352?", "three", "five", "seven", 1, LOOK(1), "He used 3 hundreds."),
        Q("In 352, what place is the 3 in?", "the hundreds place", "the tens place", "the ones place", 2, LOOK(2), "The 3 is in the hundreds place."),
        Q("How do we write 352 in words?", "three hundred fifty-two", "three hundred twenty-five", "three fifty two hundred", 3, LOOK(3),
          "352 in words is three hundred fifty-two."),
        Q("What is 352 in expanded form?", "300 + 50 + 2", "3 + 5 + 2", "30 + 500 + 2", 4, LOOK(4), "352 = 300 + 50 + 2."),
        Q("How many tens does 408 have?", "zero", "four", "eight", 6, LOOK(6), "408 has 4 hundreds, 0 tens, and 8 ones."),
    ],
    grammar=[
        Q("Liam ___ a number with blocks.", "built", "builded", "builds", 1, LOOK(1), "Built is the past of build.",
          T("Some action words change their ending in the past. Today I <b>build</b>. Yesterday I <b>built</b>.",
            "有些动作词的过去式会改变结尾。今天我 <b>build</b>（搭），昨天我 <b>built</b>（搭了）。")),
        Q("He used 3 hundreds, 5 tens, ___ 2 ones.", "and", "or", "but", 1, LOOK(1), "And joins the last thing in a list.",
          T("In a list of three things, put <b>commas</b> between them and <b>and</b> before the last one.",
            "列举三样东西时，中间用<b>逗号</b>隔开，最后一样前面用 <b>and</b>。")),
        Q("Liam can ___ write it in words.", "also", "alsos", "all", 3, LOOK(3), "Also means one more way.",
          T("<b>Also</b> and <b>too</b> mean <b>one more</b> thing, as well.",
            "<b>also</b> 和 <b>too</b> 都表示<b>也</b>，再多一样。")),
    ],
    vocabulary=[
        Q("‘Digits’ means ___.", "the number signs 0 to 9", "the words for numbers", "the blocks for hundreds", 2, LOOK(2),
          "Liam wrote 352 with digits."),
        Q("‘Expanded form’ means ___.", "a number shown as a sum of its parts", "a number written in very big letters", "a number that keeps getting bigger", 4, LOOK(4),
          "352 = 300 + 50 + 2 is expanded form."),
        Q("‘Holds the place’ means ___.", "keeps the spot so digits stay put", "picks the number up and holds it", "writes the number very small", 7, LAST,
          "The zero holds the tens place, so the 4 stays in the hundreds place."),
    ],
)


# ================================================================ 8  Unit 7: Subtracting Bigger Numbers (2.NBT.7)
ELLA = lambda x=662: kid(x, 450, "#e65a7a", long_hair=True)
# The written method again, with a hundreds column: 423 on top (blue), 158 under it (orange), a minus sign,
# a line, the answer under the line. Blocks taken away are crossed out on top and in 158 together.
HC, TC, OCX = 56, 212, 436                # left edge of the hundreds, tens and ones columns
RY = (74, 204, 348)                       # top of each row
FS, SW, SH, CS, CG = 56, 13, 104, 18, 23  # flat size, stick width and height, cube size and gap


def flats(r, n, fill=OLD, crossed=()):
    out = ""
    for k in range(n):
        x, y = HC + (k % 2) * (FS + 6), RY[r] + (k // 2) * (FS + 6)
        out += hundred(x, y, fill, FS) + (cross(x, y, FS, FS) if k in crossed else "")
    return out


def sticks(r, cols, crossed=()):
    """sticks of ten; the crossed ones (side by side) get one big cross over the group"""
    out = "".join(ten(TC + k * 18, RY[r], c, w=SW, h=SH) for k, c in enumerate(cols))
    if crossed:
        a, b = min(crossed), max(crossed)
        out += cross(TC + a * 18, RY[r], (b - a) * 18 + SW, SH)
    return out


def cubes(r, cols, crossed=(), start=0):
    out = ""
    for k, c in enumerate(cols):
        q = k + start
        x, y = OCX + (q % 5) * CG, RY[r] + (q // 5) * CG
        out += rect(x, y, CS, CS, c, "#3a3a3a", 2, 3) + (cross(x, y, CS, CS) if k in crossed else "")
    return out


def hframe(heads=("hundreds", "tens", "ones"), hc=INK, answer=""):
    return (text(HC + 59, 58, heads[0], 22, hc) + text(TC + 100, 58, heads[1], 22, hc) + text(OCX + 55, 58, heads[2], 22, hc)
            + line(198, 66, 198, 470, "#b8b0c8", 3) + line(422, 66, 422, 470, "#b8b0c8", 3)
            + text(26, RY[1] + 70, "−", 56, INK) + line(14, 330, 560, 330, INK, 5)
            + text(598, RY[0] + 64, "423", 28, P) + text(598, RY[1] + 64, "158", 28, SUB) + (text(598, RY[2] + 64, answer, 28, P) if answer else ""))


B158 = lambda h=(), t=(), o=(): flats(1, 1, SUB, h) + sticks(1, [SUB] * 5, t) + cubes(1, [SUB] * 8, o)
ONES_AFTER = cubes(0, [OLD] * 3) + cubes(0, [OLD] * 10, start=5, crossed=range(2, 10))    # 8 of the new ones crossed, 5 left
ONES_BOX = mark(OCX - 5, RY[0] + CG - 5, 5 * CG + 5, 2 * CG + 5, "", size=1)
TENS_BOX = mark(TC + 18 - 5, RY[0] - 5, 10 * 18 + 5, SH + 10, "", size=1)
TENS_AFTER = sticks(0, [OLD] + [OLD] * 10, crossed=range(6, 11)) + TENS_BOX                # 5 of the new tens crossed, 6 left
DONE = (flats(0, 3, crossed=(2,)) + TENS_AFTER + ONES_AFTER + ONES_BOX + B158(h=(0,), t=range(5), o=range(8))
        + flats(2, 2) + sticks(2, [OLD] * 6) + cubes(2, [OLD] * 5))


BOOKS["subtracting-bigger-numbers"] = dict(
    title="Subtracting Bigger Numbers", subtitle="Breaking Hundreds and Tens to Subtract Within 1000", game="block-city", after="mentally-adding-and-subtracting-10-or-100",
    unit=7, focus=["hundreds", "tens", "ones", "broke", "take away"],
    pages=[
        "Ella had 423 blocks. She had 4 hundreds, 2 tens, and 3 ones. She needed to take away 158.",
        "First the ones. 3 ones were not enough to take away 8. Ella broke 1 ten into 10 ones. Now she had 1 ten and 13 ones.",
        "She took away 8 ones. 5 ones were left.",
        "Next the tens. 1 ten was not enough to take away 5 tens. She broke 1 hundred into 10 tens. Now she had 3 hundreds and 11 tens.",
        "She took away 5 tens. 6 tens were left.",
        "Last the hundreds. She took away 1 hundred. 2 hundreds were left.",
        "2 hundreds, 6 tens, and 5 ones make 265. So 423 − 158 = 265.",
    ],
    art=[
        svg(hframe(answer="265"), DONE, ELLA(), bg=GREEN),
        svg(hframe(), flats(0, 4), sticks(0, [OLD] * 2), cubes(0, [OLD] * 3), B158(), ELLA(), bg=GREEN),
        svg(hframe(heads=("4 hundreds", "1 ten", "13 ones"), hc=P), flats(0, 4), sticks(0, [OLD]), cubes(0, [OLD] * 3), cubes(0, [OLD] * 10, start=5),
            ONES_BOX, ghost(TC + 18, RY[0], SW, SH), curve_arrow(TC + 18 + SW + 6, RY[0] + 20, 330, RY[0] - 14, OCX - 10, RY[0] + CG + 20),
            B158(), text(280, 495, "1 ten broke into 10 ones", 26, P), ELLA(), bg=GREEN),
        svg(hframe(), text(280, 495, "5 ones left", 28, P), flats(0, 4), sticks(0, [OLD]), ONES_AFTER, ONES_BOX, B158(o=range(8)), cubes(2, [OLD] * 5), ELLA(), bg=GREEN),
        svg(hframe(heads=("3 hundreds", "11 tens", "ones"), hc=P), flats(0, 3), ghost(HC + FS + 6, RY[0] + FS + 6, FS, FS), sticks(0, [OLD] * 11), TENS_BOX,
            curve_arrow(HC + 2 * FS + 10, RY[0] + FS + 34, 196, RY[0] + 60, TC + 8, RY[0] + 70), ONES_AFTER, ONES_BOX, B158(o=range(8)),
            cubes(2, [OLD] * 5), text(280, 495, "1 hundred broke into 10 tens", 26, P), ELLA(), bg=GREEN),
        svg(hframe(), text(280, 495, "6 tens left", 28, P), flats(0, 3), TENS_AFTER, ONES_AFTER, ONES_BOX, B158(t=range(5), o=range(8)), sticks(2, [OLD] * 6), cubes(2, [OLD] * 5),
            ELLA(), bg=GREEN),
        svg(hframe(), DONE, text(280, 495, "2 hundreds left", 28, P), ELLA(), bg=GREEN),
        svg(hframe(answer="265"), DONE, text(280, 497, "423 − 158 = 265", 32, P), ELLA(), bg=GREEN),
    ],
    comprehension=[
        Q("How many blocks did Ella have at first?", "423", "158", "265", 1, LOOK(1), "Ella had 423 blocks."),
        Q("What did Ella do first?", "worked on the ones", "worked on the hundreds", "counted all the blocks", 2, LOOK(2), "First the ones."),
        Q("How many ones were left after she took away 8?", "five", "eight", "thirteen", 3, LOOK(3), "She took away 8 ones. 5 ones were left."),
        Q("What did Ella break to get more tens?", "1 hundred", "1 ten", "13 ones", 4, LOOK(4), "She broke 1 hundred into 10 tens."),
        Q("What is 423 − 158?", "265", "275", "335", 7, LAST, "2 hundreds, 6 tens, and 5 ones make 265."),
    ],
    grammar=[
        Q("First the ones. Next the tens. ___ the hundreds.", "Last", "Lost", "Least", 6, LOOK(6), "Last tells the final step.",
          T("<b>First</b>, <b>next</b>, and <b>last</b> tell the <b>order</b> of steps.",
            "<b>first</b>（首先）、<b>next</b>（然后）、<b>last</b>（最后）告诉我们步骤的<b>顺序</b>。")),
        Q("3 ones ___ not enough to take away 8.", "were", "was", "is", 2, LOOK(2), "We use were with more than one.",
          T("Use <b>was</b> for one thing and <b>were</b> for more than one in the past.",
            "过去时，一个东西用 <b>was</b>，不止一个用 <b>were</b>。")),
        Q("She ___ away 5 tens.", "took", "taked", "takes", 5, LOOK(5), "Took is the past of take.",
          T("Some action words change in the past. Today I <b>take</b>. Yesterday I <b>took</b>.",
            "有些动作词的过去式不规则。今天我 <b>take</b>（拿），昨天我 <b>took</b>（拿了）。")),
    ],
    vocabulary=[
        Q("‘Not enough’ means ___.", "too few to do it", "more than we need", "just the right amount", 2, LOOK(2), "3 ones were not enough to take away 8."),
        Q("‘Hundred’ means ___.", "ten tens together", "ten ones together", "a stick of ten", 4, LOOK(4), "She broke 1 hundred into 10 tens."),
        Q("‘Were left’ means ___.", "were still there", "were taken away", "were added on", 3, LOOK(3), "5 ones were left, still there."),
    ],
)


# ================================================================ 9  Unit 7: Subtract, Then Check by Adding (2.NBT.7, 2.NBT.9)
RAVI = lambda x=630: kid(x, 450, "#3a7ac0")
BX0, BX1 = 50, 550
CUT = BX0 + (BX1 - BX0) * 128 / 352


def whole(y=130, label="352 pages"):
    return rect(BX0, y, BX1 - BX0, 56, "#ffffff", "#8a80a8", 3, 8) + text((BX0 + BX1) / 2, y + 38, label, 26, INK)


def parts(y=210, left="128 read", right="224 left", rq=False):
    return (rect(BX0, y, CUT - BX0, 56, "#cfe3f7", "#4a90d9", 3, 8) + text((BX0 + CUT) / 2, y + 38, left, 24, INK)
            + rect(CUT, y, BX1 - CUT, 56, "#fde2c4" if not rq else "#ffffff", "#f39c34", 3, 8) + text((CUT + BX1) / 2, y + 38, right, 24, INK))


def column(x, y, a, b, op, ans=None, carry=None):
    """a written sum, digits in columns"""
    out = ""
    for i, d in enumerate(a):
        out += text(x + i * 44, y, d, 42, INK)
    out += text(x - 50, y + 56, op, 42, INK)
    for i, d in enumerate(b):
        out += text(x + i * 44, y + 56, d, 42, INK)
    out += line(x - 70, y + 74, x + 110, y + 74, INK, 4)
    if ans:
        for i, d in enumerate(ans):
            if d != " ":
                out += text(x + i * 44, y + 126, d, 42, P)
    if carry:
        out += text(x + carry * 44, y - 46, "1", 28, NEW)
    return out


def bookpile(x, y):
    return rect(x, y, 70, 92, "#e64a4a", "#8a1f1f", 3, 6) + rect(x + 8, y + 8, 54, 76, "#ffffff", "#e6c0c0", 2, 3) + text(x + 35, y + 54, "352", 18, INK)


BOOKS["subtract-then-check-by-adding"] = dict(
    title="Subtract, Then Check by Adding", subtitle="Adding and Subtracting Undo Each Other", game="block-city", after="subtracting-bigger-numbers",
    unit=7, focus=["subtracted", "check", "checked", "adding", "whole", "part"],
    pages=[
        "Ravi's book had 352 pages. He read 128 pages. How many pages were left to read?",
        "Ravi subtracted. 352 − 128 = 224.",
        "Was he right? Ravi checked by adding. The part he read and the part left should make the whole book.",
        "He added 224 + 128. 4 ones and 8 ones make 12 ones, so he made a new ten.",
        "Then 2 tens, 2 tens, and the new ten make 5 tens. 2 hundreds and 1 hundred make 3 hundreds.",
        "224 + 128 = 352. That was the whole book, so his answer was right.",
        "Adding and subtracting undo each other. We can check one with the other.",
    ],
    art=[
        svg(whole(), parts(), column(240, 340, "352", "128", "−", None), bookpile(470, 300), RAVI(), bg=SAND),
        svg(whole(), parts(right="? left", rq=True), bookpile(260, 300), RAVI(), bg=SAND),
        svg(column(220, 170, "352", "128", "−", "224"), RAVI(), bg=SAND),
        svg(parts(130, right="224 left"), whole(250, "352, the whole book"), text(300, 360, "part + part = whole", 28, P), RAVI(), bg=SAND),
        svg(column(220, 170, "224", "128", "+", "  2", carry=1), text(470, 210, "4 + 8 = 12", 26, P), text(470, 250, "a new ten", 26, NEW), RAVI(), bg=SAND),
        svg(column(220, 170, "224", "128", "+", "352", carry=1), text(470, 210, "5 tens", 26, P), text(470, 250, "3 hundreds", 26, P), RAVI(), bg=SAND),
        svg(parts(130, right="224 left"), whole(250, "352, the whole book"), text(300, 360, "224 + 128 = 352", 34, P), RAVI(), bg=SAND),
        svg(card(40, 130, 520, 80, "352 − 128 = 224", 40), card(40, 250, 520, 80, "224 + 128 = 352", 40), text(300, 380, "undo each other", 28, P),
            RAVI(), bg=SAND),
    ],
    comprehension=[
        Q("How many pages did Ravi's book have?", "352", "128", "224", 1, LOOK(1), "Ravi's book had 352 pages."),
        Q("How many pages did Ravi read?", "128", "352", "224", 1, LOOK(1), "He read 128 pages."),
        Q("How did Ravi check his answer?", "by adding", "by guessing", "by reading again", 3, LOOK(3), "Ravi checked by adding."),
        Q("Why did Ravi make a new ten?", "4 ones and 8 ones make 12 ones", "2 tens and 2 tens make 4 tens", "he had too many hundreds", 4, LOOK(4),
          "4 ones and 8 ones make 12 ones, so he made a new ten."),
        Q("How did Ravi know his answer was right?", "the sum was the whole book", "the sum was very small", "a friend told him", 6, LOOK(6),
          "224 + 128 = 352, the whole book."),
    ],
    grammar=[
        Q("Which word shows the book belongs to Ravi?", "Ravi's", "Ravis", "Ravi", 1, LOOK(1), "Ravi's shows the book is his.",
          T("Add <b>’s</b> to a name to show something <b>belongs</b> to that person, like <b>Ravi’s book</b>.",
            "在名字后面加 <b>’s</b> 表示东西<b>属于</b>这个人，比如 <b>Ravi’s book</b>（Ravi 的书）。")),
        Q("Was he right? What kind of sentence is this?", "a question", "an order", "a list", 3, LOOK(3), "It ends with a question mark.",
          T("A <b>question</b> often starts with a word like <b>was</b> or <b>how</b> and ends with a question mark.",
            "<b>问句</b>常常用 <b>was</b> 或 <b>how</b> 这样的词开头，句末用问号。")),
        Q("He read 128 pages. What does read mean here?", "read in the past", "read in the future", "read right now", 1, LOOK(1),
          "Here read tells what Ravi already did.",
          T("<b>Read</b> looks the same now and in the past. In the past it sounds like <b>red</b>.",
            "<b>read</b> 的现在式和过去式写法一样，但过去式读起来像 <b>red</b>。")),
    ],
    vocabulary=[
        Q("‘Check’ means ___.", "to make sure it is right", "to do it all much faster", "to write it much bigger", 3, LOOK(3), "Ravi checked by adding."),
        Q("‘Whole’ means ___.", "all of it together", "just one small part", "half of it", 3, LOOK(3), "The two parts make the whole book."),
        Q("‘Undo’ means ___.", "to go back to how it was", "to do it two times", "to stop for a rest", 7, LAST,
          "Adding and subtracting undo each other."),
    ],
)


# ================================================================ 10  Unit 8: Add the Rows (2.OA.4)
def carrot(x, y):
    return (poly([(x - 11, y - 14), (x + 11, y - 14), (x, y + 20)], "#f39c34", "#a0591a", 2)
            + poly([(x - 8, y - 14), (x - 12, y - 28), (x, y - 16), (x + 12, y - 28), (x + 8, y - 14)], "#3aa06a", "#1f6a40", 2))


def tomato(x, y):
    return circle(x, y, 14, "#e64a4a", "#9a2020", 2) + poly([(x - 8, y - 12), (x, y - 8), (x + 8, y - 12), (x, y - 18)], "#3aa06a", "#1f6a40", 2)


AX, AY, AG = 120, 150, 70        # carrot array


def carrots(r=3, c=4):
    out = rect(AX - 50, AY - 50, c * AG + 30, r * AG + 30, "#a8784a", "#6a4520", 3, 10)
    for i in range(r):
        out += row(c, AX, AY + i * AG, AG, carrot)
    return out


def row_box(i, label, c=4):
    return mark(AX - 38, AY + i * AG - 32, c * AG + 6, 62, "", size=1) + text(AX + c * AG + 10, AY + i * AG + 10, label, 26, P)


def col_box(j, label, r=3):
    return mark(AX + j * AG - 30, AY - 40, 60, r * AG + 10, "", size=1) + text(AX + j * AG, AY + r * AG + 2, label, 24, P)


GRANDMA = lambda x=640: adult(x, 440, "#9a6ad0", "#d8d8d8", long_hair=True)
JUN = lambda x=630: kid(x, 450, "#3aa06a")

BOOKS["add-the-rows"] = dict(
    title="Add the Rows", subtitle="Using Repeated Addition to Count an Array", game="veggie-garden", after="rows-and-columns",
    focus=["rows", "row", "columns", "array", "carrots", "tomatoes"],
    pages=[
        "Grandma planted carrots in her garden. She made 3 rows with 4 carrots in each row.",
        "Jun counted one row at a time. The first row had 4 carrots.",
        "Two rows had 4 + 4 = 8 carrots.",
        "Three rows had 4 + 4 + 4 = 12 carrots.",
        "Then Jun counted by columns. There were 4 columns with 3 carrots in each. 3 + 3 + 3 + 3 = 12.",
        "Next, Grandma planted 5 rows of tomatoes with 5 in each row. Jun added 5 + 5 + 5 + 5 + 5 = 25.",
        "An array has equal rows. We can add the rows to find how many in all.",
    ],
    art=[
        svg(carrots(), text(270, 400, "4 + 4 + 4 = 12", 32, P), JUN(), bg=GREEN),
        svg(carrots(), GRANDMA(), bg=GREEN),
        svg(carrots(), row_box(0, "4"), JUN(), bg=GREEN),
        svg(carrots(), row_box(0, "4"), row_box(1, "4"), text(270, 400, "4 + 4 = 8", 32, P), JUN(), bg=GREEN),
        svg(carrots(), row_box(0, "4"), row_box(1, "4"), row_box(2, "4"), text(270, 400, "4 + 4 + 4 = 12", 32, P), JUN(), bg=GREEN),
        svg(carrots(), "".join(col_box(j, "3") for j in range(4)), text(270, 420, "3 + 3 + 3 + 3 = 12", 30, P), JUN(), bg=GREEN),
        svg(rect(60, 80, 300, 300, "#a8784a", "#6a4520", 3, 10), "".join(row(5, 100, 115 + i * 56, 56, tomato) for i in range(5)),
            "".join(text(390, 125 + i * 56, "5", 26, P) for i in range(5)), text(230, 420, "5 + 5 + 5 + 5 + 5 = 25", 28, P), GRANDMA(), bg=GREEN),
        svg(carrots(), row_box(0, "4"), row_box(1, "4"), row_box(2, "4"), text(270, 400, "equal rows", 32, P), JUN(), GRANDMA(560), bg=GREEN),
    ],
    comprehension=[
        Q("What did Grandma plant first?", "carrots", "tomatoes", "apples", 1, LOOK(1), "Grandma planted carrots."),
        Q("How many carrots were in each row?", "four", "three", "five", 1, LOOK(1), "She made 3 rows with 4 carrots in each row."),
        Q("How many carrots were in two rows?", "eight", "four", "twelve", 3, LOOK(3), "Two rows had 4 + 4 = 8 carrots."),
        Q("How many carrots were in each column?", "three", "four", "twelve", 5, LOOK(5), "There were 4 columns with 3 carrots in each."),
        Q("How many tomatoes did Grandma plant?", "25", "20", "10", 6, LOOK(6), "5 + 5 + 5 + 5 + 5 = 25."),
    ],
    grammar=[
        Q("Which word names more than one tomato?", "tomatoes", "tomatos", "tomato", 6, LOOK(6), "Tomato adds es to mean more than one.",
          T("Some naming words that end in <b>o</b> add <b>es</b>, like <b>tomato</b> and <b>tomatoes</b>.",
            "一些以 <b>o</b> 结尾的名词加 <b>es</b> 变复数，比如 <b>tomato</b>（番茄）和 <b>tomatoes</b>。")),
        Q("Jun counted one row ___ a time.", "at", "on", "in", 2, LOOK(2), "One at a time is a set way to say it.",
          T("<b>One at a time</b> means doing things <b>one after another</b>.",
            "<b>one at a time</b> 表示<b>一个接一个</b>地做。")),
        Q("Grandma planted carrots. Which word is the action?", "planted", "carrots", "Grandma", 1, LOOK(1), "Planted tells what Grandma did.",
          T("An <b>action word</b> tells what someone does or did, like <b>planted</b>.",
            "<b>动作词</b>告诉我们某人做了什么，比如 <b>planted</b>（种了）。")),
    ],
    vocabulary=[
        Q("‘Row’ means ___.", "things in a line going across", "things in a line going up", "a pile of things on the ground", 2, LOOK(2), "The first row had 4 carrots going across."),
        Q("‘Column’ means ___.", "things in a line going up and down", "things in a line going across", "one thing all alone", 5, LOOK(5),
          "Jun counted by columns, going up and down."),
        Q("‘Array’ means ___.", "things in equal rows", "things in a messy pile", "things in a round ring", 7, LAST, "An array has equal rows."),
    ],
)


# ================================================================ 11  Unit 8: Partners or Not? (2.OA.3)
KC = ["#e8823a", "#3a7ac0", "#3aa06a", "#9a6ad0", "#e65a7a", "#f4b942", "#4fb0b0", "#c0563a", "#6a7ad0", "#8ab04a"]
LH = [False, True, False, True, True, False, True, False, True, False]


def child(i, x, y=430):
    return kid(x, y, KC[i % 10], s=0.75, long_hair=LH[i % 10])


def pairs(n, x0=50, y=430, pw=86, gap=22, out_label=True):
    """n children in pairs, each pair in an outline; one left over stands apart"""
    out, x = "", x0
    k = 0
    for p in range(n // 2):
        out += mark(x - 6, y - 64, pw, 102, "", size=1) + child(k, x + 18, y) + child(k + 1, x + 56, y)
        k += 2
        x += pw + gap
    if n % 2:
        out += divider(x, y - 64, y + 38) + child(k, x + 40, y) + (text(x + 40, y - 78, "1 left over", 22, P) if out_label else "")
    return out


def dots(a, b, y=200, x0=80, gap=40, equal=True):
    xs = [x0 + i * gap for i in range(a)] + [x0 + (a + 1) * gap + i * gap for i in range(b)]
    return "".join(circle(x, y, 15, "#4a90d9", "#2f5f8f", 2) for x in xs[:a]) + "".join(circle(x, y, 15, "#4a90d9", "#2f5f8f", 2) for x in xs[a:]) \
        + divider(x0 + a * gap, y - 26, y + 26)


DIAZ = lambda x=640: adult(x, 440, "#3aa06a", "#2c2933")

BOOKS["partners-or-not"] = dict(
    title="Partners or Not?", subtitle="Finding Odd and Even Numbers by Making Pairs", game="veggie-garden", after="add-the-rows",
    focus=["partner", "pairs", "even", "odd", "left over", "equal"],
    pages=[
        "Mr. Diaz said, “Find a partner!” A partner is one other child to walk with.",
        "On Monday, 8 children came. They made 4 pairs. Every child had a partner.",
        "8 is an even number. 8 can be split into two equal groups, 4 + 4.",
        "On Tuesday, 7 children came. They made 3 pairs, and 1 child was left over.",
        "7 is an odd number. It cannot be split into two equal groups.",
        "Even numbers end in 0, 2, 4, 6, or 8. Odd numbers end in 1, 3, 5, 7, or 9.",
        "On Wednesday, 10 children came. 10 is even, so everyone had a partner.",
    ],
    art=[
        svg(pairs(7), text(260, 200, "Partners or not?", 34, P), DIAZ(), bg=LILAC),
        svg(mark(194, 366, 86, 102, "partners", size=24), child(0, 218, 430), child(1, 256, 430), text(300, 160, "Find a partner!", 34, P), DIAZ(), bg=LILAC),
        svg(pairs(8), text(230, 200, "4 pairs", 34, P), DIAZ(), bg=LILAC),
        svg(dots(4, 4), text(140, 270, "4", 30, P), text(340, 270, "4", 30, P), text(240, 340, "8 is even", 34, P), DIAZ(), bg=LILAC),
        svg(pairs(7), text(170, 200, "3 pairs", 34, P), DIAZ(), bg=LILAC),
        svg(dots(3, 4), text(120, 270, "3", 30, P), text(320, 270, "4", 30, P), text(240, 340, "not equal, 7 is odd", 30, P), DIAZ(), bg=LILAC),
        svg(text(110, 140, "even", 30, P), "".join(card(180 + i * 72, 100, 60, 60, str(d), 32, "#dff0ff", INK) for i, d in enumerate((0, 2, 4, 6, 8))),
            text(110, 260, "odd", 30, P), "".join(card(180 + i * 72, 220, 60, 60, str(d), 32, "#ffe8d0", INK) for i, d in enumerate((1, 3, 5, 7, 9))),
            DIAZ(), bg=LILAC),
        svg(pairs(10, x0=26, pw=80, gap=12), text(260, 200, "10 is even", 34, P), bg=LILAC),
    ],
    comprehension=[
        Q("What did Mr. Diaz say?", "Find a partner", "Find a book", "Find your seat", 1, LOOK(1), "Mr. Diaz said, find a partner!"),
        Q("How many pairs did the 8 children make?", "four", "eight", "two", 2, LOOK(2), "They made 4 pairs."),
        Q("What happened on Tuesday?", "1 child was left over", "every child had a partner", "no children came", 4, LOOK(4),
          "They made 3 pairs, and 1 child was left over."),
        Q("Why is 7 an odd number?", "it cannot be split equally", "it is a really big number", "it ends in the digit 0", 5, LOOK(5),
          "7 cannot be split into two equal groups."),
        Q("Which number is even?", "ten", "seven", "nine", 7, LAST, "10 is even, so everyone had a partner."),
    ],
    grammar=[
        Q("Which word names more than one child?", "children", "childs", "childes", 2, LOOK(2), "Children means more than one child.",
          T("Some words change to show <b>more than one</b>. One <b>child</b>, eight <b>children</b>.",
            "有些名词表示<b>不止一个</b>时会变形。一个 <b>child</b>（孩子），八个 <b>children</b>。")),
        Q("It ___ be split into two equal groups.", "cannot", "cannots", "can nots", 5, LOOK(5), "Cannot means it is not able to.",
          T("<b>Cannot</b> means <b>not able to</b>. It is one word.",
            "<b>cannot</b> 表示<b>不能</b>，它是一个词。")),
        Q("Which word names a day of the week?", "Monday", "pairs", "partner", 2, LOOK(2), "Monday is a day, and it starts with a capital letter.",
          T("Days of the week, like <b>Monday</b> and <b>Tuesday</b>, always start with a <b>capital letter</b>.",
            "星期几，比如 <b>Monday</b> 和 <b>Tuesday</b>，第一个字母总是<b>大写</b>。")),
    ],
    vocabulary=[
        Q("‘Partner’ means ___.", "one other person to work with", "a big group of children in class", "a teacher at school", 1, LOOK(1),
          "A partner is one other child to walk with."),
        Q("‘Left over’ means ___.", "still there with no pair", "the side of the room", "the first child in a long line", 4, LOOK(4),
          "1 child was left over, with no partner."),
        Q("‘Even number’ means ___.", "a number that makes pairs", "a number with one left", "a number bigger than 10", 3, LOOK(3),
          "8 is even, so it can be split into pairs or two equal groups."),
    ],
)
