"""Grade 5 Math, batch 1: twelve books so every Grade 5 unit has at least four (2026-12).
Build: python3 tools/math_book.py build tools/batches/math_g5_batch_1.py ; then register.

Rules the pictures follow (from the K to Grade 4 reviews): every number in the text is drawn exactly; what happens
is drawn; two parts are split clearly and labelled; a total the page needs is repeated on that page; a named point
gets a red dot; only the numbers that matter are highlighted; nothing dashed or see-through."""
from k1_storybook import Q, T, LOOK, LAST
from math_book import svg, kid, adult, text, circle, rect, poly, line, row

TEMPLATE = "volume-of-combined-solids"
GRADE, BAND, MINUTES = "Grade 5", "Fluent Reader", "11 min"
BOOKS = {}

GREEN, CREAM, BLUE, PINK, LILAC, SAND = "#eef8de", "#fdf3e1", "#e6f2fb", "#fbe9f0", "#efeafb", "#f7efd9"
P = "#5b3fc4"
INK = "#2c2933"
RED = "#e64a4a"
OLD, NEW = "#4a90d9", "#f39c34"
TB, TO, TG, TV = "#cfe3f7", "#fde0bf", "#d4efc4", "#e3d8f7"


def card(x, y, w, h, t, size=30, fill="#ffffff", c=P):
    return rect(x, y, w, h, fill, "#b8b0c8", 3, 12) + text(x + w // 2, y + h // 2 + size // 3, t, size, c)


def check(x, y, c="#2e9a4a"):
    return '<path d="M%d,%d l14,16 l28,-34" fill="none" stroke="%s" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>' % (x, y, c)


def frac(x, y, n, d, size=34, c=INK):
    return text(x, y, str(n), size, c) + line(x - size * 0.5, y + 8, x + size * 0.5, y + 8, c, 3) + text(x, y + size + 6, str(d), size, c)


# ================================================================ cubes (Unit 1)
def cube(X, Y, s, fill):
    """one unit cube in an oblique drawing; X, Y is the front bottom-left corner"""
    d = s * 0.5
    dark = {"#9cc8ef": "#6fa4d6", "#fbc98f": "#e6a560", TB: "#a9cbe9", TO: "#f3c08a"}.get(fill, fill)
    return (rect(X, Y - s, s, s, fill, "#2f5f8f", 2, 0)
            + poly([(X, Y - s), (X + d, Y - s - d), (X + s + d, Y - s - d), (X + s, Y - s)], "#ffffff", "#2f5f8f", 2)
            + poly([(X + s, Y), (X + s, Y - s), (X + s + d, Y - s - d), (X + s + d, Y - d)], dark, "#2f5f8f", 2))


def block(ox, oy, L, W, H, s=40, fills=None):
    """L long, W deep, H layers of cubes; fills[z] colours layer z"""
    out = ""
    for y in range(W - 1, -1, -1):
        for z in range(H):
            for x in range(L):
                X, Y = ox + x * s + y * s * 0.5, oy - z * s - y * s * 0.5
                out += cube(X, Y, s, (fills or ["#9cc8ef"] * H)[z])
    return out


def box_outline(ox, oy, L, W, H, s=40):
    d = s * 0.5
    a = (ox, oy)
    w, dp, h = L * s, W * d, H * s
    return (poly([(ox, oy), (ox + w, oy), (ox + w + dp, oy - dp), (ox + w + dp, oy - dp - h), (ox + dp, oy - dp - h), (ox, oy - h)], "none", INK, 4)
            + line(ox, oy - h, ox + w, oy - h, INK, 3) + line(ox + w, oy, ox + w, oy - h, INK, 3) + line(ox + w, oy - h, ox + w + dp, oy - dp - h, INK, 3))


def dims3(ox, oy, L, W, H, s=40, labels=None):
    d = s * 0.5
    a, b, c = labels or (str(L), str(W), str(H))
    return (text(ox + L * s / 2, oy + 32, a, 26, P) + text(ox + L * s + W * d / 2 + 18, oy - W * d / 2 + 18, b, 26, P, anchor="start")
            + text(ox - 14, oy - H * s / 2 + 8, c, 26, P, anchor="end"))


MIA = lambda x=650: kid(x, 450, "#e65a7a", long_hair=True)

BOOKS["counting-cubes-to-find-volume"] = dict(
    title="Counting Cubes to Find Volume", subtitle="Filling a Box One Layer at a Time", game="cube-warehouse", after="volume-unit-cubes-and-formulas",
    focus=["volume", "cubic units", "layer", "layers", "length", "width", "height"],
    pages=[
        "Mia had an empty box and a bag of small cubes. Each cube was 1 cubic unit.",
        "She covered the bottom of the box with cubes. It took 4 rows of 3, or 12 cubes.",
        "Then she put a second layer on top. That was 12 more cubes.",
        "2 layers of 12 is 24. The box held 24 cubes, so its volume was 24 cubic units.",
        "Mia saw a shortcut. Length times width gives the cubes in one layer. 4 times 3 is 12.",
        "Then multiply by the height, the number of layers. 12 times 2 is 24, the same answer.",
        "A taller box with 5 layers of 12 would hold 12 times 5, or 60 cubes.",
    ],
    art=[
        svg(block(110, 330, 4, 3, 2, 50, [TB, TO]), dims3(110, 330, 4, 3, 2, 50), text(250, 420, "4 × 3 × 2 = 24", 32, P), MIA(), bg=LILAC),
        svg(box_outline(110, 330, 4, 3, 2, 50), cube(450, 330, 50, TB), text(475, 380, "1 cubic unit", 22, P), MIA(), bg=LILAC),
        svg(box_outline(110, 330, 4, 3, 2, 50), block(110, 330, 4, 3, 1, 50, [TB]), text(250, 420, "4 rows of 3 = 12", 30, P), MIA(), bg=LILAC),
        svg(block(110, 330, 4, 3, 2, 50, [TB, TO]), text(470, 190, "12 more", 26, NEW, anchor="start"), text(470, 300, "12", 26, OLD, anchor="start"), MIA(), bg=LILAC),
        svg(block(110, 330, 4, 3, 2, 50, [TB, TO]), text(250, 410, "12 + 12 = 24", 30, INK), text(250, 450, "24 cubic units", 28, P), MIA(), bg=LILAC),
        svg(block(110, 330, 4, 3, 1, 50, [TB]), dims3(110, 330, 4, 3, 1, 50, ("4", "3", "")), text(250, 420, "4 × 3 = 12", 32, P), MIA(), bg=LILAC),
        svg(block(110, 330, 4, 3, 2, 50, [TB, TO]), dims3(110, 330, 4, 3, 2, 50), text(250, 420, "12 × 2 = 24", 32, P), MIA(), bg=LILAC),
        svg(block(150, 400, 4, 3, 5, 40, [TB, TO, TB, TO, TB]), text(100, 230, "5", 28, P, anchor="end"), text(450, 200, "12 × 5 = 60", 30, P, anchor="start"), MIA(), bg=LILAC),
    ],
    comprehension=[
        Q("What was each small cube?", "1 cubic unit", "2 cubic units", "12 cubic units", 1, LOOK(1), "Each cube was 1 cubic unit."),
        Q("How many cubes covered the bottom?", "12 cubes", "7 cubes", "24 cubes", 2, LOOK(2), "It took 4 rows of 3, or 12 cubes."),
        Q("How many layers did the box hold?", "two", "three", "four", 4, LOOK(4), "2 layers of 12 is 24."),
        Q("What was the volume of the box?", "24 cubic units", "12 cubic units", "14 cubic units", 4, LOOK(4), "Its volume was 24 cubic units."),
        Q("How many cubes would 5 layers hold?", "60 cubes", "17 cubes", "50 cubes", 7, LAST, "12 times 5 is 60."),
    ],
    grammar=[
        Q("Mia ___ an empty box.", "had", "haved", "hadded", 1, LOOK(1), "Have becomes had in the past.",
          T("Some action words change in the past. <b>Have</b> becomes <b>had</b>.", "有些动词的过去式不规则，<b>have</b> 变成 <b>had</b>。")),
        Q("She put a ___ layer on top.", "second", "two", "twice", 3, LOOK(3), "Second tells the order.",
          T("Order words like <b>first</b>, <b>second</b> and <b>third</b> tell <b>which one</b> in a row.",
            "<b>first</b>、<b>second</b>、<b>third</b> 这些序数词表示<b>第几个</b>。")),
        Q("Which word means more than one box?", "boxes", "boxs", "boxies", 1, LOOK(1), "Words ending in x add es.",
          T("Words that end in <b>x</b> add <b>es</b> to mean more than one, like <b>box</b> and <b>boxes</b>.",
            "以 <b>x</b> 结尾的名词加 <b>es</b> 变复数，比如 <b>box</b> 和 <b>boxes</b>。")),
    ],
    vocabulary=[
        Q("‘Volume’ means ___.", "the space inside, in cubes", "the length of one side", "how heavy a box is", 4, LOOK(4),
          "The box held 24 cubes, so its volume was 24 cubic units."),
        Q("‘Layer’ means ___.", "one level of cubes", "the lid on top of a box", "a single tall row", 3, LOOK(3), "She put a second layer on top."),
        Q("‘Height’ means ___.", "how tall it is", "how wide it is", "how long it is", 6, LOOK(6), "The height is the number of layers."),
    ],
)


# ================================================================ 2  Unit 1: The Volume Formula
LEO = lambda x=650: kid(x, 450, "#3a7ac0")

BOOKS["the-volume-formula"] = dict(
    title="The Volume Formula", subtitle="Length Times Width Times Height", game="cube-warehouse", after="counting-cubes-to-find-volume",
    focus=["volume", "formula", "base", "length", "width", "height", "cubic units"],
    pages=[
        "Leo's class got a new fish tank. It was 5 units long, 4 units wide, and 3 units tall.",
        "How much space was inside? Volume is the number of unit cubes that fill a shape.",
        "The bottom layer would hold 5 rows of 4 cubes. 5 times 4 is 20 cubes.",
        "The tank was 3 layers tall. 20 times 3 is 60, so the volume was 60 cubic units.",
        "This gives a formula. V equals l times w times h, length times width times height.",
        "The area of the bottom layer is called the base, B. So V also equals B times h. 20 times 3 is 60.",
        "Leo checked a small box that was 2 by 3 by 4. 2 times 3 times 4 is 24 cubic units.",
    ],
    art=[
        svg(block(90, 380, 5, 4, 3, 44, [TB, TO, TB]), dims3(90, 380, 5, 4, 3, 44), text(300, 460, "5 × 4 × 3 = 60", 30, P), LEO(), bg=BLUE),
        svg(box_outline(90, 380, 5, 4, 3, 44), dims3(90, 380, 5, 4, 3, 44), LEO(), bg=BLUE),
        svg(box_outline(90, 380, 5, 4, 3, 44), cube(90, 380, 44, TB), text(470, 120, "how many cubes?", 26, P), LEO(), bg=BLUE),
        svg(box_outline(90, 380, 5, 4, 3, 44), block(90, 380, 5, 4, 1, 44, [TB]), text(300, 460, "5 × 4 = 20", 30, P), LEO(), bg=BLUE),
        svg(block(90, 380, 5, 4, 3, 44, [TB, TO, TB]), dims3(90, 380, 5, 4, 3, 44), text(300, 460, "20 × 3 = 60 cubic units", 28, P), LEO(), bg=BLUE),
        svg(card(80, 150, 420, 90, "V = l × w × h", 40, c=INK), text(290, 300, "length × width × height", 26, P), text(290, 350, "5 × 4 × 3 = 60", 30, INK), LEO(), bg=BLUE),
        svg(block(90, 400, 5, 4, 1, 44, [TB]), text(200, 445, "base B = 5 × 4 = 20", 26, OLD), card(80, 100, 300, 70, "V = B × h", 34, c=INK), text(450, 330, "20 × 3 = 60", 28, P, anchor="start"), LEO(), bg=BLUE),
        svg(block(150, 380, 2, 3, 4, 50, [TB, TO, TB, TO]), dims3(150, 380, 2, 3, 4, 50), text(300, 460, "2 × 3 × 4 = 24", 30, P), LEO(), bg=BLUE),
    ],
    comprehension=[
        Q("How long was the fish tank?", "5 units", "4 units", "3 units", 1, LOOK(1), "It was 5 units long."),
        Q("How many cubes would the bottom layer hold?", "20 cubes", "9 cubes", "60 cubes", 3, LOOK(3), "5 times 4 is 20."),
        Q("What was the volume of the tank?", "60 cubic units", "20 cubic units", "12 cubic units", 4, LOOK(4), "20 times 3 is 60."),
        Q("What does B stand for?", "the base", "the box", "the bottom row", 6, LOOK(6), "The area of the bottom layer is called the base, B."),
        Q("What was the volume of the small box?", "24 cubic units", "9 cubic units", "20 cubic units", 7, LAST, "2 times 3 times 4 is 24."),
    ],
    grammar=[
        Q("Which word shows the class owns something?", "class's", "classes", "class", 1, LOOK(1), "Class's shows the tank belongs to the class.",
          T("Add <b>'s</b> to show something <b>belongs</b> to someone, like <b>Leo's</b> class.", "加 <b>'s</b> 表示<b>属于</b>，比如 <b>Leo's</b> class（Leo 的班级）。")),
        Q("The tank ___ 3 layers tall.", "was", "were", "be", 4, LOOK(4), "Was goes with one thing in the past.",
          T("Use <b>was</b> for one thing in the past and <b>were</b> for more than one.", "过去时中，单数用 <b>was</b>，复数用 <b>were</b>。")),
        Q("How much space ___ inside?", "was", "were", "being", 2, LOOK(2), "Space is one thing, so it uses was.",
          T("<b>Space</b> is one thing, so we say how much space <b>was</b> inside.", "<b>space</b> 是不可数名词，用 <b>was</b>。")),
    ],
    vocabulary=[
        Q("‘Formula’ means ___.", "a rule written with letters", "a picture of a big fish tank", "a long list of words", 5, LOOK(5), "V equals l times w times h is a formula."),
        Q("‘Base’ means ___.", "the area of the bottom", "the very top of a box", "the side of a tank", 6, LOOK(6), "The area of the bottom layer is called the base."),
        Q("‘Cubic units’ means ___.", "cubes that measure volume", "squares that measure area", "lines that measure length", 4, LOOK(4),
          "The volume was 60 cubic units, 60 cubes."),
    ],
)


# ================================================================ pizzas (Unit 2)
import math


def wedge(cx, cy, r, a0, a1, fill):
    x0, y0 = cx + r * math.cos(math.radians(a0)), cy - r * math.sin(math.radians(a0))
    x1, y1 = cx + r * math.cos(math.radians(a1)), cy - r * math.sin(math.radians(a1))
    return '<path d="M%d,%d L%d,%d A%d,%d 0 0 0 %d,%d Z" fill="%s" stroke="%s" stroke-width="3"/>' % (cx, cy, x0, y0, r, r, x1, y1, fill, "#a0591a")


def pizza(cx, cy, r, n=1, fills=None, gone=()):
    """a pizza cut into n slices; fills[i] colours slice i; slices in gone are not there (a plate shows)"""
    out = circle(cx, cy, r + 8, "#ffffff", "#c8c0d8", 3)
    for i in range(n):
        if i in gone:
            continue
        f = (fills or ["#f6c25a"] * n)[i]
        if n == 1:
            out += circle(cx, cy, r, f, "#a0591a", 3)
        else:
            out += wedge(cx, cy, r, 90 + i * 360 / n, 90 + (i + 1) * 360 / n, f)
    return out


FC = [RED, OLD, "#3aa06a", "#9a6ad0"]     # one colour for each friend
FRIENDS = lambda: "".join(kid(70 + i * 90, 460, FC[i], s=0.8, long_hair=i % 2 == 1) for i in range(4))

BOOKS["sharing-pizzas-fairly"] = dict(
    title="Sharing Pizzas Fairly", subtitle="A Fraction Is a Division", game="chocolate-factory", after="fractions-as-division",
    focus=["share", "equally", "slices", "fraction", "divided", "each"],
    pages=[
        "Four friends had 3 pizzas to share equally. How much would each friend get?",
        "There was not a whole pizza for everyone. So they cut each pizza into 4 equal slices.",
        "Each slice was 1/4 of a pizza. There were 12 slices in all.",
        "Each friend took 1 slice from every pizza. That made 3 slices, or 3/4 of a pizza each.",
        "So 3 divided by 4 is 3/4. A fraction can show a division.",
        "The next day, 2 friends shared 5 pizzas. 5 divided by 2 is 5/2, which is 2 and 1/2 pizzas each.",
        "In a fraction like this, the top number is what is shared, and the bottom number is how many people share it.",
    ],
    art=[
        svg("".join(pizza(110 + i * 170, 190, 70, 4, FC) for i in range(3)), text(280, 330, "3 ÷ 4 = 3/4 each", 32, P), FRIENDS(), bg=CREAM),
        svg("".join(pizza(110 + i * 170, 190, 70) for i in range(3)), text(280, 320, "3 pizzas, 4 friends", 30, P), FRIENDS(), bg=CREAM),
        svg("".join(pizza(110 + i * 170, 190, 70, 4) for i in range(3)), text(280, 320, "4 equal slices each", 30, P), FRIENDS(), bg=CREAM),
        svg("".join(pizza(110 + i * 170, 190, 70, 4) for i in range(3)), text(280, 310, "12 slices", 30, INK), text(280, 350, "each slice is 1/4", 28, P), FRIENDS(), bg=CREAM),
        svg("".join(pizza(110 + i * 170, 190, 70, 4, FC) for i in range(3)), text(280, 320, "3 slices each = 3/4", 30, P), FRIENDS(), bg=CREAM),
        svg(card(80, 130, 400, 100, "3 ÷ 4 = 3/4", 44, c=INK), text(280, 300, "a fraction is a division", 28, P), FRIENDS(), bg=CREAM),
        svg("".join(pizza(80 + i * 105, 160, 44, 1, [RED if i % 2 == 0 else OLD]) for i in range(4)), pizza(500, 160, 44, 2, [RED, OLD]),
            text(290, 270, "5 ÷ 2 = 5/2 = 2 1/2", 30, INK), kid(200, 460, RED, s=0.8), kid(360, 460, OLD, s=0.8, long_hair=True), bg=CREAM),
        svg(frac(200, 160, 3, 4, 60), text(270, 160, "what is shared", 24, P, anchor="start"), text(270, 240, "how many share it", 24, P, anchor="start"),
            text(290, 330, "3 pizzas ÷ 4 friends", 28, INK), FRIENDS(), bg=CREAM),
    ],
    comprehension=[
        Q("How many pizzas did the four friends have?", "three", "four", "twelve", 1, LOOK(1), "Four friends had 3 pizzas."),
        Q("Into how many slices was each pizza cut?", "four", "three", "eight", 2, LOOK(2), "They cut each pizza into 4 equal slices."),
        Q("How many slices were there in all?", "twelve", "seven", "four", 3, LOOK(3), "There were 12 slices in all."),
        Q("How much did each friend get?", "3/4 of a pizza", "1/4 of a pizza", "1 whole pizza", 4, LOOK(4), "That made 3 slices, or 3/4 of a pizza each."),
        Q("How much did each friend get the next day?", "2 and 1/2 pizzas", "5 whole pizzas", "1 and 1/2 pizzas", 6, LOOK(6), "5 divided by 2 is 2 and 1/2."),
    ],
    grammar=[
        Q("They cut ___ pizza into 4 slices.", "each", "all", "both", 2, LOOK(2), "Each means every single one.",
          T("<b>Each</b> means <b>every one</b>, taken one at a time.", "<b>each</b> 表示<b>每一个</b>。")),
        Q("Four friends had 3 pizzas to share ___.", "equally", "equal", "equals", 1, LOOK(1), "Equally tells how they share.",
          T("Words that end in <b>ly</b> often tell <b>how</b>, like share <b>equally</b>.", "以 <b>ly</b> 结尾的词常说明<b>怎样</b>做，比如 share <b>equally</b>（平均分）。")),
        Q("Each friend ___ 1 slice from every pizza.", "took", "taked", "tooked", 4, LOOK(4), "Take becomes took in the past.",
          T("Some action words change in the past. <b>Take</b> becomes <b>took</b>.", "有些动词的过去式不规则，<b>take</b> 变成 <b>took</b>。")),
    ],
    vocabulary=[
        Q("‘Share equally’ means ___.", "give everyone the same", "keep it all for yourself", "give most to one friend", 1, LOOK(1), "Each friend got the same amount."),
        Q("‘Slice’ means ___.", "a piece cut from it", "a whole new pizza", "a kind of cheese", 2, LOOK(2), "They cut each pizza into 4 equal slices."),
        Q("‘Divided by’ means ___.", "shared into equal groups", "put two numbers together", "made much bigger", 5, LOOK(5), "3 divided by 4 is 3/4."),
    ],
)


# ================================================================ 4  Unit 2: Multiply Fractions with an Area Model
GX, GY, GS = 90, 90, 280          # garden square


def garden(cols=4, rows=1, blue=0, orange_rows=0, labels=False):
    cw, rh = GS / cols, GS / rows
    out = rect(GX, GY, GS, GS, "#ffffff", INK, 4, 2)
    for i in range(cols):
        for j in range(rows):
            f = "#ffffff"
            if i < blue:
                f = TB
                if j < orange_rows:
                    f = "#f3a85a"
            out += rect(GX + i * cw, GY + j * rh, cw, rh, f, INK, 2.5, 0)
    return out + rect(GX, GY, GS, GS, "none", INK, 5, 2)


ELLA = lambda x=640: kid(x, 450, "#3aa06a", long_hair=True)
GMA = lambda x=640: adult(x, 440, "#9a6ad0", "#d8d8d8", long_hair=True)

BOOKS["multiply-fractions-with-an-area-model"] = dict(
    title="Multiply Fractions with an Area Model", subtitle="Roses on Part of a Garden", game="chocolate-factory", after="multiplying-a-fraction-by-a-fraction",
    focus=["of", "area model", "rows", "multiply", "boxes", "half"],
    pages=[
        "Grandma's garden was a square. She planted flowers on 3/4 of it.",
        "She wanted roses on 2/3 of the flower part. How much of the whole garden would be roses?",
        "Ella drew an area model. She drew lines across the square to cut it into 3 equal rows.",
        "The roses were 2 of the 3 rows inside the blue part. That was 6 small boxes.",
        "The whole square had 12 small boxes. So the roses covered 6/12 of the garden.",
        "2/3 of 3/4 is 6/12. Multiply the top numbers, 2 times 3, and the bottom numbers, 3 times 4.",
        "6/12 is the same as 1/2. Roses covered half of Grandma's garden.",
    ],
    art=[
        svg(garden(4, 3, 3, 2), text(230, 420, "2/3 × 3/4 = 6/12", 30, P), ELLA(), bg=GREEN),
        svg(garden(4, 1, 3), text(GX + GS * 3 / 8, GY - 14, "3/4 flowers", 24, OLD), GMA(), bg=GREEN),
        svg(garden(4, 1, 3), text(GX + GS * 3 / 8, GY - 14, "3/4 flowers", 24, OLD), text(230, 420, "2/3 of the flowers = ?", 28, P), GMA(), bg=GREEN),
        svg(garden(4, 3, 3), text(GX + GS * 3 / 8, GY - 14, "3/4", 24, OLD), text(GX - 12, GY + GS / 2, "3 rows", 22, P, anchor="end"), ELLA(), bg=GREEN),
        svg(garden(4, 3, 3, 2), text(GX + GS * 3 / 8, GY - 14, "3/4", 24, OLD), text(GX - 12, GY + GS / 3 + 8, "2/3", 24, NEW, anchor="end"),
            text(230, 420, "6 boxes of roses", 28, NEW), ELLA(), bg=GREEN),
        svg(garden(4, 3, 3, 2), text(230, 410, "6 out of 12 boxes", 28, INK), text(230, 450, "6/12", 32, P), ELLA(), bg=GREEN),
        svg(frac(110, 170, 2, 3, 44), text(160, 205, "×", 40, INK), frac(210, 170, 3, 4, 44), text(262, 205, "=", 40, INK), frac(340, 170, "2 × 3", "3 × 4", 34),
            text(420, 205, "=", 40, INK), frac(480, 170, 6, 12, 44), text(290, 340, "tops times tops, bottoms times bottoms", 22, P), ELLA(), bg=GREEN),
        svg(garden(4, 3, 3, 2), text(GX + GS + 20, GY + 100, "6 roses", 26, NEW, anchor="start"), text(GX + GS + 20, GY + 240, "6 others", 26, OLD, anchor="start"), text(230, 420, "6/12 = 1/2", 32, P), GMA(), bg=GREEN),
    ],
    comprehension=[
        Q("What shape was Grandma's garden?", "a square", "a circle", "a triangle", 1, LOOK(1), "Grandma's garden was a square."),
        Q("How much of the garden had flowers?", "3/4", "2/3", "1/2", 1, LOOK(1), "She planted flowers on 3/4 of it."),
        Q("How many rows did Ella make?", "three", "four", "twelve", 3, LOOK(3), "She cut it into 3 equal rows."),
        Q("How many small boxes were roses?", "six", "twelve", "three", 4, LOOK(4), "That was 6 small boxes."),
        Q("How much of the garden had roses?", "half of it", "all of it", "a quarter of it", 7, LAST, "6/12 is the same as 1/2."),
    ],
    grammar=[
        Q("Which word shows the garden belongs to Grandma?", "Grandma's", "Grandmas", "Grandma", 1, LOOK(1), "Grandma's has an apostrophe and s.",
          T("Add <b>'s</b> to a name to show it <b>belongs</b> to that person, like <b>Grandma's</b> garden.", "名字加 <b>'s</b> 表示<b>属于</b>，比如 <b>Grandma's</b> garden。")),
        Q("Ella ___ lines across the square.", "drew", "drawed", "drawn", 3, LOOK(3), "Draw becomes drew in the past.",
          T("Some action words change in the past. <b>Draw</b> becomes <b>drew</b>.", "<b>draw</b>（画）的过去式是 <b>drew</b>。")),
        Q("How much of the whole garden ___ be roses?", "would", "will to", "woulds", 2, LOOK(2), "Would talks about what might happen.",
          T("<b>Would</b> talks about something that <b>might happen</b> later.", "<b>would</b> 表示将来<b>可能</b>发生的事。")),
    ],
    vocabulary=[
        Q("‘Area model’ means ___.", "a drawing of a shape in parts", "a map of the whole city", "a list of garden plants", 3, LOOK(3),
          "The square cut into small boxes is an area model."),
        Q("‘Of’ in 2/3 of 3/4 means ___.", "times", "plus", "minus", 6, LOOK(6), "2/3 of 3/4 means 2/3 times 3/4."),
        Q("‘Half’ means ___.", "1 of 2 equal parts", "1 of 4 equal parts", "all of the parts", 7, LAST, "6/12 is the same as 1/2, half."),
    ],
)


# ================================================================ cups and soup (Unit 3)
CU = 40


def cups(x, y, n, fill, half=False, label=True):
    out = "".join(rect(x + i * CU, y, CU, 50, fill, INK, 2.5, 3) for i in range(int(n)))
    if half:
        out += rect(x + int(n) * CU, y, CU / 2, 50, fill, INK, 2.5, 3)
    return out


def ruler8(x, y):
    return "".join(text(x + i * CU, y, str(i), 18, INK) for i in range(0, 13, 2))


ROSA = lambda x=640: adult(x, 440, "#c0563a", "#2c2933", long_hair=True)

BOOKS["bigger-or-smaller"] = dict(
    title="Bigger or Smaller?", subtitle="Multiplying Is Scaling", game="potion-shop", after="multiplication-as-scaling",
    focus=["recipe", "times", "smaller", "bigger", "less than 1", "more than 1"],
    pages=[
        "Chef Rosa's soup recipe used 8 cups of water. Today she would change the size of the soup.",
        "For a small pot, she made 3/4 of the recipe. 3/4 times 8 is 6 cups of water.",
        "Multiplying by a number less than 1 made the amount smaller. 6 cups is less than 8 cups.",
        "For a party, she made 1 and 1/2 times the recipe. 1 and 1/2 times 8 is 12 cups.",
        "Multiplying by a number more than 1 made the amount bigger. 12 cups is more than 8 cups.",
        "On Sunday she made the recipe just as it was. 1 times 8 is 8, so it stayed the same.",
        "Look at the number you multiply by. Less than 1 shrinks it, more than 1 grows it, and 1 keeps it the same.",
    ],
    art=[
        svg(text(60, 120, "× 3/4", 24, P, anchor="start"), cups(150, 90, 6, TB), text(150 + 6 * CU + 12, 124, "6", 24, INK, anchor="start"),
            text(60, 200, "× 1", 24, P, anchor="start"), cups(150, 170, 8, TG), text(150 + 8 * CU + 12, 204, "8", 24, INK, anchor="start"),
            text(60, 280, "× 1 1/2", 24, P, anchor="start"), cups(150, 250, 12, TO), text(290, 380, "smaller, same, bigger", 28, P), ROSA(670), bg=SAND),
        svg(cups(80, 200, 8, TG), text(240, 180, "8 cups of water", 28, P), text(240, 300, "1 box = 1 cup", 24, INK), ROSA(), bg=SAND),
        svg(cups(80, 140, 8, TG), text(30, 174, "8", 24, INK), cups(80, 240, 6, TB), text(30, 274, "6", 24, INK),
            line(80 + 6 * CU, 120, 80 + 6 * CU, 310, RED, 4), text(240, 360, "3/4 × 8 = 6", 30, P), ROSA(), bg=SAND),
        svg(cups(80, 140, 8, TG), text(30, 174, "8", 24, INK), cups(80, 240, 6, TB), text(30, 274, "6", 24, INK), text(240, 360, "× less than 1 → smaller", 28, P), ROSA(), bg=SAND),
        svg(cups(40, 140, 8, TG), text(20, 174, "8", 24, INK), cups(40, 240, 12, TO), text(20, 274, "12", 24, INK),
            text(40 + 10 * CU, 230, "+ 4 more", 22, NEW), text(270, 360, "1 1/2 × 8 = 12", 30, P), ROSA(670), bg=SAND),
        svg(cups(40, 140, 8, TG), text(20, 174, "8", 24, INK), cups(40, 240, 12, TO), text(20, 274, "12", 24, INK), text(270, 360, "× more than 1 → bigger", 28, P), ROSA(670), bg=SAND),
        svg(cups(80, 140, 8, TG), text(30, 174, "8", 24, INK), cups(80, 240, 8, TG), text(30, 274, "8", 24, INK), text(240, 360, "1 × 8 = 8, the same", 30, P), ROSA(), bg=SAND),
        svg(card(40, 100, 170, 100, "", 10), text(125, 140, "× less than 1", 20, P), text(125, 180, "shrinks", 26, OLD),
            card(225, 100, 170, 100, "", 10), text(310, 140, "× 1", 20, P), text(310, 180, "same", 26, "#3aa06a"),
            card(410, 100, 170, 100, "", 10), text(495, 140, "× more than 1", 20, P), text(495, 180, "grows", 26, NEW), ROSA(), bg=SAND),
    ],
    comprehension=[
        Q("How many cups of water did the recipe use?", "8 cups", "6 cups", "12 cups", 1, LOOK(1), "The recipe used 8 cups of water."),
        Q("How much water was in the small pot?", "6 cups", "4 cups", "3 cups", 2, LOOK(2), "3/4 times 8 is 6 cups."),
        Q("What happened when she multiplied by 3/4?", "the amount got smaller", "the amount got bigger", "the amount stayed the same", 3, LOOK(3),
          "Multiplying by a number less than 1 made the amount smaller."),
        Q("How much water was in the party soup?", "12 cups", "10 cups", "16 cups", 4, LOOK(4), "1 and 1/2 times 8 is 12 cups."),
        Q("What happened on Sunday?", "it stayed the same", "it grew bigger", "it shrank", 6, LOOK(6), "1 times 8 is 8."),
    ],
    grammar=[
        Q("6 cups is ___ than 8 cups.", "less", "least", "lesser", 3, LOOK(3), "Less compares two amounts.",
          T("Use <b>less than</b> to compare two amounts, like 6 is <b>less than</b> 8.", "比较两个数量用 <b>less than</b>，比如 6 is less than 8。")),
        Q("Which word is a title for a cook?", "Chef", "soup", "water", 1, LOOK(1), "Chef Rosa uses Chef as a title.",
          T("A <b>title</b> before a name, like <b>Chef</b> Rosa, starts with a <b>capital letter</b>.", "名字前的<b>称呼</b>，比如 <b>Chef</b> Rosa，首字母<b>大写</b>。")),
        Q("It ___ the same.", "stayed", "stood", "stays ago", 6, LOOK(6), "Stay adds ed in the past.",
          T("Many action words add <b>ed</b> in the past, like <b>stay</b> and <b>stayed</b>.", "很多动词过去式加 <b>ed</b>，比如 <b>stay</b> 和 <b>stayed</b>。")),
    ],
    vocabulary=[
        Q("‘Recipe’ means ___.", "the steps for cooking a food", "a big pot used for making soup", "a cup that holds water", 1, LOOK(1), "Chef Rosa's soup recipe used 8 cups of water."),
        Q("‘Shrink’ means ___.", "get smaller", "get bigger", "stay the same", 7, LAST, "Less than 1 shrinks it."),
        Q("‘Scale’ in math means ___.", "make it bigger or smaller", "weigh it on a machine", "count it by twos", 3, LOOK(3), "Multiplying can make an amount bigger or smaller."),
    ],
)


# ================================================================ 6  Unit 3: How Many Halves in 3?
def sandwich(x, y, cut=False, fill="#f6d28a"):
    out = rect(x, y, 140, 50, fill, "#a0591a", 3, 10) + rect(x + 6, y + 18, 128, 12, "#7cc06a", "#3a7a2a", 1.5, 4)
    if cut:
        out = rect(x, y, 66, 50, fill, "#a0591a", 3, 10) + rect(x + 74, y, 66, 50, fill, "#a0591a", 3, 10) \
            + rect(x + 6, y + 18, 54, 12, "#7cc06a", "#3a7a2a", 1.5, 4) + rect(x + 80, y + 18, 54, 12, "#7cc06a", "#3a7a2a", 1.5, 4)
    return out


DAD = lambda x=640: adult(x, 440, "#3aa06a", "#2c2933")
KC = ["#e8823a", "#3a7ac0", "#3aa06a", "#9a6ad0", "#e65a7a", "#f4b942"]

BOOKS["how-many-halves-in-3"] = dict(
    title="How Many Halves in 3?", subtitle="Dividing by a Unit Fraction", game="potion-shop", after="dividing-with-unit-fractions",
    focus=["divided", "halves", "half", "picnic", "pieces", "smaller"],
    pages=[
        "Dad made 3 sandwiches for a picnic. Each child would eat 1/2 of a sandwich.",
        "How many children could eat? Dad needed to find 3 divided by 1/2.",
        "He cut each sandwich in half. Each sandwich made 2 halves.",
        "3 sandwiches with 2 halves each make 6 halves. So 3 divided by 1/2 is 6.",
        "6 children could have lunch at the picnic, 1 half each.",
        "Then Dad had 1/2 of a pizza for 4 children. He cut the half into 4 pieces, and each piece was 1/8 of the pizza.",
        "Dividing by 1/2 makes more pieces. Dividing a half into 4 makes smaller pieces.",
    ],
    art=[
        svg("".join(sandwich(60 + i * 160, 160, True) for i in range(3)), text(280, 290, "3 ÷ 1/2 = 6", 32, P), DAD(), bg=GREEN),
        svg("".join(sandwich(60 + i * 160, 180) for i in range(3)), text(280, 290, "3 sandwiches", 30, P), DAD(), bg=GREEN),
        svg("".join(sandwich(60 + i * 160, 180) for i in range(3)), text(280, 290, "3 ÷ 1/2 = ?", 32, P), DAD(), bg=GREEN),
        svg("".join(sandwich(60 + i * 160, 180, True) for i in range(3)), text(280, 290, "2 halves each", 30, P), DAD(), bg=GREEN),
        svg("".join(sandwich(60 + i * 160, 160, True) for i in range(3)), "".join(text(93 + i * 160 + k * 74, 240, str(i * 2 + k + 1), 24, INK) for i in range(3) for k in range(2)),
            text(280, 300, "6 halves, 3 ÷ 1/2 = 6", 30, P), DAD(), bg=GREEN),
        svg("".join(rect(40 + i * 92, 130, 66, 50, "#f6d28a", "#a0591a", 3, 10) for i in range(6)),
            "".join(kid(73 + i * 92, 330, KC[i], s=0.7, long_hair=i % 2 == 1) for i in range(6)), text(290, 400, "6 children, 1 half each", 28, P), bg=GREEN),
        svg(pizza(200, 220, 110, 8, ["#f6c25a"] * 8, gone=(2, 3, 4, 5)), text(200, 290, "4 pieces", 26, INK),
            text(420, 200, "1/2 ÷ 4 = 1/8", 30, P, anchor="start"), text(420, 245, "each piece", 24, INK, anchor="start"), DAD(), bg=GREEN),
        svg(text(150, 120, "3 ÷ 1/2 = 6", 28, P), text(150, 160, "more pieces", 24, INK), "".join(rect(40 + i * 40, 200, 32, 40, "#f6d28a", "#a0591a", 2, 6) for i in range(6)),
            text(420, 120, "1/2 ÷ 4 = 1/8", 28, P), text(420, 160, "smaller pieces", 24, INK), pizza(420, 250, 60, 8, ["#f6c25a"] * 8, gone=(2, 3, 4, 5)), DAD(), bg=GREEN),
    ],
    comprehension=[
        Q("How many sandwiches did Dad make?", "three", "seven", "four", 1, LOOK(1), "Dad made 3 sandwiches."),
        Q("How much did each child eat?", "1/2 of a sandwich", "1 whole sandwich", "1/4 of a sandwich", 1, LOOK(1), "Each child would eat 1/2 of a sandwich."),
        Q("How many halves did 3 sandwiches make?", "six", "three", "five", 4, LOOK(4), "3 sandwiches with 2 halves each make 6 halves."),
        Q("How many children could eat?", "six", "three", "four", 5, LOOK(5), "6 children could have lunch."),
        Q("How much of the pizza was each piece?", "1/8", "1/4", "1/2", 6, LOOK(6), "Each piece was 1/8 of the pizza."),
    ],
    grammar=[
        Q("He ___ each sandwich in half.", "cut", "cutted", "cutten", 3, LOOK(3), "Cut stays cut in the past.",
          T("Some action words look the <b>same</b> in the past, like <b>cut</b>.", "有些动词过去式不变，比如 <b>cut</b>。")),
        Q("Which word means more than one half?", "halves", "halfs", "halfes", 3, LOOK(3), "Half changes to halves.",
          T("Some words that end in <b>f</b> change to <b>ves</b>. One <b>half</b>, two <b>halves</b>.", "以 <b>f</b> 结尾的部分名词复数变 <b>ves</b>：<b>half</b> → <b>halves</b>。")),
        Q("How many children ___ eat?", "could", "can to", "coulds", 2, LOOK(2), "Could asks what is possible.",
          T("<b>Could</b> talks about what is <b>possible</b>.", "<b>could</b> 表示<b>可能</b>做到。")),
    ],
    vocabulary=[
        Q("‘Picnic’ means ___.", "a meal eaten outside", "a big school bus", "a type of sandwich bread", 1, LOOK(1), "Dad made sandwiches for a picnic."),
        Q("‘Pieces’ means ___.", "parts of a whole", "whole new things", "kinds of food", 6, LOOK(6), "He cut the half into 4 pieces."),
        Q("‘Divided by 1/2’ means ___.", "how many halves fit", "cut in half once", "add one half", 4, LOOK(4), "3 divided by 1/2 asks how many halves are in 3."),
    ],
)


# ================================================================ 7  Unit 4: Area Model for Two-Digit Multiplication
MX, MY, MU = 80, 120, 14


def area4(parts=(), labels=True):
    """23 x 14 split into 20 + 3 across and 10 + 4 down; parts lists the boxes to fill: 'a' 20x10, 'b' 3x10, 'c' 20x4, 'd' 3x4"""
    w1, w2, h1, h2 = 20 * MU, 3 * MU * 2, 10 * MU, 4 * MU * 1.5
    box = {"a": (MX, MY, w1, h1, "200", TB), "b": (MX + w1, MY, w2, h1, "30", TO), "c": (MX, MY + h1, w1, h2, "80", TG), "d": (MX + w1, MY + h1, w2, h2, "12", TV)}
    out = ""
    for k, (x, y, w, h, t, f) in box.items():
        out += rect(x, y, w, h, f if k in parts else "#ffffff", INK, 3, 2)
        if k in parts:
            out += text(x + w / 2, y + h / 2 + 10, t, 26 if k != "d" else 22, INK)
    if labels:
        out += text(MX + w1 / 2, MY - 14, "20", 26, P) + text(MX + w1 + w2 / 2, MY - 14, "3", 26, P)
        out += text(MX - 14, MY + h1 / 2 + 9, "10", 26, P, anchor="end") + text(MX - 14, MY + h1 + h2 / 2 + 9, "4", 26, P, anchor="end")
    return out


MAX = lambda x=650: kid(x, 450, "#6a7ad0")

BOOKS["area-model-for-two-digit-multiplication"] = dict(
    title="Area Model for Two-Digit Multiplication", subtitle="Loading 23 Boxes in 14 Rows", game="rocket-cargo", after="multiplying-multi-digit-numbers",
    focus=["area model", "split", "tens", "ones", "multiply", "add"],
    pages=[
        "A rocket carried 23 boxes in each of 14 rows. How many boxes was that?",
        "Max drew an area model, a rectangle 23 long and 14 tall. He split 23 into 20 and 3.",
        "He split 14 into 10 and 4. Now the rectangle had 4 smaller parts.",
        "20 times 10 is 200. 3 times 10 is 30.",
        "20 times 4 is 80. 3 times 4 is 12.",
        "200 plus 30 plus 80 plus 12 is 322. The rocket carried 322 boxes.",
        "Split each number into tens and ones, multiply each part, then add the parts.",
    ],
    art=[
        svg(area4("abcd"), text(260, 420, "23 × 14 = 322", 32, P), MAX(), bg=BLUE),
        svg(card(100, 160, 360, 90, "23 × 14 = ?", 40, c=INK), text(280, 320, "23 boxes, 14 rows", 28, P), MAX(), bg=BLUE),
        svg(rect(MX, MY, 20 * MU, 10 * MU + 6 * MU, "#ffffff", INK, 3, 2), rect(MX + 20 * MU, MY, 6 * MU, 16 * MU, "#ffffff", INK, 3, 2),
            text(MX + 10 * MU, MY - 14, "20", 26, P), text(MX + 23 * MU, MY - 14, "3", 26, P), text(MX - 14, MY + 8 * MU + 9, "14", 26, P, anchor="end"), MAX(), bg=BLUE),
        svg(area4(""), text(260, 420, "4 parts", 30, P), MAX(), bg=BLUE),
        svg(area4("ab"), text(160, 420, "20 × 10 = 200", 26, INK), text(380, 420, "3 × 10 = 30", 26, INK), MAX(), bg=BLUE),
        svg(area4("abcd"), text(160, 420, "20 × 4 = 80", 26, INK), text(380, 420, "3 × 4 = 12", 26, INK), MAX(), bg=BLUE),
        svg(area4("abcd"), text(260, 410, "200 + 30 + 80 + 12 = 322", 28, INK), text(260, 450, "322 boxes", 28, P), MAX(), bg=BLUE),
        svg(area4("abcd"), text(260, 410, "split, multiply, add", 30, P), MAX(), bg=BLUE),
    ],
    comprehension=[
        Q("How many boxes were in each row?", "23", "14", "20", 1, LOOK(1), "A rocket carried 23 boxes in each of 14 rows."),
        Q("How did Max split 23?", "into 20 and 3", "into 10 and 13", "into 2 and 3", 2, LOOK(2), "He split 23 into 20 and 3."),
        Q("How many smaller parts did the rectangle have?", "four", "two", "six", 3, LOOK(3), "Now the rectangle had 4 smaller parts."),
        Q("What is 20 times 10?", "200", "300", "2,000", 4, LOOK(4), "20 times 10 is 200."),
        Q("How many boxes did the rocket carry?", "322", "312", "230", 6, LOOK(6), "200 plus 30 plus 80 plus 12 is 322."),
    ],
    grammar=[
        Q("A rocket ___ 23 boxes in each row.", "carried", "carryed", "carries ago", 1, LOOK(1), "Carry changes y to i and adds ed.",
          T("For words ending in a consonant and <b>y</b>, change <b>y</b> to <b>i</b> and add <b>ed</b>, like <b>carry</b> and <b>carried</b>.",
            "辅音加 <b>y</b> 结尾的动词，过去式把 <b>y</b> 变 <b>i</b> 加 <b>ed</b>：<b>carry</b> → <b>carried</b>。")),
        Q("He split 23 ___ 20 and 3.", "into", "onto", "out", 2, LOOK(2), "Split into tells the parts.",
          T("<b>Split into</b> tells the <b>parts</b> something is broken into.", "<b>split into</b> 表示分成哪些<b>部分</b>。")),
        Q("Which word means more than one box?", "boxes", "boxs", "boxen", 1, LOOK(1), "Box adds es.",
          T("Words that end in <b>x</b> add <b>es</b>, like <b>box</b> and <b>boxes</b>.", "以 <b>x</b> 结尾的名词加 <b>es</b>：<b>box</b> → <b>boxes</b>。")),
    ],
    vocabulary=[
        Q("‘Split’ means ___.", "break into parts", "add them all together", "count again", 2, LOOK(2), "He split 23 into 20 and 3."),
        Q("‘Tens and ones’ means ___.", "the parts of a number", "two kinds of rocket ships", "the rows of boxes", 7, LAST, "23 is 2 tens and 3 ones."),
        Q("‘Rectangle’ means ___.", "a shape with 4 square corners", "a shape with only 3 sides", "a round shape with no corners", 2, LOOK(2), "Max drew a rectangle 23 long and 14 tall."),
    ],
)


# ================================================================ 8  Unit 4: Divide, Then Estimate to Check
def longdiv(x, y, steps=0):
    """21 ) 672 with its working: steps 1 shows 3, 63, 4; steps 2 also 2, 42, 42, 0"""
    d = 40
    out = text(x - 30, y, "21", 40, INK, anchor="end") + line(x - 20, y - 40, x - 20, y + 10, INK, 4) + line(x - 20, y - 40, x + 3 * d + 10, y - 40, INK, 4)
    out += "".join(text(x + 10 + i * d, y, c, 40, INK) for i, c in enumerate("672"))
    if steps >= 1:
        out += text(x + 10 + d, y - 56, "3", 40, P)
        out += text(x + 10, y + 50, "6", 40, INK) + text(x + 10 + d, y + 50, "3", 40, INK) + text(x - 20, y + 50, "−", 36, INK, anchor="end")
        out += line(x - 10, y + 64, x + 2 * d, y + 64, INK, 3) + text(x + 10 + d, y + 104, "4", 40, INK)
    if steps >= 2:
        out += text(x + 10 + 2 * d, y - 56, "2", 40, P) + text(x + 10 + 2 * d, y + 104, "2", 40, NEW)
        out += text(x + 10 + d, y + 154, "4", 40, INK) + text(x + 10 + 2 * d, y + 154, "2", 40, INK) + text(x - 20, y + 154, "−", 36, INK, anchor="end")
        out += line(x, y + 168, x + 3 * d, y + 168, INK, 3) + text(x + 10 + 2 * d, y + 208, "0", 40, INK)
    return out


NORA = lambda x=650: kid(x, 450, "#e8823a", long_hair=True)

BOOKS["divide-then-estimate-to-check"] = dict(
    title="Divide, Then Estimate to Check", subtitle="Is 672 Divided by 21 About 30?", game="rocket-cargo", after="dividing-by-two-digit-numbers",
    focus=["estimate", "divide", "divided", "close to", "checked", "rows"],
    pages=[
        "The school had 672 chairs to put in 21 equal rows for a concert. How many chairs would go in each row?",
        "Before dividing, Nora made an estimate. 672 is close to 600, and 21 is close to 20.",
        "600 divided by 20 is 30. So the answer should be about 30.",
        "Nora divided. 21 goes into 67 three times, which is 63. 67 minus 63 leaves 4.",
        "She brought down the 2 to make 42. 21 goes into 42 two times, with nothing left over.",
        "The answer was 32 chairs in each row. 32 is close to 30, so it makes sense.",
        "Nora checked once more. 21 times 32 is 672. Estimate first, then divide, then check.",
    ],
    art=[
        svg(longdiv(180, 170, 2), text(450, 160, "about 30", 26, P, anchor="start"), text(450, 200, "exactly 32", 26, INK, anchor="start"), NORA(), bg=CREAM),
        svg(card(80, 140, 400, 90, "672 ÷ 21 = ?", 40, c=INK), text(280, 300, "672 chairs, 21 rows", 28, P), NORA(), bg=CREAM),
        svg(card(60, 120, 200, 70, "672 → 600", 30, c=INK), card(300, 120, 200, 70, "21 → 20", 30, c=INK), text(280, 280, "close numbers", 28, P), NORA(), bg=CREAM),
        svg(card(80, 140, 400, 90, "600 ÷ 20 = 30", 40, c=INK), text(280, 300, "about 30", 30, P), NORA(), bg=CREAM),
        svg(longdiv(200, 170, 1), text(420, 160, "67 ÷ 21 → 3", 24, P, anchor="start"), text(420, 200, "3 × 21 = 63", 24, INK, anchor="start"),
            text(420, 240, "67 − 63 = 4", 24, INK, anchor="start"), NORA(), bg=CREAM),
        svg(longdiv(200, 170, 2), text(420, 280, "bring down 2", 24, NEW, anchor="start"), text(420, 320, "42 ÷ 21 = 2", 24, P, anchor="start"), NORA(), bg=CREAM),
        svg(card(60, 120, 200, 70, "exact 32", 30, c=INK), card(300, 120, 200, 70, "about 30", 30), check(255, 280), text(280, 360, "32 is close to 30", 28, P), NORA(), bg=CREAM),
        svg(card(80, 140, 400, 90, "21 × 32 = 672", 40, c=INK), check(255, 300), text(280, 380, "estimate, divide, check", 28, P), NORA(), bg=CREAM),
    ],
    comprehension=[
        Q("How many chairs did the school have?", "672", "621", "600", 1, LOOK(1), "The school had 672 chairs."),
        Q("What is 672 close to?", "600", "700", "60", 2, LOOK(2), "672 is close to 600."),
        Q("What was Nora's estimate?", "about 30", "about 60", "about 20", 3, LOOK(3), "600 divided by 20 is 30."),
        Q("How many chairs went in each row?", "32", "30", "42", 6, LOOK(6), "The answer was 32 chairs in each row."),
        Q("How did Nora check?", "she multiplied", "she guessed", "she asked a friend", 7, LAST, "21 times 32 is 672."),
    ],
    grammar=[
        Q("She ___ down the 2.", "brought", "bringed", "brung", 5, LOOK(5), "Bring becomes brought in the past.",
          T("Some action words change in the past. <b>Bring</b> becomes <b>brought</b>.", "<b>bring</b> 的过去式是 <b>brought</b>。")),
        Q("___ dividing, Nora made an estimate.", "Before", "Below", "Beside", 2, LOOK(2), "Before tells what came first.",
          T("<b>Before</b> tells what happens <b>first</b>, earlier than something else.", "<b>before</b> 表示在……<b>之前</b>。")),
        Q("21 goes ___ 42 two times.", "into", "onto", "upon", 5, LOOK(5), "Goes into is how we say it in division.",
          T("In division we say a number <b>goes into</b> another number.", "除法中常说一个数 <b>goes into</b> 另一个数（能除进去几次）。")),
    ],
    vocabulary=[
        Q("‘Estimate’ means ___.", "a close guess with easy numbers", "the exact answer to the problem", "a number that is always wrong", 2, LOOK(2), "Nora made an estimate with 600 and 20."),
        Q("‘Concert’ means ___.", "a music show", "a math test", "a school bus", 1, LOOK(1), "The chairs were for a concert."),
        Q("‘Makes sense’ means ___.", "seems right", "seems silly", "seems too hard", 6, LOOK(6), "32 is close to 30, so it makes sense."),
    ],
)


# ================================================================ coordinate grids (Unit 7)
class Grid:
    def __init__(self, x0=80, y0=400, n=6, s=50, ny=None, sy=None, step_x=1, step_y=1):
        self.x0, self.y0, self.n, self.s = x0, y0, n, s
        self.ny, self.sy = ny or n, sy or s
        self.step_x, self.step_y = step_x, step_y

    def px(self, x, y):
        return self.x0 + x * self.s, self.y0 - y * self.sy

    def draw(self, xl="x", yl="y", every_x=1, every_y=1):
        out = ""
        for i in range(self.n + 1):
            out += line(self.x0 + i * self.s, self.y0, self.x0 + i * self.s, self.y0 - self.ny * self.sy, "#c8c0d8", 1.5)
        for j in range(self.ny + 1):
            out += line(self.x0, self.y0 - j * self.sy, self.x0 + self.n * self.s, self.y0 - j * self.sy, "#c8c0d8", 1.5)
        out += line(self.x0, self.y0, self.x0 + self.n * self.s + 20, self.y0, INK, 4) + line(self.x0, self.y0, self.x0, self.y0 - self.ny * self.sy - 20, INK, 4)
        for i in range(0, self.n + 1, every_x):
            out += text(self.x0 + i * self.s, self.y0 + 30, str(i * self.step_x), 20, INK)
        for j in range(every_y, self.ny + 1, every_y):
            out += text(self.x0 - 12, self.y0 - j * self.sy + 7, str(j * self.step_y), 20, INK, anchor="end")
        out += text(self.x0 + self.n * self.s + 34, self.y0 + 8, xl, 24, P) + text(self.x0, self.y0 - self.ny * self.sy - 30, yl, 24, P)
        return out

    def point(self, x, y, label=None, c=RED, dx=12, dy=-12):
        X, Y = self.px(x, y)
        return circle(X, Y, 9, c, "#8a1f1f", 2) + (text(X + dx, Y + dy, label, 22, c, anchor="start") if label else "")

    def walk(self, x, y, c=P):
        """go across along the x-axis, then up"""
        X0, Y0 = self.px(0, 0)
        X1, Y1 = self.px(x, 0)
        X2, Y2 = self.px(x, y)
        return (line(X0, Y0 - 4, X1 - 12, Y1 - 4, c, 6) + poly([(X1, Y1 - 4), (X1 - 14, Y1 - 12), (X1 - 14, Y1 + 4)], c, c, 1)
                + line(X1, Y1, X2, Y2 + 12, c, 6) + poly([(X2, Y2), (X2 - 8, Y2 + 14), (X2 + 8, Y2 + 14)], c, c, 1))


G = Grid()
PIP = lambda x=650: kid(x, 450, "#c0563a")
JO = lambda x=580: kid(x, 450, "#4fb0b0", long_hair=True)


def palm(x, y):
    return rect(x - 4, y - 30, 8, 30, "#8a5a2a", "#5a3a1a", 1.5, 2) + circle(x, y - 34, 14, "#5cbf4a", "#2f7a2a", 2)


BOOKS["treasure-map-coordinates"] = dict(
    title="Treasure Map Coordinates", subtitle="Across First, Then Up", game="treasure-island", after="the-coordinate-plane",
    focus=["ordered pair", "x-axis", "y-axis", "across", "point", "grid"],
    pages=[
        "Pirate Pip had a treasure map with a grid on it. Each point on the map had two numbers, an ordered pair.",
        "The first number tells how far to go across, along the x-axis. The second number tells how far to go up, along the y-axis.",
        "The treasure was at 3, 2. Pip started at 0. He went 3 across, then 2 up, and found the chest.",
        "His friend Jo went 2 across and 3 up by mistake. She landed on 2, 3, a different point.",
        "Order matters in an ordered pair. Always go across first, then go up.",
        "The palm tree was at 5, 4, and the cave was at 1, 5.",
        "Every point on the map has its own ordered pair. Across first, then up.",
    ],
    art=[
        svg(G.draw(), G.walk(3, 2), G.point(3, 2, "(3, 2)"), PIP(), bg=SAND),
        svg(G.draw(), text(230, 70, "a map with a grid", 26, P), PIP(), bg=SAND),
        svg(G.draw(), G.walk(4, 3, P), text(180, 385, "1st across", 24, P), text(296, 290, "2nd up", 24, P, anchor="start"), PIP(), bg=SAND),
        svg(G.draw(), G.walk(3, 2), G.point(3, 2, "(3, 2) treasure"), PIP(), bg=SAND),
        svg(G.draw(), G.point(3, 2, "(3, 2)"), G.walk(2, 3, NEW), G.point(2, 3, "(2, 3)", NEW, -70, -12), JO(), PIP(660), bg=SAND),
        svg(G.draw(), G.point(3, 2, "(3, 2)"), G.point(2, 3, "(2, 3)", NEW, -70, -12), text(230, 70, "across first, then up", 26, P), PIP(), bg=SAND),
        svg(G.draw(), palm(*G.px(5, 4)), G.point(5, 4, "(5, 4) palm", RED, 12, 26), G.point(1, 5, "(1, 5) cave", RED, 12, -12), PIP(), bg=SAND),
        svg(G.draw(), G.point(3, 2, "(3, 2)"), G.point(2, 3, "(2, 3)", RED, -70, -12), G.point(5, 4, "(5, 4)"), G.point(1, 5, "(1, 5)"), PIP(), bg=SAND),
    ],
    comprehension=[
        Q("What did Pip's map have on it?", "a grid", "a river", "a castle", 1, LOOK(1), "Pirate Pip had a treasure map with a grid on it."),
        Q("What does the first number tell?", "how far to go across", "how far to go up", "how much treasure", 2, LOOK(2), "The first number tells how far to go across."),
        Q("Where was the treasure?", "at 3, 2", "at 2, 3", "at 5, 4", 3, LOOK(3), "The treasure was at 3, 2."),
        Q("What mistake did Jo make?", "she went up first", "she lost the map", "she went too far", 4, LOOK(4), "Jo went 2 across and 3 up by mistake."),
        Q("Where was the cave?", "at 1, 5", "at 5, 1", "at 5, 4", 6, LOOK(6), "The cave was at 1, 5."),
    ],
    grammar=[
        Q("Which word is a title before a name?", "Pirate", "treasure", "chest", 1, LOOK(1), "Pirate Pip uses Pirate as a title.",
          T("A <b>title</b> before a name, like <b>Pirate</b> Pip, starts with a <b>capital letter</b>.", "名字前的<b>称呼</b>，比如 <b>Pirate</b> Pip，首字母<b>大写</b>。")),
        Q("He ___ the chest.", "found", "finded", "founds", 3, LOOK(3), "Find becomes found in the past.",
          T("Some action words change in the past. <b>Find</b> becomes <b>found</b>.", "<b>find</b> 的过去式是 <b>found</b>。")),
        Q("She ___ on 2, 3.", "landed", "landd", "lands ago", 4, LOOK(4), "Land adds ed in the past.",
          T("Many action words add <b>ed</b> in the past, like <b>land</b> and <b>landed</b>.", "很多动词过去式加 <b>ed</b>：<b>land</b> → <b>landed</b>。")),
    ],
    vocabulary=[
        Q("‘Ordered pair’ means ___.", "two numbers that name a point", "two maps that look the same", "a pair of pirate boots", 1, LOOK(1),
          "Each point on the map had two numbers, an ordered pair."),
        Q("‘Across’ means ___.", "from side to side", "from top to bottom", "around in a circle", 2, LOOK(2), "Go across along the x-axis."),
        Q("‘By mistake’ means ___.", "not on purpose", "very carefully", "with a friend", 4, LOOK(4), "Jo went the wrong way by mistake."),
    ],
)


# ================================================================ 10  Unit 7: Plotting Two Patterns
G2 = Grid(80, 420, 10, 40, 20, 16, 1, 1)
PAIRS = [(0, 0), (3, 6), (6, 12), (9, 18)]
SAM = lambda x=610: kid(x, 450, "#3aa06a")
KIM = lambda x=670: kid(x, 450, "#e65a7a", long_hair=True)


def table2(y=110, cols=4):
    out = text(70, y + 40, "Sam", 24, OLD, anchor="end") + text(70, y + 100, "Kim", 24, NEW, anchor="end")
    for i in range(cols):
        out += card(90 + i * 100, y + 10, 80, 50, str(3 * i), 28, TB, INK) + card(90 + i * 100, y + 70, 80, 50, str(6 * i), 28, TO, INK)
    return out + text(90 + 2 * 100 - 10, y - 8, "weeks 0 to 3", 20, P)


BOOKS["plotting-two-patterns"] = dict(
    title="Plotting Two Patterns", subtitle="Saving 3 Dollars and 6 Dollars a Week", game="treasure-island", after="treasure-map-coordinates",
    focus=["patterns", "pair", "plotted", "points", "straight line", "graph"],
    pages=[
        "Sam saved 3 dollars each week. His sister Kim saved 6 dollars each week. They both started with 0.",
        "Sam's savings went 0, 3, 6, 9. Kim's savings went 0, 6, 12, 18.",
        "They paired the numbers week by week. 0 and 0, 3 and 6, 6 and 12, then 9 and 18.",
        "Sam's number went across, and Kim's number went up. They plotted each pair as a point on a graph.",
        "The points lined up. They made a straight line.",
        "Each of Kim's numbers was 2 times Sam's number. 6 is 2 times 3, and 18 is 2 times 9.",
        "Two patterns side by side can make a picture on a graph. The picture shows how the patterns are related.",
    ],
    art=[
        svg(G2.draw("Sam", "Kim", 3, 6), "".join(G2.point(x, y) for x, y in PAIRS), line(*G2.px(0, 0), *G2.px(9, 18), P, 3), SAM(), KIM(), bg=GREEN),
        svg(text(200, 160, "+3 each week", 28, OLD), text(200, 220, "+6 each week", 28, NEW), SAM(), KIM(), bg=GREEN),
        svg(table2(), SAM(), KIM(), bg=GREEN),
        svg(table2(), "".join(card(90 + i * 100, 270, 80, 50, "(%d, %d)" % p, 20, "#ffffff", P) for i, p in enumerate(PAIRS)), SAM(), KIM(), bg=GREEN),
        svg(G2.draw("Sam", "Kim", 3, 6), "".join(G2.point(x, y, "(%d, %d)" % (x, y)) for x, y in PAIRS), SAM(), KIM(), bg=GREEN),
        svg(G2.draw("Sam", "Kim", 3, 6), line(*G2.px(0, 0), *G2.px(9, 18), P, 4), "".join(G2.point(x, y) for x, y in PAIRS), text(400, 300, "a straight line", 26, P, anchor="start"), SAM(), KIM(), bg=GREEN),
        svg(table2(), text(270, 300, "6 = 2 × 3", 28, INK), text(270, 345, "18 = 2 × 9", 28, INK), SAM(), KIM(), bg=GREEN),
        svg(G2.draw("Sam", "Kim", 3, 6), line(*G2.px(0, 0), *G2.px(9, 18), P, 4), "".join(G2.point(x, y) for x, y in PAIRS),
            text(430, 300, "Kim = 2 × Sam", 24, P, anchor="start"), SAM(), KIM(), bg=GREEN),
    ],
    comprehension=[
        Q("How much did Sam save each week?", "3 dollars", "6 dollars", "9 dollars", 1, LOOK(1), "Sam saved 3 dollars each week."),
        Q("What were Kim's savings?", "0, 6, 12, 18", "0, 3, 6, 9", "0, 2, 4, 6", 2, LOOK(2), "Kim's savings went 0, 6, 12, 18."),
        Q("Which number went across on the graph?", "Sam's number", "Kim's number", "the week number", 4, LOOK(4), "Sam's number went across."),
        Q("What did the points make?", "a straight line", "a round circle", "a tall square", 5, LOOK(5), "They made a straight line."),
        Q("How were Kim's numbers related to Sam's?", "2 times as big", "3 more each time", "the same size", 6, LOOK(6), "Each of Kim's numbers was 2 times Sam's."),
    ],
    grammar=[
        Q("They ___ started with 0.", "both", "each", "every", 1, LOOK(1), "Both means the two of them.",
          T("<b>Both</b> means <b>the two</b> people or things together.", "<b>both</b> 表示<b>两个都</b>。")),
        Q("Which word means more than one point?", "points", "pointes", "point", 4, LOOK(4), "Point adds s.",
          T("Most naming words add <b>s</b>, like <b>point</b> and <b>points</b>.", "大多数名词加 <b>s</b> 变复数：<b>point</b> → <b>points</b>。")),
        Q("They paired the numbers week ___ week.", "by", "to", "on", 3, LOOK(3), "Week by week means one week after another.",
          T("<b>Week by week</b> means <b>one week after another</b>.", "<b>week by week</b> 表示<b>一周接一周</b>。")),
    ],
    vocabulary=[
        Q("‘Pattern’ means ___.", "numbers that follow a rule", "numbers mixed up with no order", "a picture of money", 2, LOOK(2), "Sam's savings went up by 3 each week."),
        Q("‘Plotted’ means ___.", "put as points on a graph", "written down in a long story", "saved in a bank", 4, LOOK(4), "They plotted each pair as a point."),
        Q("‘Related’ means ___.", "connected in some way", "far apart in time", "the very same thing", 7, LAST, "The picture shows how the patterns are related."),
    ],
)


# ================================================================ apples and bags (Unit 8)
def apple(x, y, r=14):
    return circle(x, y, r, RED, "#8a1f1f", 2) + line(x, y - r, x + 3, y - r - 8, "#5a3a1a", 3)


def bag(x, y, n=4, c="#d8b47a"):
    out = poly([(x, y), (x + 90, y), (x + 82, y + 80), (x + 8, y + 80)], c, "#8a6a3a", 3)
    for i in range(n):
        out += apple(x + 26 + (i % 2) * 36, y + 26 + (i // 2) * 30)
    return out


def hl(x, y, w, h, c=NEW):
    return rect(x, y, w, h, "#fff1d6", c, 4, 10)


ANA = lambda x=650: kid(x, 450, "#9a6ad0", long_hair=True)
BEN = lambda x=650: kid(x, 450, "#3a7ac0")

BOOKS["parentheses-change-the-answer"] = dict(
    title="Parentheses Change the Answer", subtitle="Two Stories, Same Numbers", game="magic-kitchen", after="order-of-operations",
    focus=["parentheses", "multiply", "first", "expression", "plus", "times"],
    pages=[
        "Ana had 2 apples. Then she bought 3 bags with 4 apples in each bag. How many apples did she have?",
        "Ana wrote the expression 2 plus 3 times 4. We multiply first, so 3 times 4 is 12.",
        "Then she added. 2 plus 12 is 14 apples.",
        "Ben had 2 red bags and 3 green bags. Each bag had 4 apples.",
        "Ben put parentheses around 2 plus 3. Parentheses mean do this part first. 2 plus 3 is 5 bags.",
        "Then 5 times 4 is 20. Ben had 20 apples.",
        "The same numbers gave 14 and 20. Parentheses change what we do first.",
    ],
    art=[
        svg(card(60, 120, 260, 70, "2 + 3 × 4 = 14", 30, c=INK), card(60, 220, 260, 70, "(2 + 3) × 4 = 20", 30, c=INK), text(450, 180, "same numbers", 24, P), text(450, 215, "different answers", 24, P), ANA(), bg=PINK),
        svg(apple(70, 160), apple(110, 160), text(90, 220, "2", 26, P), "".join(bag(170 + i * 110, 120) for i in range(3)), text(325, 240, "3 bags of 4", 26, P), ANA(), bg=PINK),
        svg(text(190, 195, "2 +", 40, INK, anchor="end"), hl(200, 140, 150, 80), text(275, 195, "3 × 4", 40, INK), text(270, 280, "3 × 4 = 12 first", 30, NEW), ANA(), bg=PINK),
        svg(text(260, 195, "2 + 12 = 14", 40, INK), apple(140, 300), apple(180, 300), text(330, 310, "+ 12", 30, INK), text(260, 400, "14 apples", 30, P), ANA(), bg=PINK),
        svg("".join(bag(40 + i * 104, 140, 4, "#e88a8a") for i in range(2)), "".join(bag(270 + i * 104, 140, 4, "#8ad08a") for i in range(3)),
            text(130, 260, "2 red", 24, RED), text(400, 260, "3 green", 24, "#2e9a4a"), BEN(670), bg=PINK),
        svg(hl(70, 140, 180, 80), text(160, 195, "(2 + 3)", 40, INK), text(262, 195, "× 4", 40, INK, anchor="start"), text(270, 280, "2 + 3 = 5 first", 30, NEW), BEN(), bg=PINK),
        svg(text(260, 170, "5 × 4 = 20", 40, INK), "".join(bag(30 + i * 104, 220, 4, "#e88a8a" if i < 2 else "#8ad08a") for i in range(5)), text(280, 340, "20 apples", 30, P), BEN(670), bg=PINK),
        svg(card(60, 120, 260, 70, "2 + 3 × 4 = 14", 30, c=INK), card(60, 220, 260, 70, "(2 + 3) × 4 = 20", 30, c=INK), text(450, 180, "parentheses", 24, P), text(450, 215, "go first", 24, P), ANA(560), BEN(), bg=PINK),
    ],
    comprehension=[
        Q("How many apples did Ana have at first?", "two", "three", "four", 1, LOOK(1), "Ana had 2 apples."),
        Q("What did Ana do first?", "she multiplied", "she added", "she subtracted", 2, LOOK(2), "We multiply first, so 3 times 4 is 12."),
        Q("How many apples did Ana have in all?", "14", "20", "12", 3, LOOK(3), "2 plus 12 is 14 apples."),
        Q("How many bags did Ben have?", "five", "three", "four", 5, LOOK(5), "2 plus 3 is 5 bags."),
        Q("How many apples did Ben have?", "20", "14", "9", 6, LOOK(6), "5 times 4 is 20."),
    ],
    grammar=[
        Q("She ___ 3 bags of apples.", "bought", "buyed", "buys ago", 1, LOOK(1), "Buy becomes bought in the past.",
          T("Some action words change in the past. <b>Buy</b> becomes <b>bought</b>.", "<b>buy</b> 的过去式是 <b>bought</b>。")),
        Q("Which word means more than one bag?", "bags", "bagges", "bag", 1, LOOK(1), "Bag adds s.",
          T("Most naming words add <b>s</b>, like <b>bag</b> and <b>bags</b>.", "大多数名词加 <b>s</b>：<b>bag</b> → <b>bags</b>。")),
        Q("Ben put parentheses ___ 2 plus 3.", "around", "under", "after", 5, LOOK(5), "Around means on every side.",
          T("<b>Around</b> means on <b>all sides</b> of something.", "<b>around</b> 表示<b>围绕</b>在四周。")),
    ],
    vocabulary=[
        Q("‘Parentheses’ means ___.", "curved marks that group a part", "the answer written at the very end", "a kind of apple bag", 5, LOOK(5),
          "Parentheses mean do this part first."),
        Q("‘Expression’ means ___.", "numbers and signs together", "a face that shows feelings", "a fast kind of train", 2, LOOK(2), "Ana wrote 2 plus 3 times 4."),
        Q("‘First’ means ___.", "before anything else", "after everything else", "in the middle", 7, LAST, "Parentheses change what we do first."),
    ],
)


# ================================================================ 12  Unit 8: Words into Expressions
def dots_groups(g, n, x0=60, y0=290, c=OLD):
    out = ""
    for k in range(g):
        bx = x0 + k * 150
        out += rect(bx, y0, 130, 70, "#ffffff", P, 3, 10) + "".join(circle(bx + 20 + (i % 4) * 30, y0 + 20 + (i // 4) * 30, 10, c, "#2f5f8f", 2) for i in range(n))
    return out


KIMT = lambda x=650: adult(x, 440, "#4f8a8b", "#2c2933")

BOOKS["words-into-expressions"] = dict(
    title="Words into Expressions", subtitle="Turning Puzzles into Math", game="magic-kitchen", after="writing-numerical-expressions",
    focus=["sum", "times", "expression", "parentheses", "more than", "divide"],
    pages=[
        "Mr. Kim read a puzzle to the class. Write 3 times the sum of 5 and 2.",
        "The sum of 5 and 2 means 5 plus 2. It is one group, so it goes inside parentheses.",
        "3 times that sum means 3 groups of it. So the expression is 3 times the group 5 plus 2.",
        "We can find its value. 5 plus 2 is 7, and 3 times 7 is 21.",
        "Next puzzle. Add 8 and 4, then divide by 2. 8 plus 4 is 12, and 12 divided by 2 is 6.",
        "Last puzzle. 4 more than 10 times 3. That is 10 times 3, plus 4, which makes 34.",
        "Words like sum, times, and more than tell us which operation to use and what to do first.",
    ],
    art=[
        svg(card(60, 120, 420, 80, "3 × (5 + 2) = 21", 36, c=INK), text(270, 260, "words → math", 30, P), KIMT(), bg=LILAC),
        svg(card(40, 120, 480, 80, "3 times the sum of 5 and 2", 28, c=INK), KIMT(), bg=LILAC),
        svg(text(270, 150, "the sum of 5 and 2", 30, P), card(170, 190, 200, 80, "(5 + 2)", 36, "#fff1d6", INK), KIMT(), bg=LILAC),
        svg(card(120, 130, 300, 80, "3 × (5 + 2)", 36, c=INK), text(270, 270, "3 groups of (5 + 2)", 26, P), KIMT(), bg=LILAC),
        svg(card(120, 110, 300, 70, "3 × 7 = 21", 34, c=INK), dots_groups(3, 7), text(270, 420, "3 groups of 7", 24, P), KIMT(), bg=LILAC),
        svg(card(40, 110, 480, 70, "add 8 and 4, then divide by 2", 24, c=INK), card(120, 220, 300, 80, "(8 + 4) ÷ 2 = 6", 32, "#fff1d6", INK),
            text(270, 360, "12 ÷ 2 = 6", 28, P), KIMT(), bg=LILAC),
        svg(card(60, 110, 420, 70, "4 more than 10 times 3", 28, c=INK), card(120, 220, 300, 80, "10 × 3 + 4 = 34", 32, "#fff1d6", INK),
            text(270, 360, "30 + 4 = 34", 28, P), KIMT(), bg=LILAC),
        svg("".join(card(60 + (i % 2) * 240, 100 + (i // 2) * 90, 220, 70, t, 26, "#ffffff", INK) for i, t in enumerate(("sum → +", "times → ×", "more than → +", "divide → ÷"))),
            text(290, 320, "groups go in ( )", 26, P), KIMT(), bg=LILAC),
    ],
    comprehension=[
        Q("Who read the puzzle?", "Mr. Kim", "a student", "a parent", 1, LOOK(1), "Mr. Kim read a puzzle to the class."),
        Q("What does the sum of 5 and 2 mean?", "5 plus 2", "5 times 2", "5 minus 2", 2, LOOK(2), "The sum of 5 and 2 means 5 plus 2."),
        Q("What is 3 times the sum of 5 and 2?", "21", "17", "10", 4, LOOK(4), "5 plus 2 is 7, and 3 times 7 is 21."),
        Q("What is 8 plus 4, divided by 2?", "6", "8", "9", 5, LOOK(5), "12 divided by 2 is 6."),
        Q("What is 4 more than 10 times 3?", "34", "70", "42", 6, LOOK(6), "10 times 3, plus 4, makes 34."),
    ],
    grammar=[
        Q("Mr. Kim ___ a puzzle to the class.", "read", "readed", "readen", 1, LOOK(1), "Read looks the same in the past.",
          T("<b>Read</b> is spelled the same in the past, but it sounds like <b>red</b>.", "<b>read</b> 过去式拼写不变，但读音像 <b>red</b>。")),
        Q("Which word is short for Mister?", "Mr.", "Mrs.", "Dr.", 1, LOOK(1), "Mr. is short for Mister.",
          T("<b>Mr.</b> is a short way to write <b>Mister</b>. It ends with a period.", "<b>Mr.</b> 是 <b>Mister</b>（先生）的缩写，后面有句点。")),
        Q("Words like sum ___ us which operation to use.", "tell", "tells", "telling", 7, LAST, "Words is more than one, so it uses tell.",
          T("When the naming word means <b>more than one</b>, the action word has <b>no s</b>, like words <b>tell</b>.", "主语是复数时，动词不加 <b>s</b>：words <b>tell</b>。")),
    ],
    vocabulary=[
        Q("‘Sum’ means ___.", "the answer when you add", "what is left over", "a very hard puzzle", 2, LOOK(2), "The sum of 5 and 2 means 5 plus 2."),
        Q("‘More than’ in a puzzle means ___.", "add to it", "take away", "split it up", 6, LOOK(6), "4 more than 10 times 3 means 10 times 3, plus 4."),
        Q("‘Operation’ means ___.", "plus, minus, times, or divide", "a doctor's visit at a hospital", "a long list of answers", 7, LAST,
          "Words tell us which operation to use."),
    ],
)
