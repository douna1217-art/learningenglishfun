"""Grade 3 Math, batch 1: five books for Units 2, 3 and 7 (2026-12).
Build: python3 tools/math_book.py build tools/batches/math_g3_batch_1.py ; then register.

Rules the pictures follow (from the K, Grade 1 and Grade 2 reviews): every number in the text is drawn exactly;
what happens in the text is drawn; two parts are split clearly and labelled; a total the page needs is repeated
on that page; every number the story names on a number line gets a red dot; nothing dashed or see-through."""
from k1_storybook import Q, T, LOOK, LAST
from math_book import svg, kid, adult, text, circle, rect, poly, line, row

TEMPLATE = "understanding-area"
GRADE, BAND, MINUTES = "Grade 3", "Fluent Reader", "9 min"
BOOKS = {}

GREEN, CREAM, BLUE, PINK, LILAC, SAND = "#eef8de", "#fdf3e1", "#e6f2fb", "#fbe9f0", "#efeafb", "#f7efd9"
P = "#5b3fc4"          # labels
INK = "#2c2933"
RED = "#e64a4a"
OLD, NEW = "#4a90d9", "#f39c34"
TB, TO, TG, TV = "#cfe3f7", "#fde0bf", "#d4efc4", "#e3d8f7"     # tile fills: blue, orange, green, violet


