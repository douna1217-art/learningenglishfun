"""Grade 4 Math, batch 1: nine books so every Grade 4 unit has at least four (2026-12).
Build: python3 tools/math_book.py build tools/batches/math_g4_batch_1.py ; then register.

Rules the pictures follow (from the K to Grade 3 reviews): every number in the text is drawn exactly; what happens
is drawn; two parts are split clearly and labelled; a total the page needs is repeated on that page; every number
the story names on a number line gets a red dot; a path that goes all the way round is closed; nothing dashed or
see-through."""
import math
from k1_storybook import Q, T, LOOK, LAST
from math_book import svg, kid, adult, text, circle, rect, poly, line, row

TEMPLATE = "factors-and-multiples"
GRADE, BAND, MINUTES = "Grade 4", "Fluent Reader", "10 min"
BOOKS = {}

GREEN, CREAM, BLUE, PINK, LILAC, SAND = "#eef8de", "#fdf3e1", "#e6f2fb", "#fbe9f0", "#efeafb", "#f7efd9"
P = "#5b3fc4"          # labels
INK = "#2c2933"
RED = "#e64a4a"
OLD, NEW = "#4a90d9", "#f39c34"
TB, TO, TG = "#cfe3f7", "#fde0bf", "#d4efc4"


def card(x, y, w, h, t, size=30, fill="#ffffff", c=P):
    return rect(x, y, w, h, fill, "#b8b0c8", 3, 12) + text(x + w // 2, y + h // 2 + size // 3, t, size, c)


def check(x, y, c="#2e9a4a"):
    return '<path d="M%d,%d l14,16 l28,-34" fill="none" stroke="%s" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>' % (x, y, c)


def xmark(x, y, c=RED, s=18):
    return line(x - s, y - s, x + s, y + s, c, 8) + line(x - s, y + s, x + s, y - s, c, 8)


def arc_path(x1, y1, cx, cy, x2, y2, c=P, w=4):
    return '<path d="M%d,%d Q%d,%d %d,%d" fill="none" stroke="%s" stroke-width="%s" stroke-linecap="round"/>' % (x1, y1, cx, cy, x2, y2, c, w)


class NL:
    def __init__(self, lo, hi, x0=40, x1=520, y=300):
        self.lo, self.hi, self.x0, self.x1, self.y = lo, hi, x0, x1, y

    def px(self, v):
        return self.x0 + (v - self.lo) * (self.x1 - self.x0) / (self.hi - self.lo)

    def draw(self, labels=(), every=6, small=6):
        out = line(self.x0 - 14, self.y, self.x1 + 14, self.y, INK, 4)
        v = self.lo
        while v <= self.hi:
            big = v % every == 0
            out += line(self.px(v), self.y - (12 if big else 7), self.px(v), self.y + (12 if big else 7), INK, 3 if big else 2)
            if big:
                out += text(self.px(v), self.y + 40, str(v), 20, INK)
            v += small
        placed = list(range(self.lo, self.hi + 1, every))
        for v in sorted(labels):
            if v in placed:
                continue
            near = any(abs(self.px(v) - self.px(w)) < 40 for w in placed)
            out += text(self.px(v), self.y + (68 if near else 40), str(v), 22, RED)
        for v in labels:            # every number the story names gets a red dot at its spot on the line
            out += circle(self.px(v), self.y, 8, RED, "#8a1f1f", 2)
        return out

    def hop(self, a, b, label="", c=P):
        xa, xb = self.px(a), self.px(b)
        h = max(22, min(60, abs(xb - xa) * 0.6))
        mx = (xa + xb) / 2
        return (arc_path(xa, self.y - 8, mx, self.y - 2 * h, xb, self.y - 8, c)
                + poly([(xb, self.y - 6), (xb - 12, self.y - 14), (xb - 3, self.y - 20)], c, c, 1)
                + (text(mx, self.y - h - 10, label, 18, c) if label else ""))

    def hops(self, start, step, n, labels=False):
        return "".join(self.hop(start + i * step, start + (i + 1) * step, "+%d" % step if labels else "") for i in range(n))


# ================================================================ 1  Unit 1: Arrays for Factor Pairs (4.OA.4)
def chair(x, y, s=26, fill=OLD):
    return rect(x + 2, y + 2, s - 4, s - 4, "#cfe3f7", "#2f5f8f", 2, 3) + rect(x + 2, y + 2, s - 4, (s - 4) * 0.32, fill, "#2f5f8f", 2, 3)


def chairs(x, y, cols, rows, s=26, fill=OLD):
    return "".join(chair(x + i * s, y + j * s, s, fill) for j in range(rows) for i in range(cols))


def dims(x, y, cols, rows, s, size=24):
    return text(x + cols * s / 2, y - 12, str(cols), size, P) + text(x - 12, y + rows * s / 2 + size / 3, str(rows), size, P, anchor="end")


def heap24():
    pos = [(60 + (i % 8) * 56 + (13 if (i // 8) % 2 else 0) + ((i * 7) % 11), 120 + (i // 8) * 62 + ((i * 5) % 13)) for i in range(24)]
    return "".join(chair(px, py, 40) for px, py in pos)


def pair_rainbow(y=260):
    nums = [1, 2, 3, 4, 6, 8, 12, 24]
    xs = [60 + i * 62 for i in range(8)]
    out = "".join(card(x - 24, y, 48, 48, str(n), 24, "#ffffff", INK) for x, n in zip(xs, nums))
    cols = [RED, NEW, "#3aa06a", OLD]
    for k in range(4):
        a, b = xs[k], xs[7 - k]
        out += arc_path(a, y - 4, (a + b) / 2, y - 60 - (3 - k) * 40, b, y - 4, cols[k], 5)
    return out


LEE = lambda x=640: adult(x, 440, "#3a7ac0", "#2c2933")

BOOKS["arrays-for-factor-pairs"] = dict(
    title="Arrays for Factor Pairs", subtitle="Setting Up Chairs to Find Every Factor", game="factors", after="factors-and-multiples",
    focus=["factor", "factors", "factor pair", "equal rows", "left over", "partner"],
    pages=[
        "Mr. Lee had 24 chairs for the school show. He wanted to set them up in equal rows.",
        "1 row of 24 chairs was far too long. 1 times 24 is 24, so 1 and 24 are a factor pair.",
        "2 rows of 12 chairs fit better. 2 times 12 is 24, so 2 and 12 are factors of 24.",
        "3 rows of 8 worked, and so did 4 rows of 6. 3 times 8 and 4 times 6 both make 24.",
        "Mr. Lee tried 5 rows. 5 rows of 4 used 20 chairs, and 4 chairs were left over. So 5 is not a factor of 24.",
        "Next came 6 rows of 4. That was the same pair as 4 and 6, turned around. Mr. Lee knew he had found every pair.",
        "The factors of 24 are 1, 2, 3, 4, 6, 8, 12, and 24. Each factor has a partner that makes 24.",
    ],
    art=[
        svg(chairs(60, 120, 8, 3, 26), dims(60, 120, 8, 3, 26), chairs(330, 120, 6, 4, 26), dims(330, 120, 6, 4, 26),
            text(270, 300, "3 × 8 = 24", 28, INK), text(270, 340, "4 × 6 = 24", 28, INK), text(270, 400, "factor pairs of 24", 30, P), LEE(), bg=CREAM),
        svg(heap24(), text(260, 380, "24 chairs", 34, P), LEE(), bg=CREAM),
        svg(chairs(30, 200, 24, 1, 22), dims(30, 200, 24, 1, 22), text(290, 300, "1 × 24 = 24", 32, INK), text(290, 345, "far too long", 28, RED), LEE(650), bg=CREAM),
        svg(chairs(80, 170, 12, 2, 32), dims(80, 170, 12, 2, 32), text(270, 300, "2 × 12 = 24", 32, INK), LEE(), bg=CREAM),
        svg(chairs(60, 130, 8, 3, 30), dims(60, 130, 8, 3, 30), chairs(360, 130, 6, 4, 30), dims(360, 130, 6, 4, 30),
            text(180, 320, "3 × 8 = 24", 28, INK), text(450, 320, "4 × 6 = 24", 28, INK), LEE(660), bg=CREAM),
        svg(chairs(80, 110, 4, 5, 34), dims(80, 110, 4, 5, 34), text(148, 320, "5 × 4 = 20", 26, INK), line(250, 100, 250, 300, P, 5),
            chairs(290, 160, 4, 1, 34, NEW), text(358, 145, "4 left over", 24, P), text(300, 360, "20 + 4 = 24", 28, INK),
            text(300, 405, "5 is not a factor", 28, RED), LEE(), bg=CREAM),
        svg(card(60, 90, 170, 50, "1 × 24", 28, c=INK), card(60, 150, 170, 50, "2 × 12", 28, c=INK), card(60, 210, 170, 50, "3 × 8", 28, c=INK),
            card(60, 270, 170, 50, "4 × 6", 28, c=INK), card(60, 330, 170, 50, "6 × 4", 28, "#fde0bf", INK),
            arc_path(240, 355, 300, 325, 240, 295, P, 4), poly([(238, 295), (252, 289), (250, 303)], P, P, 1),
            text(330, 320, "same pair,", 24, P, anchor="start"), text(330, 350, "turned around", 24, P, anchor="start"), LEE(), bg=CREAM),
        svg(pair_rainbow(), "".join(text(90 + i * 125, 360, t, 24, INK) for i, t in enumerate(("1 × 24", "2 × 12", "3 × 8", "4 × 6"))), LEE(650), bg=CREAM),
    ],
    comprehension=[
        Q("How many chairs did Mr. Lee have?", "24 chairs", "20 chairs", "12 chairs", 1, LOOK(1), "Mr. Lee had 24 chairs."),
        Q("Why was 1 row of 24 chairs not good?", "it was far too long", "it had too few chairs", "the chairs were broken", 2, LOOK(2),
          "1 row of 24 chairs was far too long."),
        Q("Which two numbers are a factor pair of 24?", "3 and 8", "3 and 7", "5 and 4", 4, LOOK(4), "3 times 8 is 24."),
        Q("Why is 5 not a factor of 24?", "4 chairs were left over", "5 rows were too short", "it is an even number", 5, LOOK(5),
          "5 rows of 4 used 20 chairs, and 4 were left over."),
        Q("How did Mr. Lee know he had found every pair?", "6 and 4 was a pair he had", "he ran out of chairs", "a friend told him", 6, LOOK(6),
          "6 rows of 4 was the same pair as 4 and 6, turned around."),
    ],
    grammar=[
        Q("1 row of 24 chairs was ___ too long.", "far", "fair", "for", 2, LOOK(2), "Far too long means much too long.",
          T("<b>Far too</b> means <b>much too</b>. Far too long is very much too long.",
            "<b>far too</b> 表示<b>太……了</b>，far too long 就是太长了。")),
        Q("3 rows of 8 worked, and ___ did 4 rows of 6.", "so", "but", "if", 4, LOOK(4), "And so did means that worked too.",
          T("<b>And so did</b> tells that something else did the <b>same thing</b>.",
            "<b>and so did</b> 表示另一个也<b>一样</b>。")),
        Q("Which word joins two ideas to show a result?", "So", "Each", "Next", 5, LOOK(5), "So 5 is not a factor tells the result.",
          T("<b>So</b> can start a result. It tells what happens <b>because of</b> the idea before it.",
            "<b>so</b> 可以引出结果，表示<b>因此</b>。")),
    ],
    vocabulary=[
        Q("‘Factor’ means ___.", "a number that divides another evenly", "the answer you get after adding numbers", "a number that is very big", 5, LOOK(5),
          "5 is not a factor of 24, because 4 chairs were left over."),
        Q("‘Factor pair’ means ___.", "two numbers that multiply to make it", "two numbers that are both even", "two numbers that add together to make it", 2, LOOK(2),
          "1 times 24 is 24, so 1 and 24 are a factor pair."),
        Q("‘Equal rows’ means ___.", "rows with the same number", "rows that are very long", "rows of different sizes", 1, LOOK(1),
          "Mr. Lee wanted the same number of chairs in each row."),
    ],
)


# ================================================================ 2  Unit 1: Skip-Count to Find Multiples (4.OA.4)
def bus(x, y):
    return (rect(x, y, 150, 70, "#f4b942", "#9a6a10", 3, 12) + "".join(rect(x + 12 + i * 34, y + 12, 26, 22, "#dff0ff", "#5a6a8a", 2, 3) for i in range(4))
            + circle(x + 32, y + 72, 14, INK, INK, 1) + circle(x + 118, y + 72, 14, INK, INK, 1) + text(x + 75, y + 60, "6", 20, INK))


def timer(x, y, t):
    return circle(x, y, 40, "#ffffff", INK, 4) + rect(x - 8, y - 54, 16, 12, INK, INK, 1, 2) + text(x, y + 8, t, 20, INK)


def dot_groups(n, k, x0=70, y0=120, gap=26, gy=44):
    out = ""
    for j in range(n):
        out += "".join(circle(x0 + i * gap, y0 + j * gy, 10, OLD, "#2f5f8f", 2) for i in range(k)) + text(x0 + k * gap + 10, y0 + j * gy + 8, "6", 22, P, anchor="start")
    return out


NL60 = lambda y=300: NL(0, 60, 40, 520, y)
ZOE = lambda x=640: kid(x, 450, "#9a6ad0", long_hair=True)

BOOKS["skip-count-to-find-multiples"] = dict(
    title="Skip-Count to Find Multiples", subtitle="Will the Bus Come at That Minute?", game="factors", after="arrays-for-factor-pairs",
    focus=["multiple", "multiples", "skip counted", "timer", "left over", "divide"],
    pages=[
        "A bus stops at Zoe's corner every 6 minutes. Zoe started a timer just as one bus left.",
        "The next bus came at 6 minutes. The one after that came at 12 minutes.",
        "Zoe skip counted by 6. 6, 12, 18, 24, 30. These numbers are multiples of 6.",
        "A multiple of 6 is 6 times a whole number. 5 times 6 is 30, so 30 is a multiple of 6.",
        "Her friend asked, “Will a bus come at 42 minutes?” Zoe kept counting. 36, 42. Yes, 7 times 6 is 42.",
        "“Will one come at 45 minutes?” After 42 came 48, so the count jumped right over 45. 45 is not a multiple of 6.",
        "To test a number, skip count or divide. If 6 goes in with nothing left over, the number is a multiple of 6.",
    ],
    art=[
        svg(NL60().draw((6, 12, 18, 24, 30, 36, 42, 48, 54, 60)), NL60().hops(0, 6, 10), text(280, 140, "multiples of 6", 32, P), ZOE(650), bg=BLUE),
        svg(bus(80, 160), text(155, 290, "every 6 minutes", 28, P), timer(400, 200, "0 min"), ZOE(), bg=BLUE),
        svg(NL60().draw((6, 12)), NL60().hops(0, 6, 2, True), bus(160, 120), ZOE(650), bg=BLUE),
        svg(NL60().draw((6, 12, 18, 24, 30)), NL60().hops(0, 6, 5, True), text(280, 150, "6, 12, 18, 24, 30", 30, P), ZOE(650), bg=BLUE),
        svg(dot_groups(5, 6), text(400, 180, "5 × 6 = 30", 32, INK), text(400, 230, "30 is a multiple", 26, P), text(400, 262, "of 6", 26, P), ZOE(), bg=BLUE),
        svg(NL60().draw((36, 42)), NL60().hops(0, 6, 7), text(280, 150, "7 × 6 = 42", 32, INK), check(430, 130), ZOE(650), bg=BLUE),
        svg(NL60().draw((42, 45, 48)), NL60().hops(0, 6, 7), NL60().hop(42, 48, "", NEW), text(280, 150, "42, then 48", 30, P), text(280, 195, "jumps over 45", 30, RED), ZOE(650), bg=BLUE),
        svg(card(60, 120, 330, 70, "42 ÷ 6 = 7", 32, c=INK), check(410, 160), card(60, 230, 330, 70, "45 ÷ 6 = 7 R3", 32, c=INK), xmark(430, 265),
            text(225, 360, "3 left over, not a multiple", 24, RED), ZOE(), bg=BLUE),
    ],
    comprehension=[
        Q("How often does the bus stop at Zoe's corner?", "every 6 minutes", "every 5 minutes", "every 12 minutes", 1, LOOK(1), "A bus stops every 6 minutes."),
        Q("When did the second bus come?", "at 12 minutes", "at 6 minutes", "at 18 minutes", 2, LOOK(2), "The one after that came at 12 minutes."),
        Q("Which number is a multiple of 6?", "30", "32", "34", 4, LOOK(4), "5 times 6 is 30."),
        Q("Will a bus come at 42 minutes?", "yes, 7 times 6 is 42", "no, it skips 42", "only on Monday", 5, LOOK(5), "7 times 6 is 42."),
        Q("Why is 45 not a multiple of 6?", "the count jumps over it", "it is an odd number of buses", "it is too big a number", 6, LOOK(6),
          "After 42 came 48, so the count jumped right over 45."),
    ],
    grammar=[
        Q("Which word shows the corner belongs to Zoe?", "Zoe's", "Zoes", "Zoe", 1, LOOK(1), "Zoe's has an apostrophe and s.",
          T("Add <b>'s</b> to a name to show something <b>belongs</b> to that person, like <b>Zoe's</b> corner.",
            "名字后加 <b>'s</b> 表示<b>属于</b>这个人，比如 <b>Zoe's</b> corner（Zoe 家的街角）。")),
        Q("Which marks show the exact words someone said?", "quotation marks", "question marks", "exclamation marks", 5, LOOK(5),
          "Quotation marks go around what her friend said.",
          T("<b>Quotation marks</b> go around the <b>exact words</b> someone says.",
            "<b>引号</b>用来标出某人说的<b>原话</b>。")),
        Q("Zoe ___ counted by 6.", "skip", "skips", "skipping", 3, LOOK(3), "Skip counted is one action, counting by jumps.",
          T("<b>Skip count</b> means to count by jumps, like 6, 12, 18. In the past it is <b>skip counted</b>.",
            "<b>skip count</b> 表示跳着数，比如 6、12、18。过去式是 <b>skip counted</b>。")),
    ],
    vocabulary=[
        Q("‘Multiple’ means ___.", "a number times a whole number", "a number that is very small", "a number that is left over at the end", 4, LOOK(4),
          "A multiple of 6 is 6 times a whole number."),
        Q("‘Skip count’ means ___.", "count by jumps of the same size", "count backward by ones from 10", "count only the odd numbers", 3, LOOK(3),
          "Zoe skip counted by 6. 6, 12, 18, 24, 30."),
        Q("‘Left over’ means ___.", "the part that does not fit", "the side opposite the right", "the first bus of the day", 7, LAST,
          "If 6 goes in with nothing left over, the number is a multiple."),
    ],
)


# ================================================================ 3  Unit 2: Fraction Strips Line Up (4.NF.1)
SX, SW, SH = 80, 440, 46         # strip left, width, height


def strip(y, n, shaded=0, fill=OLD, label=True, light="#ffffff"):
    w = SW / n
    out = ""
    for i in range(n):
        out += rect(SX + i * w, y, w, SH, fill if i < shaded else light, INK, 2.5, 2)
        if label:
            out += text(SX + i * w + w / 2, y + SH / 2 + 8, "1" if n == 1 else "1/%d" % n, 20 if n < 8 else 16, "#ffffff" if i < shaded else INK)
    return out


def line_up(x, y1, y2):
    return line(x, y1, x, y2, RED, 5)


def frac(x, y, n, d, size=34, c=INK):
    return text(x, y, str(n), size, c) + line(x - size * 0.45, y + 8, x + size * 0.45, y + 8, c, 3) + text(x, y + size + 6, str(d), size, c)


NIA = lambda x=640: kid(x, 450, "#e65a7a", long_hair=True)
GRANDPA = lambda x=640: adult(x, 440, "#4f8a8b", "#d8d8d8")
WALL = lambda: strip(90, 1) + strip(150, 2) + strip(210, 4) + strip(270, 8)

BOOKS["fraction-strips-line-up"] = dict(
    title="Fraction Strips Line Up", subtitle="Seeing Equivalent Fractions on a Fraction Wall", game="fraction-bakery", after="equivalent-fractions",
    focus=["strips", "whole", "halves", "fourths", "eighths", "equivalent", "shaded"],
    pages=[
        "Nia cut paper strips that were all the same length. Each strip was one whole.",
        "She folded one strip in half. It had 2 equal parts called halves, and each part was 1/2.",
        "She folded another strip into 4 equal parts, fourths, and one more into 8 parts, eighths.",
        "Nia shaded 1/2 of one strip. Then she shaded 2/4 of the strip below. The shaded parts lined up exactly.",
        "4/8 lined up too. So 1/2, 2/4, and 4/8 are equivalent fractions. They name the same amount.",
        "Grandpa asked, “Does 3/4 line up with any eighths?” Nia shaded 6/8, and it lined up with 3/4.",
        "Split each part into 2, and there are twice as many parts and twice as many shaded. So 3/4 is the same as 6/8.",
    ],
    art=[
        svg(strip(110, 2, 1), strip(170, 4, 2), strip(230, 8, 4), line_up(SX + SW / 2, 96, 292), text(300, 360, "1/2 = 2/4 = 4/8", 34, P), NIA(), bg=LILAC),
        svg(strip(110, 1), strip(170, 1), strip(230, 1), strip(290, 1), text(300, 400, "each strip is 1 whole", 30, P), NIA(), bg=LILAC),
        svg(strip(150, 1), strip(230, 2), text(300, 340, "2 halves", 30, P), NIA(), bg=LILAC),
        svg(WALL(), text(SX - 12, 120, "whole", 18, P, anchor="end"), text(SX - 12, 180, "halves", 18, P, anchor="end"),
            text(SX - 12, 240, "fourths", 18, P, anchor="end"), text(SX - 12, 300, "eighths", 18, P, anchor="end"), NIA(), bg=LILAC),
        svg(strip(90, 1), strip(150, 2, 1), strip(210, 4, 2), strip(270, 8), line_up(SX + SW / 2, 136, 260),
            text(300, 380, "1/2 = 2/4", 34, P), NIA(), bg=LILAC),
        svg(strip(90, 1), strip(150, 2, 1), strip(210, 4, 2), strip(270, 8, 4), line_up(SX + SW / 2, 136, 322),
            text(300, 390, "1/2 = 2/4 = 4/8", 34, P), NIA(), bg=LILAC),
        svg(strip(150, 4, 3, NEW), strip(220, 8, 6, NEW), line_up(SX + SW * 3 / 4, 136, 280), text(300, 350, "3/4 = 6/8", 34, P), GRANDPA(), bg=LILAC),
        svg(frac(130, 170, 3, 4, 44), text(200, 205, "=", 44, INK), frac(270, 170, "3 × 2", "4 × 2", 34), text(370, 205, "=", 44, INK),
            frac(440, 170, 6, 8, 44), strip(300, 4, 3, NEW, False), strip(360, 8, 6, NEW, False), NIA(), bg=LILAC),
    ],
    comprehension=[
        Q("What was each paper strip?", "one whole", "one half", "one eighth", 1, LOOK(1), "Each strip was one whole."),
        Q("How many parts did the strip have after one fold?", "two", "four", "eight", 2, LOOK(2), "It had 2 equal parts called halves."),
        Q("What happened when Nia shaded 1/2 and 2/4?", "they lined up exactly", "1/2 was much longer", "2/4 was much longer", 4, LOOK(4),
          "The shaded parts lined up exactly."),
        Q("Which fractions are equivalent?", "1/2, 2/4, and 4/8", "1/2, 1/4, and 1/8", "2/4, 3/4, and 4/4", 5, LOOK(5), "1/2, 2/4, and 4/8 name the same amount."),
        Q("What lined up with 3/4?", "6/8", "3/8", "4/8", 6, LOOK(6), "Nia shaded 6/8, and it lined up with 3/4."),
    ],
    grammar=[
        Q("Which word names more than one half?", "halves", "halfs", "halfes", 2, LOOK(2), "Half changes f to v and adds es.",
          T("Some words that end in <b>f</b> change to <b>ves</b>. One <b>half</b>, two <b>halves</b>.",
            "有些以 <b>f</b> 结尾的名词复数变成 <b>ves</b>。一个 <b>half</b>，两个 <b>halves</b>。")),
        Q("The shaded parts lined up ___.", "exactly", "exact", "exacting", 4, LOOK(4), "Exactly tells how they lined up.",
          T("Words that end in <b>ly</b> often tell <b>how</b> something happens, like <b>exactly</b>.",
            "以 <b>ly</b> 结尾的词常常说明事情<b>怎样</b>发生，比如 <b>exactly</b>（正好）。")),
        Q("Nia cut paper strips. Which word is the action?", "cut", "paper", "strips", 1, LOOK(1), "Cut tells what Nia did.",
          T("Some action words look the <b>same</b> in the past, like <b>cut</b>.",
            "有些动词的过去式和原形<b>一样</b>，比如 <b>cut</b>（剪）。")),
    ],
    vocabulary=[
        Q("‘Equivalent’ means ___.", "the same amount", "a little bigger", "not the same", 5, LOOK(5), "Equivalent fractions name the same amount."),
        Q("‘Eighths’ means ___.", "8 equal parts of a whole", "8 wholes put together", "8 strips of paper", 3, LOOK(3),
          "She folded one more strip into 8 parts, eighths."),
        Q("‘Shaded’ means ___.", "colored in", "cut out", "folded in half", 4, LOOK(4), "Nia shaded 1/2 of one strip."),
    ],
)


# ================================================================ 4  Unit 2: Compare with One Half (4.NF.2)
BX, BW, BH = 90, 400, 50


def bar(y, n, k, fill, name, frac_t):
    w = BW / n
    out = "".join(rect(BX + i * w, y, w, BH, fill if i < k else "#ffffff", INK, 2.5, 2) for i in range(n))
    return out + text(BX - 12, y + 33, name, 22, P, anchor="end") + text(BX + BW + 14, y + 33, frac_t, 26, INK, anchor="start")


def half_line(y1, y2):
    return line(BX + BW / 2, y1, BX + BW / 2, y2, RED, 5) + text(BX + BW / 2, y1 - 12, "1/2", 26, RED)


SAM = lambda x=600: kid(x, 450, "#3aa06a")
LIA = lambda x=660: kid(x, 450, "#e8823a", long_hair=True)
SAMBAR = lambda y=150: bar(y, 8, 3, OLD, "Sam", "3/8")
LIABAR = lambda y=250: bar(y, 6, 4, NEW, "Lia", "4/6")

BOOKS["compare-with-one-half"] = dict(
    title="Compare with One Half", subtitle="Using a Benchmark to Compare Fractions", game="fraction-bakery", after="fraction-strips-line-up",
    focus=["compare", "one half", "benchmark", "less than", "more than", "farther"],
    pages=[
        "Sam ran 3/8 of a mile. Lia ran 4/6 of a mile. Who ran farther?",
        "The parts were different sizes, so it was hard to compare. Lia had a trick. Compare each fraction with one half.",
        "Half of 8 is 4, so one half is 4/8. 3/8 is less than 4/8, so 3/8 is less than one half.",
        "Half of 6 is 3, so one half is 3/6. 4/6 is more than 3/6, so 4/6 is more than one half.",
        "3/8 is less than one half, and 4/6 is more than one half. So 4/6 is greater, and Lia ran farther.",
        "The next day, Sam ran 5/10 of a mile and Lia ran 2/4. Both were exactly one half, so they ran the same distance.",
        "One half is a helpful benchmark. Check if a fraction is less than, equal to, or more than one half.",
    ],
    art=[
        svg(SAMBAR(), LIABAR(), half_line(120, 320), text(290, 400, "3/8 < 1/2 < 4/6", 32, P), SAM(), LIA(), bg=GREEN),
        svg(SAMBAR(), LIABAR(), text(290, 90, "1 mile each", 26, INK), text(290, 380, "who ran farther?", 30, P), SAM(), LIA(), bg=GREEN),
        svg(SAMBAR(), LIABAR(), half_line(120, 320), text(290, 400, "compare with 1/2", 30, P), LIA(), bg=GREEN),
        svg(SAMBAR(180), half_line(150, 250), text(290, 300, "1/2 = 4/8", 30, INK), text(290, 350, "3/8 < 4/8", 30, INK),
            text(290, 400, "3/8 is less than 1/2", 28, P), SAM(), bg=GREEN),
        svg(LIABAR(180), half_line(150, 250), text(290, 300, "1/2 = 3/6", 30, INK), text(290, 350, "4/6 > 3/6", 30, INK),
            text(290, 400, "4/6 is more than 1/2", 28, P), LIA(), bg=GREEN),
        svg(SAMBAR(), LIABAR(), half_line(120, 320), text(290, 380, "3/8 < 1/2 < 4/6", 32, INK), text(290, 425, "Lia ran farther", 30, P), SAM(), LIA(), bg=GREEN),
        svg(bar(150, 10, 5, OLD, "Sam", "5/10"), bar(250, 4, 2, NEW, "Lia", "2/4"), half_line(120, 320), text(290, 380, "5/10 = 1/2 = 2/4", 32, INK),
            text(290, 425, "the same distance", 30, P), SAM(), LIA(), bg=GREEN),
        svg(card(40, 100, 160, 110, "", 10), text(120, 140, "less", 24, P), text(120, 185, "3/8", 32, INK),
            card(220, 100, 160, 110, "", 10), text(300, 140, "equal", 24, P), text(300, 185, "2/4", 32, INK),
            card(400, 100, 160, 110, "", 10), text(480, 140, "more", 24, P), text(480, 185, "4/6", 32, INK),
            text(300, 290, "than 1/2", 32, RED), text(300, 350, "benchmark 1/2", 30, P), LIA(), bg=GREEN),
    ],
    comprehension=[
        Q("How far did Sam run?", "3/8 of a mile", "4/6 of a mile", "1/2 of a mile", 1, LOOK(1), "Sam ran 3/8 of a mile."),
        Q("What was Lia's trick?", "compare each with one half", "count all the parts", "run the race again", 2, LOOK(2),
          "Compare each fraction with one half."),
        Q("Is 3/8 less or more than one half?", "less", "more", "equal", 3, LOOK(3), "3/8 is less than 4/8, which is one half."),
        Q("Who ran farther on the first day?", "Lia", "Sam", "both", 5, LOOK(5), "4/6 is greater, and Lia ran farther."),
        Q("Why did they run the same distance the next day?", "both were one half", "both ran 2 miles", "they ran together", 6, LOOK(6),
          "5/10 and 2/4 were both exactly one half."),
    ],
    grammar=[
        Q("Who ran ___, Sam or Lia?", "farther", "farer", "more far", 1, LOOK(1), "Farther compares how far two people went.",
          T("<b>Farther</b> compares <b>distance</b>. Lia ran farther than Sam.",
            "<b>farther</b> 用来比较<b>距离</b>，Lia 比 Sam 跑得更远。")),
        Q("Which word asks about a person?", "Who", "What", "When", 1, LOOK(1), "Who asks about a person.",
          T("<b>Who</b> asks about a <b>person</b>. <b>What</b> asks about a thing, and <b>when</b> asks about time.",
            "<b>who</b> 问<b>人</b>，<b>what</b> 问东西，<b>when</b> 问时间。")),
        Q("Sam ___ 3/8 of a mile.", "ran", "runned", "run", 1, LOOK(1), "Run becomes ran in the past.",
          T("Some action words change in the past. <b>Run</b> becomes <b>ran</b>.",
            "有些动词的过去式是不规则的。<b>run</b>（跑）变成 <b>ran</b>。")),
    ],
    vocabulary=[
        Q("‘Benchmark’ means ___.", "a number to compare with", "a long wooden bench", "the finish line of a race", 7, LAST,
          "One half is a helpful benchmark to compare fractions with."),
        Q("‘Compare’ means ___.", "see which is more or less", "add two numbers together", "cut into equal parts", 2, LOOK(2),
          "Lia compared each fraction with one half."),
        Q("‘Greater’ means ___.", "more", "less", "the same", 5, LOOK(5), "4/6 is greater than 3/8."),
    ],
)


# ================================================================ 5  Unit 5: Times as Many as Tall (4.OA.1, 4.OA.2)
U5 = 34        # one foot on the bars


def tbar(x, y, n, fill, label=True):
    return "".join(rect(x + i * 3 * U5, y, 3 * U5, 44, fill, INK, 2.5, 3) + (text(x + i * 3 * U5 + 1.5 * U5, y + 30, "3", 22, INK) if label else "") for i in range(n))


def brace_top(x1, x2, y, t, c=P):
    return line(x1, y, x2, y, c, 4) + line(x1, y, x1, y + 12, c, 4) + line(x2, y, x2, y + 12, c, 4) + text((x1 + x2) / 2, y - 12, t, 24, c)


def tree(x, base, h, r):
    return rect(x - 8, base - h, 16, h, "#8a5a2a", "#5a3a1a", 2, 3) + circle(x, base - h, r, "#5cbf4a", "#2f7a2a", 3)


KIM = lambda x=640: kid(x, 450, "#c0563a", long_hair=True)
BRO = lambda x=560: kid(x, 450, "#3a7ac0")

BOOKS["times-as-many-as-tall"] = dict(
    title="Times as Many as Tall", subtitle="Multiplying to Compare, Not Adding", game="math-park", after="multiplicative-comparison",
    focus=["times as tall", "bar", "multiply", "taller", "add", "times"],
    pages=[
        "Kim planted a young tree that was 3 feet tall. Next to it stood an old oak tree.",
        "The old oak was 4 times as tall as the young tree. How tall was the oak?",
        "Kim drew a bar for the young tree. Then she drew 4 bars of the same size for the oak.",
        "4 times 3 is 12. The oak was 12 feet tall.",
        "Her brother said, “4 times as tall means 4 feet taller.” Kim shook her head. 3 plus 4 is only 7.",
        "Times as tall means multiply. Taller by means add. 4 times as tall is 12 feet, but 4 feet taller is just 7 feet.",
        "A sunflower was 2 feet tall, and a fence was 3 times as tall. 3 times 2 is 6, so the fence was 6 feet tall.",
    ],
    art=[
        svg(text(60, 150, "young", 22, P, anchor="end"), tbar(70, 120, 1, TG), text(60, 230, "oak", 22, P, anchor="end"), tbar(70, 200, 4, TO),
            brace_top(70, 70 + 12 * U5, 190, "12 feet"), text(270, 340, "4 × 3 = 12", 32, INK), KIM(), bg=GREEN),
        svg(tree(150, 420, 50, 30), text(150, 320, "3 feet", 24, P), tree(380, 420, 250, 70), text(380, 80, "old oak", 24, P), KIM(), bg=GREEN),
        svg(tree(120, 420, 50, 30), text(120, 320, "3 feet", 24, P), tree(330, 420, 250, 70), text(330, 80, "4 times as tall", 24, P),
            text(420, 180, "? feet", 28, RED, anchor="start"), KIM(), bg=GREEN),
        svg(text(60, 150, "young", 22, P, anchor="end"), tbar(70, 120, 1, TG), text(60, 240, "oak", 22, P, anchor="end"), tbar(70, 210, 4, TO),
            text(280, 330, "4 bars of 3", 30, P), KIM(), bg=GREEN),
        svg(text(60, 150, "young", 22, P, anchor="end"), tbar(70, 120, 1, TG), text(60, 240, "oak", 22, P, anchor="end"), tbar(70, 210, 4, TO),
            brace_top(70, 70 + 12 * U5, 196, "12 feet"), text(280, 330, "4 × 3 = 12", 34, INK), KIM(), bg=GREEN),
        svg(tbar(70, 140, 1, TG), rect(70 + 3 * U5, 140, 4 * U5, 44, "#e3d8f7", INK, 2.5, 3), text(70 + 5 * U5, 170, "4", 22, INK),
            brace_top(70, 70 + 7 * U5, 126, "7 feet"), text(200, 260, "3 + 4 = 7", 32, INK), text(200, 310, "that is 4 feet taller", 26, RED),
            text(200, 350, "not 4 times as tall", 26, RED), BRO(), KIM(650), bg=GREEN),
        svg(text(60, 110, "4 times as tall", 22, P, anchor="start"), tbar(60, 125, 4, TO), text(500, 158, "12", 26, INK, anchor="start"),
            text(60, 250, "4 feet taller", 22, P, anchor="start"), tbar(60, 265, 1, TG), rect(60 + 3 * U5, 265, 4 * U5, 44, "#e3d8f7", INK, 2.5, 3),
            text(60 + 5 * U5, 295, "4", 22, INK), text(60 + 7 * U5 + 14, 298, "7", 26, INK, anchor="start"),
            text(270, 375, "times as tall, multiply", 24, INK), text(270, 410, "feet taller, add", 24, INK), KIM(), bg=GREEN),
        svg(text(60, 150, "sunflower", 22, P, anchor="start"), rect(60, 165, 2 * U5, 44, TG, INK, 2.5, 3), text(60 + U5, 195, "2", 22, INK),
            text(60, 270, "fence", 22, P, anchor="start"), "".join(rect(60 + i * 2 * U5, 285, 2 * U5, 44, TO, INK, 2.5, 3) + text(60 + i * 2 * U5 + U5, 315, "2", 22, INK) for i in range(3)),
            text(60 + 6 * U5 + 16, 318, "6 feet", 24, P, anchor="start"), text(270, 400, "3 × 2 = 6", 32, INK), KIM(), bg=GREEN),
    ],
    comprehension=[
        Q("How tall was the young tree?", "3 feet", "4 feet", "12 feet", 1, LOOK(1), "Kim planted a young tree that was 3 feet tall."),
        Q("How many times as tall as the young tree was the oak?", "4 times", "3 times", "12 times", 2, LOOK(2), "The old oak was 4 times as tall."),
        Q("How tall was the oak?", "12 feet", "7 feet", "4 feet", 4, LOOK(4), "4 times 3 is 12."),
        Q("What mistake did her brother make?", "he added instead", "he forgot the tree", "he used inches", 5, LOOK(5),
          "He thought 4 times as tall meant 4 feet taller, 3 plus 4."),
        Q("How tall was the fence?", "6 feet", "5 feet", "3 feet", 7, LAST, "3 times 2 is 6."),
    ],
    grammar=[
        Q("The oak was 4 times as tall ___ the young tree.", "as", "than", "to", 2, LOOK(2), "Times as tall as is the full phrase.",
          T("To compare with times, say <b>times as tall as</b>. The oak was 4 times <b>as</b> tall <b>as</b> the young tree.",
            "用倍数比较时说 <b>times as tall as</b>，橡树是小树的 4 倍高。")),
        Q("Which word compares two heights?", "taller", "tall", "tallest", 5, LOOK(5), "Taller compares two things.",
          T("Add <b>er</b> to compare <b>two</b> things, like <b>tall</b> and <b>taller</b>.",
            "比较<b>两个</b>东西时加 <b>er</b>，比如 <b>tall</b> 和 <b>taller</b>。")),
        Q("Kim ___ her head.", "shook", "shaked", "shakes ago", 5, LOOK(5), "Shake becomes shook in the past.",
          T("Some action words change in the past. <b>Shake</b> becomes <b>shook</b>.",
            "有些动词的过去式是不规则的。<b>shake</b>（摇）变成 <b>shook</b>。")),
    ],
    vocabulary=[
        Q("‘4 times as tall’ means ___.", "4 of the same height", "just 4 feet more than it", "4 feet shorter than it", 3, LOOK(3), "Kim drew 4 bars of the same size."),
        Q("‘Bar’ in this story means ___.", "a long box in a drawing", "a candy treat to eat", "a metal pole for climbing", 3, LOOK(3), "Kim drew a bar for the young tree."),
        Q("‘Multiply’ means ___.", "use equal groups many times", "take some of them away", "share into smaller parts", 6, LOOK(6), "Times as tall means multiply."),
    ],
)


# ================================================================ 6  Unit 6: Divide with an Area Model (4.NBT.6)
AX, AY, AU = 110, 150, 15      # left, top, px per unit across; height 4 rows of 40
AH = 160


def area_box(split=True, top=(None, None), fill=(TB, TO), inside=("80", "16"), whole_label=None):
    w1, w2 = 20 * AU, 4 * AU
    if not split:
        out = rect(AX, AY, w1 + w2, AH, TB, INK, 4, 4) + text(AX + (w1 + w2) / 2, AY + AH / 2 + 12, whole_label or "96", 36, INK)
    else:
        out = rect(AX, AY, w1, AH, fill[0], INK, 4, 4) + rect(AX + w1, AY, w2, AH, fill[1], INK, 4, 4)
        out += text(AX + w1 / 2, AY + AH / 2 + 12, inside[0], 34, INK) + text(AX + w1 + w2 / 2, AY + AH / 2 + 12, inside[1], 28, INK)
    out += text(AX - 16, AY + AH / 2 + 10, "4", 30, P, anchor="end")
    if top[0]:
        out += text(AX + w1 / 2, AY - 16, top[0], 30, P)
    if top[1]:
        out += text(AX + w1 + w2 / 2, AY - 16, top[1], 30, P)
    return out


def album(x, y, t=""):
    return rect(x, y, 70, 86, "#e65a7a", "#8a1f3f", 3, 6) + rect(x + 8, y + 10, 54, 66, "#ffffff", "#e6c0d0", 2, 3) + (text(x + 35, y + 52, t, 22, INK) if t else "")


def sticks96(x, y):
    return ("".join(rect(x + i * 20, y, 14, 110, OLD, "#2f5f8f", 2, 2) for i in range(9))
            + "".join(rect(x + 190 + (i % 2) * 20, y + (i // 2) * 20, 14, 14, OLD, "#2f5f8f", 2, 2) for i in range(6)))


OWEN = lambda x=640: kid(x, 450, "#4fb0b0")

BOOKS["divide-with-an-area-model"] = dict(
    title="Divide with an Area Model", subtitle="Splitting 96 into Easy Parts", game="number-farm", after="multiplying-two-digit-numbers",
    focus=["divide", "divided", "rectangle", "split", "albums", "checked"],
    pages=[
        "Owen had 96 stickers. He wanted to put the same number in each of his 4 albums.",
        "Owen drew a rectangle. One side was 4, for the 4 albums. The area inside was 96.",
        "96 was hard to divide all at once, so he split it into 80 and 16.",
        "80 divided by 4 is 20. He wrote 20 on top of the first part.",
        "16 divided by 4 is 4. He wrote 4 on top of the second part.",
        "20 plus 4 is 24. So 96 divided by 4 is 24. Each album got 24 stickers.",
        "Owen checked by multiplying. 4 times 24 is 96, so his answer was right.",
    ],
    art=[
        svg(area_box(top=("20", "4")), text(260, 380, "96 ÷ 4 = 24", 34, P), OWEN(), bg=SAND),
        svg(sticks96(60, 120), text(170, 270, "96 stickers", 28, P), "".join(album(300 + i * 78, 140) for i in range(4)), text(450, 270, "4 albums", 28, P), OWEN(), bg=SAND),
        svg(area_box(split=False), text(AX + 12 * AU, AY - 16, "?", 30, RED), text(260, 380, "4 × ? = 96", 32, INK), OWEN(), bg=SAND),
        svg(area_box(), text(260, 380, "96 = 80 + 16", 32, INK), OWEN(), bg=SAND),
        svg(area_box(top=("20", None)), text(260, 380, "80 ÷ 4 = 20", 32, INK), OWEN(), bg=SAND),
        svg(area_box(top=("20", "4")), text(260, 380, "16 ÷ 4 = 4", 32, INK), OWEN(), bg=SAND),
        svg(area_box(top=("20", "4")), text(260, 380, "20 + 4 = 24", 32, INK), text(260, 425, "96 ÷ 4 = 24", 32, P), OWEN(), bg=SAND),
        svg("".join(album(60 + i * 100, 140, "24") for i in range(4)), text(240, 300, "4 × 24 = 96", 34, INK), check(410, 290), OWEN(), bg=SAND),
    ],
    comprehension=[
        Q("How many stickers did Owen have?", "96", "24", "80", 1, LOOK(1), "Owen had 96 stickers."),
        Q("Why was one side of the rectangle 4?", "for the 4 albums", "for 4 friends", "for 4 pages", 2, LOOK(2), "One side was 4, for the 4 albums."),
        Q("How did Owen split 96?", "into 80 and 16", "into 90 and 6", "into 50 and 46", 3, LOOK(3), "He split it into 80 and 16."),
        Q("How many stickers did each album get?", "24", "20", "4", 6, LOOK(6), "Each album got 24 stickers."),
        Q("How did Owen check his answer?", "he multiplied", "he added 96 and 4", "he asked a friend", 7, LAST, "4 times 24 is 96."),
    ],
    grammar=[
        Q("96 was hard to divide all at once, ___ he split it.", "so", "or", "but", 3, LOOK(3), "So tells what he did because it was hard.",
          T("<b>So</b> joins two ideas. The second part tells <b>what happened because of</b> the first.",
            "<b>so</b> 连接两个意思，后半句说明<b>因此</b>发生了什么。")),
        Q("He ___ 20 on top of the first part.", "wrote", "writed", "writes ago", 4, LOOK(4), "Write becomes wrote in the past.",
          T("Some action words change in the past. <b>Write</b> becomes <b>wrote</b>.",
            "有些动词的过去式是不规则的。<b>write</b>（写）变成 <b>wrote</b>。")),
        Q("Which word names more than one album?", "albums", "album", "albumes", 1, LOOK(1), "Album adds s to mean more than one.",
          T("Most naming words add <b>s</b> to mean more than one, like <b>album</b> and <b>albums</b>.",
            "大多数名词加 <b>s</b> 表示复数，比如 <b>album</b>（相册）和 <b>albums</b>。")),
    ],
    vocabulary=[
        Q("‘Divide’ means ___.", "split into equal groups", "put two numbers together", "make a number bigger", 4, LOOK(4), "80 divided by 4 is 20, 4 equal groups of 20."),
        Q("‘Split’ means ___.", "break into parts", "stick back together", "count very fast", 3, LOOK(3), "He split 96 into 80 and 16."),
        Q("‘Check’ means ___.", "make sure it is right", "make a new problem", "write it more neatly", 7, LAST, "Owen checked by multiplying."),
    ],
)


# ================================================================ 7  Unit 7: Reading a Protractor (4.MD.6)
PCX, PCY, PR = 290, 400, 260


def pt(deg, r):
    a = math.radians(deg)
    return PCX + r * math.cos(a), PCY - r * math.sin(a)


def protractor(hi=()):
    """outer row (blue) counts up from the left, inner row (orange) counts up from the right.
    hi lists (position in degrees from the right, "in" / "out" / "both"): only the numbers at that spot turn red"""
    hi = dict(hi)
    out = '<path d="M%d,%d A%d,%d 0 0 1 %d,%d Z" fill="#fffbe8" stroke="%s" stroke-width="4"/>' % (PCX - PR, PCY, PR, PR, PCX + PR, PCY, INK)
    for d in range(0, 181, 5):
        x1, y1 = pt(d, PR)
        x2, y2 = pt(d, PR - (20 if d % 10 == 0 else 11))
        out += line(x1, y1, x2, y2, INK, 2.5 if d % 10 == 0 else 1.5)
    for d in range(0, 181, 10):
        dd = min(max(d, 4), 176)            # keep the 0 and 180 labels off the bottom edge
        ox, oy = pt(dd, PR - 38)
        ix, iy = pt(dd, PR - 70)
        h = hi.get(d, "")
        ro, ri = h in ("out", "both"), h in ("in", "both")
        out += text(ox, oy + 7, str(180 - d), 24 if ro else 18, RED if ro else OLD)
        out += text(ix, iy + 7, str(d), 24 if ri else 18, RED if ri else NEW)
    out += circle(PCX, PCY, 6, INK, INK, 1)
    return out


def ray(deg, c=P, r=PR + 40):
    x, y = pt(deg, r)
    return line(PCX, PCY, x, y, c, 6) + poly([(x, y), pt(deg + 3, r - 22), pt(deg - 3, r - 22)], c, c, 1)


def base_ray(c=P):
    return line(PCX, PCY, PCX + PR + 50, PCY, c, 6) + poly([(PCX + PR + 50, PCY), (PCX + PR + 30, PCY - 9), (PCX + PR + 30, PCY + 9)], c, c, 1)


def angle_arc(deg, r=60, c=RED):
    x, y = pt(deg, r)
    return '<path d="M%d,%d A%d,%d 0 0 0 %d,%d" fill="none" stroke="%s" stroke-width="5"/>' % (PCX + r, PCY, r, r, x, y, c)


def sq_corner(x, y, s=24, c=INK):
    return line(x + s, y, x + s, y - s, c, 3) + line(x, y - s, x + s, y - s, c, 3)


ELI = lambda x=650: kid(x, 450, "#6a7ad0")

BOOKS["reading-a-protractor"] = dict(
    title="Reading a Protractor", subtitle="Which Row of Numbers Do I Read?", game="angle-harbor", after="angles-and-their-measures",
    focus=["protractor", "degrees", "vertex", "ray", "acute", "obtuse"],
    pages=[
        "Eli got a protractor, a tool that measures angles in degrees.",
        "The protractor had two rows of numbers. The outer row counted up from the left, and the inner row counted up from the right.",
        "Eli put the center mark on the corner of the angle, the vertex. He lined up one ray with a 0.",
        "The other ray crossed two numbers, 50 and 130. Which one was right?",
        "His bottom ray sat on the 0 of the inner row, so he read the inner row. The angle was 50 degrees.",
        "It was smaller than a square corner, so 50 made sense. An angle smaller than a square corner is acute.",
        "Next, Eli measured a wide angle. Starting from the same 0, it was 130 degrees, an obtuse angle.",
    ],
    art=[
        svg(protractor(((0, "in"), (50, "in"))), base_ray(), ray(50), angle_arc(50), text(PCX, 90, "50 degrees", 30, P), ELI(660), bg=BLUE),
        svg(protractor(), text(PCX, 100, "protractor", 32, P), ELI(660), bg=BLUE),
        svg(protractor(((180, "out"), (0, "in"))), text(90, 100, "outer row, 0 on the left", 22, OLD), text(490, 100, "inner row, 0 on the right", 22, NEW), ELI(660), bg=BLUE),
        svg(protractor(((0, "in"),)), base_ray(), circle(PCX, PCY, 12, RED, "#8a1f1f", 2), text(PCX, PCY + 44, "vertex", 26, RED), ELI(660), bg=BLUE),
        svg(protractor(((50, "both"),)), base_ray(), ray(50), text(PCX, 90, "50 or 130?", 30, P), ELI(660), bg=BLUE),
        svg(protractor(((0, "in"), (50, "in"))), base_ray(), ray(50), angle_arc(50), text(PCX, 90, "inner row, 50", 28, P), ELI(660), bg=BLUE),
        svg(protractor(((50, "in"), (90, "in"))), base_ray(), ray(50), angle_arc(50), line(PCX, PCY, PCX, PCY - PR, "#3aa06a", 4), sq_corner(PCX, PCY, 24, "#3aa06a"),
            text(PCX, 80, "50 is less than 90", 28, P), text(PCX, 115, "acute", 28, RED), ELI(660), bg=BLUE),
        svg(protractor(((0, "in"), (130, "in"))), base_ray(), ray(130), angle_arc(130), text(PCX, 90, "130 degrees, obtuse", 28, P), ELI(660), bg=BLUE),
    ],
    comprehension=[
        Q("What does a protractor measure?", "angles", "weights", "lengths", 1, LOOK(1), "A protractor measures angles in degrees."),
        Q("Where did Eli put the center mark?", "on the vertex", "on the number 90", "at the end of a ray", 3, LOOK(3), "He put it on the corner, the vertex."),
        Q("Which two numbers did the ray cross?", "50 and 130", "40 and 140", "50 and 150", 4, LOOK(4), "The other ray crossed 50 and 130."),
        Q("Why did Eli read the inner row?", "his ray sat on its 0", "it had bigger numbers", "it was blue", 5, LOOK(5),
          "His bottom ray sat on the 0 of the inner row."),
        Q("What kind of angle was 130 degrees?", "obtuse", "acute", "right", 7, LAST, "It was 130 degrees, an obtuse angle."),
    ],
    grammar=[
        Q("The outer row counted ___ from the left.", "up", "on", "at", 2, LOOK(2), "Count up means count to bigger numbers.",
          T("<b>Count up</b> means count to <b>bigger</b> numbers. <b>Count down</b> means count to smaller ones.",
            "<b>count up</b> 表示往<b>大</b>数数，<b>count down</b> 表示往小数数。")),
        Q("Which one was ___?", "right", "write", "rite", 4, LOOK(4), "Right here means correct.",
          T("<b>Right</b> can mean <b>correct</b>. It sounds like <b>write</b> but means something different.",
            "<b>right</b> 可以表示<b>正确</b>，它和 <b>write</b>（写）读音一样，意思不同。")),
        Q("Eli ___ a protractor.", "got", "getted", "gots", 1, LOOK(1), "Get becomes got in the past.",
          T("Some action words change in the past. <b>Get</b> becomes <b>got</b>.",
            "有些动词的过去式是不规则的。<b>get</b>（得到）变成 <b>got</b>。")),
    ],
    vocabulary=[
        Q("‘Vertex’ means ___.", "the corner where rays meet", "the very middle of a long line", "the top of a number", 3, LOOK(3),
          "Eli put the center mark on the corner, the vertex."),
        Q("‘Acute’ means ___.", "smaller than a square corner", "exactly a square corner", "wider than a square corner", 6, LOOK(6),
          "An angle smaller than a square corner is acute."),
        Q("‘Degrees’ means ___.", "units that measure angles", "units that measure time", "units that measure weight", 1, LOOK(1),
          "A protractor measures angles in degrees."),
    ],
)


# ================================================================ 8  Unit 8: Parallel and Perpendicular (4.G.1)
def street(x1, y1, x2, y2, name, c="#9a9aa8", lx=None, ly=None, nc=INK):
    return line(x1, y1, x2, y2, c, 22) + line(x1, y1, x2, y2, "#ffffff", 2) + (text(lx, ly, name, 20, nc, anchor="start") if name else "")


def town(hl=()):
    c = lambda k: (OLD if k in hl else "#9a9aa8")
    out = rect(30, 70, 520, 340, "#e6f0d8", "#9ab08a", 3, 10)
    out += street(30, 160, 550, 160, "", c("oak")) + street(30, 320, 550, 320, "", c("elm"))
    out += street(230, 70, 230, 410, "", c("main")) + street(330, 410, 520, 70, "", c("long"))
    out += text(40, 145, "Oak St", 20, INK, anchor="start") + text(40, 305, "Elm St", 20, INK, anchor="start")
    out += text(240, 95, "Main St", 20, INK, anchor="start") + text(470, 120, "Long Rd", 20, INK, anchor="end")
    return out


def corner_mark(x, y, dx, dy, s=22, c=RED):
    return line(x + dx * s, y, x + dx * s, y + dy * s, c, 4) + line(x, y + dy * s, x + dx * s, y + dy * s, c, 4)


def gap_arrow(x, y1, y2, c=P):
    return (line(x, y1 + 14, x, y2 - 14, c, 4) + poly([(x, y1 + 2), (x - 9, y1 + 16), (x + 9, y1 + 16)], c, c, 1)
            + poly([(x, y2 - 2), (x - 9, y2 - 16), (x + 9, y2 - 16)], c, c, 1))


ROSA = lambda x=650: kid(x, 450, "#e8823a", long_hair=True)

BOOKS["parallel-and-perpendicular"] = dict(
    title="Parallel and Perpendicular", subtitle="Finding Special Lines on a Town Map", game="kite-festival", after="points-lines-rays-and-angles",
    focus=["parallel", "perpendicular", "square corner", "right angle", "lines", "map"],
    pages=[
        "Rosa looked at a map of her town. The streets looked like straight lines.",
        "Oak Street and Elm Street never met. They stayed the same distance apart. They were parallel lines.",
        "Main Street crossed Oak Street and made a square corner. Lines that meet at a square corner are perpendicular.",
        "Long Road crossed Oak Street too, but the corners were not square. Those lines are not perpendicular.",
        "Main Street was perpendicular to Elm Street as well. It made 4 square corners there.",
        "Rosa looked at her window at home. The two sides were parallel, and the top met each side at a square corner.",
        "Parallel lines never meet. Perpendicular lines meet at a square corner, a right angle.",
    ],
    art=[
        svg(town(("oak", "elm", "main")), corner_mark(241, 149, 1, -1), corner_mark(241, 309, 1, -1), ROSA(), bg=CREAM),
        svg(town(), text(290, 450, "a map of Rosa's town", 26, P), ROSA(), bg=CREAM),
        svg(town(("oak", "elm")), gap_arrow(150, 172, 308), gap_arrow(520, 172, 308), text(290, 450, "parallel, same distance apart", 26, P), ROSA(), bg=CREAM),
        svg(town(("oak", "main")), corner_mark(241, 149, 1, -1), corner_mark(219, 171, -1, 1), corner_mark(241, 171, 1, 1), corner_mark(219, 149, -1, -1),
            text(290, 450, "perpendicular, square corners", 26, P), ROSA(), bg=CREAM),
        svg(town(("oak", "long")), '<path d="M%d,%d A40,40 0 0 0 %d,%d" fill="none" stroke="%s" stroke-width="5"/>' % (478, 160, 452, 128, RED),
            xmark(500, 210), text(290, 450, "not square, not perpendicular", 26, RED), ROSA(), bg=CREAM),
        svg(town(("elm", "main")), corner_mark(241, 309, 1, -1), corner_mark(219, 331, -1, 1), corner_mark(241, 331, 1, 1), corner_mark(219, 309, -1, -1),
            text(290, 450, "4 square corners", 26, P), ROSA(), bg=CREAM),
        svg(rect(150, 90, 240, 300, "#dff0ff", "#8a5a2a", 3, 4), line(150, 90, 150, 390, OLD, 10), line(390, 90, 390, 390, OLD, 10),
            line(150, 90, 390, 90, NEW, 10), corner_mark(150, 90, 1, 1, 26), corner_mark(390, 90, -1, 1, 26), text(100, 250, "parallel", 22, OLD, anchor="end"),
            text(270, 72, "perpendicular", 22, NEW), ROSA(), bg=CREAM),
        svg(line(60, 150, 260, 150, OLD, 8), line(60, 230, 260, 230, OLD, 8), text(160, 300, "parallel", 28, OLD), text(160, 335, "never meet", 22, INK),
            line(340, 250, 520, 250, NEW, 8), line(430, 100, 430, 250, NEW, 8), corner_mark(430, 250, 1, -1, 26), text(430, 300, "perpendicular", 28, NEW),
            text(430, 335, "a right angle", 22, INK), ROSA(), bg=CREAM),
    ],
    comprehension=[
        Q("What did Rosa look at?", "a map of her town", "a book of animals", "a photo of school", 1, LOOK(1), "Rosa looked at a map of her town."),
        Q("Which two streets were parallel?", "Oak and Elm", "Oak and Main", "Main and Long", 2, LOOK(2), "Oak Street and Elm Street never met."),
        Q("What did Main Street and Oak Street make?", "a square corner", "a big circle shape", "a curvy street", 3, LOOK(3), "Main Street crossed Oak Street and made a square corner."),
        Q("Why were Long Road and Oak Street not perpendicular?", "the corners were not square", "the two roads never met", "they were both much too short", 4, LOOK(4),
          "The corners were not square."),
        Q("How many square corners did Main and Elm make?", "four", "two", "one", 5, LOOK(5), "It made 4 square corners there."),
    ],
    grammar=[
        Q("Oak Street and Elm Street ___ met.", "never", "ever", "not ever", 2, LOOK(2), "Never means not at any time.",
          T("<b>Never</b> means <b>not at any time</b>. Parallel lines never meet.",
            "<b>never</b> 表示<b>从不</b>。平行线永远不相交。")),
        Q("Which word is a street name?", "Main Street", "square corner", "straight lines", 3, LOOK(3), "Street names start with capital letters.",
          T("Names of streets, like <b>Main Street</b>, are proper nouns. Each word starts with a <b>capital letter</b>.",
            "街道名称，比如 <b>Main Street</b>，是专有名词，每个词首字母都要<b>大写</b>。")),
        Q("Main Street ___ Oak Street.", "crossed", "crossd", "crossing ago", 3, LOOK(3), "Cross adds ed in the past.",
          T("Many action words add <b>ed</b> in the past, like <b>cross</b> and <b>crossed</b>.",
            "很多动词过去式加 <b>ed</b>，比如 <b>cross</b> 和 <b>crossed</b>。")),
    ],
    vocabulary=[
        Q("‘Parallel’ means ___.", "always the same distance apart", "meeting at a square corner", "going around in a circle", 2, LOOK(2),
          "Oak and Elm stayed the same distance apart. They were parallel."),
        Q("‘Perpendicular’ means ___.", "meeting at a square corner", "never meeting at all", "bending around like a big curve", 3, LOOK(3),
          "Lines that meet at a square corner are perpendicular."),
        Q("‘Right angle’ means ___.", "a square corner", "a very sharp point", "a wide open corner", 7, LAST, "A square corner is a right angle."),
    ],
)


# ================================================================ 9  Unit 8: Triangles by Their Angles (4.G.2)
def kite(pts, fill, tail_at=None):
    out = poly(pts, fill, INK, 4)
    if tail_at:
        x, y = tail_at
        out += '<path d="M%d,%d q-20,30 0,60 q20,30 0,60" fill="none" stroke="%s" stroke-width="3"/>' % (x, y, INK)
        out += "".join(poly([(x - 10 + (k % 2) * 4, y + 30 + k * 30), (x + 10 + (k % 2) * 4, y + 30 + k * 30), (x + (k % 2) * 4, y + 44 + k * 30)], fill, INK, 2) for k in range(3))
    return out


RIGHT_T = [(80, 120), (80, 300), (240, 300)]
ACUTE_T = [(330, 300), (500, 300), (430, 110)]
OBTUSE_T = [(60, 320), (420, 320), (130, 230)]


def tri_marks_right(pts, c=RED):
    x, y = pts[1]
    return corner_mark(x, y, 1, -1, 26, c)


def arc_at(p, a1, a2, r=30, c=RED):
    """the arc inside the angle from direction a1 to a2 (degrees, either order)"""
    a1, a2 = a1 % 360, a2 % 360
    if (a2 - a1) % 360 > 180:
        a1, a2 = a2, a1
    x, y = p
    x1, y1 = x + r * math.cos(math.radians(a1)), y - r * math.sin(math.radians(a1))
    x2, y2 = x + r * math.cos(math.radians(a2)), y - r * math.sin(math.radians(a2))
    return '<path d="M%d,%d A%d,%d 0 0 0 %d,%d" fill="none" stroke="%s" stroke-width="5"/>' % (x1, y1, r, r, x2, y2, c)


def ang(p, q):
    return math.degrees(math.atan2(-(q[1] - p[1]), q[0] - p[0]))


def all_arcs(pts, c=RED):
    out = ""
    for i in range(3):
        p, q, r = pts[i], pts[(i + 1) % 3], pts[(i + 2) % 3]
        a, b = ang(p, q) % 360, ang(p, r) % 360
        if (b - a) % 360 > 180:
            a, b = b, a
        out += arc_at(p, a, b, 30, c)
    return out


def card_corner(x, y, w=110, h=80):
    """a white index card with its square corner at x, y (bottom-left)"""
    return rect(x, y - h, w, h, "#ffffff", "#8a80a8", 3, 2)


BEN = lambda x=650: kid(x, 450, "#3aa06a")

BOOKS["triangles-by-their-angles"] = dict(
    title="Triangles by Their Angles", subtitle="Right, Acute, and Obtuse Kites", game="kite-festival", after="classifying-two-dimensional-shapes",
    focus=["triangle", "right triangle", "acute", "obtuse", "square corner", "angles"],
    pages=[
        "At the kite festival, Ben saw three kites shaped like triangles. Each kite had different angles.",
        "The red kite had one square corner. A triangle with a right angle is a right triangle.",
        "The blue kite had three angles that were all smaller than a square corner. It was an acute triangle.",
        "The green kite had one wide angle, bigger than a square corner. It was an obtuse triangle.",
        "Ben checked each corner with the corner of a card. The card fit the red kite's square corner exactly.",
        "Can a triangle have two right angles? Ben tried to draw one, but the two sides never met.",
        "Every triangle has at least two acute angles. The third angle tells if it is right, acute, or obtuse.",
    ],
    art=[
        svg(kite(RIGHT_T, "#e64a4a", (160, 300)), kite(ACUTE_T, OLD, (415, 300)), text(160, 90, "right", 24, P), text(415, 90, "acute", 24, P), BEN(), bg=BLUE),
        svg(kite([(60, 140), (60, 280), (180, 280)], "#e64a4a", (100, 280)), kite([(230, 280), (360, 280), (300, 120)], OLD, (300, 280)),
            kite([(390, 260), (560, 260), (420, 200)], "#3aa06a", (470, 260)), text(290, 90, "three triangle kites", 28, P), BEN(), bg=BLUE),
        svg(kite(RIGHT_T, "#e64a4a"), tri_marks_right(RIGHT_T, INK), text(360, 200, "1 right angle", 28, P), text(360, 245, "right triangle", 28, INK), BEN(), bg=BLUE),
        svg(kite(ACUTE_T, OLD), all_arcs(ACUTE_T), text(160, 180, "3 acute angles", 28, P), text(160, 225, "acute triangle", 28, INK), BEN(), bg=BLUE),
        svg(kite(OBTUSE_T, "#3aa06a"), arc_at(OBTUSE_T[2], ang(OBTUSE_T[2], OBTUSE_T[1]), ang(OBTUSE_T[2], OBTUSE_T[0]) % 360, 30),
            text(290, 140, "1 obtuse angle", 28, P), text(290, 400, "obtuse triangle", 28, INK), BEN(), bg=BLUE),
        svg(kite(RIGHT_T, "#e64a4a"), card_corner(80, 300), check(210, 190), text(380, 200, "fits exactly", 28, P), text(380, 245, "a square corner", 26, INK), BEN(), bg=BLUE),
        svg(line(120, 330, 420, 330, INK, 6), line(120, 330, 120, 90, INK, 6), line(420, 330, 420, 90, INK, 6), corner_mark(120, 330, 1, -1, 26, RED),
            corner_mark(420, 330, -1, -1, 26, RED), text(270, 200, "the sides", 26, RED), text(270, 235, "never meet", 26, RED), xmark(270, 120), BEN(), bg=BLUE),
        svg(kite([(40, 300), (40, 180), (170, 300)], "#e64a4a"), corner_mark(40, 300, 1, -1, 22, INK), text(100, 350, "right", 24, P),
            kite([(210, 300), (330, 300), (270, 170)], OLD), text(270, 350, "acute", 24, P),
            kite([(370, 300), (560, 300), (410, 250)], "#3aa06a"), text(470, 350, "obtuse", 24, P),
            text(300, 120, "at least 2 acute angles", 28, P), BEN(660), bg=BLUE),
    ],
    comprehension=[
        Q("Where did Ben see the kites?", "at the kite festival", "at the swimming pool", "at the school garden", 1, LOOK(1), "At the kite festival, Ben saw three kites."),
        Q("What kind of triangle was the red kite?", "a right triangle", "an acute triangle", "an obtuse triangle", 2, LOOK(2),
          "The red kite had one square corner."),
        Q("What was true about the blue kite?", "all its angles were small", "it had a wide angle", "it had a square corner", 3, LOOK(3),
          "Its three angles were all smaller than a square corner."),
        Q("What did Ben use to check the corners?", "the corner of a card", "a long ruler", "his kite string", 5, LOOK(5), "Ben checked each corner with the corner of a card."),
        Q("Why could Ben not draw two right angles?", "the sides never met", "he ran out of paper", "the kite flew off", 6, LOOK(6),
          "He tried, but the two sides never met."),
    ],
    grammar=[
        Q("Which word means more than one triangle?", "triangles", "triangle", "triangless", 1, LOOK(1), "Triangle adds s to mean more than one.",
          T("Most naming words add <b>s</b> to mean more than one, like <b>triangle</b> and <b>triangles</b>.",
            "大多数名词加 <b>s</b> 表示复数，比如 <b>triangle</b>（三角形）和 <b>triangles</b>。")),
        Q("The card fit the red ___ square corner.", "kite's", "kites", "kite", 5, LOOK(5), "Kite's shows the corner belongs to the kite.",
          T("Add <b>'s</b> to show something <b>belongs</b> to it, like the <b>kite's</b> corner.",
            "加 <b>'s</b> 表示<b>属于</b>，比如 the <b>kite's</b> corner（风筝的角）。")),
        Q("Ben ___ three kites.", "saw", "seed", "seen", 1, LOOK(1), "See becomes saw in the past.",
          T("Some action words change in the past. <b>See</b> becomes <b>saw</b>.",
            "有些动词的过去式是不规则的。<b>see</b>（看见）变成 <b>saw</b>。")),
    ],
    vocabulary=[
        Q("‘Obtuse’ means ___.", "wider than a square corner", "smaller than a square corner", "exactly a square corner", 4, LOOK(4),
          "The green kite had one wide angle, bigger than a square corner."),
        Q("‘Right triangle’ means ___.", "a triangle with a square corner", "a triangle on the right side", "a triangle with equal sides", 2, LOOK(2),
          "A triangle with a right angle is a right triangle."),
        Q("‘At least’ means ___.", "that many or more", "fewer than that", "exactly that many", 7, LAST, "Every triangle has at least two acute angles."),
    ],
)