def mark(x, y, w, h, label, lx=None, ly=None, size=24):
    return rect(x, y, w, h, "none", P, 4, 14) + text(lx if lx is not None else x + w // 2, ly if ly is not None else y - 12, label, size, P)


def card(x, y, w, h, t, size=30, fill="#ffffff", c=P):
    return rect(x, y, w, h, fill, "#b8b0c8", 3, 12) + text(x + w // 2, y + h // 2 + size // 3, t, size, c)


def check(x, y, c="#2e9a4a"):
    return '<path d="M%d,%d l14,16 l28,-34" fill="none" stroke="%s" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>' % (x, y, c)


def xmark(x, y, c=RED, s=22):
    return line(x - s, y - s, x + s, y + s, c, 9) + line(x - s, y + s, x + s, y - s, c, 9)


def tiles(x, y, cols, rows, s=40, fill=TB, stroke=OLD):
    """cols x rows unit squares, each one drawn so it can be counted"""
    return "".join(rect(x + i * s, y + j * s, s, s, fill, stroke, 2.5, 3) for j in range(rows) for i in range(cols))


def sides(x, y, cols, rows, s=40, top=None, left=None, size=26):
    """side lengths: across above the shape, down to its left"""
    out = ""
    if top is not None:
        out += text(x + cols * s / 2, y - 14, str(top), size, P)
    if left is not None:
        out += text(x - 14, y + rows * s / 2 + size / 3, str(left), size, P, anchor="end")
    return out


# ================================================================ 1  Unit 2: Same Area, Different Shapes (3.MD.7)
MAYA = lambda x=630: kid(x, 450, "#e65a7a", long_hair=True)


def loose(n=12):
    """12 tiles in a loose heap, spaced so each one can be counted"""
    pos = [(70, 150), (128, 132), (190, 160), (250, 138), (306, 166), (360, 140),
           (90, 226), (150, 214), (214, 240), (276, 218), (336, 244), (396, 222)]
    return "".join(rect(px, py, 44, 44, TB, OLD, 2.5, 3) for px, py in pos[:n])


def three_rects(label="eq", s=36):
    """3 x 4 and 2 x 6 on top, the long 1 x 12 below; label is "eq" (the multiplication), "area" or none"""
    out = ""
    for (c, r), (x, y) in zip(((4, 3), (6, 2), (12, 1)), ((70, 110), (300, 110), (70, 300))):
        out += tiles(x, y, c, r, s) + sides(x, y, c, r, s, top=c, left=r, size=24)
        if label:
            out += text(x + c * s / 2, y + r * s + 36, "%d × %d = 12" % (r, c) if label == "eq" else "12 square units", 24, INK)
    return out


BOOKS["same-area-different-shapes"] = dict(
    title="Same Area, Different Shapes", subtitle="Making Rectangles from the Same Twelve Tiles", game="slime-adventure", after="relating-area-to-multiplication",
    focus=["area", "square units", "tiles", "rectangle", "rows", "left over"],
    pages=[
        "Maya had 12 square tiles. She wanted to make a rectangle with all of them.",
        "First she made 3 rows of 4 tiles. The area was 3 times 4, which is 12 square units.",
        "Next she made 2 rows of 6 tiles. 2 times 6 is 12, so the area was 12 square units too.",
        "Then she made 1 long row of 12 tiles. 1 times 12 is still 12 square units.",
        "Maya tried rows of 5 tiles. She made 2 rows of 5, and 2 tiles were left over. That was not a rectangle.",
        "Maya put her three rectangles side by side. They looked very different.",
        "All three rectangles had the same area, 12 square units. The same area can come in different shapes.",
    ],
    art=[
        svg(three_rects(), text(290, 440, "12 tiles, 3 shapes", 32, P), MAYA(), bg=CREAM),
        svg(loose(), text(240, 340, "12 tiles", 34, P), MAYA(), bg=CREAM),
        svg(tiles(160, 140, 4, 3, 50), sides(160, 140, 4, 3, 50, top=4, left=3, size=30), text(260, 360, "3 × 4 = 12", 34, P),
            text(260, 405, "12 square units", 28, INK), MAYA(), bg=CREAM),
        svg(tiles(110, 160, 6, 2, 50), sides(110, 160, 6, 2, 50, top=6, left=2, size=30), text(260, 340, "2 × 6 = 12", 34, P),
            text(260, 385, "12 square units", 28, INK), MAYA(), bg=CREAM),
        svg(tiles(40, 190, 12, 1, 40), sides(40, 190, 12, 1, 40, top=12, left=1, size=30), text(280, 300, "1 × 12 = 12", 34, P),
            text(280, 345, "12 square units", 28, INK), MAYA(640), bg=CREAM),
        svg(tiles(80, 150, 5, 2, 50), sides(80, 150, 5, 2, 50, top=5, left=2, size=30), line(370, 120, 370, 280, P, 5),
            tiles(400, 200, 2, 1, 50, TO, NEW), text(450, 180, "2 left over", 24, P), text(230, 330, "10 + 2 = 12", 30, P),
            text(230, 375, "not a rectangle", 30, RED), bg=CREAM),
        svg(three_rects(), MAYA(), bg=CREAM),
        svg(three_rects("area"), text(290, 440, "same area, different shapes", 30, P), MAYA(640), bg=CREAM),
    ],
    comprehension=[
        Q("How many tiles did Maya have?", "12 tiles", "10 tiles", "6 tiles", 1, LOOK(1), "Maya had 12 square tiles."),
        Q("What was the area of 3 rows of 4 tiles?", "12 square units", "7 square units", "34 square units", 2, LOOK(2),
          "3 times 4 is 12 square units."),
        Q("How many tiles were in each row when she made 2 rows?", "six", "two", "four", 3, LOOK(3), "She made 2 rows of 6 tiles."),
        Q("Why were rows of 5 not a rectangle?", "2 tiles were left over", "the tiles were too big", "she lost some tiles", 5, LOOK(5),
          "2 rows of 5 used 10 tiles, and 2 were left over."),
        Q("What was the same about all three rectangles?", "the area", "the shape", "the length", 7, LAST, "All three had an area of 12 square units."),
    ],
    grammar=[
        Q("First she made 3 rows. ___ she made 2 rows.", "Next", "Under", "Since", 3, LOOK(3), "Next tells what came after the first step.",
          T("Order words like <b>first</b>, <b>next</b> and <b>then</b> tell the steps in order.",
            "<b>first</b>、<b>next</b>、<b>then</b> 这些顺序词告诉我们步骤的先后。")),
        Q("Which word names more than one tile?", "tiles", "tile", "tilees", 1, LOOK(1), "Tile adds s to mean more than one.",
          T("Most naming words add <b>s</b> to mean more than one, like <b>tile</b> and <b>tiles</b>.",
            "大多数名词加 <b>s</b> 表示复数，比如 <b>tile</b>（瓷砖）和 <b>tiles</b>。")),
        Q("Maya ___ rows of 5 tiles.", "tried", "tryed", "trys", 5, LOOK(5), "Try changes y to i and adds ed.",
          T("For words that end in a consonant and <b>y</b>, change <b>y</b> to <b>i</b> and add <b>ed</b>, so <b>try</b> becomes <b>tried</b>.",
            "辅音加 <b>y</b> 结尾的动词，过去式要把 <b>y</b> 变成 <b>i</b> 再加 <b>ed</b>，所以 <b>try</b> 变成 <b>tried</b>。")),
    ],
    vocabulary=[
        Q("‘Area’ means ___.", "how many squares cover a shape", "how long one side of the shape is", "how heavy the whole shape is", 7, LAST,
          "The area was 12 square units, the squares that cover the shape."),
        Q("‘Rectangle’ means ___.", "a shape with four square corners", "a shape with no corners at all", "a shape with only three sides in all", 1, LOOK(1),
          "Maya wanted to make a rectangle, a shape with four square corners."),
        Q("‘Left over’ means ___.", "still there, not used", "used up by the end", "on the left side of the room", 5, LOOK(5), "2 tiles were left over, not part of the rows."),
    ],
)


# ================================================================ 2  Unit 2: Split the Shape to Find Area (3.MD.7d)
LS, LX, LY = 50, 90, 80        # one square, top-left of the L


def lpart(c0, r0, cols, rows, fill, stroke):
    return tiles(LX + c0 * LS, LY + r0 * LS, cols, rows, LS, fill, stroke)


def l_outline(fill="none"):
    pts = [(LX, LY), (LX + 2 * LS, LY), (LX + 2 * LS, LY + 2 * LS), (LX + 6 * LS, LY + 2 * LS), (LX + 6 * LS, LY + 5 * LS), (LX, LY + 5 * LS)]
    return poly(pts, fill, INK, 5)


def l_sides():
    return (text(LX + LS, LY - 14, "2", 26, P) + text(LX - 14, LY + 2.5 * LS + 9, "5", 26, P, anchor="end")
            + text(LX + 3 * LS, LY + 5 * LS + 34, "6", 26, P) + text(LX + 6 * LS + 14, LY + 3.5 * LS + 9, "3", 26, P, anchor="start")
            + text(LX + 4 * LS, LY + 2 * LS - 14, "4", 26, P) + text(LX + 2 * LS + 14, LY + LS + 9, "2", 26, P, anchor="start"))


def big(x, y, t):
    """a number on a white label so no grid line runs through it"""
    w = 30 + 24 * len(t)
    return rect(x - w / 2, y - 26, w, 52, "#ffffff", INK, 2.5, 10) + text(x, y + 14, t, 38, INK)


def cut(x1, y1, x2, y2):
    return line(x1, y1, x2, y2, RED, 7)


TALL = lambda: lpart(0, 0, 2, 5, TB, OLD)
WIDE = lambda: lpart(2, 2, 4, 3, TO, NEW)
KAI = lambda x=640: kid(x, 450, "#3a7ac0")
MOM = lambda x=600: adult(x, 440, "#9a6ad0", "#5b3a1e", long_hair=True)

BOOKS["split-the-shape-to-find-area"] = dict(
    title="Split the Shape to Find Area", subtitle="Breaking an L Shape into Two Rectangles", game="slime-adventure", after="same-area-different-shapes",
    focus=["area", "split", "rectangles", "square units", "shape", "added"],
    pages=[
        "Kai's new treehouse had a floor shaped like the letter L. He wanted to cover it with square tiles.",
        "The L shape was not a rectangle, so Kai could not just multiply two sides.",
        "Mom drew a line to split the L into two rectangles, one tall and one wide.",
        "The tall rectangle was 2 squares wide and 5 squares long. 2 times 5 is 10 square units.",
        "The wide rectangle was 4 squares wide and 3 squares long. 4 times 3 is 12 square units.",
        "Kai added the two parts. 10 plus 12 is 22, so the floor was 22 square units.",
        "Then Kai split the L a new way. 4 plus 18 is still 22. Any split gives the same area.",
    ],
    art=[
        svg(TALL(), WIDE(), cut(LX + 2 * LS, LY + 2 * LS, LX + 2 * LS, LY + 5 * LS), l_outline(), text(250, 460, "10 + 12 = 22", 32, P), KAI(), bg=SAND),
        svg(l_outline("#e8d3a8"), l_sides(), KAI(), bg=SAND),
        svg(l_outline("#e8d3a8"), l_sides(), text(LX + 3 * LS, LY + 4 * LS, "area = ?", 30, INK), KAI(), bg=SAND),
        svg(l_outline("#e8d3a8"), cut(LX + 2 * LS, LY + 2 * LS, LX + 2 * LS, LY + 5 * LS), text(LX + LS, LY + 5 * LS + 40, "tall", 24, OLD),
            text(LX + 4 * LS, LY + 5 * LS + 40, "wide", 24, NEW), MOM(), bg=SAND),
        svg(l_outline("#e8d3a8"), TALL(), l_outline(), text(LX + LS, LY - 14, "2", 26, P), text(LX - 14, LY + 2.5 * LS + 9, "5", 26, P, anchor="end"),
            text(250, 460, "2 × 5 = 10", 32, P), KAI(), bg=SAND),
        svg(TALL(), big(LX + LS, LY + 2.5 * LS, "10"), WIDE(), l_outline(), text(LX + 4 * LS, LY + 2 * LS - 14, "4", 26, P),
            text(LX + 6 * LS + 14, LY + 3.5 * LS + 9, "3", 26, P, anchor="start"), text(250, 460, "4 × 3 = 12", 32, P), KAI(), bg=SAND),
        svg(TALL(), WIDE(), l_outline(), cut(LX + 2 * LS, LY + 2 * LS, LX + 2 * LS, LY + 5 * LS), big(LX + LS, LY + LS, "10"),
            big(LX + 4 * LS, LY + 3.5 * LS, "12"), text(250, 400, "10 + 12 = 22", 32, P), text(250, 445, "22 square units", 28, INK), KAI(), bg=SAND),
        svg(lpart(0, 0, 2, 2, TV, P), lpart(0, 2, 6, 3, TG, "#3aa06a"), l_outline(), cut(LX, LY + 2 * LS, LX + 2 * LS, LY + 2 * LS),
            big(LX + LS, LY + LS, "4"), big(LX + 3 * LS, LY + 3.5 * LS, "18"),
            text(150, 390, "2 × 2 = 4", 26, INK), text(350, 390, "6 × 3 = 18", 26, INK), text(250, 440, "4 + 18 = 22", 32, P), KAI(), bg=SAND),
    ],
    comprehension=[
        Q("What letter was the floor shaped like?", "L", "T", "O", 1, LOOK(1), "The floor was shaped like the letter L."),
        Q("Why could Kai not just multiply two sides?", "the L was not a rectangle", "he did not have any tiles", "the floor was too big", 2, LOOK(2),
          "The L shape was not a rectangle."),
        Q("What did Mom draw?", "a line to split the L", "a map of the treehouse", "a picture of Kai", 3, LOOK(3), "Mom drew a line to split the L into two rectangles."),
        Q("What was the area of the tall rectangle?", "10 square units", "7 square units", "12 square units", 4, LOOK(4), "2 times 5 is 10 square units."),
        Q("What was the area of the whole floor?", "22 square units", "12 square units", "10 square units", 6, LOOK(6), "10 plus 12 is 22."),
    ],
    grammar=[
        Q("Which word shows the floor belongs to Kai?", "Kai's", "Kais", "Kai", 1, LOOK(1), "Kai's has an apostrophe and s to show it is his.",
          T("Add <b>'s</b> to a name to show something <b>belongs</b> to that person, like <b>Kai's</b> treehouse.",
            "在名字后面加 <b>'s</b> 表示东西<b>属于</b>这个人，比如 <b>Kai's</b> treehouse（Kai 的树屋）。")),
        Q("Kai could ___ just multiply two sides.", "not", "no", "none", 2, LOOK(2), "Could not tells what Kai was not able to do.",
          T("Put <b>not</b> after <b>could</b> to say someone was <b>not able</b> to do something.",
            "在 <b>could</b> 后面加 <b>not</b>，表示某人<b>不能</b>做某事。")),
        Q("Mom ___ a line to split the L.", "drew", "drawed", "drawn", 3, LOOK(3), "Draw becomes drew in the past.",
          T("Some action words change in the past. <b>Draw</b> becomes <b>drew</b>.",
            "有些动词的过去式是不规则的。<b>draw</b>（画）变成 <b>drew</b>。")),
    ],
    vocabulary=[
        Q("‘Split’ means ___.", "cut into parts", "put back together", "fill with color", 3, LOOK(3), "Mom split the L into two rectangles."),
        Q("‘Wide’ means ___.", "long from side to side", "very tall and thin", "very small and round", 5, LOOK(5), "The wide rectangle was 4 squares from side to side."),
        Q("‘Square units’ means ___.", "the squares that measure area", "the corners of a shape", "the lines that go around a shape", 6, LOOK(6),
          "The floor was 22 square units, 22 squares in all."),
    ],
)


# ================================================================ 3  Unit 3: Is My Answer Reasonable? (3.NBT.2, 3.OA.8)
class NL:
    def __init__(self, lo, hi, x0=50, x1=530, y=300):
        self.lo, self.hi, self.x0, self.x1, self.y = lo, hi, x0, x1, y

    def px(self, v):
        return self.x0 + (v - self.lo) * (self.x1 - self.x0) / (self.hi - self.lo)

    def draw(self, labels=(), every=50, small=10):
        out = line(self.x0 - 14, self.y, self.x1 + 14, self.y, INK, 4)
        v = self.lo
        while v <= self.hi:
            big = v % every == 0
            out += line(self.px(v), self.y - (12 if big else 7), self.px(v), self.y + (12 if big else 7), INK, 3 if big else 2)
            if big:
                out += text(self.px(v), self.y + 40, str(v), 22, INK)
            v += small
        placed = [w for w in range(self.lo, self.hi + 1, every)]
        for v in sorted(labels):
            if v in placed:
                continue
            near = any(abs(self.px(v) - self.px(w)) < 46 for w in placed)
            out += text(self.px(v), self.y + (68 if near else 40), str(v), 22, P)
        for v in labels:            # every number the story names gets a red dot at its spot on the line
            out += circle(self.px(v), self.y, 9, RED, "#8a1f1f", 2)
        return out

    def hop(self, a, b, label, h=34, c=P, size=22):
        xa, xb = self.px(a), self.px(b)
        mx, top = (xa + xb) / 2, self.y - 2 * h
        d = 1 if xb > xa else -1
        return ('<path d="M%d,%d Q%d,%d %d,%d" fill="none" stroke="%s" stroke-width="4" stroke-linecap="round"/>' % (xa, self.y - 8, mx, top, xb, self.y - 8, c)
                + poly([(xb, self.y - 6), (xb - d * 13, self.y - 14), (xb - d * 3, self.y - 20)], c, c, 1)
                + (text(mx, self.y - h - 12, label, size, c) if label else ""))

    def brace(self, a, b, label, c=P, dy=-30):
        xa, xb, y = self.px(a), self.px(b), self.y + dy
        return line(xa, y, xb, y, c, 4) + line(xa, y - 10, xa, y + 10, c, 4) + line(xb, y - 10, xb, y + 10, c, 4) + text((xa + xb) / 2, y - 14, label, 24, c)


def ticket(x, y, label, n, fill):
    return (rect(x, y, 170, 92, fill, "#8a6a3a", 3, 10) + circle(x, y + 46, 12, CREAM, CREAM, 1) + circle(x + 170, y + 46, 12, CREAM, CREAM, 1)
            + text(x + 85, y + 36, label, 22, INK) + text(x + 85, y + 76, n, 34, INK))


def column(x, y, a, b, ans=None, carries=()):
    """a written sum, digits in columns 44 apart"""
    out = "".join(text(x + i * 44, y, d, 42, INK) for i, d in enumerate(a))
    out += text(x - 50, y + 56, "+", 42, INK) + "".join(text(x + i * 44, y + 56, d, 42, INK) for i, d in enumerate(b))
    out += line(x - 70, y + 74, x + 110, y + 74, INK, 4)
    if ans:
        out += "".join(text(x + i * 44, y + 126, d, 42, P) for i, d in enumerate(ans))
    for c in carries:
        out += text(x + c * 44, y - 46, "1", 28, NEW)
    return out


ANA = lambda x=630: kid(x, 450, "#3aa06a", long_hair=True)
BEN = lambda x=540: kid(x, 450, "#e8823a")

BOOKS["is-my-answer-reasonable"] = dict(
    title="Is My Answer Reasonable?", subtitle="Estimating to Check a Sum", game="monster-canteen", after="adding-and-subtracting-within-1000",
    focus=["estimate", "rounded", "reasonable", "close", "exact", "regroup"],
    pages=[
        "The school fair sold 389 tickets on Friday and 214 tickets on Saturday. How many tickets were sold in all?",
        "Before adding, Ana made an estimate. She rounded 389 up to 400 and 214 down to 200.",
        "400 plus 200 is 600. So the answer should be close to 600.",
        "Ben added the numbers and got 503. Ana said, “503 is far from 600. Let's check it.”",
        "Ben added again with care. The ones made a new ten, and the tens made a new hundred. He needed to regroup twice.",
        "The exact answer was 603. 603 is very close to 600, so it is reasonable.",
        "Estimate first, then add. If the exact answer is close to the estimate, it makes sense.",
    ],
    art=[
        svg(card(50, 120, 220, 80, "about 600", 32), card(310, 120, 220, 80, "exact 603", 32), check(250, 300), text(290, 380, "reasonable", 34, P),
            ANA(), BEN(560), bg=BLUE),
        svg(ticket(60, 150, "Friday", "389", "#ffe08a"), ticket(300, 150, "Saturday", "214", "#bfe3ff"), text(240, 340, "389 + 214 = ?", 34, P), ANA(), bg=BLUE),
        svg(NL(300, 400, 40, 520, 150).draw((389, 400)), NL(300, 400, 40, 520, 150).hop(389, 400, "up to 400", 40, size=26),
            NL(200, 300, 40, 520, 350).draw((214, 200)), NL(200, 300, 40, 520, 350).hop(214, 200, "down to 200", 40, size=26), ANA(640), bg=BLUE),
        svg(card(80, 150, 320, 90, "400 + 200 = 600", 34), text(240, 320, "close to 600", 34, P), ANA(), bg=BLUE),
        svg(card(60, 110, 300, 80, "Ben got 503", 32, c=INK), NL(500, 650, 60, 480, 330).draw((503, 600)), NL(500, 650, 60, 480, 330).brace(503, 600, "97 away, far"),
            BEN(530), ANA(640), bg=BLUE),
        svg(column(130, 160, "389", "214", "603", carries=(0, 1)), text(300, 150, "ones  9 + 4 = 13", 24, NEW, anchor="start"),
            text(300, 190, "1 new ten", 24, NEW, anchor="start"), text(300, 250, "tens  1 + 8 + 1 = 10", 24, NEW, anchor="start"),
            text(300, 290, "1 new hundred", 24, NEW, anchor="start"), BEN(630), bg=BLUE),
        svg(card(60, 110, 300, 80, "exact 603", 32, c=INK), NL(590, 620, 60, 480, 330).draw((600, 603), every=10, small=1), NL(590, 620, 60, 480, 330).brace(600, 603, "only 3 away", dy=-34),
            ANA(640), bg=BLUE),
        svg(card(50, 140, 220, 80, "estimate 600", 30), card(310, 140, 220, 80, "exact 603", 30), check(250, 320), text(290, 400, "it makes sense", 32, P),
            ANA(), bg=BLUE),
    ],
    comprehension=[
        Q("How many tickets were sold on Friday?", "389", "214", "600", 1, LOOK(1), "The fair sold 389 tickets on Friday."),
        Q("What did Ana round 389 to?", "400", "300", "390", 2, LOOK(2), "She rounded 389 up to 400."),
        Q("What was Ana's estimate?", "600", "500", "700", 3, LOOK(3), "400 plus 200 is 600."),
        Q("Why did Ana think Ben's answer was wrong?", "503 is far from 600", "Ben added too fast", "the tickets were lost", 4, LOOK(4),
          "Ana said 503 is far from 600."),
        Q("What was the exact answer?", "603", "503", "600", 6, LOOK(6), "The exact answer was 603."),
    ],
    grammar=[
        Q("Which word asks a question?", "How", "the", "fair", 1, LOOK(1), "How starts the question, and it ends with a question mark.",
          T("A question often starts with a word like <b>how</b>, <b>what</b> or <b>why</b>, and it ends with a <b>question mark</b>.",
            "问句常用 <b>how</b>、<b>what</b>、<b>why</b> 开头，结尾用<b>问号</b>。")),
        Q("Let's check it. ‘Let's’ is short for ___.", "let us", "let is", "lets us", 4, LOOK(4), "Let's is a short way to say let us.",
          T("<b>Let's</b> is a short way to say <b>let us</b>. The apostrophe takes the place of the letter <b>u</b>.",
            "<b>Let's</b> 是 <b>let us</b>（让我们）的缩写，撇号代替了字母 <b>u</b>。")),
        Q("Ben added again ___ care.", "with", "from", "into", 5, LOOK(5), "With care means carefully.",
          T("<b>With care</b> means <b>carefully</b>, doing something slowly and well.",
            "<b>with care</b> 表示<b>小心地</b>，慢慢地把事情做好。")),
    ],
    vocabulary=[
        Q("‘Estimate’ means ___.", "a close guess using easy numbers", "the very last step of a math problem", "a number that is wrong", 2, LOOK(2),
          "Ana made an estimate with easy numbers, 400 and 200."),
        Q("‘Reasonable’ means ___.", "it makes sense", "it is very big", "it is a secret", 6, LOOK(6), "603 is close to 600, so it is reasonable."),
        Q("‘Exact’ means ___.", "just right, not a guess", "almost but not quite", "much too big to use", 6, LOOK(6), "The exact answer was 603, found by adding."),
    ],
)


# ================================================================ 4  Unit 7: The Missing Side (3.MD.8)
FX0, FY0, FM = 70, 110, 50       # pen corner and 1 meter
FX1, FY1 = FX0 + 8 * FM, FY0 + 4 * FM
WOOD, NEWF = "#8a5a2a", NEW


def fence(x1, y1, x2, y2, c=WOOD):
    n = int(max(abs(x2 - x1), abs(y2 - y1)) / FM)
    posts = "".join(rect(x1 + (x2 - x1) * k / n - 7, y1 + (y2 - y1) * k / n - 7, 14, 14, "#5a3a1a", "#3a2410", 2, 3) for k in range(n + 1))
    return line(x1, y1, x2, y2, c, 9) + posts


def corners():
    return "".join(rect(x - 7, y - 7, 14, 14, "#5a3a1a", "#3a2410", 2, 3) for x, y in ((FX0, FY0), (FX1, FY0), (FX1, FY1), (FX0, FY1)))


TOP = lambda: fence(FX0, FY0, FX1, FY0) + text((FX0 + FX1) / 2, FY0 - 22, "8 m", 26, P)
RIGHT = lambda: fence(FX1, FY0, FX1, FY1) + text(FX1 + 22, (FY0 + FY1) / 2 + 9, "4 m", 26, P, anchor="start")
BOTTOM = lambda: fence(FX1, FY1, FX0, FY1) + text((FX0 + FX1) / 2, FY1 + 42, "8 m", 26, P)
LEFT = lambda c=WOOD, t="4 m": fence(FX0, FY1, FX0, FY0, c) + text(FX0 - 22, (FY0 + FY1) / 2 + 9, t, 26, RED if t == "? m" else P, anchor="end")
GRASS = lambda: rect(FX0, FY0, 8 * FM, 4 * FM, "#cfeab0", "#cfeab0", 1, 0)


def goat(x, y):
    return ('<ellipse cx="%d" cy="%d" rx="30" ry="18" fill="#ffffff" stroke="#6a6a6a" stroke-width="2.5"/>' % (x, y)
            + line(x - 18, y + 14, x - 18, y + 34, "#6a6a6a", 4) + line(x + 18, y + 14, x + 18, y + 34, "#6a6a6a", 4)
            + circle(x + 32, y - 14, 13, "#ffffff", "#6a6a6a", 2.5) + line(x + 28, y - 26, x + 22, y - 38, "#6a6a6a", 3)
            + line(x + 36, y - 26, x + 40, y - 38, "#6a6a6a", 3) + circle(x + 36, y - 16, 2, INK, INK, 1))


def coil(x, y):
    return "".join(circle(x, y, r, "none", WOOD, 7) for r in (20, 36, 52, 68)) + circle(x, y, 8, WOOD, WOOD, 1)


def loop(d=26):
    """a closed path all the way round the pen: an arrow on each side (clockwise) and a red dot where it starts and ends"""
    x0, y0, x1, y1 = FX0 - d, FY0 - d, FX1 + d, FY1 + d
    mx, my = (x0 + x1) / 2, (y0 + y1) / 2
    heads = (poly([(mx + 14, y0), (mx - 8, y0 - 12), (mx - 8, y0 + 12)], P, P, 1) + poly([(x1, my + 14), (x1 - 12, my - 8), (x1 + 12, my - 8)], P, P, 1)
             + poly([(mx - 14, y1), (mx + 8, y1 - 12), (mx + 8, y1 + 12)], P, P, 1) + poly([(x0, my - 14), (x0 - 12, my + 8), (x0 + 12, my + 8)], P, P, 1))
    return (rect(x0, y0, x1 - x0, y1 - y0, "none", P, 5, 4) + heads + circle(x0, y0, 11, RED, "#8a1f1f", 2)
            + text(x0 - 4, y0 - 20, "start and end", 22, RED, anchor="start"))


ROSA = lambda x=640: adult(x, 440, "#c0563a", "#2c2933", long_hair=True)

BOOKS["the-missing-side"] = dict(
    title="The Missing Side", subtitle="Using the Perimeter to Find an Unknown Side", game="dino-park", after="perimeter-around-a-shape",
    focus=["perimeter", "fence", "meters", "rectangle", "side", "opposite"],
    pages=[
        "Farmer Rosa had 24 meters of fence for a new goat pen.",
        "The pen would be a rectangle. The perimeter is the distance all the way around a shape.",
        "She built the first side 8 meters long. Then she built a side 4 meters long.",
        "The third side was 8 meters long, the same as the side across from it.",
        "So far she had used 8 plus 4 plus 8, which is 20 meters of fence.",
        "The fence was 24 meters in all. 24 minus 20 is 4, so the last side was 4 meters long.",
        "The two short sides were both 4 meters. Opposite sides of a rectangle are equal.",
    ],
    art=[
        svg(GRASS(), TOP(), RIGHT(), BOTTOM(), corners(), text(FX0 - 22, (FY0 + FY1) / 2 + 9, "? m", 28, RED, anchor="end"), goat(220, 200), ROSA(), bg=GREEN),
        svg(coil(220, 230), text(220, 360, "24 m of fence", 32, P), ROSA(), bg=GREEN),
        svg(GRASS(), rect(FX0, FY0, 8 * FM, 4 * FM, "none", WOOD, 9, 0), loop(),
            text((FX0 + FX1) / 2, (FY0 + FY1) / 2 + 12, "perimeter", 34, P), text((FX0 + FX1) / 2, FY1 + 70, "all the way around", 26, P), ROSA(), bg=GREEN),
        svg(GRASS(), TOP(), RIGHT(), corners(), ROSA(), bg=GREEN),
        svg(GRASS(), TOP(), RIGHT(), BOTTOM(), corners(), ROSA(), bg=GREEN),
        svg(GRASS(), TOP(), RIGHT(), BOTTOM(), corners(), text((FX0 + FX1) / 2, (FY0 + FY1) / 2 + 12, "8 + 4 + 8 = 20 m", 32, INK), ROSA(), bg=GREEN),
        svg(GRASS(), TOP(), RIGHT(), BOTTOM(), LEFT(NEWF), corners(), text((FX0 + FX1) / 2, (FY0 + FY1) / 2 - 10, "24 m in all", 28, INK),
            text((FX0 + FX1) / 2, (FY0 + FY1) / 2 + 34, "24 − 20 = 4 m", 32, INK), ROSA(), bg=GREEN),
        svg(GRASS(), TOP(), RIGHT(), BOTTOM(), LEFT(), corners(), goat(180, 200), goat(330, 230), text(270, 420, "8 + 4 + 8 + 4 = 24 m", 30, INK), ROSA(), bg=GREEN),
    ],
    comprehension=[
        Q("How much fence did Rosa have?", "24 meters", "20 meters", "8 meters", 1, LOOK(1), "Farmer Rosa had 24 meters of fence."),
        Q("What shape was the pen?", "a rectangle", "a circle", "a triangle", 2, LOOK(2), "The pen would be a rectangle."),
        Q("How long was the first side?", "8 meters", "4 meters", "24 meters", 3, LOOK(3), "She built the first side 8 meters long."),
        Q("How much fence had she used after three sides?", "20 meters", "24 meters", "12 meters", 5, LOOK(5), "8 plus 4 plus 8 is 20 meters."),
        Q("How long was the last side?", "4 meters", "8 meters", "20 meters", 6, LOOK(6), "24 minus 20 is 4."),
    ],
    grammar=[
        Q("Which word is a title in front of a name?", "Farmer", "goat", "fence", 1, LOOK(1), "Farmer Rosa uses Farmer as a title, so it starts with a capital.",
          T("A <b>title</b> in front of a name, like <b>Farmer</b> Rosa or <b>Mr.</b> Diaz, starts with a <b>capital letter</b>.",
            "名字前面的<b>称呼</b>，比如 <b>Farmer</b> Rosa 或 <b>Mr.</b> Diaz，首字母要<b>大写</b>。")),
        Q("She ___ the first side 8 meters long.", "built", "builded", "build", 3, LOOK(3), "Build becomes built in the past.",
          T("Some action words change in the past. <b>Build</b> becomes <b>built</b>.",
            "有些动词的过去式是不规则的。<b>build</b>（建造）变成 <b>built</b>。")),
        Q("Which word means more than one side?", "sides", "side", "sidies", 7, LAST, "The two short sides were both 4 meters.",
          T("Add <b>s</b> to mean more than one, like one <b>side</b> and two <b>sides</b>.",
            "加 <b>s</b> 表示复数，比如一条 <b>side</b>（边）和两条 <b>sides</b>。")),
    ],
    vocabulary=[
        Q("‘Perimeter’ means ___.", "the distance all the way around", "the space inside a shape", "the longest side of a shape", 2, LOOK(2),
          "The perimeter is the distance all the way around a shape."),
        Q("‘Opposite’ means ___.", "across from each other", "right next to each other", "on top of each other", 7, LAST,
          "Opposite sides of a rectangle are across from each other, and they are equal."),
        Q("‘Pen’ in this story means ___.", "a fenced place for animals", "a tool that people write with", "a kind of goat food", 1, LOOK(1),
          "Rosa built a goat pen with a fence."),
    ],
)


# ================================================================ 5  Unit 7: Same Perimeter, Different Area (3.MD.8)
STK = "#c8913e"


def stick_h(x, y, u):
    return rect(x + 4, y - 6, u - 8, 12, STK, "#7a5520", 2, 6)


def stick_v(x, y, u):
    return rect(x - 6, y + 4, 12, u - 8, STK, "#7a5520", 2, 6)


def stick_pen(x, y, L, W, u=60, inside=False, sheep_in=False):
    """a rectangle L units long and W units wide made of 2L + 2W one-unit sticks"""
    out = tiles(x, y, L, W, u, TG, "#9bc48a") if inside else ""
    if sheep_in:
        out += "".join(sheep(x + i * u + u / 2 - 6, y + j * u + u / 2 + 4, u / 80) for i in range(L) for j in range(W))
    for i in range(L):
        out += stick_h(x + i * u, y, u) + stick_h(x + i * u, y + W * u, u)
    for j in range(W):
        out += stick_v(x, y + j * u, u) + stick_v(x + L * u, y + j * u, u)
    return out


def sheep(x, y, s=1.0):
    return ('<ellipse cx="%d" cy="%d" rx="%d" ry="%d" fill="#ffffff" stroke="#6a6a6a" stroke-width="2"/>' % (x, y, 20 * s, 14 * s)
            + circle(x + 18 * s, y - 8 * s, int(8 * s), "#4a4a4a", "#2a2a2a", 1.5))


def pen_sides(x, y, L, W, u=60, size=26):
    return text(x + L * u / 2, y - 18, str(L), size, P) + text(x - 18, y + W * u / 2 + size / 3, str(W), size, P, anchor="end")


def loose_sticks():
    return "".join(rect(60 + i * 80, 160 + j * 70, 60, 12, STK, "#7a5520", 2, 6) for j in range(2) for i in range(6))


def three_pens(u=40, y=150, labels=True):
    out, x = "", 30
    for L, W, a in ((5, 1, 5), (4, 2, 8), (3, 3, 9)):
        out += stick_pen(x, y, L, W, u, inside=True) + pen_sides(x, y, L, W, u, 24)
        if labels:
            out += text(x + L * u / 2, y + 3 * u + 48, "area %d" % a, 26, INK)
        x += L * u + 56
    return out


LILY = lambda x=640: kid(x, 450, "#f4b942", long_hair=True)

BOOKS["same-perimeter-different-area"] = dict(
    title="Same Perimeter, Different Area", subtitle="Twelve Sticks Make Three Different Pens", game="dino-park", after="the-missing-side",
    focus=["perimeter", "area", "sticks", "units", "square units", "most"],
    pages=[
        "Lily had 12 craft sticks to build a pen for her toy sheep. Each stick was 1 unit long.",
        "She used all 12 sticks to make a long, thin rectangle. It was 5 units long and 1 unit wide.",
        "The perimeter was 12 units. Inside, there was room for 5 square units, so its area was 5.",
        "Next, Lily made a rectangle 4 units long and 2 units wide. The perimeter was still 12, but the area was 8.",
        "Then she made a square with 3 units on each side. The perimeter was 12, and the area was 9 square units.",
        "All three shapes had a perimeter of 12 units. Their areas were 5, 8, and 9.",
        "The square had the most room, so 9 toy sheep could fit. The same perimeter can make different areas.",
    ],
    art=[
        svg(three_pens(), text(300, 400, "12 sticks each", 30, P), LILY(668), bg=LILAC),
        svg(loose_sticks(), text(260, 340, "12 sticks", 34, P), text(260, 385, "each 1 unit long", 26, INK), LILY(), bg=LILAC),
        svg(stick_pen(110, 200, 5, 1), pen_sides(110, 200, 5, 1), text(260, 360, "5 + 1 + 5 + 1 = 12", 30, INK), LILY(), bg=LILAC),
        svg(stick_pen(110, 200, 5, 1, inside=True), pen_sides(110, 200, 5, 1), text(260, 340, "perimeter 12", 28, INK),
            text(260, 385, "area 5 square units", 28, P), LILY(), bg=LILAC),
        svg(stick_pen(130, 150, 4, 2, inside=True), pen_sides(130, 150, 4, 2), text(250, 340, "4 + 2 + 4 + 2 = 12", 28, INK),
            text(250, 385, "area 8 square units", 28, P), LILY(), bg=LILAC),
        svg(stick_pen(160, 100, 3, 3, inside=True), pen_sides(160, 100, 3, 3), text(250, 340, "3 + 3 + 3 + 3 = 12", 28, INK),
            text(250, 385, "area 9 square units", 28, P), LILY(), bg=LILAC),
        svg(three_pens(), text(300, 400, "perimeter 12 for all three", 30, P), LILY(668), bg=LILAC),
        svg(stick_pen(140, 100, 3, 3, 70, inside=True, sheep_in=True), pen_sides(140, 100, 3, 3, 70), text(245, 360, "9 sheep, area 9", 30, P),
            text(245, 405, "the most room", 28, INK), LILY(), bg=LILAC),
    ],
    comprehension=[
        Q("How many craft sticks did Lily have?", "12 sticks", "9 sticks", "5 sticks", 1, LOOK(1), "Lily had 12 craft sticks."),
        Q("How long was the long, thin rectangle?", "5 units", "1 unit", "12 units", 2, LOOK(2), "It was 5 units long and 1 unit wide."),
        Q("What was the area of the 4 by 2 rectangle?", "8 square units", "6 square units", "12 square units", 4, LOOK(4), "The area was 8."),
        Q("What was the same for all three shapes?", "the perimeter", "the area", "the length", 6, LOOK(6), "All three had a perimeter of 12 units."),
        Q("Which shape had the most room?", "the square", "the long rectangle", "the 4 by 2 shape", 7, LAST, "The square had the most room."),
    ],
    grammar=[
        Q("It was a long, ___ rectangle.", "thin", "thinly", "thins", 2, LOOK(2), "Thin describes the rectangle.",
          T("A <b>describing word</b> tells more about a naming word. <b>Long</b> and <b>thin</b> describe the rectangle.",
            "<b>形容词</b>用来描述名词。<b>long</b>（长）和 <b>thin</b>（细）描述了这个长方形。")),
        Q("Which word means more than one sheep?", "sheep", "sheeps", "sheepes", 7, LAST, "Sheep stays the same for one or many.",
          T("A few words stay the <b>same</b> for one or many. One <b>sheep</b>, nine <b>sheep</b>.",
            "有些名词单复数<b>一样</b>。一只 <b>sheep</b>（羊），九只 <b>sheep</b>。")),
        Q("The square had the ___ room.", "most", "more", "much", 7, LAST, "Most compares three or more things.",
          T("Use <b>more</b> to compare two things and <b>most</b> to compare three or more.",
            "比较两个东西用 <b>more</b>，比较三个或更多用 <b>most</b>。")),
    ],
    vocabulary=[
        Q("‘Unit’ means ___.", "one equal part used to measure", "a very large group of things", "a kind of toy animal to hold", 1, LOOK(1), "Each stick was 1 unit long."),
        Q("‘Perimeter’ means ___.", "the length all the way around", "the space inside of the shape", "the number of corners", 3, LOOK(3),
          "The 12 sticks made the perimeter, 12 units all the way around. Inside, there was room for 5 square units."),
        Q("‘Room’ in this story means ___.", "space for things to fit", "one part of a big house", "a loud noise", 7, LAST, "The square had the most room for the sheep."),
    ],
)
